// Generated from Aha!'s OpenAPI spec (https://www.aha.io/api/v3/openapi.json and https://www.aha.io/openapi.json,
// fetched 2026-12-08); aha-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type AhaJsonValue =
	| null
	| boolean
	| number
	| string
	| AhaJsonValue[]
	| { [key: string]: AhaJsonValue | undefined };

export const AHA_OPERATION_IDS = [
	'account.getCurrent',
	'accountBackups.create',
	'accountBackups.download',
	'accountBackups.get',
	'accountBackups.list',
	'annotations.get',
	'annotations.list',
	'applications.get',
	'applications.list',
	'attachments.delete',
	'audits.get',
	'automationActions.create',
	'automationActions.delete',
	'automationActions.get',
	'automationActions.list',
	'automationActions.update',
	'automationActions.updateWithPut',
	'automations.automationLogs.list',
	'automations.create',
	'automations.delete',
	'automations.get',
	'automations.list',
	'automations.update',
	'automations.updateWithPut',
	'bookmarks.customPivots.list',
	'businessModelComponents.get',
	'businessModelComponents.list',
	'capacityInvestments.estimateValues.create',
	'capacityInvestments.estimateValues.list',
	'capacityInvestments.get',
	'capacityInvestments.updateWithPut',
	'capacityScenarios.get',
	'capacityScenarios.list',
	'comments.attachments.create',
	'comments.create',
	'comments.delete',
	'comments.get',
	'comments.list',
	'comments.update',
	'comments.updateWithPut',
	'competitors.create',
	'competitors.delete',
	'competitors.get',
	'competitors.list',
	'competitors.update',
	'competitors.updateWithPut',
	'creativeBriefs.get',
	'customFieldDefinitions.create',
	'customFieldDefinitions.customFieldOptions.create',
	'customFieldDefinitions.customFieldOptions.delete',
	'customFieldDefinitions.customFieldOptions.list',
	'customFieldDefinitions.customFieldOptions.updateWithPut',
	'customFieldDefinitions.delete',
	'customFieldDefinitions.get',
	'customFieldDefinitions.list',
	'customFieldDefinitions.options.list',
	'customFieldDefinitions.update',
	'customFieldDefinitions.updateWithPut',
	'customFieldOptions.create',
	'customFieldOptions.delete',
	'customFieldOptions.get',
	'customFieldOptions.list',
	'customFieldOptions.update',
	'customFieldOptions.updateWithPut',
	'customFieldValues.attachments.create',
	'customFields.attachments.create',
	'customObjectRecords.delete',
	'customObjectRecords.get',
	'customObjectRecords.updateWithPut',
	'customTables.create',
	'customTables.delete',
	'customTables.get',
	'customTables.list',
	'customTables.records.create',
	'customTables.records.delete',
	'customTables.records.get',
	'customTables.records.list',
	'customTables.records.update',
	'customTables.records.updateWithPut',
	'customTables.update',
	'customTables.updateWithPut',
	'deletions.list',
	'deletions.restore',
	'discoveryGroups.create',
	'discoveryGroups.delete',
	'discoveryGroups.get',
	'discoveryGroups.list',
	'discoveryGroups.updateWithPut',
	'discoveryInterviews.create',
	'discoveryInterviews.delete',
	'discoveryInterviews.get',
	'discoveryInterviews.list',
	'discoveryInterviews.update',
	'discoveryInterviews.updateWithPut',
	'discoveryStudies.create',
	'discoveryStudies.delete',
	'discoveryStudies.get',
	'discoveryStudies.list',
	'discoveryStudies.update',
	'discoveryStudies.updateWithPut',
	'documents.get',
	'documents.list',
	'epics.capacityInvestments.create',
	'epics.capacityInvestments.list',
	'epics.comments.create',
	'epics.comments.list',
	'epics.create',
	'epics.delete',
	'epics.features.list',
	'epics.fieldsValue.list',
	'epics.get',
	'epics.integrationsFields.create',
	'epics.list',
	'epics.tasks.list',
	'epics.update',
	'epics.updateWithPut',
	'epics.workflowStatusTimes.create',
	'epics.workflowStatusTimes.list',
	'estimateValues.delete',
	'estimateValues.updateWithPut',
	'features.capacityInvestments.create',
	'features.capacityInvestments.list',
	'features.comments.create',
	'features.comments.list',
	'features.convertToEpic',
	'features.create',
	'features.delete',
	'features.fieldsValue.list',
	'features.get',
	'features.integrationsFields.create',
	'features.integrationsFields.get',
	'features.list',
	'features.recordLinks.list',
	'features.requirements.create',
	'features.requirements.get',
	'features.tasks.list',
	'features.timeTrackingEvents.create',
	'features.update',
	'features.updateWithPut',
	'features.workflowStatusTimes.create',
	'features.workflowStatusTimes.list',
	'goals.comments.create',
	'goals.comments.list',
	'goals.create',
	'goals.delete',
	'goals.epics.list',
	'goals.features.list',
	'goals.get',
	'goals.initiatives.list',
	'goals.keyResults.create',
	'goals.keyResults.list',
	'goals.list',
	'goals.releases.list',
	'goals.update',
	'goals.updateWithPut',
	'historicalAudits.create',
	'historicalAudits.get',
	'ideaCategories.create',
	'ideaCategories.delete',
	'ideaCategories.get',
	'ideaCategories.list',
	'ideaCategories.update',
	'ideaCategories.updateWithPut',
	'ideaComments.attachments.create',
	'ideaComments.updateWithPut',
	'ideaEndorsements.create',
	'ideaEndorsements.delete',
	'ideaEndorsements.fieldsValue.list',
	'ideaEndorsements.get',
	'ideaEndorsements.integrationsFields.create',
	'ideaEndorsements.list',
	'ideaEndorsements.update',
	'ideaEndorsements.updateWithPut',
	'ideaOrganizations.create',
	'ideaOrganizations.delete',
	'ideaOrganizations.endorsements.list',
	'ideaOrganizations.get',
	'ideaOrganizations.list',
	'ideaOrganizations.update',
	'ideaOrganizations.updateWithPut',
	'ideaPortals.create',
	'ideaPortals.delete',
	'ideaPortals.get',
	'ideaPortals.list',
	'ideaPortals.portalUsers.create',
	'ideaPortals.portalUsers.delete',
	'ideaPortals.portalUsers.get',
	'ideaPortals.portalUsers.list',
	'ideaPortals.portalUsers.updateWithPut',
	'ideaPortals.portalUsersPortalUserSubscriptions.create',
	'ideaPortals.portalUsersPortalUserSubscriptions.list',
	'ideaPortals.portalUsersPortalUserSubscriptionsSubscribeToAll.create',
	'ideaPortals.update',
	'ideaPortals.updateWithPut',
	'ideaThemes.create',
	'ideaThemes.delete',
	'ideaThemes.get',
	'ideaThemes.list',
	'ideaThemes.updateWithPut',
	'ideaUsers.create',
	'ideaUsers.delete',
	'ideaUsers.get',
	'ideaUsers.integrationsFields.create',
	'ideaUsers.list',
	'ideaUsers.updateWithPut',
	'ideas.comments.create',
	'ideas.comments.list',
	'ideas.delete',
	'ideas.endorsements.create',
	'ideas.endorsements.delete',
	'ideas.endorsements.getByIdLegacy',
	'ideas.endorsements.getByIdeaIdLegacy',
	'ideas.endorsements.list',
	'ideas.endorsements.updateWithPut',
	'ideas.fieldsValue.list',
	'ideas.get',
	'ideas.ideaComments.create',
	'ideas.ideaComments.delete',
	'ideas.ideaComments.list',
	'ideas.integrationsFields.create',
	'ideas.list',
	'ideas.promote.updateWithPut',
	'ideas.related.list',
	'ideas.subscriptions.create',
	'ideas.subscriptions.delete',
	'ideas.subscriptions.get',
	'ideas.subscriptions.list',
	'ideas.tasks.list',
	'ideas.updateWithPut',
	'ideas.workflowStatusTimes.create',
	'ideas.workflowStatusTimes.list',
	'identityProviders.get',
	'identityProviders.list',
	'initiatives.capacityInvestments.create',
	'initiatives.capacityInvestments.list',
	'initiatives.comments.create',
	'initiatives.comments.list',
	'initiatives.create',
	'initiatives.delete',
	'initiatives.epics.list',
	'initiatives.features.list',
	'initiatives.fieldsValue.list',
	'initiatives.get',
	'initiatives.goals.list',
	'initiatives.list',
	'initiatives.releases.list',
	'initiatives.timeTrackingEvents.create',
	'initiatives.update',
	'initiatives.updateWithPut',
	'initiatives.workflowStatusTimes.create',
	'initiatives.workflowStatusTimes.list',
	'integrationChangeJobs.get',
	'integrationChanges.create',
	'integrationFields.delete',
	'integrations.create',
	'integrations.fieldsValue.list',
	'integrations.list',
	'iterations.create',
	'iterations.delete',
	'iterations.get',
	'iterations.list',
	'iterations.update',
	'iterations.updateWithPut',
	'keyResults.create',
	'keyResults.delete',
	'keyResults.get',
	'keyResults.list',
	'keyResults.update',
	'keyResults.updateWithPut',
	'keyResults.workflowStatusTimes.create',
	'keyResults.workflowStatusTimes.list',
	'knowledgeBases.get',
	'knowledgeBases.pages.get',
	'knowledgeBases.pages.list',
	'masterFeatures.workflowStatusTimes.create',
	'masterFeatures.workflowStatusTimes.list',
	'me.assigned.get',
	'me.tasks.list',
	'notes.attachments.create',
	'pages.comments.create',
	'pages.comments.list',
	'pages.delete',
	'pages.get',
	'pages.publish.create',
	'pages.unpublish.create',
	'pages.updateWithPut',
	'pages.workflowStatusTimes.create',
	'pages.workflowStatusTimes.list',
	'paidSeatGroups.list',
	'paidSeatGroups.modifyUser.create',
	'paidSeatGroups.updateWithPut',
	'personas.create',
	'personas.delete',
	'personas.get',
	'personas.list',
	'personas.update',
	'personas.updateWithPut',
	'portalComments.create',
	'portalComments.delete',
	'portalComments.get',
	'portalComments.list',
	'portalComments.update',
	'portalComments.updateWithPut',
	'portalUsers.get',
	'portalUsers.list',
	'products.capacityInvestments.list',
	'products.comments.list',
	'products.competitors.create',
	'products.competitors.delete',
	'products.competitors.list',
	'products.competitors.updateWithPut',
	'products.create',
	'products.creativeBriefs.create',
	'products.creativeBriefs.delete',
	'products.creativeBriefs.list',
	'products.creativeBriefs.updateWithPut',
	'products.customObjectsRecords.create',
	'products.customObjectsRecords.list',
	'products.epics.create',
	'products.epics.list',
	'products.features.list',
	'products.get',
	'products.goals.create',
	'products.goals.delete',
	'products.goals.list',
	'products.goals.updateWithPut',
	'products.ideaCategories.create',
	'products.ideaCategories.list',
	'products.ideaPortals.create',
	'products.ideaPortals.list',
	'products.ideaPortals.updateWithPut',
	'products.ideas.create',
	'products.ideas.list',
	'products.initiatives.create',
	'products.initiatives.delete',
	'products.initiatives.list',
	'products.initiatives.updateWithPut',
	'products.integrations.create',
	'products.integrations.get',
	'products.integrations.list',
	'products.integrations.updateWithPut',
	'products.list',
	'products.pages.create',
	'products.pages.list',
	'products.personas.create',
	'products.personas.delete',
	'products.personas.list',
	'products.personas.updateWithPut',
	'products.releases.create',
	'products.releases.delete',
	'products.releases.list',
	'products.releases.updateWithPut',
	'products.rollUpReleases.create',
	'products.rollUpReleases.list',
	'products.tasks.list',
	'products.teams.create',
	'products.teams.list',
	'products.updateWithPut',
	'products.users.create',
	'products.users.list',
	'products.workflows.list',
	'programIncrements.get',
	'programIncrements.list',
	'projects.create',
	'projects.get',
	'projects.list',
	'projects.update',
	'projects.updateWithPut',
	'recordLinks.delete',
	'recordLinks.get',
	'recordType.recordLinks.create',
	'releasePhases.comments.create',
	'releasePhases.comments.list',
	'releasePhases.create',
	'releasePhases.delete',
	'releasePhases.get',
	'releasePhases.list',
	'releasePhases.update',
	'releasePhases.updateWithPut',
	'releases.comments.create',
	'releases.comments.list',
	'releases.create',
	'releases.delete',
	'releases.duplicate.create',
	'releases.epics.create',
	'releases.epics.list',
	'releases.features.create',
	'releases.features.list',
	'releases.fieldsValue.list',
	'releases.get',
	'releases.list',
	'releases.releasePhases.list',
	'releases.releases.list',
	'releases.tasks.list',
	'releases.update',
	'releases.updateWithPut',
	'releases.workflowStatusTimes.create',
	'releases.workflowStatusTimes.list',
	'requirements.comments.create',
	'requirements.comments.list',
	'requirements.convertToFeature',
	'requirements.create',
	'requirements.delete',
	'requirements.fieldsValue.list',
	'requirements.get',
	'requirements.list',
	'requirements.tasks.list',
	'requirements.timeTrackingEvents.create',
	'requirements.update',
	'requirements.updateWithPut',
	'requirements.workflowStatusTimes.create',
	'requirements.workflowStatusTimes.list',
	'rollUpReleases.get',
	'rollUpReleases.updateWithPut',
	'schedulableChanges.create',
	'schedulableChanges.delete',
	'schedulableChanges.list',
	'schedulableChanges.updateTeamMemberships.updateWithPut',
	'schedulableChanges.updateWithPut',
	'schedules.list',
	'screenDefinitions.get',
	'screenDefinitions.list',
	'strategyModels.get',
	'strategyModels.list',
	'strategyPositions.get',
	'strategyPositions.list',
	'strategyVisionComponents.get',
	'strategyVisionComponents.list',
	'strategyVisions.get',
	'strategyVisions.list',
	'tags.create',
	'tags.delete',
	'tags.get',
	'tags.list',
	'tags.update',
	'tags.updateWithPut',
	'tasks.attachments.create',
	'tasks.comments.create',
	'tasks.comments.list',
	'tasks.create',
	'tasks.delete',
	'tasks.get',
	'tasks.list',
	'tasks.update',
	'tasks.updateWithPut',
	'teamMembers.create',
	'teamMembers.delete',
	'teamMembers.list',
	'teams.create',
	'teams.delete',
	'teams.get',
	'teams.list',
	'teams.teamMemberships.create',
	'teams.teamMemberships.delete',
	'teams.teamMemberships.list',
	'teams.updateWithPut',
	'timeTrackingEvents.delete',
	'usage.assistantUsers.list',
	'users.get',
	'users.list',
	'users.productRoles.create',
	'users.productRoles.delete',
	'users.productRoles.list',
	'users.tasks.list',
	'users.updateWithPut',
	'users.userRoles.create',
	'users.userRoles.delete',
	'users.userRoles.list',
	'workflowStatusTimes.delete',
	'workflowStatusTimes.get',
	'workflowStatusTimes.list',
	'workflowStatusTimes.updateWithPut',
	'workflows.get',
] as const;

export type AhaOperationId = (typeof AHA_OPERATION_IDS)[number];

/** Default fields: body */
export type AhaV3AutomationCreateCommentConfigInput = {
	/** The body of the comment */
	body?: string;
};

/** Default fields: link_custom_field_definition_id, custom_table_id, fields */
export type AhaV3AutomationCreateCustomTableRecordConfigInput = {
	/** The ID of the custom table link field on the trigger record that the new custom table record is linked through. */
	link_custom_field_definition_id?: string;
	/** The ID of the custom table the record is created in. Derived from the link field. */
	custom_table_id?: string;
	/** The custom table fields to set on the new record. */
	fields?: Array<AhaV3AutomationCustomTableFieldConfigNestedInput>;
};

/** Default fields: name, body, note_template_id, tag_ids, inherit_tags */
export type AhaV3AutomationCreateDocumentConfigInput = {
	/** The name of the document */
	name?: string;
	/** The body of the document */
	body?: string;
	/** The ID of the note template associated with the document */
	note_template_id?: string;
	/** The IDs of the tags associated with the document */
	tag_ids?: Array<string>;
	/** Whether the document should inherit tags from its parent */
	inherit_tags?: boolean;
};

/** Default fields: name, body, assigned_to_user, custom_field_definition_id, value */
export type AhaV3AutomationCreateRequirementConfigInput = {
	/** The name of the requirement */
	name?: string;
	/** The body of the requirement */
	body?: string;
	/** How to populate the assigned user field for the requirement */
	assigned_to_user?:
		| 'unassigned'
		| 'values'
		| 'custom_field'
		| 'assigned_to_user'
		| 'created_by_user'
		| 'owner'
		| 'initiative_assigned_to_user'
		| 'initiative_created_by_user'
		| 'release_owner'
		| 'release_created_by_user'
		| 'epic_assigned_to_user'
		| 'epic_created_by_user'
		| 'feature_assigned_to_user'
		| 'feature_created_by_user'
		| 'requirement_assigned_to_user'
		| 'requirement_created_by_user';
	/** The ID of the custom field definition associated with the assigned user. */
	custom_field_definition_id?: string;
	/** The value associated with the assigned user. */
	value?: string;
};

/** Default fields: type, name, body, due_date, assigned_to_user, custom_field_definition_id, values */
export type AhaV3AutomationCreateTaskConfigInput = {
	/** The type of task to be created */
	type?: 'task' | 'approval' | 'work_request';
	/** The name of the task */
	name?: string;
	/** The body of the task */
	body?: string;
	/** The due date of the task */
	due_date?:
		| 'same_day'
		| 'next_day'
		| '2_days_after'
		| '3_days_after'
		| '4_days_after'
		| '5_days_after'
		| '1_week_after'
		| '2_weeks_after'
		| '3_weeks_after'
		| '1_month_after'
		| '2_months_after'
		| '3_months_after'
		| '6_months_after'
		| '12_months_after';
	/** How to populate the assigned user field for the task */
	assigned_to_user?:
		| 'unassigned'
		| 'values'
		| 'custom_field'
		| 'assigned_to_user'
		| 'created_by_user'
		| 'owner'
		| 'initiative_assigned_to_user'
		| 'initiative_created_by_user'
		| 'release_owner'
		| 'release_created_by_user'
		| 'epic_assigned_to_user'
		| 'epic_created_by_user'
		| 'feature_assigned_to_user'
		| 'feature_created_by_user'
		| 'requirement_assigned_to_user'
		| 'requirement_created_by_user';
	/** The ID of the custom field definition associated with the assigned user. */
	custom_field_definition_id?: AhaV3CustomFieldDefinitionNestedInput;
	/** The values associated with the assigned user. Omitted by default. Request the field for inline records with default sub-fields, or choose sub-fields (e.g., ?fields=values[default]). Capped at 25 records. Only available on the top-level resource. */
	values?: AhaV3AutomationRecordValueConfigCollectionInput;
};

/** Default fields: custom_field_definition_id, field_worksheet_row, action, sub_action, values, source, source_custom_field_definition_id, source_worksheet_row */
export type AhaV3AutomationCustomTableFieldConfigNestedInput = {
	/** The ID of the custom field definition being updated. */
	custom_field_definition_id?: string;
	/** The worksheet row of a worksheet custom field if applicable. */
	field_worksheet_row?: string;
	/** What type of action that will be performed on the field. If using set/add/remove, you must also provide the "values" parameter. If using copy, you must provide the "source" parameter. */
	action?: 'set' | 'cleared' | 'copy' | 'add' | 'remove';
	/** Additional information for the updating action. To specify relative date changes for date fields, or for record risk actions. */
	sub_action?:
		| 'same_day'
		| 'next_day'
		| '2_days_after'
		| '3_days_after'
		| '4_days_after'
		| '5_days_after'
		| '1_week_after'
		| '2_weeks_after'
		| '3_weeks_after'
		| '1_month_after'
		| '2_months_after'
		| '3_months_after'
		| '6_months_after'
		| '12_months_after'
		| 'flagged'
		| 'flagged_with_comment';
	/** The values that will be used for the updating action. Required when using set/add/remove actions. Use appropriate record IDs, or literal values depending on the field type. */
	values?: Array<string>;
	/** The source of the value for the updating action when copying from another field. */
	source?:
		| 'name'
		| 'status'
		| 'team_status'
		| 'type'
		| 'initiative'
		| 'assigned_to_user'
		| 'created_by_user'
		| 'epic'
		| 'end_date'
		| 'start_date'
		| 'tags'
		| 'goals'
		| 'key_results'
		| 'release'
		| 'watchers'
		| 'iteration'
		| 'record_risk'
		| 'progress'
		| 'initiative_name'
		| 'initiative_roll_up_initiative'
		| 'initiative_status'
		| 'initiative_time_frame'
		| 'initiative_end_date'
		| 'initiative_start_date'
		| 'initiative_goals'
		| 'initiative_key_results'
		| 'initiative_assigned_to_user'
		| 'initiative_created_by_user'
		| 'initiative_watchers'
		| 'initiative_progress'
		| 'initiative_record_risk'
		| 'release_name'
		| 'release_owner'
		| 'release_created_by_user'
		| 'release_status'
		| 'release_release_date'
		| 'release_development_started_on'
		| 'release_external_release_date'
		| 'release_initiatives'
		| 'release_goals'
		| 'release_key_results'
		| 'release_watchers'
		| 'release_progress'
		| 'epic_name'
		| 'epic_status'
		| 'epic_team_status'
		| 'epic_initiative'
		| 'epic_assigned_to_user'
		| 'epic_created_by_user'
		| 'epic_end_date'
		| 'epic_start_date'
		| 'epic_tags'
		| 'epic_goals'
		| 'epic_key_results'
		| 'epic_release'
		| 'epic_watchers'
		| 'epic_iteration'
		| 'epic_progress'
		| 'epic_record_risk'
		| 'owner'
		| 'release_date'
		| 'development_started_on'
		| 'external_release_date'
		| 'initiatives'
		| 'feature_name'
		| 'feature_status'
		| 'feature_team_status'
		| 'feature_type'
		| 'feature_initiative'
		| 'feature_assigned_to_user'
		| 'feature_created_by_user'
		| 'feature_epic'
		| 'feature_end_date'
		| 'feature_start_date'
		| 'feature_tags'
		| 'feature_goals'
		| 'feature_key_results'
		| 'feature_release'
		| 'feature_watchers'
		| 'feature_iteration'
		| 'feature_record_risk'
		| 'feature_progress'
		| 'categories'
		| 'visibility'
		| 'roll_up_initiative'
		| 'time_frame'
		| 'rollup_goals'
		| 'target_metric'
		| 'starting_metric'
		| 'current_metric'
		| 'task_status'
		| 'due_date'
		| 'release_phase_name'
		| 'release_phase_start_date'
		| 'release_phase_end_date'
		| 'release_phase_progress'
		| 'release_phase_release'
		| 'requirement_name'
		| 'requirement_status'
		| 'requirement_team_status'
		| 'requirement_assigned_to_user'
		| 'requirement_created_by_user'
		| 'requirement_end_date'
		| 'requirement_start_date'
		| 'requirement_iteration'
		| 'requirement_record_risk'
		| 'approval_groups'
		| 'assignees'
		| 'collections'
		| 'current_date'
		| 'custom_field';
	/** The ID of the custom field definition used as the source for the updating action. */
	source_custom_field_definition_id?: string;
	/** The row of the worksheet used as the source for the updating action. */
	source_worksheet_row?: string;
};

export type AhaV3AutomationRecordValueConfigCollectionInput = {
	/** Inline collection. Capped at 25 records. */
	records: Array<AhaV3AutomationRecordValueConfigNestedInput>;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string;
	/** True if more records exist beyond this page */
	has_more: boolean;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string;
};

/** Default fields: id, type */
export type AhaV3AutomationRecordValueConfigNestedInput = {
	/** The ID of the record */
	id?: number;
	/** The type of the record */
	type?: string;
};

/** Default fields: to, custom_field_definition_id, values, subject, body */
export type AhaV3AutomationSendEmailConfigInput = {
	/** The recipient of the notification. */
	to?:
		| 'values'
		| 'custom_field'
		| 'assigned_to_user'
		| 'created_by_user'
		| 'owner'
		| 'initiative_assigned_to_user'
		| 'initiative_created_by_user'
		| 'release_owner'
		| 'release_created_by_user'
		| 'epic_assigned_to_user'
		| 'epic_created_by_user'
		| 'feature_assigned_to_user'
		| 'feature_created_by_user'
		| 'requirement_assigned_to_user'
		| 'requirement_created_by_user';
	/** The ID of the custom field definition associated with the notification recipient. */
	custom_field_definition_id?: AhaV3CustomFieldDefinitionNestedInput;
	/** The values associated with the notification recipient. Omitted by default. Request the field for inline records with default sub-fields, or choose sub-fields (e.g., ?fields=values[default]). Capped at 25 records. Only available on the top-level resource. */
	values?: AhaV3AutomationRecordValueConfigCollectionInput;
	/** The subject of the notification. */
	subject?: string;
	/** The body of the notification. */
	body?: string;
};

/** Default fields: field, values, change_type, field_worksheet_row, custom_field_definition */
export type AhaV3AutomationTriggerConditionConfigInput = {
	/** Field evaluated by the automation trigger condition. */
	field?: string;
	/** Values of the automation trigger condition. */
	values?: Array<string>;
	/** Type of change matched by the automation trigger condition. */
	change_type?: string;
	/** ID of the subfield evaluated by the automation trigger condition. */
	field_worksheet_row?: string;
	/** Custom field associated with the automation trigger condition. */
	custom_field_definition?: AhaV3CustomFieldDefinitionNestedInput;
};

/** Default fields: related_record_type, field, custom_field_definition_id, field_worksheet_row, action, sub_action, values, source, source_custom_field_definition_id, source_worksheet_row */
export type AhaV3AutomationUpdateFieldConfigInput = {
	/** The ID of the custom field definition if "field" is custom_field. */
	custom_field_definition_id?: string;
	/** The worksheet row of a worksheet custom field if applicable. */
	field_worksheet_row?: string;
	/** What type of action that will be performed on the field. If using set/add/remove, you must also provide the "values" parameter. If using copy, you must provide the "source" parameter. */
	action?: 'set' | 'cleared' | 'copy' | 'add' | 'remove';
	/** Additional information for the updating action. To specify relative date changes for date fields, or for record risk actions. */
	sub_action?:
		| 'same_day'
		| 'next_day'
		| '2_days_after'
		| '3_days_after'
		| '4_days_after'
		| '5_days_after'
		| '1_week_after'
		| '2_weeks_after'
		| '3_weeks_after'
		| '1_month_after'
		| '2_months_after'
		| '3_months_after'
		| '6_months_after'
		| '12_months_after'
		| 'flagged'
		| 'flagged_with_comment';
	/** The values that will be used for the updating action. Required when using set/add/remove actions. Use appropriate record IDs, or literal values depending on the field type. */
	values?: Array<string>;
	/** The source of the value for the updating action when copying from another field. */
	source?:
		| 'name'
		| 'status'
		| 'team_status'
		| 'type'
		| 'initiative'
		| 'assigned_to_user'
		| 'created_by_user'
		| 'epic'
		| 'end_date'
		| 'start_date'
		| 'tags'
		| 'goals'
		| 'key_results'
		| 'release'
		| 'watchers'
		| 'iteration'
		| 'record_risk'
		| 'progress'
		| 'initiative_name'
		| 'initiative_roll_up_initiative'
		| 'initiative_status'
		| 'initiative_time_frame'
		| 'initiative_end_date'
		| 'initiative_start_date'
		| 'initiative_goals'
		| 'initiative_key_results'
		| 'initiative_assigned_to_user'
		| 'initiative_created_by_user'
		| 'initiative_watchers'
		| 'initiative_progress'
		| 'initiative_record_risk'
		| 'release_name'
		| 'release_owner'
		| 'release_created_by_user'
		| 'release_status'
		| 'release_release_date'
		| 'release_development_started_on'
		| 'release_external_release_date'
		| 'release_initiatives'
		| 'release_goals'
		| 'release_key_results'
		| 'release_watchers'
		| 'release_progress'
		| 'epic_name'
		| 'epic_status'
		| 'epic_team_status'
		| 'epic_initiative'
		| 'epic_assigned_to_user'
		| 'epic_created_by_user'
		| 'epic_end_date'
		| 'epic_start_date'
		| 'epic_tags'
		| 'epic_goals'
		| 'epic_key_results'
		| 'epic_release'
		| 'epic_watchers'
		| 'epic_iteration'
		| 'epic_progress'
		| 'epic_record_risk'
		| 'owner'
		| 'release_date'
		| 'development_started_on'
		| 'external_release_date'
		| 'initiatives'
		| 'feature_name'
		| 'feature_status'
		| 'feature_team_status'
		| 'feature_type'
		| 'feature_initiative'
		| 'feature_assigned_to_user'
		| 'feature_created_by_user'
		| 'feature_epic'
		| 'feature_end_date'
		| 'feature_start_date'
		| 'feature_tags'
		| 'feature_goals'
		| 'feature_key_results'
		| 'feature_release'
		| 'feature_watchers'
		| 'feature_iteration'
		| 'feature_record_risk'
		| 'feature_progress'
		| 'categories'
		| 'visibility'
		| 'roll_up_initiative'
		| 'time_frame'
		| 'rollup_goals'
		| 'target_metric'
		| 'starting_metric'
		| 'current_metric'
		| 'task_status'
		| 'due_date'
		| 'release_phase_name'
		| 'release_phase_start_date'
		| 'release_phase_end_date'
		| 'release_phase_progress'
		| 'release_phase_release'
		| 'requirement_name'
		| 'requirement_status'
		| 'requirement_team_status'
		| 'requirement_assigned_to_user'
		| 'requirement_created_by_user'
		| 'requirement_end_date'
		| 'requirement_start_date'
		| 'requirement_iteration'
		| 'requirement_record_risk'
		| 'approval_groups'
		| 'assignees'
		| 'collections'
		| 'current_date'
		| 'custom_field';
	/** The ID of the custom field definition used as the source for the updating action. */
	source_custom_field_definition_id?: string;
	/** The row of the worksheet used as the source for the updating action. */
	source_worksheet_row?: string;
	/** The related record type to update for update_related_field actions. */
	related_record_type?:
		| 'feature'
		| 'release'
		| 'release_phase'
		| 'epic'
		| 'requirement'
		| 'idea'
		| 'initiative'
		| 'goal'
		| 'key_result'
		| 'task'
		| 'approval'
		| 'work_request';
	/** The field that will be updated. */
	field?:
		| 'name'
		| 'status'
		| 'team_status'
		| 'type'
		| 'initiative'
		| 'assigned_to_user'
		| 'created_by_user'
		| 'epic'
		| 'end_date'
		| 'start_date'
		| 'tags'
		| 'goals'
		| 'key_results'
		| 'score'
		| 'release'
		| 'watchers'
		| 'team'
		| 'iteration'
		| 'record_risk'
		| 'progress'
		| 'initial_estimate'
		| 'detailed_estimate'
		| 'record_links'
		| 'custom_field'
		| 'owner'
		| 'release_date'
		| 'development_started_on'
		| 'external_release_date'
		| 'initiatives'
		| 'roll_up_initiative'
		| 'time_frame'
		| 'rollup_goals'
		| 'target_metric'
		| 'starting_metric'
		| 'current_metric'
		| 'duplicate_idea'
		| 'categories'
		| 'visibility'
		| 'num_endorsements'
		| 'num_organizations'
		| 'submitted_idea_portal'
		| 'parent'
		| 'collections'
		| 'task_status'
		| 'due_date'
		| 'approval_groups'
		| 'assignees';
};

/** Default fields: id, name, key, type */
export type AhaV3CustomFieldDefinitionNestedInput = {
	/** Unique record ID. */
	id?: number;
	/** Name of the custom field definition. */
	name?: string;
	/** Internal name of the custom field definition, shown only to administrators. */
	internal_name?: string;
	/** Key of the custom field definition. Must be unique per record type and only use lowercase letters, numbers and underscores. */
	key?: string;
	/** Position of the field among the fields of its record type or custom table. For custom table fields this is the column order, and the field at position 1 is used as each record's name. Setting it moves the other fields to make room. */
	position?: number;
	/** Type of the custom field definition. */
	type?:
		| 'text'
		| 'note'
		| 'number'
		| 'date'
		| 'url'
		| 'checkbox'
		| 'attachment'
		| 'predefined_choice_list'
		| 'editable_choice_list'
		| 'predefined_tags'
		| 'tags'
		| 'conditional_choice'
		| 'scorecard'
		| 'worksheet'
		| 'many_to_many_relationship'
		| 'many_to_one_relationship'
		| 'one_to_many_relationship'
		| 'users'
		| 'workspaces'
		| 'goals'
		| 'initiatives'
		| 'key_results'
		| 'releases'
		| 'epics'
		| 'features'
		| 'ideas'
		| 'idea_categories'
		| 'organizations'
		| 'idea_created_by'
		| 'competitors'
		| 'personas'
		| 'creative_briefs';
	/** Record type the custom field definition belongs to. Custom table fields use custom_table. */
	record_type?:
		| 'project'
		| 'feature'
		| 'epic'
		| 'requirement'
		| 'release'
		| 'release_phase'
		| 'initiative'
		| 'goal'
		| 'key_result'
		| 'idea'
		| 'idea_endorsement'
		| 'idea_organization'
		| 'idea_user'
		| 'creative_brief'
		| 'persona'
		| 'competitor'
		| 'capacity_investment'
		| 'team'
		| 'program_increment'
		| 'task'
		| 'document'
		| 'study'
		| 'interview'
		| 'custom_table';
	/** Custom table the custom field definition belongs to if record_type is custom_table. */
	custom_table?: AhaV3CustomTableNestedInput;
	/** HTML description of the record. */
	description?: AhaV3NoteNestedInput;
	/** Text shown before the value of a number field. Null for other types. */
	prefix?: string;
	/** Text shown after the value of a number field. Null for other types. */
	suffix?: string;
	/** Whether a number field shows thousands separators. Always false for other types. */
	use_delimiters?: boolean;
	/** Label shown next to a checkbox field. Null for other types. */
	label?: string;
	/** How a predefined or editable choice list field shows its value. Null for other types. */
	display?: 'plain_text' | 'colored_labels';
	/** Which records a records field offers as values: all in the account, those in the record's workspace line or workspace, or those related to the record. The scopes available depend on the field type and record type. Null for other types. */
	scope?: 'account' | 'project_line' | 'project' | 'related';
	/** File extensions an attachment field accepts, from: csv, doc, docx, eml, gif, jpeg, mov, mp4, msg, pdf, png, ppt, pptx, tiff, txt, xls, xlsx. Null or empty allows every file type. Null for other types. */
	supported_file_types?: Array<string>;
	/** Custom table a relationship field links to; set on create only and null for other types. */
	linked_custom_table?: AhaV3CustomTableNestedInput;
	/** Which custom table records a many to many or many to one relationship field offers: all in the account, or those in the record's workspace and its parent lines. Idea organization fields only support account. Null for other types. */
	project_scope?: 'account' | 'project';
	/** Account scorecard a scorecard field uses; required for scorecard fields and null for other types. */
	scoring_system?: AhaV3ScoringSystemNestedInput;
	/** Date and time when the record was created. */
	created_at?: string;
	/** Date and time when the record was last updated. */
	updated_at?: string;
};

/** Custom field values to set. Property names are custom field definition keys, and each value is one of the supported input formats below, depending on the field type. Attachment fields are read-only and can't be set. */
export type AhaV3CustomFieldsInputInput = {
	[key: string]:
		| (
				| string
				| boolean
				| {
						/** Numeric ID of the option. Will take precedence over the name if both are provided. */
						id?: string;
						/** Name of the option, matched exactly and case-sensitively. */
						name?: string;
				  }
				| {
						/** Numeric ID of the option. */
						id: string;
				  }
				| Array<{
						/** Numeric ID of the option. Will take precedence over the name if both are provided. */
						id?: string;
						/** Name of the option, matched exactly and case-sensitively. */
						name?: string;
						/** Set to true to remove this record from the collection. Removing a record that is not linked does nothing. */
						_destroy?: boolean;
				  }>
				| Array<{
						/** Numeric ID of the record. */
						id?: string;
						/** Set to true to remove this record from the collection. Removing a record that is not linked does nothing. */
						_destroy?: boolean;
				  }>
				| {
						/** ID of an existing custom table record. */
						id: string;
				  }
				| Array<{
						/** ID of an existing custom table record. */
						id?: string;
						/** Set to true to remove this record from the collection. Removing a record that is not linked does nothing. */
						_destroy?: boolean;
				  }>
				| Array<{
						/** ID of the worksheet cell. */
						id: string;
						/** New value for the cell, or null to clear it. */
						value: (string | number | boolean) | null;
				  }>
				| {
						/** Total score to set, or null to clear it. Replaced by the calculated score when score_facts are also sent, and on the next recalculation. */
						score?: number | null;
						/** Metric values to set. Metrics must belong to the field's scorecard. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
						score_facts?: Array<AhaV3ScoreFactItemInputInput>;
				  }
		  )
		| null;
};

/** Default fields: id, name, key, created_at, updated_at */
export type AhaV3CustomTableNestedInput = {
	/** Unique record ID. */
	id?: number;
	/** Name of the record. */
	name?: string;
	/** Key of the custom table. Must be unique in the account and only use letters, numbers and underscores. */
	key?: string;
	/** HTML description of the record. */
	description?: AhaV3NoteNestedInput;
	/** Date and time when the record was created. */
	created_at?: string;
	/** Date and time when the record was last updated. */
	updated_at?: string;
};

/** Default fields: accent_color, font_family, font_size, alignment, show_reply_hint, quick_comments_enabled, thank_you_disabled, status_changed_disabled, admin_response_disabled, new_comment_disabled, new_mention_disabled */
export type AhaV3EmailBrandingInput = {
	/** Accent color used in idea portal emails, as a hex value. */
	accent_color?: string;
	/** Font family used in idea portal emails. */
	font_family?: 'sans-serif' | 'serif';
	/** Font size used in idea portal emails. */
	font_size?: '12px' | '14px' | '16px' | '18px' | '20px';
	/** Text alignment used in idea portal emails. */
	alignment?: 'left' | 'center';
	/** Whether the reply hint is shown in idea portal emails. */
	show_reply_hint?: boolean;
	/** Whether quick comments are enabled in idea portal emails. */
	quick_comments_enabled?: boolean;
	/** Whether the thank you email is disabled for the idea portal. */
	thank_you_disabled?: boolean;
	/** Whether the status changed email is disabled for the idea portal. */
	status_changed_disabled?: boolean;
	/** Whether the admin response email is disabled for the idea portal. */
	admin_response_disabled?: boolean;
	/** Whether the new comment email is disabled for the idea portal. */
	new_comment_disabled?: boolean;
	/** Whether the new mention email is disabled for the idea portal. */
	new_mention_disabled?: boolean;
};

/** Identifies a record by `id` or `reference_num`. A key whose value is null, or a string that is empty or only whitespace, counts as missing. If an item has more than one, `id` takes precedence when present and not missing, and the others are ignored. */
export type AhaV3GoalItemInputInput = {
	/** Numeric ID of the goal. Will take precedence over the reference_num if both are provided. */
	id?: string;
	/** Reference number of the goal, for example DEMO-G-1. */
	reference_num?: string;
	/** Set to true to remove this record from the collection. Removing a record that is not linked does nothing. */
	_destroy?: boolean;
};

/** Identifies a record by `id`. A key whose value is null, or a string that is empty or only whitespace, counts as missing. */
export type AhaV3IdeaUserItemInputInput = {
	/** Numeric ID of the idea user to add or remove as a contact. Required. */
	id?: string;
	/** Set to true to remove this record from the collection. Removing a record that is not linked does nothing. */
	_destroy?: boolean;
};

/** Identifies a record by `id` or `reference_num`. A key whose value is null, or a string that is empty or only whitespace, counts as missing. If an item has more than one, `id` takes precedence when present and not missing, and the others are ignored. */
export type AhaV3KeyResultItemInputInput = {
	/** Numeric ID of the key result. Will take precedence over the reference_num if both are provided. */
	id?: string;
	/** Reference number of the key result, for example DEMO-G-1-KR-1. */
	reference_num?: string;
	/** Set to true to remove this record from the collection. Removing a record that is not linked does nothing. */
	_destroy?: boolean;
};

/** Identifies a record by `id`. A key whose value is null, or a string that is empty or only whitespace, counts as missing. */
export type AhaV3LayoutItemInputInput = {
	/** Numeric ID of the layout to add the field to or remove it from. Required. */
	id?: string;
	/** Set to true to remove this record from the collection. Removing a record that is not linked does nothing. */
	_destroy?: boolean;
};

/** Default fields: id, body */
export type AhaV3NoteNestedInput = {
	/** Unique record ID. */
	id?: number;
	/** Body of the note. */
	body?: string;
	/** Editor version of the note. */
	editor_version?: number;
	/** Date and time when the record was created. */
	created_at?: string;
	/** Date and time when the record was last updated. */
	updated_at?: string;
};

/** Default fields: accent_color, header_color, header_text_color, main_body_text_color, primary_color, primary_text_color, main_background_color, side_navigation_background_color, side_navigation_text_color, secondary_color, secondary_text_color, selected_menu_item_color,… */
export type AhaV3PortalBrandingInput = {
	/** Accent color of the idea portal, as a hex value. */
	accent_color?: string;
	/** Header background color of the idea portal, as a hex value. */
	header_color?: string;
	/** Header text color of the idea portal, as a hex value. */
	header_text_color?: string;
	/** Main body text color of the idea portal, as a hex value. */
	main_body_text_color?: string;
	/** Primary color of the idea portal, as a hex value. */
	primary_color?: string;
	/** Primary text color of the idea portal, as a hex value. */
	primary_text_color?: string;
	/** Main background color of the idea portal, as a hex value. */
	main_background_color?: string;
	/** Side navigation background color of the idea portal, as a hex value. */
	side_navigation_background_color?: string;
	/** Side navigation text color of the idea portal, as a hex value. */
	side_navigation_text_color?: string;
	/** Secondary color of the idea portal, as a hex value. */
	secondary_color?: string;
	/** Secondary text color of the idea portal, as a hex value. */
	secondary_text_color?: string;
	/** Selected menu item color of the idea portal, as a hex value. */
	selected_menu_item_color?: string;
	/** Selected menu item text color of the idea portal, as a hex value. */
	selected_menu_item_text_color?: string;
	/** Link text color of the idea portal, as a hex value. */
	link_text_color?: string;
	/** Panel background color of the idea portal, as a hex value. */
	panel_background_color?: string;
};

/** Identifies a record by `scoring_system_metric_id` or `value`. A key whose value is null, or a string that is empty or only whitespace, counts as missing. If an item has more than one, `scoring_system_metric_id` takes precedence when present and not missing, and the others are ignored. */
export type AhaV3ScoreFactItemInputInput = {
	/** Numeric ID of the scoring system metric. Required. */
	scoring_system_metric_id?: string;
	/** Value to set for the metric. Updates the score fact's value; required unless _destroy is true. */
	value?: number;
	/** Set to true to remove this record from the collection. Removing a record that is not linked does nothing. */
	_destroy?: boolean;
};

/** Default fields: id, name */
export type AhaV3ScoringSystemNestedInput = {
	/** Unique record ID. */
	id?: number;
	/** Name of the scorecard. */
	name?: string;
};

/** Identifies a record by `id` or `name`. A key whose value is null, or a string that is empty or only whitespace, counts as missing. If an item has more than one, `id` takes precedence when present and not missing, and the others are ignored. */
export type AhaV3TagItemInputInput = {
	/** Numeric ID of the tag. Will take precedence over the name if both are provided. */
	id?: string;
	/** Name of the tag, matched case-sensitively. */
	name?: string;
	/** Set to true to remove this record from the collection. Removing a record that is not linked does nothing. */
	_destroy?: boolean;
};

export type AhaV3TaskAssignmentItemInputInput = {
	/** ID of the assigned user, approval group, or workspace. */
	id: string;
	/** Type of the assigned record. */
	type: 'user' | 'approval_group' | 'project';
	status?:
		| 'pending'
		| 'completed'
		| 'approved'
		| 'approved_conditionally'
		| 'rejected'
		| 'skipped';
	/** Remove the assignment identified by id and type. */
	_destroy?: boolean;
};

/** Identifies a record by `id`. A key whose value is null, or a string that is empty or only whitespace, counts as missing. */
export type AhaV3WatcherItemInputInput = {
	/** Numeric ID of the user to add or remove as a watcher. Required. */
	id?: string;
	/** Set to true to remove this record from the collection. Removing a record that is not linked does nothing. */
	_destroy?: boolean;
};

export type AhaV3WorksheetRowItemInputInput = {
	/** ID of an existing row to update or remove. Omit to add a new row at the end. */
	id?: string;
	/** Whether the row is a field or a section heading. Required for new rows; cannot be changed. */
	type?: 'field' | 'section';
	/** Name of the field, or the text of the section heading. */
	name?: string;
	/** Value or equation of a field row. */
	equation?: string;
	/** Value format of a field row. New field rows default to number. */
	format?: 'string' | 'number' | 'percent' | 'currency' | 'date' | 'boolean';
	/** Decimal places (0, 1, 2) of a number or percent row. */
	precision?: number;
	/** Whether a number or percent row shows thousands separators. */
	show_thousand_separator?: boolean;
	/** Currency of a currency row. */
	currency?: 'us_dollar' | 'euro' | 'pound' | 'yen';
	/** Date format of a date row. */
	date_format?:
		| 'american'
		| 'standard'
		| 'computer'
		| 'month'
		| 'full_text_month_year'
		| 'abbrev_text_month_year';
	/** Remove the row identified by id. */
	_destroy?: boolean;
};

export type AhaOutput0V1AccountbackupsGetResponse = {
	account_backup?: {
		id?: string | null;
		status_code?: number | null;
		status_description?: string | null;
		created_at?: string | null;
	} | null;
};

export type AhaOutput0V1AccountbackupsPostResponse = {
	account_backup?: {
		id?: string | null;
		status_code?: number | null;
		status_description?: string | null;
		created_at?: string | null;
	} | null;
};

export type AhaOutput0V1AssistantusageGetResponse = {
	users?: Array<{
		id?: number | null;
		name?: string | null;
		email?: string | null;
		message_count?: number | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1AttachmentsPostResponse = {
	attachment?: {
		id?: string | null;
		download_url?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		original_file_size?: number | null;
		content_type?: string | null;
		file_name?: string | null;
		file_size?: number | null;
	} | null;
};

export type AhaOutput0V1AuditsGetResponse = {
	audits?: Array<AhaJsonValue> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1CapacityestimatevaluesDeleteResponse = {
	updated?: Array<{
		id?: string | null;
		team_id?: null;
		team_membership_id?: null;
		period_start?: null;
		total?: number | null;
		computed?: boolean | null;
		ignored?: boolean | null;
	}> | null;
	destroyed?: Array<{
		id?: string | null;
		team_id?: number | null;
		team_membership_id?: null;
		period_start?: string | null;
		total?: number | null;
		computed?: boolean | null;
		ignored?: boolean | null;
	}> | null;
};

export type AhaOutput0V1CapacityestimatevaluesGetResponse = {
	estimate_values?: Array<{
		id?: string | null;
		team_id?: null;
		team_membership_id?: null;
		period_start?: string | null;
		total?: number | null;
		computed?: boolean | null;
		ignored?: boolean | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1CapacityestimatevaluesPostResponse = {
	updated?: Array<{
		id?: string | null;
		team_id?: number | null;
		team_membership_id?: null;
		period_start?: string | null;
		total?: number | null;
		computed?: boolean | null;
		ignored?: boolean | null;
	}> | null;
	destroyed?: Array<AhaJsonValue> | null;
};

export type AhaOutput0V1CapacityestimatevaluesPutResponse = {
	updated?: Array<{
		id?: string | null;
		team_id?: number | null;
		team_membership_id?: null;
		period_start?: null;
		total?: number | null;
		computed?: boolean | null;
		ignored?: boolean | null;
	}> | null;
	destroyed?: Array<AhaJsonValue> | null;
};

export type AhaOutput0V1CapacityinvestmentsGetResponse = {
	capacity_investments?: Array<{
		id?: string | null;
		capacity_scenario_id?: string | null;
		total?: null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1CapacityinvestmentsPostResponse = {
	capacity_investment?: {
		id?: string | null;
		capacity_scenario_id?: string | null;
		total?: number | null;
		estimate_source?: string | null;
		date_source?: string | null;
		start_date?: string | null;
		end_date?: string | null;
		initiative?: {
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
		estimate_values?: Array<{
			id?: string | null;
			team_id?: null;
			team_membership_id?: null;
			period_start?: null;
			total?: string | null;
			computed?: string | null;
			ignored?: string | null;
		}> | null;
		custom_fields?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1CapacityinvestmentsPutResponse = {
	capacity_investment?: {
		id?: string | null;
		capacity_scenario_id?: string | null;
		total?: null;
		estimate_source?: string | null;
		date_source?: string | null;
		start_date?: string | null;
		end_date?: string | null;
		initiative?: {
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
		estimate_values?: Array<AhaJsonValue> | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1CapacityscenariosGetResponse = {
	capacity_scenario?: {
		id?: number | null;
		name?: string | null;
		planning_interval?: string | null;
		planning_start_date?: string | null;
		planning_end_date?: string | null;
		estimate_value_layout?: string | null;
		data_entry_units?: string | null;
		archived?: boolean | null;
	} | null;
};

export type AhaOutput0V1CommentsGetResponse = {
	comments?: Array<{
		id?: string | null;
		body?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		parent_comment_id?: null;
		user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
		url?: string | null;
		resource?: string | null;
		commentable?: {
			type?: string | null;
			id?: string | null;
			product_id?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1CommentsPostResponse = {
	comment?: {
		id?: string | null;
		body?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		parent_comment_id?: null;
		user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
		url?: string | null;
		resource?: string | null;
		commentable?: {
			type?: string | null;
			id?: string | null;
			product_id?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1CompetitorsGetResponse = {
	competitors?: Array<{
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1CompetitorsPostResponse = {
	competitor?: {
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
		color?: number | null;
		reference_num?: string | null;
		subtitle?: null;
		updated_at?: string | null;
		url?: string | null;
		resource?: string | null;
		custom_fields?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
	} | null;
};

export type AhaOutput0V1CompetitorsPutResponse = {
	competitor?: {
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
		color?: number | null;
		reference_num?: string | null;
		subtitle?: null;
		updated_at?: string | null;
		url?: string | null;
		resource?: string | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
		comments_count?: number | null;
	} | null;
};

export type AhaOutput0V1CreativebriefsGetResponse = {
	creative_briefs?: Array<{
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1CreativebriefsPostResponse = {
	creative_brief?: {
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
		color?: number | null;
		updated_at?: string | null;
		url?: string | null;
		resource?: string | null;
		custom_fields?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
	} | null;
};

export type AhaOutput0V1CreativebriefsPutResponse = {
	creative_brief?: {
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
		color?: number | null;
		updated_at?: string | null;
		url?: string | null;
		resource?: string | null;
		custom_fields?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
	} | null;
};

export type AhaOutput0V1CustomLayoutsGetResponse = {
	id?: number | null;
	screenable_type?: string | null;
	name?: string | null;
	custom_field_definitions?: Array<{
		required?: boolean | null;
		id?: number | null;
		key?: string | null;
		position?: number | null;
		name?: string | null;
		type?: string | null;
		api_type?: string | null;
		can_be_required_on_form?: boolean | null;
	}> | null;
};

export type AhaOutput0V1CustomfieldoptionsDeleteResponse = {
	id?: string | null;
	value?: string | null;
	color?: number | null;
	hidden?: boolean | null;
};

export type AhaOutput0V1CustomfieldoptionsGetResponse = {
	custom_field_options?: Array<{
		id?: string | null;
		value?: string | null;
		color?: number | null;
		hidden?: boolean | null;
	}> | null;
};

export type AhaOutput0V1CustomfieldoptionsPostResponse = {
	id?: string | null;
	value?: string | null;
	color?: number | null;
	hidden?: boolean | null;
};

export type AhaOutput0V1CustomfieldoptionsPutResponse = {
	id?: string | null;
	value?: string | null;
	color?: number | null;
	hidden?: boolean | null;
};

export type AhaOutput0V1CustomfieldsGetResponse = {
	options?: Array<{
		text?: string | null;
		value?: string | null;
		meta?: {
			color?: string | null;
		} | null;
	}> | null;
};

export type AhaOutput0V1CustomreportsGetResponse = {
	top_level_columns?: Array<number> | null;
	columns?: {
		'1'?: {
			ref?: number | null;
			parent_ref?: null;
			child_refs?: Array<AhaJsonValue> | null;
			id?: number | null;
			plain_value?: string | null;
			html_value?: string | null;
			rich_value?: string | null;
			field_definition_ref?: number | null;
		} | null;
		'2'?: {
			ref?: number | null;
			parent_ref?: null;
			child_refs?: Array<AhaJsonValue> | null;
			id?: number | null;
			plain_value?: string | null;
			html_value?: string | null;
			rich_value?: string | null;
			field_definition_ref?: number | null;
		} | null;
		'3'?: {
			ref?: number | null;
			parent_ref?: null;
			child_refs?: Array<AhaJsonValue> | null;
			id?: number | null;
			plain_value?: string | null;
			html_value?: string | null;
			rich_value?: string | null;
			field_definition_ref?: number | null;
		} | null;
	} | null;
	top_level_rows?: Array<number> | null;
	rows?: {
		'4'?: {
			ref?: number | null;
			parent_ref?: null;
			child_refs?: Array<AhaJsonValue> | null;
			id?: number | null;
			plain_value?: string | null;
			html_value?: string | null;
			rich_value?: string | null;
			field_definition_ref?: number | null;
		} | null;
		'5'?: {
			ref?: number | null;
			parent_ref?: null;
			child_refs?: Array<AhaJsonValue> | null;
			id?: number | null;
			plain_value?: string | null;
			html_value?: string | null;
			rich_value?: string | null;
			field_definition_ref?: number | null;
		} | null;
		'6'?: {
			ref?: number | null;
			parent_ref?: null;
			child_refs?: Array<AhaJsonValue> | null;
			id?: number | null;
			plain_value?: string | null;
			html_value?: string | null;
			rich_value?: string | null;
			field_definition_ref?: number | null;
		} | null;
	} | null;
	cells?: Array<Array<Array<string>>> | null;
	field_definitions?: {
		'7'?: {
			ref?: number | null;
			table?: string | null;
			field?: string | null;
			title?: string | null;
		} | null;
		'8'?: {
			ref?: number | null;
			table?: string | null;
			field?: string | null;
			title?: string | null;
		} | null;
		'9'?: {
			ref?: number | null;
			table?: string | null;
			field?: string | null;
			title?: string | null;
		} | null;
		'10'?: {
			ref?: number | null;
			table?: string | null;
			field?: string | null;
			title?: string | null;
		} | null;
		'11'?: {
			ref?: number | null;
			table?: string | null;
			field?: string | null;
			title?: string | null;
		} | null;
		'12'?: {
			ref?: number | null;
			table?: string | null;
			field?: string | null;
			title?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1CustomtablerecordsGetResponse = {
	custom_object_records?: Array<{
		id?: string | null;
		product_id?: string | null;
		key?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		custom_fields?: Array<string> | null;
		custom_object_links?: Array<string> | null;
		linked_records?: Array<AhaJsonValue> | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1CustomtablerecordsPostResponse = {
	custom_object_record?: {
		id?: string | null;
		product_id?: string | null;
		key?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
		custom_object_links?: Array<AhaJsonValue> | null;
		linked_records?: Array<AhaJsonValue> | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1CustomtablerecordsPutResponse = {
	custom_object_record?: {
		id?: string | null;
		product_id?: string | null;
		key?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
		custom_object_links?: Array<AhaJsonValue> | null;
		linked_records?: Array<{
			key?: string | null;
			name?: string | null;
			record_type?: string | null;
			record_id?: string | null;
		}> | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1DeletionsGetResponse = {
	deletions?: Array<AhaJsonValue> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: string | null;
	} | null;
};

export type AhaOutput0V1DeletionsPostResponse = {
	deletion?: {
		id?: string | null;
		deleted_at?: string | null;
		status?: string | null;
		record?: {
			name?: string | null;
			type?: string | null;
			reference_num?: string | null;
		} | null;
		deleted_by?: {
			id?: number | null;
			name?: string | null;
			email?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1DiscoverygroupsGetResponse = {
	discovery_group?: {
		id?: string | null;
		name?: string | null;
		color?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		idea_users_count?: number | null;
	} | null;
};

export type AhaOutput0V1DiscoverygroupsPostResponse = {
	discovery_group?: {
		id?: string | null;
		name?: string | null;
		color?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		idea_users_count?: number | null;
	} | null;
};

export type AhaOutput0V1DiscoverygroupsPutResponse = {
	discovery_group?: {
		id?: string | null;
		name?: string | null;
		color?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		idea_users_count?: number | null;
	} | null;
};

export type AhaOutput0V1EpicsGetResponse = {
	epics?: Array<{
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		created_at?: string | null;
		url?: string | null;
		resource?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1EpicsPostResponse = {
	epic?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		initiative_reference_num?: null;
		position?: number | null;
		score?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		start_date?: null;
		due_date?: null;
		product_id?: string | null;
		progress?: number | null;
		progress_source?: string | null;
		duration_source?: string | null;
		status_changed_on?: string | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
		integration_fields?: Array<AhaJsonValue> | null;
		url?: string | null;
		resource?: string | null;
		release?: {
			id?: string | null;
			product_id?: string | null;
			reference_num?: string | null;
			name?: string | null;
			start_date?: string | null;
			release_date?: string | null;
			parking_lot?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
			integration_fields?: Array<string> | null;
			owner?: {
				id?: string | null;
				name?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			project?: {
				id?: string | null;
				reference_prefix?: string | null;
				name?: string | null;
				product_line?: string | null;
				created_at?: string | null;
				url?: string | null;
				workspace_type?: string | null;
			} | null;
		} | null;
		assigned_to_user?: {
			default_assignee?: boolean | null;
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		features?: Array<AhaJsonValue> | null;
		goals?: Array<AhaJsonValue> | null;
		key_results?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
		score_facts?: Array<AhaJsonValue> | null;
		tags?: Array<AhaJsonValue> | null;
		full_tags?: Array<AhaJsonValue> | null;
		custom_fields?: Array<AhaJsonValue> | null;
		workflow_status_times?: Array<{
			status_id?: string | null;
			status_name?: string | null;
			started_at?: string | null;
			ended_at?: null;
		}> | null;
		epic_links?: Array<AhaJsonValue> | null;
		master_feature_only_original_estimate?: number | null;
		master_feature_only_remaining_estimate?: number | null;
		master_feature_only_work_done?: null;
		epic_only_original_estimate?: number | null;
		epic_only_remaining_estimate?: number | null;
		epic_only_work_done?: null;
		watchers?: Array<{
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1FeaturesGetResponse = {
	features?: Array<{
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		created_at?: string | null;
		product_id?: string | null;
		url?: string | null;
		resource?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1FeaturesPostResponse = {
	feature?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		initiative_reference_num?: null;
		release_reference_num?: string | null;
		epic_reference_num?: null;
		position?: number | null;
		score?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		start_date?: null;
		due_date?: null;
		product_id?: string | null;
		progress?: number | null;
		progress_source?: string | null;
		status_changed_on?: string | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		workflow_kind?: {
			id?: string | null;
			name?: string | null;
		} | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
		integration_fields?: Array<AhaJsonValue> | null;
		url?: string | null;
		resource?: string | null;
		release?: {
			id?: string | null;
			product_id?: string | null;
			reference_num?: string | null;
			name?: string | null;
			start_date?: string | null;
			release_date?: string | null;
			parking_lot?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
			integration_fields?: Array<string> | null;
			owner?: {
				id?: string | null;
				name?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			project?: {
				id?: string | null;
				reference_prefix?: string | null;
				name?: string | null;
				product_line?: string | null;
				created_at?: string | null;
				url?: string | null;
				workspace_type?: string | null;
			} | null;
		} | null;
		assigned_to_user?: {
			default_assignee?: boolean | null;
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		requirements?: Array<AhaJsonValue> | null;
		goals?: Array<AhaJsonValue> | null;
		key_results?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
		score_facts?: Array<AhaJsonValue> | null;
		tags?: Array<AhaJsonValue> | null;
		full_tags?: Array<AhaJsonValue> | null;
		custom_fields?: Array<AhaJsonValue> | null;
		feature_links?: Array<AhaJsonValue> | null;
		workflow_status_times?: Array<{
			status_id?: string | null;
			status_name?: string | null;
			started_at?: string | null;
			ended_at?: null;
		}> | null;
		feature_only_original_estimate?: null;
		feature_only_remaining_estimate?: null;
		feature_only_work_done?: null;
		watchers?: Array<{
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1GoalsGetResponse = {
	goals?: Array<{
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		effort?: number | null;
		value?: number | null;
		color?: string | null;
		position?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		product_id?: string | null;
		progress?: null;
		progress_source?: string | null;
		url?: string | null;
		resource?: string | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: string | null;
		} | null;
		success_metric?: {
			name?: string | null;
			description?: string | null;
			workflow_status?: string | null;
		} | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: string | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		time_frame?: {
			id?: string | null;
			name?: string | null;
		} | null;
		initiatives?: Array<AhaJsonValue> | null;
		key_results?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
		features?: Array<AhaJsonValue> | null;
		releases?: Array<AhaJsonValue> | null;
		custom_fields?: Array<AhaJsonValue> | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1GoalsPostResponse = {
	goal?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		effort?: number | null;
		value?: number | null;
		color?: string | null;
		position?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		product_id?: string | null;
		progress?: number | null;
		progress_source?: string | null;
		url?: string | null;
		resource?: string | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		success_metric?: {
			name?: string | null;
			description?: {
				id?: string | null;
				body?: string | null;
				notable_id?: string | null;
				notable_type?: string | null;
				editor_version?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				attachments?: string | null;
			} | null;
			workflow_status?: {
				id?: string | null;
				name?: string | null;
				position?: string | null;
				complete?: string | null;
				color?: string | null;
				workflow_status_category?: null;
			} | null;
			workflow_status_times?: Array<string> | null;
		} | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		initiatives?: Array<AhaJsonValue> | null;
		key_results?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
		features?: Array<AhaJsonValue> | null;
		releases?: Array<AhaJsonValue> | null;
		custom_fields?: Array<AhaJsonValue> | null;
		watchers?: Array<{
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1GoalsPutResponse = {
	goal?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		effort?: number | null;
		value?: number | null;
		color?: string | null;
		position?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		product_id?: string | null;
		progress?: null;
		progress_source?: string | null;
		url?: string | null;
		resource?: string | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		success_metric?: {
			name?: string | null;
			description?: {
				id?: string | null;
				body?: string | null;
				notable_id?: string | null;
				notable_type?: string | null;
				editor_version?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				attachments?: string | null;
			} | null;
			workflow_status?: {
				id?: string | null;
				name?: string | null;
				position?: string | null;
				complete?: string | null;
				color?: string | null;
				workflow_status_category?: string | null;
			} | null;
		} | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		initiatives?: Array<{
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
			description?: string | null;
			integration_fields?: string | null;
		}> | null;
		key_results?: Array<{
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			url?: string | null;
			position?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			progress?: null;
			target_metric?: string | null;
			starting_metric?: string | null;
			current_metric?: string | null;
		}> | null;
		comments_count?: number | null;
		features?: Array<{
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			product_id?: string | null;
			url?: string | null;
			resource?: string | null;
		}> | null;
		releases?: Array<{
			id?: string | null;
			product_id?: string | null;
			reference_num?: string | null;
			name?: string | null;
			start_date?: string | null;
			release_date?: string | null;
			parking_lot?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
			integration_fields?: string | null;
			owner?: string | null;
			project?: string | null;
		}> | null;
		custom_fields?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1HistoricalAuditsGetResponse = {
	historical_audits?: Array<{
		auditable_id?: number | null;
		auditable_type?: string | null;
		id?: string | null;
		name?: string | null;
		email?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		dates_active?: Array<string> | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1HistoricalAuditsPostResponse = {
	search_id?: string | null;
};

export type AhaOutput0V1IdeaPortalsGetResponse = {
	idea_portals?: Array<{
		id?: string | null;
		title?: string | null;
		portal_enabled?: boolean | null;
		access_type?: string | null;
		external_url?: string | null;
		created_at?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1IdeaPortalsPostResponse = {
	idea_portals?: Array<{
		id?: string | null;
		title?: string | null;
		portal_enabled?: boolean | null;
		access_type?: string | null;
		external_url?: string | null;
		created_at?: string | null;
	}> | null;
};

export type AhaOutput0V1IdeaPortalsPutResponse = {
	idea_portals?: Array<{
		id?: string | null;
		title?: string | null;
		portal_enabled?: boolean | null;
		access_type?: string | null;
		external_url?: string | null;
		created_at?: string | null;
	}> | null;
};

export type AhaOutput0V1IdeacategoriesGetResponse = {
	idea_categories?: Array<{
		id?: string | null;
		name?: string | null;
		parent_id?: null;
		project_id?: number | null;
		created_at?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1IdeacategoriesPostResponse = {
	id?: string | null;
	name?: string | null;
	parent_id?: null;
	project_id?: number | null;
	created_at?: string | null;
};

export type AhaOutput0V1IdeacommentsGetResponse = {
	idea_comments?: Array<{
		id?: string | null;
		idea_id?: string | null;
		body?: string | null;
		visibility?: string | null;
		attachments?: Array<AhaJsonValue> | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1IdeacommentsPostResponse = {
	idea_comment?: {
		id?: string | null;
		idea_id?: string | null;
		body?: string | null;
		updated_at?: string | null;
		created_at?: string | null;
		visibility?: string | null;
		parent_idea_comment_id?: null;
		idea_commenter_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		idea?: {
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workflow_status?: {
				id?: string | null;
				name?: string | null;
				position?: string | null;
				complete?: string | null;
				color?: string | null;
				workflow_status_category?: null;
			} | null;
			description?: {
				id?: string | null;
				body?: string | null;
				notable_id?: string | null;
				notable_type?: string | null;
				editor_version?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				attachments?: string | null;
			} | null;
			url?: string | null;
			resource?: string | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1IdeacommentsPutResponse = {
	idea_comment?: {
		id?: string | null;
		idea_id?: string | null;
		body?: string | null;
		updated_at?: string | null;
		created_at?: string | null;
		visibility?: string | null;
		parent_idea_comment_id?: null;
		idea_commenter_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		idea?: {
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workflow_status?: {
				id?: string | null;
				name?: string | null;
				position?: string | null;
				complete?: string | null;
				color?: string | null;
				workflow_status_category?: null;
			} | null;
			description?: {
				id?: string | null;
				body?: string | null;
				notable_id?: string | null;
				notable_type?: string | null;
				editor_version?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				attachments?: string | null;
			} | null;
			url?: string | null;
			resource?: string | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1IdeasGetResponse = {
	ideas?: Array<{
		id?: string | null;
		name?: string | null;
		product_id?: string | null;
		votes?: number | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1IdeasPostResponse = {
	idea?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		score?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		product_id?: string | null;
		votes?: number | null;
		initial_votes?: number | null;
		status_changed_at?: string | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		visibility?: string | null;
		admin_response?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
			responded_by_user?: {
				id?: string | null;
				name?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
		} | null;
		url?: string | null;
		resource?: string | null;
		product?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		created_by_portal_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
		} | null;
		created_by_idea_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			title?: null;
		} | null;
		assigned_to_user?: null;
		endorsements_count?: number | null;
		comments_count?: number | null;
		score_facts?: Array<AhaJsonValue> | null;
		tags?: Array<string> | null;
		full_tags?: Array<{
			id?: string | null;
			name?: string | null;
			color?: string | null;
		}> | null;
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			parent_id?: null;
			project_id?: string | null;
			created_at?: string | null;
		}> | null;
		themes?: Array<AhaJsonValue> | null;
		custom_fields?: Array<AhaJsonValue> | null;
		workflow_status_times?: Array<{
			status_id?: string | null;
			status_name?: string | null;
			started_at?: string | null;
			ended_at?: null;
		}> | null;
		submitted_idea_portal_record_url?: string | null;
		integration_fields?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1IdeasPutResponse = {
	idea?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		score?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		product_id?: string | null;
		votes?: number | null;
		initial_votes?: number | null;
		status_changed_at?: string | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: {
				id?: string | null;
				name?: string | null;
			} | null;
		} | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		visibility?: string | null;
		url?: string | null;
		resource?: string | null;
		product?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		assigned_to_user?: null;
		feature?: {
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			product_id?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
		endorsements_count?: number | null;
		comments_count?: number | null;
		score_facts?: Array<{
			id?: string | null;
			value?: string | null;
			name?: string | null;
		}> | null;
		tags?: Array<string> | null;
		full_tags?: Array<{
			id?: string | null;
			name?: string | null;
			color?: string | null;
		}> | null;
		categories?: Array<{
			id?: string | null;
			name?: string | null;
			parent_id?: string | null;
			project_id?: string | null;
			created_at?: string | null;
		}> | null;
		themes?: Array<AhaJsonValue> | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
		custom_object_links?: Array<{
			key?: string | null;
			name?: string | null;
			record_type?: string | null;
			record_ids?: string | null;
		}> | null;
		workflow_status_times?: Array<{
			status_id?: string | null;
			status_name?: string | null;
			started_at?: string | null;
			ended_at?: null;
		}> | null;
		submitted_idea_portal_record_url?: string | null;
		integration_fields?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1IdeasportalusersGetResponse = {
	portal_user?: {
		id?: string | null;
		email?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		idea_portal_id?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		enabled?: boolean | null;
		verified?: boolean | null;
		employee?: boolean | null;
		max_endorsements_override?: null;
		idea_user_id?: string | null;
		unsubscribed?: boolean | null;
		unsubscribed_from_weekly_emails?: null;
	} | null;
};

export type AhaOutput0V1IdeasportalusersPostResponse = {
	portal_user?: {
		id?: string | null;
		email?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		idea_portal_id?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		enabled?: boolean | null;
		verified?: boolean | null;
		employee?: boolean | null;
		max_endorsements_override?: null;
		idea_user_id?: string | null;
		unsubscribed?: boolean | null;
		unsubscribed_from_weekly_emails?: null;
	} | null;
};

export type AhaOutput0V1IdeasportalusersPutResponse = {
	portal_user?: {
		id?: string | null;
		email?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		idea_portal_id?: string | null;
		first_name?: string | null;
		last_name?: string | null;
		enabled?: boolean | null;
		verified?: boolean | null;
		employee?: boolean | null;
		max_endorsements_override?: null;
		idea_user_id?: string | null;
		unsubscribed?: boolean | null;
		unsubscribed_from_weekly_emails?: null;
	} | null;
};

export type AhaOutput0V1IdeasportalusersubscriptionsGetResponse = {
	portal_user_subscriptions?: {
		preferences?: Array<{
			type?: string | null;
			id?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1IdeasportalusersubscriptionsPostResponse = {
	portal_user_subscriptions?: {
		preferences?: Array<{
			type?: string | null;
			id?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1IdeasubscriptionsGetResponse = {
	idea_subscription?: {
		id?: string | null;
		idea_id?: string | null;
		idea?: {
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1IdeasubscriptionsPostResponse = {
	idea_subscription?: {
		id?: string | null;
		idea_id?: string | null;
		created_at?: string | null;
		portal_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
		} | null;
		idea?: {
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workflow_status?: {
				id?: string | null;
				name?: string | null;
				position?: string | null;
				complete?: string | null;
				color?: string | null;
				workflow_status_category?: null;
			} | null;
			description?: {
				id?: string | null;
				body?: string | null;
				notable_id?: string | null;
				notable_type?: string | null;
				editor_version?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				attachments?: string | null;
			} | null;
			url?: string | null;
			resource?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1IdeathemesGetResponse = {
	idea_theme?: {
		id?: string | null;
		reference_num?: string | null;
		name?: string | null;
		created_at?: string | null;
		description?: null;
		product?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		ideas?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1IdeathemesPostResponse = {
	idea_theme?: {
		id?: string | null;
		reference_num?: string | null;
		name?: string | null;
		created_at?: string | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		product?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		ideas?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1IdeathemesPutResponse = {
	idea_theme?: {
		id?: string | null;
		reference_num?: string | null;
		name?: string | null;
		created_at?: string | null;
		description?: null;
		product?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		ideas?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1IdeausersPostResponse = {
	idea_user?: {
		id?: string | null;
		name?: string | null;
		email?: string | null;
		created_at?: string | null;
		idea_organizations?: Array<AhaJsonValue> | null;
		custom_fields?: Array<AhaJsonValue> | null;
		integration_fields?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1IdeausersPutResponse = {
	idea_user?: {
		id?: string | null;
		name?: string | null;
		email?: string | null;
		created_at?: string | null;
		idea_organizations?: Array<{
			id?: string | null;
			name?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
		}> | null;
		custom_fields?: Array<AhaJsonValue> | null;
		integration_fields?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1IdeavotesGetResponse = {
	idea_endorsements?: Array<{
		id?: string | null;
		idea_id?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		value?: null;
		link?: null;
		weight?: number | null;
		endorsed_by_portal_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
		} | null;
		endorsed_by_idea_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			title?: null;
		} | null;
		idea_organization?: {
			id?: string | null;
			name?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1IdeavotesPostResponse = {
	idea_endorsement?: {
		id?: string | null;
		idea_id?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		value?: null;
		link?: null;
		weight?: number | null;
		endorsed_by_portal_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
		} | null;
		endorsed_by_idea_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			title?: null;
		} | null;
		description?: null;
		integration_fields?: Array<AhaJsonValue> | null;
		custom_fields?: Array<AhaJsonValue> | null;
		idea?: {
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workflow_status?: {
				id?: string | null;
				name?: string | null;
				position?: string | null;
				complete?: string | null;
				color?: string | null;
				workflow_status_category?: null;
			} | null;
			description?: null;
			url?: string | null;
			resource?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1IdeavotesPutResponse = {
	idea_endorsement?: {
		id?: string | null;
		idea_id?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
		value?: null;
		link?: null;
		weight?: number | null;
		endorsed_by_portal_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
		} | null;
		endorsed_by_idea_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			title?: null;
		} | null;
		idea_organization?: {
			id?: string | null;
			name?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
		description?: null;
		integration_fields?: Array<{
			id?: string | null;
			name?: string | null;
			value?: string | null;
			integration_id?: string | null;
			service_name?: string | null;
			created_at?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
		idea?: {
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			workflow_status?: {
				id?: string | null;
				name?: string | null;
				position?: string | null;
				complete?: string | null;
				color?: string | null;
				workflow_status_category?: null;
			} | null;
			description?: {
				id?: string | null;
				body?: string | null;
				notable_id?: string | null;
				notable_type?: string | null;
				editor_version?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
				attachments?: string | null;
			} | null;
			url?: string | null;
			resource?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1IdentityprovidersGetResponse = {
	identity_provider?: {
		id?: string | null;
		enabled?: boolean | null;
		name?: string | null;
		sso_endpoint?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	} | null;
};

export type AhaOutput0V1InitiativesGetResponse = {
	initiatives?: Array<{
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		status?: string | null;
		effort?: number | null;
		value?: number | null;
		presented?: boolean | null;
		color?: string | null;
		start_date?: null;
		end_date?: null;
		position?: number | null;
		score?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		product_id?: string | null;
		progress?: null;
		progress_source?: string | null;
		duration_source?: string | null;
		url?: string | null;
		resource?: string | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: string | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: string | null;
			complete?: string | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: string | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
		assigned_to_user?: {
			default_assignee?: string | null;
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		comments_count?: number | null;
		goals?: Array<AhaJsonValue> | null;
		key_results?: Array<AhaJsonValue> | null;
		score_facts?: Array<AhaJsonValue> | null;
		integration_fields?: Array<AhaJsonValue> | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1InitiativesPostResponse = {
	initiative?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		status?: string | null;
		effort?: number | null;
		value?: number | null;
		presented?: boolean | null;
		color?: string | null;
		start_date?: null;
		end_date?: null;
		position?: number | null;
		score?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		product_id?: string | null;
		progress?: number | null;
		progress_source?: string | null;
		duration_source?: string | null;
		url?: string | null;
		resource?: string | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
		assigned_to_user?: {
			default_assignee?: boolean | null;
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		comments_count?: number | null;
		goals?: Array<AhaJsonValue> | null;
		key_results?: Array<AhaJsonValue> | null;
		score_facts?: Array<AhaJsonValue> | null;
		integration_fields?: Array<AhaJsonValue> | null;
		workflow_status_times?: Array<{
			status_id?: string | null;
			status_name?: string | null;
			started_at?: string | null;
			ended_at?: null;
		}> | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		watchers?: Array<{
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1InitiativesPutResponse = {
	initiative?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		status?: string | null;
		effort?: number | null;
		value?: number | null;
		presented?: boolean | null;
		color?: string | null;
		start_date?: null;
		end_date?: null;
		position?: number | null;
		score?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		product_id?: string | null;
		progress?: null;
		progress_source?: string | null;
		duration_source?: string | null;
		url?: string | null;
		resource?: string | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
		assigned_to_user?: {
			default_assignee?: boolean | null;
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		comments_count?: number | null;
		goals?: Array<{
			id?: string | null;
			name?: string | null;
			url?: string | null;
			resource?: string | null;
			created_at?: string | null;
			description?: string | null;
		}> | null;
		key_results?: Array<AhaJsonValue> | null;
		score_facts?: Array<AhaJsonValue> | null;
		features?: Array<{
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			product_id?: string | null;
			url?: string | null;
			resource?: string | null;
		}> | null;
		master_features?: Array<{
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
		}> | null;
		epic?: Array<{
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
		}> | null;
		releases?: Array<{
			id?: string | null;
			product_id?: string | null;
			reference_num?: string | null;
			name?: string | null;
			start_date?: string | null;
			release_date?: string | null;
			parking_lot?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
			integration_fields?: string | null;
			owner?: string | null;
			project?: string | null;
		}> | null;
		integration_fields?: Array<{
			id?: string | null;
			name?: string | null;
			value?: string | null;
			integration_id?: string | null;
			service_name?: string | null;
			created_at?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1IntegrationchangejobsGetResponse = {
	integration_change_job?: {
		id?: string | null;
		status?: string | null;
		percentage_complete?: number | null;
		created_at?: string | null;
		started_at?: null;
		completed_at?: string | null;
		errors?: Array<{
			record_type?: string | null;
			record_id?: string | null;
			failure_message?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1IntegrationchangesPostResponse = {
	status?: string | null;
	integration_change_job_ids?: Array<string> | null;
};

export type AhaOutput0V1IntegrationfieldsGetResponse = {
	records?: Array<AhaJsonValue> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1IntegrationfieldsPostResponse = {
	integration_field?: {
		id?: string | null;
		name?: string | null;
		value?: string | null;
		integration_id?: number | null;
		service_name?: string | null;
		created_at?: string | null;
		integratable?: {
			url?: string | null;
			resource?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1IntegrationfieldsPostResponseArrayInteger =
	Array<number>;

export type AhaOutput0V1IntegrationfieldsPostResponseArrayString =
	Array<string>;

export type AhaOutput0V1IntegrationsGetResponse = {
	integration?: {
		id?: string | null;
		service_name?: string | null;
		name?: string | null;
		created_at?: string | null;
		template_id?: null;
		enabled?: boolean | null;
		callback_token?: string | null;
		updated_at?: string | null;
		last_error_at?: null;
		last_webhook_request_at?: null;
		url?: string | null;
		resource?: string | null;
		jql_filter?: null;
		owner?: {
			type?: string | null;
			id?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1IntegrationsPostResponse = {
	integration?: {
		id?: string | null;
		service_name?: string | null;
		name?: string | null;
		created_at?: string | null;
		template_id?: null;
		enabled?: boolean | null;
		callback_token?: string | null;
		updated_at?: string | null;
		last_error_at?: null;
		last_webhook_request_at?: null;
		url?: string | null;
		resource?: string | null;
		owner?: {
			type?: string | null;
			id?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1IntegrationsPutResponse = {
	integration?: {
		id?: string | null;
		service_name?: string | null;
		name?: string | null;
		created_at?: string | null;
		template_id?: null;
		enabled?: boolean | null;
		callback_token?: string | null;
		updated_at?: string | null;
		last_error_at?: null;
		last_webhook_request_at?: null;
		url?: string | null;
		resource?: string | null;
		jql_filter?: null;
		owner?: {
			type?: string | null;
			id?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1KeyresultsGetResponse = {
	key_result?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		position?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		progress?: null;
		target_metric?: string | null;
		starting_metric?: string | null;
		current_metric?: string | null;
		description?: null;
		assigned_to_user?: null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
		custom_fields?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1KeyresultsPostResponse = {
	key_result?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		position?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		progress?: number | null;
		target_metric?: null;
		starting_metric?: null;
		current_metric?: null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		assigned_to_user?: {
			default_assignee?: boolean | null;
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: {
				id?: string | null;
				name?: string | null;
			} | null;
		} | null;
		custom_fields?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1KnowledgebasepagesGetResponse = {
	page?: {
		id?: string | null;
		name?: string | null;
		title?: string | null;
		document_title?: string | null;
		updated_at?: string | null;
		emoji_value?: null;
		document_type?: number | null;
		document_type_name?: string | null;
		type_name?: string | null;
		position?: number | null;
		created_at?: string | null;
		location?: null;
		url?: string | null;
		knowledge_base_id?: string | null;
		publishing_status?: string | null;
		parent_id?: null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		collections?: Array<AhaJsonValue> | null;
		custom_fields?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1KnowledgebasesGetResponse = {
	knowledge_base?: {
		id?: string | null;
		product_id?: string | null;
		title?: string | null;
		url?: string | null;
		status?: string | null;
		publishing_method?: string | null;
		authentication_methods?: Array<string> | null;
		folder_display?: string | null;
		source_documents?: string | null;
	} | null;
};

export type AhaOutput0V1MeGetResponse = {
	tasks?: Array<{
		id?: string | null;
		name?: string | null;
		due_date?: null;
		status?: string | null;
		created_at?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1NotesGetResponse = {
	pages?: Array<{
		id?: string | null;
		name?: string | null;
		title?: string | null;
		created_at?: string | null;
		parent_id?: null;
		reference_num?: string | null;
		url?: string | null;
		resource?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1NotesPostResponse = {
	page?: {
		id?: string | null;
		name?: null;
		title?: string | null;
		document_title?: string | null;
		created_at?: string | null;
		parent_id?: null;
		updated_at?: string | null;
		reference_num?: string | null;
		url?: string | null;
		resource?: string | null;
		emoji_value?: null;
		document_type?: number | null;
		document_type_name?: string | null;
		editor_width?: null;
		type_name?: string | null;
		position?: null;
		location?: null;
		edit_locked?: boolean | null;
		linked_record_id?: number | null;
		linked_record_type?: string | null;
		product_id?: string | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		tags?: Array<AhaJsonValue> | null;
		full_tags?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
		custom_fields?: Array<AhaJsonValue> | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
	} | null;
};

export type AhaOutput0V1NotesPutResponse = {
	page?: {
		id?: string | null;
		name?: string | null;
		title?: string | null;
		document_title?: string | null;
		created_at?: string | null;
		parent_id?: null;
		updated_at?: string | null;
		reference_num?: string | null;
		url?: string | null;
		resource?: string | null;
		emoji_value?: null;
		document_type?: number | null;
		document_type_name?: string | null;
		editor_width?: null;
		type_name?: string | null;
		position?: number | null;
		location?: null;
		edit_locked?: boolean | null;
		external_url?: string | null;
		product_id?: string | null;
		description?: null;
		tags?: Array<AhaJsonValue> | null;
		full_tags?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
		custom_fields?: Array<AhaJsonValue> | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
	} | null;
};

export type AhaOutput0V1PaidSeatGroupsGetResponse = {
	paid_seat_groups?: Array<{
		id?: string | null;
		name?: string | null;
		administrators?: Array<AhaJsonValue> | null;
		capacity?: number | null;
		allocated_seats?: number | null;
		description?: null;
		created_at?: string | null;
		updated_at?: string | null;
	}> | null;
};

export type AhaOutput0V1PaidSeatGroupsPostResponse = {
	id?: string | null;
	name?: string | null;
	administrators?: Array<{
		id?: string | null;
		name?: string | null;
		email?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	}> | null;
	capacity?: number | null;
	allocated_seats?: number | null;
	description?: null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type AhaOutput0V1PaidSeatGroupsPutResponse = {
	id?: string | null;
	name?: string | null;
	administrators?: Array<{
		id?: string | null;
		name?: string | null;
		email?: string | null;
		created_at?: string | null;
		updated_at?: string | null;
	}> | null;
	capacity?: number | null;
	allocated_seats?: number | null;
	description?: null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type AhaOutput0V1PersonasGetResponse = {
	personas?: Array<{
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1PersonasPostResponse = {
	persona?: {
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
		reference_num?: string | null;
		color?: number | null;
		occupation?: null;
		quote?: null;
		updated_at?: string | null;
		url?: string | null;
		resource?: string | null;
		custom_fields?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
	} | null;
};

export type AhaOutput0V1PersonasPutResponse = {
	persona?: {
		id?: string | null;
		name?: string | null;
		created_at?: string | null;
		reference_num?: string | null;
		color?: number | null;
		occupation?: null;
		quote?: null;
		updated_at?: string | null;
		url?: string | null;
		resource?: string | null;
		custom_fields?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
	} | null;
};

export type AhaOutput0V1ProductsGetResponse = {
	product?: {
		id?: string | null;
		reference_prefix?: string | null;
		name?: string | null;
		product_line?: boolean | null;
		product_line_type?: null;
		created_at?: string | null;
		updated_at?: string | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		url?: string | null;
		resource?: string | null;
		children?: Array<AhaJsonValue> | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
		screen_definition_ids?: {
			Approval?: number | null;
			Competitor?: number | null;
			Epic?: number | null;
			Feature?: number | null;
			'Ideas::Idea'?: number | null;
			'Ideas::IdeaPortal'?: number | null;
			Initiative?: number | null;
			Page?: number | null;
			Project?: number | null;
			Release?: number | null;
			Requirement?: number | null;
			StrategicImperative?: number | null;
		} | null;
		screen_definitions?: Array<{
			id?: string | null;
			screenable_type?: string | null;
			name?: string | null;
			custom_field_definitions?: string | null;
		}> | null;
		has_ideas?: boolean | null;
		has_master_features?: boolean | null;
		has_epics?: boolean | null;
		release_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		feature_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		initiative_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		epic_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		idea_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		strategic_imperative_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		page_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		requirement_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		key_result_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		capacity_planning_enabled?: boolean | null;
		default_capacity_units?: number | null;
		enhanced_capacity_planning_enabled?: boolean | null;
		workspace_type?: string | null;
		color?: string | null;
	} | null;
};

export type AhaOutput0V1ProductsPostResponse = {
	product?: {
		id?: string | null;
		reference_prefix?: string | null;
		name?: string | null;
		product_line?: boolean | null;
		product_line_type?: null;
		created_at?: string | null;
		updated_at?: string | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		url?: string | null;
		resource?: string | null;
		children?: Array<AhaJsonValue> | null;
		custom_fields?: Array<AhaJsonValue> | null;
		screen_definition_ids?: Record<string, AhaJsonValue> | null;
		screen_definitions?: Array<AhaJsonValue> | null;
		has_ideas?: boolean | null;
		has_master_features?: boolean | null;
		has_epics?: boolean | null;
		release_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		feature_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		initiative_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		epic_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		idea_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		strategic_imperative_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		page_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		requirement_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		key_result_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		capacity_planning_enabled?: boolean | null;
		default_capacity_units?: number | null;
		enhanced_capacity_planning_enabled?: boolean | null;
		workspace_type?: string | null;
		color?: string | null;
	} | null;
};

export type AhaOutput0V1ProductsPutResponse = {
	product?: {
		id?: string | null;
		reference_prefix?: string | null;
		name?: string | null;
		product_line?: boolean | null;
		product_line_type?: null;
		created_at?: string | null;
		updated_at?: string | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		url?: string | null;
		resource?: string | null;
		children?: Array<AhaJsonValue> | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
		screen_definition_ids?: {
			Approval?: number | null;
			Competitor?: number | null;
			Epic?: number | null;
			Feature?: number | null;
			'Ideas::Idea'?: number | null;
			'Ideas::IdeaPortal'?: number | null;
			Initiative?: number | null;
			Page?: number | null;
			Project?: number | null;
			Release?: number | null;
			Requirement?: number | null;
			StrategicImperative?: number | null;
		} | null;
		screen_definitions?: Array<{
			id?: string | null;
			screenable_type?: string | null;
			name?: string | null;
			custom_field_definitions?: string | null;
		}> | null;
		has_ideas?: boolean | null;
		has_master_features?: boolean | null;
		has_epics?: boolean | null;
		release_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		feature_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		initiative_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		epic_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		idea_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		strategic_imperative_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		page_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		requirement_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		key_result_workflow?: {
			workflow_type?: string | null;
			id?: number | null;
			name?: string | null;
			statusable_type?: string | null;
		} | null;
		capacity_planning_enabled?: boolean | null;
		default_capacity_units?: number | null;
		enhanced_capacity_planning_enabled?: boolean | null;
		workspace_type?: string | null;
		color?: string | null;
	} | null;
};

export type AhaOutput0V1RecordlinksGetResponse = {
	record_link?: {
		id?: number | null;
		link_type?: string | null;
		link_type_id?: number | null;
		created_at?: string | null;
		parent_record_type?: string | null;
		parent_record_id?: number | null;
		child_record_type?: string | null;
		child_record_id?: number | null;
		parent_record?: {
			record_type?: string | null;
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			product_id?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
		child_record?: {
			record_type?: string | null;
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			product_id?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
		parent?: boolean | null;
	} | null;
};

export type AhaOutput0V1ReleasephasesGetResponse = {
	release_phases?: Array<{
		id?: string | null;
		name?: string | null;
		start_on?: string | null;
		end_on?: string | null;
		type?: string | null;
		release_id?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		progress?: null;
		progress_source?: string | null;
		duration_source?: string | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: string | null;
		} | null;
		integration_fields?: Array<AhaJsonValue> | null;
		custom_fields?: Array<AhaJsonValue> | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1ReleasesGetResponse = {
	releases?: Array<{
		id?: string | null;
		product_id?: string | null;
		reference_num?: string | null;
		name?: string | null;
		parking_lot?: boolean | null;
		created_at?: string | null;
		url?: string | null;
		resource?: string | null;
		integration_fields?: Array<AhaJsonValue> | null;
		owner?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: string | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1ReleasesPostResponse = {
	release?: {
		id?: string | null;
		name?: string | null;
	} | null;
};

export type AhaOutput0V1ReleasesPutResponse = {
	release?: {
		id?: string | null;
		product_id?: string | null;
		reference_num?: string | null;
		name?: string | null;
		start_date?: string | null;
		end_date?: null;
		development_started_on?: string | null;
		release_date?: string | null;
		external_release_date?: string | null;
		external_release_date_description?: string | null;
		external_date_resolution?: string | null;
		released?: boolean | null;
		parking_lot?: boolean | null;
		master_release?: boolean | null;
		released_on?: null;
		created_at?: string | null;
		updated_at?: string | null;
		position?: null;
		progress?: null;
		progress_source?: string | null;
		duration_source?: string | null;
		status_changed_on?: null;
		theme?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		url?: string | null;
		resource?: string | null;
		integration_fields?: Array<{
			id?: string | null;
			name?: string | null;
			value?: string | null;
			integration_id?: string | null;
			service_name?: string | null;
			created_at?: string | null;
		}> | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
			body?: string | null;
			editor_version?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: string | null;
		}> | null;
		comments_count?: number | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
		owner?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		goals?: Array<{
			id?: string | null;
			name?: string | null;
			url?: string | null;
			resource?: string | null;
			created_at?: string | null;
			description?: string | null;
		}> | null;
		key_results?: Array<AhaJsonValue> | null;
		initiatives?: Array<{
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
			description?: string | null;
			integration_fields?: string | null;
		}> | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
	} | null;
};

export type AhaOutput0V1RequirementsGetResponse = {
	requirement?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		position?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		release_id?: number | null;
		start_date?: string | null;
		end_date?: string | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
		url?: string | null;
		resource?: string | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		feature?: {
			id?: string | null;
			name?: string | null;
			reference_num?: string | null;
			created_at?: string | null;
			product_id?: string | null;
			url?: string | null;
			resource?: string | null;
		} | null;
		assigned_to_user?: {
			default_assignee?: boolean | null;
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
		tags?: Array<AhaJsonValue> | null;
		full_tags?: Array<AhaJsonValue> | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
		integration_fields?: Array<{
			id?: string | null;
			name?: string | null;
			value?: string | null;
			integration_id?: string | null;
			service_name?: string | null;
			created_at?: string | null;
		}> | null;
		comments_count?: number | null;
	} | null;
};

export type AhaOutput0V1RequirementsPostResponse = {
	feature?: {
		id?: string | null;
		name?: string | null;
		reference_num?: string | null;
		initiative_reference_num?: null;
		release_reference_num?: string | null;
		epic_reference_num?: null;
		position?: number | null;
		score?: number | null;
		created_at?: string | null;
		updated_at?: string | null;
		start_date?: null;
		due_date?: null;
		product_id?: string | null;
		progress?: number | null;
		progress_source?: string | null;
		status_changed_on?: string | null;
		created_by_user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		workflow_kind?: {
			id?: string | null;
			name?: string | null;
		} | null;
		workflow_status?: {
			id?: string | null;
			name?: string | null;
			position?: number | null;
			complete?: boolean | null;
			color?: string | null;
			workflow_status_category?: null;
		} | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		description?: {
			id?: string | null;
			body?: string | null;
			notable_id?: string | null;
			notable_type?: string | null;
			editor_version?: number | null;
			created_at?: string | null;
			updated_at?: string | null;
			attachments?: Array<AhaJsonValue> | null;
		} | null;
		attachments?: Array<AhaJsonValue> | null;
		integration_fields?: Array<AhaJsonValue> | null;
		url?: string | null;
		resource?: string | null;
		release?: {
			id?: string | null;
			product_id?: string | null;
			reference_num?: string | null;
			name?: string | null;
			start_date?: string | null;
			release_date?: string | null;
			parking_lot?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			resource?: string | null;
			integration_fields?: Array<string> | null;
			owner?: {
				id?: string | null;
				name?: string | null;
				email?: string | null;
				created_at?: string | null;
				updated_at?: string | null;
			} | null;
			project?: {
				id?: string | null;
				reference_prefix?: string | null;
				name?: string | null;
				product_line?: string | null;
				created_at?: string | null;
				url?: string | null;
				workspace_type?: string | null;
			} | null;
		} | null;
		assigned_to_user?: {
			default_assignee?: boolean | null;
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		requirements?: Array<AhaJsonValue> | null;
		goals?: Array<AhaJsonValue> | null;
		comments_count?: number | null;
		score_facts?: Array<AhaJsonValue> | null;
		tags?: Array<AhaJsonValue> | null;
		full_tags?: Array<AhaJsonValue> | null;
		custom_fields?: Array<{
			id?: string | null;
			key?: string | null;
			name?: string | null;
			updatedAt?: string | null;
			type?: string | null;
			value?: string | null;
		}> | null;
		feature_links?: Array<{
			link_type?: string | null;
			link_type_id?: string | null;
			created_at?: string | null;
			parent_record?: string | null;
			child_record?: string | null;
		}> | null;
		workflow_status_times?: Array<{
			status_id?: string | null;
			status_name?: string | null;
			started_at?: string | null;
			ended_at?: null;
		}> | null;
		feature_only_original_estimate?: null;
		feature_only_remaining_estimate?: null;
		feature_only_work_done?: null;
	} | null;
};

export type AhaOutput0V1RollupreleasesGetResponse = {
	roll_up_release?: {
		id?: string | null;
		reference_num?: string | null;
		name?: string | null;
		created_at?: string | null;
		start_date?: string | null;
		release_date?: string | null;
		url?: string | null;
		resource?: string | null;
	} | null;
};

export type AhaOutput0V1RollupreleasesPostResponse = {
	roll_up_release?: {
		id?: string | null;
		reference_num?: string | null;
		name?: string | null;
		created_at?: string | null;
		start_date?: string | null;
		release_date?: string | null;
		url?: string | null;
		resource?: string | null;
	} | null;
};

export type AhaOutput0V1RollupreleasesPutResponse = {
	roll_up_release?: {
		id?: string | null;
		reference_num?: string | null;
		name?: string | null;
		created_at?: string | null;
		start_date?: string | null;
		release_date?: string | null;
		url?: string | null;
		resource?: string | null;
	} | null;
};

export type AhaOutput0V1SchedulablechangesGetResponse = {
	schedulable_changes?: Array<AhaJsonValue> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1SchedulablechangesPostResponse = {
	schedulable_change?: {
		id?: string | null;
		effective_start_date?: string | null;
		team_members_count?: number | null;
		hourly_rate?: string | null;
		color?: number | null;
		schedule?: {
			id?: string | null;
			name?: string | null;
			hours_per_day?: string | null;
			story_points_per_day?: string | null;
			velocity?: string | null;
		} | null;
		team_memberships?: Array<{
			id?: string | null;
			name?: string | null;
			new_user?: string | null;
			deleted?: null;
			schedule?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1SchedulablechangesPutResponse = {
	schedulable_change?: {
		id?: string | null;
		effective_start_date?: string | null;
		team_members_count?: number | null;
		hourly_rate?: string | null;
		color?: number | null;
		schedule?: {
			id?: string | null;
			name?: string | null;
			hours_per_day?: string | null;
			story_points_per_day?: string | null;
			velocity?: string | null;
		} | null;
		team_memberships?: Array<{
			id?: string | null;
			name?: string | null;
			new_user?: string | null;
			deleted?: null;
			schedule?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1SchedulesGetResponse = {
	schedules?: Array<{
		id?: string | null;
		name?: string | null;
		hours_per_day?: string | null;
		story_points_per_day?: string | null;
		velocity?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1TeammembersGetResponse = {
	team_members?: Array<{
		id?: string | null;
		name?: string | null;
		email?: string | null;
		user_id?: null;
		virtual?: boolean | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1TeammembersPostResponse = {
	team_member?: {
		id?: string | null;
		name?: string | null;
		email?: string | null;
		user_id?: null;
		virtual?: boolean | null;
	} | null;
};

export type AhaOutput0V1TeammembershipsGetResponse = {
	team_memberships?: Array<{
		id?: string | null;
		team_member?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			user_id?: null;
			virtual?: string | null;
		} | null;
		team?: {
			id?: string | null;
			name?: string | null;
		} | null;
		created_at?: string | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1TeamsGetResponse = {
	team?: {
		id?: string | null;
		name?: string | null;
		team_members_count?: number | null;
		automatically_calculate_team_members_count?: boolean | null;
		capacity?: string | null;
		hourly_rate?: string | null;
		color?: string | null;
		start_date?: string | null;
		end_date?: string | null;
		project?: null;
		schedule?: {
			id?: string | null;
			name?: string | null;
			hours_per_day?: string | null;
			story_points_per_day?: string | null;
			velocity?: string | null;
		} | null;
		custom_fields?: Array<AhaJsonValue> | null;
		team_members?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			user_id?: string | null;
			virtual?: boolean | null;
		} | null;
	} | null;
};

export type AhaOutput0V1TeamsPostResponse = {
	team?: {
		id?: string | null;
		name?: string | null;
		team_members_count?: number | null;
		automatically_calculate_team_members_count?: boolean | null;
		capacity?: number | null;
		hourly_rate?: null;
		color?: string | null;
		start_date?: null;
		end_date?: null;
		project?: null;
		schedule?: {
			id?: string | null;
			name?: string | null;
			hours_per_day?: string | null;
			story_points_per_day?: string | null;
			velocity?: string | null;
		} | null;
		custom_fields?: Array<AhaJsonValue> | null;
	} | null;
};

export type AhaOutput0V1TeamsPutResponse = {
	team?: {
		id?: string | null;
		name?: string | null;
		team_members_count?: number | null;
		automatically_calculate_team_members_count?: boolean | null;
		capacity?: string | null;
		hourly_rate?: string | null;
		color?: string | null;
		start_date?: string | null;
		end_date?: string | null;
		project?: {
			id?: string | null;
			reference_prefix?: string | null;
			name?: string | null;
			product_line?: boolean | null;
			created_at?: string | null;
			url?: string | null;
			workspace_type?: string | null;
		} | null;
		schedule?: {
			id?: string | null;
			name?: string | null;
			hours_per_day?: string | null;
			story_points_per_day?: string | null;
			velocity?: string | null;
		} | null;
		custom_fields?: Array<AhaJsonValue> | null;
		team_members?: {
			id?: string | null;
			name?: string | null;
			email?: null;
			user_id?: null;
			virtual?: boolean | null;
		} | null;
	} | null;
};

export type AhaOutput0V1TimetrackingeventsPostResponse = {
	time_tracking_event?: {
		id?: string | null;
		user?: {
			id?: string | null;
			name?: string | null;
			email?: string | null;
			created_at?: string | null;
			updated_at?: string | null;
		} | null;
		occurred_on?: string | null;
		work_done?: number | null;
		work_units?: number | null;
	} | null;
};

export type AhaOutput0V1ToDosGetResponse = {
	tasks?: Array<AhaJsonValue> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1UsersGetResponse = {
	user_roles?: Array<{
		role_id?: number | null;
		name?: string | null;
		scope?: {
			type?: string | null;
			name?: string | null;
			id?: string | null;
		} | null;
	}> | null;
	pagination?: {
		total_records?: number | null;
		total_pages?: number | null;
		current_page?: number | null;
	} | null;
};

export type AhaOutput0V1UsersPostResponse = {
	role_id?: number | null;
	name?: string | null;
	scope?: {
		type?: string | null;
		name?: string | null;
		id?: number | null;
	} | null;
};

export type AhaOutput0V1UsersPutResponse = {
	id?: string | null;
	name?: string | null;
	email?: string | null;
	timezone?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	accessed_at?: string | null;
	product_roles?: Array<{
		role?: number | null;
		role_description?: string | null;
		product_id?: string | null;
		product_name?: string | null;
	}> | null;
	enabled?: boolean | null;
	paid_seat?: boolean | null;
	administrator?: boolean | null;
	administrator_roles?: {
		administer_account?: boolean | null;
		administer_billing?: boolean | null;
		administer_configuration?: boolean | null;
	} | null;
	identity_provider?: {
		type?: string | null;
	} | null;
};

export type AhaOutput0V1WorkflowsGetResponse = {
	workflow?: {
		id?: number | null;
		name?: string | null;
		statusable_type?: string | null;
		transitions_only?: boolean | null;
		workflow_statuses?: Array<{
			id?: string | null;
			name?: string | null;
			position?: string | null;
			complete?: string | null;
			color?: string | null;
			workflow_status_category?: null;
		}> | null;
		workflow_kinds?: Array<{
			id?: string | null;
			name?: string | null;
		}> | null;
	} | null;
};

export type AhaOutput0V1WorkflowstatustimesGetResponse = {
	workflow_status_time?: {
		id?: string | null;
		workflow_status_id?: string | null;
		status_name?: string | null;
		started_at?: string | null;
		ended_at?: string | null;
		created_at?: string | null;
	} | null;
};

export type AhaOutput0V1WorkflowstatustimesPostResponse = {
	workflow_status_time?: {
		id?: string | null;
		workflow_status_id?: string | null;
		status_name?: string | null;
		started_at?: string | null;
		ended_at?: string | null;
		created_at?: string | null;
	} | null;
};

export type AhaOutput0V1WorkflowstatustimesPutResponse = {
	workflow_status_time?: {
		id?: string | null;
		workflow_status_id?: string | null;
		status_name?: string | null;
		started_at?: string | null;
		ended_at?: string | null;
		created_at?: string | null;
	} | null;
};

/** Default fields: id, type, text */
export type AhaOutput0V3Annotation = {
	/** Unique record ID. */
	id?: number | null;
	/** Annotation type. */
	type?: string | null;
	/** Annotated text. */
	text?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	tags?: AhaOutput1V3TagCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
};

/** Default fields: id, url, name, reference_prefix */
export type AhaOutput0V3Application = {
	/** Unique record ID. */
	id?: number | null;
	/** API URL for the record. */
	url?: string | null;
	/** Reference prefix of the application. */
	reference_prefix?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Whether the record is an application or prototype. */
	type?: string | null;
	tags?: AhaOutput1V3TagCollection | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	created_by_user?: AhaOutput1V3UserNested | null;
	description?: AhaOutput1V3NoteNested | null;
	/** Production URL of the application. */
	production_url?: string | null;
	/** Deployment status of the application. */
	deployment_status?: string | null;
	/** Lifecycle status of the application. */
	application_status?: string | null;
	/** Whether the prototype is shared. */
	shared?: boolean | null;
	/** Authentication methods enabled in production. */
	authentication_methods?: Array<string> | null;
};

/** Default fields: id, name */
export type AhaOutput0V3Automation = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
	/** Trigger kind of the automation. */
	trigger_kind?: string | null;
	/** What record type the automation is for. */
	trigger_record_type?: string | null;
	/** The field that will cause the automation to trigger for field_changed automations. */
	trigger_field?: string | null;
	custom_field_definition?: AhaOutput1V3CustomFieldDefinitionNested | null;
	custom_table?: AhaOutput1V3CustomTableNested | null;
	/** Values that will be used to compare against the trigger field to determine if the automation should trigger. */
	values?: Array<string> | null;
	/** The operation to use to determine if the automation should trigger. */
	change_type?: string | null;
	/** Additional field information when using the record_links trigger_field. */
	link_filter_type?: string | null;
	/** The worksheet row of a worksheet custom field if applicable. */
	field_worksheet_row?: string | null;
	/** Whether the automation is enabled. */
	enabled?: boolean | null;
	/** Run count of the automation. */
	run_count?: number | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	automatable?: AhaOutput1V3AutomationTargetNested | null;
	trigger_conditions?: AhaOutput1V3AutomationTriggerConditionConfigCollection | null;
	logs?: AhaOutput1V3AutomationMessageCollection | null;
};

/** Default fields: id */
export type AhaOutput0V3AutomationAction = {
	/** Unique record ID. */
	id?: number | null;
	automation?: AhaOutput1V3AutomationNested | null;
	/** Type of the automation action. */
	type?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	field?: AhaOutput1V3AutomationUpdateFieldConfigNested | null;
	comment?: AhaOutput1V3AutomationCreateCommentConfigNested | null;
	requirement?: AhaOutput1V3AutomationCreateRequirementConfigNested | null;
	task?: AhaOutput1V3AutomationCreateTaskConfigNested | null;
	document?: AhaOutput1V3AutomationCreateDocumentConfigNested | null;
	custom_table_record?: AhaOutput1V3AutomationCreateCustomTableRecordConfigNested | null;
	email?: AhaOutput1V3AutomationSendEmailConfigNested | null;
	integration_mapping?: AhaOutput1V3AutomationSendToIntegrationConfigNested | null;
};

/** Default fields: id, message, severity, created_at */
export type AhaOutput0V3AutomationMessage = {
	/** Unique record ID. */
	id?: number | null;
	automation?: AhaOutput1V3AutomationNested | null;
	/** Message of the automation message. */
	message?: string | null;
	/** Severity of the automation message. */
	severity?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
};

/** Default fields: id, name */
export type AhaOutput0V3BusinessModelComponent = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	description?: AhaOutput1V3NoteNested | null;
	business_model?: AhaOutput1V3BusinessModelNested | null;
};

/** Default fields: id, html_url, url, body */
export type AhaOutput0V3Comment = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** HTML body of the comment. */
	body?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	user?: AhaOutput1V3UserNested | null;
	record?: AhaOutput1V3LinkedRecordNested | null;
	parent?: AhaOutput1V3CommentNested | null;
	attachments?: AhaOutput1V3AttachmentCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Competitor = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	/** Subtitle of the competitor. */
	subtitle?: string | null;
	/** Website of the competitor. */
	website?: string | null;
	project?: AhaOutput1V3ProjectNested | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
};

/** Default fields: id, name, key, type */
export type AhaOutput0V3CustomFieldDefinition = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the custom field definition. */
	name?: string | null;
	/** Internal name of the custom field definition, shown only to administrators. */
	internal_name?: string | null;
	/** Key of the custom field definition. Must be unique per record type and only use lowercase letters, numbers and underscores. */
	key?: string | null;
	/** Position of the field among the fields of its record type or custom table. For custom table fields this is the column order, and the field at position 1 is used as each record's name. Setting it moves the other fields to make room. */
	position?: number | null;
	/** Type of the custom field definition. */
	type?: string | null;
	/** Record type the custom field definition belongs to. Custom table fields use custom_table. */
	record_type?: string | null;
	custom_table?: AhaOutput1V3CustomTableNested | null;
	description?: AhaOutput1V3NoteNested | null;
	layouts?: AhaOutput1V3ScreenDefinitionCollection | null;
	options?: AhaOutput1V3CustomFieldOptionCollection | null;
	/** Text shown before the value of a number field. Null for other types. */
	prefix?: string | null;
	/** Text shown after the value of a number field. Null for other types. */
	suffix?: string | null;
	/** Whether a number field shows thousands separators. Always false for other types. */
	use_delimiters?: boolean | null;
	/** Label shown next to a checkbox field. Null for other types. */
	label?: string | null;
	/** How a predefined or editable choice list field shows its value. Null for other types. */
	display?: string | null;
	/** Which records a records field offers as values: all in the account, those in the record's workspace line or workspace, or those related to the record. The scopes available depend on the field type and record type. Null for other types. */
	scope?: string | null;
	/** File extensions an attachment field accepts, from: csv, doc, docx, eml, gif, jpeg, mov, mp4, msg, pdf, png, ppt, pptx, tiff, txt, xls, xlsx. Null or empty allows every file type. Null for other types. */
	supported_file_types?: Array<string> | null;
	linked_custom_table?: AhaOutput1V3CustomTableNested | null;
	/** Which custom table records a many to many or many to one relationship field offers: all in the account, or those in the record's workspace and its parent lines. Idea organization fields only support account. Null for other types. */
	project_scope?: string | null;
	scoring_system?: AhaOutput1V3ScoringSystemNested | null;
	worksheet_rows?: AhaOutput1V3WorksheetRowCollection | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
};

/** Default fields: id, name */
export type AhaOutput0V3CustomFieldOption = {
	/** Unique record ID. */
	id?: number | null;
	custom_field_definition?: AhaOutput1V3CustomFieldDefinitionNested | null;
	/** Name of the option. */
	name?: string | null;
	/** Color of the option as a hex value. */
	color?: string | null;
	/** Whether the option is hidden from selection. Hidden options remain on records that already use them. */
	hidden?: boolean | null;
	/** Position of the option among its siblings. Options of conditional choice fields are ordered under their parent. */
	position?: number | null;
	/** Parent option of a conditional choice field option; set on create only and null for other options. */
	parent_id?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
};

/** Default fields: id, name, key, created_at, updated_at */
export type AhaOutput0V3CustomTable = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
	/** Key of the custom table. Must be unique in the account and only use letters, numbers and underscores. */
	key?: string | null;
	description?: AhaOutput1V3NoteNested | null;
	custom_field_definitions?: AhaOutput1V3CustomFieldDefinitionCollection | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
};

/** Default fields: id, name, custom_table, project */
export type AhaOutput0V3CustomTableRecord = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record: the value of the table's first field, prefixed by its parent record's name for one to many relationships. */
	name?: string | null;
	custom_table?: AhaOutput1V3CustomTableNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	created_by_user?: AhaOutput1V3UserNested | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3DiscoveryInterview = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Date and time when the interview starts. */
	start_time?: string | null;
	/** Date and time when the interview ends. */
	end_time?: string | null;
	/** Status of the interview. */
	status?: string | null;
	/** Mode of the interview. */
	mode?: string | null;
	/** Summary of the interview. */
	summary?: string | null;
	/** Sentiment analysis of the interview. */
	sentiments?: Array<AhaOutput1V3DiscoverySentimentNested> | null;
	project?: AhaOutput1V3ProjectNested | null;
	study?: AhaOutput1V3DiscoveryStudyNested | null;
	interview_type?: AhaOutput1V3DiscoveryInterviewTypeNested | null;
	transcript?: AhaOutput1V3NoteNested | null;
	idea_users?: AhaOutput1V3IdeaUserCollection | null;
	annotations?: AhaOutput1V3DiscoveryAnnotationCollection | null;
	/** Records linked to the interview. */
	linked_records?: Array<AhaOutput1V3LinkedRecordNested> | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3DiscoveryStudy = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Status of the study. */
	status?: string | null;
	researchers?: AhaOutput1V3UserCollection | null;
	study_type?: AhaOutput1V3DiscoveryStudyTypeNested | null;
	description?: AhaOutput1V3NoteNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	/** Records linked to the study. */
	linked_records?: Array<AhaOutput1V3LinkedRecordNested> | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	interviews?: AhaOutput1V3DiscoveryInterviewCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Document = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Type of the document. */
	type?: string | null;
	/** Date of the document. For meeting and meeting whiteboard documents, the date and time of the meeting. */
	document_date?: string | null;
	/** Length of the meeting in minutes. Only set for meeting and meeting whiteboard documents. */
	duration?: number | null;
	/** Location of the meeting, such as a room or a video call URL. Only set for meeting and meeting whiteboard documents. */
	location?: string | null;
	/** URL the document links to. Only set for external link documents. */
	external_url?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	status?: AhaOutput1V3StatusNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	created_by_user?: AhaOutput1V3UserNested | null;
	parent?: AhaOutput1V3DocumentNested | null;
	description?: AhaOutput1V3NoteNested | null;
	file?: AhaOutput1V3DocumentFileNested | null;
	linked_record?: AhaOutput1V3LinkedRecordNested | null;
	attendees?: AhaOutput1V3UserCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	workflow_status_times?: AhaOutput1V3WorkflowStatusTimeCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Epic = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	/** Score assigned to the record. */
	score?: number | null;
	/** Initial work estimate for the record. */
	initial_estimate?: number | null;
	/** Detailed work estimate for the record. */
	detailed_estimate?: number | null;
	/** Remaining work estimate for the record. */
	remaining_estimate?: number | null;
	/** Work completed for the record. */
	work_done?: number | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** How progress is calculated for the record. */
	progress_source?: string | null;
	/** How start and end dates are calculated for the record. */
	duration_source?: string | null;
	/** Whether estimates are entered on the record or calculated from its features. */
	estimate_source?: string | null;
	/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
	manual_risk_comment?: string | null;
	status?: AhaOutput1V3StatusNested | null;
	assigned_to_user?: AhaOutput1V3AssignedToUserNested | null;
	created_by_user?: AhaOutput1V3UserNested | null;
	description?: AhaOutput1V3NoteNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	release?: AhaOutput1V3ReleaseNested | null;
	release_phase?: AhaOutput1V3ReleasePhaseNested | null;
	iteration?: AhaOutput1V3IterationNested | null;
	initiative?: AhaOutput1V3InitiativeNested | null;
	team?: AhaOutput1V3ProjectNested | null;
	team_status?: AhaOutput1V3StatusNested | null;
	program_increment?: AhaOutput1V3ProgramIncrementNested | null;
	time_code?: AhaOutput1V3TimeCodeNested | null;
	risk_factors?: AhaOutput1V3RiskFactorsNested | null;
	tags?: AhaOutput1V3TagCollection | null;
	features?: AhaOutput1V3FeatureCollection | null;
	goals?: AhaOutput1V3GoalCollection | null;
	key_results?: AhaOutput1V3KeyResultCollection | null;
	score_facts?: AhaOutput1V3ScoreFactCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	watchers?: AhaOutput1V3UserCollection | null;
	workflow_status_times?: AhaOutput1V3WorkflowStatusTimeCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Feature = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	/** Score assigned to the record. */
	score?: number | null;
	/** Initial work estimate for the record. */
	initial_estimate?: number | null;
	/** Detailed work estimate for the record. */
	detailed_estimate?: number | null;
	/** Remaining work estimate for the record. */
	remaining_estimate?: number | null;
	/** Work completed for the record. */
	work_done?: number | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** How progress is calculated for the record. */
	progress_source?: string | null;
	/** How start and end dates are calculated for the record. */
	duration_source?: string | null;
	/** Whether estimates are entered on the record or calculated from its requirements. */
	estimate_source?: string | null;
	/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
	manual_risk_comment?: string | null;
	epic?: AhaOutput1V3EpicNested | null;
	status?: AhaOutput1V3StatusNested | null;
	type?: AhaOutput1V3WorkflowKindNested | null;
	assigned_to_user?: AhaOutput1V3AssignedToUserNested | null;
	created_by_user?: AhaOutput1V3UserNested | null;
	description?: AhaOutput1V3NoteNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	release?: AhaOutput1V3ReleaseNested | null;
	release_phase?: AhaOutput1V3ReleasePhaseNested | null;
	iteration?: AhaOutput1V3IterationNested | null;
	initiative?: AhaOutput1V3InitiativeNested | null;
	team?: AhaOutput1V3ProjectNested | null;
	team_status?: AhaOutput1V3StatusNested | null;
	program_increment?: AhaOutput1V3ProgramIncrementNested | null;
	time_code?: AhaOutput1V3TimeCodeNested | null;
	risk_factors?: AhaOutput1V3RiskFactorsNested | null;
	tags?: AhaOutput1V3TagCollection | null;
	requirements?: AhaOutput1V3RequirementCollection | null;
	goals?: AhaOutput1V3GoalCollection | null;
	key_results?: AhaOutput1V3KeyResultCollection | null;
	score_facts?: AhaOutput1V3ScoreFactCollection | null;
	watchers?: AhaOutput1V3UserCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	workflow_status_times?: AhaOutput1V3WorkflowStatusTimeCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Goal = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	/** Estimated effort, from 0 to 100. */
	effort?: number | null;
	/** Estimated value, from 0 to 100. */
	value?: number | null;
	/** Progress completed for the record. */
	progress?: number | null;
	/** Method used to calculate goal progress. */
	progress_source?: string | null;
	/** Name of the goal's success metric. */
	success_metric_name?: string | null;
	/** HTML description of the goal's success metric. */
	success_metric_description?: string | null;
	status?: AhaOutput1V3StatusNested | null;
	description?: AhaOutput1V3NoteNested | null;
	time_frame?: AhaOutput1V3TimeFrameNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	features?: AhaOutput1V3FeatureCollection | null;
	epics?: AhaOutput1V3EpicCollection | null;
	initiatives?: AhaOutput1V3InitiativeCollection | null;
	rollup_goals?: AhaOutput1V3GoalCollection | null;
	children?: AhaOutput1V3GoalCollection | null;
	key_results?: AhaOutput1V3KeyResultCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	workflow_status_times?: AhaOutput1V3WorkflowStatusTimeCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Idea = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Score assigned to the record. */
	score?: number | null;
	/** Number of endorsements for the idea. */
	endorsements_count?: number | null;
	/** Whether the idea is marked as spam. */
	spam?: boolean | null;
	/** Visibility of the idea. */
	visibility?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	status?: AhaOutput1V3StatusNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	description?: AhaOutput1V3NoteNested | null;
	assigned_to_user?: AhaOutput1V3AssignedToUserNested | null;
	submitted_idea_portal?: AhaOutput1V3IdeaPortalNested | null;
	contributor?: AhaOutput1V3IdeaContributorNested | null;
	score_facts?: AhaOutput1V3ScoreFactCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	portal_comments?: AhaOutput1V3PortalCommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	watchers?: AhaOutput1V3UserCollection | null;
	workflow_status_times?: AhaOutput1V3WorkflowStatusTimeCollection | null;
};

/** Default fields: id, url, name */
export type AhaOutput0V3IdeaCategory = {
	/** Unique record ID. */
	id?: number | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	description?: AhaOutput1V3NoteNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	parent?: AhaOutput1V3IdeaCategoryNested | null;
};

/** Default fields: id, html_url, url */
export type AhaOutput0V3IdeaEndorsement = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Number of votes the idea endorsement counts for. Defaults to 1. */
	weight?: number | null;
	/** Value of the idea endorsement. */
	value?: number | null;
	/** Source URL associated with the idea endorsement, such as an opportunity URL. */
	source_url?: string | null;
	description?: AhaOutput1V3NoteNested | null;
	idea?: AhaOutput1V3IdeaNested | null;
	idea_organization?: AhaOutput1V3IdeaOrganizationNested | null;
	contributor?: AhaOutput1V3IdeaContributorNested | null;
	idea_users?: AhaOutput1V3IdeaUserCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3IdeaOrganization = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Revenue of the idea organization. */
	revenue?: number | null;
	/** Email domains of the idea organization. */
	email_domains?: Array<string> | null;
	description?: AhaOutput1V3NoteNested | null;
	creator?: AhaOutput1V3IdeaContributorNested | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
};

/** Default fields: id, html_url, url, name */
export type AhaOutput0V3IdeaPortal = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** External URL for the idea portal. */
	external_url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Subtitle of the idea portal. */
	subtitle?: string | null;
	/** Access level of the idea portal. */
	access?: string | null;
	/** Whether the idea portal is enabled. null is treated as false. */
	enabled?: boolean | null;
	/** Custom domain of the idea portal. */
	custom_domain?: string | null;
	/** Company name of the idea portal. */
	company_name?: string | null;
	/** Reply-to email address for the idea portal. */
	reply_to_email?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	projects?: AhaOutput1V3ProjectCollection | null;
	/** Whether spam check is enabled for the idea portal. */
	spam_check_enabled?: boolean | null;
	/** Whether search engine crawlers can index the idea portal. */
	indexed_for_crawlers?: boolean | null;
	/** Logo URL for the idea portal. */
	logo_url?: string | null;
	/** Favicon URL for the idea portal. */
	favicon_url?: string | null;
	/** Email logo URL for the idea portal. */
	email_logo_url?: string | null;
	/** Display style of the idea portal. */
	display_style?: string | null;
	/** Custom CSS for the idea portal. */
	custom_css?: string | null;
	/** Custom JavaScript for the idea portal. */
	custom_js?: string | null;
	/** Custom header of the idea portal. */
	custom_header?: string | null;
	/** Custom footer of the idea portal. */
	custom_footer?: string | null;
	portal_branding?: AhaOutput1V3PortalBrandingNested | null;
	/** Whether comment visibility is enabled for the idea portal. */
	comment_visibility_enabled?: boolean | null;
	/** Whether comment mentions is enabled for the idea portal. */
	comment_mentions_enabled?: boolean | null;
	/** Whether comment likes is enabled for the idea portal. */
	comment_likes_enabled?: boolean | null;
	/** Whether organization feedback is enabled for the idea portal. */
	my_org_feedback_enabled?: boolean | null;
	/** Whether records from any workspace can be promoted to the idea portal. */
	allow_promoted_records_from_any_project?: boolean | null;
	/** Whether ideas are restricted in the idea portal. */
	idea_restricted?: boolean | null;
	/** Whether AI category suggestions are enabled for the idea portal. */
	ai_category_suggestions_enabled?: boolean | null;
	/** Default idea visibility for Aha! users in the idea portal. */
	aha_user_default_idea_visibility?: string | null;
	/** Default idea visibility for employees in the idea portal. */
	employee_default_idea_visibility?: string | null;
	/** Default idea visibility for portal users in the idea portal. */
	portal_user_default_idea_visibility?: string | null;
	/** Default comment visibility for Aha! users in the idea portal. */
	aha_user_default_comment_visibility?: string | null;
	/** Default comment visibility for employees in the idea portal. */
	employee_default_comment_visibility?: string | null;
	/** Default comment visibility for portal users in the idea portal. */
	portal_user_default_comment_visibility?: string | null;
	/** Whether proxy voting is enabled for the idea portal. */
	proxy_voting_enabled?: boolean | null;
	/** Whether all proxy votes are enabled for the idea portal. */
	all_proxy_votes_enabled?: boolean | null;
	/** Whether proxy votes are enabled for organization feedback. */
	my_org_feedback_proxy_votes_enabled?: boolean | null;
	/** Maximum endorsements a user can add across the idea portal. */
	max_endorsements_per_portal?: number | null;
	/** Maximum endorsements a user can add to one idea. */
	max_endorsements_per_idea?: number | null;
	/** Whether organization counts are shown in the idea portal. */
	org_count_enabled?: boolean | null;
	/** Whether email is enabled for the idea portal. null is treated as false. */
	email_enabled?: boolean | null;
	/** Whether weekly email is enabled for the idea portal. */
	weekly_email_enabled?: boolean | null;
	/** Whether idea portal users are unsubscribed by default. */
	unsubscribe_users_by_default?: boolean | null;
	/** Summary email frequency of the idea portal. */
	summary_email_frequency?: string | null;
	/** ID of the outbound email domain used by the idea portal. */
	outbound_email_domain_id?: string | null;
	email_branding?: AhaOutput1V3EmailBrandingNested | null;
	/** Default locale of the idea portal. */
	default_locale?: string | null;
	/** Enabled locales of the idea portal. */
	enabled_locales?: Array<string> | null;
	/** Employee email patterns of the idea portal. */
	employee_email_patterns?: string | null;
	/** Self registration email patterns of the idea portal. */
	self_registration_email_patterns?: string | null;
	/** Whether user names are hidden in the idea portal. */
	hide_user_names?: boolean | null;
	/** Whether portal users can view all other portal user names. */
	view_all_portal_user_names_enabled?: boolean | null;
	/** Whether consent is enabled for the idea portal. */
	consent_enabled?: boolean | null;
	/** Consent label of the idea portal. */
	consent_label?: string | null;
	/** Whether IP address restrictions are ignored for the idea portal. */
	skip_ip_address_restrictions?: boolean | null;
	/** Whether Aha! users must sign in to access the idea portal. */
	require_aha_user_login_enabled?: boolean | null;
	/** Whether simple authentication is enabled for the idea portal. */
	simple_authentication_enabled?: boolean | null;
};

/** Default fields: id, url, name, email */
export type AhaOutput0V3IdeaUser = {
	/** Unique record ID. */
	id?: number | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Email of the idea user. */
	email?: string | null;
	/** First name of the idea user. */
	first_name?: string | null;
	/** Last name of the idea user. */
	last_name?: string | null;
	/** Title of the idea user. */
	title?: string | null;
	/** Phone of the idea user. */
	phone?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	portal_users?: AhaOutput1V3PortalUserCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Initiative = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** How progress is calculated for the initiative. */
	progress_source?: string | null;
	/** How start and end dates are calculated for the initiative. */
	duration_source?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	/** Score assigned to the record. */
	score?: number | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	/** Initial work estimate for the record. */
	initial_estimate?: number | null;
	/** Detailed work estimate for the record. */
	detailed_estimate?: number | null;
	/** Remaining work estimate for the record. */
	remaining_estimate?: number | null;
	/** Work completed for the record. */
	work_done?: number | null;
	/** Effort value of the initiative, from 0 to 100. */
	effort?: number | null;
	/** Value of the initiative, from 0 to 100. */
	value?: number | null;
	/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
	manual_risk_comment?: string | null;
	status?: AhaOutput1V3StatusNested | null;
	assigned_to_user?: AhaOutput1V3AssignedToUserNested | null;
	time_frame?: AhaOutput1V3TimeFrameNested | null;
	description?: AhaOutput1V3NoteNested | null;
	time_code?: AhaOutput1V3TimeCodeNested | null;
	parent?: AhaOutput1V3InitiativeNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	risk_factors?: AhaOutput1V3RiskFactorsNested | null;
	goals?: AhaOutput1V3GoalCollection | null;
	score_facts?: AhaOutput1V3ScoreFactCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	watchers?: AhaOutput1V3UserCollection | null;
	workflow_status_times?: AhaOutput1V3WorkflowStatusTimeCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Iteration = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Status of the iteration. */
	status?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Duration of the iteration. */
	duration?: number | null;
	/** Goal of the iteration. */
	goal?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	description?: AhaOutput1V3NoteNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	features?: AhaOutput1V3FeatureCollection | null;
	requirements?: AhaOutput1V3RequirementCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3KeyResult = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Progress completed for the record. */
	progress?: number | null;
	/** Target value of the key result's metric. */
	target_metric?: string | null;
	/** Starting value of the key result's metric. */
	starting_metric?: string | null;
	/** Current value of the key result's metric. */
	current_metric?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	status?: AhaOutput1V3StatusNested | null;
	assigned_to_user?: AhaOutput1V3AssignedToUserNested | null;
	description?: AhaOutput1V3NoteNested | null;
	goal?: AhaOutput1V3GoalNested | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	watchers?: AhaOutput1V3UserCollection | null;
	workflow_status_times?: AhaOutput1V3WorkflowStatusTimeCollection | null;
};

export type AhaOutput0V3PaginationMeta = {
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Opaque cursor for the next page, null when no more records */
	next_cursor?: string | null;
	/** Full URL for the next page, null when no more records */
	next_url?: string | null;
	/** Only present when sorting. True if records exist beyond the 1,000 record sort limit. */
	truncated?: boolean | null;
	/** Only present when truncated is true. Explains the limit. */
	truncated_message?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Persona = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	/** Occupation of the persona. */
	occupation?: string | null;
	/** Quote from the persona. */
	quote?: string | null;
	project?: AhaOutput1V3ProjectNested | null;
	comments?: AhaOutput1V3CommentCollection | null;
	watchers?: AhaOutput1V3UserCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
};

/** Default fields: id, html_url, url, body */
export type AhaOutput0V3PortalComment = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** HTML body of the portal comment. */
	body?: string | null;
	/** Who can see the portal comment in ideas portals. Defaults to public. Cannot be set on a reply; replies inherit the visibility of their parent comment. */
	visibility?: string | null;
	/** Whether the portal comment is marked as spam. */
	spam?: boolean | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	idea?: AhaOutput1V3IdeaNested | null;
	commenter?: AhaOutput1V3IdeaContributorNested | null;
	parent?: AhaOutput1V3PortalCommentNested | null;
	submitted_idea_portal?: AhaOutput1V3IdeaPortalNested | null;
	attachments?: AhaOutput1V3AttachmentCollection | null;
};

/** Default fields: id, url, name, email */
export type AhaOutput0V3PortalUser = {
	/** Unique record ID. */
	id?: number | null;
	/** API URL for the record. */
	url?: string | null;
	/** Email of the portal user. */
	email?: string | null;
	/** First name of the portal user. */
	first_name?: string | null;
	/** Last name of the portal user. */
	last_name?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Whether the portal user is enabled. */
	enabled?: boolean | null;
	/** Whether the portal user's email address is verified. */
	verified?: boolean | null;
	/** Whether the portal user is unsubscribed. */
	unsubscribed?: boolean | null;
	/** Permission of the portal user. */
	permission?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	idea_portal?: AhaOutput1V3IdeaPortalNested | null;
	idea_user?: AhaOutput1V3IdeaUserNested | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3ProgramIncrement = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	project?: AhaOutput1V3ProjectNested | null;
	status?: AhaOutput1V3StatusNested | null;
	owner?: AhaOutput1V3UserNested | null;
	description?: AhaOutput1V3NoteNested | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	workflow_status_times?: AhaOutput1V3WorkflowStatusTimeCollection | null;
};

/** Default fields: id, html_url, url, name, reference_prefix */
export type AhaOutput0V3Project = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference prefix of the project. */
	reference_prefix?: string | null;
	/** Type of the project. */
	type?: string | null;
	/** Whether the workspace is a workspace line. */
	line?: boolean | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	watchers?: AhaOutput1V3UserCollection | null;
	description?: AhaOutput1V3NoteNested | null;
	parent?: AhaOutput1V3ProjectNested | null;
	children?: AhaOutput1V3ProjectCollection | null;
	idea_portals?: AhaOutput1V3IdeaPortalCollection | null;
	personas?: AhaOutput1V3PersonaCollection | null;
	layouts?: AhaOutput1V3ProjectLayoutCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Release = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Type of the release. */
	type?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Release date of the release. */
	release_date?: string | null;
	/** Date when the release was released. */
	released_on?: string | null;
	/** Date when development of the release started. */
	development_started_on?: string | null;
	/** External release date of the release. */
	external_release_date?: string | null;
	/** Precision of the external release date. */
	external_date_resolution?: string | null;
	/** Whether the release is a parking lot. */
	parking_lot?: boolean | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** How progress is calculated for the release. */
	progress_source?: string | null;
	/** How start and end dates are calculated for the release. */
	duration_source?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	status?: AhaOutput1V3StatusNested | null;
	owner?: AhaOutput1V3UserNested | null;
	description?: AhaOutput1V3NoteNested | null;
	project?: AhaOutput1V3ProjectNested | null;
	parent?: AhaOutput1V3ReleaseNested | null;
	features?: AhaOutput1V3FeatureCollection | null;
	release_phases?: AhaOutput1V3ReleasePhaseCollection | null;
	children?: AhaOutput1V3ReleaseCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	watchers?: AhaOutput1V3UserCollection | null;
	workflow_status_times?: AhaOutput1V3WorkflowStatusTimeCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3ReleasePhase = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Type of the release phase. */
	type?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	/** How progress is calculated for the release phase. */
	progress_source?: string | null;
	/** How start and end dates are calculated for the release phase. */
	duration_source?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	description?: AhaOutput1V3NoteNested | null;
	release?: AhaOutput1V3ReleaseNested | null;
	features?: AhaOutput1V3FeatureCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Requirement = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Initial work estimate for the record. */
	initial_estimate?: number | null;
	/** Detailed work estimate for the record. */
	detailed_estimate?: number | null;
	/** Remaining work estimate for the record. */
	remaining_estimate?: number | null;
	/** Work completed for the record. */
	work_done?: number | null;
	/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
	manual_risk_comment?: string | null;
	status?: AhaOutput1V3StatusNested | null;
	assigned_to_user?: AhaOutput1V3AssignedToUserNested | null;
	description?: AhaOutput1V3NoteNested | null;
	feature?: AhaOutput1V3FeatureNested | null;
	iteration?: AhaOutput1V3IterationNested | null;
	created_by_user?: AhaOutput1V3UserNested | null;
	team?: AhaOutput1V3ProjectNested | null;
	team_status?: AhaOutput1V3StatusNested | null;
	program_increment?: AhaOutput1V3ProgramIncrementNested | null;
	time_code?: AhaOutput1V3TimeCodeNested | null;
	risk_factors?: AhaOutput1V3RiskFactorsNested | null;
	tags?: AhaOutput1V3TagCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
	workflow_status_times?: AhaOutput1V3WorkflowStatusTimeCollection | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3StrategyModel = {
	/** Unique record ID. */
	id?: number | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** User-defined kind of business model, inherited from its linked template when present. */
	kind?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	project?: AhaOutput1V3ProjectNested | null;
	time_frame?: AhaOutput1V3TimeFrameNested | null;
	description?: AhaOutput1V3NoteNested | null;
	watchers?: AhaOutput1V3UserCollection | null;
	components?: AhaOutput1V3BusinessModelComponentCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3StrategyPosition = {
	/** Unique record ID. */
	id?: number | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** User-defined kind of business model, inherited from its linked template when present. */
	kind?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	project?: AhaOutput1V3ProjectNested | null;
	time_frame?: AhaOutput1V3TimeFrameNested | null;
	description?: AhaOutput1V3NoteNested | null;
	watchers?: AhaOutput1V3UserCollection | null;
	components?: AhaOutput1V3BusinessModelComponentCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
};

/** Default fields: id, html_url, url, name */
export type AhaOutput0V3StrategyVision = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Vision name derived from its workspace name. */
	name?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	project?: AhaOutput1V3ProjectNested | null;
	description?: AhaOutput1V3NoteNested | null;
	components?: AhaOutput1V3StrategyVisionComponentCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
};

/** Default fields: id, html_url, url, name */
export type AhaOutput0V3StrategyVisionComponent = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Title of the vision component. */
	title?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	description?: AhaOutput1V3NoteNested | null;
	strategy_vision?: AhaOutput1V3StrategyVisionNested | null;
};

/** Default fields: id, name */
export type AhaOutput0V3Tag = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
	/** Type of the tag. research requires Aha! Discovery. */
	type?: string | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput0V3Task = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Type of the task. */
	type?: string | null;
	description?: AhaOutput1V3TaskDescriptionNested | null;
	/** Overall completion status derived from assignments. */
	status?: string | null;
	/** Due date of the record. */
	due_date?: string | null;
	/** Date when the task was completed. This is null for unfinished tasks. */
	completed_date?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	project?: AhaOutput1V3ProjectNested | null;
	created_by_user?: AhaOutput1V3UserNested | null;
	record?: AhaOutput1V3TaskRecordNested | null;
	assigned_to?: AhaOutput1V3TaskAssignmentCollection | null;
	comments?: AhaOutput1V3CommentCollection | null;
	custom_fields?: AhaOutput1V3CustomFields | null;
};

/** Default fields: id, url, name, email */
export type AhaOutput0V3User = {
	/** Unique record ID. */
	id?: number | null;
	/** API URL for the record. */
	url?: string | null;
	/** First name of the user. */
	first_name?: string | null;
	/** Last name of the user. */
	last_name?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Email of the user. */
	email?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
};

/** Default fields: id, status, started_at, ended_at */
export type AhaOutput0V3WorkflowStatusTime = {
	/** Unique record ID. */
	id?: number | null;
	status?: AhaOutput1V3StatusNested | null;
	/** When the record entered this status. */
	started_at?: string | null;
	/** When the record left this status. Null for an active status interval. */
	ended_at?: string | null;
};

/** Default fields: id, name, email */
export type AhaOutput1V3AssignedToUserNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
	/** Email of the assigned to user. */
	email?: string | null;
	/** Whether the assigned user is the default assignee. */
	default_assignee?: boolean | null;
};

export type AhaOutput1V3AttachmentCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: body */
export type AhaOutput1V3AutomationCreateCommentConfigNested = {
	/** The body of the comment */
	body?: string | null;
};

/** Default fields: link_custom_field_definition_id, custom_table_id, fields */
export type AhaOutput1V3AutomationCreateCustomTableRecordConfigNested = {
	/** The ID of the custom table link field on the trigger record that the new custom table record is linked through. */
	link_custom_field_definition_id?: string | null;
	/** The ID of the custom table the record is created in. Derived from the link field. */
	custom_table_id?: string | null;
	/** The custom table fields to set on the new record. */
	fields?: Array<Record<string, AhaJsonValue>> | null;
};

/** Default fields: name, body, note_template_id, tag_ids, inherit_tags */
export type AhaOutput1V3AutomationCreateDocumentConfigNested = {
	/** The name of the document */
	name?: string | null;
	/** The body of the document */
	body?: string | null;
	/** The ID of the note template associated with the document */
	note_template_id?: string | null;
	/** The IDs of the tags associated with the document */
	tag_ids?: Array<string> | null;
	/** Whether the document should inherit tags from its parent */
	inherit_tags?: boolean | null;
};

/** Default fields: name, body, assigned_to_user, custom_field_definition_id, value */
export type AhaOutput1V3AutomationCreateRequirementConfigNested = {
	/** The name of the requirement */
	name?: string | null;
	/** The body of the requirement */
	body?: string | null;
	/** How to populate the assigned user field for the requirement */
	assigned_to_user?: string | null;
	/** The ID of the custom field definition associated with the assigned user. */
	custom_field_definition_id?: string | null;
	/** The value associated with the assigned user. */
	value?: string | null;
};

/** Default fields: type, name, body, due_date, assigned_to_user, custom_field_definition_id */
export type AhaOutput1V3AutomationCreateTaskConfigNested = {
	/** The type of task to be created */
	type?: string | null;
	/** The name of the task */
	name?: string | null;
	/** The body of the task */
	body?: string | null;
	/** The due date of the task */
	due_date?: string | null;
	/** How to populate the assigned user field for the task */
	assigned_to_user?: string | null;
	custom_field_definition_id?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3AutomationMessageCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, name */
export type AhaOutput1V3AutomationNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
	/** Trigger kind of the automation. */
	trigger_kind?: string | null;
	/** What record type the automation is for. */
	trigger_record_type?: string | null;
	/** The field that will cause the automation to trigger for field_changed automations. */
	trigger_field?: string | null;
	custom_field_definition?: Record<string, AhaJsonValue> | null;
	custom_table?: Record<string, AhaJsonValue> | null;
	/** Values that will be used to compare against the trigger field to determine if the automation should trigger. */
	values?: Array<string> | null;
	/** The operation to use to determine if the automation should trigger. */
	change_type?: string | null;
	/** Additional field information when using the record_links trigger_field. */
	link_filter_type?: string | null;
	/** The worksheet row of a worksheet custom field if applicable. */
	field_worksheet_row?: string | null;
	/** Whether the automation is enabled. */
	enabled?: boolean | null;
	/** Run count of the automation. */
	run_count?: number | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	automatable?: Record<string, AhaJsonValue> | null;
};

/** Default fields: to, custom_field_definition_id, subject, body */
export type AhaOutput1V3AutomationSendEmailConfigNested = {
	/** The recipient of the notification. */
	to?: string | null;
	custom_field_definition_id?: Record<string, AhaJsonValue> | null;
	/** The subject of the notification. */
	subject?: string | null;
	/** The body of the notification. */
	body?: string | null;
};

/** Default fields: integration_id, entity_name */
export type AhaOutput1V3AutomationSendToIntegrationConfigNested = {
	/** The ID of the integration. */
	integration_id?: string | null;
	/** The name of the entity associated with the integration. */
	entity_name?: string | null;
};

/** Default fields: id, name, url */
export type AhaOutput1V3AutomationTargetNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Type of the automatable. */
	type?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** API URL for the record. */
	url?: string | null;
};

export type AhaOutput1V3AutomationTriggerConditionConfigCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: related_record_type, field, custom_field_definition_id, field_worksheet_row, action, sub_action, values, source, source_custom_field_definition_id, source_worksheet_row */
export type AhaOutput1V3AutomationUpdateFieldConfigNested = {
	/** The ID of the custom field definition if "field" is custom_field. */
	custom_field_definition_id?: string | null;
	/** The worksheet row of a worksheet custom field if applicable. */
	field_worksheet_row?: string | null;
	/** What type of action that will be performed on the field. If using set/add/remove, you must also provide the "values" parameter. If using copy, you must provide the "source" parameter. */
	action?: string | null;
	/** Additional information for the updating action. To specify relative date changes for date fields, or for record risk actions. */
	sub_action?: string | null;
	/** The values that will be used for the updating action. Required when using set/add/remove actions. Use appropriate record IDs, or literal values depending on the field type. */
	values?: Array<string> | null;
	/** The source of the value for the updating action when copying from another field. */
	source?: string | null;
	/** The ID of the custom field definition used as the source for the updating action. */
	source_custom_field_definition_id?: string | null;
	/** The row of the worksheet used as the source for the updating action. */
	source_worksheet_row?: string | null;
	/** The related record type to update for update_related_field actions. */
	related_record_type?: string | null;
	/** The field that will be updated. */
	field?: string | null;
};

export type AhaOutput1V3BusinessModelComponentCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, name, reference_num */
export type AhaOutput1V3BusinessModelNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** User-defined kind of business model, inherited from its linked template when present. */
	kind?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	project?: Record<string, AhaJsonValue> | null;
	time_frame?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3CommentCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, body */
export type AhaOutput1V3CommentNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** HTML body of the comment. */
	body?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	user?: Record<string, AhaJsonValue> | null;
	record?: Record<string, AhaJsonValue> | null;
	parent?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3CustomFieldDefinitionCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, name, key, type */
export type AhaOutput1V3CustomFieldDefinitionNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the custom field definition. */
	name?: string | null;
	/** Internal name of the custom field definition, shown only to administrators. */
	internal_name?: string | null;
	/** Key of the custom field definition. Must be unique per record type and only use lowercase letters, numbers and underscores. */
	key?: string | null;
	/** Position of the field among the fields of its record type or custom table. For custom table fields this is the column order, and the field at position 1 is used as each record's name. Setting it moves the other fields to make room. */
	position?: number | null;
	/** Type of the custom field definition. */
	type?: string | null;
	/** Record type the custom field definition belongs to. Custom table fields use custom_table. */
	record_type?: string | null;
	custom_table?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	/** Text shown before the value of a number field. Null for other types. */
	prefix?: string | null;
	/** Text shown after the value of a number field. Null for other types. */
	suffix?: string | null;
	/** Whether a number field shows thousands separators. Always false for other types. */
	use_delimiters?: boolean | null;
	/** Label shown next to a checkbox field. Null for other types. */
	label?: string | null;
	/** How a predefined or editable choice list field shows its value. Null for other types. */
	display?: string | null;
	/** Which records a records field offers as values: all in the account, those in the record's workspace line or workspace, or those related to the record. The scopes available depend on the field type and record type. Null for other types. */
	scope?: string | null;
	/** File extensions an attachment field accepts, from: csv, doc, docx, eml, gif, jpeg, mov, mp4, msg, pdf, png, ppt, pptx, tiff, txt, xls, xlsx. Null or empty allows every file type. Null for other types. */
	supported_file_types?: Array<string> | null;
	linked_custom_table?: Record<string, AhaJsonValue> | null;
	/** Which custom table records a many to many or many to one relationship field offers: all in the account, or those in the record's workspace and its parent lines. Idea organization fields only support account. Null for other types. */
	project_scope?: string | null;
	scoring_system?: Record<string, AhaJsonValue> | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
};

export type AhaOutput1V3CustomFieldOptionCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Custom field values. Property names are custom field definition keys, and each value is one of the supported formats below, depending on the field type. Omitted unless requested with the fields parameter or submitted in the request. Fields with no stored value are omitted. */
export type AhaOutput1V3CustomFields = {
	[key: string]:
		| (
				| string
				| boolean
				| Record<string, AhaJsonValue>
				| Array<Record<string, AhaJsonValue>>
				| {
						/** ID of the selected option. */
						id?: string | null;
						/** Name of the selected option. */
						name?: string | null;
						/** Options above the selected option, from the top level down. Empty when the selected option is at the top level. */
						parents?: Array<Record<string, AhaJsonValue>> | null;
				  }
				| Array<{
						/** ID of the worksheet cell. */
						id?: string | null;
						/** Name of the worksheet cell. */
						name?: string | null;
						/** Format of the cell's value. */
						format?: string | null;
						/** Whether the cell is calculated from an equation. Computed cells can't be set. */
						computed?: boolean | null;
						/** Value of the cell. Number, percent, and currency values are decimal numbers encoded as strings (e.g. "42.5"); percents are fractions (e.g. "0.25" for 25%). Date values are formatted as YYYY-MM-DD and time values as ISO 8601. Null when the cell has no value or has an error. "[Hidden]" when the… */
						value?: (string | boolean) | null;
						/** Why the cell has no value, e.g. an input that isn't valid for the cell's format, or an equation that can't be calculated. */
						error?: string | null;
				  }>
				| {
						/** Total score of the scorecard. Calculated from the score facts unless set directly; null when it hasn't been calculated or set. */
						score?: number | null;
						/** Metric values of the scorecard. */
						score_facts?: Array<Record<string, AhaJsonValue>> | null;
				  }
		  )
		| null;
};

/** Default fields: id, name, key, created_at, updated_at */
export type AhaOutput1V3CustomTableNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
	/** Key of the custom table. Must be unique in the account and only use letters, numbers and underscores. */
	key?: string | null;
	description?: Record<string, AhaJsonValue> | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
};

export type AhaOutput1V3DiscoveryAnnotationCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

export type AhaOutput1V3DiscoveryInterviewCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, name */
export type AhaOutput1V3DiscoveryInterviewTypeNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
};

/** Default fields: title, sentiment, summary */
export type AhaOutput1V3DiscoverySentimentNested = {
	/** Topic of the sentiment analysis. */
	title?: string | null;
	/** Sentiment expressed about the topic. */
	sentiment?: string | null;
	/** Summary of the sentiment analysis. */
	summary?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3DiscoveryStudyNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Status of the study. */
	status?: string | null;
	study_type?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	project?: Record<string, AhaJsonValue> | null;
	/** Records linked to the study. */
	linked_records?: Array<Record<string, AhaJsonValue>> | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

/** Default fields: id, name */
export type AhaOutput1V3DiscoveryStudyTypeNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
};

/** Default fields: file_name, content_type, file_size */
export type AhaOutput1V3DocumentFileNested = {
	/** Name of the file. */
	file_name?: string | null;
	/** MIME type of the file. */
	content_type?: string | null;
	/** Size of the file in bytes. */
	file_size?: number | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3DocumentNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Type of the document. */
	type?: string | null;
	/** Date of the document. For meeting and meeting whiteboard documents, the date and time of the meeting. */
	document_date?: string | null;
	/** Length of the meeting in minutes. Only set for meeting and meeting whiteboard documents. */
	duration?: number | null;
	/** Location of the meeting, such as a room or a video call URL. Only set for meeting and meeting whiteboard documents. */
	location?: string | null;
	/** URL the document links to. Only set for external link documents. */
	external_url?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	status?: Record<string, AhaJsonValue> | null;
	project?: Record<string, AhaJsonValue> | null;
	created_by_user?: Record<string, AhaJsonValue> | null;
	parent?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	file?: Record<string, AhaJsonValue> | null;
	linked_record?: Record<string, AhaJsonValue> | null;
};

/** Default fields: accent_color, font_family, font_size, alignment, show_reply_hint, quick_comments_enabled, thank_you_disabled, status_changed_disabled, admin_response_disabled, new_comment_disabled, new_mention_disabled */
export type AhaOutput1V3EmailBrandingNested = {
	/** Accent color used in idea portal emails, as a hex value. */
	accent_color?: string | null;
	/** Font family used in idea portal emails. */
	font_family?: string | null;
	/** Font size used in idea portal emails. */
	font_size?: string | null;
	/** Text alignment used in idea portal emails. */
	alignment?: string | null;
	/** Whether the reply hint is shown in idea portal emails. */
	show_reply_hint?: boolean | null;
	/** Whether quick comments are enabled in idea portal emails. */
	quick_comments_enabled?: boolean | null;
	/** Whether the thank you email is disabled for the idea portal. */
	thank_you_disabled?: boolean | null;
	/** Whether the status changed email is disabled for the idea portal. */
	status_changed_disabled?: boolean | null;
	/** Whether the admin response email is disabled for the idea portal. */
	admin_response_disabled?: boolean | null;
	/** Whether the new comment email is disabled for the idea portal. */
	new_comment_disabled?: boolean | null;
	/** Whether the new mention email is disabled for the idea portal. */
	new_mention_disabled?: boolean | null;
};

export type AhaOutput1V3EpicCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3EpicNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	/** Score assigned to the record. */
	score?: number | null;
	/** Initial work estimate for the record. */
	initial_estimate?: number | null;
	/** Detailed work estimate for the record. */
	detailed_estimate?: number | null;
	/** Remaining work estimate for the record. */
	remaining_estimate?: number | null;
	/** Work completed for the record. */
	work_done?: number | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** How progress is calculated for the record. */
	progress_source?: string | null;
	/** How start and end dates are calculated for the record. */
	duration_source?: string | null;
	/** Whether estimates are entered on the record or calculated from its features. */
	estimate_source?: string | null;
	/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
	manual_risk_comment?: string | null;
	status?: Record<string, AhaJsonValue> | null;
	assigned_to_user?: Record<string, AhaJsonValue> | null;
	created_by_user?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	project?: Record<string, AhaJsonValue> | null;
	release?: Record<string, AhaJsonValue> | null;
	release_phase?: Record<string, AhaJsonValue> | null;
	iteration?: Record<string, AhaJsonValue> | null;
	initiative?: Record<string, AhaJsonValue> | null;
	team?: Record<string, AhaJsonValue> | null;
	team_status?: Record<string, AhaJsonValue> | null;
	program_increment?: Record<string, AhaJsonValue> | null;
	time_code?: Record<string, AhaJsonValue> | null;
	risk_factors?: Record<string, AhaJsonValue> | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3FeatureCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3FeatureNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	/** Score assigned to the record. */
	score?: number | null;
	/** Initial work estimate for the record. */
	initial_estimate?: number | null;
	/** Detailed work estimate for the record. */
	detailed_estimate?: number | null;
	/** Remaining work estimate for the record. */
	remaining_estimate?: number | null;
	/** Work completed for the record. */
	work_done?: number | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** How progress is calculated for the record. */
	progress_source?: string | null;
	/** How start and end dates are calculated for the record. */
	duration_source?: string | null;
	/** Whether estimates are entered on the record or calculated from its requirements. */
	estimate_source?: string | null;
	/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
	manual_risk_comment?: string | null;
	epic?: Record<string, AhaJsonValue> | null;
	status?: Record<string, AhaJsonValue> | null;
	type?: Record<string, AhaJsonValue> | null;
	assigned_to_user?: Record<string, AhaJsonValue> | null;
	created_by_user?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	project?: Record<string, AhaJsonValue> | null;
	release?: Record<string, AhaJsonValue> | null;
	release_phase?: Record<string, AhaJsonValue> | null;
	iteration?: Record<string, AhaJsonValue> | null;
	initiative?: Record<string, AhaJsonValue> | null;
	team?: Record<string, AhaJsonValue> | null;
	team_status?: Record<string, AhaJsonValue> | null;
	program_increment?: Record<string, AhaJsonValue> | null;
	time_code?: Record<string, AhaJsonValue> | null;
	risk_factors?: Record<string, AhaJsonValue> | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3GoalCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3GoalNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	/** Estimated effort, from 0 to 100. */
	effort?: number | null;
	/** Estimated value, from 0 to 100. */
	value?: number | null;
	/** Progress completed for the record. */
	progress?: number | null;
	/** Method used to calculate goal progress. */
	progress_source?: string | null;
	/** Name of the goal's success metric. */
	success_metric_name?: string | null;
	/** HTML description of the goal's success metric. */
	success_metric_description?: string | null;
	status?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	time_frame?: Record<string, AhaJsonValue> | null;
	project?: Record<string, AhaJsonValue> | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

/** Default fields: id, url, name */
export type AhaOutput1V3IdeaCategoryNested = {
	/** Unique record ID. */
	id?: number | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	description?: Record<string, AhaJsonValue> | null;
	project?: Record<string, AhaJsonValue> | null;
	parent?: Record<string, AhaJsonValue> | null;
};

/** Default fields: id, name, email, url */
export type AhaOutput1V3IdeaContributorNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Type of the idea contributor: an Aha! user or an idea user (portal user). */
	type?: string | null;
	/** First name of the idea contributor. */
	first_name?: string | null;
	/** Last name of the idea contributor. */
	last_name?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Email of the idea contributor. */
	email?: string | null;
	/** API URL for the record. */
	url?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3IdeaNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Score assigned to the record. */
	score?: number | null;
	/** Number of endorsements for the idea. */
	endorsements_count?: number | null;
	/** Whether the idea is marked as spam. */
	spam?: boolean | null;
	/** Visibility of the idea. */
	visibility?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	status?: Record<string, AhaJsonValue> | null;
	project?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	assigned_to_user?: Record<string, AhaJsonValue> | null;
	submitted_idea_portal?: Record<string, AhaJsonValue> | null;
	contributor?: Record<string, AhaJsonValue> | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3IdeaOrganizationNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Revenue of the idea organization. */
	revenue?: number | null;
	/** Email domains of the idea organization. */
	email_domains?: Array<string> | null;
	description?: Record<string, AhaJsonValue> | null;
	creator?: Record<string, AhaJsonValue> | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3IdeaPortalCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, name */
export type AhaOutput1V3IdeaPortalNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** External URL for the idea portal. */
	external_url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Subtitle of the idea portal. */
	subtitle?: string | null;
	/** Access level of the idea portal. */
	access?: string | null;
	/** Whether the idea portal is enabled. null is treated as false. */
	enabled?: boolean | null;
	/** Custom domain of the idea portal. */
	custom_domain?: string | null;
	/** Company name of the idea portal. */
	company_name?: string | null;
	/** Reply-to email address for the idea portal. */
	reply_to_email?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Whether spam check is enabled for the idea portal. */
	spam_check_enabled?: boolean | null;
	/** Whether search engine crawlers can index the idea portal. */
	indexed_for_crawlers?: boolean | null;
	/** Logo URL for the idea portal. */
	logo_url?: string | null;
	/** Favicon URL for the idea portal. */
	favicon_url?: string | null;
	/** Email logo URL for the idea portal. */
	email_logo_url?: string | null;
	/** Display style of the idea portal. */
	display_style?: string | null;
	/** Custom CSS for the idea portal. */
	custom_css?: string | null;
	/** Custom JavaScript for the idea portal. */
	custom_js?: string | null;
	/** Custom header of the idea portal. */
	custom_header?: string | null;
	/** Custom footer of the idea portal. */
	custom_footer?: string | null;
	portal_branding?: Record<string, AhaJsonValue> | null;
	/** Whether comment visibility is enabled for the idea portal. */
	comment_visibility_enabled?: boolean | null;
	/** Whether comment mentions is enabled for the idea portal. */
	comment_mentions_enabled?: boolean | null;
	/** Whether comment likes is enabled for the idea portal. */
	comment_likes_enabled?: boolean | null;
	/** Whether organization feedback is enabled for the idea portal. */
	my_org_feedback_enabled?: boolean | null;
	/** Whether records from any workspace can be promoted to the idea portal. */
	allow_promoted_records_from_any_project?: boolean | null;
	/** Whether ideas are restricted in the idea portal. */
	idea_restricted?: boolean | null;
	/** Whether AI category suggestions are enabled for the idea portal. */
	ai_category_suggestions_enabled?: boolean | null;
	/** Default idea visibility for Aha! users in the idea portal. */
	aha_user_default_idea_visibility?: string | null;
	/** Default idea visibility for employees in the idea portal. */
	employee_default_idea_visibility?: string | null;
	/** Default idea visibility for portal users in the idea portal. */
	portal_user_default_idea_visibility?: string | null;
	/** Default comment visibility for Aha! users in the idea portal. */
	aha_user_default_comment_visibility?: string | null;
	/** Default comment visibility for employees in the idea portal. */
	employee_default_comment_visibility?: string | null;
	/** Default comment visibility for portal users in the idea portal. */
	portal_user_default_comment_visibility?: string | null;
	/** Whether proxy voting is enabled for the idea portal. */
	proxy_voting_enabled?: boolean | null;
	/** Whether all proxy votes are enabled for the idea portal. */
	all_proxy_votes_enabled?: boolean | null;
	/** Whether proxy votes are enabled for organization feedback. */
	my_org_feedback_proxy_votes_enabled?: boolean | null;
	/** Maximum endorsements a user can add across the idea portal. */
	max_endorsements_per_portal?: number | null;
	/** Maximum endorsements a user can add to one idea. */
	max_endorsements_per_idea?: number | null;
	/** Whether organization counts are shown in the idea portal. */
	org_count_enabled?: boolean | null;
	/** Whether email is enabled for the idea portal. null is treated as false. */
	email_enabled?: boolean | null;
	/** Whether weekly email is enabled for the idea portal. */
	weekly_email_enabled?: boolean | null;
	/** Whether idea portal users are unsubscribed by default. */
	unsubscribe_users_by_default?: boolean | null;
	/** Summary email frequency of the idea portal. */
	summary_email_frequency?: string | null;
	/** ID of the outbound email domain used by the idea portal. */
	outbound_email_domain_id?: string | null;
	email_branding?: Record<string, AhaJsonValue> | null;
	/** Default locale of the idea portal. */
	default_locale?: string | null;
	/** Enabled locales of the idea portal. */
	enabled_locales?: Array<string> | null;
	/** Employee email patterns of the idea portal. */
	employee_email_patterns?: string | null;
	/** Self registration email patterns of the idea portal. */
	self_registration_email_patterns?: string | null;
	/** Whether user names are hidden in the idea portal. */
	hide_user_names?: boolean | null;
	/** Whether portal users can view all other portal user names. */
	view_all_portal_user_names_enabled?: boolean | null;
	/** Whether consent is enabled for the idea portal. */
	consent_enabled?: boolean | null;
	/** Consent label of the idea portal. */
	consent_label?: string | null;
	/** Whether IP address restrictions are ignored for the idea portal. */
	skip_ip_address_restrictions?: boolean | null;
	/** Whether Aha! users must sign in to access the idea portal. */
	require_aha_user_login_enabled?: boolean | null;
	/** Whether simple authentication is enabled for the idea portal. */
	simple_authentication_enabled?: boolean | null;
};

export type AhaOutput1V3IdeaUserCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, url, name, email */
export type AhaOutput1V3IdeaUserNested = {
	/** Unique record ID. */
	id?: number | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Email of the idea user. */
	email?: string | null;
	/** First name of the idea user. */
	first_name?: string | null;
	/** Last name of the idea user. */
	last_name?: string | null;
	/** Title of the idea user. */
	title?: string | null;
	/** Phone of the idea user. */
	phone?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3InitiativeCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3InitiativeNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** How progress is calculated for the initiative. */
	progress_source?: string | null;
	/** How start and end dates are calculated for the initiative. */
	duration_source?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	/** Score assigned to the record. */
	score?: number | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	/** Initial work estimate for the record. */
	initial_estimate?: number | null;
	/** Detailed work estimate for the record. */
	detailed_estimate?: number | null;
	/** Remaining work estimate for the record. */
	remaining_estimate?: number | null;
	/** Work completed for the record. */
	work_done?: number | null;
	/** Effort value of the initiative, from 0 to 100. */
	effort?: number | null;
	/** Value of the initiative, from 0 to 100. */
	value?: number | null;
	/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
	manual_risk_comment?: string | null;
	status?: Record<string, AhaJsonValue> | null;
	assigned_to_user?: Record<string, AhaJsonValue> | null;
	time_frame?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	time_code?: Record<string, AhaJsonValue> | null;
	parent?: Record<string, AhaJsonValue> | null;
	project?: Record<string, AhaJsonValue> | null;
	risk_factors?: Record<string, AhaJsonValue> | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3IterationNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Status of the iteration. */
	status?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Duration of the iteration. */
	duration?: number | null;
	/** Goal of the iteration. */
	goal?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	description?: Record<string, AhaJsonValue> | null;
	project?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3KeyResultCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, link_type, parent_record, child_record */
export type AhaOutput1V3LinkedRecordNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Relationship from the parent record to the child record. */
	link_type?: string | null;
	parent_record?: Record<string, AhaJsonValue> | null;
	child_record?: Record<string, AhaJsonValue> | null;
};

/** Default fields: id, body */
export type AhaOutput1V3NoteNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Body of the note. */
	body?: string | null;
	/** Editor version of the note. */
	editor_version?: number | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
};

export type AhaOutput1V3PersonaCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: accent_color, header_color, header_text_color, main_body_text_color, primary_color, primary_text_color, main_background_color, side_navigation_background_color, side_navigation_text_color, secondary_color, secondary_text_color, selected_menu_item_color,… */
export type AhaOutput1V3PortalBrandingNested = {
	/** Accent color of the idea portal, as a hex value. */
	accent_color?: string | null;
	/** Header background color of the idea portal, as a hex value. */
	header_color?: string | null;
	/** Header text color of the idea portal, as a hex value. */
	header_text_color?: string | null;
	/** Main body text color of the idea portal, as a hex value. */
	main_body_text_color?: string | null;
	/** Primary color of the idea portal, as a hex value. */
	primary_color?: string | null;
	/** Primary text color of the idea portal, as a hex value. */
	primary_text_color?: string | null;
	/** Main background color of the idea portal, as a hex value. */
	main_background_color?: string | null;
	/** Side navigation background color of the idea portal, as a hex value. */
	side_navigation_background_color?: string | null;
	/** Side navigation text color of the idea portal, as a hex value. */
	side_navigation_text_color?: string | null;
	/** Secondary color of the idea portal, as a hex value. */
	secondary_color?: string | null;
	/** Secondary text color of the idea portal, as a hex value. */
	secondary_text_color?: string | null;
	/** Selected menu item color of the idea portal, as a hex value. */
	selected_menu_item_color?: string | null;
	/** Selected menu item text color of the idea portal, as a hex value. */
	selected_menu_item_text_color?: string | null;
	/** Link text color of the idea portal, as a hex value. */
	link_text_color?: string | null;
	/** Panel background color of the idea portal, as a hex value. */
	panel_background_color?: string | null;
};

export type AhaOutput1V3PortalCommentCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, body */
export type AhaOutput1V3PortalCommentNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** HTML body of the portal comment. */
	body?: string | null;
	/** Who can see the portal comment in ideas portals. Defaults to public. Cannot be set on a reply; replies inherit the visibility of their parent comment. */
	visibility?: string | null;
	/** Whether the portal comment is marked as spam. */
	spam?: boolean | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	idea?: Record<string, AhaJsonValue> | null;
	commenter?: Record<string, AhaJsonValue> | null;
	parent?: Record<string, AhaJsonValue> | null;
	submitted_idea_portal?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3PortalUserCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, name, reference_num */
export type AhaOutput1V3ProgramIncrementNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	project?: Record<string, AhaJsonValue> | null;
	status?: Record<string, AhaJsonValue> | null;
	owner?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3ProjectCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

export type AhaOutput1V3ProjectLayoutCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, name, reference_prefix */
export type AhaOutput1V3ProjectNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference prefix of the project. */
	reference_prefix?: string | null;
	/** Type of the project. */
	type?: string | null;
	/** Whether the workspace is a workspace line. */
	line?: boolean | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	parent?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3ReleaseCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3ReleaseNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Type of the release. */
	type?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Release date of the release. */
	release_date?: string | null;
	/** Date when the release was released. */
	released_on?: string | null;
	/** Date when development of the release started. */
	development_started_on?: string | null;
	/** External release date of the release. */
	external_release_date?: string | null;
	/** Precision of the external release date. */
	external_date_resolution?: string | null;
	/** Whether the release is a parking lot. */
	parking_lot?: boolean | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** How progress is calculated for the release. */
	progress_source?: string | null;
	/** How start and end dates are calculated for the release. */
	duration_source?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	status?: Record<string, AhaJsonValue> | null;
	owner?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
	project?: Record<string, AhaJsonValue> | null;
	parent?: Record<string, AhaJsonValue> | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3ReleasePhaseCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, name, reference_num */
export type AhaOutput1V3ReleasePhaseNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	/** Start date of the record. */
	start_date?: string | null;
	/** End date of the record. */
	end_date?: string | null;
	/** Type of the release phase. */
	type?: string | null;
	/** Position of the record relative to its siblings. */
	position?: number | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	/** How progress is calculated for the release phase. */
	progress_source?: string | null;
	/** How start and end dates are calculated for the release phase. */
	duration_source?: string | null;
	/** Progress completed for the record. */
	progress?: number | null;
	description?: Record<string, AhaJsonValue> | null;
	release?: Record<string, AhaJsonValue> | null;
	custom_fields?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3RequirementCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: manually_flagged, no_detailed_estimate, no_iteration, no_assignee, not_scheduled, nearing_due_date, exceeding_due_date, started_late, nearing_release_date, exceeding_release_date, no_team, work_stalled, dependencies_past_due, dependencies_not_started, status_churn,… */
export type AhaOutput1V3RiskFactorsNested = {
	/** The record is manually flagged as at risk. */
	manually_flagged?: boolean | null;
	/** The record has no detailed estimate. */
	no_detailed_estimate?: boolean | null;
	/** The record is not assigned to an iteration. */
	no_iteration?: boolean | null;
	/** The record has no assignee. */
	no_assignee?: boolean | null;
	/** The record has neither a start date nor an end date. */
	not_scheduled?: boolean | null;
	/** The record is approaching its due date. */
	nearing_due_date?: boolean | null;
	/** The record is past its due date. */
	exceeding_due_date?: boolean | null;
	/** The record has not started as scheduled. */
	started_late?: boolean | null;
	/** The release date is approaching. */
	nearing_release_date?: boolean | null;
	/** The release date has passed. */
	exceeding_release_date?: boolean | null;
	/** The record has no assigned team. */
	no_team?: boolean | null;
	/** Work on the record has stalled. */
	work_stalled?: boolean | null;
	/** A blocking dependency is past due. */
	dependencies_past_due?: boolean | null;
	/** A blocking dependency has not started. */
	dependencies_not_started?: boolean | null;
	/** The record has repeatedly changed status. */
	status_churn?: boolean | null;
	/** The record is not assigned to a program increment. */
	no_program_increment?: boolean | null;
	/** The record has repeatedly changed iterations. */
	iteration_churn?: boolean | null;
	/** The record is progressing more slowly than expected. */
	progress_slower_than_expected?: boolean | null;
	/** A child record of the initiative is at risk. */
	child_records_at_risk?: boolean | null;
};

export type AhaOutput1V3ScoreFactCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, name */
export type AhaOutput1V3ScoringSystemNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the scorecard. */
	name?: string | null;
};

export type AhaOutput1V3ScreenDefinitionCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, name */
export type AhaOutput1V3StatusNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
	/** Color assigned to the record as a hex value. */
	color?: string | null;
	category?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3StrategyVisionComponentCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, html_url, url, name */
export type AhaOutput1V3StrategyVisionNested = {
	/** Unique record ID. */
	id?: number | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
	/** Vision name derived from its workspace name. */
	name?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
	project?: Record<string, AhaJsonValue> | null;
	description?: Record<string, AhaJsonValue> | null;
};

export type AhaOutput1V3TagCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

export type AhaOutput1V3TaskAssignmentCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: body */
export type AhaOutput1V3TaskDescriptionNested = {
	/** HTML body of the task. */
	body?: string | null;
};

/** Default fields: id, type, name, reference_num, html_url, url */
export type AhaOutput1V3TaskRecordNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Record type of the related record. */
	type?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Reference number of the record. */
	reference_num?: string | null;
	/** URL to view the record in Aha! */
	html_url?: string | null;
	/** API URL for the record. */
	url?: string | null;
};

/** Default fields: id, code */
export type AhaOutput1V3TimeCodeNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Code of the time code. */
	code?: string | null;
	/** Description of the time code. */
	description?: string | null;
};

/** Default fields: id, name */
export type AhaOutput1V3TimeFrameNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
	/** Whether the time frame is archived. Use with a filter to fetch only active records, e.g. `filter.eq[time_frame.archived]=false`. */
	archived?: boolean | null;
};

export type AhaOutput1V3UserCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

/** Default fields: id, url, name, email */
export type AhaOutput1V3UserNested = {
	/** Unique record ID. */
	id?: number | null;
	/** API URL for the record. */
	url?: string | null;
	/** First name of the user. */
	first_name?: string | null;
	/** Last name of the user. */
	last_name?: string | null;
	/** Name of the record. */
	name?: string | null;
	/** Email of the user. */
	email?: string | null;
	/** Date and time when the record was created. */
	created_at?: string | null;
	/** Date and time when the record was last updated. */
	updated_at?: string | null;
};

/** Default fields: id, name */
export type AhaOutput1V3WorkflowKindNested = {
	/** Unique record ID. */
	id?: number | null;
	/** Name of the record. */
	name?: string | null;
};

export type AhaOutput1V3WorkflowStatusTimeCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

export type AhaOutput1V3WorksheetRowCollection = {
	/** Inline collection. Capped at 25 records. */
	records?: Array<Record<string, AhaJsonValue>> | null;
	/** URL to fetch the full collection with pagination, filtering, and sorting, when this association has a collection endpoint. */
	url?: string | null;
	/** True if more records exist beyond this page */
	has_more?: boolean | null;
	/** Present when more records exist and this association has a collection endpoint. */
	next_url?: string | null;
};

export type AhaOperationInputs = {
	'account.getCurrent': {
		include?: string;
	};
	'accountBackups.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
	};
	'accountBackups.download': {
		/** Id identifier */
		id: string;
	};
	'accountBackups.get': {
		/** Id identifier */
		id: string;
	};
	'accountBackups.list': Record<string, never>;
	'annotations.get': {
		/** ID of the annotation */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'annotations.list': {
		/** Type of record that owns the annotations. */
		owner_type: 'interview' | 'file';
		/** ID of the record that owns the annotations. */
		owner_id: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'type' | 'created_at' | 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'type' | 'created_at' | 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			type?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			type?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			type?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			type?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			type?: string;
			created_at?: string;
			updated_at?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			type?: string;
			created_at?: string;
			updated_at?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'applications.get': {
		/** ID of the application */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'applications.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'type'
			| 'created_at'
			| 'updated_at'
			| 'application_status';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'type'
			| 'created_at'
			| 'updated_at'
			| 'application_status';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			type?: string;
			created_at?: string;
			updated_at?: string;
			application_status?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			type?: string;
			application_status?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			type?: string;
			application_status?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			type?: string;
			application_status?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			type?: string;
			tags?: string;
			created_at?: string;
			updated_at?: string;
			created_by_user?: string;
			application_status?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			type?: string;
			tags?: string;
			created_at?: string;
			updated_at?: string;
			created_by_user?: string;
			application_status?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'attachments.delete': {
		/** AttachmentId identifier */
		attachment_id: string;
	};
	'audits.get': {
		page?: string;
		per_page?: string;
		auditable_id?: string;
		auditable_type?: string;
		fields?: string;
		associated_id?: string;
		associated_type?: string;
	};
	'automationActions.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Configuration for update_field and update_related_field actions. */
			field?: AhaV3AutomationUpdateFieldConfigInput;
			/** Configuration for create_comment and create_idea_admin_response actions. */
			comment?: AhaV3AutomationCreateCommentConfigInput;
			/** Configuration for create_requirement actions. */
			requirement?: AhaV3AutomationCreateRequirementConfigInput;
			/** Configuration for create_task actions. */
			task?: AhaV3AutomationCreateTaskConfigInput;
			/** Configuration for create_document actions. */
			document?: AhaV3AutomationCreateDocumentConfigInput;
			/** Configuration for create_custom_table_record actions. */
			custom_table_record?: AhaV3AutomationCreateCustomTableRecordConfigInput;
			/** Configuration for send_email actions. */
			email?: AhaV3AutomationSendEmailConfigInput;
			/** ID of the automation that owns the action. */
			automation_id: string;
			/** Type of the automation action. */
			type:
				| 'update_field'
				| 'update_related_field'
				| 'create_comment'
				| 'create_task'
				| 'create_requirement'
				| 'create_document'
				| 'create_custom_table_record'
				| 'send_email'
				| 'send_to_integration'
				| 'resend_to_integration'
				| 'create_idea_admin_response';
		};
	};
	'automationActions.delete': {
		/** ID of the automation action */
		id: string;
	};
	'automationActions.get': {
		/** ID of the automation action */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'automationActions.list': {
		/** ID of the automation whose automation actions to list. */
		automation_id: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'created_at' | 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'created_at' | 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			automation?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			automation?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'automationActions.update': {
		/** ID of the automation action */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Configuration for update_field and update_related_field actions. */
			field?: AhaV3AutomationUpdateFieldConfigInput;
			/** Configuration for create_comment and create_idea_admin_response actions. */
			comment?: AhaV3AutomationCreateCommentConfigInput;
			/** Configuration for create_requirement actions. */
			requirement?: AhaV3AutomationCreateRequirementConfigInput;
			/** Configuration for create_task actions. */
			task?: AhaV3AutomationCreateTaskConfigInput;
			/** Configuration for create_document actions. */
			document?: AhaV3AutomationCreateDocumentConfigInput;
			/** Configuration for create_custom_table_record actions. */
			custom_table_record?: AhaV3AutomationCreateCustomTableRecordConfigInput;
			/** Configuration for send_email actions. */
			email?: AhaV3AutomationSendEmailConfigInput;
		};
	};
	'automationActions.updateWithPut': {
		/** ID of the automation action */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Configuration for update_field and update_related_field actions. */
			field?: AhaV3AutomationUpdateFieldConfigInput;
			/** Configuration for create_comment and create_idea_admin_response actions. */
			comment?: AhaV3AutomationCreateCommentConfigInput;
			/** Configuration for create_requirement actions. */
			requirement?: AhaV3AutomationCreateRequirementConfigInput;
			/** Configuration for create_task actions. */
			task?: AhaV3AutomationCreateTaskConfigInput;
			/** Configuration for create_document actions. */
			document?: AhaV3AutomationCreateDocumentConfigInput;
			/** Configuration for create_custom_table_record actions. */
			custom_table_record?: AhaV3AutomationCreateCustomTableRecordConfigInput;
			/** Configuration for send_email actions. */
			email?: AhaV3AutomationSendEmailConfigInput;
		};
	};
	'automations.automationLogs.list': {
		/** ID of the automation */
		automation_id: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'severity' | 'created_at' | 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'severity' | 'created_at' | 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			message?: string;
			severity?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			message?: string;
			severity?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			message?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			message?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			message?: string;
			severity?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			message?: string;
			severity?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			automation?: string;
			message?: string;
			severity?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			automation?: string;
			message?: string;
			severity?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'automations.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Trigger kind of the automation. */
			trigger_kind?:
				| 'field_changed'
				| 'record_created'
				| 'delayed_field_changed';
			/** The field that will cause the automation to trigger for field_changed automations. */
			trigger_field?:
				| 'name'
				| 'status'
				| 'team_status'
				| 'type'
				| 'initiative'
				| 'assigned_to_user'
				| 'created_by_user'
				| 'epic'
				| 'end_date'
				| 'start_date'
				| 'tags'
				| 'goals'
				| 'key_results'
				| 'score'
				| 'release'
				| 'watchers'
				| 'team'
				| 'iteration'
				| 'record_risk'
				| 'progress'
				| 'initial_estimate'
				| 'detailed_estimate'
				| 'record_links'
				| 'custom_field'
				| 'owner'
				| 'release_date'
				| 'development_started_on'
				| 'external_release_date'
				| 'initiatives'
				| 'roll_up_initiative'
				| 'time_frame'
				| 'rollup_goals'
				| 'target_metric'
				| 'starting_metric'
				| 'current_metric'
				| 'duplicate_idea'
				| 'categories'
				| 'visibility'
				| 'num_endorsements'
				| 'num_organizations'
				| 'submitted_idea_portal'
				| 'parent'
				| 'collections'
				| 'task_status'
				| 'due_date'
				| 'approval_groups'
				| 'assignees';
			/** ID of the custom field definition id associated with the automation if trigger_field is custom_field. */
			custom_field_definition_id?: string;
			/** Values that will be used to compare against the trigger field to determine if the automation should trigger. */
			values?: Array<string>;
			/** The operation to use to determine if the automation should trigger. */
			change_type?:
				| 'specific'
				| 'any'
				| '='
				| 'add'
				| 'remove'
				| '>'
				| '<'
				| 'current'
				| 'present'
				| 'blank'
				| 'present_with_comment'
				| 'parking_lot'
				| 'non_parking_lot';
			/** Additional field information when using the record_links trigger_field. */
			link_filter_type?: 'link_type' | 'linked_record' | 'linked_record_status';
			/** The worksheet row of a worksheet custom field if applicable. */
			field_worksheet_row?: string;
			/** Whether the automation is enabled. */
			enabled?: boolean;
			/** A list of additional conditions that must be met for the automation to trigger. */
			trigger_conditions?: Array<
				string | AhaV3AutomationTriggerConditionConfigInput
			>;
			/** What record type the automation is for. */
			trigger_record_type:
				| 'feature'
				| 'release'
				| 'release_phase'
				| 'epic'
				| 'requirement'
				| 'idea'
				| 'initiative'
				| 'goal'
				| 'key_result'
				| 'task'
				| 'approval'
				| 'work_request'
				| 'document';
			/** ID of the custom table id associated with the automation if trigger_record_type is custom_table. */
			custom_table_id?: string;
			/** ID of the workspace on which the automation runs. */
			project_id?: string;
		};
	};
	'automations.delete': {
		/** ID of the automation */
		id: string;
	};
	'automations.get': {
		/** ID of the automation */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'automations.list': {
		/** ID or reference prefix of the workspace whose automations to list. */
		project_id: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'trigger_kind'
			| 'trigger_record_type'
			| 'trigger_field'
			| 'enabled'
			| 'run_count'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'trigger_kind'
			| 'trigger_record_type'
			| 'trigger_field'
			| 'enabled'
			| 'run_count'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			trigger_kind?: string;
			trigger_record_type?: string;
			trigger_field?: string;
			enabled?: string;
			run_count?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			trigger_kind?: string;
			trigger_record_type?: string;
			trigger_field?: string;
			run_count?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			trigger_kind?: string;
			trigger_record_type?: string;
			trigger_field?: string;
			run_count?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			trigger_kind?: string;
			trigger_record_type?: string;
			trigger_field?: string;
			run_count?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			trigger_kind?: string;
			trigger_record_type?: string;
			trigger_field?: string;
			run_count?: string;
			created_at?: string;
			updated_at?: string;
			automatable?: string;
			logs?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			trigger_kind?: string;
			trigger_record_type?: string;
			trigger_field?: string;
			run_count?: string;
			created_at?: string;
			updated_at?: string;
			automatable?: string;
			logs?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			run_count?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			run_count?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			run_count?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			run_count?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			run_count?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'automations.update': {
		/** ID of the automation */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Trigger kind of the automation. */
			trigger_kind?:
				| 'field_changed'
				| 'record_created'
				| 'delayed_field_changed';
			/** The field that will cause the automation to trigger for field_changed automations. */
			trigger_field?:
				| 'name'
				| 'status'
				| 'team_status'
				| 'type'
				| 'initiative'
				| 'assigned_to_user'
				| 'created_by_user'
				| 'epic'
				| 'end_date'
				| 'start_date'
				| 'tags'
				| 'goals'
				| 'key_results'
				| 'score'
				| 'release'
				| 'watchers'
				| 'team'
				| 'iteration'
				| 'record_risk'
				| 'progress'
				| 'initial_estimate'
				| 'detailed_estimate'
				| 'record_links'
				| 'custom_field'
				| 'owner'
				| 'release_date'
				| 'development_started_on'
				| 'external_release_date'
				| 'initiatives'
				| 'roll_up_initiative'
				| 'time_frame'
				| 'rollup_goals'
				| 'target_metric'
				| 'starting_metric'
				| 'current_metric'
				| 'duplicate_idea'
				| 'categories'
				| 'visibility'
				| 'num_endorsements'
				| 'num_organizations'
				| 'submitted_idea_portal'
				| 'parent'
				| 'collections'
				| 'task_status'
				| 'due_date'
				| 'approval_groups'
				| 'assignees';
			/** ID of the custom field definition id associated with the automation if trigger_field is custom_field. */
			custom_field_definition_id?: string;
			/** Values that will be used to compare against the trigger field to determine if the automation should trigger. */
			values?: Array<string>;
			/** The operation to use to determine if the automation should trigger. */
			change_type?:
				| 'specific'
				| 'any'
				| '='
				| 'add'
				| 'remove'
				| '>'
				| '<'
				| 'current'
				| 'present'
				| 'blank'
				| 'present_with_comment'
				| 'parking_lot'
				| 'non_parking_lot';
			/** Additional field information when using the record_links trigger_field. */
			link_filter_type?: 'link_type' | 'linked_record' | 'linked_record_status';
			/** The worksheet row of a worksheet custom field if applicable. */
			field_worksheet_row?: string;
			/** Whether the automation is enabled. */
			enabled?: boolean;
			/** A list of additional conditions that must be met for the automation to trigger. */
			trigger_conditions?: Array<
				string | AhaV3AutomationTriggerConditionConfigInput
			>;
		};
	};
	'automations.updateWithPut': {
		/** ID of the automation */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Trigger kind of the automation. */
			trigger_kind?:
				| 'field_changed'
				| 'record_created'
				| 'delayed_field_changed';
			/** The field that will cause the automation to trigger for field_changed automations. */
			trigger_field?:
				| 'name'
				| 'status'
				| 'team_status'
				| 'type'
				| 'initiative'
				| 'assigned_to_user'
				| 'created_by_user'
				| 'epic'
				| 'end_date'
				| 'start_date'
				| 'tags'
				| 'goals'
				| 'key_results'
				| 'score'
				| 'release'
				| 'watchers'
				| 'team'
				| 'iteration'
				| 'record_risk'
				| 'progress'
				| 'initial_estimate'
				| 'detailed_estimate'
				| 'record_links'
				| 'custom_field'
				| 'owner'
				| 'release_date'
				| 'development_started_on'
				| 'external_release_date'
				| 'initiatives'
				| 'roll_up_initiative'
				| 'time_frame'
				| 'rollup_goals'
				| 'target_metric'
				| 'starting_metric'
				| 'current_metric'
				| 'duplicate_idea'
				| 'categories'
				| 'visibility'
				| 'num_endorsements'
				| 'num_organizations'
				| 'submitted_idea_portal'
				| 'parent'
				| 'collections'
				| 'task_status'
				| 'due_date'
				| 'approval_groups'
				| 'assignees';
			/** ID of the custom field definition id associated with the automation if trigger_field is custom_field. */
			custom_field_definition_id?: string;
			/** Values that will be used to compare against the trigger field to determine if the automation should trigger. */
			values?: Array<string>;
			/** The operation to use to determine if the automation should trigger. */
			change_type?:
				| 'specific'
				| 'any'
				| '='
				| 'add'
				| 'remove'
				| '>'
				| '<'
				| 'current'
				| 'present'
				| 'blank'
				| 'present_with_comment'
				| 'parking_lot'
				| 'non_parking_lot';
			/** Additional field information when using the record_links trigger_field. */
			link_filter_type?: 'link_type' | 'linked_record' | 'linked_record_status';
			/** The worksheet row of a worksheet custom field if applicable. */
			field_worksheet_row?: string;
			/** Whether the automation is enabled. */
			enabled?: boolean;
			/** A list of additional conditions that must be met for the automation to trigger. */
			trigger_conditions?: Array<
				string | AhaV3AutomationTriggerConditionConfigInput
			>;
		};
	};
	'bookmarks.customPivots.list': {
		/** ReportId identifier */
		report_id: string;
		page?: string;
		per_page?: string;
		view?: string;
	};
	'businessModelComponents.get': {
		/** ID of the business model component */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'businessModelComponents.list': {
		/** ID or reference number of the business model. Limits the list to business model components in that business model. */
		business_model_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'position';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'position';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			position?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			position?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			position?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			position?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			position?: string;
			description?: string;
			business_model?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			position?: string;
			description?: string;
			business_model?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			position?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			position?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			position?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			position?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			position?: string;
		};
	};
	'capacityInvestments.estimateValues.create': {
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		estimate_value?: {
			total?: number;
		};
	};
	'capacityInvestments.estimateValues.list': {
		/** Id identifier */
		id: string;
		page?: string;
		per_page?: string;
	};
	'capacityInvestments.get': {
		/** Id identifier */
		id: string;
		'{}'?: string;
	};
	'capacityInvestments.updateWithPut': {
		/** Id identifier */
		id: string;
		capacity_investment?: {
			date_source?: string;
			start_date?: string;
			end_date?: string;
		};
	};
	'capacityScenarios.get': {
		/** Id identifier */
		id: string;
		'{}'?: string;
	};
	'capacityScenarios.list': {
		page?: string;
		per_page?: string;
	};
	'comments.attachments.create': {
		/** CommentId identifier */
		comment_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		/** File to upload */
		'attachment[data]'?: FileInput;
	};
	'comments.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** HTML body of the comment. */
			body: string;
			/** ID or reference number of the record. Supply with record_type; set both to null to clear the association. */
			record_id: string | null;
			/** Record type of the record, as returned by record.type. Supply with record_id. */
			record_type:
				| 'annotation'
				| 'business_model'
				| 'competitor'
				| 'creative_brief'
				| 'custom_table_record'
				| 'epic'
				| 'feature'
				| 'feedback_campaign'
				| 'idea'
				| 'idea_category'
				| 'idea_organization'
				| 'empathy_session'
				| 'idea_theme'
				| 'poll'
				| 'initiative'
				| 'iteration'
				| 'document'
				| 'vision_component'
				| 'persona'
				| 'program_increment'
				| 'project'
				| 'vision'
				| 'notebook'
				| 'release'
				| 'release_phase'
				| 'requirement'
				| 'goal'
				| 'goals_chart'
				| 'key_result'
				| 'interview'
				| 'study'
				| 'presentation'
				| 'task'
				| null;
			/** ID of the top-level comment being replied to. */
			parent_id?: string;
		};
	};
	'comments.delete': {
		/** ID of the comment */
		id: string;
	};
	'comments.get': {
		/** ID of the comment */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'comments.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'created_at' | 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'created_at' | 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			body?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			body?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			body?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			body?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			body?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			body?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			body?: string;
			created_at?: string;
			updated_at?: string;
			user?: string;
			record?: string;
			parent?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			body?: string;
			created_at?: string;
			updated_at?: string;
			user?: string;
			record?: string;
			parent?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'comments.update': {
		/** ID of the comment */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** HTML body of the comment. */
			body?: string;
		};
	};
	'comments.updateWithPut': {
		/** ID of the comment */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** HTML body of the comment. */
			body?: string;
		};
	};
	'competitors.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Subtitle of the competitor. */
			subtitle?: string;
			/** Website of the competitor. */
			website?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** ID of the workspace that contains the record. */
			project_id: string;
		};
	};
	'competitors.delete': {
		/** ID or reference number of the competitor */
		id: string;
	};
	'competitors.get': {
		/** ID or reference number of the competitor */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'competitors.list': {
		/** ID or reference prefix of the workspace. Limits the list to competitors in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'color'
			| 'subtitle'
			| 'website';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'color'
			| 'subtitle'
			| 'website';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			subtitle?: string;
			website?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			subtitle?: string;
			website?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
			subtitle?: string;
			website?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
			subtitle?: string;
			website?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			subtitle?: string;
			website?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			subtitle?: string;
			website?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			subtitle?: string;
			website?: string;
			project?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			subtitle?: string;
			website?: string;
			project?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'competitors.update': {
		/** ID or reference number of the competitor */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Subtitle of the competitor. */
			subtitle?: string;
			/** Website of the competitor. */
			website?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'competitors.updateWithPut': {
		/** ID or reference number of the competitor */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Subtitle of the competitor. */
			subtitle?: string;
			/** Website of the competitor. */
			website?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'creativeBriefs.get': {
		/** Id identifier */
		id: string;
	};
	'customFieldDefinitions.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the custom field definition. */
			name: string;
			/** Internal name of the custom field definition, shown only to administrators. */
			internal_name?: string;
			/** Key of the custom field definition. Must be unique per record type and only use lowercase letters, numbers and underscores. */
			key: string;
			/** Position of the field among the fields of its record type or custom table. For custom table fields this is the column order, and the field at position 1 is used as each record's name. Setting it moves the other fields to make room. */
			position?: number;
			/** HTML description of the record. */
			description?: string;
			/** Layouts the custom field definition appears on. Not settable for account-level or custom table fields, which have no layouts to choose. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty… */
			layouts?: Array<AhaV3LayoutItemInputInput>;
			/** Text shown before the value of a number field. Null for other types. */
			prefix?: string;
			/** Text shown after the value of a number field. Null for other types. */
			suffix?: string;
			/** Whether a number field shows thousands separators. Always false for other types. */
			use_delimiters?: boolean;
			/** Label shown next to a checkbox field. Null for other types. */
			label?: string;
			/** How a predefined or editable choice list field shows its value. Null for other types. */
			display?: 'plain_text' | 'colored_labels';
			/** Which records a records field offers as values: all in the account, those in the record's workspace line or workspace, or those related to the record. The scopes available depend on the field type and record type. Null for other types. */
			scope?: 'account' | 'project_line' | 'project' | 'related';
			/** File extensions an attachment field accepts, from: csv, doc, docx, eml, gif, jpeg, mov, mp4, msg, pdf, png, ppt, pptx, tiff, txt, xls, xlsx. Null or empty allows every file type. Null for other types. */
			supported_file_types?: Array<string>;
			/** ID of the custom table a relationship field links to; set on create only and null for other types. */
			linked_custom_table_id?: string;
			/** Which custom table records a many to many or many to one relationship field offers: all in the account, or those in the record's workspace and its parent lines. Idea organization fields only support account. Null for other types. */
			project_scope?: 'account' | 'project';
			/** ID of the account scorecard a scorecard field uses; required for scorecard fields and null for other types. */
			scoring_system_id?: string;
			/** Rows of a worksheet field. Send a row's id to update the fields you provide, omit the id to add a row at the end, or set _destroy to true to remove a row. Rows you don't send remain unchanged. */
			worksheet_rows?: Array<AhaV3WorksheetRowItemInputInput>;
			/** Type of the custom field definition. */
			type:
				| 'text'
				| 'note'
				| 'number'
				| 'date'
				| 'url'
				| 'checkbox'
				| 'attachment'
				| 'predefined_choice_list'
				| 'editable_choice_list'
				| 'predefined_tags'
				| 'tags'
				| 'conditional_choice'
				| 'scorecard'
				| 'worksheet'
				| 'many_to_many_relationship'
				| 'many_to_one_relationship'
				| 'one_to_many_relationship'
				| 'users'
				| 'workspaces'
				| 'goals'
				| 'initiatives'
				| 'key_results'
				| 'releases'
				| 'epics'
				| 'features'
				| 'ideas'
				| 'idea_categories'
				| 'organizations'
				| 'idea_created_by'
				| 'competitors'
				| 'personas'
				| 'creative_briefs';
			/** Record type the custom field definition belongs to. Custom table fields use custom_table. */
			record_type:
				| 'project'
				| 'feature'
				| 'epic'
				| 'requirement'
				| 'release'
				| 'release_phase'
				| 'initiative'
				| 'goal'
				| 'key_result'
				| 'idea'
				| 'idea_endorsement'
				| 'idea_organization'
				| 'idea_user'
				| 'creative_brief'
				| 'persona'
				| 'competitor'
				| 'capacity_investment'
				| 'team'
				| 'program_increment'
				| 'task'
				| 'document'
				| 'study'
				| 'interview'
				| 'custom_table';
			/** ID of the custom table the custom field definition belongs to if record_type is custom_table. */
			custom_table_id?: string;
		};
	};
	'customFieldDefinitions.customFieldOptions.create': {
		/** CustomFieldDefinitionId identifier */
		custom_field_definition_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		custom_field_option?: {
			value?: string;
		};
	};
	'customFieldDefinitions.customFieldOptions.delete': {
		/** CustomFieldDefinitionId identifier */
		custom_field_definition_id: string;
		/** Id identifier */
		id: string;
		custom_field_option?: {
			value?: string;
		};
	};
	'customFieldDefinitions.customFieldOptions.list': {
		/** CustomFieldDefinitionId identifier */
		custom_field_definition_id: string;
	};
	'customFieldDefinitions.customFieldOptions.updateWithPut': {
		/** CustomFieldDefinitionId identifier */
		custom_field_definition_id: string;
		/** Id identifier */
		id: string;
		custom_field_option?: {
			value?: string;
		};
	};
	'customFieldDefinitions.delete': {
		/** ID of the custom field definition */
		id: string;
	};
	'customFieldDefinitions.get': {
		/** ID of the custom field definition */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'customFieldDefinitions.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'internal_name'
			| 'key'
			| 'position'
			| 'type'
			| 'record_type'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'internal_name'
			| 'key'
			| 'position'
			| 'type'
			| 'record_type'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			internal_name?: string;
			key?: string;
			position?: string;
			type?: string;
			record_type?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			internal_name?: string;
			key?: string;
			position?: string;
			type?: string;
			record_type?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			internal_name?: string;
			key?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			internal_name?: string;
			key?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			internal_name?: string;
			key?: string;
			position?: string;
			type?: string;
			record_type?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			internal_name?: string;
			key?: string;
			position?: string;
			type?: string;
			record_type?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			internal_name?: string;
			key?: string;
			position?: string;
			type?: string;
			record_type?: string;
			custom_table?: string;
			description?: string;
			layouts?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			internal_name?: string;
			key?: string;
			position?: string;
			type?: string;
			record_type?: string;
			custom_table?: string;
			description?: string;
			layouts?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'customFieldDefinitions.options.list': {
		/** CustomFieldDefinitionId identifier */
		custom_field_definition_id: string;
	};
	'customFieldDefinitions.update': {
		/** ID of the custom field definition */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the custom field definition. */
			name?: string;
			/** Internal name of the custom field definition, shown only to administrators. */
			internal_name?: string;
			/** Key of the custom field definition. Must be unique per record type and only use lowercase letters, numbers and underscores. */
			key?: string;
			/** Position of the field among the fields of its record type or custom table. For custom table fields this is the column order, and the field at position 1 is used as each record's name. Setting it moves the other fields to make room. */
			position?: number;
			/** HTML description of the record. */
			description?: string;
			/** Layouts the custom field definition appears on. Not settable for account-level or custom table fields, which have no layouts to choose. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty… */
			layouts?: Array<AhaV3LayoutItemInputInput>;
			/** Text shown before the value of a number field. Null for other types. */
			prefix?: string;
			/** Text shown after the value of a number field. Null for other types. */
			suffix?: string;
			/** Whether a number field shows thousands separators. Always false for other types. */
			use_delimiters?: boolean;
			/** Label shown next to a checkbox field. Null for other types. */
			label?: string;
			/** How a predefined or editable choice list field shows its value. Null for other types. */
			display?: 'plain_text' | 'colored_labels';
			/** Which records a records field offers as values: all in the account, those in the record's workspace line or workspace, or those related to the record. The scopes available depend on the field type and record type. Null for other types. */
			scope?: 'account' | 'project_line' | 'project' | 'related';
			/** File extensions an attachment field accepts, from: csv, doc, docx, eml, gif, jpeg, mov, mp4, msg, pdf, png, ppt, pptx, tiff, txt, xls, xlsx. Null or empty allows every file type. Null for other types. */
			supported_file_types?: Array<string>;
			/** ID of the custom table a relationship field links to; set on create only and null for other types. */
			linked_custom_table_id?: string;
			/** Which custom table records a many to many or many to one relationship field offers: all in the account, or those in the record's workspace and its parent lines. Idea organization fields only support account. Null for other types. */
			project_scope?: 'account' | 'project';
			/** ID of the account scorecard a scorecard field uses; required for scorecard fields and null for other types. */
			scoring_system_id?: string;
			/** Rows of a worksheet field. Send a row's id to update the fields you provide, omit the id to add a row at the end, or set _destroy to true to remove a row. Rows you don't send remain unchanged. */
			worksheet_rows?: Array<AhaV3WorksheetRowItemInputInput>;
		};
	};
	'customFieldDefinitions.updateWithPut': {
		/** ID of the custom field definition */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the custom field definition. */
			name?: string;
			/** Internal name of the custom field definition, shown only to administrators. */
			internal_name?: string;
			/** Key of the custom field definition. Must be unique per record type and only use lowercase letters, numbers and underscores. */
			key?: string;
			/** Position of the field among the fields of its record type or custom table. For custom table fields this is the column order, and the field at position 1 is used as each record's name. Setting it moves the other fields to make room. */
			position?: number;
			/** HTML description of the record. */
			description?: string;
			/** Layouts the custom field definition appears on. Not settable for account-level or custom table fields, which have no layouts to choose. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty… */
			layouts?: Array<AhaV3LayoutItemInputInput>;
			/** Text shown before the value of a number field. Null for other types. */
			prefix?: string;
			/** Text shown after the value of a number field. Null for other types. */
			suffix?: string;
			/** Whether a number field shows thousands separators. Always false for other types. */
			use_delimiters?: boolean;
			/** Label shown next to a checkbox field. Null for other types. */
			label?: string;
			/** How a predefined or editable choice list field shows its value. Null for other types. */
			display?: 'plain_text' | 'colored_labels';
			/** Which records a records field offers as values: all in the account, those in the record's workspace line or workspace, or those related to the record. The scopes available depend on the field type and record type. Null for other types. */
			scope?: 'account' | 'project_line' | 'project' | 'related';
			/** File extensions an attachment field accepts, from: csv, doc, docx, eml, gif, jpeg, mov, mp4, msg, pdf, png, ppt, pptx, tiff, txt, xls, xlsx. Null or empty allows every file type. Null for other types. */
			supported_file_types?: Array<string>;
			/** ID of the custom table a relationship field links to; set on create only and null for other types. */
			linked_custom_table_id?: string;
			/** Which custom table records a many to many or many to one relationship field offers: all in the account, or those in the record's workspace and its parent lines. Idea organization fields only support account. Null for other types. */
			project_scope?: 'account' | 'project';
			/** ID of the account scorecard a scorecard field uses; required for scorecard fields and null for other types. */
			scoring_system_id?: string;
			/** Rows of a worksheet field. Send a row's id to update the fields you provide, omit the id to add a row at the end, or set _destroy to true to remove a row. Rows you don't send remain unchanged. */
			worksheet_rows?: Array<AhaV3WorksheetRowItemInputInput>;
		};
	};
	'customFieldOptions.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the option. */
			name: string;
			/** Color of the option as a hex value. */
			color?: string;
			/** Whether the option is hidden from selection. Hidden options remain on records that already use them. */
			hidden?: boolean;
			/** Position of the option among its siblings. Options of conditional choice fields are ordered under their parent. */
			position?: number;
			/** ID of the parent option of a conditional choice field option; set on create only and null for other options. */
			parent_id?: string;
			/** ID of the choice custom field definition that owns the option. */
			custom_field_definition_id: string;
		};
	};
	'customFieldOptions.delete': {
		/** ID of the custom field option */
		id: string;
	};
	'customFieldOptions.get': {
		/** ID of the custom field option */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'customFieldOptions.list': {
		/** ID of the custom field definition whose custom field options to list. */
		custom_field_definition_id: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'name'
			| 'color'
			| 'position'
			| 'parent_id'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'name'
			| 'color'
			| 'position'
			| 'parent_id'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			name?: string;
			position?: string;
			parent_id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			name?: string;
			position?: string;
			parent_id?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			parent_id?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			parent_id?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			name?: string;
			position?: string;
			parent_id?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			name?: string;
			position?: string;
			parent_id?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			custom_field_definition?: string;
			name?: string;
			position?: string;
			parent_id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			custom_field_definition?: string;
			name?: string;
			position?: string;
			parent_id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'customFieldOptions.update': {
		/** ID of the custom field option */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the option. */
			name?: string;
			/** Color of the option as a hex value. */
			color?: string;
			/** Whether the option is hidden from selection. Hidden options remain on records that already use them. */
			hidden?: boolean;
			/** Position of the option among its siblings. Options of conditional choice fields are ordered under their parent. */
			position?: number;
			/** ID of the parent option of a conditional choice field option; set on create only and null for other options. */
			parent_id?: string;
		};
	};
	'customFieldOptions.updateWithPut': {
		/** ID of the custom field option */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the option. */
			name?: string;
			/** Color of the option as a hex value. */
			color?: string;
			/** Whether the option is hidden from selection. Hidden options remain on records that already use them. */
			hidden?: boolean;
			/** Position of the option among its siblings. Options of conditional choice fields are ordered under their parent. */
			position?: number;
			/** ID of the parent option of a conditional choice field option; set on create only and null for other options. */
			parent_id?: string;
		};
	};
	'customFieldValues.attachments.create': {
		/** CustomFieldValueId identifier */
		custom_field_value_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		/** File to upload */
		'attachment[data]'?: FileInput;
	};
	'customFields.attachments.create': {
		/** CustomFieldId identifier */
		custom_field_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		/** File to upload */
		'attachment[data]'?: FileInput;
	};
	'customObjectRecords.delete': {
		/** Id identifier */
		id: string;
	};
	'customObjectRecords.get': {
		/** Id identifier */
		id: string;
	};
	'customObjectRecords.updateWithPut': {
		/** Id identifier */
		id: string;
		requirement?: {
			custom_object_links?: {
				customers?: Array<string>;
			};
		};
	};
	'customTables.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name: string;
			/** Key of the custom table. Must be unique in the account and only use letters, numbers and underscores. */
			key: string;
			/** HTML description of the record. */
			description?: string;
		};
	};
	'customTables.delete': {
		/** ID of the custom table */
		id: string;
	};
	'customTables.get': {
		/** ID of the custom table */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'customTables.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'name' | 'key' | 'created_at' | 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'name' | 'key' | 'created_at' | 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			key?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			key?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			key?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			key?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			key?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			key?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			key?: string;
			description?: string;
			custom_field_definitions?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			key?: string;
			description?: string;
			custom_field_definitions?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'customTables.records.create': {
		/** ID of the custom table */
		custom_table_id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** ID of the workspace that contains the record. */
			project_id: string;
		};
	};
	'customTables.records.delete': {
		/** ID of the custom table */
		custom_table_id: string;
		/** ID of the custom table record */
		id: string;
	};
	'customTables.records.get': {
		/** ID of the custom table */
		custom_table_id: string;
		/** ID of the custom table record */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'customTables.records.list': {
		/** ID of the custom table */
		custom_table_id: string;
		/** ID or reference prefix of the workspace. Limits the list to custom table records in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'created_at' | 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'created_at' | 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			custom_table?: string;
			project?: string;
			created_by_user?: string;
			created_at?: string;
			updated_at?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			custom_table?: string;
			project?: string;
			created_by_user?: string;
			created_at?: string;
			updated_at?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'customTables.records.update': {
		/** ID of the custom table */
		custom_table_id: string;
		/** ID of the custom table record */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'customTables.records.updateWithPut': {
		/** ID of the custom table */
		custom_table_id: string;
		/** ID of the custom table record */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'customTables.update': {
		/** ID of the custom table */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Key of the custom table. Must be unique in the account and only use letters, numbers and underscores. */
			key?: string;
			/** HTML description of the record. */
			description?: string;
		};
	};
	'customTables.updateWithPut': {
		/** ID of the custom table */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Key of the custom table. Must be unique in the account and only use letters, numbers and underscores. */
			key?: string;
			/** HTML description of the record. */
			description?: string;
		};
	};
	'deletions.list': {
		page?: string;
		per_page?: string;
	};
	'deletions.restore': {
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
	};
	'discoveryGroups.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		discovery_group?: {
			name?: string;
		};
	};
	'discoveryGroups.delete': {
		/** Id identifier */
		id: string;
	};
	'discoveryGroups.get': {
		/** Id identifier */
		id: string;
	};
	'discoveryGroups.list': {
		page?: string;
		per_page?: string;
	};
	'discoveryGroups.updateWithPut': {
		/** Id identifier */
		id: string;
		discovery_group?: {
			name?: string;
		};
	};
	'discoveryInterviews.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name: string;
			/** Date and time when the interview starts. */
			start_time?: string;
			/** Date and time when the interview ends. */
			end_time?: string;
			/** Status of the interview. */
			status?:
				| 'scheduling'
				| 'scheduled'
				| 'processing'
				| 'analyzing'
				| 'completed'
				| 'canceled'
				| 'no_show';
			/** Mode of the interview. */
			mode?:
				| 'in_person'
				| 'phone'
				| 'video'
				| 'focus_group'
				| 'observation'
				| 'document_analysis';
			/** ID of the study containing the interview. */
			study_id?: string;
			/** ID of the type of interview. */
			interview_type_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** ID of the workspace that contains the record. */
			project_id?: string;
		};
	};
	'discoveryInterviews.delete': {
		/** ID or reference number of the discovery interview */
		id: string;
	};
	'discoveryInterviews.get': {
		/** ID or reference number of the discovery interview */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'discoveryInterviews.list': {
		/** ID or reference prefix of the workspace. Limits the list to discovery interviews in that workspace. */
		project_id?: string;
		/** ID or reference number of the study. Limits the list to discovery interviews in that study. */
		study_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_time'
			| 'end_time'
			| 'status'
			| 'mode';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_time'
			| 'end_time'
			| 'status'
			| 'mode';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_time?: string;
			end_time?: string;
			status?: string;
			mode?: string;
			summary?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			status?: string;
			mode?: string;
			summary?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
			summary?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
			summary?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			status?: string;
			mode?: string;
			summary?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			status?: string;
			mode?: string;
			summary?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_time?: string;
			end_time?: string;
			status?: string;
			mode?: string;
			summary?: string;
			project?: string;
			study?: string;
			interview_type?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_time?: string;
			end_time?: string;
			status?: string;
			mode?: string;
			summary?: string;
			project?: string;
			study?: string;
			interview_type?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_time?: string;
			end_time?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_time?: string;
			end_time?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_time?: string;
			end_time?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_time?: string;
			end_time?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_time?: string;
			end_time?: string;
		};
	};
	'discoveryInterviews.update': {
		/** ID or reference number of the discovery interview */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Date and time when the interview starts. */
			start_time?: string;
			/** Date and time when the interview ends. */
			end_time?: string;
			/** Status of the interview. */
			status?:
				| 'scheduling'
				| 'scheduled'
				| 'processing'
				| 'analyzing'
				| 'completed'
				| 'canceled'
				| 'no_show';
			/** Mode of the interview. */
			mode?:
				| 'in_person'
				| 'phone'
				| 'video'
				| 'focus_group'
				| 'observation'
				| 'document_analysis';
			/** ID of the study containing the interview. */
			study_id?: string;
			/** ID of the type of interview. */
			interview_type_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'discoveryInterviews.updateWithPut': {
		/** ID or reference number of the discovery interview */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Date and time when the interview starts. */
			start_time?: string;
			/** Date and time when the interview ends. */
			end_time?: string;
			/** Status of the interview. */
			status?:
				| 'scheduling'
				| 'scheduled'
				| 'processing'
				| 'analyzing'
				| 'completed'
				| 'canceled'
				| 'no_show';
			/** Mode of the interview. */
			mode?:
				| 'in_person'
				| 'phone'
				| 'video'
				| 'focus_group'
				| 'observation'
				| 'document_analysis';
			/** ID of the study containing the interview. */
			study_id?: string;
			/** ID of the type of interview. */
			interview_type_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'discoveryStudies.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Status of the study. */
			status?:
				| 'planned'
				| 'in_progress'
				| 'postponed'
				| 'completed'
				| 'canceled';
			/** ID of the type associated with the study. */
			study_type_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the workspace that contains the record. */
			project_id: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'discoveryStudies.delete': {
		/** ID or reference number of the discovery study */
		id: string;
	};
	'discoveryStudies.get': {
		/** ID or reference number of the discovery study */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'discoveryStudies.list': {
		/** ID or reference prefix of the workspace. Limits the list to discovery studies in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'status';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'status';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			status?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			status?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			status?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			status?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			status?: string;
			researchers?: string;
			study_type?: string;
			description?: string;
			project?: string;
			interviews?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			status?: string;
			researchers?: string;
			study_type?: string;
			description?: string;
			project?: string;
			interviews?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
		};
	};
	'discoveryStudies.update': {
		/** ID or reference number of the discovery study */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Status of the study. */
			status?:
				| 'planned'
				| 'in_progress'
				| 'postponed'
				| 'completed'
				| 'canceled';
			/** ID of the type associated with the study. */
			study_type_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the workspace that contains the record. */
			project_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'discoveryStudies.updateWithPut': {
		/** ID or reference number of the discovery study */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Status of the study. */
			status?:
				| 'planned'
				| 'in_progress'
				| 'postponed'
				| 'completed'
				| 'canceled';
			/** ID of the type associated with the study. */
			study_type_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the workspace that contains the record. */
			project_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'documents.get': {
		/** ID or reference number of the document */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'documents.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'type'
			| 'document_date'
			| 'position'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'type'
			| 'document_date'
			| 'position'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			document_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			position?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			position?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			position?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			document_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
			status?: string;
			project?: string;
			created_by_user?: string;
			parent?: string;
			description?: string;
			attendees?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			document_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
			status?: string;
			project?: string;
			created_by_user?: string;
			parent?: string;
			description?: string;
			attendees?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			document_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			document_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			document_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			document_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			document_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'epics.capacityInvestments.create': {
		/** EpicId identifier */
		epic_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		capacity_investment?: {
			date_source?: string;
			start_date?: string;
			end_date?: string;
		};
	};
	'epics.capacityInvestments.list': {
		/** EpicId identifier */
		epic_id: string;
		page?: string;
		per_page?: string;
	};
	'epics.comments.create': {
		/** EpicId identifier */
		epic_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		comment?: {
			body?: string;
		};
	};
	'epics.comments.list': {
		/** EpicId identifier */
		epic_id: string;
		page?: string;
		per_page?: string;
	};
	'epics.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Progress completed for the record. */
			progress?: number;
			/** Score assigned to the record. */
			score?: number;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the record. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_remaining_estimate'
				| 'from_remaining_estimate_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents';
			/** How start and end dates are calculated for the record. */
			duration_source?: 'manual' | 'from_features' | 'from_releases';
			/** Whether estimates are entered on the record or calculated from its features. */
			estimate_source?: 'manual' | 'from_features';
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** ID of the user who created the record. */
			created_by_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the release associated with the record. */
			release_id?: string;
			/** ID of the release phase associated with the record. */
			release_phase_id?: string;
			/** ID of the iteration associated with the record. */
			iteration_id?: string;
			/** ID of the initiative associated with the record. */
			initiative_id?: string;
			/** ID of the team assigned to the record. */
			team_id?: string;
			/** ID of the team status assigned to the record. */
			team_status_id?: string;
			/** ID of the program increment associated with the record. */
			program_increment_id?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Tags associated with the epic. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			tags?: Array<AhaV3TagItemInputInput>;
			/** Goals associated with the epic. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			goals?: Array<AhaV3GoalItemInputInput>;
			/** Key results associated with the epic. Only available when key results are enabled for the account. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			key_results?: Array<AhaV3KeyResultItemInputInput>;
			/** Individual metric values for the epic's scorecards. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			score_facts?: Array<AhaV3ScoreFactItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			/** ID of the workspace that contains the record. */
			project_id?: string;
		};
	};
	'epics.delete': {
		/** ID or reference number of the epic */
		id: string;
	};
	'epics.features.list': {
		/** EpicId identifier */
		epic_id: string;
		page?: string;
		per_page?: string;
	};
	'epics.fieldsValue.list': {
		/** FieldName identifier */
		field_name: string;
		/** FieldValue identifier */
		field_value: string;
		page?: string;
		per_page?: string;
	};
	'epics.get': {
		/** ID or reference number of the epic */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'epics.integrationsFields.create': {
		/** EpicId identifier */
		epic_id: string;
		/** IntegrationId identifier */
		integration_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		integration_field?: {
			name?: string;
			value?: string;
		};
	};
	'epics.list': {
		/** ID or reference prefix of the workspace. Limits the list to epics in that workspace. */
		project_id?: string;
		/** ID or reference number of the release. Limits the list to epics in that release. */
		release_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'progress'
			| 'score'
			| 'initial_estimate'
			| 'detailed_estimate'
			| 'remaining_estimate'
			| 'work_done'
			| 'position'
			| 'estimate_source';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'progress'
			| 'score'
			| 'initial_estimate'
			| 'detailed_estimate'
			| 'remaining_estimate'
			| 'work_done'
			| 'position'
			| 'estimate_source';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
			status?: string;
			assigned_to_user?: string;
			created_by_user?: string;
			description?: string;
			project?: string;
			release?: string;
			release_phase?: string;
			iteration?: string;
			initiative?: string;
			team?: string;
			team_status?: string;
			program_increment?: string;
			time_code?: string;
			tags?: string;
			features?: string;
			goals?: string;
			key_results?: string;
			score_facts?: string;
			comments?: string;
			watchers?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
			status?: string;
			assigned_to_user?: string;
			created_by_user?: string;
			description?: string;
			project?: string;
			release?: string;
			release_phase?: string;
			iteration?: string;
			initiative?: string;
			team?: string;
			team_status?: string;
			program_increment?: string;
			time_code?: string;
			tags?: string;
			features?: string;
			goals?: string;
			key_results?: string;
			score_facts?: string;
			comments?: string;
			watchers?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
		};
	};
	'epics.tasks.list': {
		/** EpicId identifier */
		epic_id: string;
		page?: string;
		per_page?: string;
	};
	'epics.update': {
		/** ID or reference number of the epic */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Progress completed for the record. */
			progress?: number;
			/** Score assigned to the record. */
			score?: number;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the record. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_remaining_estimate'
				| 'from_remaining_estimate_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents';
			/** How start and end dates are calculated for the record. */
			duration_source?: 'manual' | 'from_features' | 'from_releases';
			/** Whether estimates are entered on the record or calculated from its features. */
			estimate_source?: 'manual' | 'from_features';
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** ID of the user who created the record. */
			created_by_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the release associated with the record. */
			release_id?: string;
			/** ID of the release phase associated with the record. */
			release_phase_id?: string;
			/** ID of the iteration associated with the record. */
			iteration_id?: string;
			/** ID of the initiative associated with the record. */
			initiative_id?: string;
			/** ID of the team assigned to the record. */
			team_id?: string;
			/** ID of the team status assigned to the record. */
			team_status_id?: string;
			/** ID of the program increment associated with the record. */
			program_increment_id?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Tags associated with the epic. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			tags?: Array<AhaV3TagItemInputInput>;
			/** Goals associated with the epic. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			goals?: Array<AhaV3GoalItemInputInput>;
			/** Key results associated with the epic. Only available when key results are enabled for the account. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			key_results?: Array<AhaV3KeyResultItemInputInput>;
			/** Individual metric values for the epic's scorecards. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			score_facts?: Array<AhaV3ScoreFactItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
		};
	};
	'epics.updateWithPut': {
		/** ID or reference number of the epic */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Progress completed for the record. */
			progress?: number;
			/** Score assigned to the record. */
			score?: number;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the record. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_remaining_estimate'
				| 'from_remaining_estimate_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents';
			/** How start and end dates are calculated for the record. */
			duration_source?: 'manual' | 'from_features' | 'from_releases';
			/** Whether estimates are entered on the record or calculated from its features. */
			estimate_source?: 'manual' | 'from_features';
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** ID of the user who created the record. */
			created_by_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the release associated with the record. */
			release_id?: string;
			/** ID of the release phase associated with the record. */
			release_phase_id?: string;
			/** ID of the iteration associated with the record. */
			iteration_id?: string;
			/** ID of the initiative associated with the record. */
			initiative_id?: string;
			/** ID of the team assigned to the record. */
			team_id?: string;
			/** ID of the team status assigned to the record. */
			team_status_id?: string;
			/** ID of the program increment associated with the record. */
			program_increment_id?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Tags associated with the epic. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			tags?: Array<AhaV3TagItemInputInput>;
			/** Goals associated with the epic. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			goals?: Array<AhaV3GoalItemInputInput>;
			/** Key results associated with the epic. Only available when key results are enabled for the account. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			key_results?: Array<AhaV3KeyResultItemInputInput>;
			/** Individual metric values for the epic's scorecards. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			score_facts?: Array<AhaV3ScoreFactItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
		};
	};
	'epics.workflowStatusTimes.create': {
		/** EpicId identifier */
		epic_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		workflow_status_time?: {
			started_at?: string;
			ended_at?: string;
		};
	};
	'epics.workflowStatusTimes.list': {
		/** EpicId identifier */
		epic_id: string;
		page?: string;
		per_page?: string;
	};
	'estimateValues.delete': {
		/** Id identifier */
		id: string;
		estimate_value?: {
			total?: number;
		};
	};
	'estimateValues.updateWithPut': {
		/** Id identifier */
		id: string;
		estimate_value?: {
			total?: number;
		};
	};
	'features.capacityInvestments.create': {
		/** FeatureId identifier */
		feature_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		capacity_investment?: {
			date_source?: string;
			start_date?: string;
			end_date?: string;
		};
	};
	'features.capacityInvestments.list': {
		/** FeatureId identifier */
		feature_id: string;
		page?: string;
		per_page?: string;
	};
	'features.comments.create': {
		/** FeatureId identifier */
		feature_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		comment?: {
			body?: string;
		};
	};
	'features.comments.list': {
		/** FeatureId identifier */
		feature_id: string;
		page?: string;
		per_page?: string;
	};
	'features.convertToEpic': {
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
	};
	'features.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Progress completed for the record. */
			progress?: number;
			/** Score assigned to the record. */
			score?: number;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the record. */
			progress_source?:
				| 'manual'
				| 'from_requirements'
				| 'from_requirements_with_dependents'
				| 'from_remaining_estimate'
				| 'from_remaining_estimate_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents';
			/** How start and end dates are calculated for the record. */
			duration_source?:
				| 'manual'
				| 'from_iterations'
				| 'from_releases'
				| 'from_requirements';
			/** Whether estimates are entered on the record or calculated from its requirements. */
			estimate_source?: 'manual' | 'from_requirements';
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the epic associated with the feature. */
			epic_id?: string;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the type assigned to the record. */
			type_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** ID of the user who created the record. */
			created_by_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the release associated with the record. */
			release_id?: string;
			/** ID of the release phase associated with the record. */
			release_phase_id?: string;
			/** ID of the iteration associated with the record. */
			iteration_id?: string;
			/** ID of the initiative associated with the record. */
			initiative_id?: string;
			/** ID of the team assigned to the record. */
			team_id?: string;
			/** ID of the team status assigned to the record. */
			team_status_id?: string;
			/** ID of the program increment associated with the record. */
			program_increment_id?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Tags associated with the feature. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			tags?: Array<AhaV3TagItemInputInput>;
			/** Goals associated with the feature. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			goals?: Array<AhaV3GoalItemInputInput>;
			/** Key results associated with the feature. Only available when key results are enabled for the account. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			key_results?: Array<AhaV3KeyResultItemInputInput>;
			/** Individual metric values for the feature's scorecards. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			score_facts?: Array<AhaV3ScoreFactItemInputInput>;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** ID of the workspace that contains the record. */
			project_id?: string;
		};
	};
	'features.delete': {
		/** ID or reference number of the feature */
		id: string;
	};
	'features.fieldsValue.list': {
		/** FieldName identifier */
		field_name: string;
		/** FieldValue identifier */
		field_value: string;
		page?: string;
		per_page?: string;
	};
	'features.get': {
		/** ID or reference number of the feature */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'features.integrationsFields.create': {
		/** FeatureId identifier */
		feature_id: string;
		/** IntegrationId identifier */
		integration_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		integration_field?: {
			name?: string;
			value?: string;
		};
	};
	'features.integrationsFields.get': {
		/** FeatureId identifier */
		feature_id: string;
		/** IntegrationId identifier */
		integration_id: string;
		/** FieldName identifier */
		field_name: string;
	};
	'features.list': {
		/** ID or reference prefix of the workspace. Limits the list to features in that workspace. */
		project_id?: string;
		/** ID or reference number of the release. Limits the list to features in that release. */
		release_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'progress'
			| 'score'
			| 'initial_estimate'
			| 'detailed_estimate'
			| 'remaining_estimate'
			| 'work_done'
			| 'position'
			| 'estimate_source';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'progress'
			| 'score'
			| 'initial_estimate'
			| 'detailed_estimate'
			| 'remaining_estimate'
			| 'work_done'
			| 'position'
			| 'estimate_source';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
			epic?: string;
			status?: string;
			type?: string;
			assigned_to_user?: string;
			created_by_user?: string;
			description?: string;
			project?: string;
			release?: string;
			release_phase?: string;
			iteration?: string;
			initiative?: string;
			team?: string;
			team_status?: string;
			program_increment?: string;
			time_code?: string;
			tags?: string;
			requirements?: string;
			goals?: string;
			key_results?: string;
			score_facts?: string;
			watchers?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
			progress_source?: string;
			estimate_source?: string;
			epic?: string;
			status?: string;
			type?: string;
			assigned_to_user?: string;
			created_by_user?: string;
			description?: string;
			project?: string;
			release?: string;
			release_phase?: string;
			iteration?: string;
			initiative?: string;
			team?: string;
			team_status?: string;
			program_increment?: string;
			time_code?: string;
			tags?: string;
			requirements?: string;
			goals?: string;
			key_results?: string;
			score_facts?: string;
			watchers?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			position?: string;
		};
	};
	'features.recordLinks.list': {
		/** Id identifier */
		id: string;
		parent_and_child_links?: string;
	};
	'features.requirements.create': {
		/** FeatureId identifier */
		feature_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		requirement?: {
			name?: string;
			start_date?: string;
			end_date?: string;
			workflow_status?: {
				name?: string;
			};
			description?: string;
			assigned_to_user?: {
				email?: string;
			};
		};
	};
	'features.requirements.get': {
		/** FeatureId identifier */
		feature_id: string;
		page?: string;
		per_page?: string;
		updated_since?: string;
	};
	'features.tasks.list': {
		/** FeatureId identifier */
		feature_id: string;
		page?: string;
		per_page?: string;
	};
	'features.timeTrackingEvents.create': {
		/** FeatureId identifier */
		feature_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		time_tracking_event?: {
			user_id?: number;
			work_done_text?: string;
		};
	};
	'features.update': {
		/** ID or reference number of the feature */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Progress completed for the record. */
			progress?: number;
			/** Score assigned to the record. */
			score?: number;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the record. */
			progress_source?:
				| 'manual'
				| 'from_requirements'
				| 'from_requirements_with_dependents'
				| 'from_remaining_estimate'
				| 'from_remaining_estimate_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents';
			/** How start and end dates are calculated for the record. */
			duration_source?:
				| 'manual'
				| 'from_iterations'
				| 'from_releases'
				| 'from_requirements';
			/** Whether estimates are entered on the record or calculated from its requirements. */
			estimate_source?: 'manual' | 'from_requirements';
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the epic associated with the feature. */
			epic_id?: string;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the type assigned to the record. */
			type_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** ID of the user who created the record. */
			created_by_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the release associated with the record. */
			release_id?: string;
			/** ID of the release phase associated with the record. */
			release_phase_id?: string;
			/** ID of the iteration associated with the record. */
			iteration_id?: string;
			/** ID of the initiative associated with the record. */
			initiative_id?: string;
			/** ID of the team assigned to the record. */
			team_id?: string;
			/** ID of the team status assigned to the record. */
			team_status_id?: string;
			/** ID of the program increment associated with the record. */
			program_increment_id?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Tags associated with the feature. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			tags?: Array<AhaV3TagItemInputInput>;
			/** Goals associated with the feature. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			goals?: Array<AhaV3GoalItemInputInput>;
			/** Key results associated with the feature. Only available when key results are enabled for the account. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			key_results?: Array<AhaV3KeyResultItemInputInput>;
			/** Individual metric values for the feature's scorecards. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			score_facts?: Array<AhaV3ScoreFactItemInputInput>;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'features.updateWithPut': {
		/** ID or reference number of the feature */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Progress completed for the record. */
			progress?: number;
			/** Score assigned to the record. */
			score?: number;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the record. */
			progress_source?:
				| 'manual'
				| 'from_requirements'
				| 'from_requirements_with_dependents'
				| 'from_remaining_estimate'
				| 'from_remaining_estimate_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents';
			/** How start and end dates are calculated for the record. */
			duration_source?:
				| 'manual'
				| 'from_iterations'
				| 'from_releases'
				| 'from_requirements';
			/** Whether estimates are entered on the record or calculated from its requirements. */
			estimate_source?: 'manual' | 'from_requirements';
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the epic associated with the feature. */
			epic_id?: string;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the type assigned to the record. */
			type_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** ID of the user who created the record. */
			created_by_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the release associated with the record. */
			release_id?: string;
			/** ID of the release phase associated with the record. */
			release_phase_id?: string;
			/** ID of the iteration associated with the record. */
			iteration_id?: string;
			/** ID of the initiative associated with the record. */
			initiative_id?: string;
			/** ID of the team assigned to the record. */
			team_id?: string;
			/** ID of the team status assigned to the record. */
			team_status_id?: string;
			/** ID of the program increment associated with the record. */
			program_increment_id?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Tags associated with the feature. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			tags?: Array<AhaV3TagItemInputInput>;
			/** Goals associated with the feature. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			goals?: Array<AhaV3GoalItemInputInput>;
			/** Key results associated with the feature. Only available when key results are enabled for the account. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			key_results?: Array<AhaV3KeyResultItemInputInput>;
			/** Individual metric values for the feature's scorecards. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			score_facts?: Array<AhaV3ScoreFactItemInputInput>;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'features.workflowStatusTimes.create': {
		/** FeatureId identifier */
		feature_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		workflow_status_time?: {
			started_at?: string;
			ended_at?: string;
		};
	};
	'features.workflowStatusTimes.list': {
		/** FeatureId identifier */
		feature_id: string;
		page?: string;
		per_page?: string;
	};
	'goals.comments.create': {
		/** GoalId identifier */
		goal_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		comment?: {
			body?: string;
		};
	};
	'goals.comments.list': {
		/** GoalId identifier */
		goal_id: string;
		page?: string;
		per_page?: string;
	};
	'goals.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Estimated effort, from 0 to 100. */
			effort?: number;
			/** Estimated value, from 0 to 100. */
			value?: number;
			/** Progress completed for the record. */
			progress?: number;
			/** Method used to calculate goal progress. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_releases'
				| 'from_releases_with_dependents'
				| 'from_initiatives'
				| 'from_initiatives_with_dependents'
				| 'from_descendants'
				| 'from_descendants_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents'
				| 'from_epics'
				| 'from_epics_with_dependents'
				| 'from_key_results'
				| 'from_key_results_with_dependents';
			/** Name of the goal's success metric. */
			success_metric_name?: string;
			/** HTML description of the goal's success metric. */
			success_metric_description?: string;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the time frame assigned to the record. */
			time_frame_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** ID of the workspace that contains the record. */
			project_id: string;
		};
	};
	'goals.delete': {
		/** ID or reference number of the goal */
		id: string;
	};
	'goals.epics.list': {
		/** GoalId identifier */
		goal_id: string;
		page?: string;
		per_page?: string;
	};
	'goals.features.list': {
		/** GoalId identifier */
		goal_id: string;
		page?: string;
		per_page?: string;
	};
	'goals.get': {
		/** ID or reference number of the goal */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'goals.initiatives.list': {
		/** GoalId identifier */
		goal_id: string;
		page?: string;
		per_page?: string;
	};
	'goals.keyResults.create': {
		/** GoalId identifier */
		goal_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		key_result?: {
			name?: string;
			workflow_status?: {
				name?: string;
			};
			watchers?: Array<number>;
			description?: string;
			current_metric?: string;
		};
	};
	'goals.keyResults.list': {
		/** GoalId identifier */
		goal_id: string;
		page?: string;
		per_page?: string;
	};
	'goals.list': {
		/** ID or reference prefix of the workspace. Limits the list to goals in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'position'
			| 'color'
			| 'effort'
			| 'value'
			| 'progress';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'position'
			| 'color'
			| 'effort'
			| 'value'
			| 'progress';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
			progress_source?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
			progress_source?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
			progress_source?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
			progress_source?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
			progress_source?: string;
			status?: string;
			description?: string;
			time_frame?: string;
			project?: string;
			features?: string;
			epics?: string;
			initiatives?: string;
			rollup_goals?: string;
			children?: string;
			key_results?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
			progress_source?: string;
			status?: string;
			description?: string;
			time_frame?: string;
			project?: string;
			features?: string;
			epics?: string;
			initiatives?: string;
			rollup_goals?: string;
			children?: string;
			key_results?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			position?: string;
			effort?: string;
			value?: string;
			progress?: string;
		};
	};
	'goals.releases.list': {
		/** GoalId identifier */
		goal_id: string;
		page?: string;
		per_page?: string;
	};
	'goals.update': {
		/** ID or reference number of the goal */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Estimated effort, from 0 to 100. */
			effort?: number;
			/** Estimated value, from 0 to 100. */
			value?: number;
			/** Progress completed for the record. */
			progress?: number;
			/** Method used to calculate goal progress. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_releases'
				| 'from_releases_with_dependents'
				| 'from_initiatives'
				| 'from_initiatives_with_dependents'
				| 'from_descendants'
				| 'from_descendants_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents'
				| 'from_epics'
				| 'from_epics_with_dependents'
				| 'from_key_results'
				| 'from_key_results_with_dependents';
			/** Name of the goal's success metric. */
			success_metric_name?: string;
			/** HTML description of the goal's success metric. */
			success_metric_description?: string;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the time frame assigned to the record. */
			time_frame_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'goals.updateWithPut': {
		/** ID or reference number of the goal */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Estimated effort, from 0 to 100. */
			effort?: number;
			/** Estimated value, from 0 to 100. */
			value?: number;
			/** Progress completed for the record. */
			progress?: number;
			/** Method used to calculate goal progress. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_releases'
				| 'from_releases_with_dependents'
				| 'from_initiatives'
				| 'from_initiatives_with_dependents'
				| 'from_descendants'
				| 'from_descendants_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents'
				| 'from_epics'
				| 'from_epics_with_dependents'
				| 'from_key_results'
				| 'from_key_results_with_dependents';
			/** Name of the goal's success metric. */
			success_metric_name?: string;
			/** HTML description of the goal's success metric. */
			success_metric_description?: string;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the time frame assigned to the record. */
			time_frame_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'historicalAudits.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		search?: {
			created_since?: string;
			created_before?: string;
			auditable_type?: string;
			auditable_id?: number;
		};
	};
	'historicalAudits.get': {
		page?: string;
		per_page?: string;
		created_since?: string;
		created_before?: string;
		auditable_type?: string;
		user_id?: string;
	};
	'ideaCategories.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the workspace that contains the record. */
			project_id: string;
			/** ID of the parent idea category. can only be set on create. */
			parent_id?: string;
		};
	};
	'ideaCategories.delete': {
		/** ID of the idea category */
		id: string;
	};
	'ideaCategories.get': {
		/** ID of the idea category */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'ideaCategories.list': {
		/** ID or reference prefix of the workspace. Limits the list to idea categories in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'name' | 'created_at' | 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'name' | 'created_at' | 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			created_at?: string;
			updated_at?: string;
			description?: string;
			project?: string;
			parent?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			created_at?: string;
			updated_at?: string;
			description?: string;
			project?: string;
			parent?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'ideaCategories.update': {
		/** ID of the idea category */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** HTML description of the record. */
			description?: string;
		};
	};
	'ideaCategories.updateWithPut': {
		/** ID of the idea category */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** HTML description of the record. */
			description?: string;
		};
	};
	'ideaComments.attachments.create': {
		/** IdeaCommentId identifier */
		idea_comment_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		/** File to upload */
		'attachment[data]'?: FileInput;
	};
	'ideaComments.updateWithPut': {
		/** Id identifier */
		id: string;
		idea_comment?: {
			spam?: string;
		};
	};
	'ideaEndorsements.create': {
		/** ID of the ideas portal the vote is cast through. When given, the portal's per-idea and per-portal vote limits apply to votes that are not proxy votes. The limits are checked only when the vote is created. A contributor can have only one such vote per idea either way. */
		idea_portal_id?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Number of votes the idea endorsement counts for. Defaults to 1. */
			weight?: number;
			/** Value of the idea endorsement. */
			value?: number;
			/** Source URL associated with the idea endorsement, such as an opportunity URL. */
			source_url?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the organization the idea endorsement is on behalf of. setting it makes the idea endorsement a proxy vote. */
			idea_organization_id?: string;
			/** ID or reference number of the contributor. Supply with contributor_type; set both to null to clear the association. */
			contributor_id?: string | null;
			/** Record type of the contributor, as returned by contributor.type. Supply with contributor_id. */
			contributor_type?: 'aha' | 'idea' | null;
			/** Contacts (idea users) at the organization the proxy vote is on behalf of. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			idea_users?: Array<AhaV3IdeaUserItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** ID of the idea associated with the idea endorsement. */
			idea_id: string;
		};
	};
	'ideaEndorsements.delete': {
		/** ID of the proxy vote */
		id: string;
	};
	'ideaEndorsements.fieldsValue.list': {
		/** FieldName identifier */
		field_name: string;
		/** FieldValue identifier */
		field_value: string;
		page?: string;
		per_page?: string;
	};
	'ideaEndorsements.get': {
		/** ID of the proxy vote */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'ideaEndorsements.integrationsFields.create': {
		/** IdeaEndorsementId identifier */
		idea_endorsement_id: string;
		/** IntegrationId identifier */
		integration_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		integration_field?: {
			name?: string;
			value?: string;
		};
	};
	'ideaEndorsements.list': {
		/** ID or reference number of the idea. Limits the list to proxy votes in that idea. */
		idea_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'created_at'
			| 'updated_at'
			| 'weight'
			| 'value'
			| 'source_url';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'created_at'
			| 'updated_at'
			| 'weight'
			| 'value'
			| 'source_url';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			weight?: string;
			value?: string;
			source_url?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			weight?: string;
			value?: string;
			source_url?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			source_url?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			source_url?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			weight?: string;
			value?: string;
			source_url?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			weight?: string;
			value?: string;
			source_url?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			weight?: string;
			value?: string;
			source_url?: string;
			description?: string;
			idea?: string;
			idea_organization?: string;
			contributor?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			weight?: string;
			value?: string;
			source_url?: string;
			description?: string;
			idea?: string;
			idea_organization?: string;
			contributor?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			weight?: string;
			value?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			weight?: string;
			value?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			weight?: string;
			value?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			weight?: string;
			value?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			weight?: string;
			value?: string;
		};
	};
	'ideaEndorsements.update': {
		/** ID of the proxy vote */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Number of votes the idea endorsement counts for. Defaults to 1. */
			weight?: number;
			/** Value of the idea endorsement. */
			value?: number;
			/** Source URL associated with the idea endorsement, such as an opportunity URL. */
			source_url?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the organization the idea endorsement is on behalf of. setting it makes the idea endorsement a proxy vote. */
			idea_organization_id?: string;
			/** ID or reference number of the contributor. Supply with contributor_type; set both to null to clear the association. */
			contributor_id?: string | null;
			/** Record type of the contributor, as returned by contributor.type. Supply with contributor_id. */
			contributor_type?: 'aha' | 'idea' | null;
			/** Contacts (idea users) at the organization the proxy vote is on behalf of. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			idea_users?: Array<AhaV3IdeaUserItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'ideaEndorsements.updateWithPut': {
		/** ID of the proxy vote */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Number of votes the idea endorsement counts for. Defaults to 1. */
			weight?: number;
			/** Value of the idea endorsement. */
			value?: number;
			/** Source URL associated with the idea endorsement, such as an opportunity URL. */
			source_url?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the organization the idea endorsement is on behalf of. setting it makes the idea endorsement a proxy vote. */
			idea_organization_id?: string;
			/** ID or reference number of the contributor. Supply with contributor_type; set both to null to clear the association. */
			contributor_id?: string | null;
			/** Record type of the contributor, as returned by contributor.type. Supply with contributor_id. */
			contributor_type?: 'aha' | 'idea' | null;
			/** Contacts (idea users) at the organization the proxy vote is on behalf of. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			idea_users?: Array<AhaV3IdeaUserItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'ideaOrganizations.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name: string;
			/** Revenue of the idea organization. */
			revenue?: number;
			/** Email domains of the idea organization. */
			email_domains?: Array<string>;
			/** HTML description of the record. */
			description?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'ideaOrganizations.delete': {
		/** ID or reference number of the idea organization */
		id: string;
	};
	'ideaOrganizations.endorsements.list': {
		/** IdeaOrganizationId identifier */
		idea_organization_id: string;
		page?: string;
		per_page?: string;
	};
	'ideaOrganizations.get': {
		/** ID or reference number of the idea organization */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'ideaOrganizations.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'created_at'
			| 'updated_at'
			| 'reference_num'
			| 'name'
			| 'revenue';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'created_at'
			| 'updated_at'
			| 'reference_num'
			| 'name'
			| 'revenue';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			reference_num?: string;
			name?: string;
			revenue?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			revenue?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			reference_num?: string;
			name?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			reference_num?: string;
			name?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			revenue?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			revenue?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			reference_num?: string;
			name?: string;
			revenue?: string;
			description?: string;
			creator?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			reference_num?: string;
			name?: string;
			revenue?: string;
			description?: string;
			creator?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			revenue?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			revenue?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			revenue?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			revenue?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			revenue?: string;
		};
	};
	'ideaOrganizations.update': {
		/** ID or reference number of the idea organization */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Revenue of the idea organization. */
			revenue?: number;
			/** Email domains of the idea organization. */
			email_domains?: Array<string>;
			/** HTML description of the record. */
			description?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'ideaOrganizations.updateWithPut': {
		/** ID or reference number of the idea organization */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Revenue of the idea organization. */
			revenue?: number;
			/** Email domains of the idea organization. */
			email_domains?: Array<string>;
			/** HTML description of the record. */
			description?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'ideaPortals.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name: string;
			/** Subtitle of the idea portal. */
			subtitle?: string;
			/** Access level of the idea portal. */
			access?: 'submit_only' | 'public' | 'private';
			/** Whether the idea portal is enabled. null is treated as false. */
			enabled?: boolean;
			/** Custom domain of the idea portal. */
			custom_domain?: string;
			/** Company name of the idea portal. */
			company_name?: string;
			/** Reply-to email address for the idea portal. */
			reply_to_email?: string;
			/** Whether spam check is enabled for the idea portal. */
			spam_check_enabled?: boolean;
			/** Whether search engine crawlers can index the idea portal. */
			indexed_for_crawlers?: boolean;
			/** Display style of the idea portal. */
			display_style?: 'legacy_allow_iframe' | 'no_iframe' | 'iframe';
			/** Custom CSS for the idea portal. */
			custom_css?: string;
			/** Custom JavaScript for the idea portal. */
			custom_js?: string;
			/** Custom header of the idea portal. */
			custom_header?: string;
			/** Custom footer of the idea portal. */
			custom_footer?: string;
			/** Color branding for the idea portal. On create, accent_color also sets the other colors unless they are sent. */
			portal_branding?: AhaV3PortalBrandingInput;
			/** Whether comment visibility is enabled for the idea portal. */
			comment_visibility_enabled?: boolean;
			/** Whether comment mentions is enabled for the idea portal. */
			comment_mentions_enabled?: boolean;
			/** Whether comment likes is enabled for the idea portal. */
			comment_likes_enabled?: boolean;
			/** Whether organization feedback is enabled for the idea portal. */
			my_org_feedback_enabled?: boolean;
			/** Whether records from any workspace can be promoted to the idea portal. */
			allow_promoted_records_from_any_project?: boolean;
			/** Whether ideas are restricted in the idea portal. */
			idea_restricted?: boolean;
			/** Default idea visibility for Aha! users in the idea portal. */
			aha_user_default_idea_visibility?:
				| 'aha_only'
				| 'creator'
				| 'employee'
				| 'employee_or_creator'
				| 'creator_organization'
				| 'public';
			/** Default idea visibility for employees in the idea portal. */
			employee_default_idea_visibility?:
				| 'aha_only'
				| 'creator'
				| 'employee'
				| 'employee_or_creator'
				| 'creator_organization'
				| 'public';
			/** Default idea visibility for portal users in the idea portal. */
			portal_user_default_idea_visibility?:
				| 'aha_only'
				| 'creator'
				| 'employee'
				| 'employee_or_creator'
				| 'creator_organization'
				| 'public';
			/** Default comment visibility for Aha! users in the idea portal. */
			aha_user_default_comment_visibility?:
				| 'visible_to_all'
				| 'visible_to_creator_and_internal_users';
			/** Default comment visibility for employees in the idea portal. */
			employee_default_comment_visibility?:
				| 'visible_to_all'
				| 'visible_to_creator_and_internal_users';
			/** Default comment visibility for portal users in the idea portal. */
			portal_user_default_comment_visibility?:
				| 'visible_to_all'
				| 'visible_to_creator_and_internal_users';
			/** Whether proxy voting is enabled for the idea portal. */
			proxy_voting_enabled?: boolean;
			/** Whether all proxy votes are enabled for the idea portal. */
			all_proxy_votes_enabled?: boolean;
			/** Whether proxy votes are enabled for organization feedback. */
			my_org_feedback_proxy_votes_enabled?: boolean;
			/** Maximum endorsements a user can add across the idea portal. */
			max_endorsements_per_portal?: number;
			/** Maximum endorsements a user can add to one idea. */
			max_endorsements_per_idea?: number;
			/** Whether organization counts are shown in the idea portal. */
			org_count_enabled?: boolean;
			/** Whether email is enabled for the idea portal. null is treated as false. */
			email_enabled?: boolean;
			/** Whether weekly email is enabled for the idea portal. */
			weekly_email_enabled?: boolean;
			/** Whether idea portal users are unsubscribed by default. */
			unsubscribe_users_by_default?: boolean;
			/** Summary email frequency of the idea portal. */
			summary_email_frequency?: 'monthly' | 'weekly' | 'daily';
			/** Branding for idea portal emails. */
			email_branding?: AhaV3EmailBrandingInput;
			/** Default locale of the idea portal. */
			default_locale?: 'en' | 'es' | 'de' | 'fr' | 'nl';
			/** Enabled locales of the idea portal. */
			enabled_locales?: Array<string>;
			/** Employee email patterns of the idea portal. */
			employee_email_patterns?: string;
			/** Self registration email patterns of the idea portal. */
			self_registration_email_patterns?: string;
			/** Whether user names are hidden in the idea portal. */
			hide_user_names?: boolean;
			/** Whether portal users can view all other portal user names. */
			view_all_portal_user_names_enabled?: boolean;
			/** Whether consent is enabled for the idea portal. */
			consent_enabled?: boolean;
			/** Consent label of the idea portal. */
			consent_label?: string;
			/** Whether IP address restrictions are ignored for the idea portal. */
			skip_ip_address_restrictions?: boolean;
			/** Whether Aha! users must sign in to access the idea portal. */
			require_aha_user_login_enabled?: boolean;
			/** ID of the projects associated with the idea portal (required on create). */
			project_id?: string;
		};
	};
	'ideaPortals.delete': {
		/** ID of the idea portal */
		id: string;
	};
	'ideaPortals.get': {
		/** ID of the idea portal */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'ideaPortals.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'subtitle'
			| 'access'
			| 'enabled'
			| 'custom_domain'
			| 'company_name'
			| 'reply_to_email'
			| 'created_at'
			| 'updated_at'
			| 'spam_check_enabled'
			| 'indexed_for_crawlers'
			| 'display_style'
			| 'comment_visibility_enabled'
			| 'comment_mentions_enabled'
			| 'comment_likes_enabled'
			| 'my_org_feedback_enabled'
			| 'allow_promoted_records_from_any_project'
			| 'idea_restricted'
			| 'aha_user_default_idea_visibility'
			| 'employee_default_idea_visibility'
			| 'portal_user_default_idea_visibility'
			| 'aha_user_default_comment_visibility'
			| 'employee_default_comment_visibility'
			| 'portal_user_default_comment_visibility'
			| 'proxy_voting_enabled'
			| 'all_proxy_votes_enabled'
			| 'my_org_feedback_proxy_votes_enabled'
			| 'max_endorsements_per_portal'
			| 'max_endorsements_per_idea'
			| 'org_count_enabled'
			| 'weekly_email_enabled'
			| 'unsubscribe_users_by_default'
			| 'default_locale'
			| 'hide_user_names'
			| 'view_all_portal_user_names_enabled'
			| 'consent_enabled'
			| 'skip_ip_address_restrictions'
			| 'require_aha_user_login_enabled'
			| 'simple_authentication_enabled';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'subtitle'
			| 'access'
			| 'enabled'
			| 'custom_domain'
			| 'company_name'
			| 'reply_to_email'
			| 'created_at'
			| 'updated_at'
			| 'spam_check_enabled'
			| 'indexed_for_crawlers'
			| 'display_style'
			| 'comment_visibility_enabled'
			| 'comment_mentions_enabled'
			| 'comment_likes_enabled'
			| 'my_org_feedback_enabled'
			| 'allow_promoted_records_from_any_project'
			| 'idea_restricted'
			| 'aha_user_default_idea_visibility'
			| 'employee_default_idea_visibility'
			| 'portal_user_default_idea_visibility'
			| 'aha_user_default_comment_visibility'
			| 'employee_default_comment_visibility'
			| 'portal_user_default_comment_visibility'
			| 'proxy_voting_enabled'
			| 'all_proxy_votes_enabled'
			| 'my_org_feedback_proxy_votes_enabled'
			| 'max_endorsements_per_portal'
			| 'max_endorsements_per_idea'
			| 'org_count_enabled'
			| 'weekly_email_enabled'
			| 'unsubscribe_users_by_default'
			| 'default_locale'
			| 'hide_user_names'
			| 'view_all_portal_user_names_enabled'
			| 'consent_enabled'
			| 'skip_ip_address_restrictions'
			| 'require_aha_user_login_enabled'
			| 'simple_authentication_enabled';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			subtitle?: string;
			access?: string;
			enabled?: string;
			custom_domain?: string;
			company_name?: string;
			reply_to_email?: string;
			created_at?: string;
			updated_at?: string;
			spam_check_enabled?: string;
			indexed_for_crawlers?: string;
			display_style?: string;
			comment_visibility_enabled?: string;
			comment_mentions_enabled?: string;
			comment_likes_enabled?: string;
			my_org_feedback_enabled?: string;
			allow_promoted_records_from_any_project?: string;
			idea_restricted?: string;
			aha_user_default_idea_visibility?: string;
			employee_default_idea_visibility?: string;
			portal_user_default_idea_visibility?: string;
			aha_user_default_comment_visibility?: string;
			employee_default_comment_visibility?: string;
			portal_user_default_comment_visibility?: string;
			proxy_voting_enabled?: string;
			all_proxy_votes_enabled?: string;
			my_org_feedback_proxy_votes_enabled?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
			org_count_enabled?: string;
			weekly_email_enabled?: string;
			unsubscribe_users_by_default?: string;
			default_locale?: string;
			hide_user_names?: string;
			view_all_portal_user_names_enabled?: string;
			consent_enabled?: string;
			skip_ip_address_restrictions?: string;
			require_aha_user_login_enabled?: string;
			simple_authentication_enabled?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			subtitle?: string;
			access?: string;
			custom_domain?: string;
			company_name?: string;
			reply_to_email?: string;
			display_style?: string;
			aha_user_default_idea_visibility?: string;
			employee_default_idea_visibility?: string;
			portal_user_default_idea_visibility?: string;
			aha_user_default_comment_visibility?: string;
			employee_default_comment_visibility?: string;
			portal_user_default_comment_visibility?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
			default_locale?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			subtitle?: string;
			custom_domain?: string;
			company_name?: string;
			reply_to_email?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			subtitle?: string;
			custom_domain?: string;
			company_name?: string;
			reply_to_email?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			subtitle?: string;
			access?: string;
			custom_domain?: string;
			company_name?: string;
			reply_to_email?: string;
			display_style?: string;
			aha_user_default_idea_visibility?: string;
			employee_default_idea_visibility?: string;
			portal_user_default_idea_visibility?: string;
			aha_user_default_comment_visibility?: string;
			employee_default_comment_visibility?: string;
			portal_user_default_comment_visibility?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
			default_locale?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			subtitle?: string;
			access?: string;
			custom_domain?: string;
			company_name?: string;
			reply_to_email?: string;
			display_style?: string;
			aha_user_default_idea_visibility?: string;
			employee_default_idea_visibility?: string;
			portal_user_default_idea_visibility?: string;
			aha_user_default_comment_visibility?: string;
			employee_default_comment_visibility?: string;
			portal_user_default_comment_visibility?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
			default_locale?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			subtitle?: string;
			access?: string;
			custom_domain?: string;
			company_name?: string;
			reply_to_email?: string;
			created_at?: string;
			updated_at?: string;
			projects?: string;
			display_style?: string;
			aha_user_default_idea_visibility?: string;
			employee_default_idea_visibility?: string;
			portal_user_default_idea_visibility?: string;
			aha_user_default_comment_visibility?: string;
			employee_default_comment_visibility?: string;
			portal_user_default_comment_visibility?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
			default_locale?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			subtitle?: string;
			access?: string;
			custom_domain?: string;
			company_name?: string;
			reply_to_email?: string;
			created_at?: string;
			updated_at?: string;
			projects?: string;
			display_style?: string;
			aha_user_default_idea_visibility?: string;
			employee_default_idea_visibility?: string;
			portal_user_default_idea_visibility?: string;
			aha_user_default_comment_visibility?: string;
			employee_default_comment_visibility?: string;
			portal_user_default_comment_visibility?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
			default_locale?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			max_endorsements_per_portal?: string;
			max_endorsements_per_idea?: string;
		};
	};
	'ideaPortals.portalUsers.create': {
		/** IdeaPortalId identifier */
		idea_portal_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		portal_user?: {
			unsubscribed?: boolean;
			unsubscribed_from_weekly_emails?: boolean;
		};
	};
	'ideaPortals.portalUsers.delete': {
		/** IdeaPortalId identifier */
		idea_portal_id: string;
		/** Id identifier */
		id: string;
	};
	'ideaPortals.portalUsers.get': {
		/** IdeaPortalId identifier */
		idea_portal_id: string;
		/** Id identifier */
		id: string;
	};
	'ideaPortals.portalUsers.list': {
		/** IdeaPortalId identifier */
		idea_portal_id: string;
		page?: string;
		per_page?: string;
		idea_user_id?: string;
		has_portal_user_subscriptions?: string;
		fields?: string;
	};
	'ideaPortals.portalUsers.updateWithPut': {
		/** IdeaPortalId identifier */
		idea_portal_id: string;
		/** Id identifier */
		id: string;
		portal_user?: {
			unsubscribed?: boolean;
			unsubscribed_from_weekly_emails?: boolean;
		};
	};
	'ideaPortals.portalUsersPortalUserSubscriptions.create': {
		/** IdeaPortalId identifier */
		idea_portal_id: string;
		/** PortalUserId identifier */
		portal_user_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		portal_user_subscriptions?: {
			preferences?: Array<{
				type?: string;
				id?: number;
			}>;
		};
	};
	'ideaPortals.portalUsersPortalUserSubscriptions.list': {
		/** IdeaPortalId identifier */
		idea_portal_id: string;
		/** PortalUserId identifier */
		portal_user_id: string;
	};
	'ideaPortals.portalUsersPortalUserSubscriptionsSubscribeToAll.create': {
		/** IdeaPortalId identifier */
		idea_portal_id: string;
		/** PortalUserId identifier */
		portal_user_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
	};
	'ideaPortals.update': {
		/** ID of the idea portal */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Subtitle of the idea portal. */
			subtitle?: string;
			/** Access level of the idea portal. */
			access?: 'submit_only' | 'public' | 'private';
			/** Whether the idea portal is enabled. null is treated as false. */
			enabled?: boolean;
			/** Custom domain of the idea portal. */
			custom_domain?: string;
			/** Company name of the idea portal. */
			company_name?: string;
			/** Reply-to email address for the idea portal. */
			reply_to_email?: string;
			/** Whether spam check is enabled for the idea portal. */
			spam_check_enabled?: boolean;
			/** Whether search engine crawlers can index the idea portal. */
			indexed_for_crawlers?: boolean;
			/** Display style of the idea portal. */
			display_style?: 'legacy_allow_iframe' | 'no_iframe' | 'iframe';
			/** Custom CSS for the idea portal. */
			custom_css?: string;
			/** Custom JavaScript for the idea portal. */
			custom_js?: string;
			/** Custom header of the idea portal. */
			custom_header?: string;
			/** Custom footer of the idea portal. */
			custom_footer?: string;
			/** Color branding for the idea portal. On create, accent_color also sets the other colors unless they are sent. */
			portal_branding?: AhaV3PortalBrandingInput;
			/** Whether comment visibility is enabled for the idea portal. */
			comment_visibility_enabled?: boolean;
			/** Whether comment mentions is enabled for the idea portal. */
			comment_mentions_enabled?: boolean;
			/** Whether comment likes is enabled for the idea portal. */
			comment_likes_enabled?: boolean;
			/** Whether organization feedback is enabled for the idea portal. */
			my_org_feedback_enabled?: boolean;
			/** Whether records from any workspace can be promoted to the idea portal. */
			allow_promoted_records_from_any_project?: boolean;
			/** Whether ideas are restricted in the idea portal. */
			idea_restricted?: boolean;
			/** Default idea visibility for Aha! users in the idea portal. */
			aha_user_default_idea_visibility?:
				| 'aha_only'
				| 'creator'
				| 'employee'
				| 'employee_or_creator'
				| 'creator_organization'
				| 'public';
			/** Default idea visibility for employees in the idea portal. */
			employee_default_idea_visibility?:
				| 'aha_only'
				| 'creator'
				| 'employee'
				| 'employee_or_creator'
				| 'creator_organization'
				| 'public';
			/** Default idea visibility for portal users in the idea portal. */
			portal_user_default_idea_visibility?:
				| 'aha_only'
				| 'creator'
				| 'employee'
				| 'employee_or_creator'
				| 'creator_organization'
				| 'public';
			/** Default comment visibility for Aha! users in the idea portal. */
			aha_user_default_comment_visibility?:
				| 'visible_to_all'
				| 'visible_to_creator_and_internal_users';
			/** Default comment visibility for employees in the idea portal. */
			employee_default_comment_visibility?:
				| 'visible_to_all'
				| 'visible_to_creator_and_internal_users';
			/** Default comment visibility for portal users in the idea portal. */
			portal_user_default_comment_visibility?:
				| 'visible_to_all'
				| 'visible_to_creator_and_internal_users';
			/** Whether proxy voting is enabled for the idea portal. */
			proxy_voting_enabled?: boolean;
			/** Whether all proxy votes are enabled for the idea portal. */
			all_proxy_votes_enabled?: boolean;
			/** Whether proxy votes are enabled for organization feedback. */
			my_org_feedback_proxy_votes_enabled?: boolean;
			/** Maximum endorsements a user can add across the idea portal. */
			max_endorsements_per_portal?: number;
			/** Maximum endorsements a user can add to one idea. */
			max_endorsements_per_idea?: number;
			/** Whether organization counts are shown in the idea portal. */
			org_count_enabled?: boolean;
			/** Whether email is enabled for the idea portal. null is treated as false. */
			email_enabled?: boolean;
			/** Whether weekly email is enabled for the idea portal. */
			weekly_email_enabled?: boolean;
			/** Whether idea portal users are unsubscribed by default. */
			unsubscribe_users_by_default?: boolean;
			/** Summary email frequency of the idea portal. */
			summary_email_frequency?: 'monthly' | 'weekly' | 'daily';
			/** Branding for idea portal emails. */
			email_branding?: AhaV3EmailBrandingInput;
			/** Default locale of the idea portal. */
			default_locale?: 'en' | 'es' | 'de' | 'fr' | 'nl';
			/** Enabled locales of the idea portal. */
			enabled_locales?: Array<string>;
			/** Employee email patterns of the idea portal. */
			employee_email_patterns?: string;
			/** Self registration email patterns of the idea portal. */
			self_registration_email_patterns?: string;
			/** Whether user names are hidden in the idea portal. */
			hide_user_names?: boolean;
			/** Whether portal users can view all other portal user names. */
			view_all_portal_user_names_enabled?: boolean;
			/** Whether consent is enabled for the idea portal. */
			consent_enabled?: boolean;
			/** Consent label of the idea portal. */
			consent_label?: string;
			/** Whether IP address restrictions are ignored for the idea portal. */
			skip_ip_address_restrictions?: boolean;
			/** Whether Aha! users must sign in to access the idea portal. */
			require_aha_user_login_enabled?: boolean;
		};
	};
	'ideaPortals.updateWithPut': {
		/** ID of the idea portal */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Subtitle of the idea portal. */
			subtitle?: string;
			/** Access level of the idea portal. */
			access?: 'submit_only' | 'public' | 'private';
			/** Whether the idea portal is enabled. null is treated as false. */
			enabled?: boolean;
			/** Custom domain of the idea portal. */
			custom_domain?: string;
			/** Company name of the idea portal. */
			company_name?: string;
			/** Reply-to email address for the idea portal. */
			reply_to_email?: string;
			/** Whether spam check is enabled for the idea portal. */
			spam_check_enabled?: boolean;
			/** Whether search engine crawlers can index the idea portal. */
			indexed_for_crawlers?: boolean;
			/** Display style of the idea portal. */
			display_style?: 'legacy_allow_iframe' | 'no_iframe' | 'iframe';
			/** Custom CSS for the idea portal. */
			custom_css?: string;
			/** Custom JavaScript for the idea portal. */
			custom_js?: string;
			/** Custom header of the idea portal. */
			custom_header?: string;
			/** Custom footer of the idea portal. */
			custom_footer?: string;
			/** Color branding for the idea portal. On create, accent_color also sets the other colors unless they are sent. */
			portal_branding?: AhaV3PortalBrandingInput;
			/** Whether comment visibility is enabled for the idea portal. */
			comment_visibility_enabled?: boolean;
			/** Whether comment mentions is enabled for the idea portal. */
			comment_mentions_enabled?: boolean;
			/** Whether comment likes is enabled for the idea portal. */
			comment_likes_enabled?: boolean;
			/** Whether organization feedback is enabled for the idea portal. */
			my_org_feedback_enabled?: boolean;
			/** Whether records from any workspace can be promoted to the idea portal. */
			allow_promoted_records_from_any_project?: boolean;
			/** Whether ideas are restricted in the idea portal. */
			idea_restricted?: boolean;
			/** Default idea visibility for Aha! users in the idea portal. */
			aha_user_default_idea_visibility?:
				| 'aha_only'
				| 'creator'
				| 'employee'
				| 'employee_or_creator'
				| 'creator_organization'
				| 'public';
			/** Default idea visibility for employees in the idea portal. */
			employee_default_idea_visibility?:
				| 'aha_only'
				| 'creator'
				| 'employee'
				| 'employee_or_creator'
				| 'creator_organization'
				| 'public';
			/** Default idea visibility for portal users in the idea portal. */
			portal_user_default_idea_visibility?:
				| 'aha_only'
				| 'creator'
				| 'employee'
				| 'employee_or_creator'
				| 'creator_organization'
				| 'public';
			/** Default comment visibility for Aha! users in the idea portal. */
			aha_user_default_comment_visibility?:
				| 'visible_to_all'
				| 'visible_to_creator_and_internal_users';
			/** Default comment visibility for employees in the idea portal. */
			employee_default_comment_visibility?:
				| 'visible_to_all'
				| 'visible_to_creator_and_internal_users';
			/** Default comment visibility for portal users in the idea portal. */
			portal_user_default_comment_visibility?:
				| 'visible_to_all'
				| 'visible_to_creator_and_internal_users';
			/** Whether proxy voting is enabled for the idea portal. */
			proxy_voting_enabled?: boolean;
			/** Whether all proxy votes are enabled for the idea portal. */
			all_proxy_votes_enabled?: boolean;
			/** Whether proxy votes are enabled for organization feedback. */
			my_org_feedback_proxy_votes_enabled?: boolean;
			/** Maximum endorsements a user can add across the idea portal. */
			max_endorsements_per_portal?: number;
			/** Maximum endorsements a user can add to one idea. */
			max_endorsements_per_idea?: number;
			/** Whether organization counts are shown in the idea portal. */
			org_count_enabled?: boolean;
			/** Whether email is enabled for the idea portal. null is treated as false. */
			email_enabled?: boolean;
			/** Whether weekly email is enabled for the idea portal. */
			weekly_email_enabled?: boolean;
			/** Whether idea portal users are unsubscribed by default. */
			unsubscribe_users_by_default?: boolean;
			/** Summary email frequency of the idea portal. */
			summary_email_frequency?: 'monthly' | 'weekly' | 'daily';
			/** Branding for idea portal emails. */
			email_branding?: AhaV3EmailBrandingInput;
			/** Default locale of the idea portal. */
			default_locale?: 'en' | 'es' | 'de' | 'fr' | 'nl';
			/** Enabled locales of the idea portal. */
			enabled_locales?: Array<string>;
			/** Employee email patterns of the idea portal. */
			employee_email_patterns?: string;
			/** Self registration email patterns of the idea portal. */
			self_registration_email_patterns?: string;
			/** Whether user names are hidden in the idea portal. */
			hide_user_names?: boolean;
			/** Whether portal users can view all other portal user names. */
			view_all_portal_user_names_enabled?: boolean;
			/** Whether consent is enabled for the idea portal. */
			consent_enabled?: boolean;
			/** Consent label of the idea portal. */
			consent_label?: string;
			/** Whether IP address restrictions are ignored for the idea portal. */
			skip_ip_address_restrictions?: boolean;
			/** Whether Aha! users must sign in to access the idea portal. */
			require_aha_user_login_enabled?: boolean;
		};
	};
	'ideaThemes.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		idea_theme?: {
			name?: string;
		};
	};
	'ideaThemes.delete': {
		/** Id identifier */
		id: string;
	};
	'ideaThemes.get': {
		/** Id identifier */
		id: string;
	};
	'ideaThemes.list': {
		page?: string;
		per_page?: string;
	};
	'ideaThemes.updateWithPut': {
		/** Id identifier */
		id: string;
		idea_theme?: {
			name?: string;
		};
	};
	'ideaUsers.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		idea_user?: {
			discovery_group_ids?: Array<AhaJsonValue>;
		};
	};
	'ideaUsers.delete': {
		/** Id identifier */
		id: string;
	};
	'ideaUsers.get': {
		/** ID of the idea user */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'ideaUsers.integrationsFields.create': {
		/** IdeaUserId identifier */
		idea_user_id: string;
		/** IntegrationId identifier */
		integration_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		integration_field?: {
			name?: string;
			value?: string;
		};
	};
	'ideaUsers.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'email'
			| 'first_name'
			| 'last_name'
			| 'title'
			| 'phone'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'email'
			| 'first_name'
			| 'last_name'
			| 'title'
			| 'phone'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			email?: string;
			first_name?: string;
			last_name?: string;
			title?: string;
			phone?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			email?: string;
			first_name?: string;
			last_name?: string;
			title?: string;
			phone?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			email?: string;
			first_name?: string;
			last_name?: string;
			title?: string;
			phone?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			email?: string;
			first_name?: string;
			last_name?: string;
			title?: string;
			phone?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			email?: string;
			first_name?: string;
			last_name?: string;
			title?: string;
			phone?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			email?: string;
			first_name?: string;
			last_name?: string;
			title?: string;
			phone?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			email?: string;
			first_name?: string;
			last_name?: string;
			title?: string;
			phone?: string;
			created_at?: string;
			updated_at?: string;
			portal_users?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			email?: string;
			first_name?: string;
			last_name?: string;
			title?: string;
			phone?: string;
			created_at?: string;
			updated_at?: string;
			portal_users?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'ideaUsers.updateWithPut': {
		/** Id identifier */
		id: string;
		idea_user?: {
			discovery_group_ids?: Array<AhaJsonValue>;
		};
	};
	'ideas.comments.create': {
		/** IdeaId identifier */
		idea_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		comment?: {
			body?: string;
		};
	};
	'ideas.comments.list': {
		/** IdeaId identifier */
		idea_id: string;
		page?: string;
		per_page?: string;
	};
	'ideas.delete': {
		/** Id identifier */
		id: string;
	};
	'ideas.endorsements.create': {
		/** IdeaId identifier */
		idea_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		idea_endorsement?: {
			value?: number;
		};
	};
	'ideas.endorsements.delete': {
		/** IdeaId identifier */
		idea_id: string;
		/** Id identifier */
		id: string;
	};
	'ideas.endorsements.getByIdLegacy': {
		/** IdeaId identifier */
		idea_id: string;
		/** Id identifier */
		id: string;
	};
	'ideas.endorsements.getByIdeaIdLegacy': {
		/** IdeaId identifier */
		idea_id: string;
		page?: string;
		per_page?: string;
		fields?: string;
		proxy?: string;
	};
	'ideas.endorsements.list': {
		page?: string;
		per_page?: string;
	};
	'ideas.endorsements.updateWithPut': {
		/** IdeaId identifier */
		idea_id: string;
		/** Id identifier */
		id: string;
		idea_endorsement?: {
			value?: number;
		};
	};
	'ideas.fieldsValue.list': {
		/** FieldName identifier */
		field_name: string;
		/** FieldValue identifier */
		field_value: string;
		page?: string;
		per_page?: string;
	};
	'ideas.get': {
		/** ID or reference number of the idea */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'ideas.ideaComments.create': {
		/** IdeaId identifier */
		idea_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		idea_comment?: {
			spam?: string;
		};
	};
	'ideas.ideaComments.delete': {
		/** IdeaId identifier */
		idea_id: string;
		/** Id identifier */
		id: string;
	};
	'ideas.ideaComments.list': {
		/** IdeaId identifier */
		idea_id: string;
		page?: string;
		per_page?: string;
		fields?: string;
	};
	'ideas.integrationsFields.create': {
		/** IdeaId identifier */
		idea_id: string;
		/** IntegrationId identifier */
		integration_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		integration_field?: {
			name?: string;
			value?: string;
		};
	};
	'ideas.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'score'
			| 'spam'
			| 'visibility'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'score'
			| 'spam'
			| 'visibility'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			score?: string;
			spam?: string;
			visibility?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			score?: string;
			visibility?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			score?: string;
			visibility?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			score?: string;
			visibility?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			score?: string;
			visibility?: string;
			created_at?: string;
			updated_at?: string;
			status?: string;
			project?: string;
			description?: string;
			assigned_to_user?: string;
			submitted_idea_portal?: string;
			contributor?: string;
			score_facts?: string;
			comments?: string;
			portal_comments?: string;
			watchers?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			score?: string;
			visibility?: string;
			created_at?: string;
			updated_at?: string;
			status?: string;
			project?: string;
			description?: string;
			assigned_to_user?: string;
			submitted_idea_portal?: string;
			contributor?: string;
			score_facts?: string;
			comments?: string;
			portal_comments?: string;
			watchers?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			score?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			score?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			score?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			score?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			score?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'ideas.promote.updateWithPut': {
		/** Id identifier */
		id: string;
		promotable_type?: string;
		release_id?: number;
	};
	'ideas.related.list': {
		page?: string;
		q?: string;
		idea_portal_id?: string;
	};
	'ideas.subscriptions.create': {
		/** IdeaId identifier */
		idea_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		idea_subscription?: {
			email?: string;
		};
	};
	'ideas.subscriptions.delete': {
		/** IdeaId identifier */
		idea_id: string;
		/** Id identifier */
		id: string;
	};
	'ideas.subscriptions.get': {
		/** IdeaId identifier */
		idea_id: string;
		/** Id identifier */
		id: string;
		fields?: string;
	};
	'ideas.subscriptions.list': {
		/** IdeaId identifier */
		idea_id: string;
		page?: string;
		per_page?: string;
		fields?: string;
	};
	'ideas.tasks.list': {
		/** IdeaId identifier */
		idea_id: string;
		page?: string;
		per_page?: string;
	};
	'ideas.updateWithPut': {
		/** Id identifier */
		id: string;
		requirement?: {
			custom_object_links?: {
				customers?: Array<string>;
			};
		};
	};
	'ideas.workflowStatusTimes.create': {
		/** IdeaId identifier */
		idea_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		workflow_status_time?: {
			started_at?: string;
			ended_at?: string;
		};
	};
	'ideas.workflowStatusTimes.list': {
		/** IdeaId identifier */
		idea_id: string;
		page?: string;
		per_page?: string;
	};
	'identityProviders.get': {
		/** Id identifier */
		id: string;
	};
	'identityProviders.list': Record<string, never>;
	'initiatives.capacityInvestments.create': {
		/** InitiativeId identifier */
		initiative_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		capacity_investment?: {
			date_source?: string;
			start_date?: string;
			end_date?: string;
		};
	};
	'initiatives.capacityInvestments.list': {
		/** InitiativeId identifier */
		initiative_id: string;
		page?: string;
		per_page?: string;
	};
	'initiatives.comments.create': {
		/** InitiativeId identifier */
		initiative_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		comment?: {
			body?: string;
		};
	};
	'initiatives.comments.list': {
		/** InitiativeId identifier */
		initiative_id: string;
		page?: string;
		per_page?: string;
	};
	'initiatives.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the initiative. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_releases'
				| 'from_releases_with_dependents'
				| 'from_children'
				| 'from_children_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents'
				| 'from_epics'
				| 'from_epics_with_dependents';
			/** How start and end dates are calculated for the initiative. */
			duration_source?:
				| 'manual'
				| 'from_children'
				| 'from_releases'
				| 'from_features_epics';
			/** Progress completed for the record. */
			progress?: number;
			/** Score assigned to the record. */
			score?: number;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Effort value of the initiative, from 0 to 100. */
			effort?: number;
			/** Value of the initiative, from 0 to 100. */
			value?: number;
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** ID of the time frame assigned to the record. */
			time_frame_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Individual metric values for the initiative's scorecards. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			score_facts?: Array<AhaV3ScoreFactItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			/** ID of the workspace that contains the record. */
			project_id: string;
		};
	};
	'initiatives.delete': {
		/** ID or reference number of the initiative */
		id: string;
	};
	'initiatives.epics.list': {
		/** InitiativeId identifier */
		initiative_id: string;
		page?: string;
		per_page?: string;
	};
	'initiatives.features.list': {
		/** InitiativeId identifier */
		initiative_id: string;
		page?: string;
		per_page?: string;
	};
	'initiatives.fieldsValue.list': {
		/** FieldName identifier */
		field_name: string;
		/** FieldValue identifier */
		field_value: string;
		page?: string;
		per_page?: string;
	};
	'initiatives.get': {
		/** ID or reference number of the initiative */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'initiatives.goals.list': {
		/** InitiativeId identifier */
		initiative_id: string;
		page?: string;
		per_page?: string;
	};
	'initiatives.list': {
		/** ID or reference prefix of the workspace. Limits the list to initiatives in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'position'
			| 'progress'
			| 'score'
			| 'color'
			| 'initial_estimate'
			| 'detailed_estimate'
			| 'remaining_estimate'
			| 'work_done'
			| 'effort'
			| 'value';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'position'
			| 'progress'
			| 'score'
			| 'color'
			| 'initial_estimate'
			| 'detailed_estimate'
			| 'remaining_estimate'
			| 'work_done'
			| 'effort'
			| 'value';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
			status?: string;
			assigned_to_user?: string;
			time_frame?: string;
			description?: string;
			time_code?: string;
			parent?: string;
			project?: string;
			goals?: string;
			score_facts?: string;
			comments?: string;
			watchers?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
			status?: string;
			assigned_to_user?: string;
			time_frame?: string;
			description?: string;
			time_code?: string;
			parent?: string;
			project?: string;
			goals?: string;
			score_facts?: string;
			comments?: string;
			watchers?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress?: string;
			score?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			effort?: string;
			value?: string;
		};
	};
	'initiatives.releases.list': {
		/** InitiativeId identifier */
		initiative_id: string;
		page?: string;
		per_page?: string;
	};
	'initiatives.timeTrackingEvents.create': {
		/** InitiativeId identifier */
		initiative_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		time_tracking_event?: {
			user_id?: number;
			work_done_text?: string;
		};
	};
	'initiatives.update': {
		/** ID or reference number of the initiative */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the initiative. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_releases'
				| 'from_releases_with_dependents'
				| 'from_children'
				| 'from_children_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents'
				| 'from_epics'
				| 'from_epics_with_dependents';
			/** How start and end dates are calculated for the initiative. */
			duration_source?:
				| 'manual'
				| 'from_children'
				| 'from_releases'
				| 'from_features_epics';
			/** Progress completed for the record. */
			progress?: number;
			/** Score assigned to the record. */
			score?: number;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Effort value of the initiative, from 0 to 100. */
			effort?: number;
			/** Value of the initiative, from 0 to 100. */
			value?: number;
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** ID of the time frame assigned to the record. */
			time_frame_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Individual metric values for the initiative's scorecards. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			score_facts?: Array<AhaV3ScoreFactItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
		};
	};
	'initiatives.updateWithPut': {
		/** ID or reference number of the initiative */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the initiative. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_releases'
				| 'from_releases_with_dependents'
				| 'from_children'
				| 'from_children_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents'
				| 'from_epics'
				| 'from_epics_with_dependents';
			/** How start and end dates are calculated for the initiative. */
			duration_source?:
				| 'manual'
				| 'from_children'
				| 'from_releases'
				| 'from_features_epics';
			/** Progress completed for the record. */
			progress?: number;
			/** Score assigned to the record. */
			score?: number;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Effort value of the initiative, from 0 to 100. */
			effort?: number;
			/** Value of the initiative, from 0 to 100. */
			value?: number;
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** ID of the time frame assigned to the record. */
			time_frame_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Individual metric values for the initiative's scorecards. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			score_facts?: Array<AhaV3ScoreFactItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
		};
	};
	'initiatives.workflowStatusTimes.create': {
		/** InitiativeId identifier */
		initiative_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		workflow_status_time?: {
			started_at?: string;
			ended_at?: string;
		};
	};
	'initiatives.workflowStatusTimes.list': {
		/** InitiativeId identifier */
		initiative_id: string;
		page?: string;
		per_page?: string;
	};
	'integrationChangeJobs.get': {
		/** Id identifier */
		id: string;
	};
	'integrationChanges.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		integration_id?: number;
		model_class?: string;
		model_id?: number;
	};
	'integrationFields.delete': {
		/** Id identifier */
		id: string;
	};
	'integrations.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		integration?: {
			enabled?: boolean;
		};
	};
	'integrations.fieldsValue.list': {
		/** IntegrationId identifier */
		integration_id: string;
		/** FieldName identifier */
		field_name: string;
		/** FieldValue identifier */
		field_value: string;
		page?: string;
		per_page?: string;
	};
	'integrations.list': {
		page?: string;
		per_page?: string;
	};
	'iterations.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Status of the iteration. */
			status?: 'planning' | 'started' | 'complete';
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Duration of the iteration. */
			duration?: number;
			/** Goal of the iteration. */
			goal?: string;
			/** Progress completed for the record. */
			progress?: number;
			/** HTML description of the record. */
			description?: string;
			/** ID of the workspace that contains the record. */
			project_id: string;
		};
	};
	'iterations.delete': {
		/** ID or reference number of the iteration */
		id: string;
	};
	'iterations.get': {
		/** ID or reference number of the iteration */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'iterations.list': {
		/** ID or reference prefix of the workspace. Limits the list to iterations in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'status'
			| 'start_date'
			| 'duration'
			| 'progress';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'status'
			| 'start_date'
			| 'duration'
			| 'progress';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			status?: string;
			start_date?: string;
			duration?: string;
			goal?: string;
			progress?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			status?: string;
			duration?: string;
			goal?: string;
			progress?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
			goal?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
			goal?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			status?: string;
			duration?: string;
			goal?: string;
			progress?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			status?: string;
			duration?: string;
			goal?: string;
			progress?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			status?: string;
			start_date?: string;
			duration?: string;
			goal?: string;
			progress?: string;
			description?: string;
			project?: string;
			features?: string;
			requirements?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			status?: string;
			start_date?: string;
			duration?: string;
			goal?: string;
			progress?: string;
			description?: string;
			project?: string;
			features?: string;
			requirements?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			duration?: string;
			progress?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			duration?: string;
			progress?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			duration?: string;
			progress?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			duration?: string;
			progress?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			duration?: string;
			progress?: string;
		};
	};
	'iterations.update': {
		/** ID or reference number of the iteration */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Status of the iteration. */
			status?: 'planning' | 'started' | 'complete';
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Duration of the iteration. */
			duration?: number;
			/** Goal of the iteration. */
			goal?: string;
			/** Progress completed for the record. */
			progress?: number;
			/** HTML description of the record. */
			description?: string;
		};
	};
	'iterations.updateWithPut': {
		/** ID or reference number of the iteration */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Status of the iteration. */
			status?: 'planning' | 'started' | 'complete';
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Duration of the iteration. */
			duration?: number;
			/** Goal of the iteration. */
			goal?: string;
			/** Progress completed for the record. */
			progress?: number;
			/** HTML description of the record. */
			description?: string;
		};
	};
	'keyResults.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Progress completed for the record. */
			progress?: number;
			/** Target value of the key result's metric. */
			target_metric?: string;
			/** Starting value of the key result's metric. */
			starting_metric?: string;
			/** Current value of the key result's metric. */
			current_metric?: string;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			/** ID of the goal that contains the key result. */
			goal_id: string;
		};
	};
	'keyResults.delete': {
		/** ID or reference number of the key result */
		id: string;
	};
	'keyResults.get': {
		/** ID or reference number of the key result */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'keyResults.list': {
		/** ID or reference number of the goal. Limits the list to key results in that goal. */
		goal_id?: string;
		/** ID or reference prefix of the workspace. Limits the list to key results in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'reference_num'
			| 'name'
			| 'position'
			| 'progress'
			| 'target_metric'
			| 'starting_metric'
			| 'current_metric'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'reference_num'
			| 'name'
			| 'position'
			| 'progress'
			| 'target_metric'
			| 'starting_metric'
			| 'current_metric'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			progress?: string;
			target_metric?: string;
			starting_metric?: string;
			current_metric?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			progress?: string;
			target_metric?: string;
			starting_metric?: string;
			current_metric?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			reference_num?: string;
			name?: string;
			target_metric?: string;
			starting_metric?: string;
			current_metric?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			reference_num?: string;
			name?: string;
			target_metric?: string;
			starting_metric?: string;
			current_metric?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			progress?: string;
			target_metric?: string;
			starting_metric?: string;
			current_metric?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			progress?: string;
			target_metric?: string;
			starting_metric?: string;
			current_metric?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			progress?: string;
			target_metric?: string;
			starting_metric?: string;
			current_metric?: string;
			created_at?: string;
			updated_at?: string;
			status?: string;
			assigned_to_user?: string;
			description?: string;
			goal?: string;
			comments?: string;
			watchers?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			progress?: string;
			target_metric?: string;
			starting_metric?: string;
			current_metric?: string;
			created_at?: string;
			updated_at?: string;
			status?: string;
			assigned_to_user?: string;
			description?: string;
			goal?: string;
			comments?: string;
			watchers?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			position?: string;
			progress?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			position?: string;
			progress?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			position?: string;
			progress?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			position?: string;
			progress?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			position?: string;
			progress?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'keyResults.update': {
		/** ID or reference number of the key result */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Progress completed for the record. */
			progress?: number;
			/** Target value of the key result's metric. */
			target_metric?: string;
			/** Starting value of the key result's metric. */
			starting_metric?: string;
			/** Current value of the key result's metric. */
			current_metric?: string;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
		};
	};
	'keyResults.updateWithPut': {
		/** ID or reference number of the key result */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Progress completed for the record. */
			progress?: number;
			/** Target value of the key result's metric. */
			target_metric?: string;
			/** Starting value of the key result's metric. */
			starting_metric?: string;
			/** Current value of the key result's metric. */
			current_metric?: string;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
		};
	};
	'keyResults.workflowStatusTimes.create': {
		/** KeyResultId identifier */
		key_result_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		workflow_status_time?: {
			started_at?: string;
			ended_at?: string;
		};
	};
	'keyResults.workflowStatusTimes.list': {
		/** KeyResultId identifier */
		key_result_id: string;
		page?: string;
		per_page?: string;
	};
	'knowledgeBases.get': {
		/** Id identifier */
		id: string;
	};
	'knowledgeBases.pages.get': {
		/** KnowledgeBaseId identifier */
		knowledge_base_id: string;
		/** Id identifier */
		id: string;
	};
	'knowledgeBases.pages.list': {
		/** KnowledgeBaseId identifier */
		knowledge_base_id: string;
		page?: string;
		per_page?: string;
		q?: string;
	};
	'masterFeatures.workflowStatusTimes.create': {
		/** MasterFeatureId identifier */
		master_feature_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		workflow_status_time?: {
			started_at?: string;
			ended_at?: string;
		};
	};
	'masterFeatures.workflowStatusTimes.list': {
		/** MasterFeatureId identifier */
		master_feature_id: string;
		page?: string;
		per_page?: string;
	};
	'me.assigned.get': {
		record_type?: string;
		page?: string;
		per_page?: string;
	};
	'me.tasks.list': {
		page?: string;
		per_page?: string;
	};
	'notes.attachments.create': {
		/** NoteId identifier */
		note_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		/** File to upload */
		'attachment[data]'?: FileInput;
	};
	'pages.comments.create': {
		/** PageId identifier */
		page_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		comment?: {
			body?: string;
		};
	};
	'pages.comments.list': {
		/** PageId identifier */
		page_id: string;
		page?: string;
		per_page?: string;
	};
	'pages.delete': {
		/** Id identifier */
		id: string;
	};
	'pages.get': {
		/** Id identifier */
		id: string;
	};
	'pages.publish.create': {
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
	};
	'pages.unpublish.create': {
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
	};
	'pages.updateWithPut': {
		/** Id identifier */
		id: string;
		page?: {
			name?: string;
			description_attributes?: {
				body?: string;
				table_of_contents_enabled?: boolean;
			};
		};
	};
	'pages.workflowStatusTimes.create': {
		/** PageId identifier */
		page_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		workflow_status_time?: {
			started_at?: string;
			ended_at?: string;
		};
	};
	'pages.workflowStatusTimes.list': {
		/** PageId identifier */
		page_id: string;
		page?: string;
		per_page?: string;
	};
	'paidSeatGroups.list': Record<string, never>;
	'paidSeatGroups.modifyUser.create': {
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		name?: string;
		capacity?: number;
	};
	'paidSeatGroups.updateWithPut': {
		/** Id identifier */
		id: string;
		name?: string;
		capacity?: number;
	};
	'personas.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Occupation of the persona. */
			occupation?: string;
			/** Quote from the persona. */
			quote?: string;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** ID of the workspace that contains the record. */
			project_id: string;
		};
	};
	'personas.delete': {
		/** ID or reference number of the persona */
		id: string;
	};
	'personas.get': {
		/** ID or reference number of the persona */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'personas.list': {
		/** ID or reference prefix of the workspace. Limits the list to personas in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'color'
			| 'occupation'
			| 'quote';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'color'
			| 'occupation'
			| 'quote';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			occupation?: string;
			quote?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			occupation?: string;
			quote?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
			occupation?: string;
			quote?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
			occupation?: string;
			quote?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			occupation?: string;
			quote?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			occupation?: string;
			quote?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			occupation?: string;
			quote?: string;
			project?: string;
			comments?: string;
			watchers?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			occupation?: string;
			quote?: string;
			project?: string;
			comments?: string;
			watchers?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'personas.update': {
		/** ID or reference number of the persona */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Occupation of the persona. */
			occupation?: string;
			/** Quote from the persona. */
			quote?: string;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'personas.updateWithPut': {
		/** ID or reference number of the persona */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** Occupation of the persona. */
			occupation?: string;
			/** Quote from the persona. */
			quote?: string;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'portalComments.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** HTML body of the portal comment. */
			body: string;
			/** Who can see the portal comment in ideas portals. Defaults to public. Cannot be set on a reply; replies inherit the visibility of their parent comment. */
			visibility?:
				| 'public'
				| 'employee_or_creator'
				| 'employee_or_idea_creator';
			/** Whether the portal comment is marked as spam. */
			spam?: boolean;
			/** ID of the idea the portal comment belongs to. */
			idea_id: string;
			/** ID of the top-level portal comment being replied to. */
			parent_id?: string;
		};
	};
	'portalComments.delete': {
		/** ID of the portal comment */
		id: string;
	};
	'portalComments.get': {
		/** ID of the portal comment */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'portalComments.list': {
		/** ID or reference number of the idea. Limits the list to portal comments in that idea. */
		idea_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'visibility' | 'spam' | 'created_at' | 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'visibility' | 'spam' | 'created_at' | 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			body?: string;
			visibility?: string;
			spam?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			body?: string;
			visibility?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			body?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			body?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			body?: string;
			visibility?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			body?: string;
			visibility?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			body?: string;
			visibility?: string;
			created_at?: string;
			updated_at?: string;
			idea?: string;
			commenter?: string;
			parent?: string;
			submitted_idea_portal?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			body?: string;
			visibility?: string;
			created_at?: string;
			updated_at?: string;
			idea?: string;
			commenter?: string;
			parent?: string;
			submitted_idea_portal?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'portalComments.update': {
		/** ID of the portal comment */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** HTML body of the portal comment. */
			body?: string;
			/** Who can see the portal comment in ideas portals. Defaults to public. Cannot be set on a reply; replies inherit the visibility of their parent comment. */
			visibility?:
				| 'public'
				| 'employee_or_creator'
				| 'employee_or_idea_creator';
			/** Whether the portal comment is marked as spam. */
			spam?: boolean;
		};
	};
	'portalComments.updateWithPut': {
		/** ID of the portal comment */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** HTML body of the portal comment. */
			body?: string;
			/** Who can see the portal comment in ideas portals. Defaults to public. Cannot be set on a reply; replies inherit the visibility of their parent comment. */
			visibility?:
				| 'public'
				| 'employee_or_creator'
				| 'employee_or_idea_creator';
			/** Whether the portal comment is marked as spam. */
			spam?: boolean;
		};
	};
	'portalUsers.get': {
		/** ID of the portal user */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'portalUsers.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'enabled'
			| 'verified'
			| 'unsubscribed'
			| 'permission'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'enabled'
			| 'verified'
			| 'unsubscribed'
			| 'permission'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			enabled?: string;
			verified?: string;
			unsubscribed?: string;
			permission?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			permission?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			permission?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			permission?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			permission?: string;
			created_at?: string;
			updated_at?: string;
			idea_portal?: string;
			idea_user?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			permission?: string;
			created_at?: string;
			updated_at?: string;
			idea_portal?: string;
			idea_user?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'products.capacityInvestments.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.comments.list': {
		/** ProjectId identifier */
		project_id: string;
		page?: string;
		per_page?: string;
		fields?: string;
	};
	'products.competitors.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		competitor?: {
			name?: string;
		};
	};
	'products.competitors.delete': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
	};
	'products.competitors.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.competitors.updateWithPut': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
		competitor?: {
			name?: string;
		};
	};
	'products.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		product?: {
			name?: string;
			description?: string;
			prefix?: string;
		};
	};
	'products.creativeBriefs.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		creative_brief?: {
			name?: string;
		};
	};
	'products.creativeBriefs.delete': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
	};
	'products.creativeBriefs.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.creativeBriefs.updateWithPut': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
		creative_brief?: {
			name?: string;
		};
	};
	'products.customObjectsRecords.create': {
		/** ProductId identifier */
		product_id: string;
		/** Key identifier */
		key: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		custom_object_record?: {
			custom_fields?: {
				name?: string;
				website?: string;
			};
		};
	};
	'products.customObjectsRecords.list': {
		/** ProductId identifier */
		product_id: string;
		/** Key identifier */
		key: string;
		page?: string;
		per_page?: string;
	};
	'products.epics.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		epic?: {
			name?: string;
			description?: string;
		};
	};
	'products.epics.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.features.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.get': {
		/** Id identifier */
		id: string;
		fields?: string;
	};
	'products.goals.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		goal?: {
			description?: string;
			workflow_status?: string;
		};
	};
	'products.goals.delete': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
	};
	'products.goals.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.goals.updateWithPut': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
		goal?: {
			description?: string;
			workflow_status?: string;
		};
	};
	'products.ideaCategories.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		idea_category?: {
			name?: string;
			parent_id?: number;
		};
	};
	'products.ideaCategories.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.ideaPortals.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		idea_portal_ids?: Array<string>;
	};
	'products.ideaPortals.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.ideaPortals.updateWithPut': {
		/** ProductId identifier */
		product_id: string;
		idea_portal_ids?: Array<string>;
	};
	'products.ideas.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		promotable_type?: string;
		release_id?: number;
	};
	'products.ideas.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
		q?: string;
		workflow_status?: string;
		assigned_to_user?: string;
		tag?: string;
		user_id?: string;
		spam?: string;
		created_since?: string;
		created_before?: string;
		updated_since?: string;
		sort?: string;
		fields?: string;
	};
	'products.initiatives.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		initiative?: {
			name?: string;
		};
	};
	'products.initiatives.delete': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
	};
	'products.initiatives.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.initiatives.updateWithPut': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
		initiative?: {
			name?: string;
		};
	};
	'products.integrations.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		integration?: {
			enabled?: boolean;
		};
	};
	'products.integrations.get': {
		/** ProductId identifier */
		product_id: string;
		/** IntegrationId identifier */
		integration_id: string;
	};
	'products.integrations.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.integrations.updateWithPut': {
		/** ProductId identifier */
		product_id: string;
		/** IntegrationId identifier */
		integration_id: string;
		integration?: {
			enabled?: boolean;
		};
	};
	'products.list': {
		page?: string;
		per_page?: string;
		include_teams?: string;
		with_idea_portals?: string;
	};
	'products.pages.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		page?: {
			name?: string;
			description_attributes?: {
				body?: string;
				table_of_contents_enabled?: boolean;
			};
		};
	};
	'products.pages.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.personas.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		persona?: {
			name?: string;
		};
	};
	'products.personas.delete': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
	};
	'products.personas.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.personas.updateWithPut': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
		persona?: {
			name?: string;
		};
	};
	'products.releases.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		release?: {
			initiatives?: Array<AhaJsonValue>;
			parent_id?: number;
		};
	};
	'products.releases.delete': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
	};
	'products.releases.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.releases.updateWithPut': {
		/** ProductId identifier */
		product_id: string;
		/** Id identifier */
		id: string;
		release?: {
			initiatives?: Array<AhaJsonValue>;
			parent_id?: number;
		};
	};
	'products.rollUpReleases.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		roll_up_release?: {
			project_ids?: Array<string>;
		};
	};
	'products.rollUpReleases.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.tasks.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.teams.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		team?: {
			automatically_calculate_team_members_count?: boolean;
		};
	};
	'products.teams.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.updateWithPut': {
		/** Id identifier */
		id: string;
		requirement?: {
			custom_object_links?: {
				customers?: Array<string>;
			};
		};
	};
	'products.users.create': {
		/** ProductId identifier */
		product_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		user?: {
			first_name?: string;
			enabled?: boolean;
		};
	};
	'products.users.list': {
		/** ProductId identifier */
		product_id: string;
		page?: string;
		per_page?: string;
	};
	'products.workflows.list': {
		/** ProductId identifier */
		product_id: string;
	};
	'programIncrements.get': {
		/** ID or reference number of the program increment */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'programIncrements.list': {
		/** ID or reference prefix of the workspace. Limits the list to program increments in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'start_date'
			| 'end_date'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'start_date'
			| 'end_date'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			start_date?: string;
			end_date?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			start_date?: string;
			end_date?: string;
			created_at?: string;
			updated_at?: string;
			project?: string;
			status?: string;
			owner?: string;
			description?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			start_date?: string;
			end_date?: string;
			created_at?: string;
			updated_at?: string;
			project?: string;
			status?: string;
			owner?: string;
			description?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			start_date?: string;
			end_date?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			start_date?: string;
			end_date?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			start_date?: string;
			end_date?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			start_date?: string;
			end_date?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			start_date?: string;
			end_date?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'projects.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name: string;
			/** Reference prefix of the project. */
			reference_prefix: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			/** HTML description of the record. */
			description?: string;
			/** ID of the parent associated with the project. */
			parent_id?: string;
		};
	};
	'projects.get': {
		/** ID or reference prefix of the workspace */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'projects.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_prefix'
			| 'type'
			| 'line'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_prefix'
			| 'type'
			| 'line'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_prefix?: string;
			type?: string;
			line?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_prefix?: string;
			type?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_prefix?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_prefix?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_prefix?: string;
			type?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_prefix?: string;
			type?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_prefix?: string;
			type?: string;
			created_at?: string;
			updated_at?: string;
			watchers?: string;
			description?: string;
			parent?: string;
			children?: string;
			idea_portals?: string;
			personas?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_prefix?: string;
			type?: string;
			created_at?: string;
			updated_at?: string;
			watchers?: string;
			description?: string;
			parent?: string;
			children?: string;
			idea_portals?: string;
			personas?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'projects.update': {
		/** ID or reference prefix of the workspace */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Reference prefix of the project. */
			reference_prefix?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			/** HTML description of the record. */
			description?: string;
			/** ID of the parent associated with the project. */
			parent_id?: string;
		};
	};
	'projects.updateWithPut': {
		/** ID or reference prefix of the workspace */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Reference prefix of the project. */
			reference_prefix?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			/** HTML description of the record. */
			description?: string;
			/** ID of the parent associated with the project. */
			parent_id?: string;
		};
	};
	'recordLinks.delete': {
		/** Id identifier */
		id: string;
	};
	'recordLinks.get': {
		/** Id identifier */
		id: string;
	};
	'recordType.recordLinks.create': {
		/** RecordType identifier */
		record_type: string;
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		record_link?: {
			record_type?: string;
			record_id?: number;
			link_type?: number;
		};
	};
	'releasePhases.comments.create': {
		/** ReleasePhaseId identifier */
		release_phase_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		comment?: {
			body?: string;
		};
	};
	'releasePhases.comments.list': {
		/** ReleasePhaseId identifier */
		release_phase_id: string;
		page?: string;
		per_page?: string;
	};
	'releasePhases.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Type of the release phase. */
			type: 'milestone' | 'phase';
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** How progress is calculated for the release phase. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents';
			/** How start and end dates are calculated for the release phase. */
			duration_source?: 'manual' | 'from_features';
			/** Progress completed for the record. */
			progress?: number;
			/** HTML description of the record. */
			description?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** ID of the release associated with the record. */
			release_id: string;
		};
	};
	'releasePhases.delete': {
		/** ID or reference number of the release phase */
		id: string;
	};
	'releasePhases.get': {
		/** ID or reference number of the release phase */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'releasePhases.list': {
		/** ID or reference number of the release. Limits the list to release phases in that release. */
		release_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'type'
			| 'position'
			| 'color'
			| 'progress';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'type'
			| 'position'
			| 'color'
			| 'progress';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			type?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			type?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
			description?: string;
			release?: string;
			features?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			type?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
			description?: string;
			release?: string;
			features?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			progress?: string;
		};
	};
	'releasePhases.update': {
		/** ID or reference number of the release phase */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Type of the release phase. */
			type?: 'milestone' | 'phase';
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** How progress is calculated for the release phase. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents';
			/** How start and end dates are calculated for the release phase. */
			duration_source?: 'manual' | 'from_features';
			/** Progress completed for the record. */
			progress?: number;
			/** HTML description of the record. */
			description?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'releasePhases.updateWithPut': {
		/** ID or reference number of the release phase */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Type of the release phase. */
			type?: 'milestone' | 'phase';
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Color assigned to the record as a hex value. */
			color?: string;
			/** How progress is calculated for the release phase. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents';
			/** How start and end dates are calculated for the release phase. */
			duration_source?: 'manual' | 'from_features';
			/** Progress completed for the record. */
			progress?: number;
			/** HTML description of the record. */
			description?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'releases.comments.create': {
		/** ReleaseId identifier */
		release_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		comment?: {
			body?: string;
		};
	};
	'releases.comments.list': {
		/** ReleaseId identifier */
		release_id: string;
		page?: string;
		per_page?: string;
	};
	'releases.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Release date of the release. */
			release_date?: string;
			/** Date when the release was released. */
			released_on?: string;
			/** Date when development of the release started. */
			development_started_on?: string;
			/** External release date of the release. */
			external_release_date?: string;
			/** Precision of the external release date. */
			external_date_resolution?:
				| 'sync'
				| 'exact'
				| 'week'
				| 'month'
				| 'quarter'
				| 'half'
				| 'year';
			/** Whether the release is a parking lot. */
			parking_lot?: boolean;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the release. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_release_phases'
				| 'from_release_phases_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents'
				| 'from_remaining_estimate'
				| 'from_remaining_estimate_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents'
				| 'from_epics'
				| 'from_epics_with_dependents'
				| 'from_sub_releases';
			/** How start and end dates are calculated for the release. */
			duration_source?:
				| 'manual'
				| 'from_release_phases_features'
				| 'from_sub_releases';
			/** Progress completed for the record. */
			progress?: number;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the owner associated with the release. */
			owner_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the parent associated with the release. */
			parent_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
			/** Type of the release. */
			type?: 'release' | 'rollup_release';
			/** ID of the workspace that contains the record. */
			project_id: string;
		};
	};
	'releases.delete': {
		/** ID or reference number of the release */
		id: string;
	};
	'releases.duplicate.create': {
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
	};
	'releases.epics.create': {
		/** ReleaseId identifier */
		release_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		epic?: {
			name?: string;
			description?: string;
		};
	};
	'releases.epics.list': {
		/** ReleaseId identifier */
		release_id: string;
		page?: string;
		per_page?: string;
	};
	'releases.features.create': {
		/** ReleaseId identifier */
		release_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		feature?: {
			name?: string;
			workflow_kind?: string;
			workflow_status?: {
				name?: string;
			};
			description?: string;
			assigned_to_user?: {
				email?: string;
			};
		};
	};
	'releases.features.list': {
		/** ReleaseId identifier */
		release_id: string;
		page?: string;
		per_page?: string;
	};
	'releases.fieldsValue.list': {
		/** FieldName identifier */
		field_name: string;
		/** FieldValue identifier */
		field_value: string;
		page?: string;
		per_page?: string;
	};
	'releases.get': {
		/** ID or reference number of the release */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'releases.list': {
		/** ID or reference prefix of the workspace. Limits the list to releases in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'type'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'release_date'
			| 'released_on'
			| 'development_started_on'
			| 'external_release_date'
			| 'external_date_resolution'
			| 'parking_lot'
			| 'position'
			| 'progress';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'type'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'release_date'
			| 'released_on'
			| 'development_started_on'
			| 'external_release_date'
			| 'external_date_resolution'
			| 'parking_lot'
			| 'position'
			| 'progress';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			release_date?: string;
			released_on?: string;
			development_started_on?: string;
			external_release_date?: string;
			external_date_resolution?: string;
			parking_lot?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			external_date_resolution?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			external_date_resolution?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			external_date_resolution?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			release_date?: string;
			released_on?: string;
			development_started_on?: string;
			external_release_date?: string;
			external_date_resolution?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
			status?: string;
			owner?: string;
			description?: string;
			project?: string;
			parent?: string;
			features?: string;
			release_phases?: string;
			children?: string;
			comments?: string;
			watchers?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			release_date?: string;
			released_on?: string;
			development_started_on?: string;
			external_release_date?: string;
			external_date_resolution?: string;
			position?: string;
			progress_source?: string;
			progress?: string;
			status?: string;
			owner?: string;
			description?: string;
			project?: string;
			parent?: string;
			features?: string;
			release_phases?: string;
			children?: string;
			comments?: string;
			watchers?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			release_date?: string;
			released_on?: string;
			development_started_on?: string;
			external_release_date?: string;
			position?: string;
			progress?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			release_date?: string;
			released_on?: string;
			development_started_on?: string;
			external_release_date?: string;
			position?: string;
			progress?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			release_date?: string;
			released_on?: string;
			development_started_on?: string;
			external_release_date?: string;
			position?: string;
			progress?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			release_date?: string;
			released_on?: string;
			development_started_on?: string;
			external_release_date?: string;
			position?: string;
			progress?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			release_date?: string;
			released_on?: string;
			development_started_on?: string;
			external_release_date?: string;
			position?: string;
			progress?: string;
		};
	};
	'releases.releasePhases.list': {
		/** Id identifier */
		id: string;
		page?: string;
		per_page?: string;
	};
	'releases.releases.list': {
		/** ReleaseId identifier */
		release_id: string;
		page?: string;
		per_page?: string;
	};
	'releases.tasks.list': {
		/** ReleaseId identifier */
		release_id: string;
		page?: string;
		per_page?: string;
	};
	'releases.update': {
		/** ID or reference number of the release */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Release date of the release. */
			release_date?: string;
			/** Date when the release was released. */
			released_on?: string;
			/** Date when development of the release started. */
			development_started_on?: string;
			/** External release date of the release. */
			external_release_date?: string;
			/** Precision of the external release date. */
			external_date_resolution?:
				| 'sync'
				| 'exact'
				| 'week'
				| 'month'
				| 'quarter'
				| 'half'
				| 'year';
			/** Whether the release is a parking lot. */
			parking_lot?: boolean;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the release. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_release_phases'
				| 'from_release_phases_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents'
				| 'from_remaining_estimate'
				| 'from_remaining_estimate_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents'
				| 'from_epics'
				| 'from_epics_with_dependents'
				| 'from_sub_releases';
			/** How start and end dates are calculated for the release. */
			duration_source?:
				| 'manual'
				| 'from_release_phases_features'
				| 'from_sub_releases';
			/** Progress completed for the record. */
			progress?: number;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the owner associated with the release. */
			owner_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the parent associated with the release. */
			parent_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
		};
	};
	'releases.updateWithPut': {
		/** ID or reference number of the release */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Release date of the release. */
			release_date?: string;
			/** Date when the release was released. */
			released_on?: string;
			/** Date when development of the release started. */
			development_started_on?: string;
			/** External release date of the release. */
			external_release_date?: string;
			/** Precision of the external release date. */
			external_date_resolution?:
				| 'sync'
				| 'exact'
				| 'week'
				| 'month'
				| 'quarter'
				| 'half'
				| 'year';
			/** Whether the release is a parking lot. */
			parking_lot?: boolean;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** How progress is calculated for the release. */
			progress_source?:
				| 'manual'
				| 'from_features'
				| 'from_features_with_dependents'
				| 'from_release_phases'
				| 'from_release_phases_with_dependents'
				| 'from_todos'
				| 'from_todos_with_dependents'
				| 'from_remaining_estimate'
				| 'from_remaining_estimate_with_dependents'
				| 'from_features_completed'
				| 'from_features_completed_with_dependents'
				| 'from_epics'
				| 'from_epics_with_dependents'
				| 'from_sub_releases';
			/** How start and end dates are calculated for the release. */
			duration_source?:
				| 'manual'
				| 'from_release_phases_features'
				| 'from_sub_releases';
			/** Progress completed for the record. */
			progress?: number;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the owner associated with the release. */
			owner_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the parent associated with the release. */
			parent_id?: string;
			custom_fields?: AhaV3CustomFieldsInputInput;
			/** Users watching the record for update notifications. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			watchers?: Array<AhaV3WatcherItemInputInput>;
		};
	};
	'releases.workflowStatusTimes.create': {
		/** ReleaseId identifier */
		release_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		workflow_status_time?: {
			started_at?: string;
			ended_at?: string;
		};
	};
	'releases.workflowStatusTimes.list': {
		/** ReleaseId identifier */
		release_id: string;
		page?: string;
		per_page?: string;
	};
	'requirements.comments.create': {
		/** RequirementId identifier */
		requirement_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		comment?: {
			body?: string;
		};
	};
	'requirements.comments.list': {
		/** RequirementId identifier */
		requirement_id: string;
		page?: string;
		per_page?: string;
	};
	'requirements.convertToFeature': {
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
	};
	'requirements.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the feature associated with the requirement. */
			feature_id: string;
			/** ID of the iteration associated with the record. */
			iteration_id?: string;
			/** ID of the user who created the record. */
			created_by_user_id?: string;
			/** ID of the team assigned to the record. */
			team_id?: string;
			/** ID of the team status assigned to the record. */
			team_status_id?: string;
			/** ID of the program increment associated with the record. */
			program_increment_id?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Tags associated with the requirement. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			tags?: Array<AhaV3TagItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'requirements.delete': {
		/** ID or reference number of the requirement */
		id: string;
	};
	'requirements.fieldsValue.list': {
		/** FieldName identifier */
		field_name: string;
		/** FieldValue identifier */
		field_value: string;
		page?: string;
		per_page?: string;
	};
	'requirements.get': {
		/** ID or reference number of the requirement */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'requirements.list': {
		/** ID or reference number of the feature. Limits the list to requirements in that feature. */
		feature_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'position'
			| 'initial_estimate'
			| 'detailed_estimate'
			| 'remaining_estimate'
			| 'work_done';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'created_at'
			| 'updated_at'
			| 'start_date'
			| 'end_date'
			| 'position'
			| 'initial_estimate'
			| 'detailed_estimate'
			| 'remaining_estimate'
			| 'work_done';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			status?: string;
			assigned_to_user?: string;
			description?: string;
			feature?: string;
			iteration?: string;
			created_by_user?: string;
			team?: string;
			team_status?: string;
			program_increment?: string;
			time_code?: string;
			tags?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
			status?: string;
			assigned_to_user?: string;
			description?: string;
			feature?: string;
			iteration?: string;
			created_by_user?: string;
			team?: string;
			team_status?: string;
			program_increment?: string;
			time_code?: string;
			tags?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			start_date?: string;
			end_date?: string;
			position?: string;
			initial_estimate?: string;
			detailed_estimate?: string;
			remaining_estimate?: string;
			work_done?: string;
		};
	};
	'requirements.tasks.list': {
		/** RequirementId identifier */
		requirement_id: string;
		page?: string;
		per_page?: string;
	};
	'requirements.timeTrackingEvents.create': {
		/** RequirementId identifier */
		requirement_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		time_tracking_event?: {
			user_id?: number;
			work_done_text?: string;
		};
	};
	'requirements.update': {
		/** ID or reference number of the requirement */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the feature associated with the requirement. */
			feature_id?: string;
			/** ID of the iteration associated with the record. */
			iteration_id?: string;
			/** ID of the user who created the record. */
			created_by_user_id?: string;
			/** ID of the team assigned to the record. */
			team_id?: string;
			/** ID of the team status assigned to the record. */
			team_status_id?: string;
			/** ID of the program increment associated with the record. */
			program_increment_id?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Tags associated with the requirement. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			tags?: Array<AhaV3TagItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'requirements.updateWithPut': {
		/** ID or reference number of the requirement */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Start date of the record. */
			start_date?: string;
			/** End date of the record. */
			end_date?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** Initial work estimate for the record. */
			initial_estimate?: number;
			/** Detailed work estimate for the record. */
			detailed_estimate?: number;
			/** Remaining work estimate for the record. */
			remaining_estimate?: number;
			/** Work completed for the record. */
			work_done?: number;
			/** Manual delivery risk flag comment. Set to a string value to flag the record (including an empty string). Set to null to clear the flag. */
			manual_risk_comment?: string | null;
			/** ID of the status assigned to the record. */
			status_id?: string;
			/** ID of the user assigned to the record. */
			assigned_to_user_id?: string;
			/** HTML description of the record. */
			description?: string;
			/** ID of the feature associated with the requirement. */
			feature_id?: string;
			/** ID of the iteration associated with the record. */
			iteration_id?: string;
			/** ID of the user who created the record. */
			created_by_user_id?: string;
			/** ID of the team assigned to the record. */
			team_id?: string;
			/** ID of the team status assigned to the record. */
			team_status_id?: string;
			/** ID of the program increment associated with the record. */
			program_increment_id?: string;
			/** ID of the time code assigned to the record. only available when timesheets are enabled for the account. */
			time_code_id?: string;
			/** Tags associated with the requirement. Items are merged into the existing collection: each item adds a record, or removes it with `_destroy: true`. Records not listed are left unchanged, and an empty array changes nothing. */
			tags?: Array<AhaV3TagItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'requirements.workflowStatusTimes.create': {
		/** RequirementId identifier */
		requirement_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		workflow_status_time?: {
			started_at?: string;
			ended_at?: string;
		};
	};
	'requirements.workflowStatusTimes.list': {
		/** RequirementId identifier */
		requirement_id: string;
		page?: string;
		per_page?: string;
	};
	'rollUpReleases.get': {
		/** Id identifier */
		id: string;
	};
	'rollUpReleases.updateWithPut': {
		/** Id identifier */
		id: string;
		roll_up_release?: {
			project_ids?: Array<string>;
		};
	};
	'schedulableChanges.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		team_membership_id?: number;
		team_membership?: {
			schedule?: {
				hours_per_day?: number;
				story_points_per_day?: number;
				monday?: boolean;
				tuesday?: boolean;
				wednesday?: boolean;
				thursday?: boolean;
				friday?: boolean;
				saturday?: boolean;
				sunday?: boolean;
			};
		};
	};
	'schedulableChanges.delete': {
		/** Id identifier */
		id: string;
		team_membership_id?: number;
		team_membership?: {
			schedule?: {
				hours_per_day?: number;
				story_points_per_day?: number;
				monday?: boolean;
				tuesday?: boolean;
				wednesday?: boolean;
				thursday?: boolean;
				friday?: boolean;
				saturday?: boolean;
				sunday?: boolean;
			};
		};
	};
	'schedulableChanges.list': {
		page?: string;
		per_page?: string;
	};
	'schedulableChanges.updateTeamMemberships.updateWithPut': {
		/** SchedulableChangeId identifier */
		schedulable_change_id: string;
		team_membership_id?: number;
		team_membership?: {
			schedule?: {
				hours_per_day?: number;
				story_points_per_day?: number;
				monday?: boolean;
				tuesday?: boolean;
				wednesday?: boolean;
				thursday?: boolean;
				friday?: boolean;
				saturday?: boolean;
				sunday?: boolean;
			};
		};
	};
	'schedulableChanges.updateWithPut': {
		/** Id identifier */
		id: string;
		team_membership_id?: number;
		team_membership?: {
			schedule?: {
				hours_per_day?: number;
				story_points_per_day?: number;
				monday?: boolean;
				tuesday?: boolean;
				wednesday?: boolean;
				thursday?: boolean;
				friday?: boolean;
				saturday?: boolean;
				sunday?: boolean;
			};
		};
	};
	'schedules.list': {
		page?: string;
		per_page?: string;
		fields?: string;
	};
	'screenDefinitions.get': {
		/** Id identifier */
		id: string;
	};
	'screenDefinitions.list': {
		page?: string;
		per_page?: string;
	};
	'strategyModels.get': {
		/** ID or reference number of the strategic model */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'strategyModels.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'reference_num'
			| 'name'
			| 'position'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'reference_num'
			| 'name'
			| 'position'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			reference_num?: string;
			name?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			reference_num?: string;
			name?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
			project?: string;
			time_frame?: string;
			description?: string;
			watchers?: string;
			components?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
			project?: string;
			time_frame?: string;
			description?: string;
			watchers?: string;
			components?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'strategyPositions.get': {
		/** ID or reference number of the positioning */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'strategyPositions.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'reference_num'
			| 'name'
			| 'position'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'reference_num'
			| 'name'
			| 'position'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			reference_num?: string;
			name?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			reference_num?: string;
			name?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
			project?: string;
			time_frame?: string;
			description?: string;
			watchers?: string;
			components?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			reference_num?: string;
			name?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
			project?: string;
			time_frame?: string;
			description?: string;
			watchers?: string;
			components?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'strategyVisionComponents.get': {
		/** ID of the strategy vision component */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'strategyVisionComponents.list': {
		/** ID of the strategy vision. Limits the list to strategy vision components in that strategy vision. */
		strategy_vision_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'name' | 'title' | 'position';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'name' | 'title' | 'position';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			title?: string;
			position?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			title?: string;
			position?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			title?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			title?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			title?: string;
			position?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			title?: string;
			position?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			title?: string;
			position?: string;
			description?: string;
			strategy_vision?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			title?: string;
			position?: string;
			description?: string;
			strategy_vision?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			position?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			position?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			position?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			position?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			position?: string;
		};
	};
	'strategyVisions.get': {
		/** ID of the strategy vision */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'strategyVisions.list': {
		/** ID or reference prefix of the workspace. Limits the list to strategy visions in that workspace. */
		project_id?: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'created_at' | 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'created_at' | 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			project?: string;
			description?: string;
			components?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
			project?: string;
			description?: string;
			components?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'tags.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name: string;
			/** Type of the tag. research requires Aha! Discovery. */
			type?: 'general' | 'research';
			/** Color assigned to the record as a hex value. */
			color?: string;
		};
	};
	'tags.delete': {
		/** ID of the tag */
		id: string;
	};
	'tags.get': {
		/** ID of the tag */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'tags.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'name' | 'type';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'name' | 'type';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			type?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			type?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			type?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			type?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			type?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			type?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
		};
	};
	'tags.update': {
		/** ID of the tag */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Type of the tag. research requires Aha! Discovery. */
			type?: 'general' | 'research';
			/** Color assigned to the record as a hex value. */
			color?: string;
		};
	};
	'tags.updateWithPut': {
		/** ID of the tag */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Type of the tag. research requires Aha! Discovery. */
			type?: 'general' | 'research';
			/** Color assigned to the record as a hex value. */
			color?: string;
		};
	};
	'tasks.attachments.create': {
		/** TaskId identifier */
		task_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		/** File to upload */
		'attachment[data]'?: FileInput;
	};
	'tasks.comments.create': {
		/** TaskId identifier */
		task_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		comment?: {
			body?: string;
		};
	};
	'tasks.comments.list': {
		/** TaskId identifier */
		task_id: string;
		page?: string;
		per_page?: string;
	};
	'tasks.create': {
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Type of the task. */
			type?: 'task' | 'approval' | 'work_request';
			/** HTML description of the record. */
			description?: string;
			/** Due date of the record. */
			due_date?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** ID or reference number of the record. Supply with record_type; set both to null to clear the association. */
			record_id?: string | null;
			/** Record type of the record, as returned by record.type. Supply with record_id. */
			record_type?:
				| 'business_model'
				| 'competitor'
				| 'creative_brief'
				| 'epic'
				| 'feature'
				| 'feedback_campaign'
				| 'idea'
				| 'empathy_session'
				| 'idea_theme'
				| 'poll'
				| 'initiative'
				| 'iteration'
				| 'document'
				| 'vision_component'
				| 'persona'
				| 'program_increment'
				| 'project'
				| 'vision'
				| 'notebook'
				| 'release'
				| 'release_phase'
				| 'requirement'
				| 'goal'
				| 'goals_chart'
				| 'key_result'
				| 'interview'
				| 'study'
				| 'presentation'
				| null;
			/** Provide the assigned record's id and type to add an assignment or update its status. Set _destroy to true to remove it. Omitted assignments remain unchanged. */
			assigned_to?: Array<AhaV3TaskAssignmentItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'tasks.delete': {
		/** ID or reference number of the task */
		id: string;
	};
	'tasks.get': {
		/** ID or reference number of the task */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'tasks.list': {
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'type'
			| 'due_date'
			| 'completed_date'
			| 'position'
			| 'created_at'
			| 'updated_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?:
			| 'id'
			| 'name'
			| 'reference_num'
			| 'type'
			| 'due_date'
			| 'completed_date'
			| 'position'
			| 'created_at'
			| 'updated_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			due_date?: string;
			completed_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			position?: string;
		};
		/** Contains substring (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.contains'?: {
			name?: string;
			reference_num?: string;
		};
		/** Starts with (case-insensitive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.starts_with'?: {
			name?: string;
			reference_num?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			position?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			position?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			due_date?: string;
			completed_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
			project?: string;
			created_by_user?: string;
			record?: string;
			assigned_to?: string;
			comments?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			name?: string;
			reference_num?: string;
			type?: string;
			due_date?: string;
			completed_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
			project?: string;
			created_by_user?: string;
			record?: string;
			assigned_to?: string;
			comments?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			due_date?: string;
			completed_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			due_date?: string;
			completed_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			due_date?: string;
			completed_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			due_date?: string;
			completed_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			due_date?: string;
			completed_date?: string;
			position?: string;
			created_at?: string;
			updated_at?: string;
		};
	};
	'tasks.update': {
		/** ID or reference number of the task */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Type of the task. */
			type?: 'task' | 'approval' | 'work_request';
			/** HTML description of the record. */
			description?: string;
			/** Due date of the record. */
			due_date?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** ID or reference number of the record. Supply with record_type; set both to null to clear the association. */
			record_id?: string | null;
			/** Record type of the record, as returned by record.type. Supply with record_id. */
			record_type?:
				| 'business_model'
				| 'competitor'
				| 'creative_brief'
				| 'epic'
				| 'feature'
				| 'feedback_campaign'
				| 'idea'
				| 'empathy_session'
				| 'idea_theme'
				| 'poll'
				| 'initiative'
				| 'iteration'
				| 'document'
				| 'vision_component'
				| 'persona'
				| 'program_increment'
				| 'project'
				| 'vision'
				| 'notebook'
				| 'release'
				| 'release_phase'
				| 'requirement'
				| 'goal'
				| 'goals_chart'
				| 'key_result'
				| 'interview'
				| 'study'
				| 'presentation'
				| null;
			/** Provide the assigned record's id and type to add an assignment or update its status. Set _destroy to true to remove it. Omitted assignments remain unchanged. */
			assigned_to?: Array<AhaV3TaskAssignmentItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'tasks.updateWithPut': {
		/** ID or reference number of the task */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		record: {
			/** Name of the record. */
			name?: string;
			/** Type of the task. */
			type?: 'task' | 'approval' | 'work_request';
			/** HTML description of the record. */
			description?: string;
			/** Due date of the record. */
			due_date?: string;
			/** Position of the record relative to its siblings. */
			position?: number;
			/** ID or reference number of the record. Supply with record_type; set both to null to clear the association. */
			record_id?: string | null;
			/** Record type of the record, as returned by record.type. Supply with record_id. */
			record_type?:
				| 'business_model'
				| 'competitor'
				| 'creative_brief'
				| 'epic'
				| 'feature'
				| 'feedback_campaign'
				| 'idea'
				| 'empathy_session'
				| 'idea_theme'
				| 'poll'
				| 'initiative'
				| 'iteration'
				| 'document'
				| 'vision_component'
				| 'persona'
				| 'program_increment'
				| 'project'
				| 'vision'
				| 'notebook'
				| 'release'
				| 'release_phase'
				| 'requirement'
				| 'goal'
				| 'goals_chart'
				| 'key_result'
				| 'interview'
				| 'study'
				| 'presentation'
				| null;
			/** Provide the assigned record's id and type to add an assignment or update its status. Set _destroy to true to remove it. Omitted assignments remain unchanged. */
			assigned_to?: Array<AhaV3TaskAssignmentItemInputInput>;
			custom_fields?: AhaV3CustomFieldsInputInput;
		};
	};
	'teamMembers.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		team_member?: {
			first_name?: string;
			last_name?: string;
			email?: string;
		};
	};
	'teamMembers.delete': {
		/** Id identifier */
		id: string;
		team_member?: {
			first_name?: string;
			last_name?: string;
			email?: string;
		};
	};
	'teamMembers.list': {
		page?: string;
		per_page?: string;
	};
	'teams.create': {
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		team?: {
			automatically_calculate_team_members_count?: boolean;
		};
	};
	'teams.delete': {
		/** Id identifier */
		id: string;
		team?: {
			automatically_calculate_team_members_count?: boolean;
		};
	};
	'teams.get': {
		/** Id identifier */
		id: string;
		'{}'?: string;
	};
	'teams.list': {
		page?: string;
		per_page?: string;
		fields?: string;
	};
	'teams.teamMemberships.create': {
		/** TeamId identifier */
		team_id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		team_membership?: {
			user_id?: number;
		};
	};
	'teams.teamMemberships.delete': {
		/** TeamId identifier */
		team_id: string;
		/** Id identifier */
		id: string;
		team_membership?: {
			user_id?: number;
		};
	};
	'teams.teamMemberships.list': {
		/** TeamId identifier */
		team_id: string;
		page?: string;
		per_page?: string;
		fields?: string;
	};
	'teams.updateWithPut': {
		/** Id identifier */
		id: string;
		team?: {
			automatically_calculate_team_members_count?: boolean;
		};
	};
	'timeTrackingEvents.delete': {
		/** Id identifier */
		id: string;
	};
	'usage.assistantUsers.list': {
		page?: string;
		per_page?: string;
		start_at?: string;
		end_at?: string;
	};
	'users.get': {
		/** ID of the user */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'users.list': {
		page?: string;
		per_page?: string;
	};
	'users.productRoles.create': {
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		user?: {
			first_name?: string;
			enabled?: boolean;
		};
	};
	'users.productRoles.delete': {
		/** Id identifier */
		id: string;
		/** ProductId identifier */
		product_id: string;
	};
	'users.productRoles.list': {
		/** Id identifier */
		id: string;
		page?: string;
		per_page?: string;
	};
	'users.tasks.list': {
		/** UserId identifier */
		user_id: string;
		page?: string;
		per_page?: string;
	};
	'users.updateWithPut': {
		/** Id identifier */
		id: string;
		user?: {
			first_name?: string;
			enabled?: boolean;
		};
	};
	'users.userRoles.create': {
		/** Id identifier */
		id: string;
		/** Request suppression of notification emails for record types that support it. */
		disable_mailers?: boolean;
		user?: {
			first_name?: string;
			enabled?: boolean;
		};
	};
	'users.userRoles.delete': {
		/** Id identifier */
		id: string;
		/** ProductId identifier */
		product_id: string;
	};
	'users.userRoles.list': {
		/** Id identifier */
		id: string;
		page?: string;
		per_page?: string;
	};
	'workflowStatusTimes.delete': {
		/** Id identifier */
		id: string;
	};
	'workflowStatusTimes.get': {
		/** ID of the workflow status time */
		id: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
	};
	'workflowStatusTimes.list': {
		/** Type of record whose status history to list. */
		record_type:
			| 'feature'
			| 'epic'
			| 'requirement'
			| 'release'
			| 'initiative'
			| 'goal'
			| 'key_result'
			| 'idea'
			| 'document'
			| 'program_increment';
		/** ID or reference number of the record whose status history to list. */
		record_id: string;
		/** Number of records per page (default 25, max 200) */
		per_page?: number;
		/** Opaque cursor from a previous response to fetch the next page */
		after?: string;
		/** Comma-separated list of fields to include. Use 'default' to include all default fields plus extras. Use dot-notation or brackets for nested fields (e.g., requirements[id,name]). Custom fields: custom_fields.key_name. Collections can only be selected on the top-level resource. */
		fields?: string;
		/** Sort ascending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.asc'?: 'id' | 'started_at' | 'ended_at';
		/** Sort descending by field. See [Pagination](#section/Pagination) for the sorted record limit. */
		'sort.desc'?: 'id' | 'started_at' | 'ended_at';
		/** Equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.eq'?: {
			id?: string;
			started_at?: string;
			ended_at?: string;
		};
		/** Not equals. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_eq'?: {
			id?: string;
		};
		/** In comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.in'?: {
			id?: string;
		};
		/** Not in comma-separated list. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_in'?: {
			id?: string;
		};
		/** Is null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.empty'?: {
			id?: string;
			status?: string;
			started_at?: string;
			ended_at?: string;
		};
		/** Is not null/empty (pass 'true'). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.not_empty'?: {
			id?: string;
			status?: string;
			started_at?: string;
			ended_at?: string;
		};
		/** Greater than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gt'?: {
			id?: string;
			started_at?: string;
			ended_at?: string;
		};
		/** Greater than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.gte'?: {
			id?: string;
			started_at?: string;
			ended_at?: string;
		};
		/** Less than. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lt'?: {
			id?: string;
			started_at?: string;
			ended_at?: string;
		};
		/** Less than or equal. See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.lte'?: {
			id?: string;
			started_at?: string;
			ended_at?: string;
		};
		/** Between two comma-separated values (inclusive). See [Filtering](#section/Filtering) for syntax and sub-attributes. */
		'filter.between'?: {
			id?: string;
			started_at?: string;
			ended_at?: string;
		};
	};
	'workflowStatusTimes.updateWithPut': {
		/** Id identifier */
		id: string;
		workflow_status_time?: {
			started_at?: string;
			ended_at?: string;
		};
	};
	'workflows.get': {
		/** Id identifier */
		id: string;
	};
};

export type AhaOperationOutputs = {
	'account.getCurrent': AhaOutput0V1MeGetResponse;
	'accountBackups.create': AhaOutput0V1AccountbackupsPostResponse;
	'accountBackups.download': FileOutput;
	'accountBackups.get': AhaOutput0V1AccountbackupsGetResponse;
	'accountBackups.list': AhaOutput0V1AccountbackupsGetResponse;
	'annotations.get': {
		record?: AhaOutput0V3Annotation | null;
	};
	'annotations.list': {
		records?: Array<AhaOutput0V3Annotation> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'applications.get': {
		record?: AhaOutput0V3Application | null;
	};
	'applications.list': {
		records?: Array<AhaOutput0V3Application> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'attachments.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'audits.get': AhaOutput0V1AuditsGetResponse;
	'automationActions.create': {
		record?: AhaOutput0V3AutomationAction | null;
	};
	'automationActions.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'automationActions.get': {
		record?: AhaOutput0V3AutomationAction | null;
	};
	'automationActions.list': {
		records?: Array<AhaOutput0V3AutomationAction> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'automationActions.update': {
		record?: AhaOutput0V3AutomationAction | null;
	};
	'automationActions.updateWithPut': {
		record?: AhaOutput0V3AutomationAction | null;
	};
	'automations.automationLogs.list': {
		records?: Array<AhaOutput0V3AutomationMessage> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'automations.create': {
		record?: AhaOutput0V3Automation | null;
	};
	'automations.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'automations.get': {
		record?: AhaOutput0V3Automation | null;
	};
	'automations.list': {
		records?: Array<AhaOutput0V3Automation> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'automations.update': {
		record?: AhaOutput0V3Automation | null;
	};
	'automations.updateWithPut': {
		record?: AhaOutput0V3Automation | null;
	};
	'bookmarks.customPivots.list': AhaOutput0V1CustomreportsGetResponse;
	'businessModelComponents.get': {
		record?: AhaOutput0V3BusinessModelComponent | null;
	};
	'businessModelComponents.list': {
		records?: Array<AhaOutput0V3BusinessModelComponent> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'capacityInvestments.estimateValues.create': AhaOutput0V1CapacityestimatevaluesPostResponse;
	'capacityInvestments.estimateValues.list': AhaOutput0V1CapacityestimatevaluesGetResponse;
	'capacityInvestments.get': AhaOutput0V1CapacityinvestmentsGetResponse;
	'capacityInvestments.updateWithPut': AhaOutput0V1CapacityinvestmentsPutResponse;
	'capacityScenarios.get': AhaOutput0V1CapacityscenariosGetResponse;
	'capacityScenarios.list': AhaOutput0V1CapacityscenariosGetResponse;
	'comments.attachments.create': AhaOutput0V1AttachmentsPostResponse;
	'comments.create': {
		record?: AhaOutput0V3Comment | null;
	};
	'comments.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'comments.get': {
		record?: AhaOutput0V3Comment | null;
	};
	'comments.list': {
		records?: Array<AhaOutput0V3Comment> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'comments.update': {
		record?: AhaOutput0V3Comment | null;
	};
	'comments.updateWithPut': {
		record?: AhaOutput0V3Comment | null;
	};
	'competitors.create': {
		record?: AhaOutput0V3Competitor | null;
	};
	'competitors.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'competitors.get': {
		record?: AhaOutput0V3Competitor | null;
	};
	'competitors.list': {
		records?: Array<AhaOutput0V3Competitor> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'competitors.update': {
		record?: AhaOutput0V3Competitor | null;
	};
	'competitors.updateWithPut': {
		record?: AhaOutput0V3Competitor | null;
	};
	'creativeBriefs.get': AhaOutput0V1CreativebriefsGetResponse;
	'customFieldDefinitions.create': {
		record?: AhaOutput0V3CustomFieldDefinition | null;
	};
	'customFieldDefinitions.customFieldOptions.create': AhaOutput0V1CustomfieldoptionsPostResponse;
	'customFieldDefinitions.customFieldOptions.delete': AhaOutput0V1CustomfieldoptionsDeleteResponse;
	'customFieldDefinitions.customFieldOptions.list': AhaOutput0V1CustomfieldoptionsGetResponse;
	'customFieldDefinitions.customFieldOptions.updateWithPut': AhaOutput0V1CustomfieldoptionsPutResponse;
	'customFieldDefinitions.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'customFieldDefinitions.get': {
		record?: AhaOutput0V3CustomFieldDefinition | null;
	};
	'customFieldDefinitions.list': {
		records?: Array<AhaOutput0V3CustomFieldDefinition> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'customFieldDefinitions.options.list': AhaOutput0V1CustomfieldsGetResponse;
	'customFieldDefinitions.update': {
		record?: AhaOutput0V3CustomFieldDefinition | null;
	};
	'customFieldDefinitions.updateWithPut': {
		record?: AhaOutput0V3CustomFieldDefinition | null;
	};
	'customFieldOptions.create': {
		record?: AhaOutput0V3CustomFieldOption | null;
	};
	'customFieldOptions.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'customFieldOptions.get': {
		record?: AhaOutput0V3CustomFieldOption | null;
	};
	'customFieldOptions.list': {
		records?: Array<AhaOutput0V3CustomFieldOption> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'customFieldOptions.update': {
		record?: AhaOutput0V3CustomFieldOption | null;
	};
	'customFieldOptions.updateWithPut': {
		record?: AhaOutput0V3CustomFieldOption | null;
	};
	'customFieldValues.attachments.create': AhaOutput0V1AttachmentsPostResponse;
	'customFields.attachments.create': AhaOutput0V1AttachmentsPostResponse;
	'customObjectRecords.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'customObjectRecords.get': AhaOutput0V1CustomtablerecordsGetResponse;
	'customObjectRecords.updateWithPut': AhaOutput0V1CustomtablerecordsPutResponse;
	'customTables.create': {
		record?: AhaOutput0V3CustomTable | null;
	};
	'customTables.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'customTables.get': {
		record?: AhaOutput0V3CustomTable | null;
	};
	'customTables.list': {
		records?: Array<AhaOutput0V3CustomTable> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'customTables.records.create': {
		record?: AhaOutput0V3CustomTableRecord | null;
	};
	'customTables.records.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'customTables.records.get': {
		record?: AhaOutput0V3CustomTableRecord | null;
	};
	'customTables.records.list': {
		records?: Array<AhaOutput0V3CustomTableRecord> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'customTables.records.update': {
		record?: AhaOutput0V3CustomTableRecord | null;
	};
	'customTables.records.updateWithPut': {
		record?: AhaOutput0V3CustomTableRecord | null;
	};
	'customTables.update': {
		record?: AhaOutput0V3CustomTable | null;
	};
	'customTables.updateWithPut': {
		record?: AhaOutput0V3CustomTable | null;
	};
	'deletions.list': AhaOutput0V1DeletionsGetResponse;
	'deletions.restore': AhaOutput0V1DeletionsPostResponse;
	'discoveryGroups.create': AhaOutput0V1DiscoverygroupsPostResponse;
	'discoveryGroups.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'discoveryGroups.get': AhaOutput0V1DiscoverygroupsGetResponse;
	'discoveryGroups.list': AhaOutput0V1DiscoverygroupsGetResponse;
	'discoveryGroups.updateWithPut': AhaOutput0V1DiscoverygroupsPutResponse;
	'discoveryInterviews.create': {
		record?: AhaOutput0V3DiscoveryInterview | null;
	};
	'discoveryInterviews.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'discoveryInterviews.get': {
		record?: AhaOutput0V3DiscoveryInterview | null;
	};
	'discoveryInterviews.list': {
		records?: Array<AhaOutput0V3DiscoveryInterview> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'discoveryInterviews.update': {
		record?: AhaOutput0V3DiscoveryInterview | null;
	};
	'discoveryInterviews.updateWithPut': {
		record?: AhaOutput0V3DiscoveryInterview | null;
	};
	'discoveryStudies.create': {
		record?: AhaOutput0V3DiscoveryStudy | null;
	};
	'discoveryStudies.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'discoveryStudies.get': {
		record?: AhaOutput0V3DiscoveryStudy | null;
	};
	'discoveryStudies.list': {
		records?: Array<AhaOutput0V3DiscoveryStudy> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'discoveryStudies.update': {
		record?: AhaOutput0V3DiscoveryStudy | null;
	};
	'discoveryStudies.updateWithPut': {
		record?: AhaOutput0V3DiscoveryStudy | null;
	};
	'documents.get': {
		record?: AhaOutput0V3Document | null;
	};
	'documents.list': {
		records?: Array<AhaOutput0V3Document> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'epics.capacityInvestments.create': AhaOutput0V1CapacityinvestmentsPostResponse;
	'epics.capacityInvestments.list': AhaOutput0V1CapacityinvestmentsGetResponse;
	'epics.comments.create': AhaOutput0V1CommentsPostResponse;
	'epics.comments.list': AhaOutput0V1CommentsGetResponse;
	'epics.create': {
		record?: AhaOutput0V3Epic | null;
	};
	'epics.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'epics.features.list': AhaOutput0V1FeaturesGetResponse;
	'epics.fieldsValue.list': AhaOutput0V1IntegrationfieldsGetResponse;
	'epics.get': {
		record?: AhaOutput0V3Epic | null;
	};
	'epics.integrationsFields.create': AhaOutput0V1IntegrationfieldsPostResponseArrayInteger;
	'epics.list': {
		records?: Array<AhaOutput0V3Epic> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'epics.tasks.list': AhaOutput0V1ToDosGetResponse;
	'epics.update': {
		record?: AhaOutput0V3Epic | null;
	};
	'epics.updateWithPut': {
		record?: AhaOutput0V3Epic | null;
	};
	'epics.workflowStatusTimes.create': AhaOutput0V1WorkflowstatustimesPostResponse;
	'epics.workflowStatusTimes.list': AhaOutput0V1WorkflowstatustimesGetResponse;
	'estimateValues.delete': AhaOutput0V1CapacityestimatevaluesDeleteResponse;
	'estimateValues.updateWithPut': AhaOutput0V1CapacityestimatevaluesPutResponse;
	'features.capacityInvestments.create': AhaOutput0V1CapacityinvestmentsPostResponse;
	'features.capacityInvestments.list': AhaOutput0V1CapacityinvestmentsGetResponse;
	'features.comments.create': AhaOutput0V1CommentsPostResponse;
	'features.comments.list': AhaOutput0V1CommentsGetResponse;
	'features.convertToEpic': AhaOutput0V1FeaturesPostResponse;
	'features.create': {
		record?: AhaOutput0V3Feature | null;
	};
	'features.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'features.fieldsValue.list': AhaOutput0V1IntegrationfieldsGetResponse;
	'features.get': {
		record?: AhaOutput0V3Feature | null;
	};
	'features.integrationsFields.create': AhaOutput0V1IntegrationfieldsPostResponseArrayInteger;
	'features.integrationsFields.get': AhaOutput0V1IntegrationfieldsGetResponse;
	'features.list': {
		records?: Array<AhaOutput0V3Feature> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'features.recordLinks.list': AhaOutput0V1RecordlinksGetResponse;
	'features.requirements.create': AhaOutput0V1RequirementsPostResponse;
	'features.requirements.get': AhaOutput0V1RequirementsGetResponse;
	'features.tasks.list': AhaOutput0V1ToDosGetResponse;
	'features.timeTrackingEvents.create': AhaOutput0V1TimetrackingeventsPostResponse;
	'features.update': {
		record?: AhaOutput0V3Feature | null;
	};
	'features.updateWithPut': {
		record?: AhaOutput0V3Feature | null;
	};
	'features.workflowStatusTimes.create': AhaOutput0V1WorkflowstatustimesPostResponse;
	'features.workflowStatusTimes.list': AhaOutput0V1WorkflowstatustimesGetResponse;
	'goals.comments.create': AhaOutput0V1CommentsPostResponse;
	'goals.comments.list': AhaOutput0V1CommentsGetResponse;
	'goals.create': {
		record?: AhaOutput0V3Goal | null;
	};
	'goals.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'goals.epics.list': AhaOutput0V1EpicsGetResponse;
	'goals.features.list': AhaOutput0V1FeaturesGetResponse;
	'goals.get': {
		record?: AhaOutput0V3Goal | null;
	};
	'goals.initiatives.list': AhaOutput0V1InitiativesGetResponse;
	'goals.keyResults.create': AhaOutput0V1KeyresultsPostResponse;
	'goals.keyResults.list': AhaOutput0V1KeyresultsGetResponse;
	'goals.list': {
		records?: Array<AhaOutput0V3Goal> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'goals.releases.list': AhaOutput0V1ReleasesGetResponse;
	'goals.update': {
		record?: AhaOutput0V3Goal | null;
	};
	'goals.updateWithPut': {
		record?: AhaOutput0V3Goal | null;
	};
	'historicalAudits.create': AhaOutput0V1HistoricalAuditsPostResponse;
	'historicalAudits.get': AhaOutput0V1HistoricalAuditsGetResponse;
	'ideaCategories.create': {
		record?: AhaOutput0V3IdeaCategory | null;
	};
	'ideaCategories.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideaCategories.get': {
		record?: AhaOutput0V3IdeaCategory | null;
	};
	'ideaCategories.list': {
		records?: Array<AhaOutput0V3IdeaCategory> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'ideaCategories.update': {
		record?: AhaOutput0V3IdeaCategory | null;
	};
	'ideaCategories.updateWithPut': {
		record?: AhaOutput0V3IdeaCategory | null;
	};
	'ideaComments.attachments.create': AhaOutput0V1AttachmentsPostResponse;
	'ideaComments.updateWithPut': AhaOutput0V1IdeacommentsPutResponse;
	'ideaEndorsements.create': {
		record?: AhaOutput0V3IdeaEndorsement | null;
	};
	'ideaEndorsements.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideaEndorsements.fieldsValue.list': AhaOutput0V1IntegrationfieldsGetResponse;
	'ideaEndorsements.get': {
		record?: AhaOutput0V3IdeaEndorsement | null;
	};
	'ideaEndorsements.integrationsFields.create': AhaOutput0V1IntegrationfieldsPostResponse;
	'ideaEndorsements.list': {
		records?: Array<AhaOutput0V3IdeaEndorsement> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'ideaEndorsements.update': {
		record?: AhaOutput0V3IdeaEndorsement | null;
	};
	'ideaEndorsements.updateWithPut': {
		record?: AhaOutput0V3IdeaEndorsement | null;
	};
	'ideaOrganizations.create': {
		record?: AhaOutput0V3IdeaOrganization | null;
	};
	'ideaOrganizations.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideaOrganizations.endorsements.list': AhaOutput0V1IdeavotesGetResponse;
	'ideaOrganizations.get': {
		record?: AhaOutput0V3IdeaOrganization | null;
	};
	'ideaOrganizations.list': {
		records?: Array<AhaOutput0V3IdeaOrganization> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'ideaOrganizations.update': {
		record?: AhaOutput0V3IdeaOrganization | null;
	};
	'ideaOrganizations.updateWithPut': {
		record?: AhaOutput0V3IdeaOrganization | null;
	};
	'ideaPortals.create': {
		record?: AhaOutput0V3IdeaPortal | null;
	};
	'ideaPortals.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideaPortals.get': {
		record?: AhaOutput0V3IdeaPortal | null;
	};
	'ideaPortals.list': {
		records?: Array<AhaOutput0V3IdeaPortal> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'ideaPortals.portalUsers.create': AhaOutput0V1IdeasportalusersPostResponse;
	'ideaPortals.portalUsers.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideaPortals.portalUsers.get': AhaOutput0V1IdeasportalusersGetResponse;
	'ideaPortals.portalUsers.list': AhaOutput0V1IdeasportalusersGetResponse;
	'ideaPortals.portalUsers.updateWithPut': AhaOutput0V1IdeasportalusersPutResponse;
	'ideaPortals.portalUsersPortalUserSubscriptions.create': AhaOutput0V1IdeasportalusersubscriptionsPostResponse;
	'ideaPortals.portalUsersPortalUserSubscriptions.list': AhaOutput0V1IdeasportalusersubscriptionsGetResponse;
	'ideaPortals.portalUsersPortalUserSubscriptionsSubscribeToAll.create': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideaPortals.update': {
		record?: AhaOutput0V3IdeaPortal | null;
	};
	'ideaPortals.updateWithPut': {
		record?: AhaOutput0V3IdeaPortal | null;
	};
	'ideaThemes.create': AhaOutput0V1IdeathemesPostResponse;
	'ideaThemes.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideaThemes.get': AhaOutput0V1IdeathemesGetResponse;
	'ideaThemes.list': AhaOutput0V1IdeathemesGetResponse;
	'ideaThemes.updateWithPut': AhaOutput0V1IdeathemesPutResponse;
	'ideaUsers.create': AhaOutput0V1IdeausersPostResponse;
	'ideaUsers.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideaUsers.get': {
		record?: AhaOutput0V3IdeaUser | null;
	};
	'ideaUsers.integrationsFields.create': AhaOutput0V1IntegrationfieldsPostResponse;
	'ideaUsers.list': {
		records?: Array<AhaOutput0V3IdeaUser> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'ideaUsers.updateWithPut': AhaOutput0V1IdeausersPutResponse;
	'ideas.comments.create': AhaOutput0V1CommentsPostResponse;
	'ideas.comments.list': AhaOutput0V1CommentsGetResponse;
	'ideas.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideas.endorsements.create': AhaOutput0V1IdeavotesPostResponse;
	'ideas.endorsements.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideas.endorsements.getByIdLegacy': AhaOutput0V1IdeavotesGetResponse;
	'ideas.endorsements.getByIdeaIdLegacy': AhaOutput0V1IdeavotesGetResponse;
	'ideas.endorsements.list': AhaOutput0V1IdeavotesGetResponse;
	'ideas.endorsements.updateWithPut': AhaOutput0V1IdeavotesPutResponse;
	'ideas.fieldsValue.list': AhaOutput0V1IntegrationfieldsGetResponse;
	'ideas.get': {
		record?: AhaOutput0V3Idea | null;
	};
	'ideas.ideaComments.create': AhaOutput0V1IdeacommentsPostResponse;
	'ideas.ideaComments.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideas.ideaComments.list': AhaOutput0V1IdeacommentsGetResponse;
	'ideas.integrationsFields.create': AhaOutput0V1IntegrationfieldsPostResponseArrayString;
	'ideas.list': {
		records?: Array<AhaOutput0V3Idea> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'ideas.promote.updateWithPut': AhaOutput0V1IdeasPutResponse;
	'ideas.related.list': AhaOutput0V1IdeasGetResponse;
	'ideas.subscriptions.create': AhaOutput0V1IdeasubscriptionsPostResponse;
	'ideas.subscriptions.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'ideas.subscriptions.get': AhaOutput0V1IdeasubscriptionsGetResponse;
	'ideas.subscriptions.list': AhaOutput0V1IdeasubscriptionsGetResponse;
	'ideas.tasks.list': AhaOutput0V1ToDosGetResponse;
	'ideas.updateWithPut': AhaOutput0V1IdeasPutResponse;
	'ideas.workflowStatusTimes.create': AhaOutput0V1WorkflowstatustimesPostResponse;
	'ideas.workflowStatusTimes.list': AhaOutput0V1WorkflowstatustimesGetResponse;
	'identityProviders.get': AhaOutput0V1IdentityprovidersGetResponse;
	'identityProviders.list': AhaOutput0V1IdentityprovidersGetResponse;
	'initiatives.capacityInvestments.create': AhaOutput0V1CapacityinvestmentsPostResponse;
	'initiatives.capacityInvestments.list': AhaOutput0V1CapacityinvestmentsGetResponse;
	'initiatives.comments.create': AhaOutput0V1CommentsPostResponse;
	'initiatives.comments.list': AhaOutput0V1CommentsGetResponse;
	'initiatives.create': {
		record?: AhaOutput0V3Initiative | null;
	};
	'initiatives.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'initiatives.epics.list': AhaOutput0V1EpicsGetResponse;
	'initiatives.features.list': AhaOutput0V1FeaturesGetResponse;
	'initiatives.fieldsValue.list': AhaOutput0V1IntegrationfieldsGetResponse;
	'initiatives.get': {
		record?: AhaOutput0V3Initiative | null;
	};
	'initiatives.goals.list': AhaOutput0V1GoalsGetResponse;
	'initiatives.list': {
		records?: Array<AhaOutput0V3Initiative> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'initiatives.releases.list': AhaOutput0V1ReleasesGetResponse;
	'initiatives.timeTrackingEvents.create': AhaOutput0V1TimetrackingeventsPostResponse;
	'initiatives.update': {
		record?: AhaOutput0V3Initiative | null;
	};
	'initiatives.updateWithPut': {
		record?: AhaOutput0V3Initiative | null;
	};
	'initiatives.workflowStatusTimes.create': AhaOutput0V1WorkflowstatustimesPostResponse;
	'initiatives.workflowStatusTimes.list': AhaOutput0V1WorkflowstatustimesGetResponse;
	'integrationChangeJobs.get': AhaOutput0V1IntegrationchangejobsGetResponse;
	'integrationChanges.create': AhaOutput0V1IntegrationchangesPostResponse;
	'integrationFields.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'integrations.create': AhaOutput0V1IntegrationsPostResponse;
	'integrations.fieldsValue.list': AhaOutput0V1IntegrationfieldsGetResponse;
	'integrations.list': AhaOutput0V1IntegrationsGetResponse;
	'iterations.create': {
		record?: AhaOutput0V3Iteration | null;
	};
	'iterations.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'iterations.get': {
		record?: AhaOutput0V3Iteration | null;
	};
	'iterations.list': {
		records?: Array<AhaOutput0V3Iteration> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'iterations.update': {
		record?: AhaOutput0V3Iteration | null;
	};
	'iterations.updateWithPut': {
		record?: AhaOutput0V3Iteration | null;
	};
	'keyResults.create': {
		record?: AhaOutput0V3KeyResult | null;
	};
	'keyResults.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'keyResults.get': {
		record?: AhaOutput0V3KeyResult | null;
	};
	'keyResults.list': {
		records?: Array<AhaOutput0V3KeyResult> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'keyResults.update': {
		record?: AhaOutput0V3KeyResult | null;
	};
	'keyResults.updateWithPut': {
		record?: AhaOutput0V3KeyResult | null;
	};
	'keyResults.workflowStatusTimes.create': AhaOutput0V1WorkflowstatustimesPostResponse;
	'keyResults.workflowStatusTimes.list': AhaOutput0V1WorkflowstatustimesGetResponse;
	'knowledgeBases.get': AhaOutput0V1KnowledgebasesGetResponse;
	'knowledgeBases.pages.get': AhaOutput0V1KnowledgebasepagesGetResponse;
	'knowledgeBases.pages.list': AhaOutput0V1KnowledgebasepagesGetResponse;
	'masterFeatures.workflowStatusTimes.create': AhaOutput0V1WorkflowstatustimesPostResponse;
	'masterFeatures.workflowStatusTimes.list': AhaOutput0V1WorkflowstatustimesGetResponse;
	'me.assigned.get': AhaOutput0V1MeGetResponse;
	'me.tasks.list': AhaOutput0V1MeGetResponse;
	'notes.attachments.create': AhaOutput0V1AttachmentsPostResponse;
	'pages.comments.create': AhaOutput0V1CommentsPostResponse;
	'pages.comments.list': AhaOutput0V1CommentsGetResponse;
	'pages.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'pages.get': AhaOutput0V1NotesGetResponse;
	'pages.publish.create': AhaOutput0V1NotesPostResponse;
	'pages.unpublish.create': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'pages.updateWithPut': AhaOutput0V1NotesPutResponse;
	'pages.workflowStatusTimes.create': AhaOutput0V1WorkflowstatustimesPostResponse;
	'pages.workflowStatusTimes.list': AhaOutput0V1WorkflowstatustimesGetResponse;
	'paidSeatGroups.list': AhaOutput0V1PaidSeatGroupsGetResponse;
	'paidSeatGroups.modifyUser.create': AhaOutput0V1PaidSeatGroupsPostResponse;
	'paidSeatGroups.updateWithPut': AhaOutput0V1PaidSeatGroupsPutResponse;
	'personas.create': {
		record?: AhaOutput0V3Persona | null;
	};
	'personas.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'personas.get': {
		record?: AhaOutput0V3Persona | null;
	};
	'personas.list': {
		records?: Array<AhaOutput0V3Persona> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'personas.update': {
		record?: AhaOutput0V3Persona | null;
	};
	'personas.updateWithPut': {
		record?: AhaOutput0V3Persona | null;
	};
	'portalComments.create': {
		record?: AhaOutput0V3PortalComment | null;
	};
	'portalComments.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'portalComments.get': {
		record?: AhaOutput0V3PortalComment | null;
	};
	'portalComments.list': {
		records?: Array<AhaOutput0V3PortalComment> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'portalComments.update': {
		record?: AhaOutput0V3PortalComment | null;
	};
	'portalComments.updateWithPut': {
		record?: AhaOutput0V3PortalComment | null;
	};
	'portalUsers.get': {
		record?: AhaOutput0V3PortalUser | null;
	};
	'portalUsers.list': {
		records?: Array<AhaOutput0V3PortalUser> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'products.capacityInvestments.list': AhaOutput0V1CapacityinvestmentsGetResponse;
	'products.comments.list': AhaOutput0V1CommentsGetResponse;
	'products.competitors.create': AhaOutput0V1CompetitorsPostResponse;
	'products.competitors.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'products.competitors.list': AhaOutput0V1CompetitorsGetResponse;
	'products.competitors.updateWithPut': AhaOutput0V1CompetitorsPutResponse;
	'products.create': AhaOutput0V1ProductsPostResponse;
	'products.creativeBriefs.create': AhaOutput0V1CreativebriefsPostResponse;
	'products.creativeBriefs.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'products.creativeBriefs.list': AhaOutput0V1CreativebriefsGetResponse;
	'products.creativeBriefs.updateWithPut': AhaOutput0V1CreativebriefsPutResponse;
	'products.customObjectsRecords.create': AhaOutput0V1CustomtablerecordsPostResponse;
	'products.customObjectsRecords.list': AhaOutput0V1CustomtablerecordsGetResponse;
	'products.epics.create': AhaOutput0V1EpicsPostResponse;
	'products.epics.list': AhaOutput0V1EpicsGetResponse;
	'products.features.list': AhaOutput0V1FeaturesGetResponse;
	'products.get': AhaOutput0V1ProductsGetResponse;
	'products.goals.create': AhaOutput0V1GoalsPostResponse;
	'products.goals.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'products.goals.list': AhaOutput0V1GoalsGetResponse;
	'products.goals.updateWithPut': AhaOutput0V1GoalsPutResponse;
	'products.ideaCategories.create': AhaOutput0V1IdeacategoriesPostResponse;
	'products.ideaCategories.list': AhaOutput0V1IdeacategoriesGetResponse;
	'products.ideaPortals.create': AhaOutput0V1IdeaPortalsPostResponse;
	'products.ideaPortals.list': AhaOutput0V1IdeaPortalsGetResponse;
	'products.ideaPortals.updateWithPut': AhaOutput0V1IdeaPortalsPutResponse;
	'products.ideas.create': AhaOutput0V1IdeasPostResponse;
	'products.ideas.list': AhaOutput0V1IdeasGetResponse;
	'products.initiatives.create': AhaOutput0V1InitiativesPostResponse;
	'products.initiatives.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'products.initiatives.list': AhaOutput0V1InitiativesGetResponse;
	'products.initiatives.updateWithPut': AhaOutput0V1InitiativesPutResponse;
	'products.integrations.create': AhaOutput0V1IntegrationsPostResponse;
	'products.integrations.get': AhaOutput0V1IntegrationsGetResponse;
	'products.integrations.list': AhaOutput0V1IntegrationsGetResponse;
	'products.integrations.updateWithPut': AhaOutput0V1IntegrationsPutResponse;
	'products.list': AhaOutput0V1ProductsGetResponse;
	'products.pages.create': AhaOutput0V1NotesPostResponse;
	'products.pages.list': AhaOutput0V1NotesGetResponse;
	'products.personas.create': AhaOutput0V1PersonasPostResponse;
	'products.personas.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'products.personas.list': AhaOutput0V1PersonasGetResponse;
	'products.personas.updateWithPut': AhaOutput0V1PersonasPutResponse;
	'products.releases.create': AhaOutput0V1ReleasesPostResponse;
	'products.releases.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'products.releases.list': AhaOutput0V1ReleasesGetResponse;
	'products.releases.updateWithPut': AhaOutput0V1ReleasesPutResponse;
	'products.rollUpReleases.create': AhaOutput0V1RollupreleasesPostResponse;
	'products.rollUpReleases.list': AhaOutput0V1RollupreleasesGetResponse;
	'products.tasks.list': AhaOutput0V1ToDosGetResponse;
	'products.teams.create': AhaOutput0V1TeamsPostResponse;
	'products.teams.list': AhaOutput0V1TeamsGetResponse;
	'products.updateWithPut': AhaOutput0V1ProductsPutResponse;
	'products.users.create': AhaOutput0V1UsersPostResponse;
	'products.users.list': AhaOutput0V1UsersGetResponse;
	'products.workflows.list': AhaOutput0V1WorkflowsGetResponse;
	'programIncrements.get': {
		record?: AhaOutput0V3ProgramIncrement | null;
	};
	'programIncrements.list': {
		records?: Array<AhaOutput0V3ProgramIncrement> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'projects.create': {
		record?: AhaOutput0V3Project | null;
	};
	'projects.get': {
		record?: AhaOutput0V3Project | null;
	};
	'projects.list': {
		records?: Array<AhaOutput0V3Project> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'projects.update': {
		record?: AhaOutput0V3Project | null;
	};
	'projects.updateWithPut': {
		record?: AhaOutput0V3Project | null;
	};
	'recordLinks.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'recordLinks.get': AhaOutput0V1RecordlinksGetResponse;
	'recordType.recordLinks.create': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'releasePhases.comments.create': AhaOutput0V1CommentsPostResponse;
	'releasePhases.comments.list': AhaOutput0V1CommentsGetResponse;
	'releasePhases.create': {
		record?: AhaOutput0V3ReleasePhase | null;
	};
	'releasePhases.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'releasePhases.get': {
		record?: AhaOutput0V3ReleasePhase | null;
	};
	'releasePhases.list': {
		records?: Array<AhaOutput0V3ReleasePhase> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'releasePhases.update': {
		record?: AhaOutput0V3ReleasePhase | null;
	};
	'releasePhases.updateWithPut': {
		record?: AhaOutput0V3ReleasePhase | null;
	};
	'releases.comments.create': AhaOutput0V1CommentsPostResponse;
	'releases.comments.list': AhaOutput0V1CommentsGetResponse;
	'releases.create': {
		record?: AhaOutput0V3Release | null;
	};
	'releases.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'releases.duplicate.create': AhaOutput0V1ReleasesPostResponse;
	'releases.epics.create': AhaOutput0V1EpicsPostResponse;
	'releases.epics.list': AhaOutput0V1EpicsGetResponse;
	'releases.features.create': AhaOutput0V1FeaturesPostResponse;
	'releases.features.list': AhaOutput0V1FeaturesGetResponse;
	'releases.fieldsValue.list': AhaOutput0V1IntegrationfieldsGetResponse;
	'releases.get': {
		record?: AhaOutput0V3Release | null;
	};
	'releases.list': {
		records?: Array<AhaOutput0V3Release> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'releases.releasePhases.list': AhaOutput0V1ReleasephasesGetResponse;
	'releases.releases.list': AhaOutput0V1ReleasesGetResponse;
	'releases.tasks.list': AhaOutput0V1ToDosGetResponse;
	'releases.update': {
		record?: AhaOutput0V3Release | null;
	};
	'releases.updateWithPut': {
		record?: AhaOutput0V3Release | null;
	};
	'releases.workflowStatusTimes.create': AhaOutput0V1WorkflowstatustimesPostResponse;
	'releases.workflowStatusTimes.list': AhaOutput0V1WorkflowstatustimesGetResponse;
	'requirements.comments.create': AhaOutput0V1CommentsPostResponse;
	'requirements.comments.list': AhaOutput0V1CommentsGetResponse;
	'requirements.convertToFeature': AhaOutput0V1RequirementsPostResponse;
	'requirements.create': {
		record?: AhaOutput0V3Requirement | null;
	};
	'requirements.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'requirements.fieldsValue.list': AhaOutput0V1IntegrationfieldsGetResponse;
	'requirements.get': {
		record?: AhaOutput0V3Requirement | null;
	};
	'requirements.list': {
		records?: Array<AhaOutput0V3Requirement> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'requirements.tasks.list': AhaOutput0V1ToDosGetResponse;
	'requirements.timeTrackingEvents.create': AhaOutput0V1TimetrackingeventsPostResponse;
	'requirements.update': {
		record?: AhaOutput0V3Requirement | null;
	};
	'requirements.updateWithPut': {
		record?: AhaOutput0V3Requirement | null;
	};
	'requirements.workflowStatusTimes.create': AhaOutput0V1WorkflowstatustimesPostResponse;
	'requirements.workflowStatusTimes.list': AhaOutput0V1WorkflowstatustimesGetResponse;
	'rollUpReleases.get': AhaOutput0V1RollupreleasesGetResponse;
	'rollUpReleases.updateWithPut': AhaOutput0V1RollupreleasesPutResponse;
	'schedulableChanges.create': AhaOutput0V1SchedulablechangesPostResponse;
	'schedulableChanges.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'schedulableChanges.list': AhaOutput0V1SchedulablechangesGetResponse;
	'schedulableChanges.updateTeamMemberships.updateWithPut': AhaOutput0V1SchedulablechangesPutResponse;
	'schedulableChanges.updateWithPut': AhaOutput0V1SchedulablechangesPutResponse;
	'schedules.list': AhaOutput0V1SchedulesGetResponse;
	'screenDefinitions.get': AhaOutput0V1CustomLayoutsGetResponse;
	'screenDefinitions.list': AhaOutput0V1CustomLayoutsGetResponse;
	'strategyModels.get': {
		record?: AhaOutput0V3StrategyModel | null;
	};
	'strategyModels.list': {
		records?: Array<AhaOutput0V3StrategyModel> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'strategyPositions.get': {
		record?: AhaOutput0V3StrategyPosition | null;
	};
	'strategyPositions.list': {
		records?: Array<AhaOutput0V3StrategyPosition> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'strategyVisionComponents.get': {
		record?: AhaOutput0V3StrategyVisionComponent | null;
	};
	'strategyVisionComponents.list': {
		records?: Array<AhaOutput0V3StrategyVisionComponent> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'strategyVisions.get': {
		record?: AhaOutput0V3StrategyVision | null;
	};
	'strategyVisions.list': {
		records?: Array<AhaOutput0V3StrategyVision> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'tags.create': {
		record?: AhaOutput0V3Tag | null;
	};
	'tags.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'tags.get': {
		record?: AhaOutput0V3Tag | null;
	};
	'tags.list': {
		records?: Array<AhaOutput0V3Tag> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'tags.update': {
		record?: AhaOutput0V3Tag | null;
	};
	'tags.updateWithPut': {
		record?: AhaOutput0V3Tag | null;
	};
	'tasks.attachments.create': AhaOutput0V1AttachmentsPostResponse;
	'tasks.comments.create': AhaOutput0V1CommentsPostResponse;
	'tasks.comments.list': AhaOutput0V1CommentsGetResponse;
	'tasks.create': {
		record?: AhaOutput0V3Task | null;
	};
	'tasks.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'tasks.get': {
		record?: AhaOutput0V3Task | null;
	};
	'tasks.list': {
		records?: Array<AhaOutput0V3Task> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'tasks.update': {
		record?: AhaOutput0V3Task | null;
	};
	'tasks.updateWithPut': {
		record?: AhaOutput0V3Task | null;
	};
	'teamMembers.create': AhaOutput0V1TeammembersPostResponse;
	'teamMembers.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'teamMembers.list': AhaOutput0V1TeammembersGetResponse;
	'teams.create': AhaOutput0V1TeamsPostResponse;
	'teams.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': AhaOutput0V1TeamsGetResponse;
	'teams.list': AhaOutput0V1TeamsGetResponse;
	'teams.teamMemberships.create': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'teams.teamMemberships.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'teams.teamMemberships.list': AhaOutput0V1TeammembershipsGetResponse;
	'teams.updateWithPut': AhaOutput0V1TeamsPutResponse;
	'timeTrackingEvents.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'usage.assistantUsers.list': AhaOutput0V1AssistantusageGetResponse;
	'users.get': {
		record?: AhaOutput0V3User | null;
	};
	'users.list': AhaOutput0V1UsersGetResponse;
	'users.productRoles.create': AhaOutput0V1UsersPostResponse;
	'users.productRoles.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'users.productRoles.list': AhaOutput0V1UsersGetResponse;
	'users.tasks.list': AhaOutput0V1ToDosGetResponse;
	'users.updateWithPut': AhaOutput0V1UsersPutResponse;
	'users.userRoles.create': AhaOutput0V1UsersPostResponse;
	'users.userRoles.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'users.userRoles.list': AhaOutput0V1UsersGetResponse;
	'workflowStatusTimes.delete': {
		/** Aha! accepted the call; it answered with no body. */
		success: true;
	};
	'workflowStatusTimes.get': {
		record?: AhaOutput0V3WorkflowStatusTime | null;
	};
	'workflowStatusTimes.list': {
		records?: Array<AhaOutput0V3WorkflowStatusTime> | null;
		pagination?: AhaOutput0V3PaginationMeta | null;
	};
	'workflowStatusTimes.updateWithPut': AhaOutput0V1WorkflowstatustimesPutResponse;
	'workflows.get': AhaOutput0V1WorkflowsGetResponse;
};
