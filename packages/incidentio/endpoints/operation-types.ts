// Generated from incident.io's OpenAPI spec (https://api.incident.io/v1/openapiV3.json,
// fetched 2026-12-08); incidentio-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type IncidentIOJsonValue =
	| null
	| boolean
	| number
	| string
	| IncidentIOJsonValue[]
	| { [key: string]: IncidentIOJsonValue | undefined };

export const INCIDENTIO_OPERATION_IDS = [
	'actions.create',
	'actions.delete',
	'actions.get',
	'actions.list',
	'actions.replace',
	'alertAttachments.create',
	'alertAttachments.delete',
	'alertAttachments.list',
	'alertAttributes.create',
	'alertAttributes.delete',
	'alertAttributes.get',
	'alertAttributes.list',
	'alertAttributes.replace',
	'alertEvents.http.create',
	'alertGroupingPreferences.create',
	'alertGroupingPreferences.delete',
	'alertGroupingPreferences.get',
	'alertGroupingPreferences.list',
	'alertGroupingPreferences.replace',
	'alertNotes.create',
	'alertNotes.delete',
	'alertNotes.get',
	'alertNotes.list',
	'alertNotes.replace',
	'alertRoutes.create',
	'alertRoutes.delete',
	'alertRoutes.get',
	'alertRoutes.list',
	'alertRoutes.replace',
	'alertRules.create',
	'alertRules.delete',
	'alertRules.get',
	'alertRules.list',
	'alertRules.replace',
	'alertSources.actions.validate',
	'alertSources.create',
	'alertSources.delete',
	'alertSources.get',
	'alertSources.list',
	'alertSources.replace',
	'alertTags.list',
	'alerts.actionsAddTags.create',
	'alerts.actionsRemoveTags.create',
	'alerts.actionsResolve.create',
	'alerts.actionsSetTags.create',
	'alerts.get',
	'alerts.list',
	'announcementRules.create',
	'announcementRules.delete',
	'announcementRules.get',
	'announcementRules.list',
	'announcementRules.replace',
	'announcementTemplates.create',
	'announcementTemplates.delete',
	'announcementTemplates.get',
	'announcementTemplates.list',
	'announcementTemplates.replace',
	'apiKeys.actions.rotate',
	'apiKeys.create',
	'apiKeys.delete',
	'apiKeys.get',
	'apiKeys.list',
	'apiKeys.replace',
	'apiReference.get',
	'auth.getIdentity',
	'callRoutes.allowedCallers.create',
	'callRoutes.allowedCallers.delete',
	'callRoutes.allowedCallers.get',
	'callRoutes.allowedCallers.list',
	'callRoutes.allowedCallers.replace',
	'callRoutes.get',
	'callRoutes.list',
	'callRoutes.options.create',
	'callRoutes.options.delete',
	'callRoutes.options.get',
	'callRoutes.options.list',
	'callRoutes.options.replace',
	'callRoutes.replace',
	'callSessions.list',
	'callTranscriptEntries.list',
	'catalogEntries.actionsBulkArchive.create',
	'catalogEntries.actionsBulkUpdate.create',
	'catalogEntries.create',
	'catalogEntries.delete',
	'catalogEntries.get',
	'catalogEntries.list',
	'catalogEntries.replace',
	'catalogResources.list',
	'catalogTypes.actionsUpdateSchema.create',
	'catalogTypes.create',
	'catalogTypes.delete',
	'catalogTypes.get',
	'catalogTypes.list',
	'catalogTypes.replace',
	'customFieldOptions.create',
	'customFieldOptions.delete',
	'customFieldOptions.get',
	'customFieldOptions.list',
	'customFieldOptions.replace',
	'customFields.create',
	'customFields.delete',
	'customFields.get',
	'customFields.list',
	'customFields.replace',
	'escalationPathTemplates.create',
	'escalationPathTemplates.delete',
	'escalationPathTemplates.get',
	'escalationPathTemplates.list',
	'escalationPathTemplates.replace',
	'escalationPaths.create',
	'escalationPaths.delete',
	'escalationPaths.get',
	'escalationPaths.list',
	'escalationPaths.replace',
	'escalations.actionsCancel.create',
	'escalations.actionsCheckPermissions.create',
	'escalations.actionsReassign.create',
	'escalations.actionsRespond.create',
	'escalations.create',
	'escalations.get',
	'escalations.list',
	'followUps.actionsConnectExternalIssue.create',
	'followUps.actionsCreateFromLink.create',
	'followUps.create',
	'followUps.delete',
	'followUps.get',
	'followUps.list',
	'followUps.replace',
	'glossaryEntries.actionsUpdateRanks.replace',
	'glossaryEntries.create',
	'glossaryEntries.delete',
	'glossaryEntries.get',
	'glossaryEntries.list',
	'glossaryEntries.replace',
	'heartbeat.ping.create',
	'heartbeat.ping.get',
	'incidentActivityLogEntries.list',
	'incidentAlerts.actionsTransition.create',
	'incidentAlerts.create',
	'incidentAlerts.list',
	'incidentAttachments.create',
	'incidentAttachments.delete',
	'incidentAttachments.list',
	'incidentForms.create',
	'incidentForms.delete',
	'incidentForms.get',
	'incidentForms.list',
	'incidentForms.replace',
	'incidentMemberships.actions.revoke',
	'incidentMemberships.create',
	'incidentParticipantWorkloadHours.list',
	'incidentParticipantWorkloads.list',
	'incidentParticipants.list',
	'incidentRelationships.list',
	'incidentRoles.create',
	'incidentRoles.delete',
	'incidentRoles.get',
	'incidentRoles.list',
	'incidentRoles.replace',
	'incidentStatuses.create',
	'incidentStatuses.delete',
	'incidentStatuses.get',
	'incidentStatuses.list',
	'incidentStatuses.replace',
	'incidentTeamMemberships.actions.revoke',
	'incidentTeamMemberships.create',
	'incidentTemplates.actions.validate',
	'incidentTemplates.create',
	'incidentTemplates.delete',
	'incidentTemplates.get',
	'incidentTemplates.list',
	'incidentTemplates.replace',
	'incidentTimelineItems.create',
	'incidentTimelineItems.list',
	'incidentTimelineItems.update',
	'incidentTimestamps.get',
	'incidentTimestamps.list',
	'incidentTypes.get',
	'incidentTypes.list',
	'incidentUpdates.create',
	'incidentUpdates.list',
	'incidents.actionsConnectExternalIssue.create',
	'incidents.actionsEdit.create',
	'incidents.actionsImportPostmortemDocument.create',
	'incidents.create',
	'incidents.get',
	'incidents.list',
	'ipAllowlists.get',
	'ipAllowlists.replace',
	'ipRanges.list',
	'maintenanceWindows.create',
	'maintenanceWindows.delete',
	'maintenanceWindows.get',
	'maintenanceWindows.list',
	'maintenanceWindows.replace',
	'managedResources.create',
	'onCallNotificationPauses.get',
	'onCallNotificationPauses.list',
	'payConfigs.create',
	'payConfigs.delete',
	'payConfigs.get',
	'payConfigs.list',
	'payConfigs.oneOffRules.create',
	'payConfigs.oneOffRules.delete',
	'payConfigs.oneOffRules.get',
	'payConfigs.oneOffRules.list',
	'payConfigs.oneOffRules.replace',
	'payConfigs.replace',
	'payConfigs.weeklyRules.create',
	'payConfigs.weeklyRules.delete',
	'payConfigs.weeklyRules.get',
	'payConfigs.weeklyRules.list',
	'payConfigs.weeklyRules.replace',
	'payReports.actions.publish',
	'payReports.actionsUnpublish.create',
	'payReports.create',
	'payReports.delete',
	'payReports.download.get',
	'payReports.get',
	'payReports.list',
	'policies.create',
	'policies.delete',
	'policies.get',
	'policies.list',
	'policies.replace',
	'policyFindings.actions.restore',
	'policyFindings.actionsDismiss.create',
	'policyFindings.get',
	'policyFindings.list',
	'postmortemDocuments.actionsAttach.create',
	'postmortemDocuments.content.get',
	'postmortemDocuments.get',
	'postmortemDocuments.list',
	'postmortemDocuments.replace',
	'scheduleEntries.list',
	'scheduleOverrides.create',
	'scheduleOverrides.delete',
	'scheduleOverrides.get',
	'scheduleOverrides.list',
	'scheduleOverrides.replace',
	'scheduleSyncTargets.create',
	'scheduleSyncTargets.delete',
	'scheduleSyncTargets.get',
	'scheduleSyncTargets.list',
	'scheduleSyncTargets.replace',
	'schedules.actionsPreviewEntries.create',
	'schedules.create',
	'schedules.delete',
	'schedules.get',
	'schedules.list',
	'schedules.replace',
	'schedules.replicas.create',
	'schedules.replicas.delete',
	'schedules.replicas.get',
	'schedules.replicas.list',
	'schedules.syncRules.create',
	'schedules.syncRules.delete',
	'schedules.syncRules.get',
	'schedules.syncRules.list',
	'schedules.syncRules.replace',
	'secrets.actions.rotate',
	'secrets.create',
	'secrets.delete',
	'secrets.get',
	'secrets.list',
	'secrets.replace',
	'severities.create',
	'severities.delete',
	'severities.get',
	'severities.list',
	'severities.replace',
	'statusPageComponents.create',
	'statusPageComponents.delete',
	'statusPageComponents.get',
	'statusPageComponents.list',
	'statusPageComponents.replace',
	'statusPageIncidentUpdates.create',
	'statusPageIncidents.create',
	'statusPageIncidents.get',
	'statusPageIncidents.list',
	'statusPageIncidents.replace',
	'statusPageMaintenanceUpdates.create',
	'statusPageMaintenances.create',
	'statusPageMaintenances.delete',
	'statusPageMaintenances.get',
	'statusPageMaintenances.list',
	'statusPageMaintenances.replace',
	'statusPageRetrospectiveIncidents.create',
	'statusPageStructures.get',
	'statusPages.componentsAvailability.get',
	'statusPages.customers.get',
	'statusPages.get',
	'statusPages.incidentsResponseIncidents.get',
	'statusPages.list',
	'teamGroupingPreferences.create',
	'teamGroupingPreferences.delete',
	'teamGroupingPreferences.get',
	'teamGroupingPreferences.list',
	'teamGroupingPreferences.replace',
	'teams.get',
	'teams.list',
	'telemetry.dataSources.replace',
	'users.actionsRevokeSessions.create',
	'users.get',
	'users.list',
	'users.notificationMethods.get',
	'users.notificationRules.get',
	'users.pagingProvider.create',
	'users.pagingProvider.get',
	'workflowRuns.get',
	'workflowRuns.list',
	'workflows.create',
	'workflows.delete',
	'workflows.get',
	'workflows.list',
	'workflows.replace',
] as const;

export type IncidentIOOperationId = (typeof INCIDENTIO_OPERATION_IDS)[number];

/** A grouping branch: the grouping settings for the alerts that match its conditions */
export type IncidentIOAlertGroupingConditionalBranchV3Input = {
	/** The branch matches an alert when every condition in any one group holds */
	condition_groups: Array<IncidentIOConditionGroupPayloadV3Input>;
	/** Identifier for this branch, a ULID. Omit it on a new branch and one is assigned. Send the ID you read back on every update: alert groups are keyed on it. */
	id?: string;
	settings: IncidentIOAlertGroupingSettingsV3Input;
};

export type IncidentIOAlertGroupingConfigV3Input = {
	default: IncidentIOGroupingSettingsV3Input;
};

/** The fallback branch: how to group the alerts that no conditional branch matches */
export type IncidentIOAlertGroupingDefaultBranchV3Input = {
	settings: IncidentIOAlertGroupingSettingsV3Input;
};

/** How alerts are grouped together */
export type IncidentIOAlertGroupingSettingsV3Input = {
	/** Use AI to group similar looking alerts. AI alert grouping can only group alerts that are attributed to the same team, so grouping keys must be empty or only contain the team alert attribute. Private alerts are not grouped unless AI incident access allows private incidents and alerts. Omit it on… */
	ai_enabled?: boolean;
	/** Optional instructions the model follows when AI groups these alerts, such as how the systems you run relate to each other. Up to 2000 characters. */
	ai_instructions?: string;
	/** Whether these alerts are grouped. When false, none of them are grouped. */
	enabled: boolean;
	/** Which alert attributes these alerts are grouped by. Only set when grouping is enabled. */
	grouping_keys?: Array<IncidentIOGroupingKeyV3Input>;
	/** How long the grouping window is, in seconds. Must be between 60 (1 minute) and 172800 (48 hours). Only set when grouping is enabled. */
	window_seconds?: number;
	/** How the grouping window behaves. 'rolling' keeps the window open for window_seconds after the most recent alert, so the group stays open as long as alerts keep arriving. 'fixed' opens the window when the first alert arrives and always closes window_seconds later. Only set when grouping is enabled. */
	window_type?: 'rolling' | 'fixed';
};

export type IncidentIOAlertMessageConfigPayloadV3Input = {
	/** The destinations (Slack/Teams channels) alert messages are sent to */
	destinations: Array<IncidentIOAlertMessageDestinationPayloadV3Input>;
	template?: IncidentIOEngineParamBindingPayloadV3Input;
};

export type IncidentIOAlertMessageDestinationPayloadV3Input = {
	/** The conditions that must be met for this channel config to be used */
	condition_groups: Array<IncidentIOConditionGroupPayloadV3Input>;
	ms_teams_targets?: IncidentIOAlertRouteChannelTargetPayloadV3Input;
	slack_targets?: IncidentIOAlertRouteChannelTargetPayloadV3Input;
};

export type IncidentIOAlertRouteAlertSourcePayloadV3Input = {
	/** The alert source ID that will match for the route */
	alert_source_id: string;
	/** What conditions should alerts from this source meet to be included in this alert route? */
	condition_groups: Array<IncidentIOConditionGroupPayloadV3Input>;
};

export type IncidentIOAlertRouteAutoGeneratedTemplateBindingPayloadV3Input = {
	/** Whether this attribute is autogenerated using AI or not */
	autogenerated?: boolean;
	binding?: IncidentIOEngineParamBindingPayloadV3Input;
};

export type IncidentIOAlertRouteChannelTargetPayloadV3Input = {
	binding: IncidentIOEngineParamBindingPayloadV3Input;
	/** The visibility of the channel */
	channel_visibility: 'public' | 'private' | 'dm' | 'group_chat' | 'assistant';
	/** Whether grouped alerts should render as a single group-summary message per channel */
	group_alerts_summary?: boolean;
};

export type IncidentIOAlertRouteCustomFieldBindingPayloadV3Input = {
	binding: IncidentIOEngineParamBindingPayloadV3Input;
	/** ID of the custom field */
	custom_field_id: string;
	/** The strategy to use when multiple alerts match this route */
	merge_strategy: 'first-wins' | 'last-wins' | 'append';
};

export type IncidentIOAlertRouteEscalationConfigPayloadV3Input = {
	/** Should we auto cancel escalations when all alerts are resolved? */
	auto_cancel_escalations: boolean;
	/** Targets for escalation */
	escalation_targets: Array<IncidentIOAlertRouteEscalationTargetPayloadV3Input>;
	when_alert_joins_group?: IncidentIOAlertRouteWhenAlertJoinsGroupPayloadV3Input;
};

export type IncidentIOAlertRouteEscalationTargetPayloadV3Input = {
	escalation_paths?: IncidentIOEngineParamBindingPayloadV3Input;
	users?: IncidentIOEngineParamBindingPayloadV3Input;
};

export type IncidentIOAlertRouteIncidentConfigPayloadV3Input = {
	/** Should triage incidents be declined when alerts are resolved? Required when incident creation is enabled, and must be unset otherwise. */
	auto_decline_enabled?: boolean;
	/** What condition groups must be true for this alert route to create an incident? Only set when incident creation is enabled. */
	condition_groups?: Array<IncidentIOConditionGroupPayloadV3Input>;
	/** Whether incident creation is enabled for this alert route */
	enabled: boolean;
	incident_template?: IncidentIOEngineParamBindingPayloadV3Input;
	membership_teams?: IncidentIOEngineParamBindingPayloadV3Input;
	template?: IncidentIOAlertRouteIncidentTemplatePayloadV3Input;
};

/** The template this alert route applies to the incidents it creates. It must be unset when incident creation is disabled. Disabling incident creation clears a template the route already has. */
export type IncidentIOAlertRouteIncidentTemplatePayloadV3Input = {
	/** Custom fields configuration */
	custom_fields?: Array<IncidentIOAlertRouteCustomFieldBindingPayloadV3Input>;
	incident_mode?: IncidentIOAlertRouteTemplateBindingPayloadV3Input;
	incident_type?: IncidentIOAlertRouteTemplateBindingPayloadV3Input;
	membership_teams?: IncidentIOAlertRouteTemplateBindingPayloadV3Input;
	name: IncidentIOAlertRouteAutoGeneratedTemplateBindingPayloadV3Input;
	severity?: IncidentIOAlertRouteSeverityBindingPayloadV3Input;
	start_in_triage?: IncidentIOAlertRouteTemplateBindingPayloadV3Input;
	summary?: IncidentIOAlertRouteAutoGeneratedTemplateBindingPayloadV3Input;
};

export type IncidentIOAlertRouteSeverityBindingPayloadV3Input = {
	binding?: IncidentIOEngineParamBindingPayloadV3Input;
	/** Strategy for merging severity when multiple alerts create/update the same incident */
	merge_strategy: 'first-wins' | 'max';
};

export type IncidentIOAlertRouteTemplateBindingPayloadV3Input = {
	binding?: IncidentIOEngineParamBindingPayloadV3Input;
};

export type IncidentIOAlertRouteWhenAlertJoinsGroupPayloadV3Input = {
	/** How long to wait before escalating once an alert joins the group, in seconds. Only applies when mode is 'on_each_new_alert', and must be unset when mode is 'on_priority_increase'. Must be between 0 and 3600 (1 hour). */
	grace_period_seconds?: number;
	/** When a subsequent alert joins an existing group, when should we escalate again? */
	mode: 'on_priority_increase' | 'on_each_new_alert';
};

/** One action a branch takes. Set type, and the object of the same name with the action's parameters. */
export type IncidentIOAlertRuleActionV3Input = {
	create_incident?: IncidentIOAlertRuleCreateIncidentActionV3Input;
	escalate?: IncidentIOAlertRuleEscalateActionV3Input;
	/** Identifier for this action, unique within the set. The server assigns one when it is omitted. */
	id?: string;
	post_microsoft_teams?: IncidentIOAlertRulePostActionV3Input;
	post_slack?: IncidentIOAlertRulePostActionV3Input;
	/** Which action to take */
	type: 'escalate' | 'post_slack' | 'post_microsoft_teams' | 'create_incident';
};

/** One block of rules. Inside a block, the first branch whose conditions hold runs. */
export type IncidentIOAlertRuleBlockV3Input = {
	/** One or two branches: an if branch, and optionally an else branch with no condition groups */
	branches: Array<IncidentIOAlertRuleBranchV3Input>;
	/** Identifier for this block, unique within the set. Choose a readable key and send the same one on every update, so the block keeps its identity. */
	id: string;
	message_template?: IncidentIOEngineParamBindingPayloadV3Input;
};

/** A branch of a block, with the conditions that select it and the actions it takes */
export type IncidentIOAlertRuleBranchV3Input = {
	/** The actions to take when the branch holds */
	actions: Array<IncidentIOAlertRuleActionV3Input>;
	/** Branches nested one level deep. Each runs when this branch ran and its own conditions hold, and cannot nest further. */
	branches?: Array<IncidentIOAlertRuleNestedBranchV3Input>;
	/** The branch holds when every condition in any one group holds. A branch with no groups always holds. */
	condition_groups: Array<IncidentIOConditionGroupPayloadV3Input>;
	/** Identifier for this branch, unique within the set. Choose a readable key and send the same one on every update: alert groups are keyed on it. */
	id: string;
};

/** Create an incident from the alert, or attach it to the incident its group already has */
export type IncidentIOAlertRuleCreateIncidentActionV3Input = {
	/** Decline the incident if its alerts resolve before anyone accepts it. Defaults to false. */
	auto_decline?: boolean;
	incident_template?: IncidentIOEngineParamBindingPayloadV3Input;
	/** Create the incident as private. A private alert, or a template whose incident type allows only private incidents, makes it private anyway. Defaults to false. */
	is_private?: boolean;
	membership_teams?: IncidentIOEngineParamBindingPayloadV3Input;
};

/** Page escalation paths or users about the alert. Set escalation_paths, users, or both. */
export type IncidentIOAlertRuleEscalateActionV3Input = {
	/** Cancel the escalation when the alert resolves, or when every alert in its group resolves. Defaults to false. */
	auto_cancel?: boolean;
	escalation_paths?: IncidentIOEngineParamBindingPayloadV3Input;
	/** How long an alert that joins a group with a live page waits before it pages. 0, the default, pages at once. Only used with on_each_new_alert. */
	grace_period_seconds?: number;
	/** How an alert that joins a group pages. on_each_new_alert pages for every alert. on_priority_increase pages a target only when the alert's priority is above every live page the group already has to that target. Defaults to on_each_new_alert. */
	mode?: 'on_priority_increase' | 'on_each_new_alert';
	urgency?: IncidentIOEngineParamBindingPayloadV3Input;
	users?: IncidentIOEngineParamBindingPayloadV3Input;
};

/** A branch nested inside another, with its own conditions and actions */
export type IncidentIOAlertRuleNestedBranchV3Input = {
	/** The actions to take when the branch holds */
	actions: Array<IncidentIOAlertRuleActionV3Input>;
	/** The branch holds when every condition in any one group holds. A branch with no groups always holds. */
	condition_groups: Array<IncidentIOConditionGroupPayloadV3Input>;
	/** Identifier for this branch, unique within the set */
	id: string;
};

/** Post the alert to chat channels */
export type IncidentIOAlertRulePostActionV3Input = {
	/** Whether the channels are public, or one private Slack channel entered by its ID. private needs channels to be exactly one literal Slack channel ID, and only post_slack supports it. Defaults to public. */
	channel_visibility?: 'public' | 'private';
	channels: IncidentIOEngineParamBindingPayloadV3Input;
	/** per_alert posts one message per alert. group_summary posts one message for the alert's group, and one per alert that is not grouped. */
	mode: 'per_alert' | 'group_summary';
};

export type IncidentIOAlertSourceAlertmanagerOptionsV2Input = {
	/** Whether to create one alert per evaluation group or one alert per series within a group */
	one_alert_per_group: boolean;
};

export type IncidentIOAlertSourceAzureDevopsOptionsV2Input = {
	/** Which Azure DevOps projects should this alert source watch for work item updates? IDs can either be IDs of the projects in Azure DevOps, or IDs of catalog entries in the 'Azure DevOps Project' catalog type. */
	project_ids: Array<string>;
};

export type IncidentIOAlertSourceEmailOptionsPayloadV2Input = {
	/** Which PII types to automatically redact from incoming email content before storage */
	redactions: Array<
		'credit_card_numbers' | 'us_social_security_numbers' | 'phone_numbers'
	>;
	/** JavaScript expression to transform email fields into structured alert fields */
	transform_expression?: string;
};

export type IncidentIOAlertSourceHTTPCustomOptionsV2Input = {
	/** JSON path to extract the deduplication key from the payload */
	deduplication_key_path: string;
	/** JavaScript expression that returns an object with all alert fields */
	transform_expression: string;
};

export type IncidentIOAlertSourceHeartbeatOptionsPayloadV2Input = {
	/** Number of consecutive missed pings before an alert fires. */
	failure_threshold?: number;
	/** How long after a missed ping before the heartbeat is considered late, in seconds. If zero, it transitions directly to failing. */
	grace_period_seconds?: number;
	/** How often a ping is expected, in seconds. */
	interval_seconds: number;
};

export type IncidentIOAlertSourceJiraOptionsV2Input = {
	/** Which projects in Jira should this alert source watch for new issues? IDs can either be IDs of the projects in Jira, or ID of catalog entries in the 'Jira Project' catalog type. */
	project_ids: Array<string>;
};

/** Controls how this source's ingest rate limit is split into buckets. */
export type IncidentIOAlertSourceRateLimitShardingV2Input = {
	/** JSON path to a value that splits this source's rate limit into per-value buckets. */
	rate_limit_shard_key_path: string;
};

export type IncidentIOAlertTemplateAttributeBindingPayloadV2Input = {
	/** If set, this is the array value of the step parameter */
	array_value?: Array<IncidentIOEngineParamBindingValuePayloadV2Input>;
	/** Merge strategy for this attribute when alert updates */
	merge_strategy?: 'first_wins' | 'last_wins' | 'append' | 'max' | 'min';
	value?: IncidentIOEngineParamBindingValuePayloadV2Input;
};

export type IncidentIOAlertTemplateAttributePayloadV2Input = {
	/** ID of the alert attribute to set with this binding */
	alert_attribute_id: string;
	binding: IncidentIOAlertTemplateAttributeBindingPayloadV2Input;
};

export type IncidentIOAlertTemplatePayloadV2Input = {
	/** Attributes to set on alerts coming from this source, with a binding describing how to set them. */
	attributes: Array<IncidentIOAlertTemplateAttributePayloadV2Input>;
	description: IncidentIOEngineParamBindingValuePayloadV2Input;
	/** Expressions available for use in bindings within this template */
	expressions: Array<IncidentIOExpressionPayloadV2Input>;
	/** Whether or not alerts produced by this source should be private */
	is_private?: boolean;
	title: IncidentIOEngineParamBindingValuePayloadV2Input;
	visible_to_teams?: IncidentIOEngineParamBindingPayloadV2Input;
};

export type IncidentIOAnnouncementTemplateActionPayloadV2Input = {
	/** Type of this action */
	action_type:
		| 'announcement_post_actions_homepage'
		| 'announcement_post_actions_subscribe'
		| 'announcement_post_actions_join_call'
		| 'announcement_post_actions_jira_ticket'
		| 'announcement_post_actions_internal_status_page'
		| 'announcement_post_actions_public_status_page'
		| 'announcement_post_actions_postmortem'
		| 'announcement_post_actions_create_channel'
		| 'announcement_post_actions_view_alert'
		| 'announcement_post_actions_triage'
		| 'announcement_post_actions_escalate'
		| 'announcement_post_actions_share_update'
		| 'announcement_post_actions_update_status'
		| 'announcement_post_actions_request_access';
	/** Emoji shown on this action's button, as a Slack emoji name */
	emoji?: string;
	/** Position of this action on the post, lowest first */
	rank: number;
};

export type IncidentIOAnnouncementTemplateFieldPayloadV2Input = {
	/** ID of the custom field to show. Required for custom field fields. */
	custom_field_id?: string;
	/** Emoji shown next to this field, as a Slack emoji name */
	emoji?: string;
	/** Type of this field */
	field_type:
		| 'announcement_post_fields_status'
		| 'announcement_post_fields_incident_type'
		| 'announcement_post_fields_severity'
		| 'announcement_post_fields_role'
		| 'announcement_post_fields_description'
		| 'announcement_post_fields_custom_field'
		| 'announcement_post_fields_timestamp'
		| 'announcement_post_fields_creator'
		| 'announcement_post_fields_slack'
		| 'announcement_post_fields_rich_text';
	/** ID of the incident role to show. Required for incident role fields. */
	incident_role_id?: string;
	/** ID of the incident timestamp to show. Required for incident timestamp fields. */
	incident_timestamp_id?: string;
	/** Position of this field on the post, lowest first */
	rank: number;
	rich_text?: IncidentIOAnnouncementTemplateRichTextV2Input;
};

/** Content of a rich text field. The type says how contents is written. */
export type IncidentIOAnnouncementTemplateRichTextV2Input = {
	/** The content, as markdown. Write incident variables as {{name}}, e.g. {{incident.reference}}. */
	contents: string;
	/** How contents is written. Only markdown is supported today. */
	type: 'markdown';
};

/** The targets a level pages. We call each target for 30 seconds, rotating to the next after 60 seconds, and move to the next node if nobody acknowledges within 5 minutes. Those timings are fixed for call routes. */
export type IncidentIOCallRoutePathNodeLevelV3Input = {
	/** The users and schedules to page */
	targets: Array<IncidentIOCallRouteTargetV3Input>;
};

export type IncidentIOCallRoutePathNodePayloadV3Input = {
	/** Unique identifier for this node. Omit it and we'll generate one. */
	id?: string;
	level?: IncidentIOCallRoutePathNodeLevelV3Input;
	/** The type of this node. Available types are: * level: page a set of targets, rotating between them * voicemail: record a message from the caller */
	type: 'level' | 'voicemail';
	voicemail?: IncidentIOCallRoutePathNodeVoicemailV2Input;
};

/** Records a message from the caller, and enriches the resulting alert with the transcript. */
export type IncidentIOCallRoutePathNodeVoicemailV2Input = {
	/** What we read to the caller before recording, via text-to-speech in the route's language, exactly as written */
	greeting_text: string;
};

/** Someone a call route pages when a call comes in. */
export type IncidentIOCallRouteTargetV3Input = {
	/** Uniquely identifies an entity of this type */
	id: string;
	/** How we interrupt this target when we notify them: high or low */
	interruption_level: 'high' | 'low';
	/** Only set for schedule targets, this specifies which users to fetch from the schedule. Use currently_on_call to notify whoever is on call right now across the schedule, all_users to notify every user attached to the schedule, or all_users_for_rota / currently_on_call_for_rota /… */
	schedule_mode?:
		| 'currently_on_call'
		| 'all_users_for_rota'
		| 'all_users'
		| 'currently_on_call_for_rota'
		| 'next_on_call_for_rota'
		| 'next_on_call'
		| '';
	/** For schedule targets, identifies which rota on the schedule the schedule_mode applies to. Required when schedule_mode is all_users_for_rota, currently_on_call_for_rota, or next_on_call_for_rota; must be omitted for other schedule_mode values. */
	selected_rota_id?: string;
	/** Whether a call route target is a user or a schedule */
	type: 'user' | 'schedule';
};

export type IncidentIOCatalogEngineParamBindingPayloadV3Input = {
	/** If set, this is the array value of the step parameter */
	array_value?: Array<IncidentIOCatalogEngineParamBindingValuePayloadV3Input>;
	value?: IncidentIOCatalogEngineParamBindingValuePayloadV3Input;
};

export type IncidentIOCatalogEngineParamBindingValuePayloadV3Input = {
	/** If set, this is the literal value of the step parameter */
	literal?: string;
};

export type IncidentIOCatalogTypeAttributePathItemPayloadV3Input = {
	/** the ID of the attribute to use */
	attribute_id: string;
};

export type IncidentIOCatalogTypeAttributePayloadV3Input = {
	/** Whether this attribute is an array */
	array: boolean;
	/** The attribute to use (if this is a backlink) */
	backlink_attribute?: string;
	/** The ID of this attribute */
	id?: string;
	/** Controls how this attribute is modified */
	mode?:
		| ''
		| 'api'
		| 'dashboard'
		| 'external'
		| 'internal'
		| 'dynamic'
		| 'backlink'
		| 'path';
	/** Unique name of this attribute */
	name: string;
	/** The path to use (if this is an path) */
	path?: Array<IncidentIOCatalogTypeAttributePathItemPayloadV3Input>;
	/** Catalog type name for this attribute */
	type: string;
};

export type IncidentIOConditionGroupPayloadV2Input = {
	/** All conditions in this list must be satisfied for the group to be satisfied */
	conditions: Array<IncidentIOConditionPayloadV2Input>;
};

export type IncidentIOConditionGroupPayloadV3Input = {
	/** All conditions in this list must be satisfied for the group to be satisfied */
	conditions: Array<IncidentIOConditionPayloadV3Input>;
};

export type IncidentIOConditionPayloadV2Input = {
	/** The name of the operation on the subject */
	operation: string;
	/** List of parameter bindings */
	param_bindings: Array<IncidentIOEngineParamBindingPayloadV2Input>;
	/** The reference of the subject in the trigger scope */
	subject: string;
};

export type IncidentIOConditionPayloadV3Input = {
	/** The name of the operation on the subject */
	operation: string;
	/** List of parameter bindings */
	param_bindings: Array<IncidentIOEngineParamBindingPayloadV3Input>;
	/** The reference of the subject in the trigger scope */
	subject: string;
};

export type IncidentIOCustomFieldEntryPayloadV2Input = {
	/** ID of the custom field this entry is linked against */
	custom_field_id: string;
	/** List of values to associate with this entry. Use an empty array to unset the value of the custom field. */
	values: Array<IncidentIOCustomFieldValuePayloadV2Input>;
};

export type IncidentIOCustomFieldFilterByOptionsV2Input = {
	/** This must be an attribute of the catalog type of this custom field. It must be an attribute that points to another catalog type (so not a plain string, number, or boolean attribute). */
	catalog_attribute_id: string;
	/** This must be the ID of a custom field, which must have values of the same type as the attribute you are filtering by. When this filtering field is set on an incident, the options for this custom field will be filtered to only those with the attribute value that matches the value of the filtering… */
	custom_field_id: string;
};

export type IncidentIOCustomFieldFixedFilterOptionsV2Input = {
	/** This must be an attribute of the catalog type of this custom field. It must be an attribute that points to another catalog type (so not a plain string, number, or boolean attribute). */
	catalog_attribute_id: string;
	/** The catalog entry IDs (of the type the attribute points at) that the attribute must reference. The options for this custom field are restricted to entries matching one of these values. */
	values: Array<string>;
};

export type IncidentIOCustomFieldValuePayloadV2Input = {
	/** Unique identifier for the custom field value */
	id?: string;
	/** ID of the catalog entry. You can also use an ExternalID or an Alias of the catalog entry. */
	value_catalog_entry_id?: string;
	/** If the custom field type is 'link', this will contain the value assigned. */
	value_link?: string;
	/** If the custom field type is 'numeric', this will contain the value assigned. */
	value_numeric?: string;
	/** ID of the custom field option */
	value_option_id?: string;
	/** If the custom field type is 'text', this will contain the value assigned. */
	value_text?: string;
	/** Deprecated: please use incident timestamp values instead */
	value_timestamp?: string;
};

export type IncidentIOEngineParamBindingPayloadV2Input = {
	/** If set, this is the array value of the step parameter */
	array_value?: Array<IncidentIOEngineParamBindingValuePayloadV2Input>;
	value?: IncidentIOEngineParamBindingValuePayloadV2Input;
};

export type IncidentIOEngineParamBindingPayloadV3Input = {
	/** If set, this is the array value of the step parameter */
	array_value?: Array<IncidentIOEngineParamBindingValuePayloadV3Input>;
	value?: IncidentIOEngineParamBindingValuePayloadV3Input;
};

export type IncidentIOEngineParamBindingV3Input = {
	/** If array_value is set, this helps render the values */
	array_value?: Array<IncidentIOEngineParamBindingValueV3Input>;
	value?: IncidentIOEngineParamBindingValueV3Input;
};

export type IncidentIOEngineParamBindingValuePayloadV2Input = {
	/** If set, this is the literal value of the step parameter */
	literal?: string;
	/** If set, this is the reference into the trigger scope that is the value of this parameter */
	reference?: string;
};

export type IncidentIOEngineParamBindingValuePayloadV3Input = {
	/** If set, this is the literal value of the step parameter */
	literal?: string;
	/** If set, this is the reference into the trigger scope that is the value of this parameter */
	reference?: string;
};

export type IncidentIOEngineParamBindingValueV3Input = {
	/** If set, this is the literal value of the step parameter */
	literal?: string;
	/** If set, this is the reference into the trigger scope that is the value of this parameter */
	reference?: string;
};

export type IncidentIOEngineParamV3Input = {
	/** Which kinds of binding the dashboard should offer for this parameter. When empty, all types are allowed. */
	allowed_value_types?: Array<'literal' | 'reference' | 'expression'>;
	/** Whether this parameter is an array */
	array: boolean;
	default_value?: IncidentIOEngineParamBindingV3Input;
	/** A string describing the param */
	description: string;
	/** Human readable label for this parameter */
	label: string;
	/** The unique identifier for the parameter */
	name: string;
	/** Whether this parameter is optional */
	optional: boolean;
	/** The type of the parameter */
	type: string;
};

export type IncidentIOEscalationPathNodeDelayV3Input = {
	/** If the delay is relative to a time window, this defines whether we advance when the window is active or inactive */
	delay_interval_condition?: 'active' | 'inactive';
	/** How long to delay before advancing to the next node in the path, in seconds */
	delay_seconds?: number;
	/** If the delay is relative to a time window, this identifies which window it is relative to */
	delay_weekday_interval_config_id?: string;
};

export type IncidentIOEscalationPathNodeEscalationPathV3Input = {
	/** The ID of the escalation path to reassign to */
	escalation_path_id: string;
};

export type IncidentIOEscalationPathNodeIfElsePayloadV3Input = {
	/** Conditions on escalation.urgency that decide which branch to take */
	conditions?: Array<IncidentIOConditionPayloadV3Input>;
	/** The nodes that form the levels if our condition is not met */
	else_path: Array<IncidentIOEscalationPathNodePayloadV3Input>;
	/** The nodes that form the levels if our condition is met */
	then_path: Array<IncidentIOEscalationPathNodePayloadV3Input>;
};

export type IncidentIOEscalationPathNodeLevelV3Input = {
	/** Controls the behaviour of acknowledgements for this level, with 'first' cancelling all other escalations on the same level when someone acks */
	ack_mode?: 'all' | 'first';
	retry_config?: IncidentIOEscalationPathRetryConfigV3Input;
	round_robin_config?: IncidentIOEscalationPathRoundRobinConfigV3Input;
	/** The targets (users or schedules) for this level */
	targets: Array<IncidentIOEscalationPathTargetV3Input>;
	/** If the time to ack is relative to a time window, this defines whether we move when the window is active or inactive */
	time_to_ack_interval_condition?: 'active' | 'inactive';
	/** How long should we wait for this level to acknowledge before proceeding to the next node in the path? */
	time_to_ack_seconds?: number;
	/** If the time to ack is relative to a time window, this identifies which window it is relative to */
	time_to_ack_weekday_interval_config_id?: string;
};

export type IncidentIOEscalationPathNodeLevelWithBindingPayloadV3Input = {
	/** Controls the behaviour of acknowledgements for this level, with 'first' cancelling all other escalations on the same level when someone acks */
	ack_mode?: 'all' | 'first';
	retry_config?: IncidentIOEscalationPathRetryConfigV3Input;
	round_robin_config?: IncidentIOEscalationPathRoundRobinConfigV3Input;
	/** The targets (users or schedules), each concrete or a parameter binding. */
	targets: Array<IncidentIOEscalationPathTargetWithBindingPayloadV3Input>;
	/** If the time to ack is relative to a time window, this defines whether we move when the window is active or inactive */
	time_to_ack_interval_condition?: 'active' | 'inactive';
	/** How long should we wait for this level to acknowledge before proceeding to the next node in the path? */
	time_to_ack_seconds?: number;
	/** If the time to ack is relative to a time window, this identifies which window it is relative to */
	time_to_ack_weekday_interval_config_id?: string;
};

export type IncidentIOEscalationPathNodeNotifyChannelV3Input = {
	/** The targets (Slack channels) for this level */
	targets: Array<IncidentIOEscalationPathTargetV3Input>;
	/** If the time to ack is relative to a time window, this defines whether we move when the window is active or inactive */
	time_to_ack_interval_condition?: 'active' | 'inactive';
	/** How long should we wait for this level to acknowledge before moving on to the next node in the path? */
	time_to_ack_seconds?: number;
	/** If the time to ack is relative to a time window, this identifies which window it is relative to */
	time_to_ack_weekday_interval_config_id?: string;
};

export type IncidentIOEscalationPathNodeNotifyChannelWithBindingPayloadV3Input =
	{
		/** The channels to notify, each concrete or a parameter binding. */
		targets: Array<IncidentIOEscalationPathTargetWithBindingPayloadV3Input>;
		/** If the time to ack is relative to a time window, this defines whether we move when the window is active or inactive */
		time_to_ack_interval_condition?: 'active' | 'inactive';
		/** How long should we wait for this level to acknowledge before moving on to the next node in the path? */
		time_to_ack_seconds?: number;
		/** If the time to ack is relative to a time window, this identifies which window it is relative to */
		time_to_ack_weekday_interval_config_id?: string;
	};

export type IncidentIOEscalationPathNodePayloadV3Input = {
	delay?: IncidentIOEscalationPathNodeDelayV3Input;
	escalation_path?: IncidentIOEscalationPathNodeEscalationPathV3Input;
	/** An ID for this node, unique within the escalation path. This allows you to reference the node in other nodes, such as when configuring a 'repeat' node. */
	id: string;
	if_else?: IncidentIOEscalationPathNodeIfElsePayloadV3Input;
	level?: IncidentIOEscalationPathNodeLevelV3Input;
	notify_channel?: IncidentIOEscalationPathNodeNotifyChannelV3Input;
	repeat?: IncidentIOEscalationPathNodeRepeatV3Input;
	/** The type of this node. Available types are: * level: A set of targets (users or schedules) that should be paged, either all at once, or with a round-robin configuration. * notify_channel: Send the escalation to a Slack channel, where it can be acked by anyone in the channel. * if_else: Branch… */
	type:
		| 'if_else'
		| 'repeat'
		| 'level'
		| 'notify_channel'
		| 'delay'
		| 'voicemail'
		| 'escalation_path';
};

export type IncidentIOEscalationPathNodeRepeatV3Input = {
	/** How many times to repeat these nodes */
	repeat_times: number;
	/** Which node ID we begin repeating from. */
	to_node: string;
};

export type IncidentIOEscalationPathRepeatConfigV3Input = {
	/** When true, incident activity resets the repeat timer. */
	delay_repeat_on_activity: boolean;
	/** Number of seconds we'll wait before repeating an escalation. */
	repeat_after_seconds: number;
};

export type IncidentIOEscalationPathRetryConfigV3Input = {
	/** The total number of times we page this level, counting the initial page. For example, 3 means three notifications in total. Must be between 2 and 10. */
	attempts: number;
	/** How long we wait between attempts at this level, in seconds. Must be a whole number of minutes (divisible by 60). */
	interval_seconds: number;
};

export type IncidentIOEscalationPathRoundRobinConfigV3Input = {
	/** Whether round robin is enabled for this level */
	enabled: boolean;
	/** How long should we wait before rotating to the next target in a round robin, if not set will stick with a single target per level. */
	rotate_after_seconds?: number;
};

export type IncidentIOEscalationPathTargetV3Input = {
	/** Uniquely identifies an entity of this type */
	id: string;
	/** How we interrupt this target when we notify them: high or low */
	interruption_level: 'high' | 'low';
	/** Only set for schedule targets, this specifies which users to fetch from the schedule. Use currently_on_call to notify whoever is on call right now across the schedule, all_users to notify every user attached to the schedule, or all_users_for_rota / currently_on_call_for_rota /… */
	schedule_mode?:
		| 'currently_on_call'
		| 'all_users_for_rota'
		| 'all_users'
		| 'currently_on_call_for_rota'
		| 'next_on_call_for_rota'
		| 'next_on_call'
		| '';
	/** For schedule targets, identifies which rota on the schedule the schedule_mode applies to. Required when schedule_mode is all_users_for_rota, currently_on_call_for_rota, or next_on_call_for_rota; must be omitted for other schedule_mode values. */
	selected_rota_id?: string;
	/** Controls what type of entity this target identifies, such as EscalationPolicy or User */
	type: 'schedule' | 'user' | 'slack_channel' | 'msteams_channel';
};

export type IncidentIOEscalationPathTargetWithBindingPayloadV3Input = {
	binding?: IncidentIOEngineParamBindingPayloadV3Input;
	/** Uniquely identifies a concrete target. Omitted when binding is set. */
	id?: string;
	/** How we interrupt this target when we notify them: high or low */
	interruption_level: 'high' | 'low';
	/** Only set for schedule targets, this specifies which users to fetch from the schedule. */
	schedule_mode?:
		| 'currently_on_call'
		| 'all_users_for_rota'
		| 'all_users'
		| 'currently_on_call_for_rota'
		| 'next_on_call_for_rota'
		| 'next_on_call'
		| '';
	/** For schedule targets, identifies which rota on the schedule the schedule_mode applies to. */
	selected_rota_id?: string;
	/** Controls what type of entity this target identifies, such as EscalationPolicy or User */
	type: 'schedule' | 'user' | 'slack_channel' | 'msteams_channel';
};

export type IncidentIOEscalationPathTemplateNodeIfElsePayloadV3Input = {
	/** Conditions on escalation.urgency that decide which branch to take */
	conditions?: Array<IncidentIOConditionPayloadV3Input>;
	/** The nodes taken if the condition is not met */
	else_path: Array<IncidentIOEscalationPathTemplateNodePayloadV3Input>;
	/** The nodes taken if the condition is met */
	then_path: Array<IncidentIOEscalationPathTemplateNodePayloadV3Input>;
};

export type IncidentIOEscalationPathTemplateNodePayloadV3Input = {
	delay?: IncidentIOEscalationPathNodeDelayV3Input;
	escalation_path?: IncidentIOEscalationPathNodeEscalationPathV3Input;
	/** An ID for this node, unique within the escalation path. This allows you to reference the node in other nodes, such as when configuring a 'repeat' node. */
	id: string;
	if_else?: IncidentIOEscalationPathTemplateNodeIfElsePayloadV3Input;
	level?: IncidentIOEscalationPathNodeLevelWithBindingPayloadV3Input;
	notify_channel?: IncidentIOEscalationPathNodeNotifyChannelWithBindingPayloadV3Input;
	repeat?: IncidentIOEscalationPathNodeRepeatV3Input;
	/** The type of this node. Available types are: * level: A set of targets (users or schedules) that should be paged, either all at once, or with a round-robin configuration. * notify_channel: Send the escalation to a Slack channel, where it can be acked by anyone in the channel. * if_else: Branch… */
	type:
		| 'if_else'
		| 'repeat'
		| 'level'
		| 'notify_channel'
		| 'delay'
		| 'voicemail'
		| 'escalation_path';
};

export type IncidentIOEscalationRespondSnoozeDetailsPayloadV2Input = {
	/** Optional reason for snoozing the escalation */
	reason?: string;
	/** The time at which the snooze should end */
	snooze_until: string;
};

export type IncidentIOExpressionBranchPayloadV2Input = {
	/** When one of these condition groups are satisfied, this branch will be evaluated */
	condition_groups: Array<IncidentIOConditionGroupPayloadV2Input>;
	result: IncidentIOEngineParamBindingPayloadV2Input;
};

export type IncidentIOExpressionBranchPayloadV3Input = {
	/** When one of these condition groups are satisfied, this branch will be evaluated */
	condition_groups: Array<IncidentIOConditionGroupPayloadV3Input>;
	result: IncidentIOEngineParamBindingPayloadV3Input;
};

export type IncidentIOExpressionBranchesOptsPayloadV2Input = {
	/** The branches to apply for this operation */
	branches: Array<IncidentIOExpressionBranchPayloadV2Input>;
	returns: IncidentIOReturnsMetaV2Input;
};

export type IncidentIOExpressionBranchesOptsPayloadV3Input = {
	/** The branches to apply for this operation */
	branches: Array<IncidentIOExpressionBranchPayloadV3Input>;
	returns: IncidentIOReturnsMetaV3Input;
};

export type IncidentIOExpressionCastOptsPayloadV2Input = {
	returns: IncidentIOReturnsMetaV2Input;
};

export type IncidentIOExpressionCastOptsPayloadV3Input = {
	returns: IncidentIOReturnsMetaV3Input;
};

export type IncidentIOExpressionConcatenateOptsPayloadV2Input = {
	/** The reference that you want to concatenate with */
	reference: string;
};

export type IncidentIOExpressionConcatenateOptsPayloadV3Input = {
	/** The reference that you want to concatenate with */
	reference: string;
};

export type IncidentIOExpressionElseBranchPayloadV2Input = {
	result: IncidentIOEngineParamBindingPayloadV2Input;
};

export type IncidentIOExpressionElseBranchPayloadV3Input = {
	result: IncidentIOEngineParamBindingPayloadV3Input;
};

export type IncidentIOExpressionFilterOptsPayloadV2Input = {
	/** The condition groups to apply in this filter. Only one group needs to be satisfied for the filter to pass. */
	condition_groups: Array<IncidentIOConditionGroupPayloadV2Input>;
};

export type IncidentIOExpressionFilterOptsPayloadV3Input = {
	/** The condition groups to apply in this filter. Only one group needs to be satisfied for the filter to pass. */
	condition_groups: Array<IncidentIOConditionGroupPayloadV3Input>;
};

export type IncidentIOExpressionNavigateOptsPayloadV2Input = {
	/** The reference that you want to navigate to */
	reference: string;
};

export type IncidentIOExpressionNavigateOptsPayloadV3Input = {
	/** The reference that you want to navigate to */
	reference: string;
};

export type IncidentIOExpressionOperationPayloadV2Input = {
	branches?: IncidentIOExpressionBranchesOptsPayloadV2Input;
	cast?: IncidentIOExpressionCastOptsPayloadV2Input;
	concatenate?: IncidentIOExpressionConcatenateOptsPayloadV2Input;
	filter?: IncidentIOExpressionFilterOptsPayloadV2Input;
	navigate?: IncidentIOExpressionNavigateOptsPayloadV2Input;
	/** The type of the operation */
	operation_type:
		| 'navigate'
		| 'filter'
		| 'concatenate'
		| 'count'
		| 'min'
		| 'max'
		| 'sum'
		| 'random'
		| 'first'
		| 'parse'
		| 'branches'
		| 'cast';
	parse?: IncidentIOExpressionParseOptsPayloadV2Input;
};

export type IncidentIOExpressionOperationPayloadV3Input = {
	branches?: IncidentIOExpressionBranchesOptsPayloadV3Input;
	cast?: IncidentIOExpressionCastOptsPayloadV3Input;
	concatenate?: IncidentIOExpressionConcatenateOptsPayloadV3Input;
	filter?: IncidentIOExpressionFilterOptsPayloadV3Input;
	navigate?: IncidentIOExpressionNavigateOptsPayloadV3Input;
	/** The type of the operation */
	operation_type:
		| 'navigate'
		| 'filter'
		| 'concatenate'
		| 'count'
		| 'min'
		| 'max'
		| 'sum'
		| 'random'
		| 'first'
		| 'parse'
		| 'branches'
		| 'cast';
	parse?: IncidentIOExpressionParseOptsPayloadV3Input;
};

export type IncidentIOExpressionParseOptsPayloadV2Input = {
	returns: IncidentIOReturnsMetaV2Input;
	/** Source expression that is evaluated to a result */
	source: string;
};

export type IncidentIOExpressionParseOptsPayloadV3Input = {
	returns: IncidentIOReturnsMetaV3Input;
	/** Source expression that is evaluated to a result */
	source: string;
};

export type IncidentIOExpressionPayloadV2Input = {
	else_branch?: IncidentIOExpressionElseBranchPayloadV2Input;
	/** The human readable label of the expression */
	label: string;
	operations: Array<IncidentIOExpressionOperationPayloadV2Input>;
	/** A short ID that can be used to reference the expression */
	reference: string;
	/** The root reference for this expression (i.e. where the expression starts) */
	root_reference: string;
};

export type IncidentIOExpressionPayloadV3Input = {
	else_branch?: IncidentIOExpressionElseBranchPayloadV3Input;
	/** The human readable label of the expression */
	label: string;
	operations: Array<IncidentIOExpressionOperationPayloadV3Input>;
	/** A short ID that can be used to reference the expression */
	reference: string;
	/** The root reference for this expression (i.e. where the expression starts) */
	root_reference: string;
};

/** The new rank for one live glossary entry. */
export type IncidentIOGlossaryEntryRankUpdateV2Input = {
	/** Desired rank for this resource */
	rank: number;
	/** ID of the resource */
	resource_id: string;
};

export type IncidentIOGroupingKeyV3Input = {
	/** A reference to a property of the alert to group on */
	reference: string;
};

export type IncidentIOGroupingSettingsV3Input = {
	/** Use AI to group similar looking alerts. AI alert grouping can only group alerts that are attributed to the same team, so grouping keys must only contain the team alert attribute. Private alerts are not grouped unless AI incident access allows private incidents and alerts. Omit it on an update to… */
	ai_enabled?: boolean;
	/** Optional instructions the model follows when AI groups alerts on this route, such as how the systems you run relate to each other. Up to 2000 characters. */
	ai_instructions?: string;
	/** Whether grouping is enabled */
	enabled: boolean;
	/** Which attributes should this alert route use to group alerts? Only set when grouping is enabled. */
	grouping_keys?: Array<IncidentIOGroupingKeyV3Input>;
	/** How long the grouping window is, in seconds. Must be between 60 (1 minute) and 172800 (48 hours). Only set when grouping is enabled. */
	window_seconds?: number;
	/** Controls how the grouping window behaves. 'rolling' keeps the window open for window_seconds after the most recent alert, so the group stays open as long as alerts keep arriving. 'fixed' opens the window when the first alert arrives and always closes window_seconds later, regardless of any… */
	window_type?: 'rolling' | 'fixed';
};

export type IncidentIOIPAllowlistItemV1Input = {
	/** A label to help identify this IP or prefix */
	label?: string;
	/** An IP address or a CIDR IP prefix to allow */
	value: string;
};

export type IncidentIOIncidentEditPayloadV2Input = {
	/** The call URL attached to this incident */
	call_url?: string;
	/** Set the incident's custom fields to these values */
	custom_field_entries?: Array<IncidentIOCustomFieldEntryPayloadV2Input>;
	/** Assign incident roles to these people */
	incident_role_assignments?: Array<IncidentIOIncidentRoleAssignmentPayloadV2Input>;
	/** Incident status to move the incident to. Allowed transitions are: - Moving between statuses within the same category (e.g. between active statuses) - Resolving an incident by moving from active/triage to a post-incident or closed status - Closing an incident from a post-incident status When… */
	incident_status_id?: string;
	/** Assign the incident's timestamps to these values */
	incident_timestamp_values?: Array<IncidentIOIncidentTimestampValuePayloadV2Input>;
	/** Explanation of the incident */
	name?: string;
	/** The ID of the current severity of this incident */
	severity_id?: string;
	/** Override the name of the incident Slack channel */
	slack_channel_name_override?: string;
	/** Detailed description of the incident */
	summary?: string;
};

export type IncidentIOIncidentFormLifecycleElementConfigV3Input = {
	/** Whether the free-text comment must be filled in, for anyone giving investigation feedback */
	require_comment?: boolean;
};

export type IncidentIOIncidentFormLifecycleElementPayloadV3Input = {
	/** Whether the user can explicitly choose no value. Only meaningful for custom field elements. */
	can_select_no_value?: boolean;
	config?: IncidentIOIncidentFormLifecycleElementConfigV3Input;
	/** The custom field this element edits. Set only when element_type is custom_field. */
	custom_field_id?: string;
	default_value?: IncidentIOEngineParamBindingPayloadV3Input;
	/** Description shown beside this element, as markdown */
	description?: string;
	/** What this element captures */
	element_type:
		| 'name'
		| 'status'
		| 'severity'
		| 'incident_role'
		| 'incident_type'
		| 'summary'
		| 'custom_field'
		| 'timestamp'
		| 'update_message'
		| 'next_update_in'
		| 'triage'
		| 'visibility'
		| 'divider'
		| 'text'
		| 'incident_attachments'
		| 'slack_channel'
		| 'announce_retro_incident'
		| 'enter_post_incident_flow'
		| 'investigation_feedback';
	/** Identifier of an existing divider or text element. Omit when adding an element. */
	id?: string;
	/** The incident role this element assigns. Set only when element_type is incident_role. */
	incident_role_id?: string;
	/** The incident timestamp this element sets. Set only when element_type is timestamp. */
	incident_timestamp_id?: string;
	/** Placeholder text shown in the empty field */
	placeholder?: string;
	/** When this element must be filled in */
	required_if?: 'check_engine_config' | 'always_require' | 'never_require';
	/** Condition groups that make this element required. Used when required_if is check_engine_config. */
	required_if_condition_groups?: Array<IncidentIOConditionGroupPayloadV3Input>;
	/** The element is shown when any of these condition groups match. Unset means it is always shown. */
	show_if_condition_groups?: Array<IncidentIOConditionGroupPayloadV3Input>;
};

export type IncidentIOIncidentRoleAssignmentPayloadV2Input = {
	assignee?: IncidentIOUserReferencePayloadV2Input;
	/** Unique ID of an incident role. Note that the 'reporter' role can only be assigned when creating an incident. */
	incident_role_id: string;
};

export type IncidentIOIncidentTemplateAutoGeneratedBindingPayloadV1Input = {
	/** Whether this attribute is autogenerated using AI or not */
	autogenerated?: boolean;
	binding?: IncidentIOEngineParamBindingPayloadV3Input;
};

export type IncidentIOIncidentTemplateBindingPayloadV1Input = {
	binding?: IncidentIOEngineParamBindingPayloadV3Input;
};

/** The values an incident template applies to the incidents it creates. */
export type IncidentIOIncidentTemplateConfigPayloadV1Input = {
	/** Custom fields configuration */
	custom_fields?: Array<IncidentIOIncidentTemplateCustomFieldBindingPayloadV1Input>;
	incident_mode?: IncidentIOIncidentTemplateBindingPayloadV1Input;
	incident_type?: IncidentIOIncidentTemplateBindingPayloadV1Input;
	name: IncidentIOIncidentTemplateAutoGeneratedBindingPayloadV1Input;
	severity?: IncidentIOIncidentTemplateSeverityBindingPayloadV1Input;
	start_in_triage?: IncidentIOIncidentTemplateBindingPayloadV1Input;
	summary?: IncidentIOIncidentTemplateAutoGeneratedBindingPayloadV1Input;
	workspace?: IncidentIOIncidentTemplateBindingPayloadV1Input;
};

export type IncidentIOIncidentTemplateCustomFieldBindingPayloadV1Input = {
	binding: IncidentIOEngineParamBindingPayloadV3Input;
	/** ID of the custom field */
	custom_field_id: string;
	/** The strategy to use when multiple alerts match this route */
	merge_strategy: 'first-wins' | 'last-wins' | 'append';
};

export type IncidentIOIncidentTemplateSeverityBindingPayloadV1Input = {
	binding?: IncidentIOEngineParamBindingPayloadV3Input;
	/** Strategy for merging severity when multiple alerts create/update the same incident */
	merge_strategy: 'first-wins' | 'max';
};

export type IncidentIOIncidentTimestampValuePayloadV2Input = {
	/** The id of the incident timestamp that this incident timestamp value is associated with. */
	incident_timestamp_id: string;
	/** The current value of this timestamp, for this incident */
	value?: string;
};

export type IncidentIOMaintenanceWindowEscalationTargetPayloadV1Input = {
	escalation_paths?: IncidentIOEngineParamBindingPayloadV2Input;
	users?: IncidentIOEngineParamBindingPayloadV2Input;
};

/** A channel to receive notifications about this maintenance window */
export type IncidentIOMaintenanceWindowNotifyChannelPayloadV1Input = {
	/** The external provider channel ID (e.g. Slack channel ID) */
	channel_id: string;
	/** Human readable name of the channel */
	channel_name?: string;
	/** The type of channel (e.g. public, private) */
	channel_type: string;
};

export type IncidentIONewSlackUserGroupPayloadV2Input = {
	/** Description of the user group */
	description: string;
	/** Handle of the user group */
	handle: string;
	/** Name of the user group */
	name: string;
	/** Slack workspace ID where the user group should be created. Required for Enterprise Grid organizations with multiple workspaces. */
	slack_team_id?: string;
};

/** Represents a partial entry update, allowing selective field updates */
export type IncidentIOPartialEntryPayloadV3Input = {
	/** If specified, will update the aliases of the entry. When omitted, preserves the existing aliases. */
	aliases?: Array<string>;
	/** The attribute values to apply to this entry */
	attribute_values: {
		[key: string]: IncidentIOCatalogEngineParamBindingPayloadV3Input;
	};
	/** Aliases your organisation adds to an entry of a catalog type that incident.io syncs, such as a schedule or escalation path, which you can't change aliases on directly. Omit this or send null to keep the entry's current custom aliases, send an empty list to clear them, or send a list to replace… */
	custom_aliases?: Array<string>;
	/** ID of the relevant catalog entry */
	entry_id: string;
	/** If specified, will update the external ID of the entry. When omitted, preserves the existing external ID. */
	external_id?: string;
	/** If specified, will update the name of the entry. When omitted, preserves the existing name. */
	name?: string;
	/** If specified, will update the rank of the entry. When omitted, rank will be set to null (allowing rank removal), unless incident.io syncs the catalog type, in which case the existing rank is preserved. */
	rank?: number;
};

/** A one-off rule to write. Send an existing rule's ID to keep it stable, and omit it for a rule you are adding. */
export type IncidentIOPayConfigOneOffRulePayloadV2Input = {
	/** When this rule stops applying */
	end_at: string;
	/** An existing rule's ID, to keep it stable. Omit for a new rule. */
	id?: string;
	/** Human readable name for this rule */
	name: string;
	/** Rate paid while this rule applies, in the lowest denomination of the config's currency */
	rate_cents: number;
	/** When this rule starts applying */
	start_at: string;
};

/** A weekly rule to write. Send an existing rule's ID to keep it stable, and omit it for a rule you are adding. */
export type IncidentIOPayConfigWeeklyRulePayloadV2Input = {
	/** Time of day this rule ends, in 24 hour format. Equal to start_time means it runs for the whole day. */
	end_time: string;
	/** An existing rule's ID, to keep it stable. Omit for a new rule. */
	id?: string;
	/** Rate paid while this rule applies, in the lowest denomination of the config's currency */
	rate_cents: number;
	/** Time of day this rule starts, in 24 hour format */
	start_time: string;
	/** Days of the week this rule applies on */
	weekdays: Array<
		| 'monday'
		| 'tuesday'
		| 'wednesday'
		| 'thursday'
		| 'friday'
		| 'saturday'
		| 'sunday'
	>;
};

/** Narrows one of a report's schedules to some of its rotations. */
export type IncidentIOPayReportRotationFilterV2Input = {
	/** Which of the schedule's rotations to include. To include all of them, leave this schedule out of rotation_filters rather than listing every rotation here. */
	rotation_ids: Array<string>;
	/** The schedule to narrow. Must also appear in schedule_ids. */
	schedule_id: string;
};

export type IncidentIOPolicyAssignmentRulesPayloadV2Input = {
	/** Bindings which define the user to be assigned. We will assign the first user which evaluates; the rest are fallback values */
	bindings: Array<IncidentIOEngineParamBindingPayloadV2Input>;
	reminder_cadence_after?: IncidentIOPolicyReminderCadenceV2Input;
	reminder_cadence_before?: IncidentIOPolicyReminderCadenceV2Input;
	/** List of hours relative to when the finding was detected to remind the assignee. Non-negative only; 0 means immediately on detection. Only valid for policy types that support detection reminders (e.g. schedule). */
	reminder_detected_date_offset_hours?: Array<number>;
	/** List of hours relative to the due date to remind the assignee. Negative values are before the due date, positive after. */
	reminder_due_date_offset_hours: Array<number>;
};

/** Set when policy_type is debrief. */
export type IncidentIOPolicyDebriefPayloadV2Input = {
	due_date_config?: IncidentIOPolicyDueDateConfigPayloadV2Input;
	/** Conditions a debrief must satisfy to be compliant */
	requirements: Array<IncidentIOConditionGroupPayloadV2Input>;
	/** Requires the policies.run.private_incidents scope */
	run_on_private_incidents?: boolean;
};

export type IncidentIOPolicyDueDateConfigPayloadV2Input = {
	/** If set, the policy only applies to resources from this timestamp onwards */
	applies_from?: string;
	/** Timezone the due date is calculated in. Only meaningful when calculation_type is weekdays. */
	calculation_timezone?: string;
	calculation_type: 'seven_days' | 'weekdays';
	days: IncidentIOEngineParamBindingPayloadV2Input;
	/** Timestamp the due date counts from */
	incident_timestamp_id: string;
};

/** Set when policy_type is follow_up. */
export type IncidentIOPolicyFollowUpPayloadV2Input = {
	due_date_config?: IncidentIOPolicyDueDateConfigPayloadV2Input;
	/** Conditions a follow-up must satisfy to be compliant, e.g. 'is exported to Jira' */
	requirements: Array<IncidentIOConditionGroupPayloadV2Input>;
	/** Requires the policies.run.private_incidents scope */
	run_on_private_incidents?: boolean;
};

/** Set when policy_type is on_call_readiness. The assignee is always the user the finding is about and cannot be configured. */
export type IncidentIOPolicyOnCallReadinessPayloadV2Input = {
	/** advisory reports only; blocking also prevents users saving non-compliant notification rules. Defaults to advisory. */
	enforcement?: 'advisory' | 'blocking';
	/** The high interruption level rules the policy requires. */
	high_interruption_level?: Array<IncidentIOPolicyReadinessRuleV2Input>;
	/** Deprecated: use high_interruption_level, which always has the same value. */
	high_urgency?: Array<IncidentIOPolicyReadinessRuleV2Input>;
	/** The low interruption level rules the policy requires. */
	low_interruption_level?: Array<IncidentIOPolicyReadinessRuleV2Input>;
	/** Deprecated: use low_interruption_level, which always has the same value. */
	low_urgency?: Array<IncidentIOPolicyReadinessRuleV2Input>;
};

/** Set when policy_type is post_mortem. */
export type IncidentIOPolicyPostMortemPayloadV2Input = {
	due_date_config?: IncidentIOPolicyDueDateConfigPayloadV2Input;
	/** Conditions a post-mortem must satisfy to be compliant */
	requirements: Array<IncidentIOConditionGroupPayloadV2Input>;
	/** Requires the policies.run.private_incidents scope */
	run_on_private_incidents?: boolean;
};

export type IncidentIOPolicyReadinessRuleV2Input = {
	/** How quickly the method must fire to count */
	max_delay_seconds?: number;
	method_types: Array<
		| 'slack'
		| 'email'
		| 'app'
		| 'sms'
		| 'phone'
		| 'live_call'
		| 'slack_channel'
		| 'microsoft_teams'
		| 'microsoft_teams_channel'
		| 'whatsapp_message'
	>;
};

/** A recurring reminder, which repeats once per interval until the finding is resolved. */
export type IncidentIOPolicyReminderCadenceV2Input = {
	/** How often to send the reminder, stepping in fixed durations from the due date. */
	interval: 'daily' | 'weekly';
};

/** Detects gaps in on-call coverage. Set when policy_type is schedule. */
export type IncidentIOPolicyScheduleV2Input = {
	/** Evaluate coverage across the whole schedule, or per rotation. Defaults to schedule. */
	evaluation_level?: 'schedule' | 'rotation';
	requirement_type: 'contiguous';
};

export type IncidentIORetrospectiveIncidentOptionsV2Input = {
	/** The external ID (e.g. the 123 in INC-123) to assign to the incident. This can be useful when importing incidents. If you want to use this field, you'll need to talk to us first. */
	external_id?: number;
	/** The URL of the postmortem, if there is one */
	postmortem_document_url?: string;
	/** Pass the ID of a Slack channel to attach the incident to an existing channel. If not provided, no Slack channel will be created for this retrospective incident. */
	slack_channel_id?: string;
};

export type IncidentIOReturnsMetaV2Input = {
	/** Whether the return value should be single or multi-value */
	array: boolean;
	/** Expected return type of this expression (what to try casting the result to) */
	type: string;
};

export type IncidentIOReturnsMetaV3Input = {
	/** Whether the return value should be single or multi-value */
	array: boolean;
	/** Expected return type of this expression (what to try casting the result to) */
	type: string;
};

export type IncidentIOScheduleConfigCreatePayloadV2Input = {
	rotations?: Array<IncidentIOScheduleRotationCreatePayloadV2Input>;
};

export type IncidentIOScheduleConfigUpdatePayloadV2Input = {
	rotations?: Array<IncidentIOScheduleRotationUpdatePayloadV2Input>;
};

export type IncidentIOScheduleCreatePayloadV2Input = {
	/** Annotations that can track metadata about the schedule */
	annotations?: { [key: string]: string };
	config?: IncidentIOScheduleConfigCreatePayloadV2Input;
	holidays_public_config?: IncidentIOScheduleHolidaysPublicConfigPayloadV2Input;
	/** Name of the schedule */
	name?: string;
	/** IDs of teams that own this schedule */
	team_ids?: Array<string>;
	/** Timezone of the schedule */
	timezone?: string;
};

export type IncidentIOScheduleHolidaysPublicConfigPayloadV2Input = {
	/** ISO 3166-1 alpha-2 country codes for the countries that this schedule is configured to view holidays for */
	country_codes: Array<string>;
};

export type IncidentIOScheduleLayerCreatePayloadV2Input = {
	/** Unique identifier of the layer */
	id?: string;
	/** Name of the layer */
	name: string;
};

export type IncidentIOScheduleLayerUpdatePayloadV2Input = {
	/** Unique identifier of the layer */
	id?: string;
	/** Name of the layer */
	name?: string;
};

export type IncidentIOScheduleReplicaCreatePayloadV2Input = {
	/** How many days ahead to mirror this schedule into the external provider. Defaults to 14 if not set; maximum 90. */
	mirror_window_days?: number;
	/** The ID of a user in the external provider that will be assigned whenever nobody is on-call in the incident.io schedule. External providers typically require someone to always be on-call, so this user fills gaps where incident.io has no one scheduled. */
	replica_fallback_user_id: string;
	/** The external provider where this schedule is replicated to */
	replica_provider: 'native' | 'pagerduty' | 'opsgenie' | 'jsm';
	/** The ID of the schedule in the external provider that this replica syncs to. For PagerDuty this is the schedule ID (e.g. PO8107X), for Opsgenie the schedule ID, and for Jira Service Management the schedule ID. */
	replica_provider_id: string;
	/** The specific rotation and layer combinations from the schedule to replicate. Each source identifies a single layer within a rotation to sync to the external provider. */
	sources: Array<IncidentIOScheduleReplicaSourceV2Input>;
};

export type IncidentIOScheduleReplicaSourceV2Input = {
	/** The ID of the layer within the rotation to replicate. Rotations can have multiple layers that stack on top of each other, and you must specify which layer to replicate. */
	layer_id: string;
	/** The ID of the rotation within the schedule to replicate. Each schedule can have multiple rotations, and you can choose which ones to include in the replica. */
	rotation_id: string;
};

export type IncidentIOScheduleRotationCreatePayloadV2Input = {
	/** When this version of the rotation takes effect. A rotation can appear multiple times in `rotations` with the same `id` to schedule changes ahead of time: each version applies from its `effective_from` until the next version's. Leave it unset on a rotation's first or only version. */
	effective_from?: string;
	/** Determines when shifts change hands and who takes them: the first user in `users` comes on shift at this time, handing over to the next user after each `handovers` interval, cycling through the list — for example, weekly handovers from a Monday 09:00 give week-long shifts that change hands on… */
	handover_start_at?: string;
	/** The cadence shifts hand over on. With more than one entry, the intervals apply in turn — for example, one day then three days produces alternating one-day and three-day shifts. */
	handovers?: Array<IncidentIOScheduleRotationHandoverV2Input>;
	/** Unique identifier of the rotation */
	id?: string;
	layers?: Array<IncidentIOScheduleLayerCreatePayloadV2Input>;
	/** Name of the rotation */
	name: string;
	/** Scheduling algorithm to use for this rotation. 'fair' balances workload by considering handover duration, while 'sequential' uses simple round-robin rotation through users. Only applies when you have asymmetric handovers (e.g., 2 days then 5 days). */
	scheduling_mode?: 'fair' | 'sequential';
	/** The people in the rotation, in the order they take shifts. */
	users?: Array<IncidentIOUserReferencePayloadV2Input>;
	/** DEPRECATED: Use working_intervals instead. */
	working_interval?: Array<IncidentIOScheduleRotationWorkingIntervalCreatePayloadV2Input>;
	working_intervals?: Array<IncidentIOScheduleRotationWorkingIntervalCreatePayloadV2Input>;
};

export type IncidentIOScheduleRotationHandoverV2Input = {
	interval: number;
	/** How often a handover occurs */
	interval_type: 'hourly' | 'daily' | 'weekly';
};

export type IncidentIOScheduleRotationUpdatePayloadV2Input = {
	/** When this version of the rotation takes effect. A rotation can appear multiple times in `rotations` with the same `id` to schedule changes ahead of time: each version applies from its `effective_from` until the next version's. Leave it unset on a rotation's first or only version. */
	effective_from?: string;
	/** Determines when shifts change hands and who takes them: the first user in `users` comes on shift at this time, handing over to the next user after each `handovers` interval, cycling through the list — for example, weekly handovers from a Monday 09:00 give week-long shifts that change hands on… */
	handover_start_at?: string;
	/** The cadence shifts hand over on. With more than one entry, the intervals apply in turn — for example, one day then three days produces alternating one-day and three-day shifts. */
	handovers?: Array<IncidentIOScheduleRotationHandoverV2Input>;
	/** Unique identifier of the rotation */
	id?: string;
	layers?: Array<IncidentIOScheduleLayerUpdatePayloadV2Input>;
	/** Name of the rotation */
	name?: string;
	/** Scheduling algorithm to use for this rotation. 'fair' balances workload by considering handover duration, while 'sequential' uses simple round-robin rotation through users. Only applies when you have asymmetric handovers (e.g., 2 days then 5 days). */
	scheduling_mode?: 'fair' | 'sequential';
	/** The people in the rotation, in the order they take shifts. */
	users?: Array<IncidentIOUserReferencePayloadV2Input>;
	/** DEPRECATED: Use working_intervals instead. */
	working_interval?: Array<IncidentIOScheduleRotationWorkingIntervalV2Input>;
	working_intervals?: Array<IncidentIOScheduleRotationWorkingIntervalV2Input>;
};

export type IncidentIOScheduleRotationWorkingIntervalCreatePayloadV2Input = {
	/** End time of the interval, in 24hr format */
	end_time: string;
	/** Start time of the interval, in 24hr format */
	start_time: string;
	/** Weekdays for use with a schedule */
	weekday:
		| 'monday'
		| 'tuesday'
		| 'wednesday'
		| 'thursday'
		| 'friday'
		| 'saturday'
		| 'sunday';
};

export type IncidentIOScheduleRotationWorkingIntervalV2Input = {
	/** End time of the interval, in 24hr format */
	end_time: string;
	/** Start time of the interval, in 24hr format */
	start_time: string;
	/** Weekdays for use with a schedule */
	weekday:
		| 'monday'
		| 'tuesday'
		| 'wednesday'
		| 'thursday'
		| 'friday'
		| 'saturday'
		| 'sunday';
};

export type IncidentIOScheduleSyncRuleCreatePayloadV2Input = {
	/** Annotations that track metadata about this resource */
	annotations?: { [key: string]: string };
	/** IDs of users to always keep in the Slack user group, regardless of who is on call. Each must be an active user in your organisation. Defaults to none. */
	permanent_member_user_ids?: Array<string>;
	/** If set, scopes the rule to a single rotation on the schedule. When unset, all rotations are synced. */
	rotation_id?: string;
	/** The sync target to link to */
	schedule_sync_target_id: string;
	/** Which schedule members sync to the user group */
	sync_type: 'on_call' | 'all_users' | 'next_on_call';
};

export type IncidentIOScheduleSyncTargetCreatePayloadV2Input = {
	/** Whether the incident.io bot should be added to the group */
	add_bot_to_group: boolean;
	/** Annotations that track metadata about this resource */
	annotations?: { [key: string]: string };
	new_slack_user_group?: IncidentIONewSlackUserGroupPayloadV2Input;
	/** Slack ID of an existing user group to sync to. Mutually exclusive with new_slack_user_group; exactly one must be set. */
	slack_user_group_id?: string;
};

export type IncidentIOScheduleUpdatePayloadV2Input = {
	/** Annotations that can track metadata about the schedule */
	annotations?: { [key: string]: string };
	config?: IncidentIOScheduleConfigUpdatePayloadV2Input;
	holidays_public_config?: IncidentIOScheduleHolidaysPublicConfigPayloadV2Input;
	/** Name of the schedule */
	name?: string;
	/** IDs of teams that own this schedule */
	team_ids?: Array<string>;
	/** Timezone of the schedule */
	timezone?: string;
};

export type IncidentIOStatusPageIncidentAffectedComponentV2Input = {
	/** The ID of the affected component. This may be found by calling the ShowStatusPageStructure endpoint. */
	component_id: string;
	/** The status of the relevant component in a status page incident */
	component_status:
		| 'operational'
		| 'degraded_performance'
		| 'partial_outage'
		| 'full_outage';
};

export type IncidentIOStatusPageMaintenanceAffectedComponentV2Input = {
	/** The ID of the affected component. This may be found by calling the ShowStatusPageStructure endpoint. */
	component_id: string;
	/** The status of the relevant component in a status page maintenance window */
	component_status: 'operational' | 'under_maintenance';
};

/** A single update in the reconstructed timeline of a retrospective status page incident. */
export type IncidentIOStatusPageRetrospectiveIncidentUpdateV2Input = {
	/** An array of mappings from component ID to component status at the time this update was published */
	component_statuses?: Array<IncidentIOStatusPageIncidentAffectedComponentV2Input>;
	/** Current status for this incident */
	incident_status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
	/** Markdown update on what's changed about this status page incident */
	message: string;
	/** When this update was published. Must be in the past. */
	published_at: string;
};

export type IncidentIOStepConfigPayloadV2Input = {
	/** Reference to an expression that returns resources to run this step over */
	for_each?: string;
	/** Unique ID of this step in a workflow */
	id: string;
	/** Unique name of the step in the engine */
	name: string;
	/** List of parameter bindings */
	param_bindings: Array<IncidentIOEngineParamBindingPayloadV2Input>;
};

/** Datadog-specific credential updates */
export type IncidentIOTelemetryDatadogUpdateConfigV2Input = {
	/** New Datadog API key */
	api_key?: string;
	/** New Datadog Application key */
	app_key?: string;
};

/** Grafana-specific credential and endpoint updates */
export type IncidentIOTelemetryGrafanaUpdateConfigV2Input = {
	/** New Grafana service account token */
	api_key?: string;
	/** Grafana API URL (without protocol) */
	api_url?: string;
};

export type IncidentIOUserReferencePayloadV2Input = {
	/** The user's email address, matching the email on their Slack account */
	email?: string;
	/** The incident.io ID of a user */
	id?: string;
	/** The ID of the user's Slack account. */
	slack_user_id?: string;
};

export type IncidentIOWeekdayIntervalConfigV3Input = {
	/** The unique identifier for this set of working intervals */
	id: string;
	/** A human readable label for this set of working intervals */
	name: string;
	/** How to interpret all the intervals */
	timezone: string;
	weekday_intervals: Array<IncidentIOWeekdayIntervalV3Input>;
};

export type IncidentIOWeekdayIntervalV3Input = {
	/** End time of the interval, in 24hr format */
	end_time: string;
	/** Start time of the interval, in 24hr format */
	start_time: string;
	/** Weekdays for use within an escalation path */
	weekday:
		| 'monday'
		| 'tuesday'
		| 'wednesday'
		| 'thursday'
		| 'friday'
		| 'saturday'
		| 'sunday';
};

export type IncidentIOWorkflowDelayV2Input = {
	/** If this workflow is delayed, whether the conditions should be rechecked between trigger firing and execution */
	conditions_apply_over_delay: boolean;
	/** Delay in seconds between trigger firing and running the workflow */
	for_seconds: number;
};

export type IncidentIOWorkflowFormFieldPayloadV2Input = {
	/** Whether this field holds a list of values rather than a single value */
	array?: boolean;
	/** Optional help text shown beneath the field */
	description?: string;
	/** Stable identifier for this field; omit to create a new field */
	id?: string;
	/** The key used to reference this field in the workflow scope */
	key: string;
	/** Whether this field must be filled in when running the workflow */
	required?: boolean;
	/** Human readable title shown in the form */
	title: string;
	/** The engine resource type of this field */
	type: string;
};

export type IncidentIOAPIKeyActorV1 = {
	/** Unique identifier for this API key */
	id?: string | null;
	/** The name of the API key, for the user's reference */
	name?: string | null;
};

export type IncidentIOAPIKeyActorV2 = {
	/** Unique identifier for this API key */
	id?: string | null;
	/** The name of the API key, for the user's reference */
	name?: string | null;
};

export type IncidentIOAPIKeyRoleV1 = {
	/** Human readable description of the role */
	description?: string | null;
	/** API key role name */
	name?: string | null;
};

export type IncidentIOAPIKeyTeamRoleV1 = {
	/** Human readable description of the role */
	description?: string | null;
	/** API key role name that may be granted for team-scoped access */
	name?: string | null;
};

export type IncidentIOAPIKeyV1 = {
	/** Freeform notes about this API key */
	comments?: string | null;
	/** When the API key was created */
	created_at?: string | null;
	creator?: IncidentIOActorV1 | null;
	/** When this API key stops working. If it's not set, the key never expires. */
	expires_at?: string | null;
	/** Unique identifier for this API key */
	id?: string | null;
	/** When the key was last used to authenticate a request */
	last_used_at?: string | null;
	/** The name of the API key, for the user's reference */
	name?: string | null;
	/** The account-level roles assigned to this API key */
	roles?: Array<IncidentIOAPIKeyRoleV1> | null;
	/** IDs of teams that this API key is scoped to */
	team_ids?: Array<string> | null;
	/** The team-level roles assigned to this API key */
	team_roles?: Array<IncidentIOAPIKeyTeamRoleV1> | null;
	/** When the current token for this API was last issued. This is the last time the token was rotated, or when it was initially created. Older tokens may remain valid for up to an hour after they have been rotated, configured when you call the rotate endpoint. */
	token_last_issued_at?: string | null;
};

export type IncidentIOAPIKeysCreateResultV1 = {
	api_key?: IncidentIOAPIKeyV1 | null;
	/** The bearer token to use in API requests. This is the only time the token is returned — store it securely. */
	token?: string | null;
};

export type IncidentIOAPIKeysListResultV1 = {
	api_keys?: Array<IncidentIOAPIKeyV1> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV1 | null;
};

export type IncidentIOAPIKeysRotateResultV1 = {
	api_key?: IncidentIOAPIKeyV1 | null;
	/** The new bearer token to use in API requests. This is the only time the token is returned — store it securely. */
	token?: string | null;
};

export type IncidentIOAPIKeysShowResultV1 = {
	api_key?: IncidentIOAPIKeyV1 | null;
};

export type IncidentIOAPIKeysUpdateResultV1 = {
	api_key?: IncidentIOAPIKeyV1 | null;
};

/** An access group is a named group of users. Access grants give a group its privileges, and every member of the group gets them. Every organisation has base groups (Owner, Admin and Standard), which can be listed and granted privileges but not changed or deleted. Membership is managed in the… */
export type IncidentIOAccessGroupV2 = {
	/** Optional description of who belongs in this group */
	description?: string | null;
	/** Unique identifier for this access group */
	id?: string | null;
	/** Human-readable name, unique within the organisation */
	name?: string | null;
	/** Stable identifier, unique within the organisation. Base groups use owner, admin and standard. Generated from the name when omitted on create, and cannot be changed later. */
	slug?: string | null;
	/** base for the groups every organisation has, which cannot be changed or deleted, or custom for groups you create */
	type?: string | null;
};

export type IncidentIOActionV3 = {
	assignee?: IncidentIOUserV2 | null;
	/** When the action was completed */
	completed_at?: string | null;
	/** When the action was created */
	created_at?: string | null;
	creator?: IncidentIOActorV2 | null;
	/** Description of the action */
	description?: string | null;
	/** Unique identifier for the action */
	id?: string | null;
	/** Unique identifier of the incident the action belongs to */
	incident_id?: string | null;
	/** Status of the action */
	status?: string | null;
	/** When the action was last updated */
	updated_at?: string | null;
};

export type IncidentIOActionsCreateResultV3 = {
	action?: IncidentIOActionV3 | null;
};

export type IncidentIOActionsListResultV3 = {
	actions?: Array<IncidentIOActionV3> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
};

export type IncidentIOActionsShowResultV3 = {
	action?: IncidentIOActionV3 | null;
};

export type IncidentIOActionsUpdateResultV3 = {
	action?: IncidentIOActionV3 | null;
};

export type IncidentIOActivityActionRefV2 = {
	/** The action. Fetch it from GET /v2/actions/{id}. */
	action_id?: string | null;
	actor?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityActionUpdatedV2 = {
	/** The action that changed. Fetch it from GET /v2/actions/{id}. */
	action_id?: string | null;
	new_assignee?: IncidentIOUserV2 | null;
	/** Status after, when the status changed */
	new_status?: string | null;
	previous_assignee?: IncidentIOUserV2 | null;
	/** Status before, when the status changed */
	previous_status?: string | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityAlertRefV2 = {
	actor?: IncidentIOActorV2 | null;
	/** The alert. Fetch it from GET /v2/alerts/{id}. */
	alert_id?: string | null;
};

export type IncidentIOActivityCustomFieldValueUpdateV2 = {
	custom_field?: IncidentIOCustomFieldTypeInfoV2 | null;
	/** Values after the change, up to 100 of them */
	new_values?: Array<IncidentIOCustomFieldValueV2> | null;
	/** How many values there are now, which can exceed the array above */
	new_values_count?: number | null;
	/** Values before the change, up to 100 of them */
	previous_values?: Array<IncidentIOCustomFieldValueV2> | null;
	/** How many values there were before, which can exceed the array above */
	previous_values_count?: number | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityEscalationAcknowledgedV2 = {
	acknowledger?: IncidentIOUserV2 | null;
	/** The escalation that was acknowledged */
	escalation_id?: string | null;
};

export type IncidentIOActivityEscalationCreatedV2 = {
	creator?: IncidentIOActorV2 | null;
	/** Users this escalation paged */
	escalated_to_users?: Array<IncidentIOUserV2> | null;
	/** The escalation. Fetch it from GET /v2/escalations/{id}. */
	escalation_id?: string | null;
	/** The escalation path used, when one was */
	escalation_path_id?: string | null;
};

export type IncidentIOActivityFollowUpRefV2 = {
	actor?: IncidentIOActorV2 | null;
	/** The follow-up. Fetch it from GET /v2/follow_ups/{id}. */
	follow_up_id?: string | null;
};

export type IncidentIOActivityFollowUpUpdatedV2 = {
	/** The follow-up that changed. Fetch it from GET /v2/follow_ups/{id}. */
	follow_up_id?: string | null;
	new_assignee?: IncidentIOUserV2 | null;
	/** Status after, when the status changed */
	new_status?: string | null;
	/** Title after, when the title changed */
	new_title?: string | null;
	previous_assignee?: IncidentIOUserV2 | null;
	/** Status before, when the status changed */
	previous_status?: string | null;
	/** Title before, when the title changed */
	previous_title?: string | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityIncidentMergedV2 = {
	/** The incident update that carried the merge. Absent on merges recorded before December 2025. */
	incident_update_id?: string | null;
	merger?: IncidentIOActorV2 | null;
	source_incident?: IncidentIOIncidentSlimV2 | null;
};

export type IncidentIOActivityIncidentRenameV2 = {
	/** The incident's name after the rename */
	new_name?: string | null;
	/** The incident's name before the rename */
	previous_name?: string | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityIncidentTimestampSetV2 = {
	incident_timestamp?: IncidentIOIncidentTimestampV2 | null;
	/** What it was set to */
	new_value?: string | null;
	/** What it was before. Absent when it was previously unset. */
	previous_value?: string | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityIncidentTypeChangedV2 = {
	new_incident_type?: IncidentIOIncidentTypeV2 | null;
	previous_incident_type?: IncidentIOIncidentTypeV2 | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityIncidentUpdateV2 = {
	/** ID of the incident update */
	id?: string | null;
	/** The update the responder wrote, in markdown */
	message?: string | null;
	new_severity?: IncidentIOSeverityV2 | null;
	new_status?: IncidentIOIncidentStatusV2 | null;
	/** When the responder said the next update would come */
	next_update_in_minutes?: number | null;
	previous_severity?: IncidentIOSeverityV2 | null;
	previous_status?: IncidentIOIncidentStatusV2 | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityIncidentVisibilityChangedV2 = {
	/** Visibility after the change */
	new_visibility?: string | null;
	/** Visibility before the change */
	previous_visibility?: string | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityRoleUpdateV2 = {
	new_assignee?: IncidentIOUserV2 | null;
	previous_assignee?: IncidentIOUserV2 | null;
	role?: IncidentIOIncidentRoleV2 | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityStatusChangeV2 = {
	new_status?: IncidentIOIncidentStatusV2 | null;
	previous_status?: IncidentIOIncidentStatusV2 | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivitySummaryUpdateV2 = {
	/** The summary after this change, in markdown */
	new_summary?: string | null;
	/** The summary before this change, in markdown */
	previous_summary?: string | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOActivityWorkflowRanV2 = {
	creator?: IncidentIOActorV2 | null;
	/** Description of the event the workflow added, in markdown */
	event_description?: string | null;
	/** Title of the event the workflow added */
	event_title?: string | null;
};

export type IncidentIOActorV1 = {
	api_key?: IncidentIOAPIKeyActorV1 | null;
	user?: IncidentIOUserV1 | null;
};

export type IncidentIOActorV2 = {
	alert?: IncidentIOAlertActorV2 | null;
	api_key?: IncidentIOAPIKeyActorV2 | null;
	user?: IncidentIOUserV2 | null;
	workflow?: IncidentIOWorkflowActorV2 | null;
};

export type IncidentIOAfterPaginationMetaResultV2 = {
	/** The time, if it exists, of the last entry's end time */
	after?: string | null;
	/** The URL to fetch the next page of entries */
	after_url?: string | null;
};

export type IncidentIOAlertActorV2 = {
	/** The ID of this alert */
	id?: string | null;
	/** The title of the alert, parsed from the alert payload according to the alert source configuration */
	title?: string | null;
};

/** Something attached to an alert or alert group, such as a ticket, a pull request or a link. */
export type IncidentIOAlertAttachmentV2 = {
	/** ID of the alert group this is attached to. Exactly one of alert_id or alert_group_id is set. */
	alert_group_id?: string | null;
	/** ID of the alert this is attached to. Exactly one of alert_id or alert_group_id is set. */
	alert_id?: string | null;
	/** When it was attached */
	created_at?: string | null;
	/** Unique identifier for the alert attachment */
	id?: string | null;
	/** The ticket or pull request's title, or the link's title */
	title?: string | null;
	/** URL of the attached ticket, pull request or link */
	url?: string | null;
};

export type IncidentIOAlertAttachmentsCreateResultV2 = {
	alert_attachment?: IncidentIOAlertAttachmentV2 | null;
};

export type IncidentIOAlertAttachmentsListResultV2 = {
	alert_attachments?: Array<IncidentIOAlertAttachmentV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOAlertAttributeCatalogEntryV2 = {
	/** ID of this catalog type */
	catalog_type_id?: string | null;
	/** ID of this catalog entry */
	id?: string | null;
	/** Name is the human readable name of this entry */
	name?: string | null;
};

export type IncidentIOAlertAttributeEntryV2 = {
	/** The value of the attribute if it is an array */
	array_value?: Array<IncidentIOAlertAttributeValueV2> | null;
	attribute?: IncidentIOAlertAttributeV2 | null;
	value?: IncidentIOAlertAttributeValueV2 | null;
};

export type IncidentIOAlertAttributeV2 = {
	/** Whether this attribute is an array */
	array?: boolean | null;
	/** The emoji to display alongside this attribute in chat messages, stored without colons */
	emoji?: string | null;
	/** The ID of this attribute */
	id?: string | null;
	/** Unique name of this attribute */
	name?: string | null;
	/** Whether this attribute is required. If this field is not set, the existing setting will be preserved. */
	required?: boolean | null;
	/** Engine resource name for this attribute */
	type?: string | null;
};

export type IncidentIOAlertAttributeValueV2 = {
	catalog_entry?: IncidentIOAlertAttributeCatalogEntryV2 | null;
	/** The human readable label of this value for convenience. Will match the literal if this is a primitive type, or be the name of the catalog entry if this is a catalog entry */
	label?: string | null;
	/** If set, this is the literal value of the step parameter */
	literal?: string | null;
};

export type IncidentIOAlertAttributesCreateResultV2 = {
	alert_attribute?: IncidentIOAlertAttributeV2 | null;
};

export type IncidentIOAlertAttributesListResultV2 = {
	alert_attributes?: Array<IncidentIOAlertAttributeV2> | null;
};

export type IncidentIOAlertAttributesShowResultV2 = {
	alert_attribute?: IncidentIOAlertAttributeV2 | null;
};

export type IncidentIOAlertAttributesUpdateResultV2 = {
	alert_attribute?: IncidentIOAlertAttributeV2 | null;
};

export type IncidentIOAlertEventsCreateHTTPResultV2 = {
	/** The deduplication key that the event has been processed with */
	deduplication_key?: string | null;
	/** Human readable message giving detail about the event */
	message?: string | null;
	/** Status of the event */
	status?: string | null;
};

/** A grouping branch: the grouping settings for the alerts that match its conditions */
export type IncidentIOAlertGroupingConditionalBranchV3 = {
	/** The branch matches an alert when every condition in any one group holds */
	condition_groups?: Array<IncidentIOConditionGroupPayloadV3> | null;
	/** Identifier for this branch, a ULID. Omit it on a new branch and one is assigned. Send the ID you read back on every update: alert groups are keyed on it. */
	id?: string | null;
	settings?: IncidentIOAlertGroupingSettingsV3 | null;
};

export type IncidentIOAlertGroupingConfigV3 = {
	default?: IncidentIOGroupingSettingsV3 | null;
};

/** The fallback branch: how to group the alerts that no conditional branch matches */
export type IncidentIOAlertGroupingDefaultBranchV3 = {
	settings?: IncidentIOAlertGroupingSettingsV3 | null;
};

/** An alert grouping preference: one team's, or the organisation's default */
export type IncidentIOAlertGroupingPreferenceV3 = {
	/** Grouping branches in order. Alert rules group an alert by the first branch whose conditions hold, else by the default. Alert routes only use the default. */
	branches?: Array<IncidentIOAlertGroupingConditionalBranchV3> | null;
	/** When this preference was created */
	created_at?: string | null;
	default?: IncidentIOAlertGroupingDefaultBranchV3 | null;
	/** Expressions the branches' conditions test or compare against, as expressions["reference"] */
	expressions?: Array<IncidentIOExpressionPayloadV3> | null;
	/** Unique identifier for this preference */
	id?: string | null;
	/** Which preference this is. A team's preference groups the alerts of its team. The organisation's default groups alerts that no team's preference groups, and is used only by alert rules. */
	kind?: string | null;
	/** The catalog entry ID of the team, set only for a team's preference */
	team_id?: string | null;
	/** When this preference was last updated */
	updated_at?: string | null;
	/** The current version number. Every update writes the next version. */
	version?: number | null;
};

export type IncidentIOAlertGroupingPreferencesCreateResultV3 = {
	alert_grouping_preference?: IncidentIOAlertGroupingPreferenceV3 | null;
};

export type IncidentIOAlertGroupingPreferencesListResultV3 = {
	alert_grouping_preferences?: Array<IncidentIOAlertGroupingPreferenceV3> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
};

export type IncidentIOAlertGroupingPreferencesShowResultV3 = {
	alert_grouping_preference?: IncidentIOAlertGroupingPreferenceV3 | null;
};

export type IncidentIOAlertGroupingPreferencesUpdateResultV3 = {
	alert_grouping_preference?: IncidentIOAlertGroupingPreferenceV3 | null;
};

/** How alerts are grouped together */
export type IncidentIOAlertGroupingSettingsV3 = {
	/** Use AI to group similar looking alerts. AI alert grouping can only group alerts that are attributed to the same team, so grouping keys must be empty or only contain the team alert attribute. Private alerts are not grouped unless AI incident access allows private incidents and alerts. Omit it on… */
	ai_enabled?: boolean | null;
	/** Optional instructions the model follows when AI groups these alerts, such as how the systems you run relate to each other. Up to 2000 characters. */
	ai_instructions?: string | null;
	/** Whether these alerts are grouped. When false, none of them are grouped. */
	enabled?: boolean | null;
	/** Which alert attributes these alerts are grouped by. Only set when grouping is enabled. */
	grouping_keys?: Array<IncidentIOGroupingKeyV3> | null;
	/** How long the grouping window is, in seconds. Must be between 60 (1 minute) and 172800 (48 hours). Only set when grouping is enabled. */
	window_seconds?: number | null;
	/** How the grouping window behaves. 'rolling' keeps the window open for window_seconds after the most recent alert, so the group stays open as long as alerts keep arriving. 'fixed' opens the window when the first alert arrives and always closes window_seconds later. Only set when grouping is enabled. */
	window_type?: string | null;
};

export type IncidentIOAlertMessageConfigV3 = {
	/** The destinations (Slack/Teams channels) alert messages are sent to */
	destinations?: Array<IncidentIOAlertMessageDestinationV3> | null;
	template?: IncidentIOEngineParamBindingV3 | null;
};

export type IncidentIOAlertMessageDestinationV3 = {
	/** The conditions that must be met for this channel config to be used */
	condition_groups?: Array<IncidentIOConditionGroupV3> | null;
	ms_teams_targets?: IncidentIOAlertRouteChannelTargetV3 | null;
	slack_targets?: IncidentIOAlertRouteChannelTargetV3 | null;
};

export type IncidentIOAlertNoteV1 = {
	/** ID of the alert group this note is attached to. Exactly one of alert_id or alert_group_id is set; the other is null. */
	alert_group_id?: string | null;
	/** ID of the alert this note is attached to. Exactly one of alert_id or alert_group_id is set; the other is null. */
	alert_id?: string | null;
	/** Markdown body of the note */
	content?: string | null;
	/** When this note was first created */
	created_at?: string | null;
	creator?: IncidentIOActorV1 | null;
	/** Unique identifier for the alert note */
	id?: string | null;
	/** Images attached to the current version of the note, with signed URLs valid for 10 minutes */
	images?: Array<IncidentIOImageV1> | null;
	/** When this note was last edited, only set if it has been edited at least once since creation */
	last_edited_at?: string | null;
	/** When this note was last updated */
	updated_at?: string | null;
};

export type IncidentIOAlertNotesCreateResultV1 = {
	alert_note?: IncidentIOAlertNoteV1 | null;
};

export type IncidentIOAlertNotesListResultV1 = {
	alert_notes?: Array<IncidentIOAlertNoteV1> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV1 | null;
};

export type IncidentIOAlertNotesShowResultV1 = {
	alert_note?: IncidentIOAlertNoteV1 | null;
};

export type IncidentIOAlertNotesUpdateResultV1 = {
	alert_note?: IncidentIOAlertNoteV1 | null;
};

export type IncidentIOAlertRouteAlertSourceV3 = {
	/** The alert source ID that will match for the route */
	alert_source_id?: string | null;
	/** What conditions should alerts from this source meet to be included in this alert route? */
	condition_groups?: Array<IncidentIOConditionGroupV3> | null;
};

export type IncidentIOAlertRouteAutoGeneratedTemplateBindingV3 = {
	/** Whether this attribute is autogenerated using AI or not */
	autogenerated?: boolean | null;
	binding?: IncidentIOEngineParamBindingV3 | null;
};

export type IncidentIOAlertRouteChannelTargetV3 = {
	binding?: IncidentIOEngineParamBindingV3 | null;
	/** The visibility of the channel */
	channel_visibility?: string | null;
	/** Whether grouped alerts should render as a single group-summary message per channel */
	group_alerts_summary?: boolean | null;
};

export type IncidentIOAlertRouteCustomFieldBindingV3 = {
	binding?: IncidentIOEngineParamBindingV3 | null;
	/** ID of the custom field */
	custom_field_id?: string | null;
	/** The strategy to use when multiple alerts match this route */
	merge_strategy?: string | null;
};

export type IncidentIOAlertRouteEscalationConfigV3 = {
	/** Should we auto cancel escalations when all alerts are resolved? */
	auto_cancel_escalations?: boolean | null;
	/** Targets for escalation */
	escalation_targets?: Array<IncidentIOAlertRouteEscalationTargetV3> | null;
	when_alert_joins_group?: IncidentIOAlertRouteWhenAlertJoinsGroupV3 | null;
};

export type IncidentIOAlertRouteEscalationTargetV3 = {
	escalation_paths?: IncidentIOEngineParamBindingV3 | null;
	users?: IncidentIOEngineParamBindingV3 | null;
};

export type IncidentIOAlertRouteIncidentConfigV3 = {
	/** Should triage incidents be declined when alerts are resolved? Only set when incident creation is enabled. */
	auto_decline_enabled?: boolean | null;
	/** What condition groups must be true for this alert route to create an incident? Only set when incident creation is enabled. */
	condition_groups?: Array<IncidentIOConditionGroupV3> | null;
	/** Whether incident creation is enabled for this alert route */
	enabled?: boolean | null;
	incident_template?: IncidentIOEngineParamBindingV3 | null;
	membership_teams?: IncidentIOEngineParamBindingV3 | null;
	template?: IncidentIOAlertRouteIncidentTemplateV3 | null;
};

/** The template an alert route applies to the incidents it creates. Disabling incident creation clears it. */
export type IncidentIOAlertRouteIncidentTemplateV3 = {
	/** Custom fields configuration */
	custom_fields?: Array<IncidentIOAlertRouteCustomFieldBindingV3> | null;
	incident_mode?: IncidentIOAlertRouteTemplateBindingV3 | null;
	incident_type?: IncidentIOAlertRouteTemplateBindingV3 | null;
	membership_teams?: IncidentIOAlertRouteTemplateBindingV3 | null;
	name?: IncidentIOAlertRouteAutoGeneratedTemplateBindingV3 | null;
	severity?: IncidentIOAlertRouteSeverityBindingV3 | null;
	start_in_triage?: IncidentIOAlertRouteTemplateBindingV3 | null;
	summary?: IncidentIOAlertRouteAutoGeneratedTemplateBindingV3 | null;
};

export type IncidentIOAlertRouteSeverityBindingV3 = {
	binding?: IncidentIOEngineParamBindingV3 | null;
	/** Strategy for merging severity when multiple alerts create/update the same incident */
	merge_strategy?: string | null;
};

export type IncidentIOAlertRouteSlimV3 = {
	/** Whether this alert route is enabled or not */
	enabled?: boolean | null;
	/** Unique identifier for this alert route config */
	id?: string | null;
	/** The name of this alert route config, for the user's reference */
	name?: string | null;
};

export type IncidentIOAlertRouteTemplateBindingV3 = {
	binding?: IncidentIOEngineParamBindingV3 | null;
};

export type IncidentIOAlertRouteV3 = {
	/** Which alert sources this route matches */
	alert_sources?: Array<IncidentIOAlertRouteAlertSourceV3> | null;
	/** Filter: the condition groups that must be true for this route to fire */
	condition_groups?: Array<IncidentIOConditionGroupV3> | null;
	/** When this alert route was created */
	created_at?: string | null;
	/** Whether this alert route is enabled */
	enabled?: boolean | null;
	escalation_config?: IncidentIOAlertRouteEscalationConfigV3 | null;
	/** The expressions used by bindings in this route */
	expressions?: Array<IncidentIOExpressionV3> | null;
	grouping_config?: IncidentIOAlertGroupingConfigV3 | null;
	/** Unique identifier for this alert route */
	id?: string | null;
	incident_config?: IncidentIOAlertRouteIncidentConfigV3 | null;
	/** Whether this alert route is private. Private alert routes only create private incidents from alerts. */
	is_private?: boolean | null;
	message_config?: IncidentIOAlertMessageConfigV3 | null;
	/** The name of this alert route, for the user's reference */
	name?: string | null;
	/** IDs of teams that own this alert route */
	owning_team_ids?: Array<string> | null;
	/** When this alert route was last updated */
	updated_at?: string | null;
	/** The version of this alert route */
	version?: number | null;
};

export type IncidentIOAlertRouteWhenAlertJoinsGroupV3 = {
	/** How long to wait before escalating once an alert joins the group, in seconds. Only applies when mode is 'on_each_new_alert'. */
	grace_period_seconds?: number | null;
	/** When a subsequent alert joins an existing group, when should we escalate again? */
	mode?: string | null;
};

export type IncidentIOAlertRoutesCreateResultV3 = {
	alert_route?: IncidentIOAlertRouteV3 | null;
};

export type IncidentIOAlertRoutesListResultV3 = {
	alert_routes?: Array<IncidentIOAlertRouteSlimV3> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
};

export type IncidentIOAlertRoutesShowResultV3 = {
	alert_route?: IncidentIOAlertRouteV3 | null;
};

export type IncidentIOAlertRoutesUpdateResultV3 = {
	alert_route?: IncidentIOAlertRouteV3 | null;
};

/** One action a branch takes. Set type, and the object of the same name with the action's parameters. */
export type IncidentIOAlertRuleActionV3 = {
	create_incident?: IncidentIOAlertRuleCreateIncidentActionV3 | null;
	escalate?: IncidentIOAlertRuleEscalateActionV3 | null;
	/** Identifier for this action, unique within the set. The server assigns one when it is omitted. */
	id?: string | null;
	post_microsoft_teams?: IncidentIOAlertRulePostActionV3 | null;
	post_slack?: IncidentIOAlertRulePostActionV3 | null;
	/** Which action to take */
	type?: string | null;
};

/** One block of rules. Inside a block, the first branch whose conditions hold runs. */
export type IncidentIOAlertRuleBlockV3 = {
	/** One or two branches: an if branch, and optionally an else branch with no condition groups */
	branches?: Array<IncidentIOAlertRuleBranchV3> | null;
	/** Identifier for this block, unique within the set. Choose a readable key and send the same one on every update, so the block keeps its identity. */
	id?: string | null;
	message_template?: IncidentIOEngineParamBindingPayloadV3 | null;
};

/** A branch of a block, with the conditions that select it and the actions it takes */
export type IncidentIOAlertRuleBranchV3 = {
	/** The actions to take when the branch holds */
	actions?: Array<IncidentIOAlertRuleActionV3> | null;
	/** Branches nested one level deep. Each runs when this branch ran and its own conditions hold, and cannot nest further. */
	branches?: Array<IncidentIOAlertRuleNestedBranchV3> | null;
	/** The branch holds when every condition in any one group holds. A branch with no groups always holds. */
	condition_groups?: Array<IncidentIOConditionGroupPayloadV3> | null;
	/** Identifier for this branch, unique within the set. Choose a readable key and send the same one on every update: alert groups are keyed on it. */
	id?: string | null;
};

/** Create an incident from the alert, or attach it to the incident its group already has */
export type IncidentIOAlertRuleCreateIncidentActionV3 = {
	/** Decline the incident if its alerts resolve before anyone accepts it. Defaults to false. */
	auto_decline?: boolean | null;
	incident_template?: IncidentIOEngineParamBindingPayloadV3 | null;
	/** Create the incident as private. A private alert, or a template whose incident type allows only private incidents, makes it private anyway. Defaults to false. */
	is_private?: boolean | null;
	membership_teams?: IncidentIOEngineParamBindingPayloadV3 | null;
};

/** Page escalation paths or users about the alert. Set escalation_paths, users, or both. */
export type IncidentIOAlertRuleEscalateActionV3 = {
	/** Cancel the escalation when the alert resolves, or when every alert in its group resolves. Defaults to false. */
	auto_cancel?: boolean | null;
	escalation_paths?: IncidentIOEngineParamBindingPayloadV3 | null;
	/** How long an alert that joins a group with a live page waits before it pages. 0, the default, pages at once. Only used with on_each_new_alert. */
	grace_period_seconds?: number | null;
	/** How an alert that joins a group pages. on_each_new_alert pages for every alert. on_priority_increase pages a target only when the alert's priority is above every live page the group already has to that target. Defaults to on_each_new_alert. */
	mode?: string | null;
	urgency?: IncidentIOEngineParamBindingPayloadV3 | null;
	users?: IncidentIOEngineParamBindingPayloadV3 | null;
};

/** A branch nested inside another, with its own conditions and actions */
export type IncidentIOAlertRuleNestedBranchV3 = {
	/** The actions to take when the branch holds */
	actions?: Array<IncidentIOAlertRuleActionV3> | null;
	/** The branch holds when every condition in any one group holds. A branch with no groups always holds. */
	condition_groups?: Array<IncidentIOConditionGroupPayloadV3> | null;
	/** Identifier for this branch, unique within the set */
	id?: string | null;
};

/** Post the alert to chat channels */
export type IncidentIOAlertRulePostActionV3 = {
	/** Whether the channels are public, or one private Slack channel entered by its ID. private needs channels to be exactly one literal Slack channel ID, and only post_slack supports it. Defaults to public. */
	channel_visibility?: string | null;
	channels?: IncidentIOEngineParamBindingPayloadV3 | null;
	/** per_alert posts one message per alert. group_summary posts one message for the alert's group, and one per alert that is not grouped. */
	mode?: string | null;
};

/** One set of alert rules: the organisation's required rules, its default rules, or one team's rules */
export type IncidentIOAlertRuleSetV3 = {
	/** The blocks of rules, in order. Every block runs for an alert. */
	blocks?: Array<IncidentIOAlertRuleBlockV3> | null;
	/** When this set of rules was created */
	created_at?: string | null;
	/** Expressions the blocks' conditions and actions reference, such as a walk from the alert's team to its escalation path */
	expressions?: Array<IncidentIOExpressionPayloadV3> | null;
	/** Unique identifier for this set of rules */
	id?: string | null;
	/** Which set this is. Required rules run for every alert. Team rules run for the alert's team. Default rules run when no team's rules ran. */
	kind?: string | null;
	message_template?: IncidentIOEngineParamBindingPayloadV3 | null;
	/** The catalog entry ID of the team, set only for team rules */
	team_id?: string | null;
	/** When the current version was written */
	updated_at?: string | null;
	/** The current version number. Every update writes the next version. */
	version?: number | null;
};

export type IncidentIOAlertRulesCreateResultV3 = {
	alert_rule_set?: IncidentIOAlertRuleSetV3 | null;
};

export type IncidentIOAlertRulesListResultV3 = {
	alert_rule_sets?: Array<IncidentIOAlertRuleSetV3> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
};

export type IncidentIOAlertRulesShowResultV3 = {
	alert_rule_set?: IncidentIOAlertRuleSetV3 | null;
};

export type IncidentIOAlertRulesUpdateResultV3 = {
	alert_rule_set?: IncidentIOAlertRuleSetV3 | null;
};

export type IncidentIOAlertSlimV2 = {
	/** The IDs of every alert group this alert belongs to. Empty when the alert is not part of any group. */
	alert_group_ids?: Array<string> | null;
	/** The ID of the alert source this alert fired on */
	alert_source_id?: string | null;
	/** When this entry was created */
	created_at?: string | null;
	/** A deduplication key which uniquely references this alert from your alert source. For newly created HTTP sources, this field is required. If you send an event with the same deduplication_key multiple times, only one alert will be created in incident.io for this alert source config. You can filter… */
	deduplication_key?: string | null;
	/** The description of the alert */
	description?: string | null;
	/** The ID of this alert */
	id?: string | null;
	/** When this alert was resolved */
	resolved_at?: string | null;
	/** If applicable, a link to the alert in the upstream system */
	source_url?: string | null;
	/** Statuses of an alert */
	status?: string | null;
	/** The title of the alert, parsed from the alert payload according to the alert source configuration */
	title?: string | null;
	/** When this alert was last updated */
	updated_at?: string | null;
};

export type IncidentIOAlertSourceAlertmanagerOptionsV2 = {
	/** Whether to create one alert per evaluation group or one alert per series within a group */
	one_alert_per_group?: boolean | null;
};

export type IncidentIOAlertSourceAzureDevopsOptionsV2 = {
	/** Which Azure DevOps projects should this alert source watch for work item updates? IDs can either be IDs of the projects in Azure DevOps, or IDs of catalog entries in the 'Azure DevOps Project' catalog type. */
	project_ids?: Array<string> | null;
};

export type IncidentIOAlertSourceEmailOptionsV2 = {
	/** Email address this alert source receives alerts to */
	email_address?: string | null;
	/** Which PII types to automatically redact from incoming email content before storage */
	redactions?: Array<string> | null;
	/** JavaScript expression to transform email fields into structured alert fields */
	transform_expression?: string | null;
};

export type IncidentIOAlertSourceHTTPCustomOptionsV2 = {
	/** JSON path to extract the deduplication key from the payload */
	deduplication_key_path?: string | null;
	/** JavaScript expression that returns an object with all alert fields */
	transform_expression?: string | null;
};

export type IncidentIOAlertSourceHeartbeatOptionsV2 = {
	/** Number of consecutive missed pings before an alert fires. */
	failure_threshold?: number | null;
	/** How long after a missed ping before the heartbeat is considered late, in seconds. If zero, it transitions directly to failing. */
	grace_period_seconds?: number | null;
	/** How often a ping is expected, in seconds. */
	interval_seconds?: number | null;
	/** The URL to POST to in order to send a heartbeat ping. */
	ping_url?: string | null;
};

export type IncidentIOAlertSourceJiraOptionsV2 = {
	/** Which projects in Jira should this alert source watch for new issues? IDs can either be IDs of the projects in Jira, or ID of catalog entries in the 'Jira Project' catalog type. */
	project_ids?: Array<string> | null;
};

/** Controls how this source's ingest rate limit is split into buckets. */
export type IncidentIOAlertSourceRateLimitShardingV2 = {
	/** JSON path to a value that splits this source's rate limit into per-value buckets. */
	rate_limit_shard_key_path?: string | null;
};

export type IncidentIOAlertSourceV2 = {
	/** URL that can be used to send alert events to this source. This is only set for sources that accept webhook/HTTP events; email sources use the email_address field, and integration-based sources (like Jira) receive events through their native integrations. */
	alert_events_url?: string | null;
	alertmanager_options?: IncidentIOAlertSourceAlertmanagerOptionsV2 | null;
	/** Whether alerts from this source keep counting down to auto-resolve while attached to an incident. Defaults to true. Has no effect without auto_resolve_timeout_minutes. */
	auto_resolve_incident_alerts?: boolean | null;
	/** When set, alerts from this source will automatically resolve after this many minutes. */
	auto_resolve_timeout_minutes?: number | null;
	azure_devops_options?: IncidentIOAlertSourceAzureDevopsOptionsV2 | null;
	email_options?: IncidentIOAlertSourceEmailOptionsV2 | null;
	/** Conditions an incoming event must match to be ingested from this source, evaluated against the event's payload and this source's expressions. */
	filter_condition_groups?: Array<IncidentIOConditionGroupV2> | null;
	/** When set, the team every alert from this source is attributed to. The team attribute is managed from this field: its binding is not returned in the template and cannot be edited directly. */
	fixed_team_id?: string | null;
	heartbeat_options?: IncidentIOAlertSourceHeartbeatOptionsV2 | null;
	http_custom_options?: IncidentIOAlertSourceHTTPCustomOptionsV2 | null;
	/** The ID of this alert source */
	id?: string | null;
	jira_options?: IncidentIOAlertSourceJiraOptionsV2 | null;
	/** Unique name of the alert source */
	name?: string | null;
	/** IDs of teams that own this alert source */
	owning_team_ids?: Array<string> | null;
	rate_limit_sharding?: IncidentIOAlertSourceRateLimitShardingV2 | null;
	/** Secret token used to authenticate this source, if applicable. If applicable, this is the token that must be included in either the query string or the 'Authorization' header when sending events to this alert source. */
	secret_token?: string | null;
	/** Type of alert source */
	source_type?: string | null;
	template?: IncidentIOAlertTemplateV2 | null;
};

export type IncidentIOAlertSourcesCreateResultV2 = {
	alert_source?: IncidentIOAlertSourceV2 | null;
};

export type IncidentIOAlertSourcesListResultV2 = {
	alert_sources?: Array<IncidentIOAlertSourceV2> | null;
};

export type IncidentIOAlertSourcesShowResultV2 = {
	alert_source?: IncidentIOAlertSourceV2 | null;
};

export type IncidentIOAlertSourcesUpdateResultV2 = {
	alert_source?: IncidentIOAlertSourceV2 | null;
};

export type IncidentIOAlertTagV2 = {
	/** Unique identifier for the tag */
	id?: string | null;
	/** The tag name */
	name?: string | null;
};

export type IncidentIOAlertTemplateAttributeBindingV2 = {
	/** If array_value is set, this helps render the values */
	array_value?: Array<IncidentIOEngineParamBindingValueV2> | null;
	/** Merge strategy for this attribute when alert updates */
	merge_strategy?: string | null;
	value?: IncidentIOEngineParamBindingValueV2 | null;
};

export type IncidentIOAlertTemplateAttributeV2 = {
	/** ID of the alert attribute to set with this binding */
	alert_attribute_id?: string | null;
	binding?: IncidentIOAlertTemplateAttributeBindingV2 | null;
};

export type IncidentIOAlertTemplateV2 = {
	/** Attributes to set on alerts coming from this source, with a binding describing how to set them. */
	attributes?: Array<IncidentIOAlertTemplateAttributeV2> | null;
	description?: IncidentIOEngineParamBindingValueV2 | null;
	/** Expressions available for use in bindings within this template */
	expressions?: Array<IncidentIOExpressionV2> | null;
	/** Whether or not alerts produced by this source should be private */
	is_private?: boolean | null;
	title?: IncidentIOEngineParamBindingValueV2 | null;
	visible_to_teams?: IncidentIOEngineParamBindingV2 | null;
};

export type IncidentIOAlertV2 = {
	/** The IDs of every alert group this alert belongs to. Empty when the alert is not part of any group. */
	alert_group_ids?: Array<string> | null;
	/** The ID of the alert source this alert fired on */
	alert_source_id?: string | null;
	/** Attribute values parsed from the alerts payload */
	attributes?: Array<IncidentIOAlertAttributeEntryV2> | null;
	/** When this entry was created */
	created_at?: string | null;
	/** A deduplication key which uniquely references this alert from your alert source. For newly created HTTP sources, this field is required. If you send an event with the same deduplication_key multiple times, only one alert will be created in incident.io for this alert source config. You can filter… */
	deduplication_key?: string | null;
	/** The description of the alert */
	description?: string | null;
	/** The ID of this alert */
	id?: string | null;
	/** When this alert was resolved */
	resolved_at?: string | null;
	/** If applicable, a link to the alert in the upstream system */
	source_url?: string | null;
	/** Statuses of an alert */
	status?: string | null;
	/** Tags someone has applied to this alert */
	tags?: Array<IncidentIOAlertTagV2> | null;
	/** The title of the alert, parsed from the alert payload according to the alert source configuration */
	title?: string | null;
	/** When this alert was last updated */
	updated_at?: string | null;
};

export type IncidentIOAlertsAddTagsResultV2 = {
	alert?: IncidentIOAlertV2 | null;
};

export type IncidentIOAlertsCreateIncidentAlertResultV2 = {
	incident_alert?: IncidentIOIncidentAlertV2 | null;
};

export type IncidentIOAlertsListAlertTagsResultV2 = {
	alert_tags?: Array<IncidentIOAlertTagV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOAlertsListIncidentAlertsResultV2 = {
	incident_alerts?: Array<IncidentIOIncidentAlertV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOAlertsListResultV2 = {
	alerts?: Array<IncidentIOAlertV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOAlertsRemoveTagsResultV2 = {
	alert?: IncidentIOAlertV2 | null;
};

export type IncidentIOAlertsResolveResultV2 = {
	alert?: IncidentIOAlertV2 | null;
};

export type IncidentIOAlertsSetTagsResultV2 = {
	alert?: IncidentIOAlertV2 | null;
};

export type IncidentIOAlertsShowResultV2 = {
	alert?: IncidentIOAlertV2 | null;
};

export type IncidentIOAlertsTransitionIncidentAlertResultV2 = {
	incident_alert?: IncidentIOIncidentAlertV2 | null;
};

/** An announcement rule posts an announcement of matching incidents into one or more channels. */
export type IncidentIOAnnouncementRuleV2 = {
	/** Incidents are announced when they match any of these condition groups */
	condition_groups?: Array<IncidentIOConditionGroupV2> | null;
	/** Whether to remove announcement posts when the incident no longer matches this rule's conditions */
	conditions_no_longer_apply_behaviour?: string | null;
	/** When the rule was created */
	created_at?: string | null;
	/** Unique identifier for this announcement rule */
	id?: string | null;
	/** Microsoft Teams channels to post announcements into, as team_id/channel_id, when the organisation uses Microsoft Teams */
	microsoft_teams_channel_ids?: Array<string> | null;
	/** Which incidents are announced: live incidents only, or triage incidents too */
	mode?: string | null;
	/** Human readable name for the rule */
	name?: string | null;
	/** IDs of the teams that own this rule */
	owning_team_ids?: Array<string> | null;
	/** Which private incidents this rule announces: every private incident (all), those an owning team can see (owning_teams), or none */
	private_incident_scope?: string | null;
	/** IDs of the Slack channels to post announcements into, when the organisation uses Slack */
	slack_channel_ids?: Array<string> | null;
	/** ID of the announcement template used to render this rule's posts */
	template_id?: string | null;
	/** Where incident updates are shared once the incident is announced */
	update_sharing_mode?: string | null;
	/** When the rule was last updated */
	updated_at?: string | null;
};

export type IncidentIOAnnouncementRulesCreateResultV2 = {
	announcement_rule?: IncidentIOAnnouncementRuleV2 | null;
};

export type IncidentIOAnnouncementRulesListResultV2 = {
	announcement_rules?: Array<IncidentIOAnnouncementRuleV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOAnnouncementRulesShowResultV2 = {
	announcement_rule?: IncidentIOAnnouncementRuleV2 | null;
};

export type IncidentIOAnnouncementRulesUpdateResultV2 = {
	announcement_rule?: IncidentIOAnnouncementRuleV2 | null;
};

export type IncidentIOAnnouncementTemplateActionV2 = {
	/** Type of this action */
	action_type?: string | null;
	/** Emoji shown on this action's button */
	emoji?: string | null;
	/** Position of this action on the post, lowest first */
	rank?: number | null;
	/** Label shown on this action's button, derived from its type */
	title?: string | null;
};

export type IncidentIOAnnouncementTemplateFieldV2 = {
	/** ID of the custom field to show, for custom field fields */
	custom_field_id?: string | null;
	/** Emoji shown next to this field */
	emoji?: string | null;
	/** Type of this field */
	field_type?: string | null;
	/** ID of the incident role to show, for incident role fields */
	incident_role_id?: string | null;
	/** ID of the incident timestamp to show, for incident timestamp fields */
	incident_timestamp_id?: string | null;
	/** Position of this field on the post, lowest first */
	rank?: number | null;
	rich_text?: IncidentIOAnnouncementTemplateRichTextV2 | null;
	/** Title shown next to this field, derived from its type */
	title?: string | null;
};

/** Content of a rich text field. The type says how contents is written. */
export type IncidentIOAnnouncementTemplateRichTextV2 = {
	/** The content, as markdown. Write incident variables as {{name}}, e.g. {{incident.reference}}. */
	contents?: string | null;
	/** How contents is written. Only markdown is supported today. */
	type?: string | null;
};

/** An announcement template controls which fields and actions appear on an announcement post. */
export type IncidentIOAnnouncementTemplateV2 = {
	/** Actions shown on the announcement post, in rank order */
	actions?: Array<IncidentIOAnnouncementTemplateActionV2> | null;
	/** Fields shown on the announcement post, in rank order */
	fields?: Array<IncidentIOAnnouncementTemplateFieldV2> | null;
	/** Unique identifier for this announcement template */
	id?: string | null;
	/** Whether this is the organisation's default template, used by rules that don't choose one */
	is_default?: boolean | null;
	/** Name of this announcement template */
	name?: string | null;
	/** IDs of the teams that own this template */
	owning_team_ids?: Array<string> | null;
};

export type IncidentIOAnnouncementTemplatesCreateResultV2 = {
	announcement_template?: IncidentIOAnnouncementTemplateV2 | null;
};

export type IncidentIOAnnouncementTemplatesListResultV2 = {
	announcement_templates?: Array<IncidentIOAnnouncementTemplateV2> | null;
};

export type IncidentIOAnnouncementTemplatesShowResultV2 = {
	announcement_template?: IncidentIOAnnouncementTemplateV2 | null;
};

export type IncidentIOAnnouncementTemplatesUpdateResultV2 = {
	announcement_template?: IncidentIOAnnouncementTemplateV2 | null;
};

/** A phone number allowed to reach a call route. */
export type IncidentIOCallRouteAllowedCallerV2 = {
	/** Unique identifier for this allowed caller */
	id?: string | null;
	/** Label for whose number this is */
	name?: string | null;
	/** The number allowed to call this route, in international format */
	phone_number?: string | null;
};

/** One entry in a call route's phone-tree menu: the digit a caller presses, the prompt we read out to offer it, and who we page when they choose it. */
export type IncidentIOCallRouteOptionV3 = {
	/** The keypad digit a caller presses to choose this option */
	digit?: string | null;
	/** Unique identifier for this option */
	id?: string | null;
	/** Who we page when a caller chooses this option */
	path?: Array<IncidentIOCallRoutePathNodeV3> | null;
	/** What we read out to offer this option, via text-to-speech in the route's language, exactly as written */
	prompt?: string | null;
};

/** The targets a level pages. We call each target for 30 seconds, rotating to the next after 60 seconds, and move to the next node if nobody acknowledges within 5 minutes. Those timings are fixed for call routes. */
export type IncidentIOCallRoutePathNodeLevelV3 = {
	/** The users and schedules to page */
	targets?: Array<IncidentIOCallRouteTargetV3> | null;
};

/** A single step in a call route's path. Levels page a set of targets, and a trailing voicemail node records a message from the caller. A path made up of only a voicemail node sends callers straight to voicemail without paging anyone. */
export type IncidentIOCallRoutePathNodeV3 = {
	/** Unique identifier for this node */
	id?: string | null;
	level?: IncidentIOCallRoutePathNodeLevelV3 | null;
	/** The type of this node. Available types are: * level: page a set of targets, rotating between them * voicemail: record a message from the caller */
	type?: string | null;
	voicemail?: IncidentIOCallRoutePathNodeVoicemailV2 | null;
};

/** Records a message from the caller, and enriches the resulting alert with the transcript. */
export type IncidentIOCallRoutePathNodeVoicemailV2 = {
	/** What we read to the caller before recording, via text-to-speech in the route's language, exactly as written */
	greeting_text?: string | null;
};

/** Someone a call route pages when a call comes in. */
export type IncidentIOCallRouteTargetV3 = {
	/** Uniquely identifies an entity of this type */
	id?: string | null;
	/** How we interrupt this target when we notify them: high or low */
	interruption_level?: string | null;
	/** Only set for schedule targets, this specifies which users to fetch from the schedule. Use currently_on_call to notify whoever is on call right now across the schedule, all_users to notify every user attached to the schedule, or all_users_for_rota / currently_on_call_for_rota /… */
	schedule_mode?: string | null;
	/** For schedule targets, identifies which rota on the schedule the schedule_mode applies to. Required when schedule_mode is all_users_for_rota, currently_on_call_for_rota, or next_on_call_for_rota; must be omitted for other schedule_mode values. */
	selected_rota_id?: string | null;
	/** Whether a call route target is a user or a schedule */
	type?: string | null;
};

/** A call route is a phone number your customers can call to reach whoever is on call, for an urgent support line or a regulator hotline. When a call comes in we work down the route's path, ringing each level's targets in turn until someone answers, then connect them to the caller. A trailing… */
export type IncidentIOCallRouteV3 = {
	/** The numbers allowed to call this route. Only enforced when use_caller_allowlist is true. */
	allowed_callers?: Array<IncidentIOCallRouteAllowedCallerV2> | null;
	/** The country this route's number belongs to */
	country_code?: string | null;
	created_at?: string | null;
	/** Where this route is in provisioning. Only an active route answers calls: * pending: created, and awaiting manual work from us * pending_regulatory_information: awaiting regulatory compliance information, collected in the dashboard * pending_number: compliance is settled, and we're provisioning a… */
	current_state?: string | null;
	/** The language we speak voice prompts in, via text-to-speech */
	custom_language?: string | null;
	/** Unique identifier for this call route */
	id?: string | null;
	/** Name for this call route */
	name?: string | null;
	/** The phone-tree menu this route presents. Empty when callers are routed down the route's path. */
	options?: Array<IncidentIOCallRouteOptionV3> | null;
	/** Who we page when a call comes in. Empty when this route presents a phone-tree menu, in which case each menu option carries its own path. */
	path?: Array<IncidentIOCallRoutePathNodeV3> | null;
	/** The number your customers call to reach this route, once one has been provisioned */
	phone_number?: string | null;
	/** The type of phone number, which determines the regulatory requirements for provisioning it */
	phone_number_type?: string | null;
	/** Which number responders see when we call them: * route_number: this route's own number * oncall_number: an incident.io on-call number */
	responder_caller_id?: string | null;
	updated_at?: string | null;
	/** Whether this route only answers calls from its allowed callers */
	use_caller_allowlist?: boolean | null;
};

export type IncidentIOCallRoutesCreateAllowedCallerResultV3 = {
	allowed_caller?: IncidentIOCallRouteAllowedCallerV2 | null;
};

export type IncidentIOCallRoutesCreateOptionResultV3 = {
	option?: IncidentIOCallRouteOptionV3 | null;
};

export type IncidentIOCallRoutesListAllowedCallersResultV3 = {
	allowed_callers?: Array<IncidentIOCallRouteAllowedCallerV2> | null;
};

export type IncidentIOCallRoutesListOptionsResultV3 = {
	options?: Array<IncidentIOCallRouteOptionV3> | null;
};

export type IncidentIOCallRoutesListResultV3 = {
	call_routes?: Array<IncidentIOCallRouteV3> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
};

export type IncidentIOCallRoutesShowAllowedCallerResultV3 = {
	allowed_caller?: IncidentIOCallRouteAllowedCallerV2 | null;
};

export type IncidentIOCallRoutesShowOptionResultV3 = {
	option?: IncidentIOCallRouteOptionV3 | null;
};

export type IncidentIOCallRoutesShowResultV3 = {
	call_route?: IncidentIOCallRouteV3 | null;
};

export type IncidentIOCallRoutesUpdateAllowedCallerResultV3 = {
	allowed_caller?: IncidentIOCallRouteAllowedCallerV2 | null;
};

export type IncidentIOCallRoutesUpdateOptionResultV3 = {
	option?: IncidentIOCallRouteOptionV3 | null;
};

export type IncidentIOCallRoutesUpdateResultV3 = {
	call_route?: IncidentIOCallRouteV3 | null;
};

/** A call session is a single occurrence of a call that Scribe attended, for example one Zoom or Google Meet meeting. Several call sessions can exist for the same context: one for each time a call was started. Use the Call Transcript Entries endpoint to page through what Scribe transcribed during a… */
export type IncidentIOCallSessionV2 = {
	/** When the call session ended. Absent while the call is still in progress. */
	ended_at?: string | null;
	/** Unique identifier for this call session */
	id?: string | null;
	/** The incident this call session belongs to */
	incident_id?: string | null;
	/** When the call session started */
	started_at?: string | null;
};

export type IncidentIOCallSessionsListResultV2 = {
	call_sessions?: Array<IncidentIOCallSessionV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOCallTranscriptEntriesListResultV2 = {
	call_transcript_entries?: Array<IncidentIOCallTranscriptEntryV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

/** A single entry of a Scribe call transcript: one contiguous run of speech, or one in-call chat message, from one participant. */
export type IncidentIOCallTranscriptEntryV2 = {
	/** What was said */
	content?: string | null;
	/** Unique identifier for this transcript entry */
	id?: string | null;
	/** Whether this entry was spoken aloud or sent as an in-call chat message */
	medium?: string | null;
	/** Name of the participant who spoke or sent the message, as reported by the call provider */
	participant_name?: string | null;
	/** When the participant started speaking */
	timestamp?: string | null;
};

export type IncidentIOCatalogCreateEntryResultV3 = {
	catalog_entry?: IncidentIOCatalogEntryV3 | null;
};

export type IncidentIOCatalogCreateTypeResultV3 = {
	catalog_type?: IncidentIOCatalogTypeV3 | null;
};

export type IncidentIOCatalogEntryEngineParamBindingV3 = {
	/** If the attribute is multi-valued, the value will be returned here. */
	array_value?: Array<IncidentIOCatalogEntryEngineParamBindingValueV3> | null;
	value?: IncidentIOCatalogEntryEngineParamBindingValueV3 | null;
};

export type IncidentIOCatalogEntryEngineParamBindingValueV3 = {
	/** A label for this attribute value. If the attribute refers to another Catalog entry, this will be the name of that entry. */
	label?: string | null;
	/** The underlying value of the attribute, serialized as a string. For String, Text, Number, and Bool typed attributes, this will be empty. For attributes that refer to another catalog entry, this can be the ID, external ID, or one of the aliases of that catalog entry. */
	literal?: string | null;
};

export type IncidentIOCatalogEntrySlimV3V3 = {
	/** An optional alternative ID for this entry, which is ensured to be unique for the type */
	external_id?: string | null;
	/** ID of this catalog entry */
	id?: string | null;
	/** Name is the human readable name of this entry */
	name?: string | null;
};

export type IncidentIOCatalogEntryV3 = {
	/** Optional aliases that can be used to reference this entry */
	aliases?: Array<string> | null;
	/** When this entry was archived */
	archived_at?: string | null;
	/** Values of this entry */
	attribute_values?: {
		[key: string]: IncidentIOCatalogEntryEngineParamBindingV3;
	} | null;
	/** ID of this catalog type */
	catalog_type_id?: string | null;
	/** When this entry was created */
	created_at?: string | null;
	/** Aliases your organisation has added to an entry of a catalog type that incident.io syncs, such as a schedule or escalation path, which you can't change aliases on directly. Syncs keep them, and they are also listed in aliases. When you update an entry, omit this or send null to keep its current… */
	custom_aliases?: Array<string> | null;
	/** An optional alternative ID for this entry, which is ensured to be unique for the type */
	external_id?: string | null;
	/** ID of this catalog entry */
	id?: string | null;
	/** Name is the human readable name of this entry */
	name?: string | null;
	/** When catalog type is ranked, this is used to help order things */
	rank?: number | null;
	/** When this entry was last updated */
	updated_at?: string | null;
};

export type IncidentIOCatalogListEntriesResultV3 = {
	catalog_entries?: Array<IncidentIOCatalogEntryV3> | null;
	catalog_type?: IncidentIOCatalogTypeV3 | null;
	pagination_meta?: IncidentIOPaginationMetaResultWithTotalV3 | null;
};

export type IncidentIOCatalogListResourcesResultV3 = {
	resources?: Array<IncidentIOCatalogResourceV3> | null;
};

export type IncidentIOCatalogListTypesResultV3 = {
	catalog_types?: Array<IncidentIOCatalogTypeV3> | null;
};

export type IncidentIOCatalogResourceV3 = {
	/** Which category of resource */
	category?: string | null;
	/** Human readable description for this resource */
	description?: string | null;
	/** The way this resource type is referenced in the engine, as used when setting the type of an alert attribute */
	engine_resource_type?: string | null;
	/** Label for this catalog resource type */
	label?: string | null;
	/** Catalog type name for this resource, as used when setting the type of a catalog type attribute */
	type?: string | null;
	/** Documentation for the literal string value of this resource */
	value_docstring?: string | null;
};

export type IncidentIOCatalogShowEntryResultV3 = {
	catalog_entry?: IncidentIOCatalogEntryV3 | null;
	catalog_type?: IncidentIOCatalogTypeV3 | null;
};

export type IncidentIOCatalogShowTypeResultV3 = {
	catalog_type?: IncidentIOCatalogTypeV3 | null;
};

export type IncidentIOCatalogTypeAttributePathItemV3 = {
	/** the ID of the attribute to use */
	attribute_id?: string | null;
	/** the name of the attribute to use */
	attribute_name?: string | null;
};

export type IncidentIOCatalogTypeAttributeV3 = {
	/** Whether this attribute is an array */
	array?: boolean | null;
	/** The attribute to use (if this is a backlink) */
	backlink_attribute?: string | null;
	/** The ID of this attribute */
	id?: string | null;
	/** Controls how this attribute is modified */
	mode?: string | null;
	/** Unique name of this attribute */
	name?: string | null;
	/** The path to use (if this is a path attribute) */
	path?: Array<IncidentIOCatalogTypeAttributePathItemV3> | null;
	/** Catalog type name for this attribute */
	type?: string | null;
};

export type IncidentIOCatalogTypeSchemaV3 = {
	/** Attributes of this catalog type */
	attributes?: Array<IncidentIOCatalogTypeAttributeV3> | null;
	/** The version number of this schema */
	version?: number | null;
};

export type IncidentIOCatalogTypeV3 = {
	/** Annotations that can track metadata about this type */
	annotations?: { [key: string]: string } | null;
	/** What categories is this type considered part of */
	categories?: Array<string> | null;
	/** Sets the display color of this type in the dashboard */
	color?: string | null;
	/** When this type was created */
	created_at?: string | null;
	/** Human readble description of this type */
	description?: string | null;
	/** If this is a dynamic catalog type, this will be the unique parameter for identitfying this resource externally. */
	dynamic_resource_parameter?: string | null;
	/** The way this resource type is referenced in the engine, as used when setting the type of an alert attribute */
	engine_resource_type?: string | null;
	/** If populated, gives an estimated count of entries for this type */
	estimated_count?: number | null;
	/** Sets the display icon of this type in the dashboard */
	icon?: string | null;
	/** ID of this catalog type */
	id?: string | null;
	/** Catalog types that are synced with external resources can't be edited */
	is_editable?: boolean | null;
	/** Whether this catalog type is the designated team type in team settings */
	is_team_type?: boolean | null;
	/** When this type was last synced (if it's ever been sync'd) */
	last_synced_at?: string | null;
	/** Name is the human readable name of this type */
	name?: string | null;
	/** IDs of the teams that own this catalog type */
	owning_team_ids?: Array<string> | null;
	/** If this type should be ranked */
	ranked?: boolean | null;
	/** The registry resource this type is synced from, if any */
	registry_type?: string | null;
	/** If populated, the integrations required for this type */
	required_integrations?: Array<string> | null;
	schema?: IncidentIOCatalogTypeSchemaV3 | null;
	/** The url of the external repository where this type is managed */
	source_repo_url?: string | null;
	/** Whether entries of this type take custom_aliases. Only catalog types that incident.io syncs do, as you can't change their aliases directly, and not those whose aliases you edit elsewhere, such as alert priorities. */
	supports_custom_aliases?: boolean | null;
	/** The type name of this catalog type, to be used when defining attributes. This is immutable once a CatalogType has been created. For non-externally sync types, it must follow the pattern Custom["SomeName"] */
	type_name?: string | null;
	/** When this type was last updated */
	updated_at?: string | null;
	/** If enabled, you can refer to entries of this type by their name, as well as their external ID and any aliases. */
	use_name_as_identifier?: boolean | null;
};

export type IncidentIOCatalogUpdateEntryResultV3 = {
	catalog_entry?: IncidentIOCatalogEntryV3 | null;
	catalog_type?: IncidentIOCatalogTypeV3 | null;
};

export type IncidentIOCatalogUpdateTypeResultV3 = {
	catalog_type?: IncidentIOCatalogTypeV3 | null;
};

export type IncidentIOCatalogUpdateTypeSchemaResultV3 = {
	catalog_type?: IncidentIOCatalogTypeV3 | null;
};

export type IncidentIOChatChannelSlimV2 = {
	/** ID of the Microsoft Teams channel, if there is one */
	microsoft_teams_channel_id?: string | null;
	/** ID of the Microsoft Teams team, if there is one */
	microsoft_teams_team_id?: string | null;
	/** ID of the Slack channel, if there is one */
	slack_channel_id?: string | null;
	/** ID of the Slack team, if there is one */
	slack_team_id?: string | null;
};

export type IncidentIOConditionGroupPayloadV3 = {
	/** All conditions in this list must be satisfied for the group to be satisfied */
	conditions?: Array<IncidentIOConditionPayloadV3> | null;
};

export type IncidentIOConditionGroupV2 = {
	/** All conditions in this list must be satisfied for the group to be satisfied */
	conditions?: Array<IncidentIOConditionV2> | null;
};

export type IncidentIOConditionGroupV3 = {
	/** All conditions in this list must be satisfied for the group to be satisfied */
	conditions?: Array<IncidentIOConditionV3> | null;
};

export type IncidentIOConditionOperationV2 = {
	/** Human readable label to be displayed for user to select */
	label?: string | null;
	/** Unique identifier for this option */
	value?: string | null;
};

export type IncidentIOConditionOperationV3 = {
	/** Human readable label to be displayed for user to select */
	label?: string | null;
	/** Unique identifier for this option */
	value?: string | null;
};

export type IncidentIOConditionPayloadV3 = {
	/** The name of the operation on the subject */
	operation?: string | null;
	/** List of parameter bindings */
	param_bindings?: Array<IncidentIOEngineParamBindingPayloadV3> | null;
	/** The reference of the subject in the trigger scope */
	subject?: string | null;
};

export type IncidentIOConditionSubjectV2 = {
	/** Human readable identifier for the subject */
	label?: string | null;
	/** Reference into the scope for the value of the subject */
	reference?: string | null;
};

export type IncidentIOConditionSubjectV3 = {
	/** Human readable identifier for the subject */
	label?: string | null;
	/** Reference into the scope for the value of the subject */
	reference?: string | null;
};

export type IncidentIOConditionV2 = {
	operation?: IncidentIOConditionOperationV2 | null;
	/** Bindings for the operation parameters */
	param_bindings?: Array<IncidentIOEngineParamBindingV2> | null;
	subject?: IncidentIOConditionSubjectV2 | null;
};

export type IncidentIOConditionV3 = {
	operation?: IncidentIOConditionOperationV3 | null;
	/** Bindings for the operation parameters */
	param_bindings?: Array<IncidentIOEngineParamBindingV3> | null;
	subject?: IncidentIOConditionSubjectV3 | null;
};

export type IncidentIOCustomFieldEntryV2 = {
	custom_field?: IncidentIOCustomFieldTypeInfoV2 | null;
	/** List of custom field values set on this entry */
	values?: Array<IncidentIOCustomFieldValueV2> | null;
};

export type IncidentIOCustomFieldFilterByOptionsV2 = {
	/** This must be an attribute of the catalog type of this custom field. It must be an attribute that points to another catalog type (so not a plain string, number, or boolean attribute). */
	catalog_attribute_id?: string | null;
	/** This must be the ID of a custom field, which must have values of the same type as the attribute you are filtering by. When this filtering field is set on an incident, the options for this custom field will be filtered to only those with the attribute value that matches the value of the filtering… */
	custom_field_id?: string | null;
};

export type IncidentIOCustomFieldFixedFilterOptionsV2 = {
	/** This must be an attribute of the catalog type of this custom field. It must be an attribute that points to another catalog type (so not a plain string, number, or boolean attribute). */
	catalog_attribute_id?: string | null;
	/** The catalog entry IDs (of the type the attribute points at) that the attribute must reference. The options for this custom field are restricted to entries matching one of these values. */
	values?: Array<string> | null;
};

export type IncidentIOCustomFieldOptionV1 = {
	/** ID of the custom field this option belongs to */
	custom_field_id?: string | null;
	/** Unique identifier for the custom field option */
	id?: string | null;
	/** Sort key used to order the custom field options correctly */
	sort_key?: number | null;
	/** Human readable name for the custom field option. Values must not start or end with whitespace, or contain tabs or newlines. */
	value?: string | null;
};

export type IncidentIOCustomFieldOptionV2 = {
	/** ID of the custom field this option belongs to */
	custom_field_id?: string | null;
	/** Unique identifier for the custom field option */
	id?: string | null;
	/** Sort key used to order the custom field options correctly */
	sort_key?: number | null;
	/** Human readable name for the custom field option. Values must not start or end with whitespace, or contain tabs or newlines. */
	value?: string | null;
};

export type IncidentIOCustomFieldOptionsCreateResultV1 = {
	custom_field_option?: IncidentIOCustomFieldOptionV1 | null;
};

export type IncidentIOCustomFieldOptionsListResultV1 = {
	custom_field_options?: Array<IncidentIOCustomFieldOptionV1> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV1 | null;
};

export type IncidentIOCustomFieldOptionsShowResultV1 = {
	custom_field_option?: IncidentIOCustomFieldOptionV1 | null;
};

export type IncidentIOCustomFieldOptionsUpdateResultV1 = {
	custom_field_option?: IncidentIOCustomFieldOptionV1 | null;
};

export type IncidentIOCustomFieldTypeInfoV2 = {
	/** Description of the custom field */
	description?: string | null;
	/** Type of custom field */
	field_type?: string | null;
	/** Unique identifier for the custom field */
	id?: string | null;
	/** Human readable name for the custom field */
	name?: string | null;
	/** What options are available for this custom field, if this field has options */
	options?: Array<IncidentIOCustomFieldOptionV2> | null;
};

export type IncidentIOCustomFieldV2 = {
	/** For catalog fields, the ID of the associated catalog type */
	catalog_type_id?: string | null;
	/** When the action was created */
	created_at?: string | null;
	/** Description of the custom field */
	description?: string | null;
	/** Type of custom field */
	field_type?: string | null;
	filter_by?: IncidentIOCustomFieldFilterByOptionsV2 | null;
	fixed_filter?: IncidentIOCustomFieldFixedFilterOptionsV2 | null;
	/** For catalog fields, the ID of the attribute used to group catalog entries (if applicable) */
	group_by_catalog_attribute_id?: string | null;
	/** Which catalog attribute provides helptext for the options */
	helptext_catalog_attribute_id?: string | null;
	/** Unique identifier for the custom field */
	id?: string | null;
	/** Human readable name for the custom field */
	name?: string | null;
	/** When the action was last updated */
	updated_at?: string | null;
};

export type IncidentIOCustomFieldValueV2 = {
	value_catalog_entry?: IncidentIOEmbeddedCatalogEntryV2 | null;
	/** If the custom field type is 'link', this will contain the value assigned. */
	value_link?: string | null;
	/** If the custom field type is 'numeric', this will contain the value assigned. */
	value_numeric?: string | null;
	value_option?: IncidentIOCustomFieldOptionV2 | null;
	/** If the custom field type is 'text', this will contain the value assigned. */
	value_text?: string | null;
};

export type IncidentIOCustomFieldsCreateResultV2 = {
	custom_field?: IncidentIOCustomFieldV2 | null;
};

export type IncidentIOCustomFieldsListResultV2 = {
	custom_fields?: Array<IncidentIOCustomFieldV2> | null;
};

export type IncidentIOCustomFieldsShowResultV2 = {
	custom_field?: IncidentIOCustomFieldV2 | null;
};

export type IncidentIOCustomFieldsUpdateResultV2 = {
	custom_field?: IncidentIOCustomFieldV2 | null;
};

export type IncidentIOEmbeddedCatalogEntryV2 = {
	/** Optional aliases that can be used to reference this entry */
	aliases?: Array<string> | null;
	/** An optional alternative ID for this entry, which is ensured to be unique for the type */
	external_id?: string | null;
	/** ID of this catalog entry */
	id?: string | null;
	/** Name is the human readable name of this entry */
	name?: string | null;
};

export type IncidentIOEmbeddedIncidentRoleV2 = {
	/** When the role was created */
	created_at?: string | null;
	/** Describes the purpose of the role */
	description?: string | null;
	/** Unique identifier for the role */
	id?: string | null;
	/** Provided to whoever is nominated for the role. Note that this will be empty for the 'reporter' role. */
	instructions?: string | null;
	/** Human readable name of the incident role */
	name?: string | null;
	/** This field is deprecated. */
	required?: boolean | null;
	/** Type of incident role */
	role_type?: string | null;
	/** Short human readable name for Slack. Note that this will be empty for the 'reporter' role. */
	shortform?: string | null;
	/** When the role was last updated */
	updated_at?: string | null;
};

export type IncidentIOEngineParamBindingPayloadV3 = {
	/** If set, this is the array value of the step parameter */
	array_value?: Array<IncidentIOEngineParamBindingValuePayloadV3> | null;
	value?: IncidentIOEngineParamBindingValuePayloadV3 | null;
};

export type IncidentIOEngineParamBindingV2 = {
	/** If array_value is set, this helps render the values */
	array_value?: Array<IncidentIOEngineParamBindingValueV2> | null;
	value?: IncidentIOEngineParamBindingValueV2 | null;
};

export type IncidentIOEngineParamBindingV3 = {
	/** If array_value is set, this helps render the values */
	array_value?: Array<IncidentIOEngineParamBindingValueV3> | null;
	value?: IncidentIOEngineParamBindingValueV3 | null;
};

export type IncidentIOEngineParamBindingValuePayloadV3 = {
	/** If set, this is the literal value of the step parameter */
	literal?: string | null;
	/** If set, this is the reference into the trigger scope that is the value of this parameter */
	reference?: string | null;
};

export type IncidentIOEngineParamBindingValueV2 = {
	/** Human readable label to be displayed for user to select */
	label?: string | null;
	/** If set, this is the literal value of the step parameter */
	literal?: string | null;
	/** If set, this is the reference into the trigger scope that is the value of this parameter */
	reference?: string | null;
};

export type IncidentIOEngineParamBindingValueV3 = {
	/** If set, this is the literal value of the step parameter */
	literal?: string | null;
	/** If set, this is the reference into the trigger scope that is the value of this parameter */
	reference?: string | null;
};

export type IncidentIOEngineParamV3 = {
	/** Which kinds of binding the dashboard should offer for this parameter. When empty, all types are allowed. */
	allowed_value_types?: Array<string> | null;
	/** Whether this parameter is an array */
	array?: boolean | null;
	default_value?: IncidentIOEngineParamBindingV3 | null;
	/** A string describing the param */
	description?: string | null;
	/** Human readable label for this parameter */
	label?: string | null;
	/** The unique identifier for the parameter */
	name?: string | null;
	/** Whether this parameter is optional */
	optional?: boolean | null;
	/** The type of the parameter */
	type?: string | null;
};

export type IncidentIOEngineReferenceV2 = {
	/** If true, the reference can refer to 0 to many items */
	array?: boolean | null;
	/** Unique identifier of field will set */
	key?: string | null;
	/** Human readable label for the field (with context) */
	label?: string | null;
	/** The type of this resource in the engine */
	type?: string | null;
};

/** The creator of this escalation. Can be a user, a workflow, or an alert. If the escalation came from a call route, this will be empty. */
export type IncidentIOEscalationCreatorV2 = {
	alert?: IncidentIOAlertActorV2 | null;
	user?: IncidentIOUserV2 | null;
	workflow?: IncidentIOWorkflowActorV2 | null;
};

export type IncidentIOEscalationEventV3 = {
	/** This field will be populated for notified_channels events. */
	channels?: Array<IncidentIOChatChannelSlimV2> | null;
	/** The type of event that occured. */
	event?: string | null;
	/** The unique ID for this escalation event */
	id?: string | null;
	/** How intrusively we notified users: high or low. This isn't an escalation urgency. Set for notified_users events. */
	interruption_level?: string | null;
	/** The time when this escalation event was processed */
	occurred_at?: string | null;
	/** This field will be populated for notified_users and acked events. */
	users?: Array<IncidentIOUserV2> | null;
};

export type IncidentIOEscalationPathNodeDelayV3 = {
	/** If the delay is relative to a time window, this defines whether we advance when the window is active or inactive */
	delay_interval_condition?: string | null;
	/** How long to delay before advancing to the next node in the path, in seconds */
	delay_seconds?: number | null;
	/** If the delay is relative to a time window, this identifies which window it is relative to */
	delay_weekday_interval_config_id?: string | null;
};

export type IncidentIOEscalationPathNodeEscalationPathV3 = {
	/** The ID of the escalation path to reassign to */
	escalation_path_id?: string | null;
};

export type IncidentIOEscalationPathNodeIfElseV3 = {
	/** The conditions on the escalation's urgency that decide which branch to take */
	conditions?: Array<IncidentIOConditionV3> | null;
	/** The nodes that form the levels if our condition is not met */
	else_path?: Array<IncidentIOEscalationPathNodeV3> | null;
	/** The nodes that form the levels if our condition is met */
	then_path?: Array<IncidentIOEscalationPathNodeV3> | null;
};

export type IncidentIOEscalationPathNodeLevelV3 = {
	/** Controls the behaviour of acknowledgements for this level, with 'first' cancelling all other escalations on the same level when someone acks */
	ack_mode?: string | null;
	retry_config?: IncidentIOEscalationPathRetryConfigV3 | null;
	round_robin_config?: IncidentIOEscalationPathRoundRobinConfigV3 | null;
	/** The targets (users or schedules) for this level */
	targets?: Array<IncidentIOEscalationPathTargetV3> | null;
	/** If the time to ack is relative to a time window, this defines whether we move when the window is active or inactive */
	time_to_ack_interval_condition?: string | null;
	/** How long should we wait for this level to acknowledge before proceeding to the next node in the path? */
	time_to_ack_seconds?: number | null;
	/** If the time to ack is relative to a time window, this identifies which window it is relative to */
	time_to_ack_weekday_interval_config_id?: string | null;
};

export type IncidentIOEscalationPathNodeLevelWithBindingV3 = {
	/** Controls the behaviour of acknowledgements for this level, with 'first' cancelling all other escalations on the same level when someone acks */
	ack_mode?: string | null;
	retry_config?: IncidentIOEscalationPathRetryConfigV3 | null;
	round_robin_config?: IncidentIOEscalationPathRoundRobinConfigV3 | null;
	/** The targets (users or schedules), each concrete or a parameter binding. */
	targets?: Array<IncidentIOEscalationPathTargetWithBindingV3> | null;
	/** If the time to ack is relative to a time window, this defines whether we move when the window is active or inactive */
	time_to_ack_interval_condition?: string | null;
	/** How long should we wait for this level to acknowledge before proceeding to the next node in the path? */
	time_to_ack_seconds?: number | null;
	/** If the time to ack is relative to a time window, this identifies which window it is relative to */
	time_to_ack_weekday_interval_config_id?: string | null;
};

export type IncidentIOEscalationPathNodeNotifyChannelV3 = {
	/** The targets (Slack channels) for this level */
	targets?: Array<IncidentIOEscalationPathTargetV3> | null;
	/** If the time to ack is relative to a time window, this defines whether we move when the window is active or inactive */
	time_to_ack_interval_condition?: string | null;
	/** How long should we wait for this level to acknowledge before moving on to the next node in the path? */
	time_to_ack_seconds?: number | null;
	/** If the time to ack is relative to a time window, this identifies which window it is relative to */
	time_to_ack_weekday_interval_config_id?: string | null;
};

export type IncidentIOEscalationPathNodeNotifyChannelWithBindingV3 = {
	/** The channels to notify, each concrete or a parameter binding. */
	targets?: Array<IncidentIOEscalationPathTargetWithBindingV3> | null;
	/** If the time to ack is relative to a time window, this defines whether we move when the window is active or inactive */
	time_to_ack_interval_condition?: string | null;
	/** How long should we wait for this level to acknowledge before moving on to the next node in the path? */
	time_to_ack_seconds?: number | null;
	/** If the time to ack is relative to a time window, this identifies which window it is relative to */
	time_to_ack_weekday_interval_config_id?: string | null;
};

export type IncidentIOEscalationPathNodeRepeatV3 = {
	/** How many times to repeat these nodes */
	repeat_times?: number | null;
	/** Which node ID we begin repeating from. */
	to_node?: string | null;
};

export type IncidentIOEscalationPathNodeV3 = {
	delay?: IncidentIOEscalationPathNodeDelayV3 | null;
	escalation_path?: IncidentIOEscalationPathNodeEscalationPathV3 | null;
	/** An ID for this node, unique within the escalation path. This allows you to reference the node in other nodes, such as when configuring a 'repeat' node. */
	id?: string | null;
	if_else?: IncidentIOEscalationPathNodeIfElseV3 | null;
	level?: IncidentIOEscalationPathNodeLevelV3 | null;
	notify_channel?: IncidentIOEscalationPathNodeNotifyChannelV3 | null;
	repeat?: IncidentIOEscalationPathNodeRepeatV3 | null;
	/** The type of this node. Available types are: * level: A set of targets (users or schedules) that should be paged, either all at once, or with a round-robin configuration. * notify_channel: Send the escalation to a Slack channel, where it can be acked by anyone in the channel. * if_else: Branch… */
	type?: string | null;
};

export type IncidentIOEscalationPathRepeatConfigV3 = {
	/** When true, incident activity resets the repeat timer. */
	delay_repeat_on_activity?: boolean | null;
	/** Number of seconds we'll wait before repeating an escalation. */
	repeat_after_seconds?: number | null;
};

export type IncidentIOEscalationPathRetryConfigV3 = {
	/** The total number of times we page this level, counting the initial page. For example, 3 means three notifications in total. Must be between 2 and 10. */
	attempts?: number | null;
	/** How long we wait between attempts at this level, in seconds. Must be a whole number of minutes (divisible by 60). */
	interval_seconds?: number | null;
};

export type IncidentIOEscalationPathRoundRobinConfigV3 = {
	/** Whether round robin is enabled for this level */
	enabled?: boolean | null;
	/** How long should we wait before rotating to the next target in a round robin, if not set will stick with a single target per level. */
	rotate_after_seconds?: number | null;
};

export type IncidentIOEscalationPathTargetV3 = {
	/** Uniquely identifies an entity of this type */
	id?: string | null;
	/** How we interrupt this target when we notify them: high or low */
	interruption_level?: string | null;
	/** Only set for schedule targets, this specifies which users to fetch from the schedule. Use currently_on_call to notify whoever is on call right now across the schedule, all_users to notify every user attached to the schedule, or all_users_for_rota / currently_on_call_for_rota /… */
	schedule_mode?: string | null;
	/** For schedule targets, identifies which rota on the schedule the schedule_mode applies to. Required when schedule_mode is all_users_for_rota, currently_on_call_for_rota, or next_on_call_for_rota; must be omitted for other schedule_mode values. */
	selected_rota_id?: string | null;
	/** Controls what type of entity this target identifies, such as EscalationPolicy or User */
	type?: string | null;
};

export type IncidentIOEscalationPathTargetWithBindingV3 = {
	binding?: IncidentIOEngineParamBindingV3 | null;
	/** Uniquely identifies a concrete target. Omitted when binding is set. */
	id?: string | null;
	/** How we interrupt this target when we notify them: high or low */
	interruption_level?: string | null;
	/** Only set for schedule targets, this specifies which users to fetch from the schedule. */
	schedule_mode?: string | null;
	/** For schedule targets, identifies which rota on the schedule the schedule_mode applies to. */
	selected_rota_id?: string | null;
	/** Controls what type of entity this target identifies, such as EscalationPolicy or User */
	type?: string | null;
};

export type IncidentIOEscalationPathTemplateNodeIfElseV3 = {
	/** The conditions on the escalation's urgency that decide which branch to take */
	conditions?: Array<IncidentIOConditionV3> | null;
	/** The nodes taken if the condition is not met */
	else_path?: Array<IncidentIOEscalationPathTemplateNodeV3> | null;
	/** The nodes taken if the condition is met */
	then_path?: Array<IncidentIOEscalationPathTemplateNodeV3> | null;
};

export type IncidentIOEscalationPathTemplateNodeV3 = {
	delay?: IncidentIOEscalationPathNodeDelayV3 | null;
	escalation_path?: IncidentIOEscalationPathNodeEscalationPathV3 | null;
	/** An ID for this node, unique within the escalation path. This allows you to reference the node in other nodes, such as when configuring a 'repeat' node. */
	id?: string | null;
	if_else?: IncidentIOEscalationPathTemplateNodeIfElseV3 | null;
	level?: IncidentIOEscalationPathNodeLevelWithBindingV3 | null;
	notify_channel?: IncidentIOEscalationPathNodeNotifyChannelWithBindingV3 | null;
	repeat?: IncidentIOEscalationPathNodeRepeatV3 | null;
	/** The type of this node. Available types are: * level: A set of targets (users or schedules) that should be paged, either all at once, or with a round-robin configuration. * notify_channel: Send the escalation to a Slack channel, where it can be acked by anyone in the channel. * if_else: Branch… */
	type?: string | null;
};

export type IncidentIOEscalationPathTemplateV3 = {
	/** A description of what this template is for. */
	description?: string | null;
	/** Expressions backing the template's binding targets. */
	expressions?: Array<IncidentIOExpressionV3> | null;
	/** Whether a previous escalation path version uses this template. You cannot restore those versions after the template is archived. */
	has_historical_escalation_path_versions?: boolean | null;
	/** Unique identifier for this template. */
	id?: string | null;
	/** The name of this template. */
	name?: string | null;
	/** The parameters declared by this template. */
	params?: Array<IncidentIOEngineParamV3> | null;
	/** The nodes that form the levels and branches of this template. */
	path?: Array<IncidentIOEscalationPathTemplateNodeV3> | null;
	repeat_config?: IncidentIOEscalationPathRepeatConfigV3 | null;
	/** The working hours for this template. */
	working_hours?: Array<IncidentIOWeekdayIntervalConfigV3> | null;
};

export type IncidentIOEscalationPathTemplatesCreateResultV3 = {
	escalation_path_template?: IncidentIOEscalationPathTemplateV3 | null;
};

export type IncidentIOEscalationPathTemplatesListResultV3 = {
	escalation_path_templates?: Array<IncidentIOEscalationPathTemplateV3> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
};

export type IncidentIOEscalationPathTemplatesShowResultV3 = {
	escalation_path_template?: IncidentIOEscalationPathTemplateV3 | null;
};

export type IncidentIOEscalationPathTemplatesUpdateResultV3 = {
	escalation_path_template?: IncidentIOEscalationPathTemplateV3 | null;
};

export type IncidentIOEscalationPathV3 = {
	/** Users who are currently on-call for this escalation path */
	current_responders?: Array<IncidentIOUserV3> | null;
	/** Unique identifier for this escalation path. */
	id?: string | null;
	/** Whether this path carries its own nodes, or is built from an escalation path template. */
	kind?: string | null;
	/** The name of this escalation path, for the user's reference. */
	name?: string | null;
	/** For a templated path, the values bound to the template's declared parameters, keyed by parameter name. */
	param_bindings?: { [key: string]: IncidentIOEngineParamBindingV3 } | null;
	/** The nodes that form the levels and branches of this escalation path. Empty for a templated path, which takes them from its template. */
	path?: Array<IncidentIOEscalationPathNodeV3> | null;
	repeat_config?: IncidentIOEscalationPathRepeatConfigV3 | null;
	/** IDs of the teams that own this escalation path. This will automatically sync escalation paths with the right teams in Catalog. If you have an escalation paths attribute on your Teams, this attribute is required. */
	team_ids?: Array<string> | null;
	/** For a templated path, the template it is built from. */
	template_id?: string | null;
	/** The working hours for this escalation path. Absent for a templated path, which takes them from its template. */
	working_hours?: Array<IncidentIOWeekdayIntervalConfigV3> | null;
};

export type IncidentIOEscalationPathsCreateResultV3 = {
	escalation_path?: IncidentIOEscalationPathV3 | null;
};

export type IncidentIOEscalationPathsListResultV3 = {
	escalation_paths?: Array<IncidentIOEscalationPathV3> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
};

export type IncidentIOEscalationPathsShowResultV3 = {
	escalation_path?: IncidentIOEscalationPathV3 | null;
};

export type IncidentIOEscalationPathsUpdateResultV3 = {
	escalation_path?: IncidentIOEscalationPathV3 | null;
};

/** The escalation urgency this escalation pages with. */
export type IncidentIOEscalationUrgencySlimV3 = {
	/** The ID of this urgency */
	id?: string | null;
	/** The human readable label for this urgency */
	name?: string | null;
};

export type IncidentIOEscalationUserResponseOptionsV2 = {
	/** The response actions this user can currently take on the escalation. Empty if the user can't respond to it at all. */
	available_actions?: Array<string> | null;
	/** The ID of the user these response options are for */
	user_id?: string | null;
};

export type IncidentIOEscalationV3 = {
	/** When this escalation was created */
	created_at?: string | null;
	creator?: IncidentIOEscalationCreatorV2 | null;
	/** Additional detail provided with this escalation. When it isn't set explicitly, this is taken from the alert description or the incident summary, and is empty when neither applies. */
	description?: string | null;
	/** Unique identifier of the escalation path that the escalation was created from */
	escalation_path_id?: string | null;
	/** Events which describe the history of this escalation. Events include information about what users or channels were notified and what users acked. */
	events?: Array<IncidentIOEscalationEventV3> | null;
	/** Unique ID of the escalation */
	id?: string | null;
	/** Alerts related to this escalation */
	related_alerts?: Array<IncidentIOAlertSlimV2> | null;
	/** Incidents related to this escalation */
	related_incidents?: Array<IncidentIOIncidentSlimV2> | null;
	/** Status of the escalation */
	status?: string | null;
	/** The title of this escalation */
	title?: string | null;
	/** When this escalation was last updated */
	updated_at?: string | null;
	urgency?: IncidentIOEscalationUrgencySlimV3 | null;
};

export type IncidentIOEscalationsCheckEscalationPermissionsResultV3 = {
	/** The response options available to each requested user, in the same order as the request. */
	response_options?: Array<IncidentIOEscalationUserResponseOptionsV2> | null;
};

export type IncidentIOEscalationsCreateResultV3 = {
	escalation?: IncidentIOEscalationV3 | null;
};

export type IncidentIOEscalationsListResultV3 = {
	escalations?: Array<IncidentIOEscalationV3> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOEscalationsReassignEscalationResultV3 = {
	escalation?: IncidentIOEscalationV3 | null;
};

export type IncidentIOEscalationsShowResultV3 = {
	escalation?: IncidentIOEscalationV3 | null;
};

export type IncidentIOExpressionBranchPayloadV3 = {
	/** When one of these condition groups are satisfied, this branch will be evaluated */
	condition_groups?: Array<IncidentIOConditionGroupPayloadV3> | null;
	result?: IncidentIOEngineParamBindingPayloadV3 | null;
};

export type IncidentIOExpressionBranchV2 = {
	/** When one of these condition groups are satisfied, this branch will be evaluated */
	condition_groups?: Array<IncidentIOConditionGroupV2> | null;
	result?: IncidentIOEngineParamBindingV2 | null;
};

export type IncidentIOExpressionBranchV3 = {
	/** When one of these condition groups are satisfied, this branch will be evaluated */
	condition_groups?: Array<IncidentIOConditionGroupV3> | null;
	result?: IncidentIOEngineParamBindingV3 | null;
};

export type IncidentIOExpressionBranchesOptsPayloadV3 = {
	/** The branches to apply for this operation */
	branches?: Array<IncidentIOExpressionBranchPayloadV3> | null;
	returns?: IncidentIOReturnsMetaV3 | null;
};

export type IncidentIOExpressionBranchesOptsV2 = {
	/** The branches to apply for this operation */
	branches?: Array<IncidentIOExpressionBranchV2> | null;
	returns?: IncidentIOReturnsMetaV2 | null;
};

export type IncidentIOExpressionBranchesOptsV3 = {
	/** The branches to apply for this operation */
	branches?: Array<IncidentIOExpressionBranchV3> | null;
	returns?: IncidentIOReturnsMetaV3 | null;
};

export type IncidentIOExpressionCastOptsPayloadV3 = {
	returns?: IncidentIOReturnsMetaV3 | null;
};

export type IncidentIOExpressionCastOptsV2 = {
	returns?: IncidentIOReturnsMetaV2 | null;
};

export type IncidentIOExpressionCastOptsV3 = {
	returns?: IncidentIOReturnsMetaV3 | null;
};

export type IncidentIOExpressionConcatenateOptsPayloadV3 = {
	/** The reference that you want to concatenate with */
	reference?: string | null;
};

export type IncidentIOExpressionConcatenateOptsV2 = {
	/** The reference within the scope to concatenate with */
	reference?: string | null;
	/** The name of the reference to concatenate with */
	reference_label?: string | null;
};

export type IncidentIOExpressionConcatenateOptsV3 = {
	/** The reference within the scope to concatenate with */
	reference?: string | null;
	/** The name of the reference to concatenate with */
	reference_label?: string | null;
};

export type IncidentIOExpressionElseBranchPayloadV3 = {
	result?: IncidentIOEngineParamBindingPayloadV3 | null;
};

export type IncidentIOExpressionElseBranchV2 = {
	result?: IncidentIOEngineParamBindingV2 | null;
};

export type IncidentIOExpressionElseBranchV3 = {
	result?: IncidentIOEngineParamBindingV3 | null;
};

export type IncidentIOExpressionFilterOptsPayloadV3 = {
	/** The condition groups to apply in this filter. Only one group needs to be satisfied for the filter to pass. */
	condition_groups?: Array<IncidentIOConditionGroupPayloadV3> | null;
};

export type IncidentIOExpressionFilterOptsV2 = {
	/** The condition groups to apply in this filter. Only one group needs to be satisfied for the filter to pass. */
	condition_groups?: Array<IncidentIOConditionGroupV2> | null;
};

export type IncidentIOExpressionFilterOptsV3 = {
	/** The condition groups to apply in this filter. Only one group needs to be satisfied for the filter to pass. */
	condition_groups?: Array<IncidentIOConditionGroupV3> | null;
};

export type IncidentIOExpressionNavigateOptsPayloadV3 = {
	/** The reference that you want to navigate to */
	reference?: string | null;
};

export type IncidentIOExpressionNavigateOptsV2 = {
	/** The reference within the scope to navigate to */
	reference?: string | null;
	/** The name of the reference to navigate to */
	reference_label?: string | null;
};

export type IncidentIOExpressionNavigateOptsV3 = {
	/** The reference within the scope to navigate to */
	reference?: string | null;
	/** The name of the reference to navigate to */
	reference_label?: string | null;
};

export type IncidentIOExpressionOperationPayloadV3 = {
	branches?: IncidentIOExpressionBranchesOptsPayloadV3 | null;
	cast?: IncidentIOExpressionCastOptsPayloadV3 | null;
	concatenate?: IncidentIOExpressionConcatenateOptsPayloadV3 | null;
	filter?: IncidentIOExpressionFilterOptsPayloadV3 | null;
	navigate?: IncidentIOExpressionNavigateOptsPayloadV3 | null;
	/** The type of the operation */
	operation_type?: string | null;
	parse?: IncidentIOExpressionParseOptsPayloadV3 | null;
};

export type IncidentIOExpressionOperationV2 = {
	branches?: IncidentIOExpressionBranchesOptsV2 | null;
	cast?: IncidentIOExpressionCastOptsV2 | null;
	concatenate?: IncidentIOExpressionConcatenateOptsV2 | null;
	filter?: IncidentIOExpressionFilterOptsV2 | null;
	navigate?: IncidentIOExpressionNavigateOptsV2 | null;
	/** The type of the operation */
	operation_type?: string | null;
	parse?: IncidentIOExpressionParseOptsV2 | null;
	returns?: IncidentIOReturnsMetaV2 | null;
};

export type IncidentIOExpressionOperationV3 = {
	branches?: IncidentIOExpressionBranchesOptsV3 | null;
	cast?: IncidentIOExpressionCastOptsV3 | null;
	concatenate?: IncidentIOExpressionConcatenateOptsV3 | null;
	filter?: IncidentIOExpressionFilterOptsV3 | null;
	navigate?: IncidentIOExpressionNavigateOptsV3 | null;
	/** The type of the operation */
	operation_type?: string | null;
	parse?: IncidentIOExpressionParseOptsV3 | null;
	returns?: IncidentIOReturnsMetaV3 | null;
};

export type IncidentIOExpressionParseOptsPayloadV3 = {
	returns?: IncidentIOReturnsMetaV3 | null;
	/** Source expression that is evaluated to a result */
	source?: string | null;
};

export type IncidentIOExpressionParseOptsV2 = {
	returns?: IncidentIOReturnsMetaV2 | null;
	/** Source expression that is evaluated to a result */
	source?: string | null;
};

export type IncidentIOExpressionParseOptsV3 = {
	returns?: IncidentIOReturnsMetaV3 | null;
	/** Source expression that is evaluated to a result */
	source?: string | null;
};

export type IncidentIOExpressionPayloadV3 = {
	else_branch?: IncidentIOExpressionElseBranchPayloadV3 | null;
	/** The human readable label of the expression */
	label?: string | null;
	operations?: Array<IncidentIOExpressionOperationPayloadV3> | null;
	/** A short ID that can be used to reference the expression */
	reference?: string | null;
	/** The root reference for this expression (i.e. where the expression starts) */
	root_reference?: string | null;
};

export type IncidentIOExpressionV2 = {
	else_branch?: IncidentIOExpressionElseBranchV2 | null;
	/** The human readable label of the expression */
	label?: string | null;
	operations?: Array<IncidentIOExpressionOperationV2> | null;
	/** A short ID that can be used to reference the expression */
	reference?: string | null;
	returns?: IncidentIOReturnsMetaV2 | null;
	/** The root reference for this expression (i.e. where the expression starts) */
	root_reference?: string | null;
};

export type IncidentIOExpressionV3 = {
	else_branch?: IncidentIOExpressionElseBranchV3 | null;
	/** The human readable label of the expression */
	label?: string | null;
	operations?: Array<IncidentIOExpressionOperationV3> | null;
	/** A short ID that can be used to reference the expression */
	reference?: string | null;
	returns?: IncidentIOReturnsMetaV3 | null;
	/** The root reference for this expression (i.e. where the expression starts) */
	root_reference?: string | null;
};

export type IncidentIOExternalIssueReferenceV2 = {
	/** Human readable ID for the issue */
	issue_name?: string | null;
	/** URL linking directly to the action in the issue tracker */
	issue_permalink?: string | null;
	/** ID of the issue tracker provider */
	provider?: string | null;
};

export type IncidentIOExternalResourceV1 = {
	/** ID of the resource in the external system */
	external_id?: string | null;
	/** URL of the resource */
	permalink?: string | null;
	/** E.g. PagerDuty: the external system that holds the resource */
	resource_type?: string | null;
	/** Title of resource */
	title?: string | null;
};

export type IncidentIOFollowUpCategoryV3 = {
	/** Description of the follow-up category */
	description?: string | null;
	/** Unique identifier for the follow-up category */
	id?: string | null;
	/** Name of the follow-up category */
	name?: string | null;
	/** Rank is used to order the follow-up categories correctly */
	rank?: number | null;
};

export type IncidentIOFollowUpPriorityV2 = {
	/** Description of the follow-up priority option */
	description?: string | null;
	/** Unique identifier for the follow-up priority option */
	id?: string | null;
	/** Name of the follow-up priority option */
	name?: string | null;
	/** Rank is used to order the follow-up priority options correctly */
	rank?: number | null;
};

export type IncidentIOFollowUpV3 = {
	assignee?: IncidentIOUserV2 | null;
	assignee_team?: IncidentIOTeamSlimV2 | null;
	category?: IncidentIOFollowUpCategoryV3 | null;
	/** When the follow-up was completed */
	completed_at?: string | null;
	/** When the follow-up was created */
	created_at?: string | null;
	creator?: IncidentIOActorV2 | null;
	/** Description of the follow-up */
	description?: string | null;
	external_issue_reference?: IncidentIOExternalIssueReferenceV2 | null;
	/** Unique identifier for the follow-up */
	id?: string | null;
	/** Unique identifier of the incident the follow-up belongs to */
	incident_id?: string | null;
	/** Labels associated with this follow-up */
	labels?: Array<string> | null;
	priority?: IncidentIOFollowUpPriorityV2 | null;
	/** Status of the follow-up */
	status?: string | null;
	/** Title of the follow-up */
	title?: string | null;
	/** When the follow-up was last updated */
	updated_at?: string | null;
};

export type IncidentIOFollowUpsConnectExternalIssueResultV3 = {
	follow_up?: IncidentIOFollowUpV3 | null;
};

export type IncidentIOFollowUpsCreateFromLinkResultV3 = {
	follow_up?: IncidentIOFollowUpV3 | null;
};

export type IncidentIOFollowUpsCreateResultV3 = {
	follow_up?: IncidentIOFollowUpV3 | null;
};

export type IncidentIOFollowUpsListResultV3 = {
	follow_ups?: Array<IncidentIOFollowUpV3> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
};

export type IncidentIOFollowUpsShowResultV3 = {
	follow_up?: IncidentIOFollowUpV3 | null;
};

export type IncidentIOFollowUpsUpdateResultV3 = {
	follow_up?: IncidentIOFollowUpV3 | null;
};

export type IncidentIOGlossaryEntriesCreateResultV2 = {
	glossary_entry?: IncidentIOGlossaryEntryV2 | null;
};

export type IncidentIOGlossaryEntriesListResultV2 = {
	glossary_entries?: Array<IncidentIOGlossaryEntryV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOGlossaryEntriesShowResultV2 = {
	glossary_entry?: IncidentIOGlossaryEntryV2 | null;
};

export type IncidentIOGlossaryEntriesUpdateRanksResultV2 = {
	glossary_entries?: Array<IncidentIOGlossaryEntryV2> | null;
};

export type IncidentIOGlossaryEntriesUpdateResultV2 = {
	glossary_entry?: IncidentIOGlossaryEntryV2 | null;
};

/** A glossary entry is one term an organisation has coined — an acronym, a service name, or a piece of internal jargon — and the description of what it means. AI features use the glossary, in rank order, so they understand those terms. Lower ranks come first. Deleting an entry archives it, which… */
export type IncidentIOGlossaryEntryV2 = {
	/** When the entry was created */
	created_at?: string | null;
	/** What the term means */
	description?: string | null;
	/** Unique identifier for this glossary entry */
	id?: string | null;
	/** The term, e.g. an acronym or service name */
	item?: string | null;
	/** The entry's position in the glossary */
	rank?: number | null;
	/** When the entry was last updated */
	updated_at?: string | null;
};

export type IncidentIOGroupingKeyV3 = {
	/** A reference to a property of the alert to group on */
	reference?: string | null;
};

export type IncidentIOGroupingSettingsV3 = {
	/** Use AI to group similar looking alerts. AI alert grouping can only group alerts that are attributed to the same team, so grouping keys must only contain the team alert attribute. Private alerts are not grouped unless AI incident access allows private incidents and alerts. Omit it on an update to… */
	ai_enabled?: boolean | null;
	/** Optional instructions the model follows when AI groups alerts on this route, such as how the systems you run relate to each other. Up to 2000 characters. */
	ai_instructions?: string | null;
	/** Whether grouping is enabled */
	enabled?: boolean | null;
	/** Which attributes should this alert route use to group alerts? Only set when grouping is enabled. */
	grouping_keys?: Array<IncidentIOGroupingKeyV3> | null;
	/** How long the grouping window is, in seconds. Must be between 60 (1 minute) and 172800 (48 hours). Only set when grouping is enabled. */
	window_seconds?: number | null;
	/** Controls how the grouping window behaves. 'rolling' keeps the window open for window_seconds after the most recent alert, so the group stays open as long as alerts keep arriving. 'fixed' opens the window when the first alert arrives and always closes window_seconds later, regardless of any… */
	window_type?: string | null;
};

export type IncidentIOIPAllowlistItemV1 = {
	/** A label to help identify this IP or prefix */
	label?: string | null;
	/** An IP address or a CIDR IP prefix to allow */
	value?: string | null;
};

export type IncidentIOIPAllowlistV1 = {
	/** A list of IP addresses or CIDR prefixes to allow */
	allowlist?: Array<IncidentIOIPAllowlistItemV1> | null;
	/** Whether this IP allowlist is enabled or not */
	enabled?: boolean | null;
	/** The time this allowlist was last updated */
	updated_at?: string | null;
	/** The version of this IP allowlist */
	version?: number | null;
};

export type IncidentIOIPAllowlistsShowIPAllowlistResultV1 = {
	ip_allowlist?: IncidentIOIPAllowlistV1 | null;
};

export type IncidentIOIPAllowlistsUpdateIPAllowlistResultV1 = {
	ip_allowlist?: IncidentIOIPAllowlistV1 | null;
};

/** One address our requests to your systems come from. */
export type IncidentIOIPRangeV1 = {
	/** The address in CIDR notation. Single addresses are given as a /32. */
	cidr?: string | null;
	/** Which of our traffic reaches you from this address */
	description?: string | null;
};

export type IncidentIOIdentityTeamV1 = {
	/** Unique identifier for the team */
	id?: string | null;
	/** Human readable name of the team */
	name?: string | null;
};

export type IncidentIOIdentityV1 = {
	/** The dashboard URL for this organisation */
	dashboard_url?: string | null;
	/** The name assigned to the current API Key */
	name?: string | null;
	/** Which roles have been enabled for this key */
	roles?: Array<string> | null;
	/** If set, these roles apply to requests that operate on resources owned by any of the teams in the 'teams' array. These are in addition to any 'roles' which are applied on all requests. */
	team_roles?: Array<string> | null;
	/** Teams that this API key is scoped to. If this is not empty, the current API key has additional roles within these teams (see team_roles). */
	teams?: Array<IncidentIOIdentityTeamV1> | null;
};

export type IncidentIOImageV1 = {
	/** Unique identifier for the image */
	id?: string | null;
	/** Pre-signed URL to fetch the image, valid for 10 minutes */
	url?: string | null;
};

/** Details of an activity log entry. At most one key is set, and it matches the entry's type. Types not listed here carry no content: the entry's type and title are all there is. */
export type IncidentIOIncidentActivityLogContentV2 = {
	action_created?: IncidentIOActivityActionRefV2 | null;
	action_updated?: IncidentIOActivityActionUpdatedV2 | null;
	alert_attached_to_incident?: IncidentIOActivityAlertRefV2 | null;
	custom_field_value_update?: IncidentIOActivityCustomFieldValueUpdateV2 | null;
	escalation_acknowledged?: IncidentIOActivityEscalationAcknowledgedV2 | null;
	escalation_created?: IncidentIOActivityEscalationCreatedV2 | null;
	follow_up_created?: IncidentIOActivityFollowUpRefV2 | null;
	follow_up_updated?: IncidentIOActivityFollowUpUpdatedV2 | null;
	incident_merged?: IncidentIOActivityIncidentMergedV2 | null;
	incident_rename?: IncidentIOActivityIncidentRenameV2 | null;
	incident_timestamp_set?: IncidentIOActivityIncidentTimestampSetV2 | null;
	incident_type_changed?: IncidentIOActivityIncidentTypeChangedV2 | null;
	incident_update?: IncidentIOActivityIncidentUpdateV2 | null;
	incident_visibility_changed?: IncidentIOActivityIncidentVisibilityChangedV2 | null;
	role_update?: IncidentIOActivityRoleUpdateV2 | null;
	status_change?: IncidentIOActivityStatusChangeV2 | null;
	summary_update?: IncidentIOActivitySummaryUpdateV2 | null;
	workflow_ran?: IncidentIOActivityWorkflowRanV2 | null;
};

export type IncidentIOIncidentActivityLogEntriesListResultV2 = {
	incident_activity_log_entries?: Array<IncidentIOIncidentActivityLogEntryV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

/** One thing that happened on an incident. The activity log records everything. The timeline is the narrative, made of the entries someone promoted onto it and the items they wrote by hand. */
export type IncidentIOIncidentActivityLogEntryV2 = {
	content?: IncidentIOIncidentActivityLogContentV2 | null;
	/** When we recorded the activity */
	created_at?: string | null;
	/** Unique identifier of the activity log entry */
	id?: string | null;
	/** ID of the incident this happened on. When the incident has streams, listing the parent also returns entries from its streams, and this is the stream's ID for those. */
	incident_id?: string | null;
	/** When the activity happened. This is what the log is ordered by. */
	occurred_at?: string | null;
	/** Human-readable summary of what happened */
	title?: string | null;
	/** What kind of activity this is. Switch on this rather than title, which is display copy we reword. */
	type?: string | null;
};

export type IncidentIOIncidentAlertV2 = {
	alert?: IncidentIOAlertSlimV2 | null;
	/** The ID of the alert route that created this incident alert */
	alert_route_id?: string | null;
	/** The ID of this alert */
	id?: string | null;
	incident?: IncidentIOIncidentSlimV2 | null;
};

export type IncidentIOIncidentAttachmentV1 = {
	/** Unique identifier of this incident membership */
	id?: string | null;
	/** Unique identifier of the incident */
	incident_id?: string | null;
	resource?: IncidentIOExternalResourceV1 | null;
};

export type IncidentIOIncidentAttachmentsCreateResultV1 = {
	incident_attachment?: IncidentIOIncidentAttachmentV1 | null;
};

export type IncidentIOIncidentAttachmentsListResultV1 = {
	incident_attachments?: Array<IncidentIOIncidentAttachmentV1> | null;
};

export type IncidentIOIncidentDebriefV2 = {
	/** When the debrief is scheduled to end */
	end_at?: string | null;
	/** Unique ID of the incident debrief */
	id?: string | null;
	/** When the debrief is scheduled to start */
	start_at?: string | null;
};

export type IncidentIOIncidentDurationMetricV2 = {
	/** Unique ID of this incident duration metric */
	id?: string | null;
	/** Unique name of this duration metric */
	name?: string | null;
};

export type IncidentIOIncidentDurationMetricWithValueV2 = {
	duration_metric?: IncidentIOIncidentDurationMetricV2 | null;
	/** Whether value_seconds matches this incident's current timestamps ('success'), or why it doesn't */
	status?: string | null;
	/** The duration we last calculated for this metric, omitted if we've never calculated one. If status isn't 'success', this incident's timestamps have changed since and no longer match this value */
	value_seconds?: number | null;
};

export type IncidentIOIncidentFormLifecycleElementConfigV3 = {
	/** Whether the free-text comment must be filled in, for anyone giving investigation feedback */
	require_comment?: boolean | null;
};

export type IncidentIOIncidentFormLifecycleElementV3 = {
	/** Whether the user can explicitly choose no value. Only meaningful for custom field elements. */
	can_select_no_value?: boolean | null;
	config?: IncidentIOIncidentFormLifecycleElementConfigV3 | null;
	/** The custom field this element edits. Set only when element_type is custom_field. */
	custom_field_id?: string | null;
	default_value?: IncidentIOEngineParamBindingV3 | null;
	/** Description shown beside this element, as markdown */
	description?: string | null;
	/** What this element captures */
	element_type?: string | null;
	/** Unique identifier for this element. divider and text elements are matched on this, because they have no natural key. */
	id?: string | null;
	/** The incident role this element assigns. Set only when element_type is incident_role. */
	incident_role_id?: string | null;
	/** The incident timestamp this element sets. Set only when element_type is timestamp. */
	incident_timestamp_id?: string | null;
	/** Placeholder text shown in the empty field */
	placeholder?: string | null;
	/** When this element must be filled in */
	required_if?: string | null;
	/** Condition groups that make this element required. Used when required_if is check_engine_config. */
	required_if_condition_groups?: Array<IncidentIOConditionGroupV3> | null;
	/** The element is shown when any of these condition groups match. Unset means it is always shown. */
	show_if_condition_groups?: Array<IncidentIOConditionGroupV3> | null;
};

export type IncidentIOIncidentFormV3 = {
	/** When this incident form was created */
	created_at?: string | null;
	/** Expressions available to every element's conditions and defaults. Referenced by reference, not by ID. */
	expressions?: Array<IncidentIOExpressionV3> | null;
	/** Which form this is. Escalate forms are not part of this API. */
	form_type?: string | null;
	/** Unique identifier for this incident form */
	id?: string | null;
	/** The incident type this form belongs to. Unset for the organisation's default form of this type. */
	incident_type_id?: string | null;
	/** Elements on this form, in display order. List position is the order: there is no separate rank. */
	lifecycle_elements?: Array<IncidentIOIncidentFormLifecycleElementV3> | null;
	/** When this incident form was last updated */
	updated_at?: string | null;
};

export type IncidentIOIncidentFormsCreateResultV3 = {
	incident_form?: IncidentIOIncidentFormV3 | null;
};

export type IncidentIOIncidentFormsListResultV3 = {
	incident_forms?: Array<IncidentIOIncidentFormV3> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
};

export type IncidentIOIncidentFormsShowResultV3 = {
	incident_form?: IncidentIOIncidentFormV3 | null;
};

export type IncidentIOIncidentFormsUpdateResultV3 = {
	incident_form?: IncidentIOIncidentFormV3 | null;
};

export type IncidentIOIncidentMembershipV1 = {
	/** When the membership was created */
	created_at?: string | null;
	/** Unique identifier of this incident membership */
	id?: string | null;
	/** Unique identifier of the incident */
	incident_id?: string | null;
	/** When the membership was last updated */
	updated_at?: string | null;
	user?: IncidentIOUserV1 | null;
};

export type IncidentIOIncidentMembershipsCreateResultV1 = {
	incident_membership?: IncidentIOIncidentMembershipV1 | null;
};

export type IncidentIOIncidentParticipantV2 = {
	/** The role they took in the incident */
	participant_type?: string | null;
	user?: IncidentIOUserV2 | null;
};

export type IncidentIOIncidentParticipantWorkloadHourV2 = {
	/** The start of the hour this workload is for */
	activity_hour?: string | null;
	/** The incident the user worked on */
	incident_id?: string | null;
	user?: IncidentIOUserV2 | null;
	workload?: IncidentIOWorkloadMinutesV2 | null;
};

export type IncidentIOIncidentParticipantWorkloadV2 = {
	/** When the user left the incident, if they are no longer an active participant */
	archived_at?: string | null;
	/** The role they had in the incident */
	participant_type?: string | null;
	user?: IncidentIOUserV2 | null;
	workload?: IncidentIOWorkloadMinutesV2 | null;
};

export type IncidentIOIncidentParticipantWorkloadsListHoursResultV2 = {
	incident_participant_workload_hours?: Array<IncidentIOIncidentParticipantWorkloadHourV2> | null;
	metadata?: IncidentIOWorkloadMetadataV2 | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOIncidentParticipantWorkloadsListResultV2 = {
	incident_participant_workloads?: Array<IncidentIOIncidentParticipantWorkloadV2> | null;
	metadata?: IncidentIOWorkloadMetadataV2 | null;
};

export type IncidentIOIncidentParticipantsListResultV2 = {
	incident_participants?: IncidentIOIncidentParticipantsV2 | null;
};

export type IncidentIOIncidentParticipantsV2 = {
	/** Participants who are actively helping with the incident */
	active?: Array<IncidentIOIncidentParticipantV2> | null;
	/** Participants who are just observing the incident */
	passive?: Array<IncidentIOIncidentParticipantV2> | null;
};

export type IncidentIOIncidentRelationshipDetailsV1 = {
	/** External ID of this incident often prepended with 'INC-' */
	external_id?: number | null;
	/** Unique identifier of this incident */
	id?: string | null;
	/** Name of this incident */
	name?: string | null;
};

export type IncidentIOIncidentRelationshipV1 = {
	/** Unique identifier of this incident relationship */
	id?: string | null;
	incident?: IncidentIOIncidentRelationshipDetailsV1 | null;
};

export type IncidentIOIncidentRelationshipsListResultV1 = {
	incident_relationships?: Array<IncidentIOIncidentRelationshipV1> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV1 | null;
};

export type IncidentIOIncidentRoleAssignmentV2 = {
	assignee?: IncidentIOUserV2 | null;
	role?: IncidentIOEmbeddedIncidentRoleV2 | null;
};

export type IncidentIOIncidentRoleV2 = {
	/** When the role was created */
	created_at?: string | null;
	/** Describes the purpose of the role */
	description?: string | null;
	/** Unique identifier for the role */
	id?: string | null;
	/** Provided to whoever is nominated for the role. Note that this will be empty for the 'reporter' role. */
	instructions?: string | null;
	/** Human readable name of the incident role */
	name?: string | null;
	/** Type of incident role */
	role_type?: string | null;
	/** Short human readable name for Slack. Note that this will be empty for the 'reporter' role. */
	shortform?: string | null;
	/** When the role was last updated */
	updated_at?: string | null;
};

export type IncidentIOIncidentRolesCreateResultV2 = {
	incident_role?: IncidentIOIncidentRoleV2 | null;
};

export type IncidentIOIncidentRolesListResultV2 = {
	incident_roles?: Array<IncidentIOIncidentRoleV2> | null;
};

export type IncidentIOIncidentRolesShowResultV2 = {
	incident_role?: IncidentIOIncidentRoleV2 | null;
};

export type IncidentIOIncidentRolesUpdateResultV2 = {
	incident_role?: IncidentIOIncidentRoleV2 | null;
};

/** Incident slim is a subset of the full incident object, listing key fields. */
export type IncidentIOIncidentSlimV2 = {
	/** External identifier for the incident - often displayed with an INC- prefix */
	external_id?: number | null;
	/** Unique identifier for the incident */
	id?: string | null;
	/** Explanation of the incident */
	name?: string | null;
	/** Reference to this incident, as displayed across the product */
	reference?: string | null;
	/** The category of the incidents status */
	status_category?: string | null;
	/** Detailed description of the incident */
	summary?: string | null;
	/** Whether the incident should be open to anyone in your Slack workspace (public), or invite-only (private). For more information on Private Incidents see our [docs](https://docs.incident.io/incidents/sensitive-incidents). */
	visibility?: string | null;
};

export type IncidentIOIncidentStatusV1 = {
	/** What category of status it is. All statuses apart from live (renamed in the app to Active) and learning (renamed in the app to Post-incident) are managed by incident.io and cannot be configured */
	category?: string | null;
	created_at?: string | null;
	/** Rich text description of the incident status */
	description?: string | null;
	/** Unique ID of this incident status */
	id?: string | null;
	/** Unique name of this status */
	name?: string | null;
	/** Order of this incident status */
	rank?: number | null;
	updated_at?: string | null;
};

export type IncidentIOIncidentStatusV2 = {
	/** What category of status it is. All statuses apart from live (renamed in the app to Active) and learning (renamed in the app to Post-incident) are managed by incident.io and cannot be configured */
	category?: string | null;
	created_at?: string | null;
	/** Rich text description of the incident status */
	description?: string | null;
	/** Unique ID of this incident status */
	id?: string | null;
	/** Unique name of this status */
	name?: string | null;
	/** Order of this incident status */
	rank?: number | null;
	updated_at?: string | null;
};

export type IncidentIOIncidentStatusesCreateResultV1 = {
	incident_status?: IncidentIOIncidentStatusV1 | null;
};

export type IncidentIOIncidentStatusesListResultV1 = {
	incident_statuses?: Array<IncidentIOIncidentStatusV1> | null;
};

export type IncidentIOIncidentStatusesShowResultV1 = {
	incident_status?: IncidentIOIncidentStatusV1 | null;
};

export type IncidentIOIncidentStatusesUpdateResultV1 = {
	incident_status?: IncidentIOIncidentStatusV1 | null;
};

export type IncidentIOIncidentTeamMembershipV1 = {
	/** When the team membership was created */
	created_at?: string | null;
	/** Unique identifier of this incident team membership */
	id?: string | null;
	/** Unique identifier of the incident */
	incident_id?: string | null;
	team?: IncidentIOIncidentTeamV1 | null;
	/** When the team membership was last updated */
	updated_at?: string | null;
};

export type IncidentIOIncidentTeamMembershipsCreateResultV1 = {
	incident_team_membership?: IncidentIOIncidentTeamMembershipV1 | null;
};

export type IncidentIOIncidentTeamV1 = {
	/** Unique identifier of the team */
	id?: string | null;
	/** Human readable name of the team */
	name?: string | null;
};

export type IncidentIOIncidentTemplateAutoGeneratedBindingV1 = {
	/** Whether this attribute is autogenerated using AI or not */
	autogenerated?: boolean | null;
	binding?: IncidentIOEngineParamBindingV3 | null;
};

export type IncidentIOIncidentTemplateBindingV1 = {
	binding?: IncidentIOEngineParamBindingV3 | null;
};

/** The values an incident template applies to the incidents it creates. */
export type IncidentIOIncidentTemplateConfigV1 = {
	/** Custom fields configuration */
	custom_fields?: Array<IncidentIOIncidentTemplateCustomFieldBindingV1> | null;
	incident_mode?: IncidentIOIncidentTemplateBindingV1 | null;
	incident_type?: IncidentIOIncidentTemplateBindingV1 | null;
	name?: IncidentIOIncidentTemplateAutoGeneratedBindingV1 | null;
	severity?: IncidentIOIncidentTemplateSeverityBindingV1 | null;
	start_in_triage?: IncidentIOIncidentTemplateBindingV1 | null;
	summary?: IncidentIOIncidentTemplateAutoGeneratedBindingV1 | null;
	workspace?: IncidentIOIncidentTemplateBindingV1 | null;
};

export type IncidentIOIncidentTemplateCustomFieldBindingV1 = {
	binding?: IncidentIOEngineParamBindingV3 | null;
	/** ID of the custom field */
	custom_field_id?: string | null;
	/** The strategy to use when multiple alerts match this route */
	merge_strategy?: string | null;
};

export type IncidentIOIncidentTemplateSeverityBindingV1 = {
	binding?: IncidentIOEngineParamBindingV3 | null;
	/** Strategy for merging severity when multiple alerts create/update the same incident */
	merge_strategy?: string | null;
};

/** A reusable set of values applied to incidents created from alerts. */
export type IncidentIOIncidentTemplateV1 = {
	/** When this incident template was created */
	created_at?: string | null;
	/** The expressions used by bindings in this template */
	expressions?: Array<IncidentIOExpressionV3> | null;
	/** Unique identifier for this incident template */
	id?: string | null;
	/** The name of this incident template, for the user's reference */
	name?: string | null;
	template?: IncidentIOIncidentTemplateConfigV1 | null;
	/** When this incident template was last updated */
	updated_at?: string | null;
};

/** Something suspect about a template config that isn't severe enough to reject it. */
export type IncidentIOIncidentTemplateValidateWarningV1 = {
	/** More detail about the warning and what to do about it */
	detail?: string | null;
	/** A short description of the warning */
	summary?: string | null;
};

export type IncidentIOIncidentTemplatesCreateResultV1 = {
	incident_template?: IncidentIOIncidentTemplateV1 | null;
};

export type IncidentIOIncidentTemplatesListResultV1 = {
	incident_templates?: Array<IncidentIOIncidentTemplateV1> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV1 | null;
};

export type IncidentIOIncidentTemplatesShowResultV1 = {
	incident_template?: IncidentIOIncidentTemplateV1 | null;
};

export type IncidentIOIncidentTemplatesUpdateResultV1 = {
	incident_template?: IncidentIOIncidentTemplateV1 | null;
};

export type IncidentIOIncidentTemplatesValidateResultV1 = {
	/** Anything suspect about this config that isn't severe enough to reject it. Empty when there's nothing to say. */
	warnings?: Array<IncidentIOIncidentTemplateValidateWarningV1> | null;
};

/** An item on an incident's curated timeline. The timeline is the narrative of an incident, as opposed to the activity log, which records everything that happened. Some of that activity - a pinned message, an escalation, an event a workflow added - is promoted onto the timeline, and those items… */
export type IncidentIOIncidentTimelineItemV2 = {
	/** ID of the activity log entry this item was promoted from. Null for items written by hand, which are the items whose timestamp can be changed. */
	activity_log_id?: string | null;
	/** When this item was added to the timeline */
	created_at?: string | null;
	creator?: IncidentIOActorV2 | null;
	/** Description of the timeline item, in markdown. Absent when the item has no description. */
	description?: string | null;
	/** Unique identifier of the timeline item */
	id?: string | null;
	/** ID of the incident this item belongs to. When the incident has streams, listing the parent also returns items belonging to its streams, and this is the stream's ID for those. */
	incident_id?: string | null;
	/** When the thing this item describes happened. This is what the timeline is ordered by, and is not the same as created_at. */
	timestamp?: string | null;
	/** Title of the timeline item */
	title?: string | null;
	/** When this item was last edited */
	updated_at?: string | null;
};

export type IncidentIOIncidentTimelineItemsCreateResultV2 = {
	incident_timeline_item?: IncidentIOIncidentTimelineItemV2 | null;
};

export type IncidentIOIncidentTimelineItemsListResultV2 = {
	incident_timeline_items?: Array<IncidentIOIncidentTimelineItemV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOIncidentTimelineItemsUpdateResultV2 = {
	incident_timeline_item?: IncidentIOIncidentTimelineItemV2 | null;
};

export type IncidentIOIncidentTimestampV2 = {
	/** Unique ID of this incident timestamp */
	id?: string | null;
	/** Unique name of this timestamp */
	name?: string | null;
	/** Order in which this timestamp should be shown */
	rank?: number | null;
};

export type IncidentIOIncidentTimestampValueV2 = {
	/** The current value of this timestamp, for this incident */
	value?: string | null;
};

export type IncidentIOIncidentTimestampWithValueV2 = {
	incident_timestamp?: IncidentIOIncidentTimestampV2 | null;
	value?: IncidentIOIncidentTimestampValueV2 | null;
};

export type IncidentIOIncidentTimestampsListResultV2 = {
	incident_timestamps?: Array<IncidentIOIncidentTimestampV2> | null;
};

export type IncidentIOIncidentTimestampsShowResultV2 = {
	incident_timestamp?: IncidentIOIncidentTimestampV2 | null;
};

export type IncidentIOIncidentTypeV1 = {
	/** Whether incidents of this must always, or can optionally, be created in triage */
	create_in_triage?: string | null;
	/** When this resource was created */
	created_at?: string | null;
	/** What is this incident type for? */
	description?: string | null;
	/** Unique identifier for this Incident Type */
	id?: string | null;
	/** The default Incident Type is used when no other type is explicitly specified */
	is_default?: boolean | null;
	/** The name of this Incident Type */
	name?: string | null;
	/** IDs of the teams that own this incident type */
	owning_team_ids?: Array<string> | null;
	/** Should all incidents created with this Incident Type be private? */
	private_incidents_only?: boolean | null;
	/** When this resource was last updated */
	updated_at?: string | null;
};

export type IncidentIOIncidentTypeV2 = {
	/** Whether incidents of this must always, or can optionally, be created in triage */
	create_in_triage?: string | null;
	/** When this resource was created */
	created_at?: string | null;
	/** What is this incident type for? */
	description?: string | null;
	/** Unique identifier for this Incident Type */
	id?: string | null;
	/** The default Incident Type is used when no other type is explicitly specified */
	is_default?: boolean | null;
	/** The name of this Incident Type */
	name?: string | null;
	/** Should all incidents created with this Incident Type be private? */
	private_incidents_only?: boolean | null;
	/** When this resource was last updated */
	updated_at?: string | null;
};

export type IncidentIOIncidentTypesListResultV1 = {
	incident_types?: Array<IncidentIOIncidentTypeV1> | null;
};

export type IncidentIOIncidentTypesShowResultV1 = {
	incident_type?: IncidentIOIncidentTypeV1 | null;
};

export type IncidentIOIncidentUpdateV2 = {
	/** When the update was created */
	created_at?: string | null;
	/** Unique identifier for this incident update */
	id?: string | null;
	/** The incident this update relates to */
	incident_id?: string | null;
	/** The ID of the incident this incident was merged into, if the to state of this update is 'merged'. */
	merged_into_incident_id?: string | null;
	/** Message that explains the context behind the update */
	message?: string | null;
	new_incident_status?: IncidentIOIncidentStatusV2 | null;
	new_severity?: IncidentIOSeverityV2 | null;
	updater?: IncidentIOActorV2 | null;
};

export type IncidentIOIncidentUpdatesCreateResultV2 = {
	incident_update?: IncidentIOIncidentUpdateV2 | null;
};

export type IncidentIOIncidentUpdatesListResultV2 = {
	incident_updates?: Array<IncidentIOIncidentUpdateV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOIncidentV2 = {
	/** The call URL attached to this incident */
	call_url?: string | null;
	/** When the incident was created */
	created_at?: string | null;
	creator?: IncidentIOActorV2 | null;
	/** Custom field entries for this incident */
	custom_field_entries?: Array<IncidentIOCustomFieldEntryV2> | null;
	/** Debriefs scheduled for this incident, ordered by start time. Excludes cancelled calendar events. */
	debriefs?: Array<IncidentIOIncidentDebriefV2> | null;
	/** Incident duration metrics and their measurements for this incident */
	duration_metrics?: Array<IncidentIOIncidentDurationMetricWithValueV2> | null;
	external_issue_reference?: IncidentIOExternalIssueReferenceV2 | null;
	/** If this incident has a debrief attached */
	has_debrief?: boolean | null;
	/** Unique identifier for the incident */
	id?: string | null;
	/** A list of who is assigned to each role for this incident */
	incident_role_assignments?: Array<IncidentIOIncidentRoleAssignmentV2> | null;
	incident_status?: IncidentIOIncidentStatusV2 | null;
	/** Incident lifecycle events and when they occurred */
	incident_timestamp_values?: Array<IncidentIOIncidentTimestampWithValueV2> | null;
	incident_type?: IncidentIOIncidentTypeV2 | null;
	/** When the incident last recorded 'activity' */
	last_activity_at?: string | null;
	/** Whether the incident is real, a test, a tutorial, or importing as a retrospective incident */
	mode?: string | null;
	/** URL to link to the Microsoft Teams channel */
	ms_teams_channel_url?: string | null;
	/** Explanation of the incident */
	name?: string | null;
	/** A permanent link to the homepage for this incident */
	permalink?: string | null;
	/** An array of IDs of postmortem documents for this incident */
	postmortem_document_ids?: Array<string> | null;
	/** The URL of the incident post-mortem document */
	postmortem_document_url?: string | null;
	/** Reference to this incident, as displayed across the product */
	reference?: string | null;
	severity?: IncidentIOSeverityV2 | null;
	/** ID of the Slack channel in the organisation Slack workspace. Note that the channel is sometimes created asynchronously, so may not be present when the incident is just created. */
	slack_channel_id?: string | null;
	/** Name of the slack channel */
	slack_channel_name?: string | null;
	/** URL to link to the slack channel */
	slack_channel_url?: string | null;
	/** ID of the Slack team / workspace. This is only required if you are using a Slack Enterprise Grid with multiple teams. */
	slack_team_id?: string | null;
	/** Detailed description of the incident */
	summary?: string | null;
	/** IDs of the teams that own this incident, resolved from your team settings. Empty when no teams match. */
	team_ids?: Array<string> | null;
	/** When the incident was last updated */
	updated_at?: string | null;
	/** Whether the incident should be open to anyone in your Slack workspace (public), or invite-only (private). For more information on Private Incidents see our [docs](https://docs.incident.io/incidents/sensitive-incidents). */
	visibility?: string | null;
	/** Amount of time spent on the incident in late hours */
	workload_minutes_late?: number | null;
	/** Amount of time spent on the incident in sleeping hours */
	workload_minutes_sleeping?: number | null;
	/** Amount of time spent on the incident in total */
	workload_minutes_total?: number | null;
	/** Amount of time spent on the incident in working hours */
	workload_minutes_working?: number | null;
};

export type IncidentIOIncidentsCreateResultV2 = {
	incident?: IncidentIOIncidentV2 | null;
};

export type IncidentIOIncidentsEditResultV2 = {
	incident?: IncidentIOIncidentV2 | null;
};

export type IncidentIOIncidentsImportPostmortemDocumentResultV2 = {
	postmortem_document?: IncidentIOPostmortemDocumentV1 | null;
};

export type IncidentIOIncidentsListResultV2 = {
	incidents?: Array<IncidentIOIncidentV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultWithTotalV2 | null;
};

export type IncidentIOIncidentsShowResultV2 = {
	incident?: IncidentIOIncidentV2 | null;
};

export type IncidentIOLinkedScheduleV2 = {
	/** Unique internal ID of the schedule */
	id?: string | null;
	/** Human readable name of the schedule */
	name?: string | null;
	/** IDs of teams that own this schedule */
	team_ids?: Array<string> | null;
};

export type IncidentIOMaintenanceWindowEscalationTargetV1 = {
	escalation_paths?: IncidentIOEngineParamBindingV2 | null;
	users?: IncidentIOEngineParamBindingV2 | null;
};

/** A channel that will receive notifications about this maintenance window */
export type IncidentIOMaintenanceWindowNotifyChannelV1 = {
	/** The external provider channel ID (e.g. Slack channel ID) */
	channel_id?: string | null;
	/** Human readable name of the channel */
	channel_name?: string | null;
	/** The type of channel (e.g. public, private) */
	channel_type?: string | null;
	/** Whether the channel is private */
	is_private?: boolean | null;
};

export type IncidentIOMaintenanceWindowV1 = {
	/** Condition groups that determine which alerts this maintenance window applies to */
	alert_condition_groups?: Array<IncidentIOConditionGroupV2> | null;
	/** When this maintenance window was archived, if it has been */
	archived_at?: string | null;
	/** When this maintenance window was created */
	created_at?: string | null;
	/** When the maintenance window ends */
	end_at?: string | null;
	/** If set, alerts matching this window will be escalated to these targets */
	escalation_targets?: Array<IncidentIOMaintenanceWindowEscalationTargetV1> | null;
	/** Unique identifier for this maintenance window */
	id?: string | null;
	/** If set, alerts matching this window will be automatically attached to this incident */
	incident_id?: string | null;
	lead?: IncidentIOActorV2 | null;
	/** Human readable name for the maintenance window */
	name?: string | null;
	/** Custom message included in notifications about this maintenance window */
	notification_message?: string | null;
	/** Channels to notify about the maintenance window starting and ending */
	notify_channels?: Array<IncidentIOMaintenanceWindowNotifyChannelV1> | null;
	/** Minutes before the end to send a notification to the configured channels */
	notify_end_minutes_before?: number | null;
	/** Minutes before the start to send a notification to the configured channels */
	notify_start_minutes_before?: number | null;
	/** IDs of teams that own this maintenance window. Owning teams control who can manage the window, and restrict it to holding alerts belonging to those teams or their descendants in the team hierarchy. */
	owning_team_ids?: Array<string> | null;
	/** Whether to retrigger firing alerts through alert routing when the window ends */
	reroute_on_end?: boolean | null;
	/** Whether to automatically resolve all firing alerts that matched this window when it ends */
	resolve_on_end?: boolean | null;
	/** Whether to show this maintenance window in the dashboard sidebar when active */
	show_in_sidebar?: boolean | null;
	/** When the maintenance window starts */
	start_at?: string | null;
	/** When this maintenance window was last updated */
	updated_at?: string | null;
};

export type IncidentIOMaintenanceWindowsCreateResultV1 = {
	maintenance_window?: IncidentIOMaintenanceWindowV1 | null;
};

export type IncidentIOMaintenanceWindowsListResultV1 = {
	maintenance_windows?: Array<IncidentIOMaintenanceWindowV1> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV1 | null;
};

export type IncidentIOMaintenanceWindowsShowResultV1 = {
	maintenance_window?: IncidentIOMaintenanceWindowV1 | null;
};

export type IncidentIOMaintenanceWindowsUpdateResultV1 = {
	maintenance_window?: IncidentIOMaintenanceWindowV1 | null;
};

export type IncidentIOManagedResourceV2 = {
	/** Annotations that track metadata about this resource */
	annotations?: { [key: string]: string } | null;
	/** How is this resource managed */
	managed_by?: string | null;
	/** The ID of the resource that this relates to */
	resource_id?: string | null;
	resource_type?: string | null;
	/** The url of the external repository where this resource is managed (if there is one) */
	source_url?: string | null;
};

export type IncidentIOManagedResourcesCreateManagedResourceResultV2 = {
	managed_resource?: IncidentIOManagedResourceV2 | null;
};

export type IncidentIOManagementMetaV2 = {
	/** Annotations that track metadata about this resource */
	annotations?: { [key: string]: string } | null;
	/** How is this resource managed */
	managed_by?: string | null;
	/** The url of the external repository where this resource is managed (if there is one) */
	source_url?: string | null;
};

export type IncidentIOOnCallNotificationMethodPhoneDetailsPublicV2 = {
	/** Whether this phone number can receive SMS notifications. */
	supports_sms?: boolean | null;
	/** Whether this phone number can receive voice call notifications. */
	supports_voice?: boolean | null;
};

export type IncidentIOOnCallNotificationMethodPublicV2 = {
	/** The address of this method (e.g. redacted phone number, email address, device name, Slack user name) */
	address?: string | null;
	/** Unique identifier for this notification method */
	id?: string | null;
	/** Whether this method is ready to receive notifications. For phone, this means verified. For app devices, this means push notifications can be sent. For email, Slack, and Microsoft Teams this is always true. */
	is_usable?: boolean | null;
	/** The high-level type of notification method. Phone rules include phone details that distinguish SMS from voice calls. */
	method_type?: string | null;
	phone_details?: IncidentIOOnCallNotificationMethodPhoneDetailsPublicV2 | null;
};

/** A window in which a user's on-call notifications are paused: while it's active, escalations skip the user instead of paging them. */
export type IncidentIOOnCallNotificationPauseV2 = {
	created_at?: string | null;
	/** When notifications resume */
	ends_at?: string | null;
	/** Unique identifier for this notification pause */
	id?: string | null;
	/** Free text reason for why notifications are paused, shown to teammates */
	reason?: string | null;
	/** When notifications stop being sent to the user */
	starts_at?: string | null;
	updated_at?: string | null;
	/** The user whose on-call notifications are paused in this time window */
	user_id?: string | null;
};

export type IncidentIOOnCallNotificationPausesListResultV2 = {
	/** Pauses ordered by when they start */
	on_call_notification_pauses?: Array<IncidentIOOnCallNotificationPauseV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOOnCallNotificationPausesShowResultV2 = {
	on_call_notification_pause?: IncidentIOOnCallNotificationPauseV2 | null;
};

export type IncidentIOOnCallNotificationRuleAppDetailsPublicV2 = {
	/** Controls the interruption level of push notifications. 'critical' bypasses Do Not Disturb, 'active' respects it. */
	push_notification_criticality?: string | null;
};

export type IncidentIOOnCallNotificationRuleMethodTargetAllPublicV2 = Record<
	string,
	IncidentIOJsonValue
>;

export type IncidentIOOnCallNotificationRuleMethodTargetPublicV2 = {
	all?: IncidentIOOnCallNotificationRuleMethodTargetAllPublicV2 | null;
	specific?: IncidentIOOnCallNotificationRuleMethodTargetSpecificPublicV2 | null;
	/** Whether this targets a specific method or all methods of a given type. */
	type?: string | null;
};

export type IncidentIOOnCallNotificationRuleMethodTargetSpecificPublicV2 = {
	/** The ID of the notification method. References a method from the notification methods list. */
	id?: string | null;
};

export type IncidentIOOnCallNotificationRulePhoneDetailsPublicV2 = {
	/** Which channel of a phone notification method this rule uses. */
	channel?: string | null;
};

export type IncidentIOOnCallNotificationRulePublicV2 = {
	app?: IncidentIOOnCallNotificationRuleAppDetailsPublicV2 | null;
	/** Delay in seconds before this rule activates. 0 means immediate. */
	delay_seconds?: number | null;
	/** Unique identifier for this notification rule */
	id?: string | null;
	/** The interruption level of the pages this rule applies to: high or low. */
	interruption_level?: string | null;
	method_target?: IncidentIOOnCallNotificationRuleMethodTargetPublicV2 | null;
	/** The high-level type of notification method. Phone rules include phone details that distinguish SMS from voice calls. */
	method_type?: string | null;
	phone?: IncidentIOOnCallNotificationRulePhoneDetailsPublicV2 | null;
	/** Deprecated: use interruption_level, which always has the same value. */
	rule_type?: string | null;
};

export type IncidentIOPaginationMetaResultV1 = {
	/** If provided, pass this as the 'after' param to load the next page */
	after?: string | null;
	/** What was the maximum number of results requested */
	page_size?: number | null;
};

export type IncidentIOPaginationMetaResultV2 = {
	/** If provided, pass this as the 'after' param to load the next page */
	after?: string | null;
	/** What was the maximum number of results requested */
	page_size?: number | null;
};

export type IncidentIOPaginationMetaResultV3 = {
	/** If provided, pass this as the 'after' param to load the next page */
	after?: string | null;
	/** What was the maximum number of results requested */
	page_size?: number | null;
};

export type IncidentIOPaginationMetaResultWithTotalV2 = {
	/** If provided, pass this as the 'after' param to load the next page */
	after?: string | null;
	/** What was the maximum number of results requested */
	page_size?: number | null;
	/** How many matching records were there in total, if known */
	total_record_count?: number | null;
};

export type IncidentIOPaginationMetaResultWithTotalV3 = {
	/** If provided, pass this as the 'after' param to load the next page */
	after?: string | null;
	/** What was the maximum number of results requested */
	page_size?: number | null;
	/** How many matching records were there in total, if known */
	total_record_count?: number | null;
};

/** A rule that applies over a single window of time, such as a public holiday. One-off rules take precedence over weekly rules, and may not overlap each other. */
export type IncidentIOPayConfigOneOffRuleV2 = {
	/** When this rule stops applying */
	end_at?: string | null;
	/** Unique identifier for this rule, stable across edits to the config */
	id?: string | null;
	/** Human readable name for this rule */
	name?: string | null;
	/** Rate paid while this rule applies, in the lowest denomination of the config's currency */
	rate_cents?: number | null;
	/** When this rule starts applying */
	start_at?: string | null;
};

/** A pay config sets what someone is paid for being on call: a base rate, plus rules that override it at particular times. An on-call pay report prices each person's shifts against one. Rules are evaluated in the order they are returned, and the first one that covers a shift wins. Any time no rule… */
export type IncidentIOPayConfigV2 = {
	/** Rate paid for one unit of rate_time_unit, for any time no rule covers, in the lowest denomination of the currency */
	base_rate_cents?: number | null;
	created_at?: string | null;
	/** Currency this config pays in, in ISO 4217 format */
	currency?: string | null;
	/** Unique identifier for this pay config */
	id?: string | null;
	/** Human readable name for this pay config */
	name?: string | null;
	/** Rules that apply over a single window of time, such as a public holiday */
	one_off_rules?: Array<IncidentIOPayConfigOneOffRuleV2> | null;
	/** When a published report first priced against this config. Once set, editing the config needs the schedule_pay_configs.update_published scope. */
	published_at?: string | null;
	/** The unit of time every rate on this config is quoted per: hour, day, or week. A day is 24 hours of shift time and a week is 7 days. Pay is pro-rated by the second. */
	rate_time_unit?: string | null;
	/** IANA timezone this config's rules are interpreted in */
	timezone?: string | null;
	updated_at?: string | null;
	/** Rules that apply every week, by day of week and time of day, in evaluation order. Must be empty when rate_time_unit is week. */
	weekly_rules?: Array<IncidentIOPayConfigWeeklyRuleV2> | null;
};

/** A rule that applies every week, over the same days and hours. */
export type IncidentIOPayConfigWeeklyRuleV2 = {
	/** Time of day this rule ends, in 24 hour format. Equal to start_time means it runs for the whole day. */
	end_time?: string | null;
	/** Unique identifier for this rule, stable across edits to the config */
	id?: string | null;
	/** Rate paid while this rule applies, in the lowest denomination of the config's currency */
	rate_cents?: number | null;
	/** Time of day this rule starts, in 24 hour format */
	start_time?: string | null;
	/** Days of the week this rule applies on */
	weekdays?: Array<string> | null;
};

export type IncidentIOPayConfigsCreateOneOffRuleResultV2 = {
	one_off_rule?: IncidentIOPayConfigOneOffRuleV2 | null;
};

export type IncidentIOPayConfigsCreateResultV2 = {
	pay_config?: IncidentIOPayConfigV2 | null;
};

export type IncidentIOPayConfigsCreateWeeklyRuleResultV2 = {
	weekly_rule?: IncidentIOPayConfigWeeklyRuleV2 | null;
};

export type IncidentIOPayConfigsListOneOffRulesResultV2 = {
	one_off_rules?: Array<IncidentIOPayConfigOneOffRuleV2> | null;
};

export type IncidentIOPayConfigsListResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	pay_configs?: Array<IncidentIOPayConfigV2> | null;
};

export type IncidentIOPayConfigsListWeeklyRulesResultV2 = {
	weekly_rules?: Array<IncidentIOPayConfigWeeklyRuleV2> | null;
};

export type IncidentIOPayConfigsShowOneOffRuleResultV2 = {
	one_off_rule?: IncidentIOPayConfigOneOffRuleV2 | null;
};

export type IncidentIOPayConfigsShowResultV2 = {
	pay_config?: IncidentIOPayConfigV2 | null;
};

export type IncidentIOPayConfigsShowWeeklyRuleResultV2 = {
	weekly_rule?: IncidentIOPayConfigWeeklyRuleV2 | null;
};

export type IncidentIOPayConfigsUpdateOneOffRuleResultV2 = {
	one_off_rule?: IncidentIOPayConfigOneOffRuleV2 | null;
};

export type IncidentIOPayConfigsUpdateResultV2 = {
	pay_config?: IncidentIOPayConfigV2 | null;
};

export type IncidentIOPayConfigsUpdateWeeklyRuleResultV2 = {
	weekly_rule?: IncidentIOPayConfigWeeklyRuleV2 | null;
};

/** A pay report values the time a set of users spent on-call over a date window, using the rates from a pay config. This is a summary: the headline totals, and the parameters the report was generated with. The shifts behind those totals, and the per-user and per-schedule breakdowns, come from… */
export type IncidentIOPayReportV2 = {
	/** When this report was created */
	created_at?: string | null;
	creator?: IncidentIOActorV2 | null;
	/** Last date (YYYY-MM-DD) this report includes shifts from, inclusive */
	end_date?: string | null;
	/** Why a report could not be generated */
	error_code?: string | null;
	/** What went wrong, written for whoever asked for the report. Only set on a failed report. */
	error_message?: string | null;
	/** Unique identifier for this pay report */
	id?: string | null;
	/** Human readable name for this report */
	name?: string | null;
	/** How time spent on more than one schedule at once was paid */
	overlapping_shifts?: string | null;
	/** When this report was published. Unset while the report is still a draft. */
	published_at?: string | null;
	/** The schedules this report covers */
	schedule_ids?: Array<string> | null;
	/** First date (YYYY-MM-DD) this report includes shifts from, inclusive */
	start_date?: string | null;
	/** How far a report has got through being generated */
	status?: string | null;
	/** Total time spent on-call across every shift in this report, in seconds. Unset until the report is complete, and for a legacy report, which we do not summarise. */
	total_duration_seconds?: number | null;
	/** Total owed for this report, keyed by ISO 4217 currency code, in the lowest denomination of that currency. Reports spanning pay configs with different currencies have an entry per currency, and those totals must not be summed. Unset until the report is complete, and for a legacy report, which we… */
	total_pay_by_currency?: { [key: string]: number } | null;
	/** Whether shifts that priced to zero are part of the report */
	unpaid_shifts?: string | null;
	/** When this report was last updated */
	updated_at?: string | null;
};

export type IncidentIOPayReportsCreateResultV2 = {
	pay_report?: IncidentIOPayReportV2 | null;
};

export type IncidentIOPayReportsListResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	pay_reports?: Array<IncidentIOPayReportV2> | null;
};

export type IncidentIOPayReportsPublishResultV2 = {
	pay_report?: IncidentIOPayReportV2 | null;
};

export type IncidentIOPayReportsShowResultV2 = {
	pay_report?: IncidentIOPayReportV2 | null;
};

export type IncidentIOPayReportsUnpublishResultV2 = {
	pay_report?: IncidentIOPayReportV2 | null;
};

export type IncidentIOPoliciesCreateResultV2 = {
	policy?: IncidentIOPolicyV2 | null;
};

export type IncidentIOPoliciesListResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	policies?: Array<IncidentIOPolicyV2> | null;
};

export type IncidentIOPoliciesShowResultV2 = {
	policy?: IncidentIOPolicyV2 | null;
};

export type IncidentIOPoliciesUpdateResultV2 = {
	policy?: IncidentIOPolicyV2 | null;
};

export type IncidentIOPolicyAssignmentRulesV2 = {
	/** Bindings which define the user to be assigned. We will assign the first user which evaluates; the rest are fallback values */
	bindings?: Array<IncidentIOEngineParamBindingV2> | null;
	reminder_cadence_after?: IncidentIOPolicyReminderCadenceV2 | null;
	reminder_cadence_before?: IncidentIOPolicyReminderCadenceV2 | null;
	/** List of hours relative to when the finding was detected to remind the assignee. Non-negative only; 0 means immediately on detection. Only valid for policy types that support detection reminders (e.g. schedule). */
	reminder_detected_date_offset_hours?: Array<number> | null;
	/** List of hours relative to the due date to remind the assignee. Negative values are before the due date, positive after. */
	reminder_due_date_offset_hours?: Array<number> | null;
};

/** Set when policy_type is debrief. */
export type IncidentIOPolicyDebriefV2 = {
	due_date_config?: IncidentIOPolicyDueDateConfigV2 | null;
	/** Conditions a debrief must satisfy to be compliant */
	requirements?: Array<IncidentIOConditionGroupV2> | null;
	/** Requires the policies.run.private_incidents scope */
	run_on_private_incidents?: boolean | null;
};

export type IncidentIOPolicyDueDateConfigV2 = {
	/** If set, the policy only applies to resources from this timestamp onwards */
	applies_from?: string | null;
	/** Timezone the due date is calculated in. Only meaningful when calculation_type is weekdays. */
	calculation_timezone?: string | null;
	calculation_type?: string | null;
	days?: IncidentIOEngineParamBindingV2 | null;
	/** Timestamp the due date counts from */
	incident_timestamp_id?: string | null;
};

/** Set when policy_type is debrief. */
export type IncidentIOPolicyFindingDebriefV2 = {
	/** The incident the debrief belongs to */
	incident_id?: string | null;
};

export type IncidentIOPolicyFindingDismissalV2 = {
	dismissed_at?: string | null;
	dismissed_by?: IncidentIOActorV2 | null;
	/** Why it was dismissed */
	reason?: string | null;
};

/** Set when policy_type is follow_up. */
export type IncidentIOPolicyFindingFollowUpV2 = {
	/** The follow-up that fell short of the policy */
	follow_up_id?: string | null;
	/** The incident the follow-up belongs to */
	incident_id?: string | null;
};

/** Set when policy_type is on_call_readiness. The user is always the one the finding is about. */
export type IncidentIOPolicyFindingOnCallReadinessV2 = {
	/** The high interruption level rules the policy requires, and whether each was met. */
	high_interruption_level?: Array<IncidentIOPolicyFindingReadinessRuleV2> | null;
	/** Deprecated: use high_interruption_level, which always has the same value. */
	high_urgency?: Array<IncidentIOPolicyFindingReadinessRuleV2> | null;
	/** The low interruption level rules the policy requires, and whether each was met. */
	low_interruption_level?: Array<IncidentIOPolicyFindingReadinessRuleV2> | null;
	/** Deprecated: use low_interruption_level, which always has the same value. */
	low_urgency?: Array<IncidentIOPolicyFindingReadinessRuleV2> | null;
	/** The user whose notification rules fell short */
	user_id?: string | null;
};

/** Set when policy_type is post_mortem. */
export type IncidentIOPolicyFindingPostMortemV2 = {
	/** The incident whose post-mortem fell short of the policy */
	incident_id?: string | null;
};

export type IncidentIOPolicyFindingReadinessRuleV2 = {
	/** How quickly the method must fire to count */
	max_delay_seconds?: number | null;
	/** Whether the user's notification rules satisfy this one */
	met?: boolean | null;
	method_types?: Array<string> | null;
};

export type IncidentIOPolicyFindingScheduleImpactedUserV2 = {
	/** Why this user's entries don't count as cover */
	cause?: string | null;
	name?: string | null;
	user_id?: string | null;
};

/** Set when policy_type is schedule. Describes a gap in on-call cover. */
export type IncidentIOPolicyFindingScheduleV2 = {
	/** Why the gap exists */
	cause?: string | null;
	/** When the gap ends */
	end_at?: string | null;
	/** Whether part of the gap has nobody scheduled at all, so impacted_users doesn't fully explain it */
	has_unscheduled_time?: boolean | null;
	/** Users scheduled across the gap whose entries don't count as cover */
	impacted_users?: Array<IncidentIOPolicyFindingScheduleImpactedUserV2> | null;
	/** The rotation with the gap, when the policy evaluates per rotation */
	rotation_id?: string | null;
	/** The schedule with the gap */
	schedule_id?: string | null;
	/** When the gap starts */
	start_at?: string | null;
};

export type IncidentIOPolicyFindingShiftConflictShiftV2 = {
	/** When this shift ends, which can be after the conflict does */
	end_at?: string | null;
	/** The layer this shift belongs to */
	layer_id?: string | null;
	/** The rotation this shift belongs to */
	rotation_id?: string | null;
	/** The schedule this shift belongs to */
	schedule_id?: string | null;
	/** When this shift starts, which can be before the conflict does */
	start_at?: string | null;
};

/** Set when policy_type is shift_conflict. Someone is on call in two or more places at once. */
export type IncidentIOPolicyFindingShiftConflictV2 = {
	/** When the conflict ends */
	end_at?: string | null;
	/** Every shift that overlaps the conflict */
	shifts?: Array<IncidentIOPolicyFindingShiftConflictShiftV2> | null;
	/** When the conflict starts */
	start_at?: string | null;
	/** The user with overlapping shifts */
	user_id?: string | null;
};

export type IncidentIOPolicyFindingV2 = {
	created_at?: string | null;
	/** Days outside the policy's due date */
	days?: number | null;
	debrief?: IncidentIOPolicyFindingDebriefV2 | null;
	dismissal?: IncidentIOPolicyFindingDismissalV2 | null;
	/** When this finding becomes overdue */
	due_at?: string | null;
	follow_up?: IncidentIOPolicyFindingFollowUpV2 | null;
	/** Unique ID of the finding */
	id?: string | null;
	/** When this finding was last re-evaluated */
	last_checked_at?: string | null;
	on_call_readiness?: IncidentIOPolicyFindingOnCallReadinessV2 | null;
	/** The policy this finding was raised against */
	policy_id?: string | null;
	/** Type of the policy this finding was raised against */
	policy_type?: string | null;
	post_mortem?: IncidentIOPolicyFindingPostMortemV2 | null;
	/** Who is expected to resolve this finding */
	responsible_users?: Array<IncidentIOUserV2> | null;
	schedule?: IncidentIOPolicyFindingScheduleV2 | null;
	shift_conflict?: IncidentIOPolicyFindingShiftConflictV2 | null;
	/** Where this finding is in its lifecycle */
	state?: string | null;
	updated_at?: string | null;
	vacation_conflict?: IncidentIOPolicyFindingVacationConflictV2 | null;
};

/** Set when policy_type is vacation_conflict. Someone is on call while on holiday. */
export type IncidentIOPolicyFindingVacationConflictV2 = {
	/** When the conflict ends */
	end_at?: string | null;
	/** What the holiday is called in the external system */
	holiday_name?: string | null;
	/** The rotation the holiday conflicts with */
	rotation_id?: string | null;
	/** The schedule the holiday conflicts with */
	schedule_id?: string | null;
	/** When the conflict starts */
	start_at?: string | null;
	/** The user on holiday */
	user_id?: string | null;
};

export type IncidentIOPolicyFindingsDismissResultV2 = {
	policy_finding?: IncidentIOPolicyFindingV2 | null;
};

export type IncidentIOPolicyFindingsListResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	policy_findings?: Array<IncidentIOPolicyFindingV2> | null;
};

export type IncidentIOPolicyFindingsRestoreResultV2 = {
	policy_finding?: IncidentIOPolicyFindingV2 | null;
};

export type IncidentIOPolicyFindingsShowResultV2 = {
	policy_finding?: IncidentIOPolicyFindingV2 | null;
};

/** Set when policy_type is follow_up. */
export type IncidentIOPolicyFollowUpV2 = {
	due_date_config?: IncidentIOPolicyDueDateConfigV2 | null;
	/** Conditions a follow-up must satisfy to be compliant, e.g. 'is exported to Jira' */
	requirements?: Array<IncidentIOConditionGroupV2> | null;
	/** Requires the policies.run.private_incidents scope */
	run_on_private_incidents?: boolean | null;
};

/** Set when policy_type is on_call_readiness. The assignee is always the user the finding is about and cannot be configured. */
export type IncidentIOPolicyOnCallReadinessV2 = {
	/** advisory reports only; blocking also prevents users saving non-compliant notification rules. Defaults to advisory. */
	enforcement?: string | null;
	/** The high interruption level rules the policy requires. */
	high_interruption_level?: Array<IncidentIOPolicyReadinessRuleV2> | null;
	/** Deprecated: use high_interruption_level, which always has the same value. */
	high_urgency?: Array<IncidentIOPolicyReadinessRuleV2> | null;
	/** The low interruption level rules the policy requires. */
	low_interruption_level?: Array<IncidentIOPolicyReadinessRuleV2> | null;
	/** Deprecated: use low_interruption_level, which always has the same value. */
	low_urgency?: Array<IncidentIOPolicyReadinessRuleV2> | null;
};

/** Set when policy_type is post_mortem. */
export type IncidentIOPolicyPostMortemV2 = {
	due_date_config?: IncidentIOPolicyDueDateConfigV2 | null;
	/** Conditions a post-mortem must satisfy to be compliant */
	requirements?: Array<IncidentIOConditionGroupV2> | null;
	/** Requires the policies.run.private_incidents scope */
	run_on_private_incidents?: boolean | null;
};

export type IncidentIOPolicyReadinessRuleV2 = {
	/** How quickly the method must fire to count */
	max_delay_seconds?: number | null;
	method_types?: Array<string> | null;
};

/** A recurring reminder, which repeats once per interval until the finding is resolved. */
export type IncidentIOPolicyReminderCadenceV2 = {
	/** How often to send the reminder, stepping in fixed durations from the due date. */
	interval?: string | null;
};

/** Detects gaps in on-call coverage. Set when policy_type is schedule. */
export type IncidentIOPolicyScheduleV2 = {
	/** Evaluate coverage across the whole schedule, or per rotation. Defaults to schedule. */
	evaluation_level?: string | null;
	requirement_type?: string | null;
};

export type IncidentIOPolicyV2 = {
	assignment_rules?: IncidentIOPolicyAssignmentRulesV2 | null;
	/** Conditions which determine which resources are in scope for this policy */
	conditions?: Array<IncidentIOConditionGroupV2> | null;
	created_at?: string | null;
	debrief?: IncidentIOPolicyDebriefV2 | null;
	/** Human readable description of the policy */
	description?: string | null;
	/** The expressions relating to this policy */
	expressions?: Array<IncidentIOExpressionV2> | null;
	follow_up?: IncidentIOPolicyFollowUpV2 | null;
	/** Unique ID of the policy */
	id?: string | null;
	/** Human readable name of the policy */
	name?: string | null;
	on_call_readiness?: IncidentIOPolicyOnCallReadinessV2 | null;
	/** Type of the policy, specifying what this applies to */
	policy_type?: string | null;
	post_mortem?: IncidentIOPolicyPostMortemV2 | null;
	schedule?: IncidentIOPolicyScheduleV2 | null;
	/** Disabled policies stop evaluating but keep their config */
	status?: string | null;
	updated_at?: string | null;
};

export type IncidentIOPostmortemDocumentV1 = {
	/** Timestamp for when the document was created */
	created_at?: string | null;
	/** A URL to view the post-mortem document in the incident.io dashboard */
	document_url?: string | null;
	/** The list of users who have edited this post-mortem document */
	editors?: Array<IncidentIOUserV1> | null;
	/** URLs of any external locations this document has been exported to */
	exported_urls?: Array<string> | null;
	/** Unique identifier for the post-mortem document */
	id?: string | null;
	/** The unique identifier of the incident that this post-mortem document belongs to */
	incident_id?: string | null;
	/** The current status of this post-mortem document */
	status?: string | null;
	/** The display title of the post-mortem document */
	title?: string | null;
	/** Whether this is a native incident.io post-mortem or one hosted in an external provider */
	type?: string | null;
	/** Timestamp for when the document was last updated */
	updated_at?: string | null;
};

export type IncidentIOPostmortemDocumentsAttachResultV1 = {
	postmortem_document?: IncidentIOPostmortemDocumentV1 | null;
};

export type IncidentIOPostmortemDocumentsListResultV1 = {
	pagination_meta?: IncidentIOPaginationMetaResultV1 | null;
	postmortem_documents?: Array<IncidentIOPostmortemDocumentV1> | null;
};

export type IncidentIOPostmortemDocumentsShowContentResultV1 = {
	/** The full content of the post-mortem document, rendered as markdown. Includes all sections, resolved mentions, timeline, follow-ups, and custom fields. */
	markdown?: string | null;
};

export type IncidentIOPostmortemDocumentsShowResultV1 = {
	postmortem_document?: IncidentIOPostmortemDocumentV1 | null;
};

export type IncidentIOPostmortemDocumentsUpdateStatusResultV1 = {
	postmortem_document?: IncidentIOPostmortemDocumentV1 | null;
};

export type IncidentIOReturnsMetaV2 = {
	/** Whether the return value should be single or multi-value */
	array?: boolean | null;
	/** Expected return type of this expression (what to try casting the result to) */
	type?: string | null;
};

export type IncidentIOReturnsMetaV3 = {
	/** Whether the return value should be single or multi-value */
	array?: boolean | null;
	/** Expected return type of this expression (what to try casting the result to) */
	type?: string | null;
};

export type IncidentIOScheduleConfigV2 = {
	/** Rotas in this schedule */
	rotations?: Array<IncidentIOScheduleRotationV2> | null;
};

/** The schedule entries for a window of time, grouped by where they come from. `scheduled` are the entries produced by the schedule's rotation rules before any overrides are taken into account. `overrides` are the one-off changes that apply within the window. `final` is the effective schedule after… */
export type IncidentIOScheduleEntriesListPayloadV2 = {
	/** The effective schedule after overrides have been merged in */
	final?: Array<IncidentIOScheduleEntryV2> | null;
	/** Overrides that apply within the requested window */
	overrides?: Array<IncidentIOScheduleEntryV2> | null;
	/** Entries from the schedule's rotation rules, before overrides are applied */
	scheduled?: Array<IncidentIOScheduleEntryV2> | null;
};

/** A single shift on a schedule, representing who is on-call between a start and end time. When present, `rotation_id` tells you which rotation the entry belongs to. A schedule may have multiple rotations (for example, a primary and a secondary rotation) and each rotation can be made up of several… */
export type IncidentIOScheduleEntryV2 = {
	end_at?: string | null;
	/** Unique identifier of the schedule entry */
	entry_id?: string | null;
	/** A unique identifier for this entry, used to determine a unique shift */
	fingerprint?: string | null;
	/** If present, the rotation this entry applies to on the schedule */
	rotation_id?: string | null;
	start_at?: string | null;
	user?: IncidentIOUserV2 | null;
};

export type IncidentIOScheduleHolidaysPublicConfigV2 = {
	/** ISO 3166-1 alpha-2 country codes for the countries that this schedule is configured to view holidays for */
	country_codes?: Array<string> | null;
};

export type IncidentIOScheduleLayerV2 = {
	/** Unique identifier of the layer */
	id?: string | null;
	/** Name of the layer */
	name?: string | null;
};

export type IncidentIOScheduleOverrideV2 = {
	created_at?: string | null;
	/** End of the override */
	end_at?: string | null;
	/** Unique internal ID of the schedule override */
	id?: string | null;
	/** The layer on the rotation on the schedule that this override applies to */
	layer_id?: string | null;
	/** The rotation on the schedule that this override applies to */
	rotation_id?: string | null;
	/** The schedule that this override applies to */
	schedule_id?: string | null;
	/** Start of the override */
	start_at?: string | null;
	updated_at?: string | null;
	user?: IncidentIOUserV2 | null;
};

export type IncidentIOScheduleReplicaSourceV2 = {
	/** The ID of the layer within the rotation to replicate. Rotations can have multiple layers that stack on top of each other, and you must specify which layer to replicate. */
	layer_id?: string | null;
	/** The ID of the rotation within the schedule to replicate. Each schedule can have multiple rotations, and you can choose which ones to include in the replica. */
	rotation_id?: string | null;
};

export type IncidentIOScheduleReplicaUserStatusV2 = {
	/** The corresponding user ID in the external provider (e.g. a PagerDuty user ID). If set, the user has been successfully mapped to an external user and will be included in the replica. If null, the user could not be resolved and syncing may produce errors. */
	external_user_id?: string | null;
	/** The incident.io user ID for a user who appears in the schedule rotation. */
	user_id?: string | null;
};

export type IncidentIOScheduleReplicaV2 = {
	/** When this schedule replica was first created */
	created_at?: string | null;
	/** Unique identifier of the schedule replica */
	id?: string | null;
	/** The most recent error encountered while syncing this replica to the external provider, if any. Common errors include unmapped users or connectivity issues with the external provider. Null if the last sync was successful. */
	last_sync_error?: string | null;
	/** When the replica was last successfully synced to the external provider. Null if the replica has never been successfully synced. */
	last_synced_at?: string | null;
	/** How many days ahead to mirror this schedule into the external provider. Defaults to 14 if not set; maximum 90. */
	mirror_window_days?: number | null;
	/** The ID of a user in the external provider that will be assigned whenever nobody is on-call in the incident.io schedule. External providers typically require someone to always be on-call, so this user fills gaps where incident.io has no one scheduled. */
	replica_fallback_user_id?: string | null;
	/** The external provider where this schedule is replicated to */
	replica_provider?: string | null;
	/** The ID of the schedule in the external provider that this replica syncs to. For PagerDuty this is the schedule ID (e.g. PO8107X), for Opsgenie the schedule ID, and for Jira Service Management the schedule ID. */
	replica_provider_id?: string | null;
	/** The ID of the incident.io schedule that this replica is syncing from */
	schedule_id?: string | null;
	/** The specific rotation and layer combinations from the schedule that are being replicated. Each source identifies a single layer within a rotation to sync to the external provider. */
	sources?: Array<IncidentIOScheduleReplicaSourceV2> | null;
	/** When this schedule replica was last updated */
	updated_at?: string | null;
	/** The mapping status of each incident.io user in the schedule to their corresponding user in the external provider. Users must be mapped for the replica to sync their on-call shifts correctly. */
	user_statuses?: Array<IncidentIOScheduleReplicaUserStatusV2> | null;
};

export type IncidentIOScheduleRotationHandoverV2 = {
	interval?: number | null;
	/** How often a handover occurs */
	interval_type?: string | null;
};

export type IncidentIOScheduleRotationV2 = {
	/** When this version of the rotation takes effect. A rotation can appear multiple times in `rotations` with the same `id`, scheduling changes ahead of time: each version applies from its `effective_from` until the next version's. A rotation's first version has no `effective_from`. */
	effective_from?: string | null;
	/** Determines when shifts change hands and who takes them: the first user in `users` comes on shift at this time, handing over to the next user after each `handovers` interval, cycling through the list — for example, weekly handovers from a Monday 09:00 give week-long shifts that change hands on… */
	handover_start_at?: string | null;
	/** The cadence shifts hand over on. With more than one entry, the intervals apply in turn — for example, one day then three days produces alternating one-day and three-day shifts. */
	handovers?: Array<IncidentIOScheduleRotationHandoverV2> | null;
	/** Unique internal ID of the rotation */
	id?: string | null;
	/** Controls how many people are on-call concurrently */
	layers?: Array<IncidentIOScheduleLayerV2> | null;
	/** Human readable name synced from external provider */
	name?: string | null;
	/** Scheduling algorithm to use for this rotation. 'fair' balances workload by considering handover duration, while 'sequential' uses simple round-robin rotation through users. Only applies when you have asymmetric handovers (e.g., 2 days then 5 days). */
	scheduling_mode?: string | null;
	/** The people in the rotation, in the order they take shifts. */
	users?: Array<IncidentIOUserV2> | null;
	/** DEPRECATED: Use working_intervals instead. */
	working_interval?: Array<IncidentIOScheduleRotationWorkingIntervalV2> | null;
	/** Optional restrictions that define when to schedule people for this rota */
	working_intervals?: Array<IncidentIOScheduleRotationWorkingIntervalV2> | null;
};

export type IncidentIOScheduleRotationWorkingIntervalV2 = {
	/** End time of the interval, in 24hr format */
	end_time?: string | null;
	/** Start time of the interval, in 24hr format */
	start_time?: string | null;
	/** Weekdays for use with a schedule */
	weekday?: string | null;
};

/** A sync rule links a schedule to a sync target, telling us which of the schedule's members should flow into the target's Slack user group. sync_type decides who is synced: on_call syncs only the people currently on call, next_on_call syncs the people on the next upcoming shift, and all_users… */
export type IncidentIOScheduleSyncRuleV2 = {
	created_at?: string | null;
	/** Unique identifier of the sync rule */
	id?: string | null;
	/** IDs of users always kept in the Slack user group, regardless of who is on call. Useful for keeping e.g. a manager in the group so they see mentions without being paged. Scoped to this rule: when several rules feed the same group, we sync the union of their permanent members. */
	permanent_member_user_ids?: Array<string> | null;
	/** If set, only members of this rotation sync to the user group. When unset, all rotations on the schedule are synced. */
	rotation_id?: string | null;
	/** The schedule this rule belongs to */
	schedule_id?: string | null;
	schedule_sync_target?: IncidentIOScheduleSyncTargetResourceV2 | null;
	/** The sync target ID this rule links to */
	schedule_sync_target_id?: string | null;
	/** Which schedule members sync to the user group */
	sync_type?: string | null;
	updated_at?: string | null;
};

/** A sync target is the link between incident.io and a single Slack user group, used to keep that group's membership in step with who is currently on call. A target identifies the group by its Slack user group ID and Slack team ID, and remembers whether the incident.io bot should be added to the… */
export type IncidentIOScheduleSyncTargetResourceV2 = {
	/** Whether the incident.io bot should be added to the group as a member. This is needed for some Slack configurations to let us manage the group's membership. */
	add_bot_to_group?: boolean | null;
	created_at?: string | null;
	/** Unique identifier of the sync target */
	id?: string | null;
	/** Schedules with an active sync rule pointing at this target */
	linked_schedules?: Array<IncidentIOLinkedScheduleV2> | null;
	/** Slack team (workspace) ID the user group lives in. On Enterprise Grid this identifies which workspace within the org the group belongs to. */
	slack_team_id?: string | null;
	/** Slack ID of the user group whose membership is kept in sync. This is the Slack-assigned group ID (starting with 'S'), not the @-handle. */
	slack_user_group_id?: string | null;
	updated_at?: string | null;
};

export type IncidentIOScheduleSyncTargetsCreateResultV2 = {
	schedule_sync_target?: IncidentIOScheduleSyncTargetResourceV2 | null;
};

export type IncidentIOScheduleSyncTargetsListResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	schedule_sync_targets?: Array<IncidentIOScheduleSyncTargetResourceV2> | null;
};

export type IncidentIOScheduleSyncTargetsShowResultV2 = {
	schedule_sync_target?: IncidentIOScheduleSyncTargetResourceV2 | null;
};

export type IncidentIOScheduleSyncTargetsUpdateResultV2 = {
	schedule_sync_target?: IncidentIOScheduleSyncTargetResourceV2 | null;
};

export type IncidentIOScheduleV2 = {
	/** Annotations that track metadata about this resource */
	annotations?: { [key: string]: string } | null;
	config?: IncidentIOScheduleConfigV2 | null;
	created_at?: string | null;
	/** Shifts that are ongoing for this schedule */
	current_shifts?: Array<IncidentIOScheduleEntryV2> | null;
	holidays_public_config?: IncidentIOScheduleHolidaysPublicConfigV2 | null;
	/** Unique internal ID of the schedule */
	id?: string | null;
	/** Human readable name synced from external provider */
	name?: string | null;
	/** The shifts after the next changeover. Note that on the list schedules endpoint, this will always be empty if the page size requested is greater than 25. */
	next_shifts?: Array<IncidentIOScheduleEntryV2> | null;
	/** A permanent link to this schedule in the incident.io dashboard */
	permalink?: string | null;
	/** IDs of teams that own this schedule */
	team_ids?: Array<string> | null;
	/** Timezone of the schedule, as interpreted at the point of generating the report */
	timezone?: string | null;
	updated_at?: string | null;
};

export type IncidentIOSchedulesCreateOverrideResultV2 = {
	override?: IncidentIOScheduleOverrideV2 | null;
};

export type IncidentIOSchedulesCreateResultV2 = {
	schedule?: IncidentIOScheduleV2 | null;
};

export type IncidentIOSchedulesCreateScheduleReplicaResultV2 = {
	schedule_replica?: IncidentIOScheduleReplicaV2 | null;
};

export type IncidentIOSchedulesCreateScheduleSyncRuleResultV2 = {
	schedule_sync_rule?: IncidentIOScheduleSyncRuleV2 | null;
};

export type IncidentIOSchedulesListOverridesResultV2 = {
	overrides?: Array<IncidentIOScheduleOverrideV2> | null;
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
};

export type IncidentIOSchedulesListResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultWithTotalV2 | null;
	schedules?: Array<IncidentIOScheduleV2> | null;
};

export type IncidentIOSchedulesListScheduleEntriesResultV2 = {
	pagination_meta?: IncidentIOAfterPaginationMetaResultV2 | null;
	schedule_entries?: IncidentIOScheduleEntriesListPayloadV2 | null;
};

export type IncidentIOSchedulesListScheduleReplicasResultV2 = {
	schedule_replicas?: Array<IncidentIOScheduleReplicaV2> | null;
};

export type IncidentIOSchedulesListScheduleSyncRulesResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	schedule_sync_rules?: Array<IncidentIOScheduleSyncRuleV2> | null;
};

export type IncidentIOSchedulesPreviewScheduleEntriesResultV2 = {
	schedule_entries?: IncidentIOScheduleEntriesListPayloadV2 | null;
};

export type IncidentIOSchedulesShowOverrideResultV2 = {
	override?: IncidentIOScheduleOverrideV2 | null;
};

export type IncidentIOSchedulesShowResultV2 = {
	schedule?: IncidentIOScheduleV2 | null;
};

export type IncidentIOSchedulesShowScheduleReplicaResultV2 = {
	schedule_replica?: IncidentIOScheduleReplicaV2 | null;
};

export type IncidentIOSchedulesShowScheduleSyncRuleResultV2 = {
	schedule_sync_rule?: IncidentIOScheduleSyncRuleV2 | null;
};

export type IncidentIOSchedulesUpdateOverrideResultV2 = {
	override?: IncidentIOScheduleOverrideV2 | null;
};

export type IncidentIOSchedulesUpdateResultV2 = {
	schedule?: IncidentIOScheduleV2 | null;
};

export type IncidentIOSchedulesUpdateScheduleSyncRuleResultV2 = {
	schedule_sync_rule?: IncidentIOScheduleSyncRuleV2 | null;
};

/** A secret is a named credential that workflows can reference, for example an auth token for an outgoing webhook. Its value can be set and rotated but never read back: the API stores it encrypted and only ever returns masked metadata (the last four characters of the current value). Update the… */
export type IncidentIOSecretV2 = {
	created_at?: string | null;
	/** Optional description of what this secret is for */
	description?: string | null;
	/** Unique identifier for this secret */
	id?: string | null;
	/** The last four characters of the current value, for masked display. Absent when the value is four characters or shorter. */
	last_four_chars?: string | null;
	/** Human-readable name, unique within the organisation amongst unarchived secrets */
	name?: string | null;
	/** IDs of the teams that own this secret. Empty means the secret is owned by the whole organisation. */
	owning_team_ids?: Array<string> | null;
	updated_at?: string | null;
	/** The current version number, incremented on each rotation */
	version?: number | null;
};

/** A single version of a secret's value. Only metadata is exposed; the value itself is never returned. */
export type IncidentIOSecretVersionV2 = {
	created_at?: string | null;
	created_by?: IncidentIOActorV2 | null;
	/** The last four characters of this version's value, for masked display. Absent when the value was four characters or shorter. */
	last_four_chars?: string | null;
	/** The version number, incremented on each rotation */
	version?: number | null;
};

export type IncidentIOSecretsCreateResultV2 = {
	secret?: IncidentIOSecretV2 | null;
};

export type IncidentIOSecretsListResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	secrets?: Array<IncidentIOSecretV2> | null;
};

export type IncidentIOSecretsRotateResultV2 = {
	secret?: IncidentIOSecretV2 | null;
};

export type IncidentIOSecretsShowResultV2 = {
	secret?: IncidentIOSecretV2 | null;
	/** The secret's versions, newest first */
	versions?: Array<IncidentIOSecretVersionV2> | null;
};

export type IncidentIOSecretsUpdateResultV2 = {
	secret?: IncidentIOSecretV2 | null;
};

export type IncidentIOSeveritiesCreateResultV1 = {
	severity?: IncidentIOSeverityV1 | null;
};

export type IncidentIOSeveritiesListResultV1 = {
	severities?: Array<IncidentIOSeverityV1> | null;
};

export type IncidentIOSeveritiesShowResultV1 = {
	severity?: IncidentIOSeverityV1 | null;
};

export type IncidentIOSeveritiesUpdateResultV1 = {
	severity?: IncidentIOSeverityV1 | null;
};

export type IncidentIOSeverityV1 = {
	/** When the action was created */
	created_at?: string | null;
	/** Description of the severity */
	description?: string | null;
	/** Unique identifier of the severity */
	id?: string | null;
	/** Human readable name of the severity */
	name?: string | null;
	/** Rank to help sort severities (lower numbers are less severe) */
	rank?: number | null;
	/** When the action was last updated */
	updated_at?: string | null;
};

export type IncidentIOSeverityV2 = {
	/** When the action was created */
	created_at?: string | null;
	/** Description of the severity */
	description?: string | null;
	/** Unique identifier of the severity */
	id?: string | null;
	/** Human readable name of the severity */
	name?: string | null;
	/** Rank to help sort severities (lower numbers are less severe) */
	rank?: number | null;
	/** When the action was last updated */
	updated_at?: string | null;
};

/** Availability of a status page component over a requested time window. */
export type IncidentIOStatusPageComponentAvailabilityV2 = {
	/** Availability over the window as a percentage, floored (for example "99.94"). It has at least as many decimal places as the status page's uptime decimal places setting. Above 99.99%, it can have more decimal places, up to six. Omitted when we have no data covering the window. */
	availability_percent?: string | null;
	/** ID of the component. This may be found by calling the ShowStatusPageStructure endpoint. */
	component_id?: string | null;
	/** Earliest time we have status data for this component. Before this, availability is unknown rather than assumed operational. */
	data_available_since?: string | null;
	/** End of the requested availability window */
	end_at?: string | null;
	/** Start of the requested availability window */
	start_at?: string | null;
	/** ID of the status page */
	status_page_id?: string | null;
};

/** A status page component that can appear on one or more status pages. Components are organisation-scoped. Placement on a page is controlled by that page's structure, not by ownership of the component. */
export type IncidentIOStatusPageComponentV2 = {
	/** Optional short description of this component */
	description?: string | null;
	/** Unique identifier for this component */
	id?: string | null;
	management_meta?: IncidentIOManagementMetaV2 | null;
	/** Human-readable name for the component */
	name?: string | null;
};

export type IncidentIOStatusPageComponentsCreateResultV2 = {
	status_page_component?: IncidentIOStatusPageComponentV2 | null;
};

export type IncidentIOStatusPageComponentsListResultV2 = {
	status_page_components?: Array<IncidentIOStatusPageComponentV2> | null;
};

export type IncidentIOStatusPageComponentsShowResultV2 = {
	status_page_component?: IncidentIOStatusPageComponentV2 | null;
};

export type IncidentIOStatusPageComponentsUpdateResultV2 = {
	status_page_component?: IncidentIOStatusPageComponentV2 | null;
};

export type IncidentIOStatusPageCustomerPageComponentV2 = {
	/** The ID of this component. Incidents and maintenance windows refer to components by this ID. */
	component_id?: string | null;
	/** A description shown under the component's name, if it has one */
	description?: string | null;
	/** Whether the page shows this component's uptime */
	display_uptime?: boolean | null;
	/** The name of this component */
	name?: string | null;
	/** The current status of this component */
	status?: string | null;
};

export type IncidentIOStatusPageCustomerPageGroupV2 = {
	/** Array of components belonging to this group */
	components?: Array<IncidentIOStatusPageCustomerPageComponentV2> | null;
	/** A description shown under the group's name */
	description?: string | null;
	/** Whether the page shows uptime aggregated across the group's components */
	display_aggregated_uptime?: boolean | null;
	/** Unique ID of this component group */
	id?: string | null;
	/** The name of this component group */
	name?: string | null;
};

export type IncidentIOStatusPageCustomerPageItemV2 = {
	component?: IncidentIOStatusPageCustomerPageComponentV2 | null;
	group?: IncidentIOStatusPageCustomerPageGroupV2 | null;
};

/** One customer's page on a customer status page: its status, components and incidents. */
export type IncidentIOStatusPageCustomerPageV2 = {
	/** Components and groups shown on this page, in display order */
	components?: Array<IncidentIOStatusPageCustomerPageItemV2> | null;
	/** The external ID of the catalog entry that defines this customer's page */
	customer_id?: string | null;
	/** Maintenance windows in progress or scheduled for this customer */
	maintenances?: Array<IncidentIOStatusPageMaintenanceV2> | null;
	/** The name of this customer's page */
	name?: string | null;
	/** Incidents currently affecting this customer */
	ongoing_incidents?: Array<IncidentIOStatusPageIncidentV2> | null;
	/** Incidents from this page's history window, including ongoing incidents */
	recent_incidents?: Array<IncidentIOStatusPageIncidentV2> | null;
	/** The worst current status of any component on this page, or operational when nothing is affected */
	status?: string | null;
};

export type IncidentIOStatusPageIncidentAffectedComponentV2 = {
	/** The ID of the affected component. This may be found by calling the ShowStatusPageStructure endpoint. */
	component_id?: string | null;
	/** The status of the relevant component in a status page incident */
	component_status?: string | null;
};

export type IncidentIOStatusPageIncidentComponentImpactV2 = {
	/** The ID of the affected component. This may be found by calling the ShowStatusPageStructure endpoint. */
	component_id?: string | null;
	/** The status of the relevant component impact in a status page incident - this excludes the operational status. */
	component_status?: string | null;
	/** When the component left this status. If this is null, the impact is ongoing. */
	end_at?: string | null;
	/** When the component entered this status */
	start_at?: string | null;
};

export type IncidentIOStatusPageIncidentUpdateV2 = {
	/** The updated statuses of affected components */
	component_statuses?: Array<IncidentIOStatusPageIncidentAffectedComponentV2> | null;
	/** A unique ID for this status page incident update */
	id?: string | null;
	/** Current status for this incident */
	incident_status?: string | null;
	/** Markdown update on what's changed about this status page incident */
	message?: string | null;
	/** When this status page incident update was published to the status page */
	published_at?: string | null;
	/** The ID of the corresponding status page incident */
	status_page_incident_id?: string | null;
};

export type IncidentIOStatusPageIncidentV2 = {
	/** A list of time periods that this status page incident had an impact on a component */
	component_impacts?: Array<IncidentIOStatusPageIncidentComponentImpactV2> | null;
	/** A unique ID for this status page incident */
	id?: string | null;
	/** Current status for this incident */
	incident_status?: string | null;
	/** A title for the incident */
	name?: string | null;
	/** When this status page incident was published to the status page */
	published_at?: string | null;
	/** The ID of the corresponding status page */
	status_page_id?: string | null;
	/** A list of updates posted to this status page incident */
	updates?: Array<IncidentIOStatusPageIncidentUpdateV2> | null;
};

export type IncidentIOStatusPageLinkedResponseIncidentV1 = {
	/** ID of the Response incident */
	id?: string | null;
	/** When the Response incident was linked to the status page incident */
	linked_at?: string | null;
};

export type IncidentIOStatusPageMaintenanceAffectedComponentV2 = {
	/** The ID of the affected component. This may be found by calling the ShowStatusPageStructure endpoint. */
	component_id?: string | null;
	/** The status of the relevant component in a status page maintenance window */
	component_status?: string | null;
};

export type IncidentIOStatusPageMaintenanceComponentMaintenancePeriodV2 = {
	/** The ID of the affected component. This may be found by calling the ShowStatusPageStructure endpoint. */
	component_id?: string | null;
	/** When the component stopped being under maintenance. If this is null, the impact is ongoing. */
	end_at?: string | null;
	/** When the component started being under maintenance */
	start_at?: string | null;
};

export type IncidentIOStatusPageMaintenanceUpdateV2 = {
	/** The updated statuses of affected components */
	component_statuses?: Array<IncidentIOStatusPageMaintenanceAffectedComponentV2> | null;
	/** A unique ID for this status page maintenance update */
	id?: string | null;
	/** Current status for this maintenance window */
	maintenance_status?: string | null;
	/** Markdown update on what's changed about this status page maintenance window */
	message?: string | null;
	/** When this status page maintenance update was published to the status page */
	published_at?: string | null;
	/** The ID of the corresponding status page maintenance window */
	status_page_maintenance_id?: string | null;
};

export type IncidentIOStatusPageMaintenanceV2 = {
	/** Whether updates are published automatically, moving this maintenance window to in progress at its start time and to complete at its end time */
	automate_maintenance_status?: boolean | null;
	/** A list of time periods where components were under maintenance during this status page maintenance window */
	component_maintenance_periods?: Array<IncidentIOStatusPageMaintenanceComponentMaintenancePeriodV2> | null;
	/** A unique ID for this status page maintenance window */
	id?: string | null;
	/** Current status for this maintenance window */
	maintenance_status?: string | null;
	/** A title for the maintenance window */
	name?: string | null;
	/** When this status page maintenance window was published to the status page */
	published_at?: string | null;
	/** The ID of the corresponding status page */
	status_page_id?: string | null;
	/** A list of updates posted to this status page maintenance window */
	updates?: Array<IncidentIOStatusPageMaintenanceUpdateV2> | null;
};

export type IncidentIOStatusPageStructureComponentV2 = {
	/** The ID of the affected component. This may be found by calling the ShowStatusPageStructure endpoint. */
	component_id?: string | null;
	/** Whether the page shows this component's uptime */
	display_uptime?: boolean | null;
	/** Whether the component is hidden from the page */
	hidden?: boolean | null;
	/** The name of this component */
	name?: string | null;
};

export type IncidentIOStatusPageStructureGroupV2 = {
	/** Array of components belonging to this group */
	components?: Array<IncidentIOStatusPageStructureComponentV2> | null;
	/** A description shown under the group's name */
	description?: string | null;
	/** Whether the page shows uptime aggregated across the group's components */
	display_aggregated_uptime?: boolean | null;
	/** Whether the group is hidden from the page */
	hidden?: boolean | null;
	/** Unique ID of this component group */
	id?: string | null;
	/** The name of this component group */
	name?: string | null;
};

export type IncidentIOStatusPageStructureItemV2 = {
	component?: IncidentIOStatusPageStructureComponentV2 | null;
	group?: IncidentIOStatusPageStructureGroupV2 | null;
	sub_page?: IncidentIOStatusPageStructureSubPageV2 | null;
};

export type IncidentIOStatusPageStructureSubPageItemV2 = {
	component?: IncidentIOStatusPageStructureComponentV2 | null;
	group?: IncidentIOStatusPageStructureGroupV2 | null;
};

export type IncidentIOStatusPageStructureSubPageV2 = {
	/** Unique ID of this subpage */
	id?: string | null;
	/** Array of components and groups belonging to this subpage */
	items?: Array<IncidentIOStatusPageStructureSubPageItemV2> | null;
	/** The name of this subpage */
	name?: string | null;
};

export type IncidentIOStatusPageStructureV2 = {
	/** Array of components and groups to display in the status page */
	items?: Array<IncidentIOStatusPageStructureItemV2> | null;
};

export type IncidentIOStatusPageV2 = {
	/** The description of this status page */
	description?: string | null;
	/** Unique ID of this status page */
	id?: string | null;
	/** The title of this status page */
	name?: string | null;
	/** The public URL of this status page */
	public_url?: string | null;
};

export type IncidentIOStatusPagesCreateStatusPageIncidentResultV2 = {
	status_page_incident?: IncidentIOStatusPageIncidentV2 | null;
};

export type IncidentIOStatusPagesCreateStatusPageIncidentUpdateResultV2 = {
	status_page_incident_update?: IncidentIOStatusPageIncidentUpdateV2 | null;
};

export type IncidentIOStatusPagesCreateStatusPageMaintenanceResultV2 = {
	status_page_maintenance?: IncidentIOStatusPageMaintenanceV2 | null;
};

export type IncidentIOStatusPagesCreateStatusPageMaintenanceUpdateResultV2 = {
	status_page_maintenance_update?: IncidentIOStatusPageMaintenanceUpdateV2 | null;
};

export type IncidentIOStatusPagesCreateStatusPageRetrospectiveIncidentResultV2 =
	{
		status_page_incident?: IncidentIOStatusPageIncidentV2 | null;
	};

export type IncidentIOStatusPagesListResponseIncidentsResultV1 = {
	incidents?: Array<IncidentIOStatusPageLinkedResponseIncidentV1> | null;
};

export type IncidentIOStatusPagesListStatusPageIncidentsResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	status_page_incidents?: Array<IncidentIOStatusPageIncidentV2> | null;
};

export type IncidentIOStatusPagesListStatusPageMaintenancesResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	status_page_maintenances?: Array<IncidentIOStatusPageMaintenanceV2> | null;
};

export type IncidentIOStatusPagesListStatusPagesResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	status_pages?: Array<IncidentIOStatusPageV2> | null;
};

export type IncidentIOStatusPagesShowStatusPageComponentAvailabilityResultV2 = {
	availability?: IncidentIOStatusPageComponentAvailabilityV2 | null;
};

export type IncidentIOStatusPagesShowStatusPageCustomerPageResultV2 = {
	customer_page?: IncidentIOStatusPageCustomerPageV2 | null;
};

export type IncidentIOStatusPagesShowStatusPageIncidentResultV2 = {
	status_page_incident?: IncidentIOStatusPageIncidentV2 | null;
};

export type IncidentIOStatusPagesShowStatusPageMaintenanceResultV2 = {
	status_page_maintenance?: IncidentIOStatusPageMaintenanceV2 | null;
};

export type IncidentIOStatusPagesShowStatusPageResultV2 = {
	status_page?: IncidentIOStatusPageV2 | null;
};

export type IncidentIOStatusPagesShowStatusPageStructureResultV2 = {
	current_structure?: IncidentIOStatusPageStructureV2 | null;
	/** How the page shows uptime against its components */
	display_uptime_mode?: string | null;
	management_meta?: IncidentIOManagementMetaV2 | null;
};

export type IncidentIOStatusPagesUpdateStatusPageIncidentResultV2 = {
	status_page_incident?: IncidentIOStatusPageIncidentV2 | null;
};

export type IncidentIOStatusPagesUpdateStatusPageMaintenanceResultV2 = {
	status_page_maintenance?: IncidentIOStatusPageMaintenanceV2 | null;
};

export type IncidentIOStepConfigSlimV2 = {
	/** Human readable identifier for this step */
	label?: string | null;
	/** Unique name of the step in the engine */
	name?: string | null;
};

export type IncidentIOStepConfigV2 = {
	/** Reference to an expression that returns resources to run this step over */
	for_each?: string | null;
	/** Unique ID of this step in a workflow */
	id?: string | null;
	/** Human readable identifier for this step */
	label?: string | null;
	/** Unique name of the step in the engine */
	name?: string | null;
	/** Bindings for the step parameters */
	param_bindings?: Array<IncidentIOEngineParamBindingV2> | null;
};

export type IncidentIOStepProgressSlimV2 = {
	/** Status of the step */
	completed_at?: string | null;
	/** The cause of an errored step */
	error?: string | null;
	/** If this step ran for a specific incident (e.g. in a loop), the incident ID */
	incident_id?: string | null;
	/** If this step ran for a specific incident (e.g. in a loop), the incident reference */
	incident_reference?: string | null;
	/** Status of the step */
	status?: string | null;
	/** Name of the step */
	step?: string | null;
	webhook_delivery?: IncidentIOWebhookDeliverySlimV2 | null;
	/** Whether this step's delivery can be shown, for a webhook.send step. Absent for all other step types */
	webhook_delivery_state?: string | null;
};

export type IncidentIOStepProgressV2 = {
	/** Status of the step */
	completed_at?: string | null;
	/** The cause of an errored step */
	error?: string | null;
	/** If this step ran for a specific incident (e.g. in a loop), the incident ID */
	incident_id?: string | null;
	/** If this step ran for a specific incident (e.g. in a loop), the incident reference */
	incident_reference?: string | null;
	/** Status of the step */
	status?: string | null;
	/** Name of the step */
	step?: string | null;
	webhook_delivery?: IncidentIOWebhookDeliveryV2 | null;
	/** Whether this step's delivery can be shown, for a webhook.send step. Absent for all other step types */
	webhook_delivery_state?: string | null;
};

/** A team's alert grouping preference, which takes priority over the default grouping of every alert route its alerts match */
export type IncidentIOTeamGroupingPreferenceV3 = {
	/** When this preference was created */
	created_at?: string | null;
	default?: IncidentIOAlertGroupingDefaultBranchV3 | null;
	/** Unique identifier for this preference */
	id?: string | null;
	/** The catalog entry ID of the team this preference belongs to */
	team_id?: string | null;
	/** When this preference was last updated */
	updated_at?: string | null;
	/** The current version number, incremented on each update */
	version?: number | null;
};

export type IncidentIOTeamGroupingPreferencesCreateResultV3 = {
	team_grouping_preference?: IncidentIOTeamGroupingPreferenceV3 | null;
};

export type IncidentIOTeamGroupingPreferencesListResultV3 = {
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
	team_grouping_preferences?: Array<IncidentIOTeamGroupingPreferenceV3> | null;
};

export type IncidentIOTeamGroupingPreferencesShowResultV3 = {
	team_grouping_preference?: IncidentIOTeamGroupingPreferenceV3 | null;
};

export type IncidentIOTeamGroupingPreferencesUpdateResultV3 = {
	team_grouping_preference?: IncidentIOTeamGroupingPreferenceV3 | null;
};

export type IncidentIOTeamSlimV2 = {
	/** Unique ID of the team */
	id?: string | null;
	/** Name of the team */
	name?: string | null;
};

export type IncidentIOTeamV3 = {
	catalog_entry?: IncidentIOCatalogEntrySlimV3V3 | null;
	/** Unique ID of the team */
	id?: string | null;
	/** Members of the team */
	members?: Array<IncidentIOUserV3> | null;
	/** Name of the team */
	name?: string | null;
};

export type IncidentIOTeamsListResultV3 = {
	pagination_meta?: IncidentIOPaginationMetaResultV3 | null;
	teams?: Array<IncidentIOTeamV3> | null;
};

export type IncidentIOTeamsShowResultV3 = {
	team?: IncidentIOTeamV3 | null;
};

/** A telemetry data source integration */
export type IncidentIOTelemetryDataSourceV2 = {
	/** When this data source was created */
	created_at?: string | null;
	/** Whether this data source is enabled */
	enabled?: boolean | null;
	/** Unique identifier for this data source */
	id?: string | null;
	/** Human-readable name of the data source */
	name?: string | null;
	/** Provider that hosts this data source */
	provider?: string | null;
	/** Type of data source (e.g., prometheus, loki, tempo) */
	source_type?: string | null;
	/** When this data source was last updated */
	updated_at?: string | null;
	/** Upstream tool version captured at probe time (e.g. "8.5.27" for Grafana, "2.9.4" for Loki). Empty for SaaS providers and until the first successful probe. */
	version?: string | null;
};

export type IncidentIOTelemetryUpdateDataSourceResultV2 = {
	data_source?: IncidentIOTelemetryDataSourceV2 | null;
};

export type IncidentIOTriggerSlimV2 = {
	/** Human readable identifier for this trigger */
	label?: string | null;
	/** Unique name of the trigger */
	name?: string | null;
};

export type IncidentIOUserSeatsV2 = {
	/** On-call seat access level */
	on_call?: string | null;
	/** Response seat access level */
	response?: string | null;
};

export type IncidentIOUserV1 = {
	/** Email address of the user. */
	email?: string | null;
	/** Unique identifier of the user */
	id?: string | null;
	/** Name of the user */
	name?: string | null;
	/** DEPRECATED: Role of the user as of March 9th 2023, this value is no longer updated. */
	role?: string | null;
	/** Slack ID of the user */
	slack_user_id?: string | null;
};

export type IncidentIOUserV2 = {
	/** Email address of the user. */
	email?: string | null;
	/** Unique identifier of the user */
	id?: string | null;
	/** Name of the user */
	name?: string | null;
	/** DEPRECATED: Role of the user as of March 9th 2023, this value is no longer updated. */
	role?: string | null;
	/** Slack ID of the user */
	slack_user_id?: string | null;
};

export type IncidentIOUserV3 = {
	/** Email address of the user. */
	email?: string | null;
	/** Unique identifier of the user */
	id?: string | null;
	/** Name of the user */
	name?: string | null;
	/** Slack ID of the user */
	slack_user_id?: string | null;
};

export type IncidentIOUserWithRolesV2 = {
	base_role?: IncidentIOAccessGroupV2 | null;
	/** The custom access groups the user is in */
	custom_roles?: Array<IncidentIOAccessGroupV2> | null;
	/** Email address of the user. */
	email?: string | null;
	/** Unique identifier of the user */
	id?: string | null;
	/** Whether the user is active. False if the user has been deactivated (e.g. offboarded) or is not yet active. */
	is_active?: boolean | null;
	/** Name of the user */
	name?: string | null;
	/** DEPRECATED: Role of the user as of March 9th 2023, this value is no longer updated. */
	role?: string | null;
	seats?: IncidentIOUserSeatsV2 | null;
	/** Slack ID of the user */
	slack_user_id?: string | null;
};

export type IncidentIOUsersListNotificationMethodsResultV2 = {
	notification_methods?: Array<IncidentIOOnCallNotificationMethodPublicV2> | null;
};

export type IncidentIOUsersListNotificationRulesResultV2 = {
	notification_rules?: Array<IncidentIOOnCallNotificationRulePublicV2> | null;
};

export type IncidentIOUsersListResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultV2 | null;
	users?: Array<IncidentIOUserWithRolesV2> | null;
};

export type IncidentIOUsersShowPagingProviderResultV2 = {
	/** The user's effective escalation provider. */
	preferred_escalation_provider?: string | null;
};

export type IncidentIOUsersShowResultV2 = {
	user?: IncidentIOUserWithRolesV2 | null;
};

export type IncidentIOUtilitiesIPRangesResultV1 = {
	/** Every address our traffic to you may originate from */
	ip_ranges?: Array<IncidentIOIPRangeV1> | null;
};

export type IncidentIOUtilitiesIdentityResultV1 = {
	identity?: IncidentIOIdentityV1 | null;
};

export type IncidentIOWebhookDeliveryRequestV2 = {
	/** The interpolated request body */
	body?: string | null;
	/** Whether the body was truncated, in which case it may not be valid JSON */
	body_truncated?: boolean | null;
	/** Headers sent with the request, including those added automatically. Values interpolated from a secret are replaced with [secret], and the signature header is always redacted */
	headers?: { [key: string]: string } | null;
};

export type IncidentIOWebhookDeliveryResponseV2 = {
	/** The response body returned by the endpoint */
	body?: string | null;
	/** Whether the body was truncated, in which case it may not be valid JSON */
	body_truncated?: boolean | null;
	/** Headers returned by the endpoint, excluding any whose name resembles a credential */
	headers?: { [key: string]: string } | null;
};

export type IncidentIOWebhookDeliverySlimV2 = {
	/** Time taken by the request, in milliseconds */
	duration_ms?: number | null;
	/** The interpolated URL the request was sent to. Redirects are followed, so this is the URL requested rather than the URL that ultimately served it */
	endpoint?: string | null;
	/** HTTP method used for the request */
	method?: string | null;
	/** The result of the delivery attempt. Only success and non_2xx have a response */
	outcome?: string | null;
	/** HTTP status code returned by the endpoint. Absent when no response was received */
	status_code?: number | null;
};

export type IncidentIOWebhookDeliveryV2 = {
	/** Time taken by the request, in milliseconds */
	duration_ms?: number | null;
	/** The interpolated URL the request was sent to. Redirects are followed, so this is the URL requested rather than the URL that ultimately served it */
	endpoint?: string | null;
	/** HTTP method used for the request */
	method?: string | null;
	/** The result of the delivery attempt. Only success and non_2xx have a response */
	outcome?: string | null;
	request?: IncidentIOWebhookDeliveryRequestV2 | null;
	response?: IncidentIOWebhookDeliveryResponseV2 | null;
	/** HTTP status code returned by the endpoint. Absent when no response was received */
	status_code?: number | null;
};

export type IncidentIOWeekdayIntervalConfigV3 = {
	/** The unique identifier for this set of working intervals */
	id?: string | null;
	/** A human readable label for this set of working intervals */
	name?: string | null;
	/** How to interpret all the intervals */
	timezone?: string | null;
	weekday_intervals?: Array<IncidentIOWeekdayIntervalV3> | null;
};

export type IncidentIOWeekdayIntervalV3 = {
	/** End time of the interval, in 24hr format */
	end_time?: string | null;
	/** Start time of the interval, in 24hr format */
	start_time?: string | null;
	/** Weekdays for use within an escalation path */
	weekday?: string | null;
};

export type IncidentIOWorkflowActorV2 = {
	/** Unique identifier for the workflow */
	id?: string | null;
	/** Name provided by the user when creating the workflow */
	name?: string | null;
};

export type IncidentIOWorkflowDelayV2 = {
	/** If this workflow is delayed, whether the conditions should be rechecked between trigger firing and execution */
	conditions_apply_over_delay?: boolean | null;
	/** Delay in seconds between trigger firing and running the workflow */
	for_seconds?: number | null;
};

export type IncidentIOWorkflowFormFieldV2 = {
	/** Whether this field holds a list of values rather than a single value */
	array?: boolean | null;
	/** Optional help text shown beneath the field */
	description?: string | null;
	/** Stable identifier for this form field, preserved across versions */
	id?: string | null;
	/** The key used to reference this field in the workflow scope */
	key?: string | null;
	/** Whether this field must be filled in when running the workflow */
	required?: boolean | null;
	/** Human readable title shown in the form */
	title?: string | null;
	/** The engine resource type of this field */
	type?: string | null;
};

export type IncidentIOWorkflowRunSlimV2 = {
	/** If the run was cancelled, this is when */
	cancelled_at?: string | null;
	/** When the resource was created */
	created_at?: string | null;
	/** When the run was enqueued for execution */
	enqueued_at?: string | null;
	/** Error produced by the workflow, if it failed */
	error?: string | null;
	/** Unique identifier for the workflow run */
	id?: string | null;
	/** If this run was against a specific incident, this is the ID of that incident */
	incident_id?: string | null;
	/** If this run was against a specific incident, this is the reference of that incident */
	incident_reference?: string | null;
	/** Status of each step as it is worked */
	progress?: Array<IncidentIOStepProgressSlimV2> | null;
	/** When the run was scheduled for */
	scheduled_at?: string | null;
	/** When the resource was last updated */
	updated_at?: string | null;
	/** Unique identifier for the underlying workflow */
	workflow_id?: string | null;
	/** Name of the underlying workflow */
	workflow_name?: string | null;
	/** Unique identifier of the workflow version */
	workflow_version_id?: string | null;
	/** Monotonically incrementing version number for the version that ran */
	workflow_version_number?: number | null;
};

export type IncidentIOWorkflowRunV2 = {
	/** If the run was cancelled, this is when */
	cancelled_at?: string | null;
	/** When the resource was created */
	created_at?: string | null;
	/** When the run was enqueued for execution */
	enqueued_at?: string | null;
	/** Error produced by the workflow, if it failed */
	error?: string | null;
	/** Unique identifier for the workflow run */
	id?: string | null;
	/** If this run was against a specific incident, this is the ID of that incident */
	incident_id?: string | null;
	/** If this run was against a specific incident, this is the reference of that incident */
	incident_reference?: string | null;
	/** Status of each step as it is worked */
	progress?: Array<IncidentIOStepProgressV2> | null;
	/** When the run was scheduled for */
	scheduled_at?: string | null;
	/** When the resource was last updated */
	updated_at?: string | null;
	/** Unique identifier for the underlying workflow */
	workflow_id?: string | null;
	/** Name of the underlying workflow */
	workflow_name?: string | null;
	/** Unique identifier of the workflow version */
	workflow_version_id?: string | null;
	/** Monotonically incrementing version number for the version that ran */
	workflow_version_number?: number | null;
};

export type IncidentIOWorkflowRunsListResultV2 = {
	pagination_meta?: IncidentIOPaginationMetaResultWithTotalV2 | null;
	workflow_runs?: Array<IncidentIOWorkflowRunSlimV2> | null;
};

export type IncidentIOWorkflowRunsShowResultV2 = {
	workflow_run?: IncidentIOWorkflowRunV2 | null;
};

export type IncidentIOWorkflowSlimV2 = {
	/** Whether the workflow is configured to run immediately or ask for confirmation in the incident channel */
	auto_run_mode?: string | null;
	/** Conditions that apply to the workflow trigger */
	condition_groups?: Array<IncidentIOConditionGroupV2> | null;
	/** Whether to continue executing the workflow if a step fails */
	continue_on_step_error?: boolean | null;
	delay?: IncidentIOWorkflowDelayV2 | null;
	/** Expressions that make variables available in the scope */
	expressions?: Array<IncidentIOExpressionV2> | null;
	/** Folder to display the workflow in */
	folder?: string | null;
	/** Unique identifier for the workflow */
	id?: string | null;
	/** Whether to include private escalations */
	include_private_escalations?: boolean | null;
	/** DEPRECATED: use `private_incident_scope` instead. `true` when the workflow runs on private incidents (a `private_incident_scope` of `all` or `owning_teams`), `false` when the scope is `none`. */
	include_private_incidents?: boolean | null;
	/** Name provided by the user when creating the workflow */
	name?: string | null;
	/** This workflow will run 'once for' a list of references */
	once_for?: Array<IncidentIOEngineReferenceV2> | null;
	/** IDs of the teams that own this workflow */
	owning_team_ids?: Array<string> | null;
	/** Which private incidents this workflow acts on: every private incident (all), those an owning team can see (owning_teams), or none */
	private_incident_scope?: string | null;
	/** The time from which this workflow will run on incidents */
	runs_from?: string | null;
	/** Which incident modes should this workflow run on? By default, workflows only run on standard incidents, but can also be configured to run on test and retrospective incidents. */
	runs_on_incident_modes?: Array<string> | null;
	/** Which incidents should the workflow be applied to? */
	runs_on_incidents?: string | null;
	/** The shortform used to trigger this workflow (only applicable for manual triggers) */
	shortform?: string | null;
	/** What state this workflow is in */
	state?: string | null;
	/** Steps that are executed as part of the workflow */
	steps?: Array<IncidentIOStepConfigSlimV2> | null;
	trigger?: IncidentIOTriggerSlimV2 | null;
	/** Revision of the workflow, uniquely identifying it's version */
	version?: number | null;
};

export type IncidentIOWorkflowV2 = {
	/** Whether the workflow is configured to run immediately or ask for confirmation in the incident channel */
	auto_run_mode?: string | null;
	/** Conditions that apply to the workflow trigger */
	condition_groups?: Array<IncidentIOConditionGroupV2> | null;
	/** Whether to continue executing the workflow if a step fails */
	continue_on_step_error?: boolean | null;
	delay?: IncidentIOWorkflowDelayV2 | null;
	/** Expressions that make variables available in the scope */
	expressions?: Array<IncidentIOExpressionV2> | null;
	/** Folder to display the workflow in */
	folder?: string | null;
	/** User-configured form fields available in the workflow scope. Allowed on manually-triggered workflows, and on workflows with an `auto_run_mode` of `confirm_before_running`. */
	form_fields?: Array<IncidentIOWorkflowFormFieldV2> | null;
	/** Unique identifier for the workflow */
	id?: string | null;
	/** Whether to include private escalations */
	include_private_escalations?: boolean | null;
	/** DEPRECATED: use `private_incident_scope` instead. `true` when the workflow runs on private incidents (a `private_incident_scope` of `all` or `owning_teams`), `false` when the scope is `none`. */
	include_private_incidents?: boolean | null;
	/** Name provided by the user when creating the workflow */
	name?: string | null;
	/** This workflow will run 'once for' a list of references */
	once_for?: Array<IncidentIOEngineReferenceV2> | null;
	/** IDs of the teams that own this workflow */
	owning_team_ids?: Array<string> | null;
	/** Which private incidents this workflow acts on: every private incident (all), those an owning team can see (owning_teams), or none */
	private_incident_scope?: string | null;
	/** The time from which this workflow will run on incidents */
	runs_from?: string | null;
	/** Which incident modes should this workflow run on? By default, workflows only run on standard incidents, but can also be configured to run on test and retrospective incidents. */
	runs_on_incident_modes?: Array<string> | null;
	/** Which incidents should the workflow be applied to? */
	runs_on_incidents?: string | null;
	/** The shortform used to trigger this workflow (only applicable for manual triggers) */
	shortform?: string | null;
	/** What state this workflow is in */
	state?: string | null;
	/** Steps that are executed as part of the workflow */
	steps?: Array<IncidentIOStepConfigV2> | null;
	trigger?: IncidentIOTriggerSlimV2 | null;
	/** Revision of the workflow, uniquely identifying it's version */
	version?: number | null;
};

export type IncidentIOWorkflowsCreateWorkflowResultV2 = {
	management_meta?: IncidentIOManagementMetaV2 | null;
	workflow?: IncidentIOWorkflowV2 | null;
};

export type IncidentIOWorkflowsListWorkflowsResultV2 = {
	workflows?: Array<IncidentIOWorkflowSlimV2> | null;
};

export type IncidentIOWorkflowsShowWorkflowResultV2 = {
	management_meta?: IncidentIOManagementMetaV2 | null;
	workflow?: IncidentIOWorkflowV2 | null;
};

export type IncidentIOWorkflowsUpdateWorkflowResultV2 = {
	management_meta?: IncidentIOManagementMetaV2 | null;
	workflow?: IncidentIOWorkflowV2 | null;
};

export type IncidentIOWorkloadMetadataV2 = {
	/** The time the workload figures are calculated up to. Workload is complete up to this time. Null if we have not calculated any workload for this incident yet. */
	data_synced_at?: string | null;
};

export type IncidentIOWorkloadMinutesV2 = {
	/** Total minutes the user spent on the incident */
	minutes_spent_on_incident?: number | null;
	/** Minutes spent during the user's late hours */
	minutes_spent_on_incident_in_late_hours?: number | null;
	/** Minutes spent during the user's sleeping hours */
	minutes_spent_on_incident_in_sleeping_hours?: number | null;
	/** Minutes spent during the user's working hours */
	minutes_spent_on_incident_in_working_hours?: number | null;
};

export type IncidentIOOperationInputs = {
	'actions.create': {
		/** ID of the user this action is assigned to */
		assignee_id?: string;
		/** Description of the action. Supports Markdown. */
		description: string;
		/** Unique identifier of the incident the action belongs to */
		incident_id: string;
	};
	'actions.delete': {
		/** Unique identifier for the action */
		id: string;
	};
	'actions.get': {
		/** Unique identifier for the action */
		id: string;
	};
	'actions.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** An action's ID. This endpoint will return a list of actions after this ID in relation to the API response order. */
		after?: string;
		/** Find actions related to this incident */
		incident_id?: string;
		/** Filter to actions from incidents of the given mode. If not set, only actions from `standard` and `retrospective` incidents are returned */
		incident_mode?:
			| 'standard'
			| 'retrospective'
			| 'test'
			| 'tutorial'
			| 'stream';
		/** Filter on action created at timestamp. Accepted operators are 'gte', 'lte' and 'date_range'. */
		created_at?: { [key: string]: Array<string> };
		/** Filter on action updated at timestamp. Accepted operators are 'gte', 'lte' and 'date_range'. */
		updated_at?: { [key: string]: Array<string> };
	};
	'actions.replace': {
		/** Unique identifier for the action */
		id: string;
		/** ID of the user this action is assigned to. Set to null to unassign. */
		assignee_id?: string | null;
		/** Description of the action. Supports Markdown. */
		description: string;
		/** Status of the action. Setting this to `deleted` is not allowed; use the delete endpoint instead. */
		status: 'outstanding' | 'completed' | 'deleted' | 'not_doing';
	};
	'alertAttachments.create': {
		/** ID of the alert group to attach to. Provide exactly one of alert_id or alert_group_id. */
		alert_group_id?: string;
		/** ID of the alert to attach to. Provide exactly one of alert_id or alert_group_id. */
		alert_id?: string;
		/** Title for a link. Tickets and pull requests use their own title, so we ignore this for them. */
		title?: string;
		/** The URL to attach */
		url: string;
	};
	'alertAttachments.delete': {
		/** ID of the alert attachment */
		id: string;
	};
	'alertAttachments.list': {
		/** ID of the alert to list attachments for. Provide exactly one of alert_id or alert_group_id. */
		alert_id?: string;
		/** ID of the alert group to list attachments for. Provide exactly one of alert_id or alert_group_id. */
		alert_group_id?: string;
		/** Integer number of records to return */
		page_size?: number;
		/** An alert attachment's ID. This endpoint will return the attachments after this one in the response order. */
		after?: string;
	};
	'alertAttributes.create': {
		/** Whether this attribute is an array */
		array: boolean;
		/** The emoji to display alongside this attribute in chat messages, stored without colons */
		emoji?: string;
		/** Unique name of this attribute */
		name: string;
		/** Whether this attribute is required. If this field is not set, the existing setting will be preserved. */
		required?: boolean;
		/** Engine resource name for this attribute */
		type: string;
	};
	'alertAttributes.delete': {
		/** The ID of this attribute */
		id: string;
	};
	'alertAttributes.get': {
		/** The ID of this attribute */
		id: string;
	};
	'alertAttributes.list': Record<string, never>;
	'alertAttributes.replace': {
		/** The ID of this attribute */
		id: string;
		/** Whether this attribute is an array */
		array: boolean;
		/** The emoji to display alongside this attribute in chat messages, stored without colons */
		emoji?: string;
		/** Unique name of this attribute */
		name: string;
		/** Whether this attribute is required. If this field is not set, the existing setting will be preserved. */
		required?: boolean;
		/** Engine resource name for this attribute */
		type: string;
	};
	'alertEvents.http.create': {
		/** Token used to authenticate the request, generated when configuring the alert source. Will be consumed via a URL query string parameter */
		token?: string;
		/** Which alert source config produced this alert */
		alert_source_config_id: string;
		/** Query parameters */
		query?: Record<string, IncidentIOJsonValue>;
		/** A deduplication key which uniquely references this alert from your alert source. For newly created HTTP sources, this field is required. If you send an event with the same deduplication_key multiple times, only one alert will be created in incident.io for this alert source config. You can filter… */
		deduplication_key?: string;
		/** Description that optionally adds more detail to title. Supports markdown. */
		description?: string;
		/** Any additional metadata that you've configured your alert source to parse */
		metadata?: Record<string, IncidentIOJsonValue>;
		/** If applicable, a link to the alert in the upstream system */
		source_url?: string;
		/** Current status of this alert */
		status: 'firing' | 'resolved';
		/** The title of the alert, parsed from the alert payload according to the alert source configuration */
		title: string;
	};
	'alertGroupingPreferences.create': {
		/** Grouping branches in order. Alert rules group an alert by the first branch whose conditions hold, else by the default. Alert routes only use the default. Omit it on an update to keep the current branches and expressions. Only organisations that use alert rules can add or change branches. */
		branches?: Array<IncidentIOAlertGroupingConditionalBranchV3Input>;
		default: IncidentIOAlertGroupingDefaultBranchV3Input;
		/** Expressions the branches' conditions test or compare against, as expressions["reference"]. Omit it on an update to keep the current expressions, which are also kept when branches are omitted. */
		expressions?: Array<IncidentIOExpressionPayloadV3Input>;
		/** Which preference this is. A team's preference groups the alerts of its team. The organisation's default groups alerts that no team's preference groups, and is used only by alert rules. */
		kind: 'default' | 'team';
		/** The catalog entry ID of the team. Set it for a team's preference only. */
		team_id?: string;
	};
	'alertGroupingPreferences.delete': {
		/** Unique identifier of the preference */
		id: string;
	};
	'alertGroupingPreferences.get': {
		/** Unique identifier of the preference */
		id: string;
	};
	'alertGroupingPreferences.list': {
		/** Number of preferences to return per page */
		page_size?: number;
		/** The ID of the last preference on the previous page */
		after?: string;
		/** Return only preferences of this kind */
		kind?: 'default' | 'team';
		/** Return only this team's preference */
		team_id?: string;
	};
	'alertGroupingPreferences.replace': {
		/** Unique identifier of the preference */
		id: string;
		/** Grouping branches in order. Alert rules group an alert by the first branch whose conditions hold, else by the default. Alert routes only use the default. Omit it on an update to keep the current branches and expressions. Only organisations that use alert rules can add or change branches. */
		branches?: Array<IncidentIOAlertGroupingConditionalBranchV3Input>;
		default: IncidentIOAlertGroupingDefaultBranchV3Input;
		/** Expressions the branches' conditions test or compare against, as expressions["reference"]. Omit it on an update to keep the current expressions, which are also kept when branches are omitted. */
		expressions?: Array<IncidentIOExpressionPayloadV3Input>;
		/** The version this update writes. When set, it must be one more than the preference's current version, so two editors can't overwrite each other. When omitted, the update applies to the current version. */
		version?: number;
	};
	'alertNotes.create': {
		/** ID of the alert group to add the note to. Provide exactly one of alert_id or alert_group_id. */
		alert_group_id?: string;
		/** ID of the alert to add the note to. Provide exactly one of alert_id or alert_group_id. */
		alert_id?: string;
		/** Markdown body of the note */
		content: string;
	};
	'alertNotes.delete': {
		/** Unique identifier for the alert note */
		id: string;
	};
	'alertNotes.get': {
		/** Unique identifier for the alert note */
		id: string;
	};
	'alertNotes.list': {
		/** ID of the alert to list notes for. Provide exactly one of alert_id or alert_group_id. */
		alert_id?: string;
		/** ID of the alert group to list notes for. Provide exactly one of alert_id or alert_group_id. */
		alert_group_id?: string;
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
	};
	'alertNotes.replace': {
		/** ID of the alert note */
		id: string;
		/** Markdown body of the note */
		content: string;
	};
	'alertRoutes.create': {
		/** Which alert sources this route matches */
		alert_sources: Array<IncidentIOAlertRouteAlertSourcePayloadV3Input>;
		/** Filter: the condition groups that must be true for this route to fire */
		condition_groups: Array<IncidentIOConditionGroupPayloadV3Input>;
		/** Whether this alert route is enabled */
		enabled: boolean;
		escalation_config: IncidentIOAlertRouteEscalationConfigPayloadV3Input;
		/** The expressions used by bindings in this route */
		expressions: Array<IncidentIOExpressionPayloadV3Input>;
		grouping_config: IncidentIOAlertGroupingConfigV3Input;
		incident_config: IncidentIOAlertRouteIncidentConfigPayloadV3Input;
		/** Whether this alert route is private. Private alert routes only create private incidents from alerts. */
		is_private: boolean;
		message_config: IncidentIOAlertMessageConfigPayloadV3Input;
		/** The name of this alert route, for the user's reference */
		name: string;
		/** IDs of teams that own this alert route */
		owning_team_ids?: Array<string>;
	};
	'alertRoutes.delete': {
		/** Unique identifier of the alert route */
		id: string;
	};
	'alertRoutes.get': {
		/** Unique identifier of the alert route */
		id: string;
	};
	'alertRoutes.list': {
		/** Number of alert routes to return per page */
		page_size?: number;
		/** The ID of the last alert route on the previous page */
		after?: string;
	};
	'alertRoutes.replace': {
		/** Unique identifier of the alert route */
		id: string;
		/** Which alert sources this route matches */
		alert_sources: Array<IncidentIOAlertRouteAlertSourcePayloadV3Input>;
		/** Filter: the condition groups that must be true for this route to fire */
		condition_groups: Array<IncidentIOConditionGroupPayloadV3Input>;
		/** Whether this alert route is enabled */
		enabled: boolean;
		escalation_config: IncidentIOAlertRouteEscalationConfigPayloadV3Input;
		/** The expressions used by bindings in this route */
		expressions: Array<IncidentIOExpressionPayloadV3Input>;
		grouping_config: IncidentIOAlertGroupingConfigV3Input;
		incident_config: IncidentIOAlertRouteIncidentConfigPayloadV3Input;
		/** Whether this alert route is private. Private alert routes only create private incidents from alerts. */
		is_private: boolean;
		message_config: IncidentIOAlertMessageConfigPayloadV3Input;
		/** The name of this alert route, for the user's reference */
		name: string;
		/** IDs of teams that own this alert route */
		owning_team_ids?: Array<string>;
		/** The version this update will create. It must be one more than the route's latest version, otherwise the update is rejected - guarding against concurrent edits. */
		version: number;
	};
	'alertRules.create': {
		/** The blocks of rules, in order. Every block runs for an alert. */
		blocks: Array<IncidentIOAlertRuleBlockV3Input>;
		/** Expressions the blocks' conditions and actions reference. Omit it when the rules use none. */
		expressions?: Array<IncidentIOExpressionPayloadV3Input>;
		/** Which set to create. Required rules run for every alert. Team rules run for the alert's team. Default rules run when no team's rules ran. */
		kind: 'required' | 'team' | 'default';
		message_template?: IncidentIOEngineParamBindingPayloadV3Input;
		/** The catalog entry ID of the team. Set it for team rules only. */
		team_id?: string;
	};
	'alertRules.delete': {
		/** Unique identifier of the set of rules */
		id: string;
	};
	'alertRules.get': {
		/** Unique identifier of the set of rules */
		id: string;
	};
	'alertRules.list': {
		/** Number of sets to return per page */
		page_size?: number;
		/** The ID of the last set on the previous page */
		after?: string;
		/** Return only sets of this kind */
		kind?: 'required' | 'team' | 'default';
		/** Return only this team's rules */
		team_id?: string;
	};
	'alertRules.replace': {
		/** Unique identifier of the set of rules */
		id: string;
		/** The blocks of rules, in order. Every block runs for an alert. */
		blocks: Array<IncidentIOAlertRuleBlockV3Input>;
		/** Expressions the blocks' conditions and actions reference. Omit it when the rules use none. */
		expressions?: Array<IncidentIOExpressionPayloadV3Input>;
		message_template?: IncidentIOEngineParamBindingPayloadV3Input;
		/** The version this update writes. When set, it must be one more than the set's current version, so two editors can't overwrite each other. When omitted, the update applies to the current version. */
		version?: number;
	};
	'alertSources.actions.validate': {
		/** IDs of teams that own this alert source */
		owning_team_ids?: Array<string>;
		/** Type of alert source */
		source_type:
			| 'alertmanager'
			| 'app_optics'
			| 'azure_monitor'
			| 'azure_devops'
			| 'big_panda'
			| 'bugsnag'
			| 'checkly'
			| 'chronosphere'
			| 'cloudwatch'
			| 'cloudflare'
			| 'coralogix'
			| 'cronitor'
			| 'crowdstrike_falcon'
			| 'dash0'
			| 'datadog'
			| 'dynatrace'
			| 'elasticsearch'
			| 'email'
			| 'expel'
			| 'git_guardian'
			| 'github_issue'
			| 'google_cloud'
			| 'google_secops'
			| 'grafana'
			| 'heartbeat'
			| 'http'
			| 'http_custom'
			| 'honeycomb'
			| 'icinga2'
			| 'incoming_calls'
			| 'jira'
			| 'jsm'
			| 'logzio'
			| 'monte_carlo'
			| 'nagios'
			| 'new_relic'
			| 'opsgenie'
			| 'prtg'
			| 'pager_duty'
			| 'panther'
			| 'pingdom'
			| 'posthog'
			| 'runscope'
			| 'sns'
			| 'salesforce_case'
			| 'sentry'
			| 'sentry_metric'
			| 'service_now'
			| 'splunk'
			| 'status_cake'
			| 'status_page_views'
			| 'sumo_logic'
			| 'uptime'
			| 'upwind'
			| 'vercel'
			| 'wiz'
			| 'zendesk';
		template: IncidentIOAlertTemplatePayloadV2Input;
	};
	'alertSources.create': {
		alertmanager_options?: IncidentIOAlertSourceAlertmanagerOptionsV2Input;
		/** Whether alerts from this source keep counting down to auto-resolve while attached to an incident. Defaults to true. Has no effect without auto_resolve_timeout_minutes. */
		auto_resolve_incident_alerts?: boolean;
		/** When set, alerts from this source will automatically resolve after this many minutes. */
		auto_resolve_timeout_minutes?: number;
		azure_devops_options?: IncidentIOAlertSourceAzureDevopsOptionsV2Input;
		email_options?: IncidentIOAlertSourceEmailOptionsPayloadV2Input;
		/** Conditions an incoming event must match to be ingested from this source, evaluated against the event's payload and this source's expressions. When empty or omitted, everything is ingested; otherwise a firing event that doesn't match is dropped and never creates or updates an alert. Resolve… */
		filter_condition_groups?: Array<IncidentIOConditionGroupPayloadV2Input>;
		/** Fix the team every alert from this source is attributed to. While set, the team attribute is managed from this field: don't send its binding in the template. */
		fixed_team_id?: string;
		heartbeat_options?: IncidentIOAlertSourceHeartbeatOptionsPayloadV2Input;
		http_custom_options?: IncidentIOAlertSourceHTTPCustomOptionsV2Input;
		jira_options?: IncidentIOAlertSourceJiraOptionsV2Input;
		/** Unique name of the alert source */
		name: string;
		/** IDs of teams that own this alert source */
		owning_team_ids?: Array<string>;
		rate_limit_sharding?: IncidentIOAlertSourceRateLimitShardingV2Input;
		/** Type of alert source */
		source_type:
			| 'alertmanager'
			| 'app_optics'
			| 'azure_monitor'
			| 'azure_devops'
			| 'big_panda'
			| 'bugsnag'
			| 'checkly'
			| 'chronosphere'
			| 'cloudwatch'
			| 'cloudflare'
			| 'coralogix'
			| 'cronitor'
			| 'crowdstrike_falcon'
			| 'dash0'
			| 'datadog'
			| 'dynatrace'
			| 'elasticsearch'
			| 'email'
			| 'expel'
			| 'git_guardian'
			| 'github_issue'
			| 'google_cloud'
			| 'google_secops'
			| 'grafana'
			| 'heartbeat'
			| 'http'
			| 'http_custom'
			| 'honeycomb'
			| 'icinga2'
			| 'incoming_calls'
			| 'jira'
			| 'jsm'
			| 'logzio'
			| 'monte_carlo'
			| 'nagios'
			| 'new_relic'
			| 'opsgenie'
			| 'prtg'
			| 'pager_duty'
			| 'panther'
			| 'pingdom'
			| 'posthog'
			| 'runscope'
			| 'sns'
			| 'salesforce_case'
			| 'sentry'
			| 'sentry_metric'
			| 'service_now'
			| 'splunk'
			| 'status_cake'
			| 'status_page_views'
			| 'sumo_logic'
			| 'uptime'
			| 'upwind'
			| 'vercel'
			| 'wiz'
			| 'zendesk';
		template: IncidentIOAlertTemplatePayloadV2Input;
	};
	'alertSources.delete': {
		/** The ID of this alert source */
		id: string;
	};
	'alertSources.get': {
		/** The ID of this alert source */
		id: string;
	};
	'alertSources.list': Record<string, never>;
	'alertSources.replace': {
		/** The ID of this alert source */
		id: string;
		alertmanager_options?: IncidentIOAlertSourceAlertmanagerOptionsV2Input;
		/** Whether alerts from this source keep counting down to auto-resolve while attached to an incident. Defaults to true. Has no effect without auto_resolve_timeout_minutes. */
		auto_resolve_incident_alerts?: boolean;
		/** When set, alerts from this source will automatically resolve after this many minutes. */
		auto_resolve_timeout_minutes?: number;
		azure_devops_options?: IncidentIOAlertSourceAzureDevopsOptionsV2Input;
		/** For heartbeat sources, set to true to disable monitoring */
		disabled?: boolean;
		email_options?: IncidentIOAlertSourceEmailOptionsPayloadV2Input;
		/** Conditions an incoming event must match to be ingested from this source, evaluated against the event's payload and this source's expressions. When empty, everything is ingested; otherwise a firing event that doesn't match is dropped and never creates or updates an alert. Resolve events are never… */
		filter_condition_groups?: Array<IncidentIOConditionGroupPayloadV2Input>;
		/** Fix the team every alert from this source is attributed to. While set, the team attribute is managed from this field: a team binding sent in the template is ignored. Omit to leave unchanged; set to an empty string to clear it, making the team attribute editable again. */
		fixed_team_id?: string;
		heartbeat_options?: IncidentIOAlertSourceHeartbeatOptionsPayloadV2Input;
		http_custom_options?: IncidentIOAlertSourceHTTPCustomOptionsV2Input;
		jira_options?: IncidentIOAlertSourceJiraOptionsV2Input;
		/** Unique name of the alert source */
		name: string;
		/** IDs of teams that own this alert source */
		owning_team_ids?: Array<string>;
		rate_limit_sharding?: IncidentIOAlertSourceRateLimitShardingV2Input;
		template: IncidentIOAlertTemplatePayloadV2Input;
	};
	'alertTags.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A tag's ID. This endpoint will return a list of tags after this ID in relation to the API response order. */
		after?: string;
		/** Filter to tags whose name contains this value (case-insensitive) */
		search?: string;
	};
	'alerts.actionsAddTags.create': {
		/** Unique identifier for the alert */
		id: string;
		/** Tag names to add to this alert */
		tags: Array<string>;
	};
	'alerts.actionsRemoveTags.create': {
		/** Unique identifier for the alert */
		id: string;
		/** Tag names to remove from this alert */
		tags: Array<string>;
	};
	'alerts.actionsResolve.create': {
		/** Unique identifier for the alert */
		id: string;
	};
	'alerts.actionsSetTags.create': {
		/** Unique identifier for the alert */
		id: string;
		/** The complete set of tag names for this alert */
		tags: Array<string>;
	};
	'alerts.get': {
		/** Unique identifier for the alert */
		id: string;
	};
	'alerts.list': {
		/** Number of alerts to return per page */
		page_size: number;
		/** If provided, pass this as the 'after' param to load the next page */
		after?: string;
		/** Filter on alert deduplication key. The accepted operator is 'is'. */
		deduplication_key?: { [key: string]: Array<string> };
		/** Filter on alert status. The accepted operators are 'one_of', or 'not_in'. */
		status?: { [key: string]: Array<string> };
		/** Filter on alert source by ID. The accepted operators are 'one_of', or 'not_in'. */
		alert_source?: { [key: string]: Array<string> };
		/** Filter on alert group ID. Returns alerts that belong to any of the specified groups. The accepted operator is 'one_of'. */
		alert_group_id?: { [key: string]: Array<string> };
		/** Filter on alert created at timestamp. Accepted operators are 'gte', 'lte' and 'date_range'. */
		created_at?: { [key: string]: Array<string> };
		/** Filter on alert updated at timestamp. Accepted operators are 'gte', 'lte' and 'date_range'. */
		updated_at?: { [key: string]: Array<string> };
		/** Filter on an alerts attributes. Alert attribute ID should be sent, followed by the operator and values. Accepted operator will depend on the attribute type. */
		attributes?: { [key: string]: { [key: string]: Array<string> } };
		/** Filter on whether an alert has notes. The accepted operator is 'is'. */
		has_notes?: { [key: string]: Array<string> };
		/** Filter on the tags applied to an alert, by tag name. The accepted operators are 'one_of', 'all_of' and 'not_in'. */
		tags?: { [key: string]: Array<string> };
		/** Filter on whether to include maintenance window alerts. The accepted operator is 'is'. */
		include_maintenance_window?: { [key: string]: Array<string> };
	};
	'announcementRules.create': {
		/** Incidents are announced when they match any of these condition groups */
		condition_groups: Array<IncidentIOConditionGroupPayloadV2Input>;
		/** Whether to remove announcement posts when the incident no longer matches this rule's conditions. Defaults to leaving them in place. */
		conditions_no_longer_apply_behaviour?: 'leave_in_place' | 'remove';
		/** Microsoft Teams channels to post announcements into, as team_id/channel_id. Required when the organisation uses Microsoft Teams. */
		microsoft_teams_channel_ids?: Array<string>;
		/** Which incidents are announced: live incidents only, or triage incidents too */
		mode:
			| 'live_and_closed'
			| 'include_triage'
			| 'include_triage_and_merged'
			| 'include_declined_and_merged'
			| 'include_all';
		/** Human readable name for the rule */
		name: string;
		/** IDs of the teams that own this rule */
		owning_team_ids?: Array<string>;
		/** Which private incidents this rule announces: every private incident (all), those an owning team can see (owning_teams), or none. Defaults to none on create, and is left unchanged on update when omitted. */
		private_incident_scope?: 'all' | 'owning_teams' | 'none';
		/** IDs of the Slack channels to post announcements into. Required when the organisation uses Slack. */
		slack_channel_ids?: Array<string>;
		/** ID of the announcement template used to render this rule's posts. Defaults to the organisation's default template when omitted. */
		template_id?: string;
		/** Where incident updates are shared once the incident is announced */
		update_sharing_mode: 'none' | 'thread' | 'thread_and_channel';
	};
	'announcementRules.delete': {
		/** Unique identifier for this announcement rule */
		id: string;
	};
	'announcementRules.get': {
		/** Unique identifier for this announcement rule */
		id: string;
	};
	'announcementRules.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** An announcement rule's ID. */
		after?: string;
	};
	'announcementRules.replace': {
		/** Unique identifier for this announcement rule */
		id: string;
		/** Incidents are announced when they match any of these condition groups */
		condition_groups: Array<IncidentIOConditionGroupPayloadV2Input>;
		/** Whether to remove announcement posts when the incident no longer matches this rule's conditions. Defaults to leaving them in place. */
		conditions_no_longer_apply_behaviour?: 'leave_in_place' | 'remove';
		/** Microsoft Teams channels to post announcements into, as team_id/channel_id. Required when the organisation uses Microsoft Teams. */
		microsoft_teams_channel_ids?: Array<string>;
		/** Which incidents are announced: live incidents only, or triage incidents too */
		mode:
			| 'live_and_closed'
			| 'include_triage'
			| 'include_triage_and_merged'
			| 'include_declined_and_merged'
			| 'include_all';
		/** Human readable name for the rule */
		name: string;
		/** IDs of the teams that own this rule. The existing owning teams are kept when omitted. */
		owning_team_ids?: Array<string>;
		/** Which private incidents this rule announces: every private incident (all), those an owning team can see (owning_teams), or none. Defaults to none on create, and is left unchanged on update when omitted. */
		private_incident_scope?: 'all' | 'owning_teams' | 'none';
		/** IDs of the Slack channels to post announcements into. Required when the organisation uses Slack. */
		slack_channel_ids?: Array<string>;
		/** ID of the announcement template used to render this rule's posts. The existing template is kept when omitted. */
		template_id?: string;
		/** Where incident updates are shared once the incident is announced */
		update_sharing_mode: 'none' | 'thread' | 'thread_and_channel';
	};
	'announcementTemplates.create': {
		/** Actions shown on the announcement post */
		actions?: Array<IncidentIOAnnouncementTemplateActionPayloadV2Input>;
		/** Fields shown on the announcement post */
		fields?: Array<IncidentIOAnnouncementTemplateFieldPayloadV2Input>;
		/** Name of this announcement template, unique within the organisation */
		name: string;
		/** IDs of the teams that own this template */
		owning_team_ids?: Array<string>;
	};
	'announcementTemplates.delete': {
		/** Unique identifier for this announcement template */
		id: string;
	};
	'announcementTemplates.get': {
		/** Unique identifier for this announcement template */
		id: string;
	};
	'announcementTemplates.list': Record<string, never>;
	'announcementTemplates.replace': {
		/** Unique identifier for this announcement template */
		id: string;
		/** Actions shown on the announcement post. Send an empty array to remove them all. */
		actions: Array<IncidentIOAnnouncementTemplateActionPayloadV2Input>;
		/** Fields shown on the announcement post. Send an empty array to remove them all. */
		fields: Array<IncidentIOAnnouncementTemplateFieldPayloadV2Input>;
		/** Name of this announcement template, unique within the organisation */
		name: string;
		/** IDs of the teams that own this template. The existing owning teams are kept when omitted. */
		owning_team_ids?: Array<string>;
	};
	'apiKeys.actions.rotate': {
		/** Unique identifier of the API key to rotate */
		id: string;
		/** A new expiry for the API key. Leave it blank to keep its current expiry. It must be in the future and within your organization's maximum lifetime for API keys. */
		expires_at?: string;
		/** How many minutes to keep the old access token alive. */
		grace_period_minutes: number;
	};
	'apiKeys.create': {
		/** Freeform notes about the API key */
		comments?: string;
		/** When the API key stops working. Leave it out for a key that never expires. It must be in the future and within your organization's maximum lifetime for API keys. */
		expires_at?: string;
		/** Human-readable name for the new API key */
		name: string;
		/** Account-level roles to assign to the API key. These roles apply across the entire account, not scoped to specific teams. Pass an empty array if no account-level roles are needed. */
		role_names: Array<
			| 'viewer'
			| 'incident_creator'
			| 'incident_editor'
			| 'manage_settings'
			| 'glossary_entries_manage'
			| 'global_access'
			| 'catalog_viewer'
			| 'catalog_editor'
			| 'incident_memberships_editor'
			| 'schedules_editor'
			| 'schedules_reader'
			| 'schedule_overrides_editor'
			| 'workflows_editor'
			| 'workflows_viewer'
			| 'private_workflows_editor'
			| 'private_escalation_workflows_editor'
			| 'on_call_editor'
			| 'on_call_viewer'
			| 'escalation_creator'
			| 'post_incident_flow_opt_out'
			| 'security_settings_editor'
			| 'investigation_download'
			| 'team_memberships_manage'
			| 'status_page_publisher'
			| 'status_page_viewer'
			| 'postmortems_manage'
			| 'api_keys_manage'
			| 'notification_methods_manage'
			| 'notification_methods_unredacted_viewer'
			| 'incident_workload_viewer'
			| 'incident_workload_private_viewer'
			| 'act_on_behalf_of_users'
			| 'secrets_manage'
			| 'secrets_use'
			| 'call_transcripts_viewer'
			| 'heartbeats_ping'
			| 'telemetry_query_restricted'
			| 'telemetry_data_source_update'
			| 'policies_viewer'
			| 'policy_findings_manage'
			| 'private_policies_editor'
			| 'pay_reports_viewer'
			| 'pay_reports_editor'
			| 'pay_configs_viewer'
			| 'pay_configs_editor'
			| 'investigations_editor'
			| 'telemetry_viewer'
			| 'documents_viewer'
			| 'user_sessions_revoke'
			| 'users_viewer'
			| 'access_control_manage'
			| 'audit_logs_viewer'
		>;
		/** IDs of teams to scope the `team_role_names` to. If provided, `team_role_names` must also be a non-empty array, and vice versa. Pass an empty array if the key should not be scoped to any teams. */
		team_ids: Array<string>;
		/** Roles to grant for the teams specified in `team_ids`. If provided, `team_ids` must also be a non-empty array, and vice versa. Pass an empty array if no team-level roles are needed. */
		team_role_names: Array<
			| 'catalog_editor'
			| 'schedules_editor'
			| 'schedules_reader'
			| 'schedule_overrides_editor'
			| 'on_call_editor'
			| 'escalation_creator'
			| 'api_keys_manage'
			| 'workflows_editor'
			| 'private_workflows_editor'
			| 'secrets_manage'
			| 'secrets_use'
			| 'heartbeats_ping'
			| 'telemetry_query_restricted'
			| 'telemetry_data_source_update'
		>;
	};
	'apiKeys.delete': {
		/** Unique identifier of the API key to delete */
		id: string;
	};
	'apiKeys.get': {
		/** Unique identifier of the API key to retrieve */
		id: string;
	};
	'apiKeys.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
	};
	'apiKeys.replace': {
		/** Unique identifier of the API key to update */
		id: string;
		/** Freeform notes about the API key */
		comments?: string;
		/** Human-readable name for the API key */
		name: string;
		/** Account-level roles for the API key. These roles apply across the entire account, not scoped to specific teams. Pass an empty array if no account-level roles are needed. */
		role_names: Array<
			| 'viewer'
			| 'incident_creator'
			| 'incident_editor'
			| 'manage_settings'
			| 'glossary_entries_manage'
			| 'global_access'
			| 'catalog_viewer'
			| 'catalog_editor'
			| 'incident_memberships_editor'
			| 'schedules_editor'
			| 'schedules_reader'
			| 'schedule_overrides_editor'
			| 'workflows_editor'
			| 'workflows_viewer'
			| 'private_workflows_editor'
			| 'private_escalation_workflows_editor'
			| 'on_call_editor'
			| 'on_call_viewer'
			| 'escalation_creator'
			| 'post_incident_flow_opt_out'
			| 'security_settings_editor'
			| 'investigation_download'
			| 'team_memberships_manage'
			| 'status_page_publisher'
			| 'status_page_viewer'
			| 'postmortems_manage'
			| 'api_keys_manage'
			| 'notification_methods_manage'
			| 'notification_methods_unredacted_viewer'
			| 'incident_workload_viewer'
			| 'incident_workload_private_viewer'
			| 'act_on_behalf_of_users'
			| 'secrets_manage'
			| 'secrets_use'
			| 'call_transcripts_viewer'
			| 'heartbeats_ping'
			| 'telemetry_query_restricted'
			| 'telemetry_data_source_update'
			| 'policies_viewer'
			| 'policy_findings_manage'
			| 'private_policies_editor'
			| 'pay_reports_viewer'
			| 'pay_reports_editor'
			| 'pay_configs_viewer'
			| 'pay_configs_editor'
			| 'investigations_editor'
			| 'telemetry_viewer'
			| 'documents_viewer'
			| 'user_sessions_revoke'
			| 'users_viewer'
			| 'access_control_manage'
			| 'audit_logs_viewer'
		>;
		/** IDs of teams to scope the `team_role_names` to. If provided, `team_role_names` must also be a non-empty array, and vice versa. Pass an empty array if the key should not be scoped to any teams. */
		team_ids: Array<string>;
		/** Roles to grant for the teams specified in `team_ids`. If provided, `team_ids` must also be a non-empty array, and vice versa. Pass an empty array if no team-level roles are needed. */
		team_role_names: Array<
			| 'catalog_editor'
			| 'schedules_editor'
			| 'schedules_reader'
			| 'schedule_overrides_editor'
			| 'on_call_editor'
			| 'escalation_creator'
			| 'api_keys_manage'
			| 'workflows_editor'
			| 'private_workflows_editor'
			| 'secrets_manage'
			| 'secrets_use'
			| 'heartbeats_ping'
			| 'telemetry_query_restricted'
			| 'telemetry_data_source_update'
		>;
	};
	'apiReference.get': Record<string, never>;
	'auth.getIdentity': Record<string, never>;
	'callRoutes.allowedCallers.create': {
		/** The call route to allow this number to call */
		call_route_id: string;
		/** Label for whose number this is */
		name?: string;
		/** The number to allow, in international format */
		phone_number: string;
	};
	'callRoutes.allowedCallers.delete': {
		/** The call route's ID */
		call_route_id: string;
		/** The allowed caller's ID */
		id: string;
	};
	'callRoutes.allowedCallers.get': {
		/** The call route's ID */
		call_route_id: string;
		/** The allowed caller's ID */
		id: string;
	};
	'callRoutes.allowedCallers.list': {
		/** The call route's ID */
		call_route_id: string;
	};
	'callRoutes.allowedCallers.replace': {
		/** The call route's ID */
		call_route_id: string;
		/** The allowed caller's ID */
		id: string;
		/** Label for whose number this is */
		name?: string;
		/** The number to allow, in international format */
		phone_number: string;
	};
	'callRoutes.get': {
		/** The call route's ID */
		id: string;
	};
	'callRoutes.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A call route's ID. This endpoint will return a list of call routes after this ID in relation to the API response order. */
		after?: string;
	};
	'callRoutes.options.create': {
		/** The call route to add this option to */
		call_route_id: string;
		/** The keypad digit a caller presses to choose this option */
		digit: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
		/** Who to page when a caller chooses this option */
		path: Array<IncidentIOCallRoutePathNodePayloadV3Input>;
		/** What we read out to offer this option, via text-to-speech in the route's language, exactly as written */
		prompt: string;
	};
	'callRoutes.options.delete': {
		/** The call route's ID */
		call_route_id: string;
		/** The option's ID */
		id: string;
	};
	'callRoutes.options.get': {
		/** The call route's ID */
		call_route_id: string;
		/** The option's ID */
		id: string;
	};
	'callRoutes.options.list': {
		/** The call route's ID */
		call_route_id: string;
	};
	'callRoutes.options.replace': {
		/** The call route's ID */
		call_route_id: string;
		/** The option's ID */
		id: string;
		/** The keypad digit a caller presses to choose this option */
		digit: '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9';
		/** Who to page when a caller chooses this option */
		path: Array<IncidentIOCallRoutePathNodePayloadV3Input>;
		/** What we read out to offer this option, via text-to-speech in the route's language, exactly as written */
		prompt: string;
	};
	'callRoutes.replace': {
		/** The call route's ID */
		id: string;
		/** The language we speak voice prompts in, via text-to-speech */
		custom_language:
			| 'en-US'
			| 'en-GB'
			| 'fr-FR'
			| 'es-ES'
			| 'pt-PT'
			| 'pt-BR'
			| 'de-DE'
			| 'nl-NL';
		/** Name for this call route */
		name: string;
		/** Who to page when a call comes in. Retires any phone-tree menu on the route; send an empty list to keep the menu. */
		path: Array<IncidentIOCallRoutePathNodePayloadV3Input>;
		/** Which number responders see when we call them: * route_number: this route's own number * oncall_number: an incident.io on-call number */
		responder_caller_id: 'route_number' | 'oncall_number';
		/** Whether to only answer calls from this route's allowed callers. Needs at least one allowed caller. */
		use_caller_allowlist: boolean;
	};
	'callSessions.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A call session's ID. This endpoint will return a list of call sessions after this ID in relation to the API response order. */
		after?: string;
		/** Incident whose call sessions you want to list */
		incident_id: string;
	};
	'callTranscriptEntries.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A transcript entry's ID. This endpoint will return a list of entries after this ID in relation to the API response order. */
		after?: string;
		/** Call session whose transcript entries you want to list */
		call_session_id: string;
	};
	'catalogEntries.actionsBulkArchive.create': {
		/** The ID of the catalog type that the entries belong to */
		catalog_type_id: string;
		/** The IDs of the entries to archive. Maximum 250 entries per request. */
		entry_ids: Array<string>;
	};
	'catalogEntries.actionsBulkUpdate.create': {
		/** The unique identifier of the catalog type containing the entries */
		catalog_type_id: string;
		/** A list of entries to update with their new values. Maximum 250 entries per request. */
		entries: Array<IncidentIOPartialEntryPayloadV3Input>;
		/** Optional list of specific attribute IDs to update across all entries. When provided, only these attributes in attribute_values will be updated and all other attributes will be preserved. This parameter only affects attribute_values - it does not affect core entry fields like name, rank, aliases,… */
		update_attributes?: Array<string>;
	};
	'catalogEntries.create': {
		/** Optional aliases that can be used to reference this entry */
		aliases?: Array<string>;
		/** Values of this entry */
		attribute_values: {
			[key: string]: IncidentIOCatalogEngineParamBindingPayloadV3Input;
		};
		/** ID of this catalog type */
		catalog_type_id: string;
		/** An optional alternative ID for this entry, which is ensured to be unique for the type */
		external_id?: string;
		/** Name is the human readable name of this entry */
		name: string;
		/** When catalog type is ranked, this is used to help order things */
		rank?: number;
	};
	'catalogEntries.delete': {
		/** ID of this catalog entry */
		id: string;
	};
	'catalogEntries.get': {
		/** Whether to include details of all attribute links (forwards and backwards) within the response. Default behaviour (no query param) is to include only forward links. When expand is false, we only show attributes of the catalog entry itself.When expand is true, we show forward and backward links */
		expand?: boolean;
		/** ID of this catalog entry */
		id: string;
	};
	'catalogEntries.list': {
		/** ID of this catalog type */
		catalog_type_id: string;
		/** The integer number of records to return */
		page_size: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
		/** If specified, only entries with this identifier will be returned. This will search by ID, external ID, and aliases. If 'use name as identifier' is enabled for the catalog type, this will also match on name. */
		identifier?: string;
	};
	'catalogEntries.replace': {
		/** ID of this catalog entry */
		id: string;
		/** Optional aliases that can be used to reference this entry */
		aliases?: Array<string>;
		/** Values of this entry */
		attribute_values: {
			[key: string]: IncidentIOCatalogEngineParamBindingPayloadV3Input;
		};
		/** Aliases your organisation has added to an entry of a catalog type that incident.io syncs, such as a schedule or escalation path, which you can't change aliases on directly. Syncs keep them, and they are also listed in aliases. When you update an entry, omit this or send null to keep its current… */
		custom_aliases?: Array<string> | null;
		/** An optional alternative ID for this entry, which is ensured to be unique for the type */
		external_id?: string;
		/** Name is the human readable name of this entry */
		name: string;
		/** When catalog type is ranked, this is used to help order things */
		rank?: number;
		/** If provided, only update these attribute_values keys. If not provided, update all attribute values. If you specify an attribute key that's not in your payload, the associated attribute value will be cleared. */
		update_attributes?: Array<string>;
	};
	'catalogResources.list': Record<string, never>;
	'catalogTypes.actionsUpdateSchema.create': {
		/** ID of this catalog type */
		id: string;
		attributes: Array<IncidentIOCatalogTypeAttributePayloadV3Input>;
		version: number;
	};
	'catalogTypes.create': {
		/** Annotations that can track metadata about this type */
		annotations?: { [key: string]: string };
		/** What categories is this type considered part of */
		categories?: Array<
			| 'customer'
			| 'issue-tracker'
			| 'product-feature'
			| 'service'
			| 'on-call'
			| 'team'
			| 'user'
		>;
		/** Sets the display color of this type in the dashboard */
		color?: 'yellow' | 'green' | 'blue' | 'violet' | 'pink' | 'cyan' | 'orange';
		/** Human readble description of this type */
		description: string;
		/** Sets the display icon of this type in the dashboard */
		icon?:
			| 'alert'
			| 'bolt'
			| 'box'
			| 'briefcase'
			| 'browser'
			| 'bulb'
			| 'calendar'
			| 'clock'
			| 'cog'
			| 'components'
			| 'database'
			| 'doc'
			| 'email'
			| 'escalation-path'
			| 'files'
			| 'flag'
			| 'folder'
			| 'globe'
			| 'incident-template'
			| 'money'
			| 'server'
			| 'severity'
			| 'status-page'
			| 'store'
			| 'star'
			| 'tag'
			| 'user'
			| 'users';
		/** Name is the human readable name of this type */
		name: string;
		/** IDs of the teams that own this catalog type */
		owning_team_ids?: Array<string>;
		/** If this type should be ranked */
		ranked?: boolean;
		/** The url of the external repository where this type is managed */
		source_repo_url?: string;
		/** The type name of this catalog type, to be used when defining attributes. This is immutable once a CatalogType has been created. For non-externally sync types, it must follow the pattern Custom["SomeName"] */
		type_name?: string;
		/** If enabled, you can refer to entries of this type by their name, as well as their external ID and any aliases. */
		use_name_as_identifier?: boolean;
	};
	'catalogTypes.delete': {
		/** ID of this catalog type */
		id: string;
	};
	'catalogTypes.get': {
		/** ID of this catalog type */
		id: string;
	};
	'catalogTypes.list': Record<string, never>;
	'catalogTypes.replace': {
		/** ID of this catalog type */
		id: string;
		/** Annotations that can track metadata about this type */
		annotations?: { [key: string]: string };
		/** What categories is this type considered part of */
		categories?: Array<
			| 'customer'
			| 'issue-tracker'
			| 'product-feature'
			| 'service'
			| 'on-call'
			| 'team'
			| 'user'
		>;
		/** Sets the display color of this type in the dashboard */
		color?: 'yellow' | 'green' | 'blue' | 'violet' | 'pink' | 'cyan' | 'orange';
		/** Human readble description of this type */
		description: string;
		/** Sets the display icon of this type in the dashboard */
		icon?:
			| 'alert'
			| 'bolt'
			| 'box'
			| 'briefcase'
			| 'browser'
			| 'bulb'
			| 'calendar'
			| 'clock'
			| 'cog'
			| 'components'
			| 'database'
			| 'doc'
			| 'email'
			| 'escalation-path'
			| 'files'
			| 'flag'
			| 'folder'
			| 'globe'
			| 'incident-template'
			| 'money'
			| 'server'
			| 'severity'
			| 'status-page'
			| 'store'
			| 'star'
			| 'tag'
			| 'user'
			| 'users';
		/** Name is the human readable name of this type */
		name: string;
		/** IDs of the teams that own this catalog type */
		owning_team_ids?: Array<string>;
		/** If this type should be ranked */
		ranked?: boolean;
		/** The url of the external repository where this type is managed */
		source_repo_url?: string;
		/** If enabled, you can refer to entries of this type by their name, as well as their external ID and any aliases. */
		use_name_as_identifier?: boolean;
	};
	'customFieldOptions.create': {
		/** ID of the custom field this option belongs to */
		custom_field_id: string;
		/** Sort key used to order the custom field options correctly */
		sort_key?: number;
		/** Human readable name for the custom field option. Values must not start or end with whitespace, or contain tabs or newlines. */
		value: string;
	};
	'customFieldOptions.delete': {
		/** Unique identifier for the custom field option */
		id: string;
	};
	'customFieldOptions.get': {
		/** Unique identifier for the custom field option */
		id: string;
	};
	'customFieldOptions.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A custom field option's ID. This endpoint will return a list of custom field options created after this option. */
		after?: string;
		/** The custom field to list options for. */
		custom_field_id: string;
	};
	'customFieldOptions.replace': {
		/** Unique identifier for the custom field option */
		id: string;
		/** Sort key used to order the custom field options correctly */
		sort_key: number;
		/** Human readable name for the custom field option. Values must not start or end with whitespace, or contain tabs or newlines. */
		value: string;
	};
	'customFields.create': {
		/** For catalog fields, the ID of the associated catalog type */
		catalog_type_id?: string;
		/** Description of the custom field */
		description: string;
		/** Type of custom field */
		field_type: 'single_select' | 'multi_select' | 'text' | 'link' | 'numeric';
		filter_by?: IncidentIOCustomFieldFilterByOptionsV2Input;
		fixed_filter?: IncidentIOCustomFieldFixedFilterOptionsV2Input;
		/** For catalog fields, the ID of the attribute used to group catalog entries (if applicable) */
		group_by_catalog_attribute_id?: string;
		/** Which catalog attribute provides helptext for the options */
		helptext_catalog_attribute_id?: string;
		/** Human readable name for the custom field */
		name: string;
	};
	'customFields.delete': {
		/** Unique identifier for the custom field */
		id: string;
	};
	'customFields.get': {
		/** Unique identifier for the custom field */
		id: string;
	};
	'customFields.list': Record<string, never>;
	'customFields.replace': {
		/** Unique identifier for the custom field */
		id: string;
		/** Description of the custom field */
		description: string;
		filter_by?: IncidentIOCustomFieldFilterByOptionsV2Input;
		fixed_filter?: IncidentIOCustomFieldFixedFilterOptionsV2Input;
		/** For catalog fields, the ID of the attribute used to group catalog entries (if applicable) */
		group_by_catalog_attribute_id?: string;
		/** Which catalog attribute provides helptext for the options */
		helptext_catalog_attribute_id?: string;
		/** Human readable name for the custom field */
		name: string;
	};
	'escalationPathTemplates.create': {
		/** A description of what this template is for. */
		description?: string;
		/** Expressions backing the template's binding targets. */
		expressions?: Array<IncidentIOExpressionPayloadV3Input>;
		/** The name of this template, for the user's reference. */
		name: string;
		/** The parameters declared by this template, bound per templated path. */
		params?: Array<IncidentIOEngineParamV3Input>;
		/** The nodes that form the levels and branches of this template. */
		path: Array<IncidentIOEscalationPathTemplateNodePayloadV3Input>;
		repeat_config?: IncidentIOEscalationPathRepeatConfigV3Input;
		/** The working hours for this template. */
		working_hours?: Array<IncidentIOWeekdayIntervalConfigV3Input>;
	};
	'escalationPathTemplates.delete': {
		/** Unique identifier for this template. */
		id: string;
	};
	'escalationPathTemplates.get': {
		/** Unique identifier for this template. */
		id: string;
	};
	'escalationPathTemplates.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
		/** Search query to filter results by name. */
		search?: string;
	};
	'escalationPathTemplates.replace': {
		/** Unique identifier for this template. */
		id: string;
		/** A description of what this template is for. */
		description?: string;
		/** Expressions backing the template's binding targets. */
		expressions?: Array<IncidentIOExpressionPayloadV3Input>;
		/** The name of this template, for the user's reference. */
		name: string;
		/** The parameters declared by this template, bound per templated path. */
		params?: Array<IncidentIOEngineParamV3Input>;
		/** The nodes that form the levels and branches of this template. */
		path: Array<IncidentIOEscalationPathTemplateNodePayloadV3Input>;
		repeat_config?: IncidentIOEscalationPathRepeatConfigV3Input;
		/** The working hours for this template. */
		working_hours?: Array<IncidentIOWeekdayIntervalConfigV3Input>;
	};
	'escalationPaths.create': {
		/** Whether this path carries its own nodes, or is built from an escalation path template. */
		kind?: 'standalone' | 'templated';
		/** The name of this escalation path, for the user's reference. */
		name: string;
		/** For a templated path, the values to bind to the template's declared parameters, keyed by parameter name. */
		param_bindings?: {
			[key: string]: IncidentIOEngineParamBindingPayloadV3Input;
		};
		/** The nodes that form the levels and branches of this escalation path. */
		path: Array<IncidentIOEscalationPathNodePayloadV3Input>;
		repeat_config?: IncidentIOEscalationPathRepeatConfigV3Input;
		/** IDs of the teams that own this escalation path. This will automatically sync escalation paths with the right teams in Catalog. If you have an escalation paths attribute on your Teams, this attribute is required. */
		team_ids?: Array<string>;
		/** For a templated path, the template to build it from. Required when kind is templated. */
		template_id?: string;
		/** The working hours for this escalation path. */
		working_hours?: Array<IncidentIOWeekdayIntervalConfigV3Input>;
	};
	'escalationPaths.delete': {
		/** Unique identifier for this escalation path. */
		id: string;
	};
	'escalationPaths.get': {
		/** Unique identifier for this escalation path. */
		id: string;
	};
	'escalationPaths.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
	};
	'escalationPaths.replace': {
		/** Unique identifier for this escalation path. */
		id: string;
		/** Whether this path carries its own nodes, or is built from an escalation path template. */
		kind?: 'standalone' | 'templated';
		/** The name of this escalation path, for the user's reference. */
		name: string;
		/** For a templated path, the values to bind to the template's declared parameters, keyed by parameter name. */
		param_bindings?: {
			[key: string]: IncidentIOEngineParamBindingPayloadV3Input;
		};
		/** The nodes that form the levels and branches of this escalation path. */
		path: Array<IncidentIOEscalationPathNodePayloadV3Input>;
		repeat_config?: IncidentIOEscalationPathRepeatConfigV3Input;
		/** IDs of the teams that own this escalation path. This will automatically sync escalation paths with the right teams in Catalog. If you have an escalation paths attribute on your Teams, this attribute is required. */
		team_ids?: Array<string>;
		/** For a templated path, the template to build it from. Required when kind is templated. */
		template_id?: string;
		/** The working hours for this escalation path. */
		working_hours?: Array<IncidentIOWeekdayIntervalConfigV3Input>;
	};
	'escalations.actionsCancel.create': {
		/** Unique ID of the escalation */
		id: string;
	};
	'escalations.actionsCheckPermissions.create': {
		/** The ID of the escalation */
		escalation_id: string;
		/** The IDs of the users to check response options for */
		user_ids: Array<string>;
	};
	'escalations.actionsReassign.create': {
		/** The ID of the escalation to reassign */
		escalation_id: string;
		/** Additional details about the new escalation. Defaults to the original's description. */
		description?: string;
		/** ID of the escalation path to reassign to */
		escalation_path_id?: string;
		/** Whether to resolve the original escalation, stopping it paging its targets. Defaults to true. */
		resolve_original?: boolean;
		/** The title of the new escalation. Defaults to the original's title. */
		title?: string;
		/** IDs of users to reassign directly to */
		user_ids?: Array<string>;
	};
	'escalations.actionsRespond.create': {
		/** The ID of the escalation */
		escalation_id: string;
		/** Whether to acknowledge, decline or snooze the escalation */
		response: 'ack' | 'nack' | 'snooze';
		snooze_details?: IncidentIOEscalationRespondSnoozeDetailsPayloadV2Input;
	};
	'escalations.create': {
		/** Additional details about the escalation */
		description?: string;
		/** ID of the escalation path to follow */
		escalation_path_id?: string;
		/** Unique key to prevent duplicate escalations. If this key has already been used, the existing escalation will be returned. */
		idempotency_key: string;
		/** ID of an incident to associate with this escalation. The linked incident will appear in the escalation's related_incidents field. */
		incident_id?: string;
		/** The title of the escalation. This message will be included in all notifications about this escalation. */
		title: string;
		/** ID of the escalation urgency to page at. Without it, the escalation pages at your most urgent escalation urgency. */
		urgency_id?: string;
		/** IDs of users to escalate directly to */
		user_ids?: Array<string>;
	};
	'escalations.get': {
		/** Unique ID of the escalation */
		id: string;
	};
	'escalations.list': {
		/** Number of escalations to return per page */
		page_size?: number;
		/** An escalation's ID. This endpoint will return a list of escalations after this ID in relation to the API response order. */
		after?: string;
		/** Filter on the escalation path for which the escalation was triggered. Accepted operators are 'one_of' and 'not_in'. */
		escalation_path?: { [key: string]: Array<string> };
		/** Filter on the status of the escalation. Accepted operators are 'one_of' and 'not_in'. */
		status?: { [key: string]: Array<string> };
		/** Filter on the escalation's urgency, by escalation urgency ID. Accepted operators are 'one_of' and 'not_in'. */
		urgency?: { [key: string]: Array<string> };
		/** Filter on the alert that created an escalation. Accepted operators are 'one_of' and 'not_in'. */
		alert?: { [key: string]: Array<string> };
		/** Filter on the incident that the escalation is connected to. Accepted operators are 'one_of' and 'not_in'. */
		incident?: { [key: string]: Array<string> };
		/** Filter on the created_at timestamp of the escalation. Accepted operators are 'gte', 'lte' and 'date_range'. */
		created_at?: { [key: string]: Array<string> };
		/** Filter on the updated_at timestamp of the escalation. Accepted operators are 'gte', 'lte' and 'date_range'. */
		updated_at?: { [key: string]: Array<string> };
		/** Filter on the idempotency key of the escalation. This is the key set when creating escalations via the API, and is distinct from alert deduplication keys. Accepted operators are 'is' for exact matches and 'starts_with' for prefix matching. */
		idempotency_key?: { [key: string]: Array<string> };
	};
	'followUps.actionsConnectExternalIssue.create': {
		/** Unique identifier for the follow-up */
		id: string;
		/** The issue tracker provider the issue belongs to */
		provider:
			| 'asana'
			| 'azure_devops'
			| 'click_up'
			| 'freshservice'
			| 'linear'
			| 'jira'
			| 'salesforce'
			| 'jira_server'
			| 'github'
			| 'gitlab'
			| 'service_now'
			| 'shortcut'
			| 'notion';
		/** URL of the issue in the external provider */
		url: string;
	};
	'followUps.actionsCreateFromLink.create': {
		/** Unique identifier of the incident the follow-up belongs to */
		incident_id: string;
		/** URL of the issue in the external provider */
		url: string;
	};
	'followUps.create': {
		/** ID of the user this follow-up is assigned to */
		assignee_id?: string;
		/** ID of the team this follow-up is assigned to */
		assignee_team_id?: string;
		/** Description of the follow-up. Supports Markdown. */
		description?: string;
		/** If this follow-up is related to an external issue, the ID of that issue */
		external_issue_reference_id?: string;
		/** ID of the category for this follow-up */
		follow_up_category_id?: string;
		/** ID of the priority for this follow-up */
		follow_up_priority_option_id?: string;
		/** Unique identifier of the incident the follow-up belongs to */
		incident_id: string;
		/** Labels associated with this follow-up */
		labels?: Array<string>;
		/** Title of the follow-up */
		title: string;
	};
	'followUps.delete': {
		/** Unique identifier for the follow-up */
		id: string;
	};
	'followUps.get': {
		/** Unique identifier for the follow-up */
		id: string;
	};
	'followUps.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A follow-up's ID. This endpoint will return a list of follow-ups after this ID in relation to the API response order. */
		after?: string;
		/** Find follow-ups related to this incident */
		incident_id?: string;
		/** Filter to follow-ups from incidents of the given mode. If not set, only follow-ups from `standard` and `retrospective` incidents are returned */
		incident_mode?:
			| 'standard'
			| 'retrospective'
			| 'test'
			| 'tutorial'
			| 'stream';
		/** Filter follow-ups that are assigned to the given team */
		assignee_team_id?: string;
		/** Filter on follow-up created at timestamp. Accepted operators are 'gte', 'lte' and 'date_range'. */
		created_at?: { [key: string]: Array<string> };
		/** Filter on follow-up updated at timestamp. Accepted operators are 'gte', 'lte' and 'date_range'. */
		updated_at?: { [key: string]: Array<string> };
	};
	'followUps.replace': {
		/** Unique identifier for the follow-up */
		id: string;
		/** ID of the user this follow-up is assigned to. Set to null to unassign. */
		assignee_id?: string | null;
		/** ID of the team this follow-up is assigned to. Set to null to unassign. */
		assignee_team_id?: string | null;
		/** Description of the follow-up. Supports Markdown. */
		description?: string;
		/** ID of the category for this follow-up */
		follow_up_category_id?: string;
		/** ID of the priority for this follow-up */
		follow_up_priority_option_id?: string;
		/** Labels associated with this follow-up */
		labels?: Array<string>;
		/** Status of the follow-up. Setting this to `deleted` is not allowed; use the delete endpoint instead. */
		status: 'outstanding' | 'completed' | 'deleted' | 'not_doing';
		/** Title of the follow-up */
		title: string;
	};
	'glossaryEntries.actionsUpdateRanks.replace': {
		/** The new rank of every live glossary entry */
		rank_updates: Array<IncidentIOGlossaryEntryRankUpdateV2Input>;
	};
	'glossaryEntries.create': {
		/** ID of a live glossary entry. The new entry is inserted immediately after it. Omit to append the entry to the end. */
		after?: string;
		/** What the term means */
		description: string;
		/** The term, for example an acronym or service name. Unique among live entries, ignoring case. */
		item: string;
	};
	'glossaryEntries.delete': {
		/** Unique identifier for this glossary entry */
		id: string;
	};
	'glossaryEntries.get': {
		/** Unique identifier for this glossary entry */
		id: string;
	};
	'glossaryEntries.list': {
		/** Number of glossary entries to return per page */
		page_size?: number;
		/** A glossary entry's ID. This endpoint returns entries after this one. Without search, that is later in rank order. With search, it is the next hit after this entry. */
		after?: string;
		/** Filter to entries whose term or description contains this value (case-insensitive) */
		search?: string;
	};
	'glossaryEntries.replace': {
		/** Unique identifier for this glossary entry */
		id: string;
		/** What the term means */
		description: string;
		/** The term, e.g. an acronym or service name */
		item: string;
	};
	'heartbeat.ping.create': {
		/** Token provided via the token query parameter */
		token?: string;
		/** The alert source config this heartbeat ping is for */
		alert_source_config_id: string;
	};
	'heartbeat.ping.get': {
		/** Token provided via the token query parameter */
		token?: string;
		/** The alert source config this heartbeat ping is for */
		alert_source_config_id: string;
	};
	'incidentActivityLogEntries.list': {
		/** Incident whose activity you want to list */
		incident_id: string;
		/** Return only the entries with these IDs */
		id?: Array<string>;
		/** Integer number of records to return */
		page_size?: number;
		/** An entry's ID. This endpoint returns the entries that follow it. */
		after?: string;
	};
	'incidentAlerts.actionsTransition.create': {
		/** Unique identifier for the incident alert */
		id: string;
		/** What state to move the connection to */
		state: 'related' | 'unrelated';
	};
	'incidentAlerts.create': {
		/** Alert to attach to the incident */
		alert_id: string;
		/** Incident to attach the alert to */
		incident_id: string;
		/** Relate the alert again even though someone previously marked it unrelated to this incident. Defaults to false, which preserves that decision and returns a 422 */
		re_relate?: boolean;
	};
	'incidentAlerts.list': {
		/** Number of incident alerts to return per page */
		page_size: number;
		/** If provided, pass this as the 'after' param to load the next page */
		after?: string;
		/** Alert that this incident alert refers to */
		alert_id?: string;
		/** Incident that this incident alert is attached to */
		incident_id?: string;
	};
	'incidentAttachments.create': {
		/** ID of the incident to add an attachment to */
		incident_id: string;
		resource: {
			/** Emoji shortcode representing the link, without surrounding colons. Only supported for the arbitrary_url resource type. */
			emoji?: string;
			/** ID of the resource in the external system */
			external_id?: string;
			/** E.g. PagerDuty: the external system that holds the resource */
			resource_type:
				| 'pager_duty_incident'
				| 'opsgenie_alert'
				| 'datadog_monitor_alert'
				| 'github_pull_request'
				| 'gitlab_merge_request'
				| 'sentry_issue'
				| 'jira_issue'
				| 'jsm_alert'
				| 'atlassian_statuspage_incident'
				| 'zendesk_ticket'
				| 'google_calendar_event'
				| 'outlook_calendar_event'
				| 'slack_file'
				| 'salesforce_case'
				| 'pylon_issue'
				| 'arbitrary_url'
				| 'scrubbed'
				| 'statuspage_incident';
			/** Human readable title for the link. Only supported for the arbitrary_url resource type. */
			title?: string;
			/** URL of the external resource to attach for the given resource type. */
			url?: string;
		};
	};
	'incidentAttachments.delete': {
		/** Unique identifier of this incident membership */
		id: string;
	};
	'incidentAttachments.list': {
		/** Incident that this attachment is against */
		incident_id?: string;
		/** ID of the resource in the external system */
		external_id?: string;
		/** E.g. PagerDuty: the external system that holds the resource */
		resource_type?:
			| 'pager_duty_incident'
			| 'opsgenie_alert'
			| 'datadog_monitor_alert'
			| 'github_pull_request'
			| 'gitlab_merge_request'
			| 'sentry_issue'
			| 'jira_issue'
			| 'jsm_alert'
			| 'atlassian_statuspage_incident'
			| 'zendesk_ticket'
			| 'google_calendar_event'
			| 'outlook_calendar_event'
			| 'slack_file'
			| 'salesforce_case'
			| 'pylon_issue'
			| 'arbitrary_url'
			| 'scrubbed'
			| 'statuspage_incident';
	};
	'incidentForms.create': {
		/** Expressions available to every element's conditions and defaults. Referenced by reference, not by ID. */
		expressions: Array<IncidentIOExpressionPayloadV3Input>;
		/** Which form this is. Escalate forms are not part of this API. */
		form_type:
			| 'declare'
			| 'accept'
			| 'update'
			| 'resolve'
			| 'retrospective'
			| 'custom-fields';
		/** The incident type this form belongs to. Leave unset for the organisation's default form of this type. */
		incident_type_id?: string;
		/** Elements on this form, in display order. List position is the order: there is no separate rank. */
		lifecycle_elements?: Array<IncidentIOIncidentFormLifecycleElementPayloadV3Input>;
	};
	'incidentForms.delete': {
		/** Unique identifier for this incident form */
		id: string;
	};
	'incidentForms.get': {
		/** Unique identifier for this incident form */
		id: string;
	};
	'incidentForms.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** An incident form's ID. This endpoint will return a list of forms after this ID in relation to the API response order. */
		after?: string;
	};
	'incidentForms.replace': {
		/** Unique identifier of the incident form */
		id: string;
		/** Expressions available to every element's conditions and defaults. Referenced by reference, not by ID. */
		expressions: Array<IncidentIOExpressionPayloadV3Input>;
		/** Which form this is. Escalate forms are not part of this API. */
		form_type:
			| 'declare'
			| 'accept'
			| 'update'
			| 'resolve'
			| 'retrospective'
			| 'custom-fields';
		/** The incident type this form belongs to. Leave unset for the organisation's default form of this type. */
		incident_type_id?: string;
		/** Elements on this form, in display order. List position is the order: there is no separate rank. */
		lifecycle_elements?: Array<IncidentIOIncidentFormLifecycleElementPayloadV3Input>;
	};
	'incidentMemberships.actions.revoke': {
		/** Revoke memberships to incident */
		incident_id: string;
		user_id: string;
	};
	'incidentMemberships.create': {
		/** The incident to make the user a member of */
		incident_id: string;
		user_id: string;
	};
	'incidentParticipantWorkloadHours.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** The cursor from a previous response's `pagination_meta.after`. Returns the rows older than that page. */
		after?: string;
		/** Only return hours that start before this time */
		before?: string;
		/** Only return workload on this incident */
		incident_id?: string;
		/** Only return workload for this user */
		user_id?: string;
	};
	'incidentParticipantWorkloads.list': {
		/** Find participant workload for this incident */
		incident_id: string;
	};
	'incidentParticipants.list': {
		/** Find participants of this incident */
		incident_id: string;
	};
	'incidentRelationships.list': {
		/** ID of the incident to find relationships for */
		incident_id: string;
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
	};
	'incidentRoles.create': {
		/** Describes the purpose of the role */
		description: string;
		/** Provided to whoever is nominated for the role. Note that this will be empty for the 'reporter' role. */
		instructions: string;
		/** Human readable name of the incident role */
		name: string;
		/** Short human readable name for Slack. Note that this will be empty for the 'reporter' role. */
		shortform: string;
	};
	'incidentRoles.delete': {
		/** Unique identifier for the role */
		id: string;
	};
	'incidentRoles.get': {
		/** Unique identifier for the role */
		id: string;
	};
	'incidentRoles.list': Record<string, never>;
	'incidentRoles.replace': {
		/** Unique identifier for the role */
		id: string;
		/** Describes the purpose of the role */
		description: string;
		/** Provided to whoever is nominated for the role. Note that this will be empty for the 'reporter' role. */
		instructions: string;
		/** Human readable name of the incident role */
		name: string;
		/** Short human readable name for Slack. Note that this will be empty for the 'reporter' role. */
		shortform: string;
	};
	'incidentStatuses.create': {
		/** Whether the status should be considered 'live' (now renamed to active), 'learning' (now renamed to post-incident) or 'closed'. The triage and declined statuses cannot be created or modified. */
		category: 'live' | 'learning' | 'closed';
		/** Rich text description of the incident status */
		description: string;
		/** Unique name of this status */
		name: string;
		/** Where this status sits within its category, lowest rank first. No two statuses in the same category can share a rank, but ranks needn't run consecutively — leaving gaps (10, 20, 30) means you can later insert a status between two others without renumbering them. Omit it to add this status to the… */
		rank?: number;
	};
	'incidentStatuses.delete': {
		/** Unique ID of this incident status */
		id: string;
	};
	'incidentStatuses.get': {
		/** Unique ID of this incident status */
		id: string;
	};
	'incidentStatuses.list': Record<string, never>;
	'incidentStatuses.replace': {
		/** Unique ID of this incident status */
		id: string;
		/** Rich text description of the incident status */
		description: string;
		/** Unique name of this status */
		name: string;
		/** Where this status sits within its category, lowest rank first. No two statuses in the same category can share a rank, but ranks needn't run consecutively — leaving gaps (10, 20, 30) means you can later insert a status between two others without renumbering them. Omit it to leave this status… */
		rank?: number;
	};
	'incidentTeamMemberships.actions.revoke': {
		/** Revoke team access to this incident */
		incident_id: string;
		team_id: string;
	};
	'incidentTeamMemberships.create': {
		incident_id: string;
		team_id: string;
	};
	'incidentTemplates.actions.validate': {
		/** The expressions used by bindings in this template */
		expressions?: Array<IncidentIOExpressionPayloadV3Input>;
		/** The name of this incident template, for the user's reference */
		name: string;
		template: IncidentIOIncidentTemplateConfigPayloadV1Input;
	};
	'incidentTemplates.create': {
		/** The expressions used by bindings in this template */
		expressions?: Array<IncidentIOExpressionPayloadV3Input>;
		/** The name of this incident template, for the user's reference */
		name: string;
		template: IncidentIOIncidentTemplateConfigPayloadV1Input;
	};
	'incidentTemplates.delete': {
		/** The incident template's ID */
		id: string;
	};
	'incidentTemplates.get': {
		/** The incident template's ID */
		id: string;
	};
	'incidentTemplates.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** An incident template's ID. This endpoint returns a list of templates after this ID in relation to the API response order. */
		after?: string;
	};
	'incidentTemplates.replace': {
		/** The incident template's ID */
		id: string;
		/** The expressions used by bindings in this template */
		expressions?: Array<IncidentIOExpressionPayloadV3Input>;
		/** The name of this incident template, for the user's reference */
		name: string;
		template: IncidentIOIncidentTemplateConfigPayloadV1Input;
	};
	'incidentTimelineItems.create': {
		/** Description of the timeline item, in markdown */
		description?: string;
		/** Unique string used to de-duplicate timeline item requests. Retrying with the same key returns the item the first request created, rather than adding a second one. */
		idempotency_key: string;
		/** Incident to add this item to */
		incident_id: string;
		/** When the thing this item describes happened. This is where the item sits on the timeline, and can be in the past. */
		timestamp: string;
		/** Title of the timeline item */
		title: string;
	};
	'incidentTimelineItems.list': {
		/** Incident whose timeline you want to list */
		incident_id: string;
		/** Integer number of records to return */
		page_size?: number;
		/** A timeline item's ID. This endpoint returns the items that follow it. */
		after?: string;
	};
	'incidentTimelineItems.update': {
		/** Timeline item to edit */
		id: string;
		/** Description of the timeline item, in markdown. Send an empty string to remove it. */
		description?: string;
		/** When the thing this item describes happened. Only editable on a custom item. */
		timestamp?: string;
		/** Title of the timeline item */
		title?: string;
	};
	'incidentTimestamps.get': {
		/** Unique ID of this incident timestamp */
		id: string;
	};
	'incidentTimestamps.list': Record<string, never>;
	'incidentTypes.get': {
		/** Unique identifier for this Incident Type */
		id: string;
	};
	'incidentTypes.list': Record<string, never>;
	'incidentUpdates.create': {
		/** Unique string used to de-duplicate incident update requests. Retrying with the same key returns the update the first request created, rather than sharing a second one. */
		idempotency_key: string;
		/** The incident you want to update */
		incident_id: string;
		/** Message that explains the context behind the update, in markdown */
		message?: string;
		/** Move the incident to this status */
		to_incident_status_id?: string;
		/** Move the incident to this severity */
		to_severity_id?: string;
	};
	'incidentUpdates.list': {
		/** Incident whose updates you want to list */
		incident_id?: string;
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
	};
	'incidents.actionsConnectExternalIssue.create': {
		/** The unique identifier of the incident */
		id: string;
		/** ID of the incident ticket template to sync the issue with */
		issue_template_id: string;
		/** The issue tracker provider the issue belongs to. It must match the provider of the incident ticket template. */
		provider:
			| 'asana'
			| 'azure_devops'
			| 'click_up'
			| 'freshservice'
			| 'linear'
			| 'jira'
			| 'salesforce'
			| 'jira_server'
			| 'github'
			| 'gitlab'
			| 'service_now'
			| 'shortcut'
			| 'notion';
		/** Whether to replace the incident's current external issue, if it has a different one */
		replace?: boolean;
		/** URL of the issue in the issue tracker */
		url: string;
	};
	'incidents.actionsEdit.create': {
		/** The unique identifier of the incident that you want to edit */
		id: string;
		incident: IncidentIOIncidentEditPayloadV2Input;
		/** Should we send Slack channel notifications to inform responders of this update? Note that this won't work if the Slack channel has already been archived. */
		notify_incident_channel: boolean;
	};
	'incidents.actionsImportPostmortemDocument.create': {
		/** The unique identifier of the incident */
		id: string;
		/** The document content as GitHub-Flavored Markdown */
		content: string;
		/** Title of the postmortem document */
		title: string;
	};
	'incidents.create': {
		/** Set the incident's custom fields to these values */
		custom_field_entries?: Array<IncidentIOCustomFieldEntryPayloadV2Input>;
		/** Unique string used to de-duplicate incident create requests */
		idempotency_key: string;
		/** Assign incident roles to these people */
		incident_role_assignments?: Array<IncidentIOIncidentRoleAssignmentPayloadV2Input>;
		/** Incident status to assign to the incident */
		incident_status_id?: string;
		/** Assign the incident's timestamps to these values */
		incident_timestamp_values?: Array<IncidentIOIncidentTimestampValuePayloadV2Input>;
		/** Incident type to create this incident as */
		incident_type_id?: string;
		/** Whether the incident is real, a test, a tutorial, or importing as a retrospective incident */
		mode?: 'standard' | 'retrospective' | 'test' | 'tutorial';
		/** Explanation of the incident */
		name?: string;
		retrospective_incident_options?: IncidentIORetrospectiveIncidentOptionsV2Input;
		/** Severity to create incident as */
		severity_id?: string;
		/** Name of the Slack channel to create for this incident */
		slack_channel_name_override?: string;
		/** Slack Team to create the incident in */
		slack_team_id?: string;
		/** Detailed description of the incident */
		summary?: string;
		/** Whether the incident should be open to anyone in your Slack workspace (public), or invite-only (private). For more information on Private Incidents see our [docs](https://docs.incident.io/incidents/sensitive-incidents). */
		visibility: 'public' | 'private';
	};
	'incidents.get': {
		/** Unique identifier for the incident */
		id: string;
	};
	'incidents.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** An incident's ID. This endpoint will return a list of incidents after this ID in relation to the API response order. */
		after?: string;
		/** What order to return results in. */
		sort_by?: 'created_at_newest_first' | 'created_at_oldest_first';
		/** How to combine the filters: 'all' combines them with AND logic (all must match), 'any' combines them with OR logic (any can match). Defaults to 'all'. */
		filter_mode?: 'all' | 'any';
		/** Filter on incident status. The accepted operators are 'one_of', or 'not_in'. */
		status?: { [key: string]: Array<string> };
		/** Filter on the category of the incidents status. The accepted operators are 'one_of', or 'not_in'. */
		status_category?: { [key: string]: Array<string> };
		/** Filter on incident created at timestamp. The accepted operators are 'gte', 'lte' and 'date_range'. */
		created_at?: { [key: string]: Array<string> };
		/** Filter on incident updated at timestamp. The accepted operators are 'gte', 'lte' and 'date_range'. */
		updated_at?: { [key: string]: Array<string> };
		/** Filter on incident severity. The accepted operators are 'one_of', 'not_in', 'gte', 'lte'. */
		severity?: { [key: string]: Array<string> };
		/** Filter on incident type. The accepted operators are 'one_of, or 'not_in'. */
		incident_type?: { [key: string]: Array<string> };
		/** Filter on an incident role. Role ID should be sent, along with backlink attribute ID (if needed) followed by the operator and values. The accepted operators are 'one_of', 'is_blank'. */
		incident_role?: { [key: string]: { [key: string]: Array<string> } };
		/** Filter on an incident custom field. Custom field ID should be sent, followed by the operator and values. Accepted operator will depend on the custom field type. */
		custom_field?: { [key: string]: { [key: string]: Array<string> } };
		/** Filter on incident mode. The accepted operator is 'one_of'. If this is not provided, this value defaults to `{"one_of": ["standard", "retrospective"] }`, meaning that test and tutorial incidents are not included. */
		mode?: { [key: string]: Array<string> };
	};
	'ipAllowlists.get': Record<string, never>;
	'ipAllowlists.replace': {
		/** A list of IP addresses or CIDR prefixes to allow */
		allowlist: Array<IncidentIOIPAllowlistItemV1Input>;
		/** Whether this IP allowlist is enabled or not */
		enabled: boolean;
		/** The version of this IP allowlist */
		version: number;
	};
	'ipRanges.list': Record<string, never>;
	'maintenanceWindows.create': {
		/** Condition groups that determine which alerts this maintenance window applies to */
		alert_condition_groups: Array<IncidentIOConditionGroupPayloadV2Input>;
		/** When the maintenance window should end */
		end_at: string;
		/** If set, alerts matching this window will be escalated to these targets */
		escalation_targets?: Array<IncidentIOMaintenanceWindowEscalationTargetPayloadV1Input>;
		/** If set, alerts matching this window will be automatically attached to this incident */
		incident_id?: string;
		lead: IncidentIOUserReferencePayloadV2Input;
		/** Human readable name for the maintenance window */
		name: string;
		/** Custom message included in notifications about this maintenance window */
		notification_message?: string;
		/** Channels to notify about the maintenance window starting and ending */
		notify_channels?: Array<IncidentIOMaintenanceWindowNotifyChannelPayloadV1Input>;
		/** Minutes before the end to send a notification to the configured channels */
		notify_end_minutes_before?: number;
		/** Minutes before the start to send a notification to the configured channels */
		notify_start_minutes_before?: number;
		/** IDs of teams that own this maintenance window. Omit to leave ownership unchanged, or pass an empty list to clear it. */
		owning_team_ids?: Array<string>;
		/** Whether to retrigger firing alerts through alert routing when the window ends */
		reroute_on_end?: boolean;
		/** Whether to automatically resolve all firing alerts that matched this window when it ends */
		resolve_on_end?: boolean;
		/** Whether to show this maintenance window in the dashboard sidebar when active */
		show_in_sidebar: boolean;
		/** When the maintenance window should start */
		start_at: string;
	};
	'maintenanceWindows.delete': {
		/** Archives the window even if it is active. This ends the window immediately. Its resolve_on_end and reroute_on_end actions do not run, so the alerts it is holding stay as they are. To run those actions, use Update to set end_at, then delete the window once it has ended. */
		force?: boolean;
		/** Unique identifier of the maintenance window */
		id: string;
	};
	'maintenanceWindows.get': {
		/** Unique identifier of the maintenance window */
		id: string;
	};
	'maintenanceWindows.list': {
		/** Number of maintenance windows to return per page */
		page_size?: number;
		/** The ID of the last maintenance window on the previous page */
		after?: string;
		/** Filter by window status: active (start_at <= now < end_at), upcoming (now < start_at), or past (end_at <= now) */
		status?: 'active' | 'upcoming' | 'past';
	};
	'maintenanceWindows.replace': {
		/** Unique identifier of the maintenance window */
		id: string;
		/** Condition groups that determine which alerts this maintenance window applies to */
		alert_condition_groups: Array<IncidentIOConditionGroupPayloadV2Input>;
		/** When the maintenance window should end */
		end_at: string;
		/** If set, alerts matching this window will be escalated to these targets */
		escalation_targets?: Array<IncidentIOMaintenanceWindowEscalationTargetPayloadV1Input>;
		/** If set, alerts matching this window will be automatically attached to this incident */
		incident_id?: string;
		lead: IncidentIOUserReferencePayloadV2Input;
		/** Human readable name for the maintenance window */
		name: string;
		/** Custom message included in notifications about this maintenance window */
		notification_message?: string;
		/** Channels to notify about the maintenance window starting and ending */
		notify_channels?: Array<IncidentIOMaintenanceWindowNotifyChannelPayloadV1Input>;
		/** Minutes before the end to send a notification to the configured channels */
		notify_end_minutes_before?: number;
		/** Minutes before the start to send a notification to the configured channels */
		notify_start_minutes_before?: number;
		/** IDs of teams that own this maintenance window. Omit to leave ownership unchanged, or pass an empty list to clear it. */
		owning_team_ids?: Array<string>;
		/** Whether to retrigger firing alerts through alert routing when the window ends */
		reroute_on_end?: boolean;
		/** Whether to automatically resolve all firing alerts that matched this window when it ends */
		resolve_on_end?: boolean;
		/** Whether to show this maintenance window in the dashboard sidebar when active */
		show_in_sidebar: boolean;
		/** When the maintenance window should start */
		start_at: string;
	};
	'managedResources.create': {
		/** Annotations that track metadata about this resource */
		annotations: { [key: string]: string };
		/** The ID of the resource that this relates to */
		resource_id: string;
		/** The type of the related resource */
		resource_type:
			| 'access_grant'
			| 'access_group'
			| 'alert_grouping_preference'
			| 'alert_route'
			| 'alert_rule'
			| 'alert_source'
			| 'api_key'
			| 'incident_form'
			| 'incident_template'
			| 'escalation_path'
			| 'escalation_path_template'
			| 'policy'
			| 'schedule'
			| 'schedule_sync_target'
			| 'schedule_sync_rule'
			| 'secret'
			| 'status_page_component'
			| 'status_page_component_property'
			| 'status_page_component_property_option'
			| 'status_page_structure'
			| 'team_grouping_preference'
			| 'workflow';
	};
	'onCallNotificationPauses.get': {
		/** The pause's ID */
		id: string;
	};
	'onCallNotificationPauses.list': {
		/** Only return pauses that end after this time. Defaults to now, so by default only active and upcoming pauses are returned. */
		from?: string;
		/** Only return pauses that start before this time */
		to?: string;
		/** Integer number of records to return */
		page_size?: number;
		/** A pause's ID. This endpoint will return a list of pauses after this ID in relation to the API response order. */
		after?: string;
	};
	'payConfigs.create': {
		/** Rate paid for one unit of rate_time_unit, for any time no rule covers, in the lowest denomination of the currency */
		base_rate_cents: number;
		/** Currency this config pays in, in ISO 4217 format */
		currency: string;
		/** Human readable name for this pay config */
		name: string;
		/** Rules that apply over a single window of time */
		one_off_rules?: Array<IncidentIOPayConfigOneOffRulePayloadV2Input>;
		/** The unit of time every rate on this config is quoted per: hour, day, or week. A day is 24 hours of shift time and a week is 7 days. Pay is pro-rated by the second. */
		rate_time_unit: 'hour' | 'day' | 'week';
		/** IANA timezone this config's rules are interpreted in */
		timezone: string;
		/** Rules that apply every week, in the order they should be evaluated */
		weekly_rules?: Array<IncidentIOPayConfigWeeklyRulePayloadV2Input>;
	};
	'payConfigs.delete': {
		/** Unique identifier for this pay config */
		id: string;
	};
	'payConfigs.get': {
		/** Unique identifier for this pay config */
		id: string;
	};
	'payConfigs.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A pay config's ID. This endpoint will return a list of pay configs after this ID in relation to the API response order. */
		after?: string;
	};
	'payConfigs.oneOffRules.create': {
		/** The pay config's ID */
		pay_config_id: string;
		/** When this rule stops applying */
		end_at: string;
		/** Human readable name for this rule */
		name: string;
		/** Rate paid while this rule applies, in the lowest denomination of the config's currency */
		rate_cents: number;
		/** When this rule starts applying */
		start_at: string;
	};
	'payConfigs.oneOffRules.delete': {
		/** The pay config's ID */
		pay_config_id: string;
		/** Unique identifier for this rule, stable across edits to the config */
		id: string;
	};
	'payConfigs.oneOffRules.get': {
		/** The pay config's ID */
		pay_config_id: string;
		/** Unique identifier for this rule, stable across edits to the config */
		id: string;
	};
	'payConfigs.oneOffRules.list': {
		/** The pay config's ID */
		pay_config_id: string;
	};
	'payConfigs.oneOffRules.replace': {
		/** The pay config's ID */
		pay_config_id: string;
		/** Unique identifier for this rule, stable across edits to the config */
		id: string;
		/** When this rule stops applying */
		end_at: string;
		/** Human readable name for this rule */
		name: string;
		/** Rate paid while this rule applies, in the lowest denomination of the config's currency */
		rate_cents: number;
		/** When this rule starts applying */
		start_at: string;
	};
	'payConfigs.replace': {
		/** Unique identifier for this pay config */
		id: string;
		/** Rate paid for one unit of rate_time_unit, for any time no rule covers, in the lowest denomination of the currency */
		base_rate_cents: number;
		/** Currency this config pays in, in ISO 4217 format */
		currency: string;
		/** Human readable name for this pay config */
		name: string;
		/** The unit of time every rate on this config is quoted per: hour, day, or week. A day is 24 hours of shift time and a week is 7 days. Pay is pro-rated by the second. */
		rate_time_unit: 'hour' | 'day' | 'week';
		/** IANA timezone this config's rules are interpreted in */
		timezone: string;
	};
	'payConfigs.weeklyRules.create': {
		/** The pay config's ID */
		pay_config_id: string;
		/** Time of day this rule ends, in 24 hour format. Equal to start_time means it runs for the whole day. */
		end_time: string;
		/** Rate paid while this rule applies, in the lowest denomination of the config's currency */
		rate_cents: number;
		/** Time of day this rule starts, in 24 hour format */
		start_time: string;
		/** Days of the week this rule applies on */
		weekdays: Array<
			| 'monday'
			| 'tuesday'
			| 'wednesday'
			| 'thursday'
			| 'friday'
			| 'saturday'
			| 'sunday'
		>;
	};
	'payConfigs.weeklyRules.delete': {
		/** The pay config's ID */
		pay_config_id: string;
		/** Unique identifier for this rule, stable across edits to the config */
		id: string;
	};
	'payConfigs.weeklyRules.get': {
		/** The pay config's ID */
		pay_config_id: string;
		/** Unique identifier for this rule, stable across edits to the config */
		id: string;
	};
	'payConfigs.weeklyRules.list': {
		/** The pay config's ID */
		pay_config_id: string;
	};
	'payConfigs.weeklyRules.replace': {
		/** The pay config's ID */
		pay_config_id: string;
		/** Unique identifier for this rule, stable across edits to the config */
		id: string;
		/** Time of day this rule ends, in 24 hour format. Equal to start_time means it runs for the whole day. */
		end_time: string;
		/** Rate paid while this rule applies, in the lowest denomination of the config's currency */
		rate_cents: number;
		/** Time of day this rule starts, in 24 hour format */
		start_time: string;
		/** Days of the week this rule applies on */
		weekdays: Array<
			| 'monday'
			| 'tuesday'
			| 'wednesday'
			| 'thursday'
			| 'friday'
			| 'saturday'
			| 'sunday'
		>;
	};
	'payReports.actions.publish': {
		/** Unique identifier for this pay report */
		id: string;
		/** Email addresses to send a copy of the report to */
		cc_emails: Array<string>;
		/** Whether each user in the report is emailed their own pay breakdown */
		send_user_breakdowns: 'send' | 'skip';
	};
	'payReports.actionsUnpublish.create': {
		/** Unique identifier for this pay report */
		id: string;
		/** Why this report is being unpublished */
		unpublish_reason: string;
	};
	'payReports.create': {
		/** Last date (YYYY-MM-DD) to include shifts from, inclusive */
		end_date: string;
		/** Human readable name for this report */
		name: string;
		/** Time on more than one of these schedules at once can be paid once or per schedule. Paying it once requires the advanced on-call plan. */
		overlapping_shifts?: 'paid_once' | 'paid_per_schedule';
		pay_config_expression?: IncidentIOExpressionPayloadV2Input;
		/** The pay config to price every shift with. Provide this or pay_config_expression, and not both. */
		pay_config_id?: string;
		/** Narrows some of these schedules to a subset of their rotations. A schedule that does not appear here includes every rotation. */
		rotation_filters?: Array<IncidentIOPayReportRotationFilterV2Input>;
		/** Which schedules to report on */
		schedule_ids: Array<string>;
		/** First date (YYYY-MM-DD) to include shifts from, inclusive */
		start_date: string;
		/** Whether shifts that price to zero count towards total_duration_seconds */
		unpaid_shifts?: 'included' | 'excluded';
	};
	'payReports.delete': {
		/** Unique identifier for this pay report */
		id: string;
	};
	'payReports.download.get': {
		/** Unique identifier for this pay report */
		id: string;
	};
	'payReports.get': {
		/** Unique identifier for this pay report */
		id: string;
	};
	'payReports.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A pay report's ID. This endpoint will return a list of pay reports after this ID in relation to the API response order. */
		after?: string;
	};
	'policies.create': {
		assignment_rules?: IncidentIOPolicyAssignmentRulesPayloadV2Input;
		/** Conditions which determine which resources are in scope for this policy */
		conditions: Array<IncidentIOConditionGroupPayloadV2Input>;
		debrief?: IncidentIOPolicyDebriefPayloadV2Input;
		/** Human readable description of the policy */
		description: string;
		/** The expressions to use in this policy */
		expressions?: Array<IncidentIOExpressionPayloadV2Input>;
		follow_up?: IncidentIOPolicyFollowUpPayloadV2Input;
		/** Human readable name of the policy */
		name: string;
		on_call_readiness?: IncidentIOPolicyOnCallReadinessPayloadV2Input;
		/** Type of the policy, specifying what this applies to. Cannot be changed after the policy is created. */
		policy_type:
			| 'debrief'
			| 'follow_up'
			| 'on_call_readiness'
			| 'post_mortem'
			| 'schedule'
			| 'shift_conflict'
			| 'vacation_conflict';
		post_mortem?: IncidentIOPolicyPostMortemPayloadV2Input;
		schedule?: IncidentIOPolicyScheduleV2Input;
		/** Defaults to enabled on create. Settable on update — there is no separate disable endpoint. */
		status?: 'enabled' | 'disabled';
	};
	'policies.delete': {
		/** Unique identifier for the policy */
		id: string;
	};
	'policies.get': {
		/** Unique identifier for the policy */
		id: string;
	};
	'policies.list': {
		/** Number of policies to return per page */
		page_size?: number;
		/** The ID of the last policy on the previous page */
		after?: string;
		/** Filter to policies of this type */
		policy_type?:
			| 'debrief'
			| 'follow_up'
			| 'on_call_readiness'
			| 'post_mortem'
			| 'schedule'
			| 'shift_conflict'
			| 'vacation_conflict';
	};
	'policies.replace': {
		/** Unique identifier for the policy */
		id: string;
		assignment_rules?: IncidentIOPolicyAssignmentRulesPayloadV2Input;
		/** Conditions which determine which resources are in scope for this policy */
		conditions: Array<IncidentIOConditionGroupPayloadV2Input>;
		debrief?: IncidentIOPolicyDebriefPayloadV2Input;
		/** Human readable description of the policy */
		description: string;
		/** The expressions to use in this policy */
		expressions?: Array<IncidentIOExpressionPayloadV2Input>;
		follow_up?: IncidentIOPolicyFollowUpPayloadV2Input;
		/** Human readable name of the policy */
		name: string;
		on_call_readiness?: IncidentIOPolicyOnCallReadinessPayloadV2Input;
		/** Type of the policy, specifying what this applies to. Cannot be changed after the policy is created. */
		policy_type:
			| 'debrief'
			| 'follow_up'
			| 'on_call_readiness'
			| 'post_mortem'
			| 'schedule'
			| 'shift_conflict'
			| 'vacation_conflict';
		post_mortem?: IncidentIOPolicyPostMortemPayloadV2Input;
		schedule?: IncidentIOPolicyScheduleV2Input;
		/** Defaults to enabled on create. Settable on update — there is no separate disable endpoint. */
		status?: 'enabled' | 'disabled';
	};
	'policyFindings.actions.restore': {
		/** Unique identifier for the finding */
		id: string;
	};
	'policyFindings.actionsDismiss.create': {
		/** Unique identifier for the finding */
		id: string;
		/** Why this finding is being dismissed */
		reason: string;
	};
	'policyFindings.get': {
		/** Unique identifier for the finding */
		id: string;
	};
	'policyFindings.list': {
		/** Number of findings to return per page */
		page_size?: number;
		/** The ID of the last finding on the previous page */
		after?: string;
		/** Only findings raised by this policy */
		policy_id?: string;
	};
	'postmortemDocuments.actionsAttach.create': {
		/** The provider hosting the document. This is informational only: the document is always stored as a link to the permalink. */
		document_provider?:
			| ''
			| 'confluence'
			| 'google_docs'
			| 'notion'
			| 'sharepoint'
			| 'incident_io'
			| 'copy_paste_basecamp'
			| 'copy_paste_confluence'
			| 'copy_paste_github_wiki'
			| 'copy_paste_google_docs'
			| 'copy_paste_notion'
			| 'copy_paste_quip';
		/** The unique identifier of the incident to attach the post-mortem document to */
		incident_id: string;
		/** A URL pointing to the externally-hosted post-mortem document */
		permalink: string;
	};
	'postmortemDocuments.content.get': {
		/** Unique identifier for the post-mortem document */
		id: string;
	};
	'postmortemDocuments.get': {
		/** Unique identifier for the post-mortem document */
		id: string;
	};
	'postmortemDocuments.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A post-mortem document's ID. This endpoint will return a list of post-mortem documents after this ID. */
		after?: string;
		/** Filter to only return post-mortem documents for the given incident */
		incident_id?: string;
		/** Controls the order that results are returned in */
		sort_by?: 'created_at_newest_first' | 'created_at_oldest_first';
	};
	'postmortemDocuments.replace': {
		/** Unique identifier for the post-mortem document */
		id: string;
		/** The new status to set the post-mortem document to */
		status: 'in_progress' | 'in_review' | 'completed';
	};
	'scheduleEntries.list': {
		/** The ID of the schedule to get entries for. */
		schedule_id: string;
		/** The start of the window to get entries for. May also carry an opaque pagination cursor previously returned in `pagination_meta.after` — pass it back here unchanged to fetch the next page (leave `entry_window_end` unchanged from the original request). */
		entry_window_start?: string;
		/** The end of the window to get entries for. */
		entry_window_end?: string;
	};
	'scheduleOverrides.create': {
		/** End time of the override */
		end_at: string;
		/** The layer this override applies to */
		layer_id: string;
		/** The rotation this override applies to */
		rotation_id: string;
		/** The schedule this override applies to */
		schedule_id: string;
		/** Start time of the override */
		start_at: string;
		user: IncidentIOUserReferencePayloadV2Input;
	};
	'scheduleOverrides.delete': {
		/** The override ID to delete */
		id: string;
	};
	'scheduleOverrides.get': {
		/** The override ID to get */
		id: string;
	};
	'scheduleOverrides.list': {
		/** The ID of the schedule to get overrides for. */
		schedule_id: string;
		/** If set, only return overrides on this rotation. */
		rotation_id?: string;
		/** If set, only return overrides on this layer. */
		layer_id?: string;
		/** Integer number of records to return */
		page_size?: number;
		/** An override's ID. This endpoint will return a list of overrides after this ID in relation to the API response order. */
		after?: string;
	};
	'scheduleOverrides.replace': {
		/** The override ID to update */
		id: string;
		/** End time of the override */
		end_at: string;
		/** The layer this override applies to */
		layer_id: string;
		/** The rotation this override applies to */
		rotation_id: string;
		/** Start time of the override */
		start_at: string;
		user: IncidentIOUserReferencePayloadV2Input;
	};
	'scheduleSyncTargets.create': {
		schedule_sync_target: IncidentIOScheduleSyncTargetCreatePayloadV2Input;
	};
	'scheduleSyncTargets.delete': {
		/** The sync target ID to archive */
		id: string;
	};
	'scheduleSyncTargets.get': {
		/** The sync target ID */
		id: string;
	};
	'scheduleSyncTargets.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A sync target's ID. This endpoint will return a list of sync targets after this ID in relation to the API response order. */
		after?: string;
	};
	'scheduleSyncTargets.replace': {
		/** The sync target ID */
		id: string;
		/** Whether the incident.io bot should be added to the group */
		add_bot_to_group: boolean;
		/** Annotations that track metadata about this resource */
		annotations?: { [key: string]: string };
	};
	'schedules.actionsPreviewEntries.create': {
		/** The ID of the schedule to preview entries for. */
		id: string;
		/** The end of the window to preview entries for. Defaults to four weeks after entry_window_start. */
		entry_window_end?: string;
		/** The start of the window to preview entries for. Defaults to now. */
		entry_window_start?: string;
		schedule: IncidentIOScheduleUpdatePayloadV2Input;
	};
	'schedules.create': {
		schedule: IncidentIOScheduleCreatePayloadV2Input;
	};
	'schedules.delete': {
		/** Unique internal ID of the schedule */
		id: string;
	};
	'schedules.get': {
		/** Unique internal ID of the schedule */
		id: string;
	};
	'schedules.list': {
		/** Note that next_shifts will only be returned when the page size is 25 or lower. */
		page_size?: number;
		/** A schedule's ID. This endpoint will return a list of schedules after this ID in relation to the API response order. */
		after?: string;
	};
	'schedules.replace': {
		/** The schedule ID to update. */
		id: string;
		schedule: IncidentIOScheduleUpdatePayloadV2Input;
	};
	'schedules.replicas.create': {
		/** The schedule to create a replica for */
		schedule_id: string;
		schedule_replica: IncidentIOScheduleReplicaCreatePayloadV2Input;
	};
	'schedules.replicas.delete': {
		/** The parent schedule ID */
		schedule_id: string;
		/** The replica ID to archive */
		id: string;
	};
	'schedules.replicas.get': {
		/** The parent schedule ID */
		schedule_id: string;
		/** The replica ID to show */
		id: string;
	};
	'schedules.replicas.list': {
		/** The schedule to list replicas for */
		schedule_id: string;
	};
	'schedules.syncRules.create': {
		/** The schedule to create a sync rule for */
		schedule_id: string;
		schedule_sync_rule: IncidentIOScheduleSyncRuleCreatePayloadV2Input;
	};
	'schedules.syncRules.delete': {
		/** The parent schedule ID */
		schedule_id: string;
		/** The sync rule ID to archive */
		id: string;
	};
	'schedules.syncRules.get': {
		/** The parent schedule ID */
		schedule_id: string;
		/** The sync rule ID */
		id: string;
	};
	'schedules.syncRules.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A sync rule's ID. This endpoint will return a list of sync rules after this ID in relation to the API response order. */
		after?: string;
		/** The schedule to list sync rules for */
		schedule_id: string;
	};
	'schedules.syncRules.replace': {
		/** The parent schedule ID */
		schedule_id: string;
		/** The sync rule ID */
		id: string;
		/** Annotations that track metadata about this resource */
		annotations?: { [key: string]: string };
		/** IDs of users to always keep in the Slack user group, regardless of who is on call. Each must be an active user in your organisation. Replaces the rule's current permanent members: pass an empty array to remove them all, or omit the field to leave them unchanged. */
		permanent_member_user_ids?: Array<string>;
		/** Which schedule members sync to the user group */
		sync_type: 'on_call' | 'all_users' | 'next_on_call';
	};
	'secrets.actions.rotate': {
		/** The secret's ID */
		id: string;
		/** The secret's new plaintext value. It's stored encrypted and never returned by the API. */
		value: string;
	};
	'secrets.create': {
		/** Optional description of what this secret is for */
		description?: string;
		/** Human-readable name, unique within the organisation amongst unarchived secrets */
		name: string;
		/** IDs of the teams that own this secret. When empty or omitted, the secret is owned by the whole organisation. */
		owning_team_ids?: Array<string>;
		/** The secret's plaintext value. It's stored encrypted and never returned by the API. */
		value: string;
	};
	'secrets.delete': {
		/** The secret's ID */
		id: string;
	};
	'secrets.get': {
		/** The secret's ID */
		id: string;
	};
	'secrets.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** A secret's ID. This endpoint will return a list of secrets after this ID in relation to the API response order. */
		after?: string;
		/** Filter to secrets owned by any of these teams */
		team_ids?: Array<string>;
	};
	'secrets.replace': {
		/** The secret's ID */
		id: string;
		/** Optional description of what this secret is for */
		description?: string;
		/** Human-readable name, unique within the organisation amongst unarchived secrets */
		name: string;
		/** IDs of the teams that own this secret. When omitted, the existing owning teams are left unchanged. */
		owning_team_ids?: Array<string>;
	};
	'severities.create': {
		/** Description of the severity */
		description: string;
		/** Human readable name of the severity */
		name: string;
		/** Rank to help sort severities (lower numbers are less severe) */
		rank?: number;
	};
	'severities.delete': {
		/** Unique identifier of the severity */
		id: string;
	};
	'severities.get': {
		/** Unique identifier of the severity */
		id: string;
	};
	'severities.list': Record<string, never>;
	'severities.replace': {
		/** Unique identifier of the severity */
		id: string;
		/** Description of the severity */
		description: string;
		/** Human readable name of the severity */
		name: string;
		/** Rank to help sort severities (lower numbers are less severe) */
		rank?: number;
	};
	'statusPageComponents.create': {
		/** Optional short description of this component */
		description?: string;
		/** Human-readable name for the component */
		name: string;
	};
	'statusPageComponents.delete': {
		/** Unique identifier of the status page component */
		id: string;
	};
	'statusPageComponents.get': {
		/** Unique identifier of the status page component */
		id: string;
	};
	'statusPageComponents.list': Record<string, never>;
	'statusPageComponents.replace': {
		/** Unique identifier of the status page component */
		id: string;
		/** Optional short description of this component */
		description?: string;
		/** Human-readable name for the component */
		name: string;
	};
	'statusPageIncidentUpdates.create': {
		/** An array of mappings from component ID to component status. This must not be set if the status page incident status is being set to "resolved", as all components statuses will update to "operational". */
		component_statuses?: Array<IncidentIOStatusPageIncidentAffectedComponentV2Input>;
		/** Optional new status for this status page incident. If not provided, the status will remain unchanged. Setting to "resolved" will end the incident and all component statuses will update to "operational". */
		incident_status?:
			| 'investigating'
			| 'identified'
			| 'monitoring'
			| 'resolved';
		/** Markdown update on what's changed about this status page incident */
		message: string;
		/** Whether to notify subscribers about this incident update. If your status page has more than 1000 subscribers, requests that set this to true are rejected. This limit applies only to the public API: publishing from the incident.io dashboard or Slack always notifies every subscriber. */
		notify_subscribers: boolean;
		/** ID of the status page incident */
		status_page_incident_id: string;
	};
	'statusPageIncidents.create': {
		/** An array of mappings from component ID to current component status */
		component_statuses?: Array<IncidentIOStatusPageIncidentAffectedComponentV2Input>;
		/** A unique key to de-duplicate requests. If you send a request with an idempotency_key that was already used, the original response will be returned. */
		idempotency_key: string;
		/** Current status for this status page incident */
		incident_status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
		/** Markdown initial update on this status page incident */
		message: string;
		/** A title for the incident */
		name: string;
		/** Whether to notify subscribers about this status page incident. If your status page has more than 1000 subscribers, requests that set this to true are rejected. This limit applies only to the public API: publishing from the incident.io dashboard or Slack always notifies every subscriber. */
		notify_subscribers: boolean;
		/** ID of the status page. You can find this by calling the ListStatusPages endpoint. */
		status_page_id: string;
	};
	'statusPageIncidents.get': {
		/** ID of the status page incident */
		status_page_incident_id: string;
	};
	'statusPageIncidents.list': {
		/** ID of the status page. You can find this by calling the ListStatusPages endpoint. */
		status_page_id: string;
		/** Filter status page incidents to only those that impacted the specified component. This ID may be found by calling the ShowStatusPageStructure endpoint. */
		component_id?: string;
		/** Filter status page incidents to only those that impacted components in the specified group. This ID may be found by calling the ShowStatusPageStructure endpoint. */
		group_id?: string;
		/** Filter status page incidents to only those that impacted the specified sub-page. This ID may be found by calling the ShowStatusPageStructure endpoint. */
		sub_page_id?: string;
		/** Filter status page incidents to only those that had impacts during or after this time. */
		start_at?: string;
		/** Filter status page incidents to only those that had impacts during or before this time. */
		end_at?: string;
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
	};
	'statusPageIncidents.replace': {
		/** ID of the status page incident */
		status_page_incident_id: string;
		/** A title for the incident */
		name: string;
	};
	'statusPageMaintenanceUpdates.create': {
		/** An array of mappings from component ID to component status. This must not be set if the status page maintenance window status is being set to "maintenance_complete", as all components statuses will update to "operational". */
		component_statuses?: Array<IncidentIOStatusPageMaintenanceAffectedComponentV2Input>;
		/** Optional new status for this status page maintenance window. If not provided, the status will remain unchanged. Setting to "maintenance_complete" will end the maintenance window and all component statuses will update to "operational". */
		maintenance_status?:
			| 'maintenance_scheduled'
			| 'maintenance_in_progress'
			| 'maintenance_complete';
		/** Markdown update on what's changed about this status page maintenance window */
		message: string;
		/** Whether to notify subscribers about this status page maintenance update. If your status page has more than 1000 subscribers, requests that set this to true are rejected. This limit applies only to the public API: publishing from the incident.io dashboard or Slack always notifies every subscriber. */
		notify_subscribers: boolean;
		/** ID of the status page maintenance window */
		status_page_maintenance_id: string;
	};
	'statusPageMaintenances.create': {
		/** An array of IDs of component affected by the maintenance window */
		affected_component_ids: Array<string>;
		/** Whether to publish updates automatically, moving this maintenance window to in progress at start_at and to complete at end_at. Defaults to false, which means you publish those updates yourself. When notify_subscribers is true, the automated updates notify subscribers too. Publishing your own… */
		automate_maintenance_status?: boolean;
		/** The time the maintenance window ends */
		end_at: string;
		/** A unique key to de-duplicate requests. If you send a request with an idempotency_key that was already used, the original response will be returned. */
		idempotency_key: string;
		/** Current status for this status page maintenance window */
		maintenance_status:
			| 'maintenance_scheduled'
			| 'maintenance_in_progress'
			| 'maintenance_complete';
		/** Markdown initial update on this status page maintenance window */
		message: string;
		/** A title for the maintenance window */
		name: string;
		/** Whether to notify subscribers about this status page maintenance. If your status page has more than 1000 subscribers, requests that set this to true are rejected. This limit applies only to the public API: publishing from the incident.io dashboard or Slack always notifies every subscriber. */
		notify_subscribers: boolean;
		/** The time the maintenance window starts */
		start_at: string;
		/** ID of the status page. You can find this by calling the ListStatusPages endpoint. */
		status_page_id: string;
	};
	'statusPageMaintenances.delete': {
		/** ID of the status page maintenance window */
		status_page_maintenance_id: string;
	};
	'statusPageMaintenances.get': {
		/** ID of the status page maintenance window */
		status_page_maintenance_id: string;
	};
	'statusPageMaintenances.list': {
		/** ID of the status page. You can find this by calling the ListStatusPages endpoint. */
		status_page_id: string;
		/** Filter status page maintenance windows to only those that impacted the specified component. This ID may be found by calling the ShowStatusPageStructure endpoint. */
		component_id?: string;
		/** Filter status page maintenance windows to only those that impacted components in the specified group. This ID may be found by calling the ShowStatusPageStructure endpoint. */
		group_id?: string;
		/** Filter status page maintenance windows to only those that impacted the specified sub-page. This ID may be found by calling the ShowStatusPageStructure endpoint. */
		sub_page_id?: string;
		/** Filter status page maintenance windows to only those that had impacts during or after this time. */
		start_at?: string;
		/** Filter status page maintenance windows to only those that had impacts during or before this time. */
		end_at?: string;
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
	};
	'statusPageMaintenances.replace': {
		/** ID of the status page maintenance window */
		status_page_maintenance_id: string;
		/** The time the maintenance window ends */
		end_at: string;
		/** A title for the maintenance window */
		name: string;
		/** The time the maintenance window starts */
		start_at: string;
	};
	'statusPageRetrospectiveIncidents.create': {
		/** A unique key to de-duplicate requests. If you send a request with an idempotency_key that was already used, the original response will be returned. */
		idempotency_key: string;
		/** A title for the incident */
		name: string;
		/** ID of the status page. You can find this by calling the ListStatusPages endpoint. */
		status_page_id: string;
		/** The reconstructed timeline of updates for this incident, ordered chronologically (earliest first). The final update must set incident_status to "resolved". */
		updates: Array<IncidentIOStatusPageRetrospectiveIncidentUpdateV2Input>;
	};
	'statusPageStructures.get': {
		/** ID of the status page */
		status_page_id: string;
	};
	'statusPages.componentsAvailability.get': {
		/** Start of the availability window */
		start_at: string;
		/** End of the availability window */
		end_at: string;
		/** ID of the status page. You can find this by calling the ListStatusPages endpoint. */
		status_page_id: string;
		/** ID of the component. You can find this by calling the ShowStatusPageStructure endpoint. */
		component_id: string;
	};
	'statusPages.customers.get': {
		/** ID of the customer status page. You can find this by calling the ListStatusPages endpoint. */
		status_page_id: string;
		/** The external_id of the customer's catalog entry */
		customer_id: string;
	};
	'statusPages.get': {
		/** ID of the status page. You can find this by calling the ListStatusPages endpoint. */
		status_page_id: string;
	};
	'statusPages.incidentsResponseIncidents.get': {
		/** ID of the status page */
		id: string;
		/** ID of the status page incident */
		incident_id: string;
	};
	'statusPages.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
	};
	'teamGroupingPreferences.create': {
		default: IncidentIOAlertGroupingDefaultBranchV3Input;
		/** The catalog entry ID of the team this preference belongs to */
		team_id: string;
	};
	'teamGroupingPreferences.delete': {
		/** Unique identifier of the preference */
		id: string;
	};
	'teamGroupingPreferences.get': {
		/** Unique identifier of the preference */
		id: string;
	};
	'teamGroupingPreferences.list': {
		/** Number of preferences to return per page */
		page_size?: number;
		/** The ID of the last preference on the previous page */
		after?: string;
		/** Return only this team's preference */
		team_id?: string;
	};
	'teamGroupingPreferences.replace': {
		/** Unique identifier of the preference */
		id: string;
		default: IncidentIOAlertGroupingDefaultBranchV3Input;
		/** The version this update will create. It must be one more than the preference's latest version, otherwise the update is rejected - guarding against concurrent edits. */
		version: number;
	};
	'teams.get': {
		/** Unique ID of the team */
		id: string;
	};
	'teams.list': {
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
	};
	'telemetry.dataSources.replace': {
		/** Data source ID */
		id: string;
		datadog_config?: IncidentIOTelemetryDatadogUpdateConfigV2Input;
		grafana_config?: IncidentIOTelemetryGrafanaUpdateConfigV2Input;
		/** Updated display name */
		name?: string;
	};
	'users.actionsRevokeSessions.create': {
		/** Unique identifier of the user */
		id: string;
	};
	'users.get': {
		/** Unique identifier of the user */
		id: string;
	};
	'users.list': {
		/** Filter by email address */
		email?: string;
		/** Filter by Slack user ID */
		slack_user_id?: string;
		/** Include deactivated or not-yet-active users (defaults to false). Useful for resolving users who have since been offboarded. */
		include_inactive?: boolean;
		/** Integer number of records to return */
		page_size?: number;
		/** An record's ID. This endpoint will return a list of records after this ID in relation to the API response order. */
		after?: string;
	};
	'users.notificationMethods.get': {
		/** The ID of the user whose notification methods you want to list. */
		user_id: string;
	};
	'users.notificationRules.get': {
		/** The ID of the user whose notification rules you want to list. */
		user_id: string;
	};
	'users.pagingProvider.create': {
		/** The ID of the user to update. */
		user_id: string;
		/** The preferred escalation provider for the user. */
		preferred_escalation_provider:
			| 'native'
			| 'opsgenie'
			| 'pagerduty'
			| 'splunk_on_call';
	};
	'users.pagingProvider.get': {
		/** The ID of the user. */
		user_id: string;
	};
	'workflowRuns.get': {
		/** Unique identifier for the workflow run */
		id: string;
	};
	'workflowRuns.list': {
		/** Unique identifier for the workflow to filter by */
		workflow_id?: string;
		/** Unique identifier for the incident to filter by */
		incident_id?: string;
		/** Filter on workflow run created at timestamp. The accepted operators are 'gte', 'lte' and 'date_range'. */
		created_at?: { [key: string]: Array<string> };
		/** Number of workflow runs to return per page */
		page_size?: number;
		/** A workflow run's ID. This endpoint will return a list of workflow runs after this ID in relation to the API response order. */
		after?: string;
	};
	'workflows.create': {
		/** Annotations that track metadata about this resource */
		annotations?: { [key: string]: string };
		/** Whether the workflow runs immediately, or asks for confirmation in the incident channel first. Defaults to `run_automatically` on create. If omitted on update, the workflow keeps its current mode. */
		auto_run_mode?: 'run_automatically' | 'confirm_before_running';
		/** Conditions that apply to the workflow trigger */
		condition_groups: Array<IncidentIOConditionGroupPayloadV2Input>;
		/** Whether to continue executing the workflow if a step fails */
		continue_on_step_error: boolean;
		delay?: IncidentIOWorkflowDelayV2Input;
		/** The expressions to use in the workflow */
		expressions: Array<IncidentIOExpressionPayloadV2Input>;
		/** Folder to display the workflow in */
		folder?: string;
		/** User-configured form fields available in the workflow scope. Allowed on manually-triggered workflows, and on workflows with an `auto_run_mode` of `confirm_before_running`. */
		form_fields?: Array<IncidentIOWorkflowFormFieldPayloadV2Input>;
		/** Whether to include private escalations */
		include_private_escalations?: boolean;
		/** DEPRECATED: use `private_incident_scope` instead. May be sent alongside `private_incident_scope` only if they agree; contradictory values return a validation error. */
		include_private_incidents?: boolean;
		/** Name provided by the user when creating the workflow */
		name: string;
		/** This workflow will run 'once for' a list of references */
		once_for: Array<string>;
		/** IDs of the teams that own this workflow */
		owning_team_ids?: Array<string>;
		/** Which private incidents this workflow acts on: every private incident (all), those an owning team can see (owning_teams), or none */
		private_incident_scope?: 'all' | 'owning_teams' | 'none';
		/** Which incident modes should this workflow run on? By default, workflows only run on standard incidents, but can also be configured to run on test and retrospective incidents. */
		runs_on_incident_modes: Array<'standard' | 'test' | 'retrospective'>;
		/** Which incidents should the workflow be applied to? */
		runs_on_incidents: 'newly_created' | 'newly_created_and_active';
		/** The shortform used to trigger this workflow (only applicable for manual triggers) */
		shortform?: string;
		/** What state this workflow is in */
		state?: 'active' | 'disabled' | 'draft' | 'error';
		/** Steps that are executed as part of the workflow */
		steps: Array<IncidentIOStepConfigPayloadV2Input>;
		/** Trigger to set on the workflow */
		trigger: string;
	};
	'workflows.delete': {
		/** Unique identifier for the workflow */
		id: string;
	};
	'workflows.get': {
		/** Skips workflow step upgrades, when the parameters for an existing workflow step change */
		skip_step_upgrades?: boolean;
		/** Unique identifier for the workflow */
		id: string;
	};
	'workflows.list': Record<string, never>;
	'workflows.replace': {
		/** ID of the workflow to update */
		id: string;
		/** Annotations that track metadata about this resource */
		annotations?: { [key: string]: string };
		/** Whether the workflow runs immediately, or asks for confirmation in the incident channel first. Defaults to `run_automatically` on create. If omitted on update, the workflow keeps its current mode. */
		auto_run_mode?: 'run_automatically' | 'confirm_before_running';
		/** Conditions that apply to the workflow trigger */
		condition_groups: Array<IncidentIOConditionGroupPayloadV2Input>;
		/** Whether to continue executing the workflow if a step fails */
		continue_on_step_error: boolean;
		delay?: IncidentIOWorkflowDelayV2Input;
		/** The expressions to use in the workflow */
		expressions: Array<IncidentIOExpressionPayloadV2Input>;
		/** Folder to display the workflow in */
		folder?: string;
		/** User-configured form fields available in the workflow scope. Allowed on manually-triggered workflows, and on workflows with an `auto_run_mode` of `confirm_before_running`. */
		form_fields?: Array<IncidentIOWorkflowFormFieldPayloadV2Input>;
		/** Whether to include private escalations */
		include_private_escalations?: boolean;
		/** DEPRECATED: use `private_incident_scope` instead. May be sent alongside `private_incident_scope` only if they agree; contradictory values return a validation error. */
		include_private_incidents?: boolean;
		/** Name provided by the user when creating the workflow */
		name: string;
		/** This workflow will run 'once for' a list of references */
		once_for: Array<string>;
		/** IDs of the teams that own this workflow */
		owning_team_ids?: Array<string>;
		/** Which private incidents this workflow acts on: every private incident (all), those an owning team can see (owning_teams), or none */
		private_incident_scope?: 'all' | 'owning_teams' | 'none';
		/** Which incident modes should this workflow run on? By default, workflows only run on standard incidents, but can also be configured to run on test and retrospective incidents. */
		runs_on_incident_modes: Array<'standard' | 'test' | 'retrospective'>;
		/** Which incidents should the workflow be applied to? */
		runs_on_incidents: 'newly_created' | 'newly_created_and_active';
		/** The shortform used to trigger this workflow (only applicable for manual triggers) */
		shortform?: string;
		/** Skips workflow step upgrades, when the parameters for an existing workflow step change */
		skip_step_upgrades?: boolean;
		/** What state this workflow is in */
		state?: 'active' | 'disabled' | 'draft' | 'error';
		/** Steps that are executed as part of the workflow */
		steps: Array<IncidentIOStepConfigPayloadV2Input>;
	};
};

export type IncidentIOOperationOutputs = {
	'actions.create': IncidentIOActionsCreateResultV3;
	'actions.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'actions.get': IncidentIOActionsShowResultV3;
	'actions.list': IncidentIOActionsListResultV3;
	'actions.replace': IncidentIOActionsUpdateResultV3;
	'alertAttachments.create': IncidentIOAlertAttachmentsCreateResultV2;
	'alertAttachments.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'alertAttachments.list': IncidentIOAlertAttachmentsListResultV2;
	'alertAttributes.create': IncidentIOAlertAttributesCreateResultV2;
	'alertAttributes.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'alertAttributes.get': IncidentIOAlertAttributesShowResultV2;
	'alertAttributes.list': IncidentIOAlertAttributesListResultV2;
	'alertAttributes.replace': IncidentIOAlertAttributesUpdateResultV2;
	'alertEvents.http.create': IncidentIOAlertEventsCreateHTTPResultV2;
	'alertGroupingPreferences.create': IncidentIOAlertGroupingPreferencesCreateResultV3;
	'alertGroupingPreferences.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'alertGroupingPreferences.get': IncidentIOAlertGroupingPreferencesShowResultV3;
	'alertGroupingPreferences.list': IncidentIOAlertGroupingPreferencesListResultV3;
	'alertGroupingPreferences.replace': IncidentIOAlertGroupingPreferencesUpdateResultV3;
	'alertNotes.create': IncidentIOAlertNotesCreateResultV1;
	'alertNotes.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'alertNotes.get': IncidentIOAlertNotesShowResultV1;
	'alertNotes.list': IncidentIOAlertNotesListResultV1;
	'alertNotes.replace': IncidentIOAlertNotesUpdateResultV1;
	'alertRoutes.create': IncidentIOAlertRoutesCreateResultV3;
	'alertRoutes.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'alertRoutes.get': IncidentIOAlertRoutesShowResultV3;
	'alertRoutes.list': IncidentIOAlertRoutesListResultV3;
	'alertRoutes.replace': IncidentIOAlertRoutesUpdateResultV3;
	'alertRules.create': IncidentIOAlertRulesCreateResultV3;
	'alertRules.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'alertRules.get': IncidentIOAlertRulesShowResultV3;
	'alertRules.list': IncidentIOAlertRulesListResultV3;
	'alertRules.replace': IncidentIOAlertRulesUpdateResultV3;
	'alertSources.actions.validate': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'alertSources.create': IncidentIOAlertSourcesCreateResultV2;
	'alertSources.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'alertSources.get': IncidentIOAlertSourcesShowResultV2;
	'alertSources.list': IncidentIOAlertSourcesListResultV2;
	'alertSources.replace': IncidentIOAlertSourcesUpdateResultV2;
	'alertTags.list': IncidentIOAlertsListAlertTagsResultV2;
	'alerts.actionsAddTags.create': IncidentIOAlertsAddTagsResultV2;
	'alerts.actionsRemoveTags.create': IncidentIOAlertsRemoveTagsResultV2;
	'alerts.actionsResolve.create': IncidentIOAlertsResolveResultV2;
	'alerts.actionsSetTags.create': IncidentIOAlertsSetTagsResultV2;
	'alerts.get': IncidentIOAlertsShowResultV2;
	'alerts.list': IncidentIOAlertsListResultV2;
	'announcementRules.create': IncidentIOAnnouncementRulesCreateResultV2;
	'announcementRules.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'announcementRules.get': IncidentIOAnnouncementRulesShowResultV2;
	'announcementRules.list': IncidentIOAnnouncementRulesListResultV2;
	'announcementRules.replace': IncidentIOAnnouncementRulesUpdateResultV2;
	'announcementTemplates.create': IncidentIOAnnouncementTemplatesCreateResultV2;
	'announcementTemplates.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'announcementTemplates.get': IncidentIOAnnouncementTemplatesShowResultV2;
	'announcementTemplates.list': IncidentIOAnnouncementTemplatesListResultV2;
	'announcementTemplates.replace': IncidentIOAnnouncementTemplatesUpdateResultV2;
	'apiKeys.actions.rotate': IncidentIOAPIKeysRotateResultV1;
	'apiKeys.create': IncidentIOAPIKeysCreateResultV1;
	'apiKeys.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'apiKeys.get': IncidentIOAPIKeysShowResultV1;
	'apiKeys.list': IncidentIOAPIKeysListResultV1;
	'apiKeys.replace': IncidentIOAPIKeysUpdateResultV1;
	'apiReference.get': string;
	'auth.getIdentity': IncidentIOUtilitiesIdentityResultV1;
	'callRoutes.allowedCallers.create': IncidentIOCallRoutesCreateAllowedCallerResultV3;
	'callRoutes.allowedCallers.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'callRoutes.allowedCallers.get': IncidentIOCallRoutesShowAllowedCallerResultV3;
	'callRoutes.allowedCallers.list': IncidentIOCallRoutesListAllowedCallersResultV3;
	'callRoutes.allowedCallers.replace': IncidentIOCallRoutesUpdateAllowedCallerResultV3;
	'callRoutes.get': IncidentIOCallRoutesShowResultV3;
	'callRoutes.list': IncidentIOCallRoutesListResultV3;
	'callRoutes.options.create': IncidentIOCallRoutesCreateOptionResultV3;
	'callRoutes.options.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'callRoutes.options.get': IncidentIOCallRoutesShowOptionResultV3;
	'callRoutes.options.list': IncidentIOCallRoutesListOptionsResultV3;
	'callRoutes.options.replace': IncidentIOCallRoutesUpdateOptionResultV3;
	'callRoutes.replace': IncidentIOCallRoutesUpdateResultV3;
	'callSessions.list': IncidentIOCallSessionsListResultV2;
	'callTranscriptEntries.list': IncidentIOCallTranscriptEntriesListResultV2;
	'catalogEntries.actionsBulkArchive.create': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'catalogEntries.actionsBulkUpdate.create': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'catalogEntries.create': IncidentIOCatalogCreateEntryResultV3;
	'catalogEntries.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'catalogEntries.get': IncidentIOCatalogShowEntryResultV3;
	'catalogEntries.list': IncidentIOCatalogListEntriesResultV3;
	'catalogEntries.replace': IncidentIOCatalogUpdateEntryResultV3;
	'catalogResources.list': IncidentIOCatalogListResourcesResultV3;
	'catalogTypes.actionsUpdateSchema.create': IncidentIOCatalogUpdateTypeSchemaResultV3;
	'catalogTypes.create': IncidentIOCatalogCreateTypeResultV3;
	'catalogTypes.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'catalogTypes.get': IncidentIOCatalogShowTypeResultV3;
	'catalogTypes.list': IncidentIOCatalogListTypesResultV3;
	'catalogTypes.replace': IncidentIOCatalogUpdateTypeResultV3;
	'customFieldOptions.create': IncidentIOCustomFieldOptionsCreateResultV1;
	'customFieldOptions.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'customFieldOptions.get': IncidentIOCustomFieldOptionsShowResultV1;
	'customFieldOptions.list': IncidentIOCustomFieldOptionsListResultV1;
	'customFieldOptions.replace': IncidentIOCustomFieldOptionsUpdateResultV1;
	'customFields.create': IncidentIOCustomFieldsCreateResultV2;
	'customFields.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'customFields.get': IncidentIOCustomFieldsShowResultV2;
	'customFields.list': IncidentIOCustomFieldsListResultV2;
	'customFields.replace': IncidentIOCustomFieldsUpdateResultV2;
	'escalationPathTemplates.create': IncidentIOEscalationPathTemplatesCreateResultV3;
	'escalationPathTemplates.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'escalationPathTemplates.get': IncidentIOEscalationPathTemplatesShowResultV3;
	'escalationPathTemplates.list': IncidentIOEscalationPathTemplatesListResultV3;
	'escalationPathTemplates.replace': IncidentIOEscalationPathTemplatesUpdateResultV3;
	'escalationPaths.create': IncidentIOEscalationPathsCreateResultV3;
	'escalationPaths.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'escalationPaths.get': IncidentIOEscalationPathsShowResultV3;
	'escalationPaths.list': IncidentIOEscalationPathsListResultV3;
	'escalationPaths.replace': IncidentIOEscalationPathsUpdateResultV3;
	'escalations.actionsCancel.create': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'escalations.actionsCheckPermissions.create': IncidentIOEscalationsCheckEscalationPermissionsResultV3;
	'escalations.actionsReassign.create': IncidentIOEscalationsReassignEscalationResultV3;
	'escalations.actionsRespond.create': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'escalations.create': IncidentIOEscalationsCreateResultV3;
	'escalations.get': IncidentIOEscalationsShowResultV3;
	'escalations.list': IncidentIOEscalationsListResultV3;
	'followUps.actionsConnectExternalIssue.create': IncidentIOFollowUpsConnectExternalIssueResultV3;
	'followUps.actionsCreateFromLink.create': IncidentIOFollowUpsCreateFromLinkResultV3;
	'followUps.create': IncidentIOFollowUpsCreateResultV3;
	'followUps.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'followUps.get': IncidentIOFollowUpsShowResultV3;
	'followUps.list': IncidentIOFollowUpsListResultV3;
	'followUps.replace': IncidentIOFollowUpsUpdateResultV3;
	'glossaryEntries.actionsUpdateRanks.replace': IncidentIOGlossaryEntriesUpdateRanksResultV2;
	'glossaryEntries.create': IncidentIOGlossaryEntriesCreateResultV2;
	'glossaryEntries.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'glossaryEntries.get': IncidentIOGlossaryEntriesShowResultV2;
	'glossaryEntries.list': IncidentIOGlossaryEntriesListResultV2;
	'glossaryEntries.replace': IncidentIOGlossaryEntriesUpdateResultV2;
	'heartbeat.ping.create': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'heartbeat.ping.get': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'incidentActivityLogEntries.list': IncidentIOIncidentActivityLogEntriesListResultV2;
	'incidentAlerts.actionsTransition.create': IncidentIOAlertsTransitionIncidentAlertResultV2;
	'incidentAlerts.create': IncidentIOAlertsCreateIncidentAlertResultV2;
	'incidentAlerts.list': IncidentIOAlertsListIncidentAlertsResultV2;
	'incidentAttachments.create': IncidentIOIncidentAttachmentsCreateResultV1;
	'incidentAttachments.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'incidentAttachments.list': IncidentIOIncidentAttachmentsListResultV1;
	'incidentForms.create': IncidentIOIncidentFormsCreateResultV3;
	'incidentForms.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'incidentForms.get': IncidentIOIncidentFormsShowResultV3;
	'incidentForms.list': IncidentIOIncidentFormsListResultV3;
	'incidentForms.replace': IncidentIOIncidentFormsUpdateResultV3;
	'incidentMemberships.actions.revoke': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'incidentMemberships.create': IncidentIOIncidentMembershipsCreateResultV1;
	'incidentParticipantWorkloadHours.list': IncidentIOIncidentParticipantWorkloadsListHoursResultV2;
	'incidentParticipantWorkloads.list': IncidentIOIncidentParticipantWorkloadsListResultV2;
	'incidentParticipants.list': IncidentIOIncidentParticipantsListResultV2;
	'incidentRelationships.list': IncidentIOIncidentRelationshipsListResultV1;
	'incidentRoles.create': IncidentIOIncidentRolesCreateResultV2;
	'incidentRoles.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'incidentRoles.get': IncidentIOIncidentRolesShowResultV2;
	'incidentRoles.list': IncidentIOIncidentRolesListResultV2;
	'incidentRoles.replace': IncidentIOIncidentRolesUpdateResultV2;
	'incidentStatuses.create': IncidentIOIncidentStatusesCreateResultV1;
	'incidentStatuses.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'incidentStatuses.get': IncidentIOIncidentStatusesShowResultV1;
	'incidentStatuses.list': IncidentIOIncidentStatusesListResultV1;
	'incidentStatuses.replace': IncidentIOIncidentStatusesUpdateResultV1;
	'incidentTeamMemberships.actions.revoke': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'incidentTeamMemberships.create': IncidentIOIncidentTeamMembershipsCreateResultV1;
	'incidentTemplates.actions.validate': IncidentIOIncidentTemplatesValidateResultV1;
	'incidentTemplates.create': IncidentIOIncidentTemplatesCreateResultV1;
	'incidentTemplates.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'incidentTemplates.get': IncidentIOIncidentTemplatesShowResultV1;
	'incidentTemplates.list': IncidentIOIncidentTemplatesListResultV1;
	'incidentTemplates.replace': IncidentIOIncidentTemplatesUpdateResultV1;
	'incidentTimelineItems.create': IncidentIOIncidentTimelineItemsCreateResultV2;
	'incidentTimelineItems.list': IncidentIOIncidentTimelineItemsListResultV2;
	'incidentTimelineItems.update': IncidentIOIncidentTimelineItemsUpdateResultV2;
	'incidentTimestamps.get': IncidentIOIncidentTimestampsShowResultV2;
	'incidentTimestamps.list': IncidentIOIncidentTimestampsListResultV2;
	'incidentTypes.get': IncidentIOIncidentTypesShowResultV1;
	'incidentTypes.list': IncidentIOIncidentTypesListResultV1;
	'incidentUpdates.create': IncidentIOIncidentUpdatesCreateResultV2;
	'incidentUpdates.list': IncidentIOIncidentUpdatesListResultV2;
	'incidents.actionsConnectExternalIssue.create': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'incidents.actionsEdit.create': IncidentIOIncidentsEditResultV2;
	'incidents.actionsImportPostmortemDocument.create': IncidentIOIncidentsImportPostmortemDocumentResultV2;
	'incidents.create': IncidentIOIncidentsCreateResultV2;
	'incidents.get': IncidentIOIncidentsShowResultV2;
	'incidents.list': IncidentIOIncidentsListResultV2;
	'ipAllowlists.get': IncidentIOIPAllowlistsShowIPAllowlistResultV1;
	'ipAllowlists.replace': IncidentIOIPAllowlistsUpdateIPAllowlistResultV1;
	'ipRanges.list': IncidentIOUtilitiesIPRangesResultV1;
	'maintenanceWindows.create': IncidentIOMaintenanceWindowsCreateResultV1;
	'maintenanceWindows.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'maintenanceWindows.get': IncidentIOMaintenanceWindowsShowResultV1;
	'maintenanceWindows.list': IncidentIOMaintenanceWindowsListResultV1;
	'maintenanceWindows.replace': IncidentIOMaintenanceWindowsUpdateResultV1;
	'managedResources.create': IncidentIOManagedResourcesCreateManagedResourceResultV2;
	'onCallNotificationPauses.get': IncidentIOOnCallNotificationPausesShowResultV2;
	'onCallNotificationPauses.list': IncidentIOOnCallNotificationPausesListResultV2;
	'payConfigs.create': IncidentIOPayConfigsCreateResultV2;
	'payConfigs.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'payConfigs.get': IncidentIOPayConfigsShowResultV2;
	'payConfigs.list': IncidentIOPayConfigsListResultV2;
	'payConfigs.oneOffRules.create': IncidentIOPayConfigsCreateOneOffRuleResultV2;
	'payConfigs.oneOffRules.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'payConfigs.oneOffRules.get': IncidentIOPayConfigsShowOneOffRuleResultV2;
	'payConfigs.oneOffRules.list': IncidentIOPayConfigsListOneOffRulesResultV2;
	'payConfigs.oneOffRules.replace': IncidentIOPayConfigsUpdateOneOffRuleResultV2;
	'payConfigs.replace': IncidentIOPayConfigsUpdateResultV2;
	'payConfigs.weeklyRules.create': IncidentIOPayConfigsCreateWeeklyRuleResultV2;
	'payConfigs.weeklyRules.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'payConfigs.weeklyRules.get': IncidentIOPayConfigsShowWeeklyRuleResultV2;
	'payConfigs.weeklyRules.list': IncidentIOPayConfigsListWeeklyRulesResultV2;
	'payConfigs.weeklyRules.replace': IncidentIOPayConfigsUpdateWeeklyRuleResultV2;
	'payReports.actions.publish': IncidentIOPayReportsPublishResultV2;
	'payReports.actionsUnpublish.create': IncidentIOPayReportsUnpublishResultV2;
	'payReports.create': IncidentIOPayReportsCreateResultV2;
	'payReports.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'payReports.download.get': FileOutput;
	'payReports.get': IncidentIOPayReportsShowResultV2;
	'payReports.list': IncidentIOPayReportsListResultV2;
	'policies.create': IncidentIOPoliciesCreateResultV2;
	'policies.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'policies.get': IncidentIOPoliciesShowResultV2;
	'policies.list': IncidentIOPoliciesListResultV2;
	'policies.replace': IncidentIOPoliciesUpdateResultV2;
	'policyFindings.actions.restore': IncidentIOPolicyFindingsRestoreResultV2;
	'policyFindings.actionsDismiss.create': IncidentIOPolicyFindingsDismissResultV2;
	'policyFindings.get': IncidentIOPolicyFindingsShowResultV2;
	'policyFindings.list': IncidentIOPolicyFindingsListResultV2;
	'postmortemDocuments.actionsAttach.create': IncidentIOPostmortemDocumentsAttachResultV1;
	'postmortemDocuments.content.get': IncidentIOPostmortemDocumentsShowContentResultV1;
	'postmortemDocuments.get': IncidentIOPostmortemDocumentsShowResultV1;
	'postmortemDocuments.list': IncidentIOPostmortemDocumentsListResultV1;
	'postmortemDocuments.replace': IncidentIOPostmortemDocumentsUpdateStatusResultV1;
	'scheduleEntries.list': IncidentIOSchedulesListScheduleEntriesResultV2;
	'scheduleOverrides.create': IncidentIOSchedulesCreateOverrideResultV2;
	'scheduleOverrides.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'scheduleOverrides.get': IncidentIOSchedulesShowOverrideResultV2;
	'scheduleOverrides.list': IncidentIOSchedulesListOverridesResultV2;
	'scheduleOverrides.replace': IncidentIOSchedulesUpdateOverrideResultV2;
	'scheduleSyncTargets.create': IncidentIOScheduleSyncTargetsCreateResultV2;
	'scheduleSyncTargets.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'scheduleSyncTargets.get': IncidentIOScheduleSyncTargetsShowResultV2;
	'scheduleSyncTargets.list': IncidentIOScheduleSyncTargetsListResultV2;
	'scheduleSyncTargets.replace': IncidentIOScheduleSyncTargetsUpdateResultV2;
	'schedules.actionsPreviewEntries.create': IncidentIOSchedulesPreviewScheduleEntriesResultV2;
	'schedules.create': IncidentIOSchedulesCreateResultV2;
	'schedules.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'schedules.get': IncidentIOSchedulesShowResultV2;
	'schedules.list': IncidentIOSchedulesListResultV2;
	'schedules.replace': IncidentIOSchedulesUpdateResultV2;
	'schedules.replicas.create': IncidentIOSchedulesCreateScheduleReplicaResultV2;
	'schedules.replicas.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'schedules.replicas.get': IncidentIOSchedulesShowScheduleReplicaResultV2;
	'schedules.replicas.list': IncidentIOSchedulesListScheduleReplicasResultV2;
	'schedules.syncRules.create': IncidentIOSchedulesCreateScheduleSyncRuleResultV2;
	'schedules.syncRules.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'schedules.syncRules.get': IncidentIOSchedulesShowScheduleSyncRuleResultV2;
	'schedules.syncRules.list': IncidentIOSchedulesListScheduleSyncRulesResultV2;
	'schedules.syncRules.replace': IncidentIOSchedulesUpdateScheduleSyncRuleResultV2;
	'secrets.actions.rotate': IncidentIOSecretsRotateResultV2;
	'secrets.create': IncidentIOSecretsCreateResultV2;
	'secrets.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'secrets.get': IncidentIOSecretsShowResultV2;
	'secrets.list': IncidentIOSecretsListResultV2;
	'secrets.replace': IncidentIOSecretsUpdateResultV2;
	'severities.create': IncidentIOSeveritiesCreateResultV1;
	'severities.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'severities.get': IncidentIOSeveritiesShowResultV1;
	'severities.list': IncidentIOSeveritiesListResultV1;
	'severities.replace': IncidentIOSeveritiesUpdateResultV1;
	'statusPageComponents.create': IncidentIOStatusPageComponentsCreateResultV2;
	'statusPageComponents.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'statusPageComponents.get': IncidentIOStatusPageComponentsShowResultV2;
	'statusPageComponents.list': IncidentIOStatusPageComponentsListResultV2;
	'statusPageComponents.replace': IncidentIOStatusPageComponentsUpdateResultV2;
	'statusPageIncidentUpdates.create': IncidentIOStatusPagesCreateStatusPageIncidentUpdateResultV2;
	'statusPageIncidents.create': IncidentIOStatusPagesCreateStatusPageIncidentResultV2;
	'statusPageIncidents.get': IncidentIOStatusPagesShowStatusPageIncidentResultV2;
	'statusPageIncidents.list': IncidentIOStatusPagesListStatusPageIncidentsResultV2;
	'statusPageIncidents.replace': IncidentIOStatusPagesUpdateStatusPageIncidentResultV2;
	'statusPageMaintenanceUpdates.create': IncidentIOStatusPagesCreateStatusPageMaintenanceUpdateResultV2;
	'statusPageMaintenances.create': IncidentIOStatusPagesCreateStatusPageMaintenanceResultV2;
	'statusPageMaintenances.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'statusPageMaintenances.get': IncidentIOStatusPagesShowStatusPageMaintenanceResultV2;
	'statusPageMaintenances.list': IncidentIOStatusPagesListStatusPageMaintenancesResultV2;
	'statusPageMaintenances.replace': IncidentIOStatusPagesUpdateStatusPageMaintenanceResultV2;
	'statusPageRetrospectiveIncidents.create': IncidentIOStatusPagesCreateStatusPageRetrospectiveIncidentResultV2;
	'statusPageStructures.get': IncidentIOStatusPagesShowStatusPageStructureResultV2;
	'statusPages.componentsAvailability.get': IncidentIOStatusPagesShowStatusPageComponentAvailabilityResultV2;
	'statusPages.customers.get': IncidentIOStatusPagesShowStatusPageCustomerPageResultV2;
	'statusPages.get': IncidentIOStatusPagesShowStatusPageResultV2;
	'statusPages.incidentsResponseIncidents.get': IncidentIOStatusPagesListResponseIncidentsResultV1;
	'statusPages.list': IncidentIOStatusPagesListStatusPagesResultV2;
	'teamGroupingPreferences.create': IncidentIOTeamGroupingPreferencesCreateResultV3;
	'teamGroupingPreferences.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'teamGroupingPreferences.get': IncidentIOTeamGroupingPreferencesShowResultV3;
	'teamGroupingPreferences.list': IncidentIOTeamGroupingPreferencesListResultV3;
	'teamGroupingPreferences.replace': IncidentIOTeamGroupingPreferencesUpdateResultV3;
	'teams.get': IncidentIOTeamsShowResultV3;
	'teams.list': IncidentIOTeamsListResultV3;
	'telemetry.dataSources.replace': IncidentIOTelemetryUpdateDataSourceResultV2;
	'users.actionsRevokeSessions.create': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': IncidentIOUsersShowResultV2;
	'users.list': IncidentIOUsersListResultV2;
	'users.notificationMethods.get': IncidentIOUsersListNotificationMethodsResultV2;
	'users.notificationRules.get': IncidentIOUsersListNotificationRulesResultV2;
	'users.pagingProvider.create': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'users.pagingProvider.get': IncidentIOUsersShowPagingProviderResultV2;
	'workflowRuns.get': IncidentIOWorkflowRunsShowResultV2;
	'workflowRuns.list': IncidentIOWorkflowRunsListResultV2;
	'workflows.create': IncidentIOWorkflowsCreateWorkflowResultV2;
	'workflows.delete': {
		/** incident.io accepted the call; it answered with no body. */
		success: true;
	};
	'workflows.get': IncidentIOWorkflowsShowWorkflowResultV2;
	'workflows.list': IncidentIOWorkflowsListWorkflowsResultV2;
	'workflows.replace': IncidentIOWorkflowsUpdateWorkflowResultV2;
};
