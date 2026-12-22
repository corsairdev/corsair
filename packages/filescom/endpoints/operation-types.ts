// Generated from Files.com's OpenAPI spec (https://app.files.com/api/rest/v1/swagger_doc.json,
// fetched 2026-12-08); filescom-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput } from 'corsair/http';

export type FilesComJsonValue =
	| null
	| boolean
	| number
	| string
	| FilesComJsonValue[]
	| { [key: string]: FilesComJsonValue | undefined };

export const FILESCOM_OPERATION_IDS = [
	'actionLogs.list',
	'actionNotificationExportResults.list',
	'actionNotificationExports.create',
	'actionNotificationExports.get',
	'aiAssistantPersonalities.create',
	'aiAssistantPersonalities.delete',
	'aiAssistantPersonalities.get',
	'aiAssistantPersonalities.list',
	'aiAssistantPersonalities.update',
	'aiTasks.create',
	'aiTasks.delete',
	'aiTasks.get',
	'aiTasks.list',
	'aiTasks.manualRun',
	'aiTasks.update',
	'apiKeys.create',
	'apiKeys.delete',
	'apiKeys.deleteCurrent',
	'apiKeys.get',
	'apiKeys.getCurrent',
	'apiKeys.list',
	'apiKeys.update',
	'apiKeys.updateCurrent',
	'apiRequestLogs.list',
	'applicationConnections.create',
	'applicationConnections.delete',
	'applicationConnections.get',
	'applicationConnections.list',
	'applicationConnections.update',
	'apps.list',
	'as2IncomingMessages.get',
	'as2IncomingMessages.list',
	'as2IncomingMessages.replay.create',
	'as2OutgoingMessages.list',
	'as2Partners.create',
	'as2Partners.delete',
	'as2Partners.get',
	'as2Partners.list',
	'as2Partners.update',
	'as2Stations.create',
	'as2Stations.delete',
	'as2Stations.get',
	'as2Stations.list',
	'as2Stations.update',
	'automationLogs.list',
	'automationRuns.cancel.create',
	'automationRuns.get',
	'automationRuns.list',
	'automationRuns.node.get',
	'automationRuns.rerun.create',
	'automationVersions.get',
	'automationVersions.list',
	'automationVersions.restore.create',
	'automations.applicationActions.list',
	'automations.applications.list',
	'automations.authoringSchema.get',
	'automations.create',
	'automations.delete',
	'automations.get',
	'automations.list',
	'automations.manualRun',
	'automations.update',
	'automations.upgrade.create',
	'bandwidthSnapshots.list',
	'behaviors.create',
	'behaviors.delete',
	'behaviors.folders.list',
	'behaviors.get',
	'behaviors.list',
	'behaviors.update',
	'behaviors.webhookTest.create',
	'bundleActions.list',
	'bundleDownloads.list',
	'bundleNotifications.create',
	'bundleNotifications.delete',
	'bundleNotifications.get',
	'bundleNotifications.list',
	'bundleNotifications.update',
	'bundleRecipients.create',
	'bundleRecipients.list',
	'bundleRegistrations.list',
	'bundles.create',
	'bundles.delete',
	'bundles.get',
	'bundles.list',
	'bundles.paths.update',
	'bundles.share.create',
	'bundles.update',
	'certificates.activate.create',
	'certificates.create',
	'certificates.deactivate.create',
	'certificates.delete',
	'certificates.get',
	'certificates.list',
	'certificates.replaceWithFilesCertificate.create',
	'certificates.update',
	'chatSessions.get',
	'chatSessions.list',
	'childSiteManagementPolicies.create',
	'childSiteManagementPolicies.delete',
	'childSiteManagementPolicies.get',
	'childSiteManagementPolicies.list',
	'childSiteManagementPolicies.update',
	'clickwraps.create',
	'clickwraps.delete',
	'clickwraps.get',
	'clickwraps.list',
	'clickwraps.update',
	'customDomains.allocateIps.create',
	'customDomains.create',
	'customDomains.delete',
	'customDomains.get',
	'customDomains.list',
	'customDomains.update',
	'databaseDestinations.create',
	'databaseDestinations.delete',
	'databaseDestinations.get',
	'databaseDestinations.list',
	'databaseDestinations.update',
	'desktopConfigurationProfiles.create',
	'desktopConfigurationProfiles.delete',
	'desktopConfigurationProfiles.get',
	'desktopConfigurationProfiles.list',
	'desktopConfigurationProfiles.update',
	'dnsRecords.get',
	'emailIncomingMessages.list',
	'emailLogs.list',
	'eventChannels.create',
	'eventChannels.delete',
	'eventChannels.get',
	'eventChannels.list',
	'eventChannels.update',
	'eventDeliveryAttempts.get',
	'eventDeliveryAttempts.list',
	'eventRecords.get',
	'eventRecords.list',
	'eventSubscriptions.create',
	'eventSubscriptions.delete',
	'eventSubscriptions.get',
	'eventSubscriptions.list',
	'eventSubscriptions.update',
	'eventTargets.create',
	'eventTargets.delete',
	'eventTargets.get',
	'eventTargets.list',
	'eventTargets.update',
	'exavaultApiRequestLogs.list',
	'expectationEvaluations.get',
	'expectationEvaluations.list',
	'expectationIncidents.acknowledge.create',
	'expectationIncidents.get',
	'expectationIncidents.list',
	'expectationIncidents.resolve.create',
	'expectationIncidents.snooze.create',
	'expectations.create',
	'expectations.delete',
	'expectations.get',
	'expectations.list',
	'expectations.triggerEvaluation',
	'expectations.update',
	'externalEvents.create',
	'externalEvents.get',
	'externalEvents.list',
	'fileActions.beginUpload',
	'fileActions.copy.create',
	'fileActions.delete.create',
	'fileActions.gpgDecrypt.create',
	'fileActions.gpgEncrypt.create',
	'fileActions.metadata.get',
	'fileActions.move.create',
	'fileActions.transform.create',
	'fileActions.unzip.create',
	'fileActions.zip.create',
	'fileActions.zipList',
	'fileCommentReactions.create',
	'fileCommentReactions.delete',
	'fileComments.create',
	'fileComments.delete',
	'fileComments.files.list',
	'fileComments.update',
	'fileMigrationLogs.list',
	'fileMigrations.get',
	'files.delete',
	'files.getDownload',
	'files.updateMetadata',
	'files.upload',
	'folders.create',
	'folders.list',
	'formFieldSets.create',
	'formFieldSets.delete',
	'formFieldSets.get',
	'formFieldSets.list',
	'formFieldSets.update',
	'ftpActionLogs.list',
	'gpgKeys.create',
	'gpgKeys.delete',
	'gpgKeys.get',
	'gpgKeys.list',
	'gpgKeys.update',
	'groupUsers.create',
	'groupUsers.delete',
	'groupUsers.list',
	'groupUsers.update',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.list',
	'groups.update',
	'history.files.list',
	'history.folders.list',
	'history.list',
	'history.login.list',
	'history.users.list',
	'historyExportResults.list',
	'historyExports.create',
	'historyExports.get',
	'holidayCalendars.create',
	'holidayCalendars.delete',
	'holidayCalendars.get',
	'holidayCalendars.list',
	'holidayCalendars.update',
	'holidayRegions.supported.list',
	'inboundS3Logs.list',
	'inboxRecipients.create',
	'inboxRecipients.list',
	'inboxRegistrations.list',
	'inboxUploads.list',
	'integrationCentricProfiles.create',
	'integrationCentricProfiles.delete',
	'integrationCentricProfiles.get',
	'integrationCentricProfiles.list',
	'integrationCentricProfiles.update',
	'invoices.get',
	'invoices.list',
	'ipAddresses.exavaultReserved.list',
	'ipAddresses.list',
	'ipAddresses.reserved.list',
	'ipAddresses.smartfileReserved.list',
	'keyLifecycleRules.create',
	'keyLifecycleRules.delete',
	'keyLifecycleRules.get',
	'keyLifecycleRules.list',
	'keyLifecycleRules.update',
	'locks.create',
	'locks.delete',
	'locks.list',
	'metadataCategories.create',
	'metadataCategories.delete',
	'metadataCategories.get',
	'metadataCategories.list',
	'metadataCategories.listByPath.list',
	'metadataCategories.update',
	'notifications.create',
	'notifications.delete',
	'notifications.get',
	'notifications.list',
	'notifications.update',
	'outboundConnectionLogs.list',
	'partnerChannelTemplates.create',
	'partnerChannelTemplates.delete',
	'partnerChannelTemplates.get',
	'partnerChannelTemplates.list',
	'partnerChannelTemplates.update',
	'partnerChannels.create',
	'partnerChannels.delete',
	'partnerChannels.get',
	'partnerChannels.list',
	'partnerChannels.update',
	'partnerSiteRequests.approve.create',
	'partnerSiteRequests.create',
	'partnerSiteRequests.delete',
	'partnerSiteRequests.findByPairingKey.get',
	'partnerSiteRequests.list',
	'partnerSiteRequests.reject.create',
	'partnerSites.delete',
	'partners.create',
	'partners.delete',
	'partners.get',
	'partners.list',
	'partners.update',
	'payments.get',
	'payments.list',
	'pendingWorkEvents.get',
	'pendingWorkEvents.list',
	'permissions.create',
	'permissions.delete',
	'permissions.list',
	'publicHostingRequestLogs.list',
	'publicKeys.create',
	'publicKeys.delete',
	'publicKeys.get',
	'publicKeys.list',
	'publicKeys.update',
	'remoteBandwidthSnapshots.list',
	'remoteMountBackends.create',
	'remoteMountBackends.delete',
	'remoteMountBackends.get',
	'remoteMountBackends.list',
	'remoteMountBackends.resetStatus',
	'remoteMountBackends.update',
	'remoteServerCredentials.create',
	'remoteServerCredentials.delete',
	'remoteServerCredentials.get',
	'remoteServerCredentials.list',
	'remoteServerCredentials.update',
	'remoteServers.agentNodes.list',
	'remoteServers.agentPushUpdate.create',
	'remoteServers.configurationFile.get',
	'remoteServers.create',
	'remoteServers.delete',
	'remoteServers.get',
	'remoteServers.list',
	'remoteServers.update',
	'requests.create',
	'requests.delete',
	'requests.folders.list',
	'requests.list',
	'restores.create',
	'restores.list',
	'scheduledExports.create',
	'scheduledExports.delete',
	'scheduledExports.get',
	'scheduledExports.list',
	'scheduledExports.update',
	'schedules.create',
	'schedules.delete',
	'schedules.get',
	'schedules.list',
	'schedules.update',
	'scimLogs.get',
	'scimLogs.list',
	'secrets.create',
	'secrets.delete',
	'secrets.get',
	'secrets.list',
	'secrets.update',
	'settingsChanges.list',
	'sftpActionLogs.list',
	'sftpHostKeys.create',
	'sftpHostKeys.delete',
	'sftpHostKeys.get',
	'sftpHostKeys.list',
	'sftpHostKeys.update',
	'shareGroups.create',
	'shareGroups.delete',
	'shareGroups.get',
	'shareGroups.list',
	'shareGroups.update',
	'sharedWorkflows.get',
	'sharedWorkflows.list',
	'sharedWorkflows.runWorkflow.create',
	'sharedWorkflows.runs.get',
	'siemHttpDestinationEvents.get',
	'siemHttpDestinationEvents.list',
	'siemHttpDestinations.create',
	'siemHttpDestinations.delete',
	'siemHttpDestinations.get',
	'siemHttpDestinations.list',
	'siemHttpDestinations.sendTestEntry',
	'siemHttpDestinations.update',
	'site.extendAutomationMigrationWindow.create',
	'site.get',
	'site.update',
	'site.usage.get',
	'siteSubdomainRedirects.delete',
	'siteSubdomainRedirects.get',
	'siteSubdomainRedirects.list',
	'snapshots.create',
	'snapshots.delete',
	'snapshots.finalize.create',
	'snapshots.get',
	'snapshots.list',
	'snapshots.update',
	'ssoEvents.get',
	'ssoEvents.list',
	'ssoStrategies.get',
	'ssoStrategies.list',
	'ssoStrategies.sync.create',
	'styles.delete',
	'styles.get',
	'styles.update',
	'syncLogs.list',
	'syncRuns.get',
	'syncRuns.list',
	'syncs.create',
	'syncs.delete',
	'syncs.dryRun.create',
	'syncs.get',
	'syncs.list',
	'syncs.manualRun',
	'syncs.update',
	'usageDailySnapshots.list',
	'usageSnapshots.list',
	'userAdditionalEmailRecipients.create',
	'userAdditionalEmailRecipients.delete',
	'userAdditionalEmailRecipients.get',
	'userAdditionalEmailRecipients.list',
	'userAdditionalEmailRecipients.update',
	'userCipherUses.list',
	'userLifecycleRules.create',
	'userLifecycleRules.delete',
	'userLifecycleRules.get',
	'userLifecycleRules.list',
	'userLifecycleRules.update',
	'userRequests.create',
	'userRequests.delete',
	'userRequests.get',
	'userRequests.list',
	'userSecurityEvents.get',
	'userSecurityEvents.list',
	'userSftpClientUses.list',
	'users.create',
	'users.delete',
	'users.get',
	'users.list',
	'users.resendWelcomeEmail',
	'users.resetTwoFactor',
	'users.unlock.create',
	'users.update',
	'webDavActionLogs.list',
	'webhookTests.create',
	'workspaces.create',
	'workspaces.delete',
	'workspaces.get',
	'workspaces.list',
	'workspaces.update',
] as const;

export type FilesComOperationId = (typeof FILESCOM_OPERATION_IDS)[number];

/** AccountLineItemEntity model */
export type FilesComAccountLineItemEntity = {
	/** Line item Id */
	id?: number | null;
	/** Line item amount */
	amount?: string | null;
	/** Line item balance */
	balance?: string | null;
	/** Line item created at */
	created_at?: string | null;
	/** Line item currency */
	currency?: string | null;
	/** Line item download uri */
	download_uri?: string | null;
	/** Associated invoice line items */
	invoice_line_items?: Array<FilesComInvoiceLineItemEntity> | null;
	/** Line item payment method */
	method?: string | null;
	/** Associated payment line items */
	payment_line_items?: Array<FilesComPaymentLineItemEntity> | null;
	/** Date/time payment was reversed if applicable */
	payment_reversed_at?: string | null;
	/** Type of payment if applicable */
	payment_type?: string | null;
	/** Site name this line item is for */
	site_name?: string | null;
	/** Type of line item, either payment or invoice */
	type?: string | null;
};

/** ActionEntity model */
export type FilesComActionEntity = {
	/** Action ID */
	id?: number | null;
	/** Path */
	path?: string | null;
	/** Action occurrence date/time */
	when?: string | null;
	/** The destination path for this action, if applicable */
	destination?: string | null;
	/** Friendly displayed output */
	display?: string | null;
	/** IP Address that performed this action */
	ip?: string | null;
	/** The source path for this action, if applicable */
	source?: string | null;
	/** Targets */
	targets?: Record<string, FilesComJsonValue> | null;
	/** User ID */
	user_id?: number | null;
	/** Username */
	username?: string | null;
	/** true if this change was performed by a user on a parent site. */
	user_is_from_parent_site?: boolean | null;
	/** Type of action */
	action?: string | null;
	/** Failure type. If action was a user login or session failure, why did it fail? */
	failure_type?: string | null;
	/** Interface on which this action occurred. */
	interface?: string | null;
};

/** ActionLogEntity model */
export type FilesComActionLogEntity = {
	/** The type of action performed */
	action?: string | null;
	/** Time the action was performed */
	created_at?: string | null;
	/** Destination path, for moves and copies */
	destination?: string | null;
	/** Failure type, if applicable */
	failure_type?: string | null;
	/** Folder involved in the action */
	folder?: string | null;
	/** Interface used to perform the action */
	interface?: string | null;
	/** IP address from which the action was performed */
	ip?: string | null;
	/** File or Folder ID associated with the action */
	metadata_dm_id?: number | null;
	/** Parent File or Folder ID associated with the action */
	parent_metadata_dm_id?: number | null;
	/** File path */
	path?: string | null;
	/** Site ID where the action took place */
	site_id?: number | null;
	/** Source path, for moves and copies */
	src?: string | null;
	/** User ID who performed the action */
	user_id?: number | null;
	/** Username who performed the action */
	username?: string | null;
};

/** ActionNotificationExportEntity model */
export type FilesComActionNotificationExportEntity = {
	/** History Export ID */
	id?: number | null;
	/** Workspace whose logs are exported. Set to `0` for the default workspace. A null value means a site-wide export. */
	workspace_id?: number | null;
	/** Version of the underlying records for the export. */
	export_version?: string | null;
	/** Start date/time of export range. */
	start_at?: string | null;
	/** End date/time of export range. */
	end_at?: string | null;
	/** Status of export. Valid values: `building`, `ready`, or `failed` */
	status?: string | null;
	/** Return notifications that were triggered by actions on this specific path. */
	query_path?: string | null;
	/** Return notifications that were triggered by actions in this folder. */
	query_folder?: string | null;
	/** Error message associated with the request, if any. */
	query_message?: string | null;
	/** The HTTP request method used by the webhook. */
	query_request_method?: string | null;
	/** The target webhook URL. */
	query_request_url?: string | null;
	/** The HTTP status returned from the server in response to the webhook request. */
	query_status?: string | null;
	/** true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise. */
	query_success?: boolean | null;
	/** If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV. */
	results_url?: string | null;
};

/** ActionNotificationExportResultEntity model */
export type FilesComActionNotificationExportResultEntity = {
	/** Notification ID */
	id?: number | null;
	/** When the notification was sent. */
	created_at?: number | null;
	/** HTTP status code returned in the webhook response. */
	status?: number | null;
	/** A message indicating the overall status of the webhook notification. */
	message?: string | null;
	/** `true` if the webhook succeeded by receiving a 200 or 204 response. */
	success?: boolean | null;
	/** A JSON-encoded string with headers that were sent with the webhook. */
	request_headers?: string | null;
	/** The HTTP verb used to perform the webhook. */
	request_method?: string | null;
	/** The webhook request URL. */
	request_url?: string | null;
	/** The path to the actual file that triggered this notification. */
	path?: string | null;
	/** The folder associated with the triggering action for this notification. */
	folder?: string | null;
};

export type FilesComAgentNodeConnectionEntity = {
	/** How the Agent process uses this proxy connection */
	mode?: string | null;
	/** Whether this connection was observed recently and has not disconnected */
	status?: string | null;
	/** Most recent successful observation for this connection */
	last_seen_at?: string | null;
};

/** AgentNodeEntity model */
export type FilesComAgentNodeEntity = {
	/** Stable Agent installation ID */
	node_id?: string | null;
	/** Customer-configured Agent node name */
	name?: string | null;
	/** Hostname reported by the Agent */
	hostname?: string | null;
	/** Configured traffic preference */
	availability_role?: string | null;
	/** Whether this node currently has an available Agent instance */
	status?: string | null;
	/** Whether this node is the current default route for new unscoped work */
	is_default?: boolean | null;
	/** Whether the proxy recently validated a direct connection to this Agent node. False means direct transfers are enabled but not currently available; null means disabled or unsupported. */
	direct_transfer_available?: boolean | null;
	/** Most recent successful node observation */
	last_seen_at?: string | null;
	/** Current Agent processes for this node */
	instances?: Array<FilesComAgentNodeInstanceEntity> | null;
};

export type FilesComAgentNodeInstanceEntity = {
	/** Ephemeral ID for this running Agent process */
	instance_id?: string | null;
	/** Role of this process during an Agent update */
	process_state?: string | null;
	/** Whether this process has an available proxy connection */
	status?: string | null;
	/** Whether this process receives new unscoped work for its node */
	is_default?: boolean | null;
	/** Agent version reported by this process */
	agent_version?: string | null;
	/** Most recent successful observation for this process */
	last_seen_at?: string | null;
	/** Proxy connections observed for this process */
	connections?: Array<FilesComAgentNodeConnectionEntity> | null;
};

/** AgentPushUpdateEntity model */
export type FilesComAgentPushUpdateEntity = {
	/** Pushed agent version */
	version?: string | null;
	/** Update accepted or reason */
	message?: string | null;
	/** Installed agent version */
	current_version?: string | null;
	/** Pending agent version or null */
	pending_version?: string | null;
	/** Last error message or null */
	last_error?: string | null;
	/** Error code */
	error?: string | null;
};

/** AiAssistantPersonalityEntity model */
export type FilesComAiAssistantPersonalityEntity = {
	/** AI Assistant Personality ID. */
	id?: number | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** AI Assistant Personality name. */
	name?: string | null;
	/** System prompt injected into the in-app AI Assistant. */
	system_prompt?: string | null;
	/** Whether this personality is the default personality for the Workspace. */
	use_by_default?: boolean | null;
	/** If true, this default-workspace personality can apply to users in all workspaces. */
	apply_to_all_workspaces?: boolean | null;
	/** Creation time. */
	created_at?: string | null;
	/** Last update time. */
	updated_at?: string | null;
};

/** AiTaskEntity model */
export type FilesComAiTaskEntity = {
	/** AI Task ID. */
	id?: number | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** AI Task name. */
	name?: string | null;
	/** AI Task description. */
	description?: string | null;
	/** Prompt sent when this AI Task is invoked. */
	prompt?: string | null;
	/** Permissions used by the internal API key for this AI Task. Valid values are `full` and `files_only`. */
	permission_set?: string | null;
	/** Path scope used for action-triggered AI Tasks. */
	path?: string | null;
	/** Source glob used with `path` for action-triggered AI Tasks. */
	source?: string | null;
	/** If true, this AI Task will not run. */
	disabled?: boolean | null;
	/** How this AI Task is triggered. */
	trigger?: string | null;
	/** If trigger is `action`, the file action types that invoke this AI Task. Valid actions are create, copy, move, archived_delete, update, read, destroy. */
	trigger_actions?: Array<string> | null;
	/** If trigger is `daily`, this specifies how often to run the AI Task. */
	interval?: string | null;
	/** If trigger is `daily`, this selects the day number inside the chosen interval. */
	recurring_day?: number | null;
	/** If trigger is `daily`, this selects one or more day numbers inside a `week`, `month`, `quarter`, or `year` interval. */
	recurring_days?: Array<number> | null;
	/** If trigger is `custom_schedule`, the reusable Schedule used instead of the AI Task's schedule fields. */
	schedule_id?: number | null;
	/** If trigger is `custom_schedule`, the 0-based weekdays used by the schedule. */
	schedule_days_of_week?: Array<number> | null;
	/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
	schedule_interval_minutes?: number | null;
	/** Times of day in HH:MM format for the AI Task schedule. */
	schedule_times_of_day?: Array<string> | null;
	/** Time zone used by the AI Task schedule. */
	schedule_time_zone?: string | null;
	/** Optional holiday region used by the AI Task schedule. */
	holiday_region?: string | null;
	/** Human-readable schedule description. */
	human_readable_schedule?: string | null;
	/** Most recent successful invocation time. */
	last_run_at?: string | null;
	/** Master User ID used for AI Task invocations. */
	master_admin_user_id?: number | null;
	/** Creation time. */
	created_at?: string | null;
	/** Last update time. */
	updated_at?: string | null;
};

/** ApiKeyEntity model */
export type FilesComApiKeyEntity = {
	/** API Key ID */
	id?: number | null;
	/** Unique label that describes this API key. Useful for external systems where you may have API keys from multiple accounts and want a human-readable label for each key. */
	descriptive_label?: string | null;
	/** User-supplied description of API key. */
	description?: string | null;
	/** Time which API Key was created */
	created_at?: string | null;
	/** API Key expiration date */
	expires_at?: string | null;
	/** API Key actual key string */
	key?: string | null;
	/** If `true`, this API key will be usable with AWS-compatible endpoints, such as our Inbound S3-compatible endpoint. */
	aws_style_credentials?: boolean | null;
	/** AWS Access Key ID to use with AWS-compatible endpoints, such as our Inbound S3-compatible endpoint. */
	aws_access_key_id?: string | null;
	/** AWS Secret Key to use with AWS-compatible endpoints, such as our Inbound S3-compatible endpoint. */
	aws_secret_key?: string | null;
	/** API Key last used - note this value is only updated once per 3 hour period, so the 'actual' time of last use may be up to 3 hours later than this timestamp. */
	last_use_at?: string | null;
	/** Internal name for the API Key. For your use. */
	name?: string | null;
	/** Permissions for this API Key. Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations). Keys with the `mobile_app` permission set can only perform the functions provided by our Mobile App (File and Share… */
	permission_set?: string | null;
	/** If this API key represents a Desktop app, what platform was it created on? */
	platform?: string | null;
	/** Site ID */
	site_id?: number | null;
	/** Site Name */
	site_name?: string | null;
	/** URL for API host. */
	url?: string | null;
	/** User ID for the owner of this API Key. May be blank for Site-wide API Keys. */
	user_id?: number | null;
	/** Workspace ID for this API Key. `0` means the default workspace. */
	workspace_id?: number | null;
};

/** ApiRequestLogEntity model */
export type FilesComApiRequestLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** API Key ID, if applicable */
	api_key_id?: number | null;
	/** API Key Prefix, if applicable */
	api_key_prefix?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Username */
	username?: string | null;
	/** true if this change was performed by a user on a parent site. */
	user_is_from_parent_site?: boolean | null;
	/** API Interface */
	interface?: string | null;
	/** HTTP Method */
	request_method?: string | null;
	/** Request path */
	request_path?: string | null;
	/** IP of requesting client */
	request_ip?: string | null;
	/** Hostname the request was sent to */
	request_host?: string | null;
	/** Unique Id of the Request */
	request_id?: string | null;
	/** Name of API Endpoint */
	api_name?: string | null;
	/** User-Agent */
	user_agent?: string | null;
	/** Error type, if applicable */
	error_type?: string | null;
	/** Error message, if applicable */
	error_message?: string | null;
	/** HTTP Response Code */
	response_code?: number | null;
	/** `false` if HTTP Response Code is 4xx or 5xx */
	success?: boolean | null;
	/** Duration (in milliseconds) */
	duration_ms?: number | null;
	/** User ID of Site Admin user impersonating this user via a Read-Only session. */
	impersonator_user_id?: number | null;
	/** Start Time of Action */
	created_at?: string | null;
};

/** AppEntity model */
export type FilesComAppEntity = {
	/** The type of the App */
	app_type?: string | null;
	/** Collection of named links to documentation */
	documentation_links?: Record<string, FilesComJsonValue> | null;
	/** Long description for the in-App landing page */
	extended_description?: string | null;
	/** Long form description of the App */
	extended_description_for_marketing_site?: string | null;
	/** Link to external homepage */
	external_homepage_url?: string | null;
	/** Is featured on the App listing? */
	featured?: boolean | null;
	/** Associated Folder Behavior type, if any */
	folder_behavior_type?: string | null;
	/** App icon */
	icon_url?: string | null;
	/** Logo thumbnail for the App */
	logo_thumbnail_url?: string | null;
	/** Full size logo for the App */
	logo_url?: string | null;
	/** Marketing introdution of the App */
	marketing_intro?: string | null;
	/** Marketing video page */
	marketing_youtube_url?: string | null;
	/** Name of the App */
	name?: string | null;
	/** Package manager install command */
	package_manager_install_command?: string | null;
	/** Associated Remote Server type, if any */
	remote_server_type?: string | null;
	/** Screenshots of the App */
	screenshot_list_urls?: Array<string> | null;
	/** Link to SDK installation instructions */
	sdk_installation_instructions_link?: string | null;
	/** Short description of the App */
	short_description?: string | null;
	/** Associated SSO Strategy type, if any */
	sso_strategy_type?: string | null;
	/** Associated SIEM type, if any */
	siem_type?: string | null;
	/** Tutorial video page */
	tutorial_youtube_url?: string | null;
};

/** ApplicationConnectionEntity model */
export type FilesComApplicationConnectionEntity = {
	/** Connection ID. */
	id?: number | null;
	/** Workspace that owns this connection. */
	workspace_id?: number | null;
	/** Connection display name. */
	name?: string | null;
	/** Application key from the Automation applications list. */
	application_key?: string | null;
	/** HTTPS origin for this connection. */
	origin?: string | null;
	/** ID of the credential in the Secret Store, if the connection uses a credential. */
	secret_id?: number | null;
	/** Current credential type and placement, without the secret value. */
	authentication?: Record<string, FilesComJsonValue> | null;
	/** Time the connection was created. */
	created_at?: string | null;
	/** Time the connection was updated. */
	updated_at?: string | null;
};

/** As2IncomingMessageEntity model */
export type FilesComAs2IncomingMessageEntity = {
	/** ID of this AS2 incoming message record. */
	id?: number | null;
	/** ID of the incoming message record this message was replayed from. Empty for messages received directly from a trading partner. */
	replayed_from_message_id?: number | null;
	/** ID of the Workspace associated with this AS2 Incoming Message. */
	workspace_id?: number | null;
	/** Id of the AS2 Partner associated with this message. */
	as2_partner_id?: number | null;
	/** Id of the AS2 Station associated with this message. */
	as2_station_id?: number | null;
	/** UUID assigned to this message. */
	uuid?: string | null;
	/** Content Type header of the incoming message. */
	content_type?: string | null;
	/** HTTP Headers sent with this message. */
	http_headers?: Record<string, FilesComJsonValue> | null;
	/** Result of processing. */
	processing_result?: string | null;
	/** Result of processing description. */
	processing_result_description?: string | null;
	/** AS2 Message Integrity Check */
	mic?: string | null;
	/** AS2 Message Integrity Check Algorithm Used */
	mic_algo?: string | null;
	/** AS2 TO header of message */
	as2_to?: string | null;
	/** AS2 FROM header of message */
	as2_from?: string | null;
	/** AS2 Message Id */
	message_id?: string | null;
	/** AS2 Subject Header */
	subject?: string | null;
	/** Date Header */
	date?: string | null;
	/** Encrypted Payload Body Size */
	body_size?: string | null;
	/** Filename of the file being received. */
	attachment_filename?: string | null;
	/** IP Address of the Sender */
	ip?: string | null;
	/** Message creation date/time */
	created_at?: string | null;
	/** HTTP Response Code sent for this message */
	http_response_code?: string | null;
	/** HTTP Headers sent for this message. */
	http_response_headers?: Record<string, FilesComJsonValue> | null;
	/** Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial */
	recipient_serial?: string | null;
	/** Incoming Message Recipient(the Client Cert used to encrypt this message)'s serial in hex format. */
	hex_recipient_serial?: string | null;
	/** Incoming Message Recipient(the Client Cert used to encrypt this message)'s issuer */
	recipient_issuer?: string | null;
	/** Message body received? */
	message_received?: boolean | null;
	/** Message decrypted successfully? */
	message_decrypted?: boolean | null;
	/** Message signature verified? */
	message_signature_verified?: boolean | null;
	/** Message processed successfully? */
	message_processing_success?: boolean | null;
	/** MDN returned? */
	message_mdn_returned?: boolean | null;
	/** URL to download the encrypted signed smime that is to sent as AS2 body */
	encrypted_uri?: string | null;
	/** URL to download the file contents as smime with signature */
	smime_signed_uri?: string | null;
	/** URL to download the file contents encoded as smime */
	smime_uri?: string | null;
	/** URL to download the original file contents */
	raw_uri?: string | null;
	/** URL to download the http response body */
	mdn_response_uri?: string | null;
};

/** As2OutgoingMessageEntity model */
export type FilesComAs2OutgoingMessageEntity = {
	/** Id of the AS2 Partner. */
	id?: number | null;
	/** ID of the Workspace associated with this AS2 Outgoing Message. */
	workspace_id?: number | null;
	/** Id of the AS2 Partner associated with this message. */
	as2_partner_id?: number | null;
	/** Id of the AS2 Station associated with this message. */
	as2_station_id?: number | null;
	/** UUID assigned to this message. */
	uuid?: string | null;
	/** HTTP Headers sent with this message. */
	http_headers?: Record<string, FilesComJsonValue> | null;
	/** Result of processing. */
	processing_result?: string | null;
	/** Result of processing description. */
	processing_result_description?: string | null;
	/** AS2 Message Integrity Check SHA1 */
	mic?: string | null;
	/** AS2 Message Integrity Check SHA256 */
	mic_sha_256?: string | null;
	/** AS2 TO */
	as2_to?: string | null;
	/** AS2 FROM */
	as2_from?: string | null;
	/** AS2 Subject */
	as2_subject?: string | null;
	/** Date Header */
	date?: string | null;
	/** AS2 Message Id */
	message_id?: string | null;
	/** Encrypted Payload Body Size */
	body_size?: string | null;
	/** Filename of the file being sent. */
	attachment_filename?: string | null;
	/** Message creation date/time */
	created_at?: string | null;
	/** HTTP Response Code received for this message */
	http_response_code?: string | null;
	/** HTTP Headers received for this message. */
	http_response_headers?: Record<string, FilesComJsonValue> | null;
	/** HTTP transmission duration in seceonds */
	http_transmission_duration?: number | null;
	/** Did the partner give a response body? */
	mdn_received?: boolean | null;
	/** Is the response in MDN format? */
	mdn_valid?: boolean | null;
	/** MDN signature verified? */
	mdn_signature_verified?: boolean | null;
	/** MDN message id matched? */
	mdn_message_id_matched?: boolean | null;
	/** MDN MIC matched? */
	mdn_mic_matched?: boolean | null;
	/** MDN disposition indicate a successful processing? */
	mdn_processing_success?: boolean | null;
	/** URL to download the original file contents */
	raw_uri?: string | null;
	/** URL to download the file contents encoded as smime */
	smime_uri?: string | null;
	/** URL to download the file contents as smime with signature */
	smime_signed_uri?: string | null;
	/** URL to download the encrypted signed smime that is to sent as AS2 body */
	encrypted_uri?: string | null;
	/** URL to download the http response body */
	mdn_response_uri?: string | null;
};

/** As2PartnerEntity model */
export type FilesComAs2PartnerEntity = {
	/** ID of the AS2 Partner. */
	id?: number | null;
	/** ID of the Workspace associated with this AS2 Partner. */
	workspace_id?: number | null;
	/** ID of the AS2 Station associated with this partner. */
	as2_station_id?: number | null;
	/** The partner's formal AS2 name. */
	name?: string | null;
	/** Public URI where we will send the AS2 messages (via HTTP/HTTPS). */
	uri?: string | null;
	/** Should we require that the remote HTTP server have a valid SSL Certificate for HTTPS? (This only applies to Outgoing AS2 message from Files.com to a Partner.) */
	server_certificate?: string | null;
	/** Username to send to server for HTTP Authentication. */
	http_auth_username?: string | null;
	/** Additional HTTP Headers for outgoing message sent to this partner. */
	additional_http_headers?: Record<string, FilesComJsonValue> | null;
	/** Default mime type of the file attached to the encrypted message */
	default_mime_type?: string | null;
	/** How should Files.com evaluate message transfer success based on a partner's MDN response? This setting does not affect MDN storage; all MDNs received from a partner are always stored. `none`: MDN is stored for informational purposes only, a successful HTTPS transfer is a successful AS2 transfer.… */
	mdn_validation_level?: string | null;
	/** Should Files.com require signatures on incoming AS2 messages? `normal`: require that incoming messages are signed with a valid matching signature. `none`: Unsigned incoming messages are allowed. `auto`: A one-time starting state. The next message received is always accepted and switches this to… */
	signature_validation_level?: string | null;
	/** If `true`, we will use your site's dedicated IPs for all outbound connections to this AS2 Partner. */
	enable_dedicated_ips?: boolean | null;
	/** Serial of public certificate used for message security in hex format. */
	hex_public_certificate_serial?: string | null;
	/** Public certificate used for message security. */
	public_certificate?: string | null;
	/** MD5 hash of public certificate used for message security. */
	public_certificate_md5?: string | null;
	/** Subject of public certificate used for message security. */
	public_certificate_subject?: string | null;
	/** Issuer of public certificate used for message security. */
	public_certificate_issuer?: string | null;
	/** Serial of public certificate used for message security. */
	public_certificate_serial?: string | null;
	/** Not before value of public certificate used for message security. */
	public_certificate_not_before?: string | null;
	/** Not after value of public certificate used for message security. */
	public_certificate_not_after?: string | null;
};

/** As2StationEntity model */
export type FilesComAs2StationEntity = {
	/** Id of the AS2 Station. */
	id?: number | null;
	/** ID of the Workspace associated with this AS2 Station. */
	workspace_id?: number | null;
	/** The station's formal AS2 name, unique across all Workspaces on the Site. */
	name?: string | null;
	/** Public URI for sending AS2 message to. */
	uri?: string | null;
	/** The station's AS2 domain name. */
	domain?: string | null;
	/** Serial of public certificate used for message security in hex format. */
	hex_public_certificate_serial?: string | null;
	/** MD5 hash of public certificate used for message security. */
	public_certificate_md5?: string | null;
	/** Public certificate used for message security. */
	public_certificate?: string | null;
	/** MD5 hash of private key used for message security. */
	private_key_md5?: string | null;
	/** Subject of public certificate used for message security. */
	public_certificate_subject?: string | null;
	/** Issuer of public certificate used for message security. */
	public_certificate_issuer?: string | null;
	/** Serial of public certificate used for message security. */
	public_certificate_serial?: string | null;
	/** Not before value of public certificate used for message security. */
	public_certificate_not_before?: string | null;
	/** Not after value of public certificate used for message security. */
	public_certificate_not_after?: string | null;
	/** MD5 hash of private key password used for message security. */
	private_key_password_md5?: string | null;
};

export type FilesComAutoEntity = {
	dynamic?: Record<string, FilesComJsonValue> | null;
};

/** AutomationApplicationActionEntity model */
export type FilesComAutomationApplicationActionEntity = {
	/** Application that provides the action. */
	application?: FilesComAutomationApplicationEntity | null;
	/** Stable action key within the application. */
	key?: string | null;
	/** Action display name. */
	name?: string | null;
	/** What the action does. */
	description?: string | null;
	/** Fingerprint of the action contract shown to the author. */
	fingerprint?: string | null;
	/** Normalized input fields. */
	fields?: Array<Record<string, FilesComJsonValue>> | null;
	/** Normalized output schema. */
	output?: Record<string, FilesComJsonValue> | null;
	/** HTTPS origins supported by this action. */
	origins?: Array<string> | null;
	/** Authentication types accepted by this action. */
	authentication?: Array<Record<string, FilesComJsonValue>> | null;
};

/** AutomationApplicationEntity model */
export type FilesComAutomationApplicationEntity = {
	/** Stable application key. */
	key?: string | null;
	/** Application display name. */
	name?: string | null;
	/** Application branding key. */
	brand?: string | null;
	/** URL of the application's square logo image. */
	logo_url?: string | null;
};

/** AutomationAuthoringSchemaEntity model */
export type FilesComAutomationAuthoringSchemaEntity = {
	/** JSON Schema for active Automation v2 graph definitions. */
	definition_schema?: Record<string, FilesComJsonValue> | null;
	/** Typed error families accepted by Automation v2 on_error rules. */
	error_families?: Array<Record<string, FilesComJsonValue>> | null;
	/** Active Automation v2 node authoring metadata. */
	nodes?: Array<Record<string, FilesComJsonValue>> | null;
	/** Stable public URL for the Automation v2 graph definition JSON Schema. */
	schema_url?: string | null;
};

/** AutomationEntity model */
export type FilesComAutomationEntity = {
	/** Automation ID */
	id?: number | null;
	/** Workspace ID */
	workspace_id?: number | null;
	/** Ordinarily, we will allow automation runs to run in parallel for non-scheduled automations. If this flag is `true` we will force automation runs to be serialized (run one at a time, one after another). This can resolve some issues with race conditions on remote systems at the cost of some… */
	always_serialize_jobs?: boolean | null;
	/** Ordinarily, files with identical size in the source and destination will be skipped from copy operations to prevent wasted transfer. If this flag is `true` we will overwrite the destination file always. Note that this may cause large amounts of wasted transfer usage. This setting has no effect… */
	always_overwrite_size_matching_files?: boolean | null;
	/** Automation type */
	automation?: string | null;
	/** ID of this v1 Automation's converted v2 copy, when present. */
	converted_automation_id?: number | null;
	/** Indicates if the automation has been deleted. */
	deleted?: boolean | null;
	/** Description for the this Automation. */
	description?: string | null;
	/** Automation v2 graph definition. */
	definition?: Record<string, FilesComJsonValue> | null;
	/** Normalized application action metadata keyed by pinned action fingerprint. */
	application_actions?: Record<string, FilesComJsonValue> | null;
	/** If set, this string in the destination path will be replaced with the value in `destination_replace_to`. */
	destination_replace_from?: string | null;
	/** If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here. */
	destination_replace_to?: string | null;
	/** Destination Paths */
	destinations?: Array<string> | null;
	/** If true, this automation will not run. */
	disabled?: boolean | null;
	/** If set, this glob pattern will exclude files from the automation. Supports globs, except on remote mounts. */
	exclude_pattern?: string | null;
	/** List of URLs to be imported and names to be used. */
	import_urls?: Array<Record<string, FilesComJsonValue>> | null;
	/** If trigger is `email`, this is the address that triggers the Automation. */
	inbound_email_address?: string | null;
	/** Normally copy and move automations that use globs will implicitly preserve the source folder structure in the destination. If this flag is `true`, the source folder structure will be flattened in the destination. This is useful for copying or moving files from multiple folders into a single… */
	flatten_destination_structure?: boolean | null;
	/** IDs of Groups for the Automation (i.e. who to Request File from) */
	group_ids?: Array<number> | null;
	/** If true, the Lock Folders behavior will be disregarded for automated actions. */
	ignore_locked_folders?: boolean | null;
	/** If trigger is `daily`, this specifies how often to run this automation. One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end` */
	interval?: string | null;
	/** Time when automation was last modified. Does not change for name or description updates. */
	last_modified_at?: string | null;
	/** If `true`, use the legacy behavior for this automation, where it can operate on folders in addition to just files. This behavior no longer works and should not be used. */
	legacy_folder_matching?: boolean | null;
	/** Name for this automation. */
	name?: string | null;
	/** ID of the retained v1 Automation for a converted Automation. Re-enable that v1 Automation to pause this copy and revert the conversion. */
	original_automation_id?: number | null;
	/** If true, existing files will be overwritten with new files on Move/Copy automations. Note: by default files will not be overwritten on Copy automations if they appear to be the same file size as the newly incoming file. Use the `always_overwrite_size_matching_files` option in conjunction with… */
	overwrite_files?: boolean | null;
	/** Path on which this Automation runs. Supports globs, except on remote mounts. */
	path?: string | null;
	/** Timezone to use when rendering timestamps in paths. */
	path_time_zone?: string | null;
	/** Current Automation v2 definition version. */
	version?: number | null;
	/** If trigger type is `daily`, this specifies a day number to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
	recurring_day?: number | null;
	/** If trigger type is `daily`, this specifies one or more day numbers to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
	recurring_days?: Array<number> | null;
	/** If trigger is `custom_schedule`, the reusable Schedule used instead of the automation's schedule fields. */
	schedule_id?: number | null;
	/** If the Automation fails, retry at this interval (in minutes). Acceptable values are 5 through 1440 (one day). Set to null to disable. */
	retry_on_failure_interval_in_minutes?: number | null;
	/** If the Automation fails, retry at most this many times. Maximum allowed value: 10. Set to null to disable. */
	retry_on_failure_number_of_attempts?: number | null;
	/** If trigger is `custom_schedule`, Custom schedule description for when the automation should be run in json format. */
	schedule?: Record<string, FilesComJsonValue> | null;
	/** If trigger is `custom_schedule` or `daily` with times, Human readable schedule description for when the automation should be run. */
	human_readable_schedule?: string | null;
	/** If trigger is `custom_schedule`, Custom schedule description for when the automation should be run. 0 is Sunday, 1 is Monday, etc. */
	schedule_days_of_week?: Array<number> | null;
	/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. For v2 Automations, set this field in the Scheduled trigger's definition. */
	schedule_interval_minutes?: number | null;
	/** Times of day to run in HH:MM format (24-hour). For `custom_schedule`, run at these times on specified days of week. For `daily`, run at these times on the scheduled interval date. */
	schedule_times_of_day?: Array<string> | null;
	/** Time zone for the schedule. If not set, times are interpreted as UTC. */
	schedule_time_zone?: string | null;
	/** Source path/glob. See Automation docs for exact description, but this is used to filter for files in the `path` to find files to operate on. Supports globs, except on remote mounts. */
	source?: string | null;
	/** Users who can start this Shared Workflow. */
	shared_trigger_user_ids?: Array<number> | null;
	/** Groups whose members can start this Shared Workflow. */
	shared_trigger_group_ids?: Array<number> | null;
	/** Partners whose users can start this Shared Workflow. */
	shared_trigger_partner_ids?: Array<number> | null;
	/** IDs of Syncs to run by this Automation. */
	sync_ids?: Array<number> | null;
	/** If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, copy, move, archived_delete, update, read, destroy */
	trigger_actions?: Array<string> | null;
	/** How this automation is triggered to run. */
	trigger?: string | null;
	/** User ID of the Automation's creator. */
	user_id?: number | null;
	/** IDs of Users for the Automation (i.e. who to Request File from) */
	user_ids?: Array<number> | null;
	/** A Hash of attributes specific to the automation type. */
	value?: Record<string, FilesComJsonValue> | null;
	/** If trigger is `webhook`, this is the URL to start the Automation. For a v2 webhook configured to upload a file, POST multipart form data with a single `file` part or send a raw body with the `X-Files-Filename` header. A JSON body is saved as `payload.json` when the header is omitted. */
	webhook_url?: string | null;
	/** Skip the automation if there is a formal, observed holiday for this region. */
	holiday_region?: string | null;
};

/** AutomationExecutionNodeEntity model */
export type FilesComAutomationExecutionNodeEntity = {
	/** Node ID from the pinned Automation definition. */
	node_id?: string | null;
	/** Node type. */
	node_type?: string | null;
	/** Node status. */
	status?: string | null;
	/** Current node execution stage. */
	run_stage?: string | null;
	/** Whether this node reused persisted output from an earlier run. */
	reused?: boolean | null;
	/** Count of successful operations in this node. */
	successful_operations?: number | null;
	/** Count of failed operations in this node. */
	failed_operations?: number | null;
	/** When this node started. */
	started_at?: string | null;
	/** When this node completed. */
	completed_at?: string | null;
	/** Node runtime in milliseconds. */
	duration_ms?: number | null;
	/** Ordered inbound edge references. */
	inputs?: Array<Record<string, FilesComJsonValue>> | null;
	/** Output counts, item kinds, and typed-error summaries by outlet. */
	outputs?: Record<string, FilesComJsonValue> | null;
	/** Available input items grouped by inlet. Resolve large values with item_refs and item_values. */
	input_items?: Record<string, FilesComJsonValue> | null;
	/** Output items grouped by outlet. Resolve large values with item_refs and item_values. */
	output_items?: Record<string, FilesComJsonValue> | null;
	/** References with a path from the response root and a digest. Replace the null at each path with the value for that digest. Path segments are literal object keys or zero-based array indexes. */
	item_refs?: Array<Record<string, FilesComJsonValue>> | null;
	/** Ordered entries with a digest, a value, and optional item_refs relative to that value. References inside entries point to earlier entries in this array. */
	item_values?: Array<Record<string, FilesComJsonValue>> | null;
};

/** AutomationLogEntity model */
export type FilesComAutomationLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** Automation ID */
	automation_id?: number | null;
	/** Automation Run ID */
	automation_run_id?: number | null;
	/** Logical item correlation ID */
	correlation_id?: string | null;
	/** Destination path, for moves and copies */
	dest_path?: string | null;
	/** Typed error, if applicable */
	error_type?: string | null;
	/** ID of the Automation whose definition owns this node */
	source_automation_id?: number | null;
	/** Pinned version of the Automation whose definition owns this node */
	source_automation_version?: number | null;
	/** Message */
	message?: string | null;
	/** Node ID */
	node_id?: string | null;
	/** Node type */
	node_type?: string | null;
	/** Operation type */
	operation?: string | null;
	/** Node outlet used by the item */
	output?: string | null;
	/** File path */
	path?: string | null;
	/** Status */
	status?: string | null;
	/** Start Time of Action */
	created_at?: string | null;
};

/** AutomationRunEntity model */
export type FilesComAutomationRunEntity = {
	/** ID. */
	id?: number | null;
	/** Automation run completion/failure date/time. */
	completed_at?: string | null;
	/** Automation run start date/time. */
	created_at?: string | null;
	/** The status of the AutomationRun. One of `queued`, `running`, `success`, `partial_failure`, `failure`, `skipped`, or `canceled`. */
	status?: string | null;
	/** ID of the associated Automation. */
	automation_id?: number | null;
	/** ID of the immutable Automation version pinned by this run. */
	automation_version_id?: number | null;
	/** Pinned Automation v2 definition version. */
	version?: number | null;
	/** Workspace ID. */
	workspace_id?: number | null;
	/** User who initiated a Shared Workflow run. */
	initiating_user_id?: number | null;
	/** Interface from which the Shared Workflow was started. */
	initiating_interface?: string | null;
	/** Date/time at which cancellation was requested. */
	cancel_requested_at?: string | null;
	/** If set, this automation will be retried at this date/time due to `failure` or `partial_failure`. */
	retry_at?: string | null;
	/** If set, this Automation run was retried due to `failure` or `partial_failure`. */
	retried_at?: string | null;
	/** ID of the run that is or will be retrying this run. */
	retried_in_run_id?: number | null;
	/** ID of the original run that this run is retrying. */
	retry_of_run_id?: number | null;
	/** ID of the run whose persisted node outputs this run reused. */
	rerun_of_run_id?: number | null;
	/** Node at which this run resumed execution. */
	rerun_from_node_id?: string | null;
	/** Automation run runtime. */
	runtime?: number | null;
	/** Count of successful operations. */
	successful_operations?: number | null;
	/** Count of failed operations. */
	failed_operations?: number | null;
	/** Automation definition snapshot pinned by this run. For performance reasons, this is not provided when listing Automation runs. */
	definition?: Record<string, FilesComJsonValue> | null;
	/** Normalized application action metadata keyed by pinned action fingerprint. */
	application_actions?: Record<string, FilesComJsonValue> | null;
	/** Status and execution stage for each node in this run. For performance reasons, this is not provided when listing Automation runs. */
	node_states?: Record<string, FilesComJsonValue> | null;
	/** Execution status, timing, and bounded output summaries for each node. For performance reasons, this is not provided when listing Automation runs. */
	execution_nodes?: Array<FilesComAutomationExecutionNodeEntity> | null;
	/** Link to the run journal artifact. */
	journal_url?: string | null;
	/** Link to status messages log file. */
	status_messages_url?: string | null;
};

/** AutomationVersionEntity model */
export type FilesComAutomationVersionEntity = {
	/** Automation revision ID. */
	id?: number | null;
	/** ID of the Automation that owns this revision. */
	automation_id?: number | null;
	/** Workspace that owns the Automation. Zero is the Default Workspace. */
	workspace_id?: number | null;
	/** Revision number within the Automation. */
	version?: number | null;
	/** Time the revision was saved. */
	created_at?: string | null;
	/** ID of the user who saved the revision, when available. */
	user_id?: number | null;
	/** Username recorded when the revision was saved, when available. */
	username?: string | null;
	/** ID of the API key used to save the revision, when available. */
	api_key_id?: number | null;
	/** Saved Automation v2 graph definition. Included when retrieving a single revision. */
	definition?: Record<string, FilesComJsonValue> | null;
	/** Normalized application action metadata keyed by pinned action fingerprint. */
	application_actions?: Record<string, FilesComJsonValue> | null;
};

/** BandwidthSnapshotEntity model */
export type FilesComBandwidthSnapshotEntity = {
	/** Site bandwidth ID */
	id?: number | null;
	/** Site bandwidth report bytes received */
	bytes_received?: number | null;
	/** Site bandwidth report bytes sent */
	bytes_sent?: number | null;
	/** Site sync bandwidth report bytes received */
	sync_bytes_received?: number | null;
	/** Site sync bandwidth report bytes sent */
	sync_bytes_sent?: number | null;
	/** Site bandwidth report get requests */
	requests_get?: number | null;
	/** Site bandwidth report put requests */
	requests_put?: number | null;
	/** Site bandwidth report other requests */
	requests_other?: number | null;
	/** Time the site bandwidth report was logged */
	logged_at?: string | null;
};

/** BehaviorEntity model */
export type FilesComBehaviorEntity = {
	/** Folder behavior ID */
	id?: number | null;
	/** Folder path. Note that Behavior paths cannot be updated once initially set. You will need to remove and re-create the behavior on the new path. */
	path?: string | null;
	/** URL for attached file */
	attachment_url?: string | null;
	/** Behavior type. */
	behavior?: string | null;
	/** Name for this behavior. */
	name?: string | null;
	/** Description for this behavior. */
	description?: string | null;
	/** Settings for this behavior. See the section above for an example value to provide here. Formatting is different for each Behavior type. May be sent as nested JSON or a single JSON-encoded string. If using XML encoding for the API call, this data must be sent as a JSON-encoded string. */
	value?: Record<string, FilesComJsonValue> | null;
	/** Public URL for this publicly hosted folder when the `Serve Publicly` behavior has a key configured. When a Custom Domain with `public_hosting` destination is attached to this behavior, the URL uses that domain. Otherwise it uses the site's `subdomain.hosted-by-files.com` host, unless… */
	public_hosting_url?: string | null;
	/** If true, disables the inherited behavior for this folder and its children. Valid only for behavior types that child folders may override, and requires recursive to be true. Rejected for all other behavior types. */
	disable_parent_folder_behavior?: boolean | null;
	/** Whether this behavior is recursive for this record. `always` behaviors are always `true`, `never` behaviors are always `false`, and `sometimes` behaviors may be either value. */
	recursive?: boolean | null;
	/** If true, this behavior is inherited from a higher scope rather than owned by the requested workspace. */
	inherited?: boolean | null;
	/** If true, this behavior is controlled by a parent-site policy and cannot be modified locally. */
	managed?: boolean | null;
	/** If true, this behavior may only be modified by a site admin because it is at the site root or disables a root behavior. */
	root_behavior_site_admin_only?: boolean | null;
};

/** BundleActionEntity model */
export type FilesComBundleActionEntity = {
	/** Type of action */
	action?: string | null;
	/** Object that contains bundle registration information */
	bundle_registration?: FilesComBundleRegistrationEntity | null;
	/** Action occurrence date/time */
	created_at?: string | null;
	/** The destination path for this bundle action, if applicable */
	destination?: string | null;
	/** Path */
	path?: string | null;
	/** The source path for this bundle action, if applicable */
	source?: string | null;
	/** Identifier of the associated bundle registration */
	bundle_registration_id?: number | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** Name of the registrant who performed the action */
	bundle_registration_name?: string | null;
	/** Email of the registrant */
	bundle_registration_email?: string | null;
	/** IP address of the registrant */
	bundle_registration_ip?: string | null;
	/** Id of associated form field set */
	form_field_set_id?: number | null;
	/** Data for form field set with form field ids as keys and user data as values */
	form_field_data?: Record<string, FilesComJsonValue> | null;
};

/** BundleDownloadEntity model */
export type FilesComBundleDownloadEntity = {
	bundle_registration?: FilesComBundleRegistrationEntity | null;
	/** Download method (file or full_zip) */
	download_method?: string | null;
	/** Download path */
	path?: string | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** Download date/time */
	created_at?: string | null;
};

/** BundleEntity model */
export type FilesComBundleEntity = {
	/** Bundle code. This code forms the end part of the Public URL. */
	code?: string | null;
	/** Page link and button color */
	color_left?: string | null;
	/** Top bar link color */
	color_link?: string | null;
	/** Page link and button color */
	color_text?: string | null;
	/** Top bar background color */
	color_top?: string | null;
	/** Top bar text color */
	color_top_text?: string | null;
	/** Public URL of Share Link */
	url?: string | null;
	/** Public description */
	description?: string | null;
	/** Explicit Bundle expiration date/time. If not set, the site-wide expiration setting may apply. */
	expires_at?: string | null;
	/** Is this bundle password protected? */
	password_protected?: boolean | null;
	/** Permissions that apply to Folders in this Share Link. */
	permissions?: string | null;
	preview_only?: boolean | null;
	/** Show a registration page that captures the downloader's name and email address? */
	require_registration?: boolean | null;
	/** Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI? */
	require_share_recipient?: boolean | null;
	/** If true, we will hide the 'Remember Me' box on the Bundle registration page, requiring that the user logout and log back in every time they visit the page. */
	require_logout?: boolean | null;
	/** Legal text that must be agreed to prior to accessing Bundle. */
	clickwrap_body?: string | null;
	/** Custom Form to use */
	form_field_set?: FilesComFormFieldSetEntity | null;
	/** BundleRegistrations can be saved without providing name? */
	skip_name?: boolean | null;
	/** BundleRegistrations can be saved without providing email? */
	skip_email?: boolean | null;
	/** Date when share will start to be accessible. If `nil` access granted right after create. */
	start_access_on_date?: string | null;
	/** BundleRegistrations can be saved without providing company? */
	skip_company?: boolean | null;
	/** Bundle ID */
	id?: number | null;
	/** If true, this Share Link bypasses site-wide expiration rules. Only site admins may set this. */
	bypasses_site_expiration_rules?: boolean | null;
	/** Bundle created at date/time */
	created_at?: string | null;
	/** Indicates if the bundle has been deleted. */
	deleted?: boolean | null;
	/** Bundle deleted at date/time */
	deleted_at?: string | null;
	/** Do not create subfolders for files uploaded to this share. Upload-only Share Links with non-recursive folder access require this to be true. If omitted on create, the API sets it to true for those links. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users… */
	dont_separate_submissions_by_folder?: boolean | null;
	/** Read-only expiration date/time, using the explicit expiration or the site-wide setting when applicable. Null when the Share Link does not expire. */
	effective_expires_at?: string | null;
	/** Visitor limit configured for this Share Link. Null uses the Site-wide cap, if set. The configured limit cannot exceed the Site-wide cap. */
	max_uses?: number | null;
	/** Read-only visitor limit actually enforced for this Share Link. Uses the lower of the link limit and the Site-wide cap when both are set. Null means unlimited. */
	effective_max_uses?: number | null;
	/** Internal name for identifying this Share Link. */
	internal_name?: string | null;
	/** Bundle internal note */
	note?: string | null;
	/** Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, `strftime` directives, and any custom form data. */
	path_template?: string | null;
	/** Timezone to use when rendering timestamps in path templates. */
	path_template_time_zone?: string | null;
	/** Send delivery receipt to the uploader. Note: For writable share only */
	send_email_receipt_to_uploader?: boolean | null;
	/** ID of the snapshot containing this bundle's contents. */
	snapshot_id?: number | null;
	/** Bundle creator user ID */
	user_id?: number | null;
	/** Bundle creator username */
	username?: string | null;
	/** Owning group ID. If set, members of this group can view, edit, and share this Share Link. */
	group_id?: number | null;
	/** ID of the clickwrap to use with this bundle. */
	clickwrap_id?: number | null;
	/** ID of the associated inbox, if available. */
	inbox_id?: number | null;
	/** Preview watermark image applied to all bundle items. */
	watermark_attachment?: FilesComImageEntity | null;
	/** Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value */
	watermark_value?: Record<string, FilesComJsonValue> | null;
	/** If true, require_share_recipient bundles will send a one-time password to the recipient when they register. Cannot be enabled if the bundle has a password set. */
	send_one_time_password_to_recipient_at_registration?: boolean | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** Does this bundle have an associated inbox? */
	has_inbox?: boolean | null;
	/** Should folder uploads be prevented? */
	dont_allow_folders_in_uploads?: boolean | null;
	/** Upload slots requested by the associated Inbox. Each slot contains a name used as its label and destination subfolder name. */
	requested_upload_slots?: Array<Record<string, FilesComJsonValue>> | null;
	/** A list of paths in this bundle. For performance reasons, this is not provided when listing bundles. */
	paths?: Array<string> | null;
	/** A list of bundlepaths in this bundle. For performance reasons, this is not provided when listing bundles. */
	bundlepaths?: Array<FilesComBundlePathEntity> | null;
};

/** BundleNotificationEntity model */
export type FilesComBundleNotificationEntity = {
	/** Bundle ID to notify on */
	bundle_id?: number | null;
	/** Bundle Notification ID */
	id?: number | null;
	/** Triggers bundle notification when a registration action occurs for it. */
	notify_on_registration?: boolean | null;
	/** Triggers bundle notification when a upload action occurs for it. */
	notify_on_upload?: boolean | null;
	/** Is the current user the user to notify? */
	notify_current_user?: boolean | null;
	/** The id of the user to notify. */
	notify_user_id?: number | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
};

/** BundlePathEntity model */
export type FilesComBundlePathEntity = {
	/** Allow access to subfolders content? */
	recursive?: boolean | null;
	/** The path to the resource relative to filesystem. */
	path?: string | null;
};

/** BundleRecipientEntity model */
export type FilesComBundleRecipientEntity = {
	/** The recipient's company. */
	company?: string | null;
	/** The recipient's name. */
	name?: string | null;
	/** A note sent to the recipient with the bundle. */
	note?: string | null;
	/** The recipient's email address. */
	recipient?: string | null;
	/** When the Bundle was shared with this recipient. */
	sent_at?: string | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
};

/** BundleRegistrationEntity model */
export type FilesComBundleRegistrationEntity = {
	/** Registration cookie code */
	code?: string | null;
	/** Registrant name */
	name?: string | null;
	/** Registrant company name */
	company?: string | null;
	/** Registrant email address */
	email?: string | null;
	/** Registrant IP Address */
	ip?: string | null;
	/** InboxRegistration cookie code, if there is an associated InboxRegistration */
	inbox_code?: string | null;
	/** Clickwrap text that was shown to the registrant */
	clickwrap_body?: string | null;
	/** Id of associated form field set */
	form_field_set_id?: number | null;
	/** Data for form field set with form field ids as keys and user data as values */
	form_field_data?: Record<string, FilesComJsonValue> | null;
	/** Bundle URL code */
	bundle_code?: string | null;
	/** Id of associated bundle */
	bundle_id?: number | null;
	/** Id of associated bundle recipient */
	bundle_recipient_id?: number | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** Registration creation date/time */
	created_at?: string | null;
};

/** CertificateEntity model */
export type FilesComCertificateEntity = {
	/** Certificate ID */
	id?: number | null;
	/** Descriptive name of certificate */
	name?: string | null;
	/** Custom Domain that owns this certificate, including while the certificate is inactive. */
	custom_domain_id?: number | null;
	/** Full text of SSL certificate */
	certificate?: string | null;
	/** Certificate created at */
	created_at?: string | null;
	/** Certificate status. (One of `Request Generated`, `New`, `Active`, `Active/Expired`, `Expired`, or `Available`) */
	display_status?: string | null;
	/** Domains on this certificate other than files.com domains */
	domains?: Array<string> | null;
	/** Certificate expiration date/time */
	expires_at?: string | null;
	/** Is this certificate automatically managed and renewed by Files.com? */
	brick_managed?: boolean | null;
	/** Intermediate certificates */
	intermediates?: string | null;
	/** A list of IP addresses associated with this SSL Certificate */
	ip_addresses?: Array<string> | null;
	/** X509 issuer */
	issuer?: string | null;
	/** Type of key */
	key_type?: string | null;
	/** Certificate signing request text */
	request?: string | null;
	/** Certificate status (Request Generated, New, Active, Active/Expired, Expired, or Available) */
	status?: string | null;
	/** X509 Subject name */
	subject?: string | null;
};

export type FilesComChatMessageEntity = {
	/** Chat Message ID. */
	id?: number | null;
	/** Message role. */
	role?: string | null;
	/** Message content. */
	content?: string | null;
	/** Message creation date/time. */
	created_at?: string | null;
};

/** ChatSessionEntity model */
export type FilesComChatSessionEntity = {
	/** Chat Session ID. */
	id?: string | null;
	/** Short AI-generated chat title. */
	title?: string | null;
	/** User ID. */
	user_id?: number | null;
	/** AI Task ID. Present when the conversation was started by an AI Task. */
	ai_task_id?: number | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** Most recent chat activity date/time. */
	last_active_at?: string | null;
	/** Chat session creation date/time. */
	created_at?: string | null;
	/** Visible conversation messages in this chat session. For performance reasons, this is not provided when listing chat sessions. */
	messages?: Array<FilesComChatMessageEntity> | null;
};

/** ChildSiteManagementPolicyEntity model */
export type FilesComChildSiteManagementPolicyEntity = {
	/** Policy ID. */
	id?: number | null;
	/** Type of policy. Valid values: `settings`. */
	policy_type?: string | null;
	/** Name for this policy. */
	name?: string | null;
	/** Description for this policy. */
	description?: string | null;
	/** Policy configuration data. On a Child Site, contains only managed setting names with null values. Settings policies accept site settings plus an optional `folder_behaviors` array for parent-managed root behaviors on child sites. For more information, refer to the Value Hash section of the… */
	value?: Record<string, FilesComJsonValue> | null;
	/** IDs of child sites that this policy has been applied to. This field is read-only. */
	applied_child_site_ids?: Array<number> | null;
	/** IDs of child sites excluded from this default policy. */
	skip_child_site_ids?: Array<number> | null;
	/** IDs of child sites explicitly assigned to this non-default policy. */
	child_site_ids?: Array<number> | null;
	/** Whether this policy applies to child sites not explicitly assigned to another policy. */
	default_policy?: boolean | null;
	/** When this policy was created. */
	created_at?: string | null;
	/** When this policy was last updated. */
	updated_at?: string | null;
};

/** ClickwrapEntity model */
export type FilesComClickwrapEntity = {
	/** Clickwrap ID */
	id?: number | null;
	/** Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.) */
	name?: string | null;
	/** Body text of Clickwrap (supports Markdown formatting). */
	body?: string | null;
	/** Use this Clickwrap for Users? Values: `none`, `require` (new user signup via email invitation only), `require_all_users_once` (show to all users at their next web login; once accepted, not shown again), `require_all_users_always` (show to all users on every web login). */
	use_with_users?: string | null;
	/** Use this Clickwrap for Bundles? */
	use_with_bundles?: string | null;
	/** Use this Clickwrap for Inboxes? */
	use_with_inboxes?: string | null;
};

/** CustomDomainEntity model */
export type FilesComCustomDomainEntity = {
	/** Custom Domain ID. */
	id?: number | null;
	/** Workspace ID (0 for the default workspace). */
	workspace_id?: number | null;
	/** Allow all workspaces to use this default-workspace Custom Domain. */
	available_to_all_workspaces?: boolean | null;
	/** Eligible public IP addresses for Remote Server outbound connections. Empty when this Custom Domain is not eligible for outbound selection. */
	outbound_ip_addresses?: Array<string> | null;
	/** Customer-owned domain name. */
	domain?: string | null;
	/** Where this custom domain routes. Can be `site_alias`, `public_hosting`, `s3_endpoint`, `file_content`, or `unassigned` (not routing traffic). Each Site can have one File Content domain in its default workspace. It applies to the whole Site and uses the Site's existing dedicated HTTPS IPs. Set to… */
	destination?: string | null;
	/** Current DNS verification status. */
	dns_status?: string | null;
	/** Current SSL certificate ID. */
	ssl_certificate_id?: number | null;
	/** Is this domain's SSL certificate automatically managed and renewed by Files.com? */
	brick_managed?: boolean | null;
	/** Public Hosting behavior ID when this domain routes to a specific Public Hosting behavior. Preserved as historical context when `destination` becomes `unassigned`. */
	folder_behavior_id?: number | null;
	/** Dedicated public IP addresses allocated to this Custom Domain. */
	ip_addresses?: Array<string> | null;
	/** When this Custom Domain was created. */
	created_at?: string | null;
	/** When this Custom Domain was last updated. */
	updated_at?: string | null;
};

/** DatabaseDestinationEntity model */
export type FilesComDatabaseDestinationEntity = {
	/** Database Destination ID. */
	id?: number | null;
	/** Workspace ID. 0 means the default workspace. */
	workspace_id?: number | null;
	/** Name of the destination. */
	name?: string | null;
	/** Database provider. */
	provider?: string | null;
	/** Provider settings for the destination. Use the schema matching provider. The connection address and table are fixed after creation. */
	config?: Record<string, FilesComJsonValue> | null;
	/** ID of a Secret in the same Workspace. Use a Token Secret for Snowflake, a service account Key/Value Secret for BigQuery, or a Username/Password Secret for a database login. */
	secret_id?: number | null;
	/** When the destination was created. */
	created_at?: string | null;
	/** When the destination was last updated. */
	updated_at?: string | null;
};

/** DesktopConfigurationProfileEntity model */
export type FilesComDesktopConfigurationProfileEntity = {
	/** Desktop Configuration Profile ID */
	id?: number | null;
	/** Profile name */
	name?: string | null;
	/** Workspace ID */
	workspace_id?: number | null;
	/** Whether this profile applies to all users in the Workspace by default */
	use_for_all_users?: boolean | null;
	/** Whether the desktop app should hide drive mounting, prevent new drive mounts, and unmount active drive mounts for users with this profile */
	disable_drive_mounting?: boolean | null;
	/** Mount point mappings for the desktop app. Keys must be a single uppercase Windows drive letter other than A, B, or C, and values are Files.com paths to mount there. */
	mount_mappings?: Record<string, FilesComJsonValue> | null;
};

export type FilesComDirectConnectionInfoEntity = {
	/** Direct connection information schema version. */
	version?: number | null;
	/** TLS server name (SNI and Host header) for the Agent's direct transfer listener. */
	server_name?: string | null;
	/** Validated ip:port candidates that may be dialed over TCP+TLS for this transfer. */
	addresses?: Array<string> | null;
	/** Signed HTTPS URI for direct Agent transfer traffic. */
	direct_uri?: string | null;
	/** PEM-encoded CA certificate used to verify the Agent's direct transfer TLS certificate. */
	ca_pem?: string | null;
};

/** DnsRecordEntity model */
export type FilesComDnsRecordEntity = {
	/** Unique label for DNS record; used by Zapier and other integrations. */
	id?: string | null;
	/** DNS record domain name */
	domain?: string | null;
	/** DNS record type */
	rrtype?: string | null;
	/** DNS record value */
	value?: string | null;
};

/** EmailIncomingMessageEntity model */
export type FilesComEmailIncomingMessageEntity = {
	/** Id of the Email Incoming Message */
	id?: number | null;
	/** Id of the Inbox associated with this message */
	inbox_id?: number | null;
	/** ID of the Workspace that owns the Inbox. The Default Workspace has ID 0. */
	workspace_id?: number | null;
	/** Sender of the email */
	sender?: string | null;
	/** Sender name */
	sender_name?: string | null;
	/** Status of the message */
	status?: string | null;
	/** Body of the email. Only available to Site Administrators. */
	body?: string | null;
	/** Message describing the failure */
	message?: string | null;
	/** Message creation date/time */
	created_at?: string | null;
	/** Title of the Inbox associated with this message */
	inbox_title?: string | null;
};

/** EmailLogEntity model */
export type FilesComEmailLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** Log Message */
	message?: string | null;
	/** Status of E-Mail delivery */
	status?: string | null;
	/** Subject line of E-Mail */
	subject?: string | null;
	/** To field of E-Mail */
	to?: string | null;
	/** CC field of E-Mail */
	cc?: string | null;
	/** How was the email delivered? `customer_smtp` or `files.com` */
	delivery_method?: string | null;
	/** Customer SMTP Hostname used. */
	smtp_hostname?: string | null;
	/** Customer SMTP IP address as resolved for use (useful for troubleshooting DNS issues with customer SMTP). */
	smtp_ip?: string | null;
	/** Start Time of Action */
	created_at?: string | null;
};

export type FilesComErrorsEntity = {
	/** A list of fields where errors occur */
	fields?: Array<string> | null;
	/** A list of error messages */
	messages?: Array<string> | null;
};

/** EventChannelEntity model */
export type FilesComEventChannelEntity = {
	/** Event Channel ID */
	id?: number | null;
	/** Event Channel name. */
	name?: string | null;
	/** Workspace ID. 0 means the default workspace. */
	workspace_id?: number | null;
	/** Event Channel description. */
	description?: string | null;
	/** Whether this Event Channel can dispatch events. */
	enabled?: boolean | null;
	/** Whether this Event Channel is the default destination for newly published events. */
	default_channel?: boolean | null;
	/** Event Channel create date/time. */
	created_at?: string | null;
	/** Event Channel update date/time. */
	updated_at?: string | null;
};

/** EventDeliveryAttemptEntity model */
export type FilesComEventDeliveryAttemptEntity = {
	/** Event Delivery Attempt ID */
	id?: number | null;
	/** Event Record ID */
	event_record_id?: number | null;
	/** Event Subscription ID */
	event_subscription_id?: number | null;
	/** Event Target ID */
	event_target_id?: number | null;
	/** Shared summary ID when this event is delivered in a Slack or Teams subfolder summary. All events in a summary share its delivery outcome. */
	activity_notification_batch_id?: number | null;
	/** Workspace ID. 0 means the default workspace or site-wide. */
	workspace_id?: number | null;
	/** Delivery status. */
	status?: string | null;
	/** Number of delivery attempts made. */
	attempt_number?: number | null;
	/** HTTP response code, if applicable. */
	response_code?: number | null;
	/** Delivery error message, if applicable. */
	error_message?: string | null;
	/** Delivery response body, if applicable. */
	response_body?: string | null;
	/** Delivery latency in milliseconds. */
	latency_ms?: number | null;
	/** Successful delivery date/time. */
	delivered_at?: string | null;
	/** Most recent attempt date/time. */
	last_attempted_at?: string | null;
	/** Next scheduled attempt date/time. */
	next_attempt_at?: string | null;
	/** Delivery Attempt create date/time. */
	created_at?: string | null;
};

/** EventRecordEntity model */
export type FilesComEventRecordEntity = {
	/** Event Record ID */
	id?: number | null;
	/** Workspace ID. 0 means the default workspace or site-wide. */
	workspace_id?: number | null;
	/** Stable event UUID. */
	event_uuid?: string | null;
	/** Versioned event type string. Valid values: `automation_run.canceled.v1`, `automation_run.failure.v1`, `automation_run.failure_will_retry.v1`, `automation_run.partial_failure.v1`, `automation_run.partial_failure_will_retry.v1`, `automation_run.skipped.v1`, `automation_run.success.v1`,… */
	event_type?: string | null;
	/** Event severity. */
	severity?: string | null;
	/** Source record type. */
	source_type?: string | null;
	/** Source record ID. */
	source_id?: number | null;
	/** Event occurrence date/time. */
	occurred_at?: string | null;
	/** Human-readable event title. */
	human_title?: string | null;
	/** Human-readable event summary. */
	human_summary?: string | null;
	/** Human-readable event detail fields. */
	human_fields?: Array<Record<string, FilesComJsonValue>> | null;
	/** Actor associated with the event. */
	actor?: Record<string, FilesComJsonValue> | null;
	/** Resources associated with the event. */
	resources?: Array<Record<string, FilesComJsonValue>> | null;
	/** Event payload. */
	payload?: Record<string, FilesComJsonValue> | null;
	/** Event Record create date/time. */
	created_at?: string | null;
};

/** EventSubscriptionEntity model */
export type FilesComEventSubscriptionEntity = {
	/** Event Subscription ID */
	id?: number | null;
	/** Event Channel ID */
	event_channel_id?: number | null;
	/** Workspace ID. 0 means the default workspace or site-wide. */
	workspace_id?: number | null;
	/** If true, this default-workspace subscription applies to events from all workspaces. */
	apply_to_all_workspaces?: boolean | null;
	/** Event Subscription name. */
	name?: string | null;
	/** Custom subject line to use for notification emails. */
	subject?: string | null;
	/** Custom message to include in notification emails. */
	message?: string | null;
	/** If true, notification email bodies contain only the custom message, omitting event details and the review button. Requires a custom message, defaults to false, and does not affect non-email targets. */
	message_only?: boolean | null;
	/** Whether this Event Subscription can dispatch events. */
	enabled?: boolean | null;
	/** Event type strings matched by this subscription. Blank means all event types. Valid values: `automation_run.canceled.v1`, `automation_run.failure.v1`, `automation_run.failure_will_retry.v1`, `automation_run.partial_failure.v1`, `automation_run.partial_failure_will_retry.v1`,… */
	event_types?: Array<string> | null;
	/** Conditions on event fields that an event must meet to be delivered, keyed by dot-notation field path. All conditions must match. */
	filter?: Record<string, FilesComJsonValue> | null;
	/** Event Subscription delivery policy. Overrides retry settings from each Event Target's delivery policy. */
	delivery_policy?: Record<string, FilesComJsonValue> | null;
	/** Event Target IDs this subscription sends to. */
	event_target_ids?: Array<number> | null;
	/** Event Subscription create date/time. */
	created_at?: string | null;
	/** Event Subscription update date/time. */
	updated_at?: string | null;
};

/** EventTargetEntity model */
export type FilesComEventTargetEntity = {
	/** Event Target ID */
	id?: number | null;
	/** Event Target name. */
	name?: string | null;
	/** Event Target type. */
	target_type?: string | null;
	/** Workspace ID. 0 means the default workspace or site-wide. */
	workspace_id?: number | null;
	/** If true, this default-workspace target can receive events from all workspaces. */
	apply_to_all_workspaces?: boolean | null;
	/** Whether this Event Target can receive events. */
	enabled?: boolean | null;
	/** Event Target configuration. Fields depend on target_type. */
	config?: Record<string, FilesComJsonValue> | null;
	/** Event Target delivery policy. Email and folder targets support batch_interval in seconds, between 600 and 86400. Slack and Teams support delivery_mode (immediate or subfolder_summary), summary_path (empty string means root), and summary_delay (15–300 seconds, default 60). The summary applies to… */
	delivery_policy?: Record<string, FilesComJsonValue> | null;
	/** Event Target create date/time. */
	created_at?: string | null;
	/** Event Target update date/time. */
	updated_at?: string | null;
};

/** ExavaultApiRequestLogEntity model */
export type FilesComExavaultApiRequestLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** Name of API Endpoint */
	endpoint?: string | null;
	/** Exavault API Version */
	version?: number | null;
	/** IP of requesting client */
	request_ip?: string | null;
	/** HTTP Method */
	request_method?: string | null;
	/** Error type, if applicable */
	error_type?: string | null;
	/** Error message, if applicable */
	error_message?: string | null;
	/** User-Agent */
	user_agent?: string | null;
	/** HTTP Response Code */
	response_code?: number | null;
	/** `false` if HTTP Response Code is 4xx or 5xx */
	success?: boolean | null;
	/** Duration (in milliseconds) */
	duration_ms?: number | null;
	/** Start Time of Action */
	created_at?: string | null;
};

/** ExpectationEntity model */
export type FilesComExpectationEntity = {
	/** Expectation ID */
	id?: number | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** Expectation name. */
	name?: string | null;
	/** Expectation description. */
	description?: string | null;
	/** Path scope for the expectation. Supports workspace-relative presentation. */
	path?: string | null;
	/** Source glob used to select candidate files. */
	source?: string | null;
	/** Optional source exclusion glob. */
	exclude_pattern?: string | null;
	/** If true, the expectation is disabled. */
	disabled?: boolean | null;
	/** Criteria schema version for this expectation. */
	expectations_version?: number | null;
	/** How this expectation opens windows. */
	trigger?: string | null;
	/** If trigger is `daily`, this specifies how often to run the expectation. */
	interval?: string | null;
	/** If trigger is `daily`, this selects the day number inside the chosen interval. */
	recurring_day?: number | null;
	/** If trigger is `daily`, this selects one or more day numbers inside a `week`, `month`, `quarter`, or `year` interval. */
	recurring_days?: Array<number> | null;
	/** If trigger is `custom_schedule`, the reusable Schedule used instead of the Expectation's schedule fields. */
	schedule_id?: number | null;
	/** If trigger is `custom_schedule`, the 0-based weekdays used by the schedule. */
	schedule_days_of_week?: Array<number> | null;
	/** Set a delivery deadline every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
	schedule_interval_minutes?: number | null;
	/** Times of day in HH:MM format for the Expectation schedule. */
	schedule_times_of_day?: Array<string> | null;
	/** Time zone used by the Expectation schedule. */
	schedule_time_zone?: string | null;
	/** Optional holiday region used by the Expectation schedule. */
	holiday_region?: string | null;
	/** How many seconds before the due boundary the window starts. */
	lookback_interval?: number | null;
	/** Calendar-based replacement due times. Matching dates replace all normal times; holiday exclusions still apply. Calendars specifying different times on the same date conflict. */
	schedule_time_exceptions?: Array<Record<string, FilesComJsonValue>> | null;
	/** How many seconds a schedule-driven window may remain eligible to close as late. */
	late_acceptance_interval?: number | null;
	/** How many quiet seconds are required before final closure. */
	inactivity_interval?: number | null;
	/** Hard-stop duration in seconds for unscheduled expectations. */
	max_open_interval?: number | null;
	/** Versioned success criteria definition for the expectation. Criteria v2 supports optional FTS content validation. */
	criteria?: Record<string, FilesComJsonValue> | null;
	/** Last time this expectation was evaluated. */
	last_evaluated_at?: string | null;
	/** Last time this expectation closed successfully. */
	last_success_at?: string | null;
	/** Last time this expectation closed with a failure result. */
	last_failure_at?: string | null;
	/** Most recent terminal result for this expectation. */
	last_result?: string | null;
	/** Creation time. */
	created_at?: string | null;
	/** Last update time. */
	updated_at?: string | null;
};

/** ExpectationEvaluationEntity model */
export type FilesComExpectationEvaluationEntity = {
	/** ExpectationEvaluation ID */
	id?: number | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** Expectation ID. */
	expectation_id?: number | null;
	/** Evaluation status. */
	status?: string | null;
	/** How the evaluation window was opened. */
	opened_via?: string | null;
	/** When the evaluation row was opened. */
	opened_at?: string | null;
	/** Logical start of the candidate window. */
	window_start_at?: string | null;
	/** Actual candidate cutoff boundary for the window. */
	window_end_at?: string | null;
	/** Logical due boundary for schedule-driven windows. */
	deadline_at?: string | null;
	/** Logical cutoff for late acceptance, when present. */
	late_acceptance_cutoff_at?: string | null;
	/** Hard stop after which the window may not remain open. */
	hard_close_at?: string | null;
	/** When the evaluation row was finalized. */
	closed_at?: string | null;
	/** Captured evidence for files that matched the window. */
	matched_files?: Array<Record<string, FilesComJsonValue>> | null;
	/** Captured evidence for required files that were missing. */
	missing_files?: Array<Record<string, FilesComJsonValue>> | null;
	/** Captured criteria failures for the window, including file-scoped FTS errors and returned validation details. */
	criteria_errors?: Array<string> | null;
	/** Compact evaluator summary payload. */
	summary?: Record<string, FilesComJsonValue> | null;
	/** Creation time. */
	created_at?: string | null;
	/** Last update time. */
	updated_at?: string | null;
};

/** ExpectationIncidentEntity model */
export type FilesComExpectationIncidentEntity = {
	/** Expectation Incident ID */
	id?: number | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** Expectation ID. */
	expectation_id?: number | null;
	/** Incident status. */
	status?: string | null;
	/** When the incident was opened. */
	opened_at?: string | null;
	/** When the most recent failing evaluation contributing to the incident occurred. */
	last_failed_at?: string | null;
	/** When the incident was acknowledged. */
	acknowledged_at?: string | null;
	/** When the current snooze expires. */
	snoozed_until?: string | null;
	/** When the incident was resolved. */
	resolved_at?: string | null;
	/** Evaluation that first opened the incident. */
	opened_by_evaluation_id?: number | null;
	/** Most recent evaluation linked to the incident. */
	last_evaluation_id?: number | null;
	/** Evaluation that resolved the incident. */
	resolved_by_evaluation_id?: number | null;
	/** Compact incident summary payload. */
	summary?: Record<string, FilesComJsonValue> | null;
	/** Creation time. */
	created_at?: string | null;
	/** Last update time. */
	updated_at?: string | null;
};

/** ExternalEventEntity model */
export type FilesComExternalEventEntity = {
	/** Event ID */
	id?: number | null;
	/** Workspace ID */
	workspace_id?: number | null;
	/** Type of event being recorded. */
	event_type?: string | null;
	/** Status of event. */
	status?: string | null;
	/** Event body */
	body?: string | null;
	/** External event create date/time */
	created_at?: string | null;
	/** Link to log file. */
	body_url?: string | null;
};

/** FileActionEntity model */
export type FilesComFileActionEntity = {
	/** Status of file operation. */
	status?: string | null;
	/** If status is pending, this is the id of the File Migration to check for status updates. Delete actions include it whenever the deletion runs as a File Migration, including while it is processing. */
	file_migration_id?: number | null;
};

/** FileCommentEntity model */
export type FilesComFileCommentEntity = {
	/** File Comment ID */
	id?: number | null;
	/** Comment body. */
	body?: string | null;
	/** Reactions to this comment. */
	reactions?: Array<FilesComFileCommentReactionEntity> | null;
};

/** FileCommentReactionEntity model */
export type FilesComFileCommentReactionEntity = {
	/** Reaction ID */
	id?: number | null;
	/** Emoji used in the reaction. */
	emoji?: string | null;
};

/** FileEntity model */
export type FilesComFileEntity = {
	/** File/Folder path */
	path?: string | null;
	/** User ID of the User who created the file/folder */
	created_by_id?: number | null;
	/** ID of the API key that created the file/folder */
	created_by_api_key_id?: number | null;
	/** ID of the AS2 Incoming Message that created the file/folder */
	created_by_as2_incoming_message_id?: number | null;
	/** ID of the Automation that created the file/folder */
	created_by_automation_id?: number | null;
	/** ID of the Bundle Registration that created the file/folder */
	created_by_bundle_registration_id?: number | null;
	/** ID of the Inbox that created the file/folder */
	created_by_inbox_id?: number | null;
	/** ID of the Remote Server that created the file/folder */
	created_by_remote_server_id?: number | null;
	/** ID of the Sync that created the file/folder */
	created_by_sync_id?: number | null;
	/** Custom metadata map of keys and values. Limited to 32 keys, 256 characters per key and 1024 characters per value. */
	custom_metadata?: Record<string, FilesComJsonValue> | null;
	/** File/Folder display name */
	display_name?: string | null;
	/** Type: `directory` or `file`. */
	type?: string | null;
	/** File/Folder size */
	size?: number | null;
	/** File created date/time */
	created_at?: string | null;
	/** User ID of the User who last modified the file/folder */
	last_modified_by_id?: number | null;
	/** ID of the API key that last modified the file/folder */
	last_modified_by_api_key_id?: number | null;
	/** ID of the Automation that last modified the file/folder */
	last_modified_by_automation_id?: number | null;
	/** ID of the Bundle Registration that last modified the file/folder */
	last_modified_by_bundle_registration_id?: number | null;
	/** ID of the Remote Server that last modified the file/folder */
	last_modified_by_remote_server_id?: number | null;
	/** ID of the Sync that last modified the file/folder */
	last_modified_by_sync_id?: number | null;
	/** File last modified date/time, according to the server. This is the timestamp of the last Files.com operation of the file, regardless of what modified timestamp was sent. */
	mtime?: string | null;
	/** File last modified date/time, according to the client who set it. Files.com allows desktop, FTP, SFTP, and WebDAV clients to set modified at times. This allows Desktop<->Cloud syncing to preserve modified at times. */
	provided_mtime?: string | null;
	/** File CRC32 checksum. This is sometimes delayed, so if you get a blank response, wait and try again. */
	crc32?: string | null;
	/** File MD5 checksum. This is sometimes delayed, so if you get a blank response, wait and try again. */
	md5?: string | null;
	/** File SHA1 checksum. This is sometimes delayed, so if you get a blank response, wait and try again. */
	sha1?: string | null;
	/** File SHA256 checksum. This is sometimes delayed, so if you get a blank response, wait and try again. */
	sha256?: string | null;
	/** MIME Type. This is determined by the filename extension and is not stored separately internally. */
	mime_type?: string | null;
	/** Region location */
	region?: string | null;
	/** A short string representing the current user's permissions. Can be `r` (Read),`w` (Write),`d` (Delete), `l` (List) or any combination */
	permissions?: string | null;
	/** Are subfolders locked and unable to be modified? */
	'subfolders_locked?'?: boolean | null;
	/** Is this folder locked and unable to be modified? */
	is_locked?: boolean | null;
	/** Link to download file. Provided only in response to a download request. */
	download_uri?: string | null;
	/** Optional direct connection information for direct Agent transfer attempts */
	direct_connection_info?: FilesComDirectConnectionInfoEntity | null;
	/** Bookmark/priority color of file/folder */
	priority_color?: string | null;
	/** File preview ID */
	preview_id?: number | null;
	/** File preview */
	preview?: FilesComPreviewEntity | null;
};

/** FileMigrationEntity model */
export type FilesComFileMigrationEntity = {
	/** File migration ID */
	id?: number | null;
	/** Source path */
	path?: string | null;
	/** Destination path */
	dest_path?: string | null;
	/** Reason for the failure, if applicable. */
	failure_message?: string | null;
	/** Number of files processed */
	files_moved?: number | null;
	files_total?: number | null;
	/** The type of operation */
	operation?: string | null;
	/** Region */
	region?: string | null;
	/** Status */
	status?: string | null;
	/** Link to download the log file for this migration. */
	log_url?: string | null;
};

/** FileMigrationLogEntity model */
export type FilesComFileMigrationLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** File Migration ID */
	file_migration_id?: number | null;
	/** Destination path, for moves and copies */
	dest_path?: string | null;
	/** Error type, if applicable */
	error_type?: string | null;
	/** Message */
	message?: string | null;
	/** Operation type */
	operation?: string | null;
	/** File path */
	path?: string | null;
	/** Status */
	status?: string | null;
	/** Start Time of Action */
	created_at?: string | null;
};

/** FileUploadPartEntity model */
export type FilesComFileUploadPartEntity = {
	/** Content-Type and File to send */
	send?: Record<string, FilesComJsonValue> | null;
	/** Type of upload */
	action?: string | null;
	/** If `true`, this file exists and you may wish to ask the user for overwrite confirmation */
	ask_about_overwrites?: boolean | null;
	/** Number of parts in the upload */
	available_parts?: number | null;
	/** Date/time of when this Upload part expires and the URL cannot be used any more */
	expires?: string | null;
	/** Additional upload headers to provide as part of the upload */
	headers?: Record<string, FilesComJsonValue> | null;
	/** HTTP Method to use for uploading the part, usually `PUT` */
	http_method?: string | null;
	/** Size in bytes for this part */
	next_partsize?: number | null;
	/** If `true`, multiple parts may be uploaded in parallel. If `false`, be sure to only upload one part at a time, in order. */
	parallel_parts?: boolean | null;
	/** If `true`, parts may be retried. If `false`, a part cannot be retried and the upload should be restarted. */
	retry_parts?: boolean | null;
	/** Additional HTTP parameters to send with the upload */
	parameters?: Record<string, FilesComJsonValue> | null;
	/** Number of this upload part */
	part_number?: number | null;
	/** Size in bytes for the next upload part */
	partsize?: number | null;
	/** New file path */
	path?: string | null;
	/** Reference name for this upload part */
	ref?: string | null;
	/** URI to upload this part to */
	upload_uri?: string | null;
	/** Optional direct connection information for direct Agent transfer attempts */
	direct_connection_info?: FilesComDirectConnectionInfoEntity | null;
};

export type FilesComFormFieldEntity = {
	/** Form field id */
	id?: number | null;
	/** Label to be displayed */
	label?: string | null;
	/** Is this a required field? */
	required?: boolean | null;
	/** Help text to be displayed */
	help_text?: string | null;
	/** Type of Field */
	field_type?: string | null;
	/** Options to display for radio, dropdown, and multi_select */
	options_for_select?: Array<string> | null;
	/** Default option for radio, dropdown, and multi_select */
	default_option?: string | null;
	/** Form field set id */
	form_field_set_id?: number | null;
};

/** FormFieldSetEntity model */
export type FilesComFormFieldSetEntity = {
	/** Form field set id */
	id?: number | null;
	/** Title to be displayed */
	title?: string | null;
	/** Reject answers over 1024 characters or more than 32 answered custom fields to ensure complete file metadata capture */
	require_complete_metadata_capture?: boolean | null;
	/** Layout of the form */
	form_layout?: Array<number> | null;
	/** Associated form field definitions; authenticated form field set responses include historical definitions, while form_layout identifies current fields */
	form_fields?: Array<FilesComFormFieldEntity> | null;
	/** Any associated InboxRegistrations or BundleRegistrations can be saved without providing name */
	skip_name?: boolean | null;
	/** Any associated InboxRegistrations or BundleRegistrations can be saved without providing email */
	skip_email?: boolean | null;
	/** Any associated InboxRegistrations or BundleRegistrations can be saved without providing company */
	skip_company?: boolean | null;
	/** Form Field Set is in use by an active Inbox, Share Link, Partner Channel upload destination, or Shared Trigger. */
	in_use?: boolean | null;
};

/** FtpActionLogEntity model */
export type FilesComFtpActionLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** IP Address of FTP Client */
	remote_ip?: string | null;
	/** IP Address of FTP Server */
	server_ip?: string | null;
	/** Username */
	username?: string | null;
	/** Unique ID of the Session */
	session_uuid?: string | null;
	/** FTP Sequence ID */
	seq_id?: number | null;
	/** Authentication Ciphers */
	auth_ciphers?: string | null;
	/** Action Type */
	action_type?: string | null;
	/** Path as sent by the Client (may not match Files.com path due to user root folders for FTP) */
	path?: string | null;
	/** Path on Files.com */
	true_path?: string | null;
	/** Name of File */
	name?: string | null;
	/** FTP Command Name */
	cmd?: string | null;
	/** FTP Command Param */
	param?: string | null;
	/** FTP Response Code */
	responseCode?: number | null;
	/** FTP Response Message */
	responseMessage?: string | null;
	/** Number of entries returned when listing files and folders */
	entries_returned?: number | null;
	/** Whether FTP Action was successful. */
	success?: boolean | null;
	/** FTP Action status. */
	status?: string | null;
	/** Duration (in milliseconds) */
	duration_ms?: number | null;
	/** Start Time of Action */
	created_at?: string | null;
};

/** GpgKeyEntity model */
export type FilesComGpgKeyEntity = {
	/** GPG key ID. */
	id?: number | null;
	/** Workspace ID (0 for default workspace). */
	workspace_id?: number | null;
	/** GPG key expiration date. */
	expires_at?: string | null;
	/** GPG key name. */
	name?: string | null;
	/** Partner ID who owns this GPG Key, if applicable. */
	partner_id?: number | null;
	/** Name of the Partner who owns this GPG Key, if applicable. */
	partner_name?: string | null;
	/** User ID who owns this GPG Key, if applicable. */
	user_id?: number | null;
	/** MD5 hash of the GPG public key */
	public_key_md5?: string | null;
	/** MD5 hash of the GPG private key. */
	private_key_md5?: string | null;
	/** GPG public key */
	generated_public_key?: string | null;
	/** GPG private key. */
	generated_private_key?: string | null;
	/** GPG private key password. Only required for password protected keys. */
	private_key_password_md5?: string | null;
};

/** GroupEntity model */
export type FilesComGroupEntity = {
	/** Group ID */
	id?: number | null;
	/** Group name */
	name?: string | null;
	/** A list of allowed IPs if applicable. Newline delimited */
	allowed_ips?: string | null;
	/** Comma-delimited list of user IDs who are group administrators (separated by commas) */
	admin_ids?: string | null;
	/** Notes about this group */
	notes?: string | null;
	/** Comma-delimited list of user IDs who belong to this group (separated by commas) */
	user_ids?: string | null;
	/** Comma-delimited list of usernames who belong to this group (separated by commas) */
	usernames?: string | null;
	/** AI Assistant Personality ID assigned to this Group, if any. Users in the Group inherit it unless a direct per-user or Partner assignment overrides it. */
	ai_assistant_personality_id?: number | null;
	/** If true, users in this group can use FTP to login. This will override a false value of `ftp_permission` on the user level. */
	ftp_permission?: boolean | null;
	/** If true, users in this group can use SFTP to login. This will override a false value of `sftp_permission` on the user level. */
	sftp_permission?: boolean | null;
	/** If true, users in this group can use WebDAV to login. This will override a false value of `dav_permission` on the user level. */
	dav_permission?: boolean | null;
	/** If true, users in this group can use the REST API to login. This will override a false value of `restapi_permission` on the user level. */
	restapi_permission?: boolean | null;
	/** If true, users in this group can access the S3-compatible endpoint. This will override a false value of `s3_compatible_endpoint_permission` on the user level. Defaults to false. */
	s3_compatible_endpoint_permission?: boolean | null;
	/** Desktop Configuration Profile ID assigned to this Group, if any. Users in the Group inherit it unless a direct per-user assignment overrides it. */
	desktop_configuration_profile_id?: number | null;
	/** Integration Centric Profile ID assigned to this Group, if any. Users in the Group inherit it unless a direct per-user assignment overrides it. */
	integration_centric_profile_id?: number | null;
	/** Custom Workspace a new Group member will use as their Preferred Workspace if they have no saved preference. The Group must have a Permission in that Workspace. */
	preferred_workspace_id?: number | null;
	/** Site ID */
	site_id?: number | null;
	/** Workspace ID */
	workspace_id?: number | null;
};

/** GroupUserEntity model */
export type FilesComGroupUserEntity = {
	/** Group name */
	group_name?: string | null;
	/** Group ID */
	group_id?: number | null;
	/** User ID */
	user_id?: number | null;
	/** Is this user an administrator of this group? */
	admin?: boolean | null;
	/** Username of the user */
	username?: string | null;
};

/** HistoryExportEntity model */
export type FilesComHistoryExportEntity = {
	/** Workspace of the export. 0 represents the default workspace. A null value means a site-wide export. */
	workspace_id?: number | null;
	/** History Export ID */
	id?: number | null;
	/** Version of the history for the export. */
	history_version?: string | null;
	/** Start date/time of export range. */
	start_at?: string | null;
	/** End date/time of export range. */
	end_at?: string | null;
	/** Status of export. Will be: `building`, `ready`, or `failed` */
	status?: string | null;
	/** Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`,… */
	query_action?: string | null;
	/** Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`, `inbound_s3` */
	query_interface?: string | null;
	/** Return results that are actions performed by the user indicated by this User ID */
	query_user_id?: string | null;
	/** Return results that are file actions related to the file indicated by this File ID */
	query_file_id?: string | null;
	/** Return results that are file actions inside the parent folder specified by this folder ID */
	query_parent_id?: string | null;
	/** Return results that are file actions related to paths matching this pattern. */
	query_path?: string | null;
	/** Return results that are file actions related to files or folders inside folder paths matching this pattern. */
	query_folder?: string | null;
	/** Return results that are file moves originating from paths matching this pattern. */
	query_src?: string | null;
	/** Return results that are file moves with paths matching this pattern as destination. */
	query_destination?: string | null;
	/** Filter results by this IP address. */
	query_ip?: string | null;
	/** Filter results by this username. */
	query_username?: string | null;
	/** If searching for Histories about login failures, this parameter restricts results to failures of this specific type. Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`,… */
	query_failure_type?: string | null;
	/** If searching for Histories about specific objects (such as Users, or API Keys), this parameter restricts results to objects that match this ID. */
	query_target_id?: string | null;
	/** If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username. */
	query_target_name?: string | null;
	/** If searching for Histories about Permissions, this parameter restricts results to permissions of this level. */
	query_target_permission?: string | null;
	/** If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID. */
	query_target_user_id?: string | null;
	/** If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username. */
	query_target_username?: string | null;
	/** If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform. */
	query_target_platform?: string | null;
	/** If searching for Histories about API keys, this parameter restricts results to API keys with this permission set. */
	query_target_permission_set?: string | null;
	/** If `status` is `ready`, this will be a URL where all the results can be downloaded at once as a CSV. */
	results_url?: string | null;
};

/** HistoryExportResultEntity model */
export type FilesComHistoryExportResultEntity = {
	/** Action ID */
	id?: number | null;
	/** When the action happened */
	created_at?: number | null;
	/** When the action happened, in ISO8601 format. */
	created_at_iso8601?: string | null;
	/** User ID */
	user_id?: number | null;
	/** File ID related to the action */
	file_id?: number | null;
	/** ID of the parent folder */
	parent_id?: number | null;
	/** Path of the related action */
	path?: string | null;
	/** Folder in which the action occurred */
	folder?: string | null;
	/** File move originated from this path */
	src?: string | null;
	/** File moved to this destination folder */
	destination?: string | null;
	/** Client IP that performed the action */
	ip?: string | null;
	/** Username of the user that performed the action */
	username?: string | null;
	/** true if this change was performed by a user on a parent site. */
	user_is_from_parent_site?: boolean | null;
	/** What action was taken. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`, `api_key_update`,… */
	action?: string | null;
	/** The type of login failure, if applicable. Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`, `no_web_permission`, `no_directory`, `errno_enoent`, `no_sftp_permission`,… */
	failure_type?: string | null;
	/** Interface through which the action was taken. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`, `inbound_s3` */
	interface?: string | null;
	/** ID of the object (such as Users, or API Keys) on which the action was taken */
	target_id?: number | null;
	/** Name of the User, Group or other object with a name related to this action */
	target_name?: string | null;
	/** Permission level of the action */
	target_permission?: string | null;
	/** Whether or not the action was recursive */
	target_recursive?: boolean | null;
	/** If searching for Histories about API keys, this is when the API key will expire. Represented as a Unix timestamp. */
	target_expires_at?: number | null;
	/** If searching for Histories about API keys, this is when the API key will expire. Represented in ISO8601 format. */
	target_expires_at_iso8601?: string | null;
	/** If searching for Histories about API keys, this represents the permission set of the associated API key */
	target_permission_set?: string | null;
	/** If searching for Histories about API keys, this is the platform on which the action was taken */
	target_platform?: string | null;
	/** If searching for Histories about API keys, this is the username on which the action was taken */
	target_username?: string | null;
	/** If searching for Histories about API keys, this is the User ID on which the action was taken */
	target_user_id?: number | null;
};

/** HolidayCalendarEntity model */
export type FilesComHolidayCalendarEntity = {
	/** Holiday Calendar ID. Set a scheduled resource's `holiday_region` to `custom_` followed by this ID to make it skip the days in this calendar. */
	id?: number | null;
	/** Holiday Calendar name. */
	name?: string | null;
	/** Holiday rules for the calendar. */
	definition?: Record<string, FilesComJsonValue> | null;
	/** Creation time. */
	created_at?: string | null;
	/** Last update time. */
	updated_at?: string | null;
};

/** HolidayRegionEntity model */
export type FilesComHolidayRegionEntity = {
	/** The code representing a region */
	code?: string | null;
	/** The name of the region */
	name?: string | null;
};

export type FilesComImageEntity = {
	/** Image name */
	name?: string | null;
	/** Image URI */
	uri?: string | null;
};

/** InboundS3LogEntity model */
export type FilesComInboundS3LogEntity = {
	/** Request Path. */
	path?: string | null;
	/** Client IP */
	client_ip?: string | null;
	/** S3 Operation Type */
	operation?: string | null;
	/** HTTP Status Code */
	status?: string | null;
	/** AWS Access Key ID */
	aws_access_key?: string | null;
	/** Error message, if applicable */
	error_message?: string | null;
	/** Error type, if applicable */
	error_type?: string | null;
	/** Duration (in milliseconds) */
	duration_ms?: number | null;
	/** Request ID */
	request_id?: string | null;
	/** User Agent */
	user_agent?: string | null;
	/** Start Time of Request */
	created_at?: string | null;
};

/** InboxRecipientEntity model */
export type FilesComInboxRecipientEntity = {
	/** The recipient's company. */
	company?: string | null;
	/** The recipient's name. */
	name?: string | null;
	/** A note sent to the recipient with the inbox. */
	note?: string | null;
	/** The recipient's email address. */
	recipient?: string | null;
	/** When the Inbox was shared with this recipient. */
	sent_at?: string | null;
};

/** InboxRegistrationEntity model */
export type FilesComInboxRegistrationEntity = {
	/** Registration cookie code */
	code?: string | null;
	/** Registrant name */
	name?: string | null;
	/** Registrant company name */
	company?: string | null;
	/** Registrant email address */
	email?: string | null;
	/** Registrant IP Address */
	ip?: string | null;
	/** Clickwrap text that was shown to the registrant */
	clickwrap_body?: string | null;
	/** Id of associated form field set */
	form_field_set_id?: number | null;
	/** Data for form field set with form field ids as keys and user data as values */
	form_field_data?: Record<string, FilesComJsonValue> | null;
	/** Id of associated inbox */
	inbox_id?: number | null;
	/** Id of associated inbox recipient */
	inbox_recipient_id?: number | null;
	/** Title of associated inbox */
	inbox_title?: string | null;
	/** Registration creation date/time */
	created_at?: string | null;
};

/** InboxUploadEntity model */
export type FilesComInboxUploadEntity = {
	inbox_registration?: FilesComInboxRegistrationEntity | null;
	/** Upload path */
	path?: string | null;
	/** Upload date/time */
	created_at?: string | null;
};

/** IntegrationCentricProfileEntity model */
export type FilesComIntegrationCentricProfileEntity = {
	/** Integration Centric Profile ID */
	id?: number | null;
	/** Profile name */
	name?: string | null;
	/** Workspace ID */
	workspace_id?: number | null;
	/** Whether this profile applies to all users in the Workspace by default */
	use_for_all_users?: boolean | null;
	/** Remote Server integrations the user is expected to add and connect. Each entry requires `server_type` and may include a display `name`. */
	expected_remote_servers?: Array<Record<string, FilesComJsonValue>> | null;
};

export type FilesComInvoiceLineItemEntity = {
	/** Invoice Line item Id */
	id?: number | null;
	/** Invoice line item amount */
	amount?: string | null;
	/** Invoice line item created at date/time */
	created_at?: string | null;
	/** Invoice line item description */
	description?: string | null;
	/** Invoice line item type */
	type?: string | null;
	/** Invoice line item service end date/time */
	service_end_at?: string | null;
	/** Invoice line item service start date/time */
	service_start_at?: string | null;
	/** Plan name */
	plan?: string | null;
	/** Site name */
	site?: string | null;
	/** Prepaid bytes purchased for this invoice line item */
	prepaid_bytes?: number | null;
	/** When the prepaid bytes expire */
	prepaid_bytes_expire_at?: string | null;
	/** Total prepaid bytes used for this invoice line item */
	prepaid_bytes_used?: number | null;
	/** Available prepaid bytes for this invoice line item */
	prepaid_bytes_available?: number | null;
};

/** IpAddressEntity model */
export type FilesComIpAddressEntity = {
	/** Unique label for list; used by Zapier and other integrations. */
	id?: string | null;
	/** The object that this public IP address list is associated with. */
	associated_with?: string | null;
	/** Group ID */
	group_id?: number | null;
	/** A list of IP addresses. */
	ip_addresses?: Array<string> | null;
};

/** KeyLifecycleRuleEntity model */
export type FilesComKeyLifecycleRuleEntity = {
	/** Key Lifecycle Rule ID */
	id?: number | null;
	/** Key type for which the rule will apply (gpg, ssh, or api). */
	key_type?: string | null;
	/** Number of days of inactivity before the rule applies. */
	inactivity_days?: number | null;
	/** Number of days after creation before an SSH key expires. Applies only to SSH keys. */
	expiration_days?: number | null;
	/** If true, a default-workspace rule also applies to keys in all workspaces. */
	apply_to_all_workspaces?: boolean | null;
	/** Key Lifecycle Rule name */
	name?: string | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
};

/** LockEntity model */
export type FilesComLockEntity = {
	/** Path */
	path?: string | null;
	/** Lock timeout in seconds */
	timeout?: number | null;
	depth?: string | null;
	/** Does lock apply to subfolders? */
	recursive?: boolean | null;
	/** Arbitrary descriptive label for the lock. Does not change the lock creator or permissions. */
	owner?: string | null;
	scope?: string | null;
	/** Is lock exclusive? */
	exclusive?: boolean | null;
	/** Lock token. Use to release lock. */
	token?: string | null;
	type?: string | null;
	/** Can lock be modified by users other than its creator? */
	allow_access_by_any_user?: boolean | null;
	/** Lock creator user ID */
	user_id?: number | null;
	/** Lock creator username */
	username?: string | null;
};

/** MetadataCategoryEntity model */
export type FilesComMetadataCategoryEntity = {
	/** Metadata Category ID */
	id?: number | null;
	/** Name of the metadata category. */
	name?: string | null;
	/** Map of key names to arrays of allowed values. An empty array means free-form text. */
	definitions?: Record<string, FilesComJsonValue> | null;
	/** Metadata keys that should appear as columns in the UI by default. */
	default_columns?: Array<string> | null;
};

/** NotificationEntity model */
export type FilesComNotificationEntity = {
	/** Notification ID */
	id?: number | null;
	/** Folder path to notify on */
	path?: string | null;
	/** ID of Group to receive notifications */
	group_id?: number | null;
	/** Group name, if a Group ID is set */
	group_name?: string | null;
	/** Group IDs when the notification requires multiple groups */
	group_ids?: Array<number> | null;
	/** Group names when the notification requires multiple groups */
	group_names?: Array<string> | null;
	/** If set, will only notify on actions made by a member of one of the specified groups */
	triggering_group_ids?: Array<number> | null;
	/** If set, will only notify on actions made one of the specified users */
	triggering_user_ids?: Array<number> | null;
	/** Notify when actions are performed by a share recipient? */
	trigger_by_share_recipients?: boolean | null;
	/** If true, will send notifications about a user's own activity to that user. If false, only activity performed by other users (or anonymous users) will be sent in notifications. */
	notify_user_actions?: boolean | null;
	/** Trigger on files copied to this path? */
	notify_on_copy?: boolean | null;
	/** Trigger on files deleted in this path? */
	notify_on_delete?: boolean | null;
	/** Trigger on files downloaded in this path? */
	notify_on_download?: boolean | null;
	/** Trigger on files moved to this path? */
	notify_on_move?: boolean | null;
	/** Trigger on files created/uploaded/updated/changed in this path? */
	notify_on_upload?: boolean | null;
	/** Apply notification recursively? This will enable notifications for each subfolder. */
	recursive?: boolean | null;
	/** The time interval that notifications are aggregated to */
	send_interval?: string | null;
	/** Custom subject line to use for notification emails */
	subject?: string | null;
	/** Custom message to include in notification emails */
	message?: string | null;
	/** Array of filenames (possibly with wildcards) to scope trigger */
	triggering_filenames?: Array<string> | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** Is the user unsubscribed from this notification? */
	unsubscribed?: boolean | null;
	/** The reason that the user unsubscribed */
	unsubscribed_reason?: string | null;
	/** Notification user ID */
	user_id?: number | null;
	/** Notification username */
	username?: string | null;
	/** If true, it means that the recipient at this user's email address has manually unsubscribed from all emails, or had their email "hard bounce", which means that we are unable to send mail to this user's current email address. Notifications will resume if the user changes their email address. */
	suppressed_email?: boolean | null;
};

/** OutboundConnectionLogEntity model */
export type FilesComOutboundConnectionLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** Remote Path. */
	path?: string | null;
	/** End User IP */
	client_ip?: string | null;
	/** Source Remote Server ID */
	src_remote_server_id?: number | null;
	/** Source Remote Server name */
	src_remote_server_name?: string | null;
	/** Destination Remote Server ID */
	dest_remote_server_id?: number | null;
	/** Destination Remote Server name */
	dest_remote_server_name?: string | null;
	/** Operation Type */
	operation?: string | null;
	/** Error message, if applicable */
	error_message?: string | null;
	/** Error operation, if applicable */
	error_operation?: string | null;
	/** Error type, if applicable */
	error_type?: string | null;
	/** Status */
	status?: string | null;
	/** Duration (in milliseconds) */
	duration_ms?: number | null;
	/** Data Length in Bytes. Present for upload actions that transfer data. */
	bytes_uploaded?: number | null;
	/** Data Length in Bytes. Present for download actions that transfer data. */
	bytes_downloaded?: number | null;
	/** Number of entries returned for a folder list action. */
	list_count?: number | null;
	/** Start Time of Action */
	created_at?: string | null;
};

/** PartnerChannelEntity model */
export type FilesComPartnerChannelEntity = {
	/** The unique ID of the Partner Channel. */
	id?: number | null;
	/** ID of the Workspace associated with this Partner Channel. */
	workspace_id?: number | null;
	/** Channel directions. `two_way` enables both directions, `to_partner` enables outgoing downloads, and `from_partner` enables incoming uploads. */
	direction?: string | null;
	/** Use the Channel folder directly for a one-way exchange. Defaults to false. Cannot be changed after creation. Folder name overrides must be blank when enabled, and the Channel must remain one-way. */
	use_channel_root?: boolean | null;
	/** ID of the Partner this Channel belongs to. */
	partner_id?: number | null;
	/** ID of the Partner Channel Template that manages this Channel, if any. */
	partner_channel_template_id?: number | null;
	/** Channel path relative to the Partner root folder. */
	path?: string | null;
	/** Optional Channel-level to-Partner folder name override. */
	to_partner_folder_name?: string | null;
	/** Optional Channel-level from-Partner folder name override. */
	from_partner_folder_name?: string | null;
	/** Optional route path for files uploaded by the Partner. */
	from_partner_route_path?: string | null;
	/** Optional route path for files delivered to the Partner. */
	to_partner_route_path?: string | null;
	/** Managed folder paths inside the to-Partner folder. */
	to_partner_managed_folder_paths?: Array<string> | null;
	/** Managed folder paths inside the from-Partner folder. */
	from_partner_managed_folder_paths?: Array<string> | null;
	/** Form Field Sets attached to From Partner upload destinations. */
	from_partner_upload_forms?: Array<FilesComPartnerChannelUploadFormEntity> | null;
	/** Resolved to-Partner subfolder name. Null when the direction is disabled or uses the Channel folder directly. */
	effective_to_partner_folder_name?: string | null;
	/** Resolved from-Partner subfolder name. Null when the direction is disabled or uses the Channel folder directly. */
	effective_from_partner_folder_name?: string | null;
	/** Resolved Channel folder path. */
	channel_path?: string | null;
	/** Resolved to-Partner folder path. */
	to_partner_folder_path?: string | null;
	/** Resolved from-Partner folder path. */
	from_partner_folder_path?: string | null;
};

/** PartnerChannelTemplateEntity model */
export type FilesComPartnerChannelTemplateEntity = {
	/** The unique ID of the Partner Channel Template. */
	id?: number | null;
	/** ID of the Workspace associated with this Partner Channel Template. */
	workspace_id?: number | null;
	/** Channel directions. `two_way` enables both directions, `to_partner` enables outgoing downloads, and `from_partner` enables incoming uploads. */
	direction?: string | null;
	/** Use the Channel folder directly for a one-way exchange. Defaults to false. Cannot be changed after creation. Folder name overrides must be blank when enabled, and the Template must remain one-way. */
	use_channel_root?: boolean | null;
	/** The name of the Partner Channel Template. */
	name?: string | null;
	/** Channel path relative to the Partner root folder. */
	path?: string | null;
	/** Optional Channel-level to-Partner folder name override. */
	to_partner_folder_name?: string | null;
	/** Optional Channel-level from-Partner folder name override. */
	from_partner_folder_name?: string | null;
	/** Optional route path pattern for files uploaded by the Partner. Supports {{partner_name}}. */
	from_partner_route_path_pattern?: string | null;
	/** Optional route path pattern for files delivered to the Partner. Supports {{partner_name}}. */
	to_partner_route_path_pattern?: string | null;
	/** Managed folder paths inside the to-Partner folder. */
	to_partner_managed_folder_paths?: Array<string> | null;
	/** Managed folder paths inside the from-Partner folder. */
	from_partner_managed_folder_paths?: Array<string> | null;
	/** Form Field Sets attached to From Partner upload destinations. Managed Partner Channels receive copies of these assignments. */
	from_partner_upload_forms?: Array<FilesComPartnerChannelUploadFormEntity> | null;
	/** Resolved to-Partner subfolder name. Null when the direction is disabled or uses the Channel folder directly. */
	effective_to_partner_folder_name?: string | null;
	/** Resolved from-Partner subfolder name. Null when the direction is disabled or uses the Channel folder directly. */
	effective_from_partner_folder_name?: string | null;
};

export type FilesComPartnerChannelUploadFormEntity = {
	/** Upload destination path relative to the From Partner folder. Must be a configured leaf managed folder path, or an empty string for the From Partner folder when no managed folders are configured. */
	path?: string | null;
	/** ID of the Form Field Set answered for uploads to this destination. Must be in the same Workspace and contain at least one custom field. */
	form_field_set_id?: number | null;
};

export type FilesComPartnerConnectionEntity = {
	/** Relationship ID used with DELETE /partner_sites/:id to disconnect. */
	id?: number | null;
	/** This Partner's role in this connection. A host shares local files with the connected site; a guest accesses files shared by the connected site. */
	role?: string | null;
	/** ID of the connected site. */
	site_id?: number | null;
	/** Name of the connected site. */
	site_name?: string | null;
	/** File API path to the connected Host's mount on this site when role is guest. Null when role is host. File access remains subject to the caller's permissions and the Host Partner's grants. */
	mount_path?: string | null;
};

/** PartnerEntity model */
export type FilesComPartnerEntity = {
	/** Allow Partner Admins to change Two-Factor Authentication requirements for Partner Users. */
	allow_bypassing_2fa_policies?: boolean | null;
	/** A list of allowed IPs for this Partner. Newline delimited. Partner User IP access is allowed when the IP matches the Partner, User, or Site allowed IP lists. */
	allowed_ips?: string | null;
	/** Allow Partner Admins to change or reset credentials for users belonging to this Partner. */
	allow_credential_changes?: boolean | null;
	/** Allow Partner Admins to provide GPG keys. */
	allow_providing_gpg_keys?: boolean | null;
	/** Allow Partner Admins to create users. */
	allow_user_creation?: boolean | null;
	/** When `true`, the responsible User or Group receives eligible email copies for Partner Users without their own Responsible Party. Welcome emails trigger a separate onboarding notice. Password recovery links, email verification codes, and signed export links go only to the primary email address. */
	cc_emails_to_responsible_party?: boolean | null;
	/** Approved Connected Sites relationships for this Partner, in both directions. Empty when this Partner has no connections. Read-only. */
	connections?: Array<FilesComPartnerConnectionEntity> | null;
	/** The unique ID of the Partner. */
	id?: number | null;
	/** AI Assistant Personality ID assigned to this Partner, if any. Users in the Partner inherit it unless a direct per-user assignment overrides it. */
	ai_assistant_personality_id?: number | null;
	/** ID of the Workspace associated with this Partner. */
	workspace_id?: number | null;
	/** The name of the Partner. */
	name?: string | null;
	/** Notes about this Partner. */
	notes?: string | null;
	/** Array of User IDs that are Partner Admins for this Partner. */
	partner_admin_ids?: Array<number> | null;
	/** ID of the Partner Channel Template assigned to this Partner. */
	partner_channel_template_id?: number | null;
	/** This site's role for this Partner in Connected Sites relationships. `host` is a Partner this site configured. `guest` is a Partner created by approving another site's connection request; it has no root folder and cannot hold users, permissions, or Partner Channels, or host a connection.… */
	partnership_role?: string | null;
	/** ID of the Group responsible for this Partner. */
	responsible_group_id?: number | null;
	/** ID of the User responsible for this Partner. */
	responsible_user_id?: number | null;
	/** The root folder path for this Partner. */
	root_folder?: string | null;
	/** Show Partner users a simplified home page built from this Partner's Channels. */
	show_partner_channel_home_page?: boolean | null;
	/** Comma-separated list of Tags for this Partner. Tags are used for other features, such as UserLifecycleRules, which can target specific tags. Tags must only contain lowercase letters, numbers, and hyphens. */
	tags?: string | null;
	/** Array of User IDs that belong to this Partner. */
	user_ids?: Array<number> | null;
};

/** PartnerSiteRequestEntity model */
export type FilesComPartnerSiteRequestEntity = {
	/** Partner Site Request ID */
	id?: number | null;
	/** Host Partner ID */
	host_partner_id?: number | null;
	/** Guest Site URL */
	guest_site_url?: string | null;
	/** Request status (pending, approved, rejected) */
	status?: string | null;
	/** Host Site Name */
	host_site_name?: string | null;
	/** Pairing key used to approve this request on the Guest Site */
	pairing_key?: string | null;
	/** Request creation date/time */
	created_at?: string | null;
	/** Request last updated date/time */
	updated_at?: string | null;
};

export type FilesComPaymentLineItemEntity = {
	/** Payment line item amount */
	amount?: string | null;
	/** Payment line item created at date/time */
	created_at?: string | null;
	/** Invoice ID */
	invoice_id?: number | null;
	/** Payment ID */
	payment_id?: number | null;
};

/** PendingWorkEventEntity model */
export type FilesComPendingWorkEventEntity = {
	/** Event ID */
	id?: number | null;
	/** Type of pending work event being recorded. */
	event_type?: string | null;
	/** Status of event. */
	status?: string | null;
	/** Event body. */
	body?: string | null;
	/** Event errors. */
	event_errors?: Array<string> | null;
	/** Event create date/time. */
	created_at?: string | null;
	/** Link to log file. */
	body_url?: string | null;
	/** Folder Behavior ID. */
	folder_behavior_id?: number | null;
};

/** PermissionEntity model */
export type FilesComPermissionEntity = {
	/** Permission ID */
	id?: number | null;
	/** Folder path */
	path?: string | null;
	/** User ID */
	user_id?: number | null;
	/** Username (if applicable) */
	username?: string | null;
	/** Group ID */
	group_id?: number | null;
	/** Group name (if applicable) */
	group_name?: string | null;
	/** Group IDs when this Permission requires membership in every listed group. */
	group_ids?: Array<number> | null;
	/** Group names when this permission requires multiple groups */
	group_names?: Array<string> | null;
	/** Partner ID (if applicable) */
	partner_id?: number | null;
	/** Partner name (if applicable) */
	partner_name?: string | null;
	/** Permission type. See the table referenced in the documentation for an explanation of each permission. */
	permission?: string | null;
	/** Whether this Permission applies to subfolders. Must be true for `admin` Permissions. */
	recursive?: boolean | null;
	/** Site ID */
	site_id?: number | null;
};

export type FilesComPreviewEntity = {
	/** Preview ID */
	id?: number | null;
	/** Preview status. Can be invalid, not_generated, generating, complete, or file_too_large */
	status?: string | null;
	/** Link to download preview */
	download_uri?: string | null;
	/** Preview type. Can be image, pdf, pdf_native, video, audio, or text */
	type?: string | null;
	/** Preview size */
	size?: string | null;
};

/** PublicHostingRequestLogEntity model */
export type FilesComPublicHostingRequestLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** IP Address of Public Hosting Client. */
	remote_ip?: string | null;
	/** IP Address of Public Hosting Server. */
	server_ip?: string | null;
	/** HTTP Request Hostname. */
	hostname?: string | null;
	/** HTTP Request Path. */
	path?: string | null;
	/** HTTP Response Code. */
	responseCode?: number | null;
	/** Whether SFTP Action was successful. */
	success?: boolean | null;
	/** Duration (in milliseconds). */
	duration_ms?: number | null;
	/** Start Time of Action. */
	created_at?: string | null;
	/** The number of bytes transferred for file downloads. */
	bytes_transferred?: number | null;
	/** Method of the HTTP call. */
	http_method?: string | null;
};

/** PublicIpAddressEntity model */
export type FilesComPublicIpAddressEntity = {
	/** The public IP address. */
	ip_address?: string | null;
	/** The name of the frontend server. */
	server_name?: string | null;
	ftp_enabled?: boolean | null;
	sftp_enabled?: boolean | null;
};

/** PublicKeyEntity model */
export type FilesComPublicKeyEntity = {
	/** Public key ID */
	id?: number | null;
	/** Workspace ID (0 for default workspace). */
	workspace_id?: number | null;
	/** Public key title */
	title?: string | null;
	/** Public key created at date/time */
	created_at?: string | null;
	/** Public key expiration date/time */
	expires_at?: string | null;
	/** Is this public key expired? */
	expired?: boolean | null;
	/** Public key fingerprint (MD5) */
	fingerprint?: string | null;
	/** Public key fingerprint (SHA256) */
	fingerprint_sha256?: string | null;
	/** Only returned when generating keys. Can be invalid, not_generated, generating, complete */
	status?: string | null;
	/** Key's most recent login time via SFTP */
	last_login_at?: string | null;
	/** Available for 60 minutes after key creation, only to the API key or login session that requested generation. */
	generated_private_key?: string | null;
	/** Only returned when generating keys. Public key generated for the user. */
	generated_public_key?: string | null;
	/** Username of the user this public key is associated with */
	username?: string | null;
	/** User ID this public key is associated with */
	user_id?: number | null;
};

/** RemoteBandwidthSnapshotEntity model */
export type FilesComRemoteBandwidthSnapshotEntity = {
	/** Site bandwidth ID */
	id?: number | null;
	/** Site sync bandwidth report bytes received */
	sync_bytes_received?: number | null;
	/** Site sync bandwidth report bytes sent */
	sync_bytes_sent?: number | null;
	/** Time the site bandwidth report was logged */
	logged_at?: string | null;
	/** ID of related Remote Server */
	remote_server_id?: number | null;
};

/** RemoteMountBackendEntity model */
export type FilesComRemoteMountBackendEntity = {
	/** Path to the canary file used for health checks. */
	canary_file_path?: string | null;
	/** True if this backend is enabled. */
	enabled?: boolean | null;
	/** Number of consecutive failures before considering the backend unhealthy. */
	fall?: number | null;
	/** True if health checks are enabled for this backend. */
	health_check_enabled?: boolean | null;
	/** Array of recent health check results. */
	health_check_results?: Array<Record<string, FilesComJsonValue>> | null;
	/** Type of health check to perform. */
	health_check_type?: string | null;
	/** Unique identifier for this backend. */
	id?: number | null;
	/** Interval in seconds between health checks. */
	interval?: number | null;
	/** Minimum free CPU percentage required for this backend to be considered healthy. */
	min_free_cpu?: string | null;
	/** Minimum free memory percentage required for this backend to be considered healthy. */
	min_free_mem?: string | null;
	/** Priority of this backend. */
	priority?: number | null;
	/** Path on the remote server to treat as the root of this mount. */
	remote_path?: string | null;
	/** The remote server that this backend is associated with. */
	remote_server_id?: number | null;
	/** The mount ID of the Remote Server Mount that this backend is associated with. */
	remote_server_mount_id?: number | null;
	/** Number of consecutive successes before considering the backend healthy. */
	rise?: number | null;
	/** Status of this backend. */
	status?: string | null;
	/** True if this backend is undergoing maintenance. */
	undergoing_maintenance?: boolean | null;
};

/** RemoteServerConfigurationFileEntity model */
export type FilesComRemoteServerConfigurationFileEntity = {
	/** The remote server ID of the agent */
	id?: number | null;
	/** The permission set for the agent ['read_write', 'read_only', 'write_only'] */
	permission_set?: string | null;
	/** The private key for the agent */
	private_key?: string | null;
	/** Files.com subdomain site name */
	subdomain?: string | null;
	/** The root directory for the agent */
	root?: string | null;
	/** Optional customer-facing name for this Agent installation */
	node_name?: string | null;
	/** Follow symlinks when traversing directories */
	follow_links?: boolean | null;
	/** Preferred network protocol ['udp', 'tcp'] (default udp) */
	prefer_protocol?: string | null;
	/** DNS lookup method ['auto','doh','system'] (default auto) */
	dns?: string | null;
	/** Proxy all outbound traffic through files.com proxy server */
	proxy_all_outbound?: boolean | null;
	/** Custom site endpoint URL */
	endpoint_override?: string | null;
	/** Log file name and location */
	log_file?: string | null;
	/** Log level for the agent logs ['debug', 'info', 'warn', 'error', 'fatal'] (default info) */
	log_level?: string | null;
	/** Log route for agent logs. (default 5) */
	log_rotate_num?: number | null;
	/** Log route size in MB for agent logs. (default 20) */
	log_rotate_size?: number | null;
	/** Maximum number of concurrent jobs (default 500) */
	override_max_concurrent_jobs?: number | null;
	/** Graceful shutdown timeout in seconds (default 15) */
	graceful_shutdown_timeout?: number | null;
	/** File transfer (upload/download) rate limit `<limit>-<period>`, with the given periods: * 'S': second * 'M': minute * 'H': hour * 'D': day Examples: * 5 requests/second: '5-S' * 10 requests/minute: '10-M' * 1000 requests/hour: '1000-H' * 2000 requests/day: '2000-D' */
	transfer_rate_limit?: string | null;
	/** Auto update policy ['manual_trigger', 'critical_only', 'always', 'never'] (default always) */
	auto_update_policy?: string | null;
};

/** RemoteServerCredentialEntity model */
export type FilesComRemoteServerCredentialEntity = {
	/** Remote Server Credential ID */
	id?: number | null;
	/** Workspace ID (0 for default workspace) */
	workspace_id?: number | null;
	/** Internal name for your reference */
	name?: string | null;
	/** Internal description for your reference */
	description?: string | null;
	/** Remote server type. Remote Server Credentials are only valid for a single type of Remote Server. */
	server_type?: string | null;
	/** AWS Access Key. */
	aws_access_key?: string | null;
	/** AWS IAM Role ARN for AssumeRole authentication. */
	s3_assume_role_arn?: string | null;
	/** Session duration in seconds for AssumeRole authentication (900-43200). */
	s3_assume_role_duration_seconds?: number | null;
	/** External ID for AssumeRole authentication. */
	s3_assume_role_external_id?: string | null;
	/** Google Cloud Storage: S3-compatible Access Key. */
	google_cloud_storage_s3_compatible_access_key?: string | null;
	/** Wasabi: Access Key. */
	wasabi_access_key?: string | null;
	/** S3-compatible: Access Key */
	s3_compatible_access_key?: string | null;
	/** Filebase: Access Key. */
	filebase_access_key?: string | null;
	/** Cloudflare: Access Key. */
	cloudflare_access_key?: string | null;
	/** Linode: Access Key */
	linode_access_key?: string | null;
	/** SharePoint: Microsoft Entra tenant ID for app-only authentication. */
	sharepoint_tenant_id?: string | null;
	/** SharePoint: Microsoft Entra application client ID for app-only authentication. */
	sharepoint_client_id?: string | null;
	/** SharePoint: App-only credential type. Either secret or certificate. */
	sharepoint_app_credential_type?: string | null;
	/** Remote server username. */
	username?: string | null;
};

/** RemoteServerEntity model */
export type FilesComRemoteServerEntity = {
	/** Remote Server ID */
	id?: number | null;
	/** If true, this Remote Server is disabled. Updating it clears this flag, except for retired Agent v1 records, which remain disabled. */
	disabled?: boolean | null;
	/** Type of authentication method to use */
	authentication_method?: string | null;
	/** Hostname or IP address. For Agent Remote Servers, the Agent reports the hostname it connects from at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent. */
	hostname?: string | null;
	/** Initial home folder on remote server */
	remote_home_path?: string | null;
	/** Upload staging path. Applies to SFTP only. If a path is provided here, files will first be uploaded to this path on the remote folder and the moved into the final correct path via an SFTP move command. This is required by some remote MFT systems to emulate atomic uploads, which are otherwise not… */
	upload_staging_path?: string | null;
	/** Allow relative paths in SFTP. If true, paths will not be forced to be absolute, allowing operations relative to the user's home directory. */
	allow_relative_paths?: boolean | null;
	/** Internal name for your reference */
	name?: string | null;
	/** Internal description for your reference */
	description?: string | null;
	/** Port for remote server. For Agent Remote Servers, the Agent reports its downstream proxy port at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent. */
	port?: number | null;
	/** If set to always, uploads to this server will be uploaded first to Files.com before being sent to the remote server. This can improve performance in certain access patterns, such as high-latency connections. It will cause data to be temporarily stored in Files.com. If set to auto, we will… */
	buffer_uploads?: string | null;
	/** Max number of parallel connections. Ignored for S3 connections (we will parallelize these as much as possible). */
	max_connections?: number | null;
	/** If true, we will ensure that all communications with this remote server are made through the primary region of the site. This setting can also be overridden by a site-wide setting which will force it to true. */
	pin_to_site_region?: boolean | null;
	/** If set, all communications with this remote server are made through the provided region. */
	pinned_region?: string | null;
	/** ID of Remote Server Credential, if applicable. */
	remote_server_credential_id?: number | null;
	/** S3 bucket name */
	s3_bucket?: string | null;
	/** S3 region */
	s3_region?: string | null;
	/** ARN of the AWS KMS key that encrypts files written to the bucket (SSE-KMS). Leave blank unless your bucket requires a specific key. */
	s3_kms_key_id?: string | null;
	/** AWS Access Key. */
	aws_access_key?: string | null;
	/** AWS IAM Role ARN for AssumeRole authentication. */
	s3_assume_role_arn?: string | null;
	/** Session duration in seconds for AssumeRole authentication (900-43200). */
	s3_assume_role_duration_seconds?: number | null;
	/** External ID for AssumeRole authentication. */
	s3_assume_role_external_id?: string | null;
	/** Remote server certificate */
	server_certificate?: string | null;
	/** Pinned SSH host key or OpenSSH host certificate for SFTP. If omitted, Files.com detects and stores a host key, preferring plain keys over certificates. With `server_certificate=require_match` (the default), the server must present the exact pinned key or certificate and prove it holds the… */
	server_host_key?: string | null;
	/** Remote server type. */
	server_type?: string | null;
	/** Owner's preference for administrator access to this user-owned Remote Server. Null uses the Site policy's default. Only the owner may change it when the Site policy allows user choice. */
	site_admin_access?: boolean | null;
	/** Whether Site and Workspace Administrators can access this Remote Server under the current Site policy. */
	effective_site_admin_access?: boolean | null;
	/** ID of the Integration-Centric user who owns this personal Remote Server, if any. Connections created by Site and Workspace Administrators have no owner. */
	user_id?: number | null;
	/** Workspace ID (0 for default workspace) */
	workspace_id?: number | null;
	/** Should we require SSL? */
	ssl?: string | null;
	/** Remote server username. */
	username?: string | null;
	/** Google Cloud Storage: Bucket Name */
	google_cloud_storage_bucket?: string | null;
	/** Google Cloud Storage: Authentication method. Can be json, hmac, or oauth. */
	google_cloud_storage_authentication_method?: string | null;
	/** Google Cloud Storage: OAuth scope. Can be https://www.googleapis.com/auth/devstorage.read_only or https://www.googleapis.com/auth/devstorage.read_write. */
	google_cloud_storage_oauth_scope?: string | null;
	/** Google Cloud Storage: Project ID */
	google_cloud_storage_project_id?: string | null;
	/** Google Cloud Storage: S3-compatible Access Key. */
	google_cloud_storage_s3_compatible_access_key?: string | null;
	/** Backblaze B2 Cloud Storage: S3 Endpoint */
	backblaze_b2_s3_endpoint?: string | null;
	/** Backblaze B2 Cloud Storage: Bucket name */
	backblaze_b2_bucket?: string | null;
	/** Wasabi: Bucket name */
	wasabi_bucket?: string | null;
	/** Wasabi: Region */
	wasabi_region?: string | null;
	/** Wasabi: Access Key. */
	wasabi_access_key?: string | null;
	/** Either `in_setup` or `complete` */
	auth_status?: string | null;
	/** Describes the authorized account */
	auth_account_name?: string | null;
	/** OneDrive: Either personal or business_other account types */
	one_drive_account_type?: string | null;
	/** SharePoint: Microsoft Entra tenant ID for app-only authentication. */
	sharepoint_tenant_id?: string | null;
	/** SharePoint: Microsoft Entra application client ID for app-only authentication. */
	sharepoint_client_id?: string | null;
	/** SharePoint: If true, this remote server uses Microsoft Entra app-only authentication. */
	sharepoint_app_authentication?: boolean | null;
	/** SharePoint: App-only credential type. Either secret or certificate. */
	sharepoint_app_credential_type?: string | null;
	/** SharePoint: Site URL to scope app-only authentication to a single site. Leave blank to browse all sites. */
	sharepoint_site_url?: string | null;
	/** Azure Blob Storage: Account name */
	azure_blob_storage_account?: string | null;
	/** Azure Blob Storage: Container name */
	azure_blob_storage_container?: string | null;
	/** Azure Blob Storage: Does the storage account has hierarchical namespace feature enabled? */
	azure_blob_storage_hierarchical_namespace?: boolean | null;
	/** Azure Blob Storage: Custom DNS suffix */
	azure_blob_storage_dns_suffix?: string | null;
	/** Azure Files: Storage Account name */
	azure_files_storage_account?: string | null;
	/** Azure Files: Storage Share name */
	azure_files_storage_share_name?: string | null;
	/** Azure Files: Custom DNS suffix */
	azure_files_storage_dns_suffix?: string | null;
	/** S3-compatible: Bucket name */
	s3_compatible_bucket?: string | null;
	/** S3-compatible: endpoint */
	s3_compatible_endpoint?: string | null;
	/** S3-compatible: region */
	s3_compatible_region?: string | null;
	/** S3-compatible: If true, use virtual-hosted-style URLs instead of path-style URLs */
	s3_compatible_virtual_hosted_style?: boolean | null;
	/** S3-compatible: Access Key */
	s3_compatible_access_key?: string | null;
	/** `true` if remote server only accepts connections from dedicated IPs */
	enable_dedicated_ips?: boolean | null;
	/** Custom Domain ID whose dedicated IP addresses are selected when this Remote Server uses dedicated IPs. Must be available to this Remote Server's workspace. Requires enable_dedicated_ips and cannot be combined with an outbound Agent. Set to null to use the site's default dedicated IPs. */
	custom_domain_id?: number | null;
	/** Current eligible public IP addresses for the selected Custom Domain. Any address in this list may originate a connection. Empty when no domain is selected or its configuration is unavailable. Only included in responses for a single Remote Server. */
	outbound_ip_addresses?: Array<string> | null;
	/** Agent file permissions: `read_only`, `write_only`, or `read_write`. Files.com writes this value as `permission_set` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the permissions in… */
	files_agent_permission_set?: string | null;
	/** Agent local root path. Files.com writes this value as `root` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the root in its local configuration file, controlled by the host's system… */
	files_agent_root?: string | null;
	/** Files.com Agent version reported by the Agent at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not update the running Agent. */
	files_agent_version?: string | null;
	/** If true, the Files Agent is up to date. */
	files_agent_up_to_date?: boolean | null;
	/** Latest available Files Agent version */
	files_agent_latest_version?: string | null;
	/** Files Agent supports receiving push updates */
	files_agent_supports_push_updates?: boolean | null;
	/** Whether the Files Agent Proxy recently validated a direct transfer connection. `true` means a direct connection was recently validated (actual availability can vary by client network), `false` means direct transfers are enabled but not currently available, and `null` means direct transfers are… */
	direct_transfer_available?: boolean | null;
	/** Route traffic to outbound on a files-agent */
	outbound_agent_id?: number | null;
	/** Filebase: Bucket name */
	filebase_bucket?: string | null;
	/** Filebase: Access Key. */
	filebase_access_key?: string | null;
	/** Files.com direct link: paired API key prefix. */
	files_api_key_prefix?: string | null;
	/** Cloudflare: Bucket name */
	cloudflare_bucket?: string | null;
	/** Cloudflare: Access Key. */
	cloudflare_access_key?: string | null;
	/** Cloudflare: endpoint */
	cloudflare_endpoint?: string | null;
	/** Dropbox: If true, list Team folders in root? */
	dropbox_teams?: boolean | null;
	/** Linode: Bucket name */
	linode_bucket?: string | null;
	/** Linode: Access Key */
	linode_access_key?: string | null;
	/** Linode: region */
	linode_region?: string | null;
	/** If true, this remote server supports file versioning. This value is determined automatically by Files.com. */
	supports_versioning?: boolean | null;
};

/** RequestEntity model */
export type FilesComRequestEntity = {
	/** Request ID */
	id?: number | null;
	/** Folder path */
	path?: string | null;
	/** Source filename, if applicable */
	source?: string | null;
	/** Destination filename */
	destination?: string | null;
	/** ID of automation that created request */
	automation_id?: number | null;
	/** User making the request (if applicable) */
	user_display_name?: string | null;
};

/** RestoreEntity model */
export type FilesComRestoreEntity = {
	/** Restore files or users deleted on or after this date/time. Don't set this earlier than you need. Can not be greater than 365 days prior to the restore request. */
	earliest_date?: string | null;
	/** Restore Record ID. */
	id?: number | null;
	/** Number of directories that were successfully restored. */
	dirs_restored?: number | null;
	/** Number of directories that were not able to be restored. */
	dirs_errored?: number | null;
	/** Total number of directories processed. */
	dirs_total?: number | null;
	/** Number of files successfully restored. */
	files_restored?: number | null;
	/** Number of files that were not able to be restored. */
	files_errored?: number | null;
	/** Total number of files processed. */
	files_total?: number | null;
	/** Prefix of the files/folders to restore, or a case-insensitive username prefix for a user restore. A trailing slash selects that folder and its contents only; without it, the prefix matches any path beginning with that text. Do not use a leading slash. To restore all deleted items of the selected… */
	prefix?: string | null;
	/** Type of restoration to perform. `files` restores deleted filesystem items. `users` restores deleted users and associated authentication records, plus permissions when `restore_deleted_permissions=true`. A 5-minute grace period allows for batch deletion processes: associated records deleted… */
	restoration_type?: string | null;
	/** If true, we will restore the files in place (into their original paths). If false, we will create a new restoration folder in the root and restore files there. */
	restore_in_place?: boolean | null;
	/** If true, a user restore restores permissions deleted along with the selected users, including permissions removed independently within the 5 minutes before user deletion. Permissions deleted earlier, or before `earliest_date`, remain deleted. An in-place file restore restores user and group… */
	restore_deleted_permissions?: boolean | null;
	/** Number of users successfully restored (only present for `restoration_type=users`). */
	users_restored?: number | null;
	/** Number of users that failed to restore (only present for `restoration_type=users`). */
	users_errored?: number | null;
	/** Total number of users processed (only present for `restoration_type=users`). */
	users_total?: number | null;
	/** Number of API keys restored (only present for `restoration_type=users`). */
	api_keys_restored?: number | null;
	/** Number of public keys restored (only present for `restoration_type=users`). */
	public_keys_restored?: number | null;
	/** Number of two factor authentication methods restored (only present for `restoration_type=users`). */
	two_factor_authentication_methods_restored?: number | null;
	/** Status of the restoration process. */
	status?: string | null;
	/** If true, we will update the last modified timestamp of restored files to today's date. If false, we might trigger File Expiration to delete the file again. */
	update_timestamps?: boolean | null;
	/** Workspace ID for a workspace-scoped restore. `0` means the default site-wide scope. */
	workspace_id?: number | null;
	/** Error messages received while restoring files and/or directories. Only present if there were errors. */
	error_messages?: Array<string> | null;
};

/** ScheduleEntity model */
export type FilesComScheduleEntity = {
	/** Schedule ID. */
	id?: number | null;
	/** Schedule name. */
	name?: string | null;
	/** 0-based weekdays used by the Schedule. 0 is Sunday. */
	schedule_days_of_week?: Array<number> | null;
	/** Times of day in HH:MM format (24-hour). */
	schedule_times_of_day?: Array<string> | null;
	/** Time zone for scheduled times. If not set, times are interpreted as UTC. */
	schedule_time_zone?: string | null;
	/** Optional holiday region on which linked resources do not run. */
	holiday_region?: string | null;
	/** Human-readable Schedule description. */
	human_readable_schedule?: string | null;
	/** Creation time. */
	created_at?: string | null;
	/** Last update time. */
	updated_at?: string | null;
};

/** ScheduledExportEntity model */
export type FilesComScheduledExportEntity = {
	/** Scheduled Export ID */
	id?: number | null;
	/** Name for this scheduled export. */
	name?: string | null;
	/** Export report type. Valid values: folder_size_audit, group_membership_audit, permission_audit, share_link_audit */
	export_type?: string | null;
	/** Human-readable report name. */
	report_name?: string | null;
	/** Options for the report selected by export_type. */
	export_options?: Record<string, FilesComJsonValue> | null;
	/** Site Admin user who receives the completed export e-mail. */
	user_id?: number | null;
	/** If true, this scheduled export will not run. */
	disabled?: boolean | null;
	/** Schedule trigger type: `daily` or `custom_schedule`. */
	trigger?: string | null;
	/** If trigger is `daily`, this specifies how often to run the scheduled export. */
	interval?: string | null;
	/** If trigger is `daily`, this selects the day number inside the chosen interval. */
	recurring_day?: number | null;
	/** If trigger is `daily`, this selects one or more day numbers inside a `week`, `month`, `quarter`, or `year` interval. */
	recurring_days?: Array<number> | null;
	/** If trigger is `custom_schedule`, the reusable Schedule used instead of the scheduled export's schedule fields. */
	schedule_id?: number | null;
	/** If trigger is `custom_schedule`, the 0-based weekdays used by the schedule. */
	schedule_days_of_week?: Array<number> | null;
	/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
	schedule_interval_minutes?: number | null;
	/** Times of day in HH:MM format for the scheduled export schedule. */
	schedule_times_of_day?: Array<string> | null;
	/** Time zone used by the scheduled export schedule. */
	schedule_time_zone?: string | null;
	/** Optional holiday region used by the scheduled export schedule. */
	holiday_region?: string | null;
	/** Human-readable schedule description. */
	human_readable_schedule?: string | null;
	/** Most recent scheduled attempt time, including attempts that failed validation. */
	last_run_at?: string | null;
	/** Most recent Export ID created by this schedule. */
	last_export_id?: number | null;
	/** Validation error from the most recent scheduled attempt. The schedule remains enabled and retries at its next scheduled time. Cleared when an export is successfully created; does not describe errors during export generation. */
	last_error?: string | null;
	/** Creation time. */
	created_at?: string | null;
	/** Last update time. */
	updated_at?: string | null;
};

/** ScimLogEntity model */
export type FilesComScimLogEntity = {
	/** The unique ID of this SCIM request. */
	id?: number | null;
	/** The date and time when this SCIM request occurred. */
	created_at?: string | null;
	/** The path portion of the URL requested. */
	request_path?: string | null;
	/** The HTTP method used for this request. */
	request_method?: string | null;
	/** The HTTP response code returned for this request. */
	http_response_code?: string | null;
	/** The User-Agent header sent with the request. */
	user_agent?: string | null;
	/** The JSON payload sent with the request. */
	request_json?: string | null;
	/** The JSON payload returned in the response. */
	response_json?: string | null;
};

/** SecretEntity model */
export type FilesComSecretEntity = {
	/** Secret ID. */
	id?: number | null;
	/** Workspace ID. 0 means the default workspace. */
	workspace_id?: number | null;
	/** Secret name. */
	name?: string | null;
	/** Internal description for your reference. */
	description?: string | null;
	/** Secret type. */
	secret_type?: string | null;
	/** Non-secret metadata for the Secret type. */
	metadata?: Record<string, FilesComJsonValue> | null;
	/** Names of configured secret value fields. Secret values are never returned. */
	value_field_names?: Array<string> | null;
	/** Secret create date/time. */
	created_at?: string | null;
	/** Secret update date/time. */
	updated_at?: string | null;
};

/** SessionEntity model */
export type FilesComSessionEntity = {
	/** Session ID */
	id?: string | null;
	/** Session language */
	language?: string | null;
	/** Is this session read only? */
	read_only?: boolean | null;
	/** Are insecure SFTP ciphers allowed for this user? (If this is set to true, the site administrator has signaled that it is ok to use less secure SSH ciphers for this user.) */
	sftp_insecure_ciphers?: boolean | null;
};

/** SettingsChangeEntity model */
export type FilesComSettingsChangeEntity = {
	/** The API key id responsible for this change. */
	api_key_id?: number | null;
	/** Markdown-formatted change messages. */
	changes?: Array<string> | null;
	/** The time this change was made. */
	created_at?: string | null;
	/** The user id responsible for this change. */
	user_id?: number | null;
	/** true if this change was performed by Files.com support. */
	user_is_files_support?: boolean | null;
	/** true if this change was performed by a user on a parent site. */
	user_is_from_parent_site?: boolean | null;
	/** The username of the user responsible for this change. */
	username?: string | null;
};

/** SftpActionLogEntity model */
export type FilesComSftpActionLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** IP Address of SFTP Client */
	remote_ip?: string | null;
	/** IP Address of SFTP Server */
	server_ip?: string | null;
	/** Username */
	username?: string | null;
	/** Name of the SFTP Client provided at initial connection */
	ssh_client_identification?: string | null;
	/** Unique ID of the Session */
	session_uuid?: string | null;
	/** SFTP Sequence ID */
	seq_id?: number | null;
	/** Authentication Method */
	auth_method?: string | null;
	/** Authentication Ciphers */
	auth_ciphers?: string | null;
	/** Action Type */
	action_type?: string | null;
	/** Path as sent by the Client (may not match Files.com path due to user root folders for SFTP). */
	path?: string | null;
	/** Path on Files.com */
	true_path?: string | null;
	/** Name of File */
	name?: string | null;
	/** SFTP Response Code Returned to the Client. */
	sftp_response_code?: string | null;
	/** SFTP Response Message Returned to the Client. */
	sftp_response_message?: string | null;
	/** MD5 Hash of the file. Not always available. */
	md5?: string | null;
	/** Size of File That was Uploaded or Downloaded. */
	size?: number | null;
	/** Data Length in Bytes. Present for actions that transfer data. */
	data_length?: number | null;
	/** The number of bytes transferred for uploads and downloads. */
	bytes_transferred?: number | null;
	/** Number of entries returned when listing files and folders */
	entries_returned?: number | null;
	/** Whether SFTP Action was successful. */
	success?: boolean | null;
	/** SFTP Action status. */
	status?: string | null;
	/** Duration (in milliseconds) */
	duration_ms?: number | null;
	/** Start Time of Action */
	created_at?: string | null;
};

/** SftpHostKeyEntity model */
export type FilesComSftpHostKeyEntity = {
	/** If true, use this SFTP Host Key. */
	active?: boolean | null;
	/** Custom Domain ID. If set, this key is used only for that Custom Domain. */
	custom_domain_id?: number | null;
	/** SFTP Host Key ID */
	id?: number | null;
	/** The friendly name of this SFTP Host Key. */
	name?: string | null;
	/** SSH key type */
	key_type?: string | null;
	/** MD5 Fingerprint of the public key */
	fingerprint_md5?: string | null;
	/** SHA256 Fingerprint of the public key */
	fingerprint_sha256?: string | null;
};

/** ShareGroupEntity model */
export type FilesComShareGroupEntity = {
	/** Share Group ID */
	id?: number | null;
	/** Name of the share group */
	name?: string | null;
	/** Additional notes of the share group */
	notes?: string | null;
	/** Owner User ID */
	user_id?: number | null;
	/** A list of share group members */
	members?: Array<FilesComShareGroupMemberEntity> | null;
};

export type FilesComShareGroupMemberEntity = {
	/** Name of the share group member */
	name?: string | null;
	/** Company of the share group member */
	company?: string | null;
	/** Email of the share group member */
	email?: string | null;
};

/** SharedWorkflowEntity model */
export type FilesComSharedWorkflowEntity = {
	/** Shared Workflow ID. */
	id?: number | null;
	/** Name displayed to recipients. */
	name?: string | null;
	/** Description displayed to recipients. */
	description?: string | null;
	/** Revision required when submitting a Shared Workflow run. */
	submission_revision?: string | null;
	/** Current custom questions in display order. */
	form_fields?: Array<FilesComFormFieldEntity> | null;
};

/** SiemHttpDestinationEntity model */
export type FilesComSiemHttpDestinationEntity = {
	/** SIEM HTTP Destination ID */
	id?: number | null;
	/** Name for this Destination */
	name?: string | null;
	/** Destination Type */
	destination_type?: string | null;
	/** Destination Url */
	destination_url?: string | null;
	/** Applicable only for destination type: file. Destination folder path on Files.com. */
	file_destination_path?: string | null;
	/** Applicable only for destination type: file. Generated file format. */
	file_format?: string | null;
	/** Applicable only for destination type: file. Interval, in minutes, between file deliveries. */
	file_interval_minutes?: number | null;
	/** Additional HTTP Headers included in calls to the destination URL */
	additional_headers?: Record<string, FilesComJsonValue> | null;
	/** Whether this SIEM HTTP Destination is currently being sent to or not */
	sending_active?: boolean | null;
	/** Applicable only for destination type: generic. Indicates the type of HTTP body. Can be json_newline or json_array. json_newline is multiple log entries as JSON separated by newlines. json_array is a single JSON array containing multiple log entries as JSON. */
	generic_payload_type?: string | null;
	/** Applicable only for destination types: splunk, splunk_compatible. Authentication token for the destination. */
	splunk_token_masked?: string | null;
	/** Applicable only for destination type: crowdstrike. Authentication token provided by Crowdstrike. */
	crowdstrike_token_masked?: string | null;
	/** Applicable only for destination types: azure, azure_legacy. Immutable ID of the Data Collection Rule. */
	azure_dcr_immutable_id?: string | null;
	/** Applicable only for destination type: azure. Name of the stream in the DCR that represents the destination table. */
	azure_stream_name?: string | null;
	/** Applicable only for destination types: azure, azure_legacy. Client Credentials OAuth Tenant ID. */
	azure_oauth_client_credentials_tenant_id?: string | null;
	/** Applicable only for destination types: azure, azure_legacy. Client Credentials OAuth Client ID. */
	azure_oauth_client_credentials_client_id?: string | null;
	/** Applicable only for destination types: azure, azure_legacy. Client Credentials OAuth Client Secret. */
	azure_oauth_client_credentials_client_secret_masked?: string | null;
	/** Applicable only for destination type: qradar. Basic auth username provided by QRadar. */
	qradar_username?: string | null;
	/** Applicable only for destination type: qradar. Basic auth password provided by QRadar. */
	qradar_password_masked?: string | null;
	/** Applicable only for destination type: solar_winds. Authentication token provided by Solar Winds. */
	solar_winds_token_masked?: string | null;
	/** Applicable only for destination type: new_relic. API key provided by New Relic. */
	new_relic_api_key_masked?: string | null;
	/** Applicable only for destination type: datadog. API key provided by Datadog. */
	datadog_api_key_masked?: string | null;
	/** Whether or not sending is enabled for action logs. */
	action_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	action_entries_sent?: number | null;
	/** Whether or not sending is enabled for sftp_action logs. */
	sftp_action_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	sftp_action_entries_sent?: number | null;
	/** Whether or not sending is enabled for ftp_action logs. */
	ftp_action_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	ftp_action_entries_sent?: number | null;
	/** Whether or not sending is enabled for web_dav_action logs. */
	web_dav_action_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	web_dav_action_entries_sent?: number | null;
	/** Whether or not sending is enabled for sync logs. */
	sync_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	sync_entries_sent?: number | null;
	/** Whether or not sending is enabled for outbound_connection logs. */
	outbound_connection_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	outbound_connection_entries_sent?: number | null;
	/** Whether or not sending is enabled for automation logs. */
	automation_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	automation_entries_sent?: number | null;
	/** Whether or not sending is enabled for api_request logs. */
	api_request_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	api_request_entries_sent?: number | null;
	/** Whether or not sending is enabled for public_hosting_request logs. */
	public_hosting_request_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	public_hosting_request_entries_sent?: number | null;
	/** Whether or not sending is enabled for email logs. */
	email_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	email_entries_sent?: number | null;
	/** Whether or not sending is enabled for exavault_api_request logs. */
	exavault_api_request_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	exavault_api_request_entries_sent?: number | null;
	/** Whether or not sending is enabled for settings_change logs. */
	settings_change_send_enabled?: boolean | null;
	/** Number of log entries sent for the lifetime of this destination. */
	settings_change_entries_sent?: number | null;
	/** Type of URL that was last called. Can be `destination_url` or `azure_oauth_client_credentials_url` */
	last_http_call_target_type?: string | null;
	/** Was the last HTTP call made successful? */
	last_http_call_success?: boolean | null;
	/** Last HTTP Call Response Code */
	last_http_call_response_code?: number | null;
	/** Last HTTP Call Response Body. Large responses are truncated. */
	last_http_call_response_body?: string | null;
	/** Last HTTP Call Error Message if applicable */
	last_http_call_error_message?: string | null;
	/** Time of Last HTTP Call */
	last_http_call_time?: string | null;
	/** Duration of the last HTTP Call in milliseconds */
	last_http_call_duration_ms?: number | null;
	/** Time of Most Recent Successful HTTP Call */
	most_recent_http_call_success_time?: string | null;
	/** Connection Test Entry */
	connection_test_entry?: string | null;
};

/** SiemHttpDestinationEventEntity model */
export type FilesComSiemHttpDestinationEventEntity = {
	/** Event ID */
	id?: number | null;
	/** Type of SIEM event being recorded. */
	event_type?: string | null;
	/** Status of event. */
	status?: string | null;
	/** Event body. */
	body?: string | null;
	/** Event errors. */
	event_errors?: Array<string> | null;
	/** Event create date/time. */
	created_at?: string | null;
	/** Link to log file. */
	body_url?: string | null;
	/** SIEM ID. */
	siem_http_destination_id?: number | null;
};

/** SiteEntity model */
export type FilesComSiteEntity = {
	/** Site Id */
	id?: number | null;
	/** Site name */
	name?: string | null;
	/** Additional extensions that are considered text files */
	additional_text_file_types?: Array<string> | null;
	/** Availability settings for AI features. Each feature requires the site_admins, workspace_admins, folder_admins, and all_users keys. Optional selected_group_members defaults to false; when true, members of at least one group in group_ids get access regardless of the other options. All availability… */
	ai_feature_availability?: Record<string, FilesComJsonValue> | null;
	/** Is SMS two factor authentication allowed? */
	allowed_2fa_method_sms?: boolean | null;
	/** Is TOTP two factor authentication allowed? */
	allowed_2fa_method_totp?: boolean | null;
	/** Is WebAuthn two factor authentication allowed? */
	allowed_2fa_method_webauthn?: boolean | null;
	/** Is yubikey two factor authentication allowed? */
	allowed_2fa_method_yubi?: boolean | null;
	/** Is OTP via email two factor authentication allowed? */
	allowed_2fa_method_email?: boolean | null;
	/** Is OTP via static codes for two factor authentication allowed? */
	allowed_2fa_method_static?: boolean | null;
	/** Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV? */
	allowed_2fa_method_bypass_for_ftp_sftp_dav?: boolean | null;
	/** User ID for the main site administrator */
	admin_user_id?: number | null;
	/** Allow admins to bypass the locked subfolders setting. */
	admins_bypass_locked_subfolders?: boolean | null;
	/** Are manual Bundle names allowed? */
	allow_bundle_names?: boolean | null;
	/** Allow the site-wide two-factor authentication requirement to be overriden on a per-user-basis? */
	allow_user_level_2fa_override?: boolean | null;
	/** Allow the site-wide allowed IP restriction to be overriden on a per-user-basis? */
	allow_user_level_allowed_ip_override?: boolean | null;
	/** Allow per-user overrides of the FTP TLS session reuse requirement? */
	allow_user_level_ftp_tls_session_reuse_override?: boolean | null;
	/** Allow the site-wide FTP SSL requirement to be overriden on a per-user-basis? */
	allow_user_level_ssl_override?: boolean | null;
	/** Comma separated list of allowed Country codes */
	allowed_countries?: string | null;
	/** List of allowed IP addresses */
	allowed_ips?: string | null;
	/** Require Parent Site users entering this Child Site to match its allowed IP addresses in addition to their existing IP restrictions. Applies to all Workspaces. Defaults to false. */
	enforce_parent_site_user_ip_restrictions?: boolean | null;
	/** Create parent directories if they do not exist during uploads? This is primarily used to work around broken upload clients that assume servers will perform this step. */
	always_mkdir_parents?: boolean | null;
	/** Number of days to retain AS2 messages (incoming and outgoing). */
	as2_message_retention_days?: number | null;
	/** If false, rename conflicting files instead of asking for overwrite confirmation. Only applies to web interface. */
	ask_about_overwrites?: boolean | null;
	/** Do Bundle owners receive activity notifications? */
	bundle_activity_notifications?: string | null;
	/** Site-wide Bundle expiration in days */
	bundle_expiration?: number | null;
	/** Maximum visitors per Share Link on this Site. Applies immediately to existing Share Links and across all Workspaces. Null disables the Site-wide cap. */
	bundle_max_uses?: number | null;
	/** Custom error message to show when bundle is not found. */
	bundle_not_found_message?: string | null;
	/** Do Bundles require password protection? */
	bundle_password_required?: boolean | null;
	/** If true, new Share Links created by a user with a primary group will default to that group as owner. */
	bundles_default_owned_by_primary_group?: boolean | null;
	/** List of email domains to disallow when entering a Bundle/Inbox recipients */
	bundle_recipient_blacklist_domains?: Array<string> | null;
	/** Disallow free email domains for Bundle/Inbox recipients? */
	bundle_recipient_blacklist_free_email_domains?: boolean | null;
	/** Do Bundle owners receive registration notification? */
	bundle_registration_notifications?: string | null;
	/** Do Bundles require registration? */
	bundle_require_registration?: boolean | null;
	/** Do Bundles require recipients for sharing? */
	bundle_require_share_recipient?: boolean | null;
	/** If true, new Share Links must send a one-time password to the recipient when they register. Requires bundle_require_share_recipient and cannot be enabled with bundle_password_required. */
	bundle_send_one_time_password_to_recipient_at_registration?: boolean | null;
	/** Do Bundles require internal notes? */
	bundle_require_note?: boolean | null;
	/** Do Bundle creators receive receipts of invitations? */
	bundle_send_shared_receipts?: boolean | null;
	/** Do Bundle uploaders receive upload confirmation notifications? */
	bundle_upload_receipt_notifications?: string | null;
	/** Preview watermark image applied to all bundle items. */
	bundle_watermark_attachment?: FilesComImageEntity | null;
	/** Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value */
	bundle_watermark_value?: Record<string, FilesComJsonValue> | null;
	/** Calculate CRC32 checksums for files? */
	calculate_file_checksums_crc32?: boolean | null;
	/** Calculate MD5 checksums for files? */
	calculate_file_checksums_md5?: boolean | null;
	/** Calculate SHA1 checksums for files? */
	calculate_file_checksums_sha1?: boolean | null;
	/** Calculate SHA256 checksums for files? */
	calculate_file_checksums_sha256?: boolean | null;
	/** If true, administrators on this site's Child Sites, including Folder Admins, can list this site's Default Workspace users and groups and grant them folder permissions and notifications on Child Site paths. */
	child_site_folder_admins_can_see_parent_site_directory?: boolean | null;
	/** If true, Workspace Administrators and Folder Admins in a Custom Workspace can list the Default Workspace users and groups that have permissions in that Workspace and choose them as Email Notification recipients. */
	workspace_folder_admins_can_see_default_workspace_directory?: boolean | null;
	/** Require email authentication, virus, and spam checks for incoming emails to Inboxes and Incoming Email Automations in every Workspace on this site? */
	uploads_via_email_authentication?: boolean | null;
	/** Page link and button color */
	color2_left?: string | null;
	/** Top bar link color */
	color2_link?: string | null;
	/** Page link and button color */
	color2_text?: string | null;
	/** Top bar background color */
	color2_top?: string | null;
	/** Top bar text color */
	color2_top_text?: string | null;
	/** Site main contact name */
	contact_name?: string | null;
	/** Time this site was created */
	created_at?: string | null;
	/** Preferred currency */
	currency?: string | null;
	/** Is this site using a custom namespace for users? */
	custom_namespace?: boolean | null;
	/** Is WebDAV enabled? */
	dav_enabled?: boolean | null;
	/** Use user FTP roots also for WebDAV? */
	dav_user_root_enabled?: boolean | null;
	/** Number of days to keep deleted files */
	days_to_retain_backups?: number | null;
	/** If true, allow public viewers of Bundles with full permissions to use document editing integrations. */
	document_edits_in_bundle_allowed?: boolean | null;
	/** Site default time zone */
	default_time_zone?: string | null;
	/** Is the desktop app enabled? */
	desktop_app?: boolean | null;
	/** Is desktop app session IP pinning enabled? */
	desktop_app_session_ip_pinning?: boolean | null;
	/** Desktop app session lifetime (in hours) */
	desktop_app_session_lifetime?: number | null;
	/** Use legacy checksums mode? */
	legacy_checksums_mode?: boolean | null;
	/** Allow legacy app pairing in all workspaces? Disabled for new sites; existing sites remain enabled until changed. Disabling blocks new pairing exchanges without revoking existing app credentials or affecting OAuth sign-in. Site administrators can re-enable it. */
	legacy_pairing_enabled?: boolean | null;
	/** Time of the last completed legacy app pairing across all workspaces. Failed or incomplete attempts do not count. Read-only; empty until a pairing completes after tracking begins. */
	last_pairing_at?: string | null;
	/** If true, we will migrate all remote server syncs to the new Sync model. */
	migrate_remote_server_sync_to_sync?: boolean | null;
	/** Is OAuth DCR (dynamic client registration) for MCP enabled? */
	mcp_dcr_enabled?: boolean | null;
	/** Is the mobile app enabled? */
	mobile_app?: boolean | null;
	/** Is mobile app session IP pinning enabled? */
	mobile_app_session_ip_pinning?: boolean | null;
	/** Mobile app session lifetime (in hours) */
	mobile_app_session_lifetime?: number | null;
	/** Comma separated list of disallowed Country codes */
	disallowed_countries?: string | null;
	/** If true, all AI features are disabled for this site. */
	disable_all_ai_features?: boolean | null;
	/** If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain. */
	disable_files_certificate_generation?: boolean | null;
	/** Are notifications disabled? */
	disable_notifications?: boolean | null;
	/** If true, file operations produce file_action.activity.v1 EventChannel events in all workspaces. Defaults to false; subscription filters and workspace access still control delivery. */
	file_activity_events_enabled?: boolean | null;
	/** Is password reset disabled? */
	disable_password_reset?: boolean | null;
	/** Custom domain */
	domain?: string | null;
	/** Allow eligible Remote Server Mount and Files.com Agent transfer URLs to use the Site's custom domain. Enabling can serve file content from the same hostname as the signed-in web app. Disabled by default. */
	dangerously_use_custom_domain_for_transfer_urls?: boolean | null;
	/** Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain? */
	domain_hsts_header?: boolean | null;
	/** Letsencrypt chain to use when registering SSL Certificate for domain. No longer used as of 2026. */
	domain_letsencrypt_chain?: string | null;
	/** Main email for this site */
	email?: string | null;
	/** Are FedRAMP security restrictions enabled for this site? */
	fedramp?: boolean | null;
	/** Allow other Files.com sites to use this site's API keys for native Files.com Remote Server connections? Defaults to true and applies to all keys and workspaces on this site. When false, new pairings and access through existing connections are rejected without revoking keys or deleting… */
	files_com_remote_server_enabled?: boolean | null;
	/** Is FTP enabled? */
	ftp_enabled?: boolean | null;
	/** Reply-to email for this site */
	reply_to_email?: string | null;
	/** If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider. */
	non_sso_groups_allowed?: boolean | null;
	/** If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider. */
	non_sso_users_allowed?: boolean | null;
	/** If true, permissions for this site must be bound to a group (not a user). */
	folder_permissions_groups_only?: boolean | null;
	/** Allow group admins to create users in their groups */
	group_admins_can_add_users?: boolean | null;
	/** Allow group admins to add or remove existing users in their groups */
	group_admins_can_manage_group_memberships?: boolean | null;
	/** Allow group admins to delete users in their groups */
	group_admins_can_delete_users?: boolean | null;
	/** Allow group admins to enable or disable users in their groups */
	group_admins_can_enable_disable_users?: boolean | null;
	/** Allow group admins to modify users in their groups */
	group_admins_can_modify_users?: boolean | null;
	/** Allow group admins to exempt users in their groups from lifecycle rules */
	group_admins_can_bypass_user_lifecycle_rules?: boolean | null;
	/** Allow group admins to reset passwords for users in their groups */
	group_admins_can_reset_passwords?: boolean | null;
	/** Allow group admins to set password authentication method */
	group_admins_can_set_user_password?: boolean | null;
	/** Is there a signed HIPAA BAA between Files.com and this site? */
	hipaa?: boolean | null;
	/** Branded icon 128x128 */
	icon128?: FilesComImageEntity | null;
	/** Branded icon 16x16 */
	icon16?: FilesComImageEntity | null;
	/** Branded icon 32x32 */
	icon32?: FilesComImageEntity | null;
	/** Branded icon 48x48 */
	icon48?: FilesComImageEntity | null;
	/** Can files be modified? */
	immutable_files_set_at?: string | null;
	/** Administrator access to user-owned Remote Servers in every Workspace: always_visible (default), never_visible, user_choice_default_visible, or user_choice_default_personal. Forced modes override owner preferences; choice modes use the preference or their default. */
	integration_centric_remote_server_admin_access?: string | null;
	/** Include password in emails to new users? */
	include_password_in_welcome_email?: boolean | null;
	/** Site default language */
	language?: string | null;
	/** Login help text */
	login_help_text?: string | null;
	/** Branded logo */
	logo?: FilesComImageEntity | null;
	/** Branded login page background */
	login_page_background_image?: FilesComImageEntity | null;
	/** Number of prior passwords to disallow */
	max_prior_passwords?: number | null;
	/** Site settings managed by the parent site. Each key identifies a managed setting, with a null value. Non-secret effective values are returned in their own Site settings fields. */
	managed_site_settings?: Record<string, FilesComJsonValue> | null;
	/** A message to show users when they connect via FTP or SFTP. */
	motd_text?: string | null;
	/** Show message to users connecting via FTP */
	motd_use_for_ftp?: boolean | null;
	/** Show message to users connecting via SFTP */
	motd_use_for_sftp?: boolean | null;
	/** Next billing amount */
	next_billing_amount?: string | null;
	/** Next billing date */
	next_billing_date?: string | null;
	/** If true, allows users to use a document editing integration. */
	office_integration_available?: boolean | null;
	/** Which document editing integration to support. Files.com Editor or Microsoft Office for the Web. */
	office_integration_type?: string | null;
	/** Link to scheduling a meeting with our Sales team */
	oncehub_link?: string | null;
	/** Use servers in the USA only? */
	opt_out_global?: boolean | null;
	/** Is this site's billing overdue? */
	overdue?: boolean | null;
	/** Shortest password length for users */
	password_min_length?: number | null;
	/** Require a letter in passwords? */
	password_require_letter?: boolean | null;
	/** Require lower and upper case letters in passwords? */
	password_require_mixed?: boolean | null;
	/** Require a number in passwords? */
	password_require_number?: boolean | null;
	/** Require special characters in password? */
	password_require_special?: boolean | null;
	/** Require passwords that have not been previously breached? (see https://haveibeenpwned.com/) */
	password_require_unbreached?: boolean | null;
	/** Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords? */
	password_requirements_apply_to_bundles?: boolean | null;
	/** Number of days password is valid */
	password_validity_days?: number | null;
	/** Site phone number */
	phone?: string | null;
	/** If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings. */
	pin_all_remote_servers_to_site_region?: boolean | null;
	/** If true, we will prevent non-administrators from receiving any permissions directly on the root folder. This is commonly used to prevent the accidental application of permissions. */
	prevent_root_permissions_for_non_site_admins?: boolean | null;
	/** If true, protocol access permissions on users will be ignored, and only protocol access permissions set on Groups will be honored. Make sure that your current user is a member of a group with API permission when changing this value to avoid locking yourself out of your site. */
	protocol_access_groups_only?: boolean | null;
	/** Require two-factor authentication for all users? */
	require_2fa?: boolean | null;
	/** If true, only site admins may create, modify, or delete any behavior at the site root, or a skip that would disable one. */
	restrict_root_folder_behaviors_to_site_admins?: boolean | null;
	/** If true, supported protective behaviors at the site root also apply within named workspaces. Requires restrict_root_folder_behaviors_to_site_admins to be enabled. */
	root_folder_behaviors_apply_to_workspaces?: boolean | null;
	/** If true, SSO users using the default user-level two-factor authentication setting are exempt from the site-wide two-factor authentication requirement. */
	require_2fa_exempt_all_sso_users?: boolean | null;
	/** If set, requirement for two-factor authentication has been scheduled to end on this date-time. */
	require_2fa_stop_time?: string | null;
	/** Auto-removes bundles for disabled/deleted users and enforces bundle expiry within user access period. */
	revoke_bundle_access_on_disable_or_delete?: boolean | null;
	/** What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)? */
	require_2fa_user_type?: string | null;
	/** If true, we will hide the 'Remember Me' box on Inbox and Bundle registration pages, requiring that the user logout and log back in every time they visit the page. */
	require_logout_from_bundles_and_inboxes?: boolean | null;
	/** Current session */
	session?: FilesComSessionEntity | null;
	/** Is the S3-compatible endpoint enabled for all users and workspaces on this site? Defaults to true. When false, user and group S3 permissions do not allow access. */
	s3_compatible_endpoint_enabled?: boolean | null;
	/** Is SFTP enabled? */
	sftp_enabled?: boolean | null;
	/** Finalize partial SFTP uploads from interrupted connections? Default: true. */
	sftp_finalize_partial_uploads?: boolean | null;
	/** Sftp Host Key Type */
	sftp_host_key_type?: string | null;
	/** Id of the currently selected custom SFTP Host Key */
	active_sftp_host_key_id?: number | null;
	/** Ids of the selected custom SFTP Host Keys */
	active_sftp_host_key_ids?: Array<number> | null;
	/** If true, we will allow weak and known insecure ciphers to be used for SFTP connections. Enabling this setting severely weakens the security of your site and it is not recommend, except as a last resort for compatibility. */
	sftp_insecure_ciphers?: boolean | null;
	/** If true, we will allow weak Diffie Hellman parameters to be used within ciphers for SFTP that are otherwise on our secure list. This has the effect of making the cipher weaker than our normal threshold for security, but is required to support certain legacy or broken SSH and MFT clients.… */
	sftp_insecure_diffie_hellman?: boolean | null;
	/** Use user FTP roots also for SFTP? */
	sftp_user_root_enabled?: boolean | null;
	/** Allow bundle creation */
	sharing_enabled?: boolean | null;
	/** Show log in link in user notifications? */
	show_user_notifications_log_in_link?: boolean | null;
	/** Show request access link for users without access? Currently unused. */
	show_request_access_link?: boolean | null;
	/** Custom site footer text for authenticated pages */
	site_footer?: string | null;
	/** Custom site header text for authenticated pages */
	site_header?: string | null;
	/** Custom site footer text for public pages */
	site_public_footer?: string | null;
	/** Custom site header text for public pages */
	site_public_header?: string | null;
	/** SMTP server hostname or IP */
	smtp_address?: string | null;
	/** SMTP server authentication type */
	smtp_authentication?: string | null;
	/** From address to use when mailing through custom SMTP */
	smtp_from?: string | null;
	/** SMTP server port */
	smtp_port?: number | null;
	/** Custom SMTP encryption mode: if_available (default) uses STARTTLS when offered and otherwise sends credentials and messages unencrypted. A certificate-verified STARTTLS connection automatically changes if_available to require unless smtp_ssl is managed by a parent policy. require requires… */
	smtp_ssl?: string | null;
	/** SMTP server username */
	smtp_username?: string | null;
	/** Session expiry in minutes */
	session_expiry_minutes?: number | null;
	/** Allow snapshot share links creation */
	snapshot_sharing_enabled?: boolean | null;
	/** Require TLS-protected FTP data connections to reuse the control connection TLS session? Applies to all workspaces. */
	ftp_tls_session_reuse_required?: boolean | null;
	/** Is SSL required? Disabling this is insecure. */
	ssl_required?: boolean | null;
	/** Site subdomain */
	subdomain?: string | null;
	/** If switching plans, when does the new plan take effect? */
	switch_to_plan_date?: string | null;
	/** Number of days left in trial */
	trial_days_left?: number | null;
	/** When does this Site trial expire? */
	trial_until?: string | null;
	/** If using custom SMTP, should we use dedicated IPs to deliver emails? */
	use_dedicated_ips_for_smtp?: boolean | null;
	/** Allow uploaders to set `provided_modified_at` for uploaded files? */
	use_provided_modified_at?: boolean | null;
	/** User of current session */
	user?: FilesComUserEntity | null;
	/** Will users be locked out after incorrect login attempts? */
	user_lockout?: boolean | null;
	/** How many hours to lock user out for failed password? */
	user_lockout_lock_period?: number | null;
	/** Number of login tries within `user_lockout_within` hours before users are locked out */
	user_lockout_tries?: number | null;
	/** Number of hours for user lockout window */
	user_lockout_within?: number | null;
	/** Enable User Requests feature */
	user_requests_enabled?: boolean | null;
	/** Send email to site admins when a user request is received? */
	user_requests_notify_admins?: boolean | null;
	/** Allow users to create their own API keys? */
	users_can_create_api_keys?: boolean | null;
	/** Allow users to create their own SSH keys? */
	users_can_create_ssh_keys?: boolean | null;
	/** How usernames are displayed in the web UI. Can be `username_only`, `full_name_only`, `full_name_username`, `full_name_company`, or `full_name_username_company`. */
	username_display?: string | null;
	/** Custom text send in user welcome email */
	welcome_custom_text?: string | null;
	/** Custom footer text for system-generated emails (as Markdown). Supports standard strftime date/time patterns like %Y (4-digit year), %m (month), %d (day). */
	email_footer_custom_text?: string | null;
	/** Copy welcome emails to this address when the email contains neither a create-password link nor a password. */
	welcome_email_cc?: string | null;
	/** Include this email subject in welcome emails if enabled */
	welcome_email_subject?: string | null;
	/** Will the welcome email be sent to new users? */
	welcome_email_enabled?: boolean | null;
	/** Does the welcome screen appear? */
	welcome_screen?: string | null;
	/** Does FTP user Windows emulation mode? */
	windows_mode_ftp?: boolean | null;
};

/** SiteSubdomainRedirectEntity model */
export type FilesComSiteSubdomainRedirectEntity = {
	/** Site subdomain redirect ID. */
	id?: number | null;
	/** Files.com subdomain that continues to route to the current site subdomain. */
	subdomain?: string | null;
	/** When this redirect was created. */
	created_at?: string | null;
	/** When this redirect was last updated. */
	updated_at?: string | null;
};

/** SnapshotEntity model */
export type FilesComSnapshotEntity = {
	/** The snapshot's unique ID. */
	id?: number | null;
	/** When the snapshot expires. */
	expires_at?: string | null;
	/** When the snapshot was finalized. */
	finalized_at?: string | null;
	/** A name for the snapshot. */
	name?: string | null;
	/** The user that created this snapshot, if applicable. */
	user_id?: number | null;
	/** The bundle using this snapshot, if applicable. */
	bundle_id?: number | null;
	/** Workspace ID. `0` means the default workspace. */
	workspace_id?: number | null;
	/** Shared Workflow for which the Snapshot was created. */
	shared_workflow_id?: number | null;
};

/** SsoEventEntity model */
export type FilesComSsoEventEntity = {
	/** Event ID */
	id?: number | null;
	/** Type of SSO event being recorded. */
	event_type?: string | null;
	/** Status of event. */
	status?: string | null;
	/** Event body. */
	body?: string | null;
	/** Event errors. */
	event_errors?: Array<string> | null;
	/** Event create date/time. */
	created_at?: string | null;
	/** Link to log file. */
	body_url?: string | null;
	/** User ID. */
	user_id?: number | null;
	/** Username on Files.com for the SSO login attempt. */
	username?: string | null;
	/** Identity Provider UID for the SSO login attempt. */
	idp_uid?: string | null;
	/** SSO provider for the SSO login attempt. */
	provider?: string | null;
	/** SSO provider label for the SSO login attempt. */
	provider_label?: string | null;
	/** IP address for the SSO login attempt. */
	ip?: string | null;
	/** Region for the SSO login attempt. */
	region?: string | null;
};

/** SsoStrategyEntity model */
export type FilesComSsoStrategyEntity = {
	/** SSO Protocol */
	protocol?: string | null;
	/** Provider name */
	provider?: string | null;
	/** Custom label for the SSO provider on the login page. */
	label?: string | null;
	/** URL holding a custom logo for the SSO provider on the login page. */
	logo_url?: string | null;
	/** ID */
	id?: number | null;
	/** Is strategy enabled? This may become automatically set to `false` after a high number and duration of failures. */
	enabled?: boolean | null;
	/** Count of users with this SSO Strategy */
	user_count?: number | null;
	/** Identity provider sha256 cert fingerprint if saml_provider_metadata_url is not available. */
	saml_provider_cert_fingerprint?: string | null;
	/** Identity provider issuer url */
	saml_provider_issuer_url?: string | null;
	/** Custom identity provider metadata */
	saml_provider_metadata_content?: string | null;
	/** Metadata URL for the SAML identity provider */
	saml_provider_metadata_url?: string | null;
	/** Identity provider SLO endpoint */
	saml_provider_slo_target_url?: string | null;
	/** Identity provider SSO endpoint if saml_provider_metadata_url is not available. */
	saml_provider_sso_target_url?: string | null;
	/** SCIM authentication type. */
	scim_authentication_method?: string | null;
	/** SCIM username. */
	scim_username?: string | null;
	/** SCIM OAuth Access Token. Only returned when the token is first issued or reset. */
	scim_oauth_access_token?: string | null;
	/** SCIM OAuth Access Token Expiration Time. */
	scim_oauth_access_token_expires_at?: string | null;
	/** Subdomain or domain name for your auth provider. Example: `https://[subdomain].okta.com/` */
	subdomain?: string | null;
	/** Auto-provision users? */
	provision_users?: boolean | null;
	/** Auto-provision group membership based on group memberships on the SSO side? */
	provision_groups?: boolean | null;
	/** Auto-deprovision users? */
	deprovision_users?: boolean | null;
	/** Auto-deprovision group membership based on group memberships on the SSO side? */
	deprovision_groups?: boolean | null;
	/** Method used for deprovisioning users. */
	deprovision_behavior?: string | null;
	/** Comma-separated list of group names for groups to automatically add all auto-provisioned users to. */
	provision_group_default?: string | null;
	/** Comma-separated list of group names for groups (with optional wildcards) that will be excluded from auto-provisioning. */
	provision_group_exclusion?: string | null;
	/** Comma-separated list of group names for groups (with optional wildcards) that will be auto-provisioned. */
	provision_group_inclusion?: string | null;
	/** Comma or newline separated list of group names (with optional wildcards) to require membership for user provisioning. */
	provision_group_required?: string | null;
	/** Comma-separated list of group names whose members will be created with email_signup authentication. */
	provision_email_signup_groups?: string | null;
	/** Comma-separated list of group names used to grant or remove Read-Only Site Admin access for users on this SSO provider. When this list is nonempty and a directory sync changes a user's group membership, membership in at least one listed group grants this access; membership in none removes it,… */
	provision_readonly_site_admin_groups?: string | null;
	/** Comma-separated list of group names used to grant or remove Site Admin access for users on this SSO provider. When this list is nonempty and a directory sync changes a user's group membership, membership in at least one listed group grants this access; membership in none removes it, including… */
	provision_site_admin_groups?: string | null;
	/** Comma-separated list of group names whose members will be provisioned as Group Admins. */
	provision_group_admin_groups?: string | null;
	provision_attachments_permission?: boolean | null;
	/** Auto-provisioned users get WebDAV permission? */
	provision_dav_permission?: boolean | null;
	/** Auto-provisioned users get FTP permission? */
	provision_ftp_permission?: boolean | null;
	/** Auto-provisioned users get SFTP permission? */
	provision_sftp_permission?: boolean | null;
	/** Default time zone for auto provisioned users. */
	provision_time_zone?: string | null;
	/** Default company for auto provisioned users. */
	provision_company?: string | null;
	/** 2FA required setting for auto provisioned users. `use_system_setting` uses the site-wide setting, including SSO exemptions. `always_require` and `never_require` override the site-wide setting when user-level overrides are allowed. */
	provision_require_2fa?: string | null;
	/** File System layout to use for auto provisioned users. */
	provision_filesystem_layout?: string | null;
	/** URL-friendly, unique identifier for Azure SAML configuration */
	provider_identifier?: string | null;
	/** Base DN for looking up users in LDAP server */
	ldap_base_dn?: string | null;
	/** Domain name that will be appended to LDAP usernames */
	ldap_domain?: string | null;
	/** Should this strategy be displayed on the login page? */
	display_on_login_page?: boolean | null;
	/** Username domain that can publicly discover this SSO provider on this site. Set to null to turn off discovery. */
	public_sso_domain?: string | null;
	/** LDAP host */
	ldap_host?: string | null;
	/** LDAP backup host */
	ldap_host_2?: string | null;
	/** LDAP backup host */
	ldap_host_3?: string | null;
	/** LDAP port */
	ldap_port?: number | null;
	/** Use LDAP server settings for scheduled provisioning while using this SSO provider for authentication? */
	ldap_provisioning_enabled?: boolean | null;
	/** Use secure LDAP? */
	ldap_secure?: boolean | null;
	/** How to validate the LDAP server certificate. `require_match` validates the certificate chain and hostname; `allow_any` disables certificate validation. */
	ldap_server_certificate?: string | null;
	/** LDAP server type */
	ldap_type?: string | null;
	/** Username for signing in to LDAP server. */
	ldap_username?: string | null;
	/** LDAP username field */
	ldap_username_field?: string | null;
};

/** StatusEntity model */
export type FilesComStatusEntity = {
	/** Status HTTP code */
	code?: number | null;
	/** Error message */
	message?: string | null;
	/** Status message */
	status?: string | null;
	/** Additional data */
	data?: FilesComAutoEntity | null;
	/** A list of api errors */
	errors?: Array<FilesComErrorsEntity> | null;
	/** Required Clickwrap id */
	clickwrap_id?: number | null;
	/** Required Clickwrap body */
	clickwrap_body?: string | null;
};

/** StyleEntity model */
export type FilesComStyleEntity = {
	/** Style ID */
	id?: number | null;
	/** Folder path */
	path?: string | null;
	/** Logo */
	logo?: FilesComImageEntity | null;
	/** URL to open when a public visitor clicks the logo */
	logo_click_href?: string | null;
	/** Logo thumbnail */
	thumbnail?: FilesComImageEntity | null;
};

/** SyncEntity model */
export type FilesComSyncEntity = {
	/** Sync ID */
	id?: number | null;
	/** Name for this sync job */
	name?: string | null;
	/** Description for this sync job */
	description?: string | null;
	/** Site ID this sync belongs to */
	site_id?: number | null;
	/** Workspace ID this sync belongs to */
	workspace_id?: number | null;
	/** User who created or owns this sync */
	user_id?: number | null;
	/** Absolute source path for the sync */
	src_path?: string | null;
	/** Absolute destination path for the sync */
	dest_path?: string | null;
	/** Remote server ID for the source (if remote) */
	src_remote_server_id?: number | null;
	/** Remote server ID for the destination (if remote) */
	dest_remote_server_id?: number | null;
	/** Source site ID if syncing from a child or partner site */
	src_site_id?: number | null;
	/** Destination site ID if syncing to a child or partner site */
	dest_site_id?: number | null;
	/** Is this a two-way sync? */
	two_way?: boolean | null;
	/** Keep files after copying? */
	keep_after_copy?: boolean | null;
	/** Delete empty folders after sync? */
	delete_empty_folders?: boolean | null;
	/** Is this sync disabled? */
	disabled?: boolean | null;
	/** Trigger type: daily, custom_schedule, or manual */
	trigger?: string | null;
	/** Some MFT services request an empty file (known as a trigger file) to signal the sync is complete and they can begin further processing. If trigger_file is set, a zero-byte file will be sent at the end of the sync. */
	trigger_file?: string | null;
	/** If true, the trigger file will be sent at the end of a successful sync even when no files were transferred. */
	always_write_trigger_file?: boolean | null;
	/** Array of glob patterns to include */
	include_patterns?: Array<string> | null;
	/** Array of glob patterns to exclude */
	exclude_patterns?: Array<string> | null;
	/** When this sync was created */
	created_at?: string | null;
	/** When this sync was last updated */
	updated_at?: string | null;
	/** Frequency in minutes between syncs. If set, this value must be greater than or equal to the `remote_sync_interval` value for the site's plan. If left blank, the plan's `remote_sync_interval` will be used. This setting is only used if `trigger` is empty. */
	sync_interval_minutes?: number | null;
	/** If trigger is `daily`, this specifies how often to run this sync. One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end` */
	interval?: string | null;
	/** If trigger type is `daily`, this specifies a day number to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
	recurring_day?: number | null;
	/** If trigger type is `daily`, this specifies one or more day numbers to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
	recurring_days?: Array<number> | null;
	/** If trigger is `custom_schedule`, the reusable Schedule used instead of the sync's schedule fields. */
	schedule_id?: number | null;
	/** If trigger is `custom_schedule`, Custom schedule description for when the sync should be run. 0-based days of the week. 0 is Sunday, 1 is Monday, etc. */
	schedule_days_of_week?: Array<number> | null;
	/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
	schedule_interval_minutes?: number | null;
	/** Times of day to run in HH:MM format. For `custom_schedule`, run at these times on specified days of week. For `daily`, run at these times on the scheduled interval date. */
	schedule_times_of_day?: Array<string> | null;
	/** Time zone for the schedule. If not set, times are interpreted as UTC. */
	schedule_time_zone?: string | null;
	/** Skip the sync if there is a formal, observed holiday for this region. */
	holiday_region?: string | null;
	/** The latest run of this sync */
	latest_sync_run?: FilesComSyncRunEntity | null;
};

/** SyncLogEntity model */
export type FilesComSyncLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** Sync ID */
	sync_id?: number | null;
	/** External Event ID used by legacy syncs */
	external_event_id?: number | null;
	/** Sync Run ID */
	sync_run_id?: number | null;
	/** Error type, if applicable */
	error_type?: string | null;
	/** Message */
	message?: string | null;
	/** Operation type */
	operation?: string | null;
	/** File path */
	path?: string | null;
	/** File size */
	size?: number | null;
	/** File type */
	file_type?: string | null;
	/** Status */
	status?: string | null;
	/** Start Time of Action */
	created_at?: string | null;
};

/** SyncRunEntity model */
export type FilesComSyncRunEntity = {
	/** SyncRun ID */
	id?: number | null;
	/** Log or summary body for this run */
	body?: string | null;
	/** Total bytes synced in this run */
	bytes_synced?: number | null;
	/** Number of files compared */
	compared_files?: number | null;
	/** Number of folders compared */
	compared_folders?: number | null;
	/** When this run was completed */
	completed_at?: string | null;
	/** When this run was created */
	created_at?: string | null;
	/** Destination remote server type, if any */
	dest_remote_server_type?: string | null;
	/** Whether this run was a dry run (no actual changes made) */
	dry_run?: boolean | null;
	/** Number of files that errored */
	errored_files?: number | null;
	/** Estimated bytes count for this run */
	estimated_bytes_count?: number | null;
	/** Array of errors encountered during the run */
	event_errors?: Array<string> | null;
	/** Link to external log file. */
	log_url?: string | null;
	/** Total runtime in seconds */
	runtime?: number | null;
	/** Site ID */
	site_id?: number | null;
	/** Workspace ID */
	workspace_id?: number | null;
	/** Source remote server type, if any */
	src_remote_server_type?: string | null;
	/** Status of the sync run (success, failure, partial_failure, in_progress, skipped) */
	status?: string | null;
	/** Number of files successfully synced */
	successful_files?: number | null;
	/** ID of the Sync this run belongs to */
	sync_id?: number | null;
	/** Name of the Sync this run belongs to */
	sync_name?: string | null;
	/** When this run was last updated */
	updated_at?: string | null;
	/** Array of in-progress file transfers with progress data. Only present when the sync run status is in_progress. */
	live_transfers?: Array<FilesComSyncRunLiveTransferEntity> | null;
};

export type FilesComSyncRunLiveTransferEntity = {
	/** The file path being transferred */
	path?: string | null;
	/** Status of this individual transfer */
	status?: string | null;
	/** Bytes transferred so far */
	bytes_copied?: number | null;
	/** Total bytes of the file being transferred */
	bytes_total?: number | null;
	/** Transfer progress from 0.0 to 1.0 */
	percentage?: number | null;
	/** Estimated time remaining (human-readable) */
	eta?: string | null;
	/** When this individual transfer started */
	started_at?: string | null;
};

export type FilesComUsageByTopLevelDirEntity = {
	/** Directory name */
	dir?: string | null;
	/** Usage */
	size?: number | null;
	/** File count */
	count?: number | null;
};

/** UsageDailySnapshotEntity model */
export type FilesComUsageDailySnapshotEntity = {
	/** ID of the usage record */
	id?: number | null;
	/** The date of this usage record */
	date?: string | null;
	/** True if the API usage fields `read_api_usage` and `write_api_usage` can be relied upon. If this is false, we suggest hiding that value from any UI. */
	api_usage_available?: boolean | null;
	/** Read API Calls used on this day. Note: only updated for days before the current day. */
	read_api_usage?: number | null;
	/** Write API Calls used on this day. Note: only updated for days before the current day. */
	write_api_usage?: number | null;
	/** Transformation and AI credits used on this day. Note: only updated for days before the current day. */
	transformation_credits_usage?: number | null;
	/** Number of billable users as of this day. */
	user_count?: number | null;
	/** GB of Files Native Storage used on this day. */
	current_storage?: number | null;
	/** GB of Files Native Storage used on this day for files that have been deleted and are stored as backups. */
	deleted_files_storage?: number | null;
	/** GB of Files Native Storage used on this day for files that have been permanently deleted but were uploaded less than 30 days ago, and are still billable. */
	deleted_files_counted_in_minimum?: number | null;
	/** GB of Files Native Storage used for the root folder. Included here because this value will not be part of `usage_by_top_level_dir` */
	root_storage?: number | null;
	/** Usage broken down by each top-level folder */
	usage_by_top_level_dir?: Array<FilesComUsageByTopLevelDirEntity> | null;
};

/** UsageSnapshotEntity model */
export type FilesComUsageSnapshotEntity = {
	/** Usage snapshot ID */
	id?: number | null;
	/** Usage snapshot start date/time */
	start_at?: string | null;
	/** Usage snapshot end date/time */
	end_at?: string | null;
	/** Highest user count number in time period */
	high_water_user_count?: number | null;
	/** Total Transformation and AI credits used in this usage period. Updated daily. Does not include credits consumed today. */
	transformation_credits_usage?: number | null;
	/** Current total Storage Usage GB as of end date (not necessarily high water mark, which is used for billing) */
	current_storage?: number | null;
	/** Highest Storage Usage GB recorded in time period (used for billing) */
	high_water_storage?: number | null;
	/** Storage Usage for root folder as of end date (not necessarily high water mark, which is used for billing) */
	root_storage?: number | null;
	/** Storage Usage for files that are deleted but uploaded within last 30 days as of end date (not necessarily high water mark, which is used for billing) */
	deleted_files_counted_in_minimum?: number | null;
	/** Storage Usage for files that are deleted but retained as backups as of end date (not necessarily high water mark, which is used for billing) */
	deleted_files_storage?: number | null;
	/** Storage + Transfer Usage - Total Billable amount */
	total_billable_usage?: number | null;
	/** Transfer usage for period - Total Billable amount */
	total_billable_transfer_usage?: number | null;
	/** Transfer Usage for period - Outbound GB from Files Native Storage */
	bytes_sent?: number | null;
	/** Transfer Usage for period - Inbound GB to Remote Servers (Sync/Mount) */
	sync_bytes_received?: number | null;
	/** Transfer Usage for period - Outbound GB from Remote Servers (Sync/Mount) */
	sync_bytes_sent?: number | null;
	/** Storage Usage - map of root folders to their usage as of end date (not necessarily high water mark, which is used for billing) */
	usage_by_top_level_dir?: Array<FilesComUsageByTopLevelDirEntity> | null;
};

/** UserAdditionalEmailRecipientEntity model */
export type FilesComUserAdditionalEmailRecipientEntity = {
	/** User additional email recipient ID */
	id?: number | null;
	/** User ID */
	user_id?: number | null;
	/** Workspace ID (0 for default workspace). */
	workspace_id?: number | null;
	/** Additional email recipient address */
	email?: string | null;
	/** Created at date/time */
	created_at?: string | null;
};

/** UserCipherUseEntity model */
export type FilesComUserCipherUseEntity = {
	/** UserCipherUse ID */
	id?: number | null;
	/** ID of the user who performed this access */
	user_id?: number | null;
	/** Username of the user who performed this access */
	username?: string | null;
	/** The protocol and cipher employed */
	protocol_cipher?: string | null;
	/** The earliest recorded use of this combination of interface and protocol and cipher (for this user) */
	created_at?: string | null;
	/** Is this cipher considered insecure? */
	insecure?: boolean | null;
	/** The interface accessed */
	interface?: string | null;
	/** The most recent use of this combination of interface and protocol and cipher (for this user) */
	updated_at?: string | null;
};

/** UserEntity model */
export type FilesComUserEntity = {
	/** User ID */
	id?: number | null;
	/** User's username */
	username?: string | null;
	/** List of group IDs of which this user is an administrator */
	admin_group_ids?: Array<number> | null;
	/** A list of allowed IPs if applicable. Newline delimited */
	allowed_ips?: string | null;
	/** If `true`, the user can user create Bundles (aka Share Links). Use the bundle permission instead. */
	attachments_permission?: boolean | null;
	/** Number of API keys associated with this user */
	api_keys_count?: number | null;
	/** Scheduled Date/Time at which user will be deactivated */
	authenticate_until?: string | null;
	/** How is this user authenticated? */
	authentication_method?: string | null;
	/** URL holding the user's avatar */
	avatar_url?: string | null;
	/** Is this a billable user record? */
	billable?: boolean | null;
	/** Allow this user to perform operations on the account, payments, and invoices? */
	billing_permission?: boolean | null;
	/** Allow this user to skip site-wide IP blacklists? */
	bypass_site_allowed_ips?: boolean | null;
	/** Exempt this user from user lifecycle rules? */
	bypass_user_lifecycle_rules?: boolean | null;
	/** When this user was created */
	created_at?: string | null;
	/** Can the user connect with WebDAV? */
	dav_permission?: boolean | null;
	/** Is user disabled? Disabled users cannot log in, and do not count for billing purposes. Users can be automatically disabled after an inactivity period via a Site setting or schedule to be deactivated after specific date. */
	disabled?: boolean | null;
	/** Computed property that returns true if user disabled or expired or inactive. */
	disabled_expired_or_inactive?: boolean | null;
	/** AI Assistant Personality ID assigned directly to this user, if any. */
	ai_assistant_personality_id?: number | null;
	/** Desktop Configuration Profile ID assigned directly to this user, if any. */
	desktop_configuration_profile_id?: number | null;
	/** Integration Centric Profile ID assigned directly to this user, if any. */
	integration_centric_profile_id?: number | null;
	/** User email address */
	email?: string | null;
	/** File system layout */
	filesystem_layout?: string | null;
	/** User's first login time */
	first_login_at?: string | null;
	/** Can the user access with FTP/FTPS? */
	ftp_permission?: boolean | null;
	/** Comma-separated list of group IDs of which this user is a member */
	group_ids?: string | null;
	/** Text to display to the user in the header of the UI */
	header_text?: string | null;
	/** Preferred language */
	language?: string | null;
	/** User's most recent login time via any protocol */
	last_login_at?: string | null;
	/** User's most recent login time via web */
	last_web_login_at?: string | null;
	/** User's most recent login time via FTP */
	last_ftp_login_at?: string | null;
	/** User's most recent login time via SFTP */
	last_sftp_login_at?: string | null;
	/** User's most recent login time via WebDAV */
	last_dav_login_at?: string | null;
	/** User's most recent login time via Desktop app */
	last_desktop_login_at?: string | null;
	/** User's most recent login time via Rest API */
	last_restapi_login_at?: string | null;
	/** User's most recent API use time */
	last_api_use_at?: string | null;
	/** User's most recent activity time, which is the latest of most recent login, most recent API use, enablement, or creation */
	last_active_at?: string | null;
	/** The most recent protocol and cipher used */
	last_protocol_cipher?: string | null;
	/** Time in the future that the user will no longer be locked out if applicable */
	lockout_expires?: string | null;
	/** User's full name */
	name?: string | null;
	/** User's company */
	company?: string | null;
	/** Any internal notes on the user */
	notes?: string | null;
	/** Hour of the day at which daily notifications should be sent. Can be in range 0 to 23 */
	notification_daily_send_time?: number | null;
	/** Enable integration with Office for the web? */
	office_integration_enabled?: boolean | null;
	/** Is this user a Partner administrator? */
	partner_admin?: boolean | null;
	/** Partner ID if this user belongs to a Partner */
	partner_id?: number | null;
	/** Name of the Partner if this user belongs to a Partner */
	partner_name?: string | null;
	/** Last time the user's password was set */
	password_set_at?: string | null;
	/** Number of days to allow user to use the same password */
	password_validity_days?: number | null;
	/** Primary group ID for Group Admin scoping */
	primary_group_id?: number | null;
	/** Number of public keys associated with this user */
	public_keys_count?: number | null;
	/** Deprecated. Use notify_on_all_site_warnings and granular failure notification preferences instead. */
	receive_admin_alerts?: boolean | null;
	/** Should the user receive site warnings via email? */
	notify_on_all_site_warnings?: boolean | null;
	/** Should the user receive sso/scim/ldap configuration/sync failures via email? */
	notify_on_all_sso_failures?: boolean | null;
	/** Should the user receive user security events via email? */
	notify_on_all_user_security_events?: boolean | null;
	/** Should the user receive pending work failures via email? */
	notify_on_all_pending_work_failures?: boolean | null;
	/** Should the user receive siem failures via email? */
	notify_on_all_siem_http_destination_failures?: boolean | null;
	/** Should the user receive sync failures via email? */
	notify_on_all_sync_failures?: boolean | null;
	/** Should the user receive automation failures via email? */
	notify_on_all_automation_failures?: boolean | null;
	/** Should the user receive expectation failures and misses via email? */
	notify_on_all_expectation_failures?: boolean | null;
	/** 2FA required setting. `use_system_setting` uses the site-wide setting, including SSO exemptions. `always_require` and `never_require` override the site-wide setting when user-level overrides are allowed. */
	require_2fa?: string | null;
	/** Require user to login by specified date otherwise it will be disabled. */
	require_login_by?: string | null;
	/** Is 2fa active for the user? */
	active_2fa?: boolean | null;
	/** Is a password change required upon next user login? */
	require_password_change?: boolean | null;
	/** Is user's password expired? */
	password_expired?: boolean | null;
	/** ID of the internal Group responsible for this Partner User, overriding the Partner default. */
	responsible_group_id?: number | null;
	/** ID of the internal User responsible for this Partner User, overriding the Partner default. */
	responsible_user_id?: number | null;
	/** Is the user an allowed to view all (non-billing) site configuration for this site? */
	readonly_site_admin?: boolean | null;
	/** Can this user access the Web app, Desktop app, SDKs, or REST API? (All of these tools use the API internally, so this is one unified permission set.) */
	restapi_permission?: boolean | null;
	/** Can the user access the S3-compatible endpoint? Defaults to true. */
	s3_compatible_endpoint_permission?: boolean | null;
	/** Does this user manage it's own credentials or is it a shared/bot user? */
	self_managed?: boolean | null;
	/** Can the user access with SFTP? */
	sftp_permission?: boolean | null;
	/** Is the user an administrator for this site? */
	site_admin?: boolean | null;
	/** Whether the user is an administrator of their own Custom Workspace. Does not reflect administration granted through Permissions. */
	workspace_admin?: boolean | null;
	/** Site ID */
	site_id?: number | null;
	/** ID of the Workspace the user belongs to. 0 is the Default Workspace. */
	workspace_id?: number | null;
	/** Workspace ID the user should land in by default when more than one Workspace is available. */
	preferred_workspace_id?: number | null;
	/** Skip Welcome page in the UI? */
	skip_welcome_screen?: boolean | null;
	/** FTP TLS session reuse requirement: use_system_setting, always_require, or never_require */
	ftp_tls_session_reuse_required?: string | null;
	/** SSL required setting */
	ssl_required?: string | null;
	/** SSO (Single Sign On) strategy ID for the user, if applicable. */
	sso_strategy_id?: number | null;
	/** Is this user managed by a SsoStrategy? */
	externally_managed?: boolean | null;
	/** Comma-separated list of Tags for this user. Tags are used for other features, such as UserLifecycleRules, which can target specific tags. Tags must only contain lowercase letters, numbers, and hyphens. */
	tags?: string | null;
	/** User time zone */
	time_zone?: string | null;
	/** Type(s) of 2FA methods in use, for programmatic use. Will be either `sms`, `totp`, `webauthn`, `yubi`, `email`, or multiple values sorted alphabetically and joined by an underscore. Does not specify whether user has more than one of a given method. */
	type_of_2fa?: string | null;
	/** Type(s) of 2FA methods in use, formatted for displaying in the UI. Unlike `type_of_2fa`, this value will make clear when a user has more than 1 of the same type of method. */
	type_of_2fa_for_display?: string | null;
	/** If filesystem layout is user_root, this path is the root path the user is fixed to for all interfaces. If the filesystem layout is site_root or partner_root, this acts as a root folder only for FTP and SFTP (SFTP applicability also requires a site-wide setting to be set). For partner_root… */
	user_root?: string | null;
	/** Home folder for FTP/SFTP. For users with the partner_root filesystem layout, this path is relative to the Partner root folder. In all other cases, it is an absolute path. Only applies to FTP and SFTP, and not any other interface. */
	user_home?: string | null;
	/** Number of days remaining until password expires */
	days_remaining_until_password_expire?: number | null;
	/** Password expiration datetime */
	password_expire_at?: string | null;
};

/** UserLifecycleRuleEntity model */
export type FilesComUserLifecycleRuleEntity = {
	/** User Lifecycle Rule ID */
	id?: number | null;
	/** User authentication method for which the rule will apply. Use `all_non_sso` to target every non-SSO authentication method with one rule. */
	authentication_method?: string | null;
	/** Array of Group IDs to which the rule applies. If empty or not set, the rule applies to all users. */
	group_ids?: Array<number> | null;
	/** Action to take on inactive users (disable or delete) */
	action?: string | null;
	/** Number of days of inactivity before the rule applies */
	inactivity_days?: number | null;
	/** If true, the rule will apply to folder admins. */
	include_folder_admins?: boolean | null;
	/** If true, the rule includes Site Administrators, who always belong to the Default Workspace. Can only be enabled when `workspace_id` is `0`. */
	include_site_admins?: boolean | null;
	/** If true, a Default Workspace rule also applies to users in all Custom Workspaces. Can only be enabled when `workspace_id` is `0`. */
	apply_to_all_workspaces?: boolean | null;
	/** User Lifecycle Rule name */
	name?: string | null;
	/** If true, users will be emailed before the rule disables or deletes them. */
	notify_users?: boolean | null;
	/** If provided, only users belonging to Partners with this tag at the Partner level will be affected by the rule. Tags must only contain lowercase letters, numbers, and hyphens. */
	partner_tag?: string | null;
	/** Site ID */
	site_id?: number | null;
	/** Workspace whose users the rule applies to. `0` means the Default Workspace. A Custom Workspace rule applies only to users who belong to that Workspace, regardless of access granted to other users. */
	workspace_id?: number | null;
	/** State of the users to apply the rule to (inactive or disabled) */
	user_state?: string | null;
	/** If provided, only users with this tag will be affected by the rule. Tags must only contain lowercase letters, numbers, and hyphens. */
	user_tag?: string | null;
};

/** UserRequestEntity model */
export type FilesComUserRequestEntity = {
	/** ID */
	id?: number | null;
	/** User's full name */
	name?: string | null;
	/** User email address */
	email?: string | null;
	/** Details of the user's request */
	details?: string | null;
	/** User's company name */
	company?: string | null;
};

/** UserSecurityEventEntity model */
export type FilesComUserSecurityEventEntity = {
	/** Event ID */
	id?: number | null;
	/** Type of user security event being recorded. */
	event_type?: string | null;
	/** Event body. */
	body?: string | null;
	/** Event errors. */
	event_errors?: Array<string> | null;
	/** Event create date/time. */
	created_at?: string | null;
	/** Link to log file. */
	body_url?: string | null;
	/** User ID. */
	user_id?: number | null;
};

/** UserSftpClientUseEntity model */
export type FilesComUserSftpClientUseEntity = {
	/** UserSftpClientUse ID */
	id?: number | null;
	/** The SFTP client used */
	sftp_client?: string | null;
	/** The earliest recorded use of this SFTP client (for this user) */
	created_at?: string | null;
	/** The most recent use of this SFTP client (for this user) */
	updated_at?: string | null;
	/** ID of the user who performed this access */
	user_id?: number | null;
};

/** WebDavActionLogEntity model */
export type FilesComWebDavActionLogEntity = {
	/** Start Time of Action. Deprecrated: Use created_at. */
	timestamp?: string | null;
	/** IP Address of WebDAV Client */
	remote_ip?: string | null;
	/** IP Address of WebDAV Server */
	server_ip?: string | null;
	/** Username */
	username?: string | null;
	/** Authentication Ciphers */
	auth_ciphers?: string | null;
	/** Action Type */
	action_type?: string | null;
	/** Path as sent by the Client (may not match Files.com path due to user root folders for WebDAV). */
	path?: string | null;
	/** Path on Files.com */
	true_path?: string | null;
	/** Name of File */
	name?: string | null;
	/** Method of the HTTP call. */
	http_method?: string | null;
	/** Path of the HTTP call. */
	http_path?: string | null;
	/** HTTP Response Code returned to the WebDAV Client. */
	http_response_code?: number | null;
	/** Size of File That was Uploaded or Downloaded. */
	size?: number | null;
	/** Number of entries returned when listing files and folders */
	entries_returned?: number | null;
	/** Whether WebDAV Action was successful. */
	success?: boolean | null;
	/** WebDAV Action status. */
	status?: string | null;
	/** Duration (in milliseconds) */
	duration_ms?: number | null;
	/** Start Time of Action */
	created_at?: string | null;
};

/** WebhookTestEntity model */
export type FilesComWebhookTestEntity = {
	/** Status HTTP code */
	code?: number | null;
	/** Error message */
	message?: string | null;
	/** Status message */
	status?: string | null;
	/** Additional data */
	data?: FilesComAutoEntity | null;
	/** The success status of the webhook test */
	success?: boolean | null;
};

/** WorkspaceEntity model */
export type FilesComWorkspaceEntity = {
	/** Workspace ID */
	id?: number | null;
	/** Workspace name */
	name?: string | null;
};

/** ZipListEntryEntity model */
export type FilesComZipListEntryEntity = {
	/** Entry path inside the ZIP. */
	path?: string | null;
	/** Uncompressed size in bytes. */
	size?: number | null;
};

export type FilesComOperationInputs = {
	'actionLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `folder`, `path`, `src`, `destination`, `created_at`, `user_id` or `username`. Valid field combinations are `[ folder ]`, `[ path ]`, `[ src ]`, `[ destination ]`, `[ created_at ]`, `[ user_id ]`,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ folder ]`, `[ path ]`, `[ src ]`, `[ destination ]`, `[ created_at ]`, `[ user_id ]`, `[ username ]`, `[ folder, path ]`, `[ folder, src ]`, `[… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ folder ]`, `[ path ]`, `[ src ]`, `[ destination ]`, `[ created_at ]`, `[ user_id ]`, `[ username ]`, `[ folder, path ]`, `[ folder, src… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `folder`, `path`, `src`, `destination` or `username`. Valid field combinations are `[ folder ]`, `[ path ]`, `[ src ]`, `[ destination ]`, `[ created_at ]`, `[ user_id ]`, `[ username ]`, `[… */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ folder ]`, `[ path ]`, `[ src ]`, `[ destination ]`, `[ created_at ]`, `[ user_id ]`, `[ username ]`, `[ folder, path ]`, `[ folder, src ]`, `[ folder,… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ folder ]`, `[ path ]`, `[ src ]`, `[ destination ]`, `[ created_at ]`, `[ user_id ]`, `[ username ]`, `[ folder, path ]`, `[ folder, src ]`,… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'actionNotificationExportResults.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** ID of the associated action notification export. */
		action_notification_export_id: number;
	};
	'actionNotificationExports.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Workspace whose logs are exported. Set to `0` for the default workspace. A null value means a site-wide export. */
		workspace_id?: number;
		/** Start date/time of export range. */
		start_at?: string;
		/** End date/time of export range. */
		end_at?: string;
		/** Error message associated with the request, if any. */
		query_message?: string;
		/** The HTTP request method used by the webhook. */
		query_request_method?: string;
		/** The target webhook URL. */
		query_request_url?: string;
		/** The HTTP status returned from the server in response to the webhook request. */
		query_status?: string;
		/** true if the webhook request succeeded (i.e. returned a 200 or 204 response status). false otherwise. */
		query_success?: boolean;
		/** Return notifications that were triggered by actions on this specific path. */
		query_path?: string;
		/** Return notifications that were triggered by actions in this folder. */
		query_folder?: string;
	};
	'actionNotificationExports.get': {
		/** Action Notification Export ID. */
		id: number;
	};
	'aiAssistantPersonalities.create': {
		/** If true, this default-workspace personality can apply to users in all workspaces. */
		apply_to_all_workspaces?: boolean;
		/** AI Assistant Personality name. */
		name: string;
		/** System prompt injected into the in-app AI Assistant. */
		system_prompt: string;
		/** Whether this personality is the default personality for the Workspace. */
		use_by_default?: boolean;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
	};
	'aiAssistantPersonalities.delete': {
		/** Ai Assistant Personality ID. */
		id: number;
	};
	'aiAssistantPersonalities.get': {
		/** Ai Assistant Personality ID. */
		id: number;
	};
	'aiAssistantPersonalities.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'aiAssistantPersonalities.update': {
		/** Ai Assistant Personality ID. */
		id: number;
		/** If true, this default-workspace personality can apply to users in all workspaces. */
		apply_to_all_workspaces?: boolean;
		/** AI Assistant Personality name. */
		name?: string;
		/** System prompt injected into the in-app AI Assistant. */
		system_prompt?: string;
		/** Whether this personality is the default personality for the Workspace. */
		use_by_default?: boolean;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
	};
	'aiTasks.create': {
		/** AI Task description. */
		description?: string;
		/** If true, this AI Task will not run. */
		disabled?: boolean;
		/** Optional holiday region used by the AI Task schedule. */
		holiday_region?: string;
		/** If trigger is `daily`, this specifies how often to run the AI Task. */
		interval?: string;
		/** AI Task name. */
		name: string;
		/** Path scope used for action-triggered AI Tasks. */
		path?: string;
		/** Permissions used by the internal API key for this AI Task. Valid values are `full` and `files_only`. */
		permission_set?: 'full' | 'files_only';
		/** Prompt sent when this AI Task is invoked. */
		prompt: string;
		/** If trigger is `daily`, this selects the day number inside the chosen interval. */
		recurring_day?: number;
		/** If trigger is `daily`, this selects one or more day numbers inside a `week`, `month`, `quarter`, or `year` interval. */
		recurring_days?: Array<number>;
		/** If trigger is `custom_schedule`, the reusable Schedule used instead of the AI Task's schedule fields. */
		schedule_id?: number;
		/** If trigger is `custom_schedule`, the 0-based weekdays used by the schedule. */
		schedule_days_of_week?: Array<number>;
		/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
		schedule_interval_minutes?: number;
		/** Time zone used by the AI Task schedule. */
		schedule_time_zone?: string;
		/** Times of day in HH:MM format for the AI Task schedule. */
		schedule_times_of_day?: Array<string>;
		/** Source glob used with `path` for action-triggered AI Tasks. */
		source?: string;
		/** How this AI Task is triggered. */
		trigger?: 'manual' | 'daily' | 'custom_schedule' | 'action';
		/** If trigger is `action`, the file action types that invoke this AI Task. Valid actions are create, copy, move, archived_delete, update, read, destroy. */
		trigger_actions?: Array<string>;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
	};
	'aiTasks.delete': {
		/** Ai Task ID. */
		id: number;
	};
	'aiTasks.get': {
		/** Ai Task ID. */
		id: number;
	};
	'aiTasks.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `name`, `disabled` or `updated_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `disabled`, `trigger` or `workspace_id`. Valid field combinations are `[ workspace_id, disabled ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'aiTasks.manualRun': {
		/** Ai Task ID. */
		id: number;
	};
	'aiTasks.update': {
		/** Ai Task ID. */
		id: number;
		/** AI Task description. */
		description?: string;
		/** If true, this AI Task will not run. */
		disabled?: boolean;
		/** Optional holiday region used by the AI Task schedule. */
		holiday_region?: string;
		/** If trigger is `daily`, this specifies how often to run the AI Task. */
		interval?: string;
		/** AI Task name. */
		name?: string;
		/** Path scope used for action-triggered AI Tasks. */
		path?: string;
		/** Permissions used by the internal API key for this AI Task. Valid values are `full` and `files_only`. */
		permission_set?: 'full' | 'files_only';
		/** Prompt sent when this AI Task is invoked. */
		prompt?: string;
		/** If trigger is `daily`, this selects the day number inside the chosen interval. */
		recurring_day?: number;
		/** If trigger is `daily`, this selects one or more day numbers inside a `week`, `month`, `quarter`, or `year` interval. */
		recurring_days?: Array<number>;
		/** If trigger is `custom_schedule`, the reusable Schedule used instead of the AI Task's schedule fields. */
		schedule_id?: number;
		/** If trigger is `custom_schedule`, the 0-based weekdays used by the schedule. */
		schedule_days_of_week?: Array<number>;
		/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
		schedule_interval_minutes?: number;
		/** Time zone used by the AI Task schedule. */
		schedule_time_zone?: string;
		/** Times of day in HH:MM format for the AI Task schedule. */
		schedule_times_of_day?: Array<string>;
		/** Source glob used with `path` for action-triggered AI Tasks. */
		source?: string;
		/** How this AI Task is triggered. */
		trigger?: 'manual' | 'daily' | 'custom_schedule' | 'action';
		/** If trigger is `action`, the file action types that invoke this AI Task. Valid actions are create, copy, move, archived_delete, update, read, destroy. */
		trigger_actions?: Array<string>;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
	};
	'apiKeys.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** User-supplied description of API key. */
		description?: string;
		/** API Key expiration date */
		expires_at?: string;
		/** Internal name for the API Key. For your use. */
		name: string;
		/** If `true`, this API key will be usable with AWS-compatible endpoints, such as our Inbound S3-compatible endpoint. */
		aws_style_credentials?: boolean;
		/** Restricts the file and folder operations made with this key, meaning the files, folders, and file_actions endpoints, to the specified folder and its descendants, including copy and move destinations. For `GET /file_migrations/{id}`, a key with a path can read only migrations it started. Does not… */
		path?: string;
		/** Permissions for this API Key. Keys with the `desktop_app` permission set only have the ability to do the functions provided in our Desktop App (File and Share Link operations). Keys with the `mobile_app` permission set can only perform the functions provided by our Mobile App (File and Share… */
		permission_set?:
			| 'none'
			| 'full'
			| 'desktop_app'
			| 'sync_app'
			| 'office_integration'
			| 'mobile_app'
			| 'files_only';
		/** Workspace ID for this API Key. `0` means the default workspace. */
		workspace_id?: number;
	};
	'apiKeys.delete': {
		/** Api Key ID. */
		id: number;
	};
	'apiKeys.deleteCurrent': Record<string, never>;
	'apiKeys.get': {
		/** Api Key ID. */
		id: number;
	};
	'apiKeys.getCurrent': Record<string, never>;
	'apiKeys.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `site_id` and `workspace_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `aws_style_credentials` and `expires_at`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `expires_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `expires_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `expires_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `expires_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'apiKeys.update': {
		/** Api Key ID. */
		id: number;
		/** User-supplied description of API key. */
		description?: string;
		/** API Key expiration date */
		expires_at?: string;
		/** Internal name for the API Key. For your use. */
		name?: string;
	};
	'apiKeys.updateCurrent': {
		/** API Key expiration date */
		expires_at?: string;
		/** Internal name for the API Key. For your use. */
		name?: string;
	};
	'apiRequestLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `api_key_id`, `interface`, `request_id`, `request_ip`, `request_method`, `success`, `user_id` or `created_at`. Valid field combinations are `[ api_key_id ]`, `[ interface ]`, `[ request_id ]`, `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ api_key_id ]`, `[ interface ]`, `[ request_id ]`, `[ request_ip ]`, `[ request_method ]`, `[ success ]`, `[ user_id ]`, `[ created_at ]`, `[… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ api_key_id ]`, `[ interface ]`, `[ request_id ]`, `[ request_ip ]`, `[ request_method ]`, `[ success ]`, `[ user_id ]`, `[ created_at ]`,… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `interface`, `request_id`, `request_ip` or `request_method`. Valid field combinations are `[ api_key_id ]`, `[ interface ]`, `[ request_id ]`, `[ request_ip ]`, `[ request_method ]`, `[ success… */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ api_key_id ]`, `[ interface ]`, `[ request_id ]`, `[ request_ip ]`, `[ request_method ]`, `[ success ]`, `[ user_id ]`, `[ created_at ]`, `[… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ api_key_id ]`, `[ interface ]`, `[ request_id ]`, `[ request_ip ]`, `[ request_method ]`, `[ success ]`, `[ user_id ]`, `[ created_at ]`, `[… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'applicationConnections.create': {
		/** Connection display name. */
		name: string;
		/** ID of the credential in the Secret Store, if the connection uses a credential. */
		secret_id?: number;
		/** Application key from the Automation applications list. */
		application_key: string;
		/** HTTPS origin for this connection. */
		origin: string;
		/** Workspace that owns this connection. */
		workspace_id?: number;
	};
	'applicationConnections.delete': {
		/** Application Connection ID. */
		id: number;
	};
	'applicationConnections.get': {
		/** Application Connection ID. */
		id: number;
	};
	'applicationConnections.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `name` or `application_key`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id` and `application_key`. Valid field combinations are `[ workspace_id, application_key ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `application_key`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
	};
	'applicationConnections.update': {
		/** Application Connection ID. */
		id: number;
		/** Connection display name. */
		name?: string;
		/** ID of the credential in the Secret Store, if the connection uses a credential. */
		secret_id?: number;
	};
	'apps.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `name` and `app_type`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `name` and `app_type`. Valid field combinations are `[ name, app_type ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `name`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
	};
	'as2IncomingMessages.get': {
		/** As2 Incoming Message ID. */
		id: number;
	};
	'as2IncomingMessages.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `created_at` or `as2_partner_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `as2_station_id`, `workspace_id`, `replayed_from_message_id` or `as2_partner_id`. Valid field combinations are `[ as2_station_id, created_at ]`, `[ workspace_id, created_at ]`, `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'as2IncomingMessages.replay.create': {
		/** As2 Incoming Message ID. */
		id: number;
	};
	'as2OutgoingMessages.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `created_at` or `as2_partner_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `as2_station_id`, `workspace_id` or `as2_partner_id`. Valid field combinations are `[ as2_station_id, created_at ]`, `[ workspace_id, created_at ]`, `[ as2_partner_id, created_at ]`,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'as2Partners.create': {
		/** If `true`, we will use your site's dedicated IPs for all outbound connections to this AS2 Partner. */
		enable_dedicated_ips?: boolean;
		/** Username to send to server for HTTP Authentication. */
		http_auth_username?: string;
		/** Password to send to server for HTTP Authentication. */
		http_auth_password?: string;
		/** How should Files.com evaluate message transfer success based on a partner's MDN response? This setting does not affect MDN storage; all MDNs received from a partner are always stored. `none`: MDN is stored for informational purposes only, a successful HTTPS transfer is a successful AS2 transfer.… */
		mdn_validation_level?: 'none' | 'weak' | 'normal' | 'strict' | 'auto';
		/** Should Files.com require signatures on incoming AS2 messages? `normal`: require that incoming messages are signed with a valid matching signature. `none`: Unsigned incoming messages are allowed. `auto`: A one-time starting state. The next message received is always accepted and switches this to… */
		signature_validation_level?: 'normal' | 'none' | 'auto';
		/** Should we require that the remote HTTP server have a valid SSL Certificate for HTTPS? (This only applies to Outgoing AS2 message from Files.com to a Partner.) */
		server_certificate?: 'require_match' | 'allow_any';
		/** Default mime type of the file attached to the encrypted message */
		default_mime_type?: string;
		/** Additional HTTP Headers for outgoing message sent to this partner. */
		additional_http_headers?: Record<string, FilesComJsonValue>;
		/** ID of the AS2 Station associated with this partner. */
		as2_station_id: number;
		/** The partner's formal AS2 name. */
		name: string;
		/** Public URI where we will send the AS2 messages (via HTTP/HTTPS). */
		uri: string;
		/** Public certificate for AS2 Partner. Note: This is the certificate for AS2 message security, not a certificate used for HTTPS authentication. */
		public_certificate?: string;
		/** Base64-encoded PKCS#12 (.pfx or .p12) file containing the partner's public certificate. Provide this instead of public_certificate. Any private key in the file is discarded. A public-only file must contain exactly one certificate. */
		pkcs12?: string;
		/** Password for pkcs12. The file and password are used only for import; the extracted public certificate is stored as PEM. */
		pkcs12_password?: string;
	};
	'as2Partners.delete': {
		/** As2 Partner ID. */
		id: number;
	};
	'as2Partners.get': {
		/** As2 Partner ID. */
		id: number;
	};
	'as2Partners.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `as2_station_id` or `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `as2_station_id` and `workspace_id`. Valid field combinations are `[ workspace_id, as2_station_id ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'as2Partners.update': {
		/** As2 Partner ID. */
		id: number;
		/** If `true`, we will use your site's dedicated IPs for all outbound connections to this AS2 Partner. */
		enable_dedicated_ips?: boolean;
		/** Username to send to server for HTTP Authentication. */
		http_auth_username?: string;
		/** Password to send to server for HTTP Authentication. */
		http_auth_password?: string;
		/** How should Files.com evaluate message transfer success based on a partner's MDN response? This setting does not affect MDN storage; all MDNs received from a partner are always stored. `none`: MDN is stored for informational purposes only, a successful HTTPS transfer is a successful AS2 transfer.… */
		mdn_validation_level?: 'none' | 'weak' | 'normal' | 'strict' | 'auto';
		/** Should Files.com require signatures on incoming AS2 messages? `normal`: require that incoming messages are signed with a valid matching signature. `none`: Unsigned incoming messages are allowed. `auto`: A one-time starting state. The next message received is always accepted and switches this to… */
		signature_validation_level?: 'normal' | 'none' | 'auto';
		/** Should we require that the remote HTTP server have a valid SSL Certificate for HTTPS? (This only applies to Outgoing AS2 message from Files.com to a Partner.) */
		server_certificate?: 'require_match' | 'allow_any';
		/** Default mime type of the file attached to the encrypted message */
		default_mime_type?: string;
		/** Additional HTTP Headers for outgoing message sent to this partner. */
		additional_http_headers?: Record<string, FilesComJsonValue>;
		/** The partner's formal AS2 name. */
		name?: string;
		/** Public URI where we will send the AS2 messages (via HTTP/HTTPS). */
		uri?: string;
		/** Public certificate for AS2 Partner. Note: This is the certificate for AS2 message security, not a certificate used for HTTPS authentication. */
		public_certificate?: string;
		/** Base64-encoded PKCS#12 (.pfx or .p12) file containing the partner's public certificate. Provide this instead of public_certificate. Any private key in the file is discarded. A public-only file must contain exactly one certificate. */
		pkcs12?: string;
		/** Password for pkcs12. The file and password are used only for import; the extracted public certificate is stored as PEM. */
		pkcs12_password?: string;
	};
	'as2Stations.create': {
		/** The station's formal AS2 name, unique across all Workspaces on the Site. */
		name: string;
		/** ID of the Workspace associated with this AS2 Station. */
		workspace_id?: number;
		/** Public certificate used for message security. */
		public_certificate?: string;
		/** PEM-encoded private key matching public_certificate. */
		private_key?: string;
		/** Password for the PEM-encoded private key. */
		private_key_password?: string;
		/** Base64-encoded PKCS#12 (.pfx or .p12) file containing the identity's certificate and private key. Provide this instead of public_certificate and private_key. */
		pkcs12?: string;
		/** Password for pkcs12. The file and password are used only for import; the extracted certificate and private key are stored as PEM. */
		pkcs12_password?: string;
	};
	'as2Stations.delete': {
		/** As2 Station ID. */
		id: number;
	};
	'as2Stations.get': {
		/** As2 Station ID. */
		id: number;
	};
	'as2Stations.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'as2Stations.update': {
		/** As2 Station ID. */
		id: number;
		/** The station's formal AS2 name, unique across all Workspaces on the Site. */
		name?: string;
		/** Public certificate used for message security. */
		public_certificate?: string;
		/** PEM-encoded private key matching public_certificate. */
		private_key?: string;
		/** Password for the PEM-encoded private key. */
		private_key_password?: string;
		/** Base64-encoded PKCS#12 (.pfx or .p12) file containing the identity's replacement certificate and private key. Provide this instead of public_certificate and private_key. */
		pkcs12?: string;
		/** Password for pkcs12. The file and password are used only for import; the extracted certificate and private key are stored as PEM. */
		pkcs12_password?: string;
	};
	'automationLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `automation_id`, `automation_run_id`, `correlation_id`, `error_type`, `node_id`, `node_type`, `operation`, `output`, `path`, `source_automation_id`, `source_automation_version`, `status` or… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `source_automation_version` and `created_at`. Valid field combinations are `[ automation_id ]`, `[ automation_run_id ]`, `[ correlation_id ]`, `[ error_type ]`, `[ node_id ]`, `[ node_type ]`,… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `source_automation_version` and `created_at`. Valid field combinations are `[ automation_id ]`, `[ automation_run_id ]`, `[ correlation_id ]`, `[ error_type ]`, `[ node_id ]`, `[… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `correlation_id`, `error_type`, `node_id`, `node_type`, `output` or `path`. Valid field combinations are `[ automation_id ]`, `[ automation_run_id ]`, `[ correlation_id ]`, `[ error_type ]`, `[… */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `source_automation_version` and `created_at`. Valid field combinations are `[ automation_id ]`, `[ automation_run_id ]`, `[ correlation_id ]`, `[ error_type ]`, `[ node_id ]`, `[ node_type ]`, `[… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `source_automation_version` and `created_at`. Valid field combinations are `[ automation_id ]`, `[ automation_run_id ]`, `[ correlation_id ]`, `[ error_type ]`, `[ node_id ]`, `[ node_type… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'automationRuns.cancel.create': {
		/** Automation Run ID. */
		id: number;
	};
	'automationRuns.get': {
		/** Automation Run ID. */
		id: number;
	};
	'automationRuns.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `automation_id`, `created_at` or `status`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `status`, `workspace_id` or `automation_id`. Valid field combinations are `[ workspace_id, status ]`, `[ automation_id, status ]`, `[ workspace_id, automation_id ]` or `[ workspace_id,… */
		filter?: Record<string, FilesComJsonValue>;
		/** ID of the associated Automation. */
		automation_id: number;
	};
	'automationRuns.node.get': {
		/** Automation Run ID. */
		id: number;
		/** Node ID from the pinned Automation definition. */
		node_id: string;
	};
	'automationRuns.rerun.create': {
		/** Automation Run ID. */
		id: number;
		/** Node ID at which execution should resume. */
		node_id: string;
	};
	'automationVersions.get': {
		/** Automation Version ID. */
		id: number;
	};
	'automationVersions.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are . */
		sort_by?: Record<string, FilesComJsonValue>;
		/** ID of the Automation that owns this revision. */
		automation_id: number;
	};
	'automationVersions.restore.create': {
		/** Automation Version ID. */
		id: number;
	};
	'automations.applicationActions.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** Application key returned by the Automation applications list. */
		application_key: string;
	};
	'automations.applications.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'automations.authoringSchema.get': Record<string, never>;
	'automations.create': {
		/** Source path/glob. See Automation docs for exact description, but this is used to filter for files in the `path` to find files to operate on. Supports globs, except on remote mounts. */
		source?: string;
		/** A list of destination paths. Use a trailing slash for folder destinations and omit it for file destinations. */
		destinations?: Array<string>;
		/** If set, this string in the destination path will be replaced with the value in `destination_replace_to`. */
		destination_replace_from?: string;
		/** If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here. */
		destination_replace_to?: string;
		/** How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end` */
		interval?: string;
		/** Path on which this Automation runs. Supports globs, except on remote mounts. */
		path?: string;
		/** A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited. */
		sync_ids?: string;
		/** A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited. */
		user_ids?: string;
		/** A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited. */
		group_ids?: string;
		/** If trigger is `custom_schedule`, the reusable Schedule used instead of the automation's schedule fields. */
		schedule_id?: number;
		/** Users who can start this Shared Workflow. */
		shared_trigger_user_ids?: Array<number>;
		/** Groups whose members can start this Shared Workflow. */
		shared_trigger_group_ids?: Array<number>;
		/** Partners whose users can start this Shared Workflow. */
		shared_trigger_partner_ids?: Array<number>;
		/** If trigger is `custom_schedule` without `schedule_id`, a list of days of the week to run this automation. 0 is Sunday, 1 is Monday, etc. */
		schedule_days_of_week?: Array<number>;
		/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. For v2 Automations, set this field in the Scheduled trigger's definition. */
		schedule_interval_minutes?: number;
		/** Times of day to run in HH:MM format (24-hour). Required for `custom_schedule` without `schedule_id` or `schedule_interval_minutes`. For `daily` triggers, the default is midnight UTC. */
		schedule_times_of_day?: Array<string>;
		/** Time zone for schedule fields. Optional for `custom_schedule` without `schedule_id` and for `daily`. If not set, times are interpreted as UTC. */
		schedule_time_zone?: string;
		/** Skip automation on holidays in this region. Optional for `custom_schedule` without `schedule_id` and for `daily`. */
		holiday_region?: string;
		/** Ordinarily, files with identical size in the source and destination will be skipped from copy operations to prevent wasted transfer. If this flag is `true` we will overwrite the destination file always. Note that this may cause large amounts of wasted transfer usage. This setting has no effect… */
		always_overwrite_size_matching_files?: boolean;
		/** Ordinarily, we will allow automation runs to run in parallel for non-scheduled automations. If this flag is `true` we will force automation runs to be serialized (run one at a time, one after another). This can resolve some issues with race conditions on remote systems at the cost of some… */
		always_serialize_jobs?: boolean;
		/** Description for the this Automation. */
		description?: string;
		/** Automation v2 graph definition. */
		definition?: Record<string, FilesComJsonValue>;
		/** If true, this automation will not run. */
		disabled?: boolean;
		/** If set, this glob pattern will exclude files from the automation. Supports globs, except on remote mounts. */
		exclude_pattern?: string;
		/** List of URLs to be imported and names to be used. */
		import_urls?: Array<Record<string, FilesComJsonValue>>;
		/** Normally copy and move automations that use globs will implicitly preserve the source folder structure in the destination. If this flag is `true`, the source folder structure will be flattened in the destination. This is useful for copying or moving files from multiple folders into a single… */
		flatten_destination_structure?: boolean;
		/** If true, the Lock Folders behavior will be disregarded for automated actions. */
		ignore_locked_folders?: boolean;
		/** DEPRECATED: If `true`, use the legacy behavior for this automation, where it can operate on folders in addition to just files. This behavior no longer works and should not be used. */
		legacy_folder_matching?: boolean;
		/** Name for this automation. */
		name?: string;
		/** If true, existing files will be overwritten with new files on Move/Copy automations. Note: by default files will not be overwritten on Copy automations if they appear to be the same file size as the newly incoming file. Use the `always_overwrite_size_matching_files` option in conjunction with… */
		overwrite_files?: boolean;
		/** Timezone to use when rendering timestamps in paths. */
		path_time_zone?: string;
		/** If the Automation fails, retry at this interval (in minutes). Acceptable values are 5 through 1440 (one day). Set to null to disable. */
		retry_on_failure_interval_in_minutes?: number | null;
		/** If the Automation fails, retry at most this many times. Maximum allowed value: 10. Set to null to disable. */
		retry_on_failure_number_of_attempts?: number | null;
		/** How this automation is triggered to run. */
		trigger?:
			| 'manual'
			| 'daily'
			| 'custom_schedule'
			| 'webhook'
			| 'email'
			| 'action'
			| 'shared';
		/** If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, copy, move, archived_delete, update, read, destroy */
		trigger_actions?: Array<string>;
		/** A Hash of attributes specific to the automation type. */
		value?: Record<string, FilesComJsonValue>;
		/** If trigger type is `daily`, this specifies a day number to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
		recurring_day?: number;
		/** If trigger type is `daily`, this specifies one or more day numbers to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
		recurring_days?: Array<number>;
		/** Automation type */
		automation:
			| 'create_folder'
			| 'delete_file'
			| 'copy_file'
			| 'move_file'
			| 'as2_send'
			| 'run_sync'
			| 'import_file'
			| 'v2';
		/** Workspace ID */
		workspace_id?: number;
	};
	'automations.delete': {
		/** Automation ID. */
		id: number;
	};
	'automations.get': {
		/** Automation ID. */
		id: number;
	};
	'automations.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `name`, `automation`, `last_modified_at` or `disabled`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `disabled`, `last_modified_at`, `workspace_id` or `automation`. Valid field combinations are `[ disabled, last_modified_at ]`, `[ workspace_id, disabled ]`, `[ disabled, automation ]`, `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `last_modified_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `last_modified_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `last_modified_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `last_modified_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'automations.manualRun': {
		/** Automation ID. */
		id: number;
		/** Initial items for a v2 manual trigger. Each item contains exactly one `file` path or `data` object. */
		items?: Array<Record<string, FilesComJsonValue>>;
	};
	'automations.update': {
		/** Automation ID. */
		id: number;
		/** Source path/glob. See Automation docs for exact description, but this is used to filter for files in the `path` to find files to operate on. Supports globs, except on remote mounts. */
		source?: string;
		/** A list of destination paths. Use a trailing slash for folder destinations and omit it for file destinations. */
		destinations?: Array<string>;
		/** If set, this string in the destination path will be replaced with the value in `destination_replace_to`. */
		destination_replace_from?: string;
		/** If set, this string will replace the value `destination_replace_from` in the destination filename. You can use special patterns here. */
		destination_replace_to?: string;
		/** How often to run this automation? One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end` */
		interval?: string;
		/** Path on which this Automation runs. Supports globs, except on remote mounts. */
		path?: string;
		/** A list of sync IDs the automation is associated with. If sent as a string, it should be comma-delimited. */
		sync_ids?: string;
		/** A list of user IDs the automation is associated with. If sent as a string, it should be comma-delimited. */
		user_ids?: string;
		/** A list of group IDs the automation is associated with. If sent as a string, it should be comma-delimited. */
		group_ids?: string;
		/** If trigger is `custom_schedule`, the reusable Schedule used instead of the automation's schedule fields. */
		schedule_id?: number;
		/** Users who can start this Shared Workflow. */
		shared_trigger_user_ids?: Array<number>;
		/** Groups whose members can start this Shared Workflow. */
		shared_trigger_group_ids?: Array<number>;
		/** Partners whose users can start this Shared Workflow. */
		shared_trigger_partner_ids?: Array<number>;
		/** If trigger is `custom_schedule` without `schedule_id`, a list of days of the week to run this automation. 0 is Sunday, 1 is Monday, etc. */
		schedule_days_of_week?: Array<number>;
		/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. For v2 Automations, set this field in the Scheduled trigger's definition. */
		schedule_interval_minutes?: number;
		/** Times of day to run in HH:MM format (24-hour). Required for `custom_schedule` without `schedule_id` or `schedule_interval_minutes`. For `daily` triggers, the default is midnight UTC. */
		schedule_times_of_day?: Array<string>;
		/** Time zone for schedule fields. Optional for `custom_schedule` without `schedule_id` and for `daily`. If not set, times are interpreted as UTC. */
		schedule_time_zone?: string;
		/** Skip automation on holidays in this region. Optional for `custom_schedule` without `schedule_id` and for `daily`. */
		holiday_region?: string;
		/** Ordinarily, files with identical size in the source and destination will be skipped from copy operations to prevent wasted transfer. If this flag is `true` we will overwrite the destination file always. Note that this may cause large amounts of wasted transfer usage. This setting has no effect… */
		always_overwrite_size_matching_files?: boolean;
		/** Ordinarily, we will allow automation runs to run in parallel for non-scheduled automations. If this flag is `true` we will force automation runs to be serialized (run one at a time, one after another). This can resolve some issues with race conditions on remote systems at the cost of some… */
		always_serialize_jobs?: boolean;
		/** Description for the this Automation. */
		description?: string;
		/** Automation v2 graph definition. */
		definition?: Record<string, FilesComJsonValue>;
		/** If true, this automation will not run. */
		disabled?: boolean;
		/** If set, this glob pattern will exclude files from the automation. Supports globs, except on remote mounts. */
		exclude_pattern?: string;
		/** List of URLs to be imported and names to be used. */
		import_urls?: Array<Record<string, FilesComJsonValue>>;
		/** Normally copy and move automations that use globs will implicitly preserve the source folder structure in the destination. If this flag is `true`, the source folder structure will be flattened in the destination. This is useful for copying or moving files from multiple folders into a single… */
		flatten_destination_structure?: boolean;
		/** If true, the Lock Folders behavior will be disregarded for automated actions. */
		ignore_locked_folders?: boolean;
		/** DEPRECATED: If `true`, use the legacy behavior for this automation, where it can operate on folders in addition to just files. This behavior no longer works and should not be used. */
		legacy_folder_matching?: boolean;
		/** Name for this automation. */
		name?: string;
		/** If true, existing files will be overwritten with new files on Move/Copy automations. Note: by default files will not be overwritten on Copy automations if they appear to be the same file size as the newly incoming file. Use the `always_overwrite_size_matching_files` option in conjunction with… */
		overwrite_files?: boolean;
		/** Timezone to use when rendering timestamps in paths. */
		path_time_zone?: string;
		/** If the Automation fails, retry at this interval (in minutes). Acceptable values are 5 through 1440 (one day). Set to null to disable. */
		retry_on_failure_interval_in_minutes?: number | null;
		/** If the Automation fails, retry at most this many times. Maximum allowed value: 10. Set to null to disable. */
		retry_on_failure_number_of_attempts?: number | null;
		/** How this automation is triggered to run. */
		trigger?:
			| 'manual'
			| 'daily'
			| 'custom_schedule'
			| 'webhook'
			| 'email'
			| 'action'
			| 'shared';
		/** If trigger is `action`, this is the list of action types on which to trigger the automation. Valid actions are create, copy, move, archived_delete, update, read, destroy */
		trigger_actions?: Array<string>;
		/** A Hash of attributes specific to the automation type. */
		value?: Record<string, FilesComJsonValue>;
		/** If trigger type is `daily`, this specifies a day number to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
		recurring_day?: number;
		/** If trigger type is `daily`, this specifies one or more day numbers to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
		recurring_days?: Array<number>;
		/** Automation type */
		automation?:
			| 'create_folder'
			| 'delete_file'
			| 'copy_file'
			| 'move_file'
			| 'as2_send'
			| 'run_sync'
			| 'import_file'
			| 'v2';
	};
	'automations.upgrade.create': {
		/** Automation ID. */
		id: number;
	};
	'bandwidthSnapshots.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `logged_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `logged_at`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `logged_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `logged_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `logged_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `logged_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'behaviors.create': {
		/** This field stores data specific to the type of behavior. See The Behavior Types section for the accepted value for each type of behavior. */
		value?: Record<string, FilesComJsonValue>;
		/** Certain behaviors may require a file, for instance, the `watermark` behavior requires a watermark image. Attach that file here. */
		attachment_file?: FileInput;
		/** If true, disables the inherited behavior for this folder and its children. Valid only for behavior types that child folders may override, and requires recursive to be true. Rejected for all other behavior types. */
		disable_parent_folder_behavior?: boolean;
		/** Whether the behavior should apply to child folders. This is only configurable for behavior types whose recursion mode is `sometimes`; `always` behaviors stay recursive and `never` behaviors stay non-recursive. */
		recursive?: boolean;
		/** Name for this behavior. */
		name?: string;
		/** Description for this behavior. */
		description?: string;
		/** Path where this behavior should apply. */
		path: string;
		/** Behavior type. */
		behavior: string;
	};
	'behaviors.delete': {
		/** Behavior ID. */
		id: number;
	};
	'behaviors.folders.list': {
		/** Path to operate on. */
		path: string;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `behavior`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `impacts_ui` and `behavior`. Valid field combinations are `[ impacts_ui, behavior ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If `true`, behaviors above this path are shown. */
		ancestor_behaviors?: boolean;
	};
	'behaviors.get': {
		/** Behavior ID. */
		id: number;
	};
	'behaviors.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `behavior`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `clickwrap_id`, `form_field_set_id`, `impacts_ui`, `remote_server_id` or `behavior`. Valid field combinations are `[ impacts_ui, behavior ]` and `[ behavior, remote_server_id ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'behaviors.update': {
		/** Behavior ID. */
		id: number;
		/** This field stores data specific to the type of behavior. See The Behavior Types section for the accepted value for each type of behavior. */
		value?: Record<string, FilesComJsonValue>;
		/** Certain behaviors may require a file, for instance, the `watermark` behavior requires a watermark image. Attach that file here. */
		attachment_file?: FileInput;
		/** If true, disables the inherited behavior for this folder and its children. Valid only for behavior types that child folders may override, and requires recursive to be true. Rejected for all other behavior types. */
		disable_parent_folder_behavior?: boolean;
		/** Whether the behavior should apply to child folders. This is only configurable for behavior types whose recursion mode is `sometimes`; `always` behaviors stay recursive and `never` behaviors stay non-recursive. */
		recursive?: boolean;
		/** Name for this behavior. */
		name?: string;
		/** Description for this behavior. */
		description?: string;
		/** If `true`, delete the file stored in `attachment`. */
		attachment_delete?: boolean;
	};
	'behaviors.webhookTest.create': {
		/** URL for testing the webhook. */
		url: string;
		/** HTTP request method (GET or POST). */
		method?: string;
		/** Encoding type for the webhook payload. Can be JSON, XML, or RAW (form data). */
		encoding?: string;
		/** Additional request headers to send via HTTP. */
		headers?: Record<string, FilesComJsonValue>;
		/** Additional body parameters to include in the webhook payload. */
		body?: Record<string, FilesComJsonValue>;
		/** Action for test body. */
		action?: string;
	};
	'bundleActions.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `created_at` or `bundle_registration_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `bundle_id` or `bundle_registration_id`. Valid field combinations are `[ bundle_id, created_at ]`, `[ bundle_registration_id, created_at ]`, `[ bundle_id, bundle_registration_id ]` or… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
		/** Bundle ID */
		bundle_id?: number;
		/** Bundle Registration ID */
		bundle_registration_id?: number;
	};
	'bundleDownloads.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
		/** Bundle ID */
		bundle_id?: number;
		/** BundleRegistration ID */
		bundle_registration_id?: number;
	};
	'bundleNotifications.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Bundle ID to notify on */
		bundle_id: number;
		/** The id of the user to notify. */
		notify_user_id?: number;
		/** Triggers bundle notification when a registration action occurs for it. */
		notify_on_registration?: boolean;
		/** Triggers bundle notification when a upload action occurs for it. */
		notify_on_upload?: boolean;
	};
	'bundleNotifications.delete': {
		/** Bundle Notification ID. */
		id: number;
	};
	'bundleNotifications.get': {
		/** Bundle Notification ID. */
		id: number;
	};
	'bundleNotifications.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `bundle_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `bundle_id`. */
		filter?: Record<string, FilesComJsonValue>;
		/** Bundle ID */
		bundle_id?: number;
	};
	'bundleNotifications.update': {
		/** Bundle Notification ID. */
		id: number;
		/** Triggers bundle notification when a registration action occurs for it. */
		notify_on_registration?: boolean;
		/** Triggers bundle notification when a upload action occurs for it. */
		notify_on_upload?: boolean;
	};
	'bundleRecipients.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Bundle to share. */
		bundle_id: number;
		/** Email addresses to share this bundle with. */
		recipient: string;
		/** Name of recipient. */
		name?: string;
		/** Company of recipient. */
		company?: string;
		/** Note to include in email. */
		note?: string;
		/** Set to true to share the link with the recipient upon creation. */
		share_after_create?: boolean;
	};
	'bundleRecipients.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `has_registrations`. */
		filter?: Record<string, FilesComJsonValue>;
		/** List recipients for the bundle with this ID. */
		bundle_id: number;
	};
	'bundleRegistrations.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `bundle_id` or `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** ID of the associated Bundle */
		bundle_id?: number;
	};
	'bundles.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** A list of paths to include in this bundle. */
		paths: Array<string>;
		/** Password for this bundle. */
		password?: string;
		/** If true, this Share Link bypasses site-wide expiration rules. Only site admins may set this. */
		bypasses_site_expiration_rules?: boolean;
		/** Id of Form Field Set to use with this bundle */
		form_field_set_id?: number;
		/** If true, create a snapshot of this bundle's contents. */
		create_snapshot?: boolean;
		/** Do not create subfolders for files uploaded to this share. Upload-only Share Links with non-recursive folder access require this to be true. If omitted on create, the API sets it to true for those links. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users… */
		dont_separate_submissions_by_folder?: boolean;
		/** Explicit Bundle expiration date/time. If not set, the site-wide expiration setting may apply. */
		expires_at?: string;
		/** Has no effect. A Share Link's snapshot is always finalized when the link is created. */
		finalize_snapshot?: boolean;
		/** Visitor limit configured for this Share Link. Null uses the Site-wide cap, if set. The configured limit cannot exceed the Site-wide cap. */
		max_uses?: number;
		/** Owning group ID. If set, members of this group can view, edit, and share this Share Link. */
		group_id?: number;
		/** Internal name for identifying this Share Link. */
		internal_name?: string;
		/** Public description */
		description?: string;
		/** Bundle internal note */
		note?: string;
		/** Bundle code. This code forms the end part of the Public URL. */
		code?: string;
		/** Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, `strftime` directives, and any custom form data. */
		path_template?: string;
		/** Timezone to use when rendering timestamps in path templates. */
		path_template_time_zone?: string;
		/** Permissions that apply to Folders in this Share Link. */
		permissions?:
			| 'read'
			| 'write'
			| 'read_write'
			| 'full'
			| 'none'
			| 'preview_only';
		/** Show a registration page that captures the downloader's name and email address? */
		require_registration?: boolean;
		/** ID of the clickwrap to use with this bundle. */
		clickwrap_id?: number;
		/** ID of the associated inbox, if available. */
		inbox_id?: number;
		/** Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI? */
		require_share_recipient?: boolean;
		/** If true, require_share_recipient bundles will send a one-time password to the recipient when they register. Cannot be enabled if the bundle has a password set. */
		send_one_time_password_to_recipient_at_registration?: boolean;
		/** Send delivery receipt to the uploader. Note: For writable share only */
		send_email_receipt_to_uploader?: boolean;
		/** BundleRegistrations can be saved without providing email? */
		skip_email?: boolean;
		/** BundleRegistrations can be saved without providing name? */
		skip_name?: boolean;
		/** BundleRegistrations can be saved without providing company? */
		skip_company?: boolean;
		/** Date when share will start to be accessible. If `nil` access granted right after create. */
		start_access_on_date?: string;
		/** ID of the snapshot containing this bundle's contents. */
		snapshot_id?: number;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
		/** Preview watermark image applied to all bundle items. */
		watermark_attachment_file?: FileInput;
		/** Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value */
		watermark_value?: Record<string, FilesComJsonValue>;
	};
	'bundles.delete': {
		/** Bundle ID. */
		id: number;
	};
	'bundles.get': {
		/** Bundle ID. */
		id: number;
		/** If true, show a deleted Share Link. */
		deleted?: boolean;
	};
	'bundles.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `expires_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `expires_at`, `code`, `group_id`, `user_id` or `bypasses_site_expiration_rules`. Valid field combinations are `[ group_id, expires_at ]` and `[ user_id, expires_at ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at` and `expires_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at` and `expires_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `code`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at` and `expires_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at` and `expires_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
		/** If true, only list deleted Share Links. */
		deleted?: boolean;
	};
	'bundles.paths.update': {
		/** Bundle ID. */
		id: number;
		/** Path to operate on. */
		path: string;
		/** Allow access to subfolders content? */
		recursive: boolean;
	};
	'bundles.share.create': {
		/** Bundle ID. */
		id: number;
		/** A list of email addresses to share this bundle with. Required unless `recipients` is used. */
		to?: Array<string>;
		/** Note to include in email. */
		note?: string;
		/** A list of recipients to share this bundle with. Required unless `to` is used. */
		recipients?: Array<Record<string, FilesComJsonValue>>;
	};
	'bundles.update': {
		/** Bundle ID. */
		id: number;
		/** A list of paths to include in this bundle. */
		paths?: Array<string>;
		/** Password for this bundle. */
		password?: string;
		/** If true, this Share Link bypasses site-wide expiration rules. Only site admins may set this. */
		bypasses_site_expiration_rules?: boolean;
		/** Id of Form Field Set to use with this bundle */
		form_field_set_id?: number;
		/** ID of the clickwrap to use with this bundle. */
		clickwrap_id?: number;
		/** Bundle code. This code forms the end part of the Public URL. */
		code?: string;
		/** If true, create a snapshot of this bundle's contents. */
		create_snapshot?: boolean;
		/** Public description */
		description?: string;
		/** Do not create subfolders for files uploaded to this share. Upload-only Share Links with non-recursive folder access require this to be true. If omitted on create, the API sets it to true for those links. Note: there are subtle security pitfalls with allowing anonymous uploads from multiple users… */
		dont_separate_submissions_by_folder?: boolean;
		/** Explicit Bundle expiration date/time. If not set, the site-wide expiration setting may apply. */
		expires_at?: string;
		/** Has no effect. A Share Link's snapshot is always finalized when the link is created. */
		finalize_snapshot?: boolean;
		/** ID of the associated inbox, if available. */
		inbox_id?: number;
		/** Visitor limit configured for this Share Link. Null uses the Site-wide cap, if set. The configured limit cannot exceed the Site-wide cap. */
		max_uses?: number;
		/** Owning group ID. If set, members of this group can view, edit, and share this Share Link. */
		group_id?: number;
		/** Internal name for identifying this Share Link. */
		internal_name?: string;
		/** Bundle internal note */
		note?: string;
		/** Template for creating submission subfolders. Can use the uploader's name, email address, ip, company, `strftime` directives, and any custom form data. */
		path_template?: string;
		/** Timezone to use when rendering timestamps in path templates. */
		path_template_time_zone?: string;
		/** Permissions that apply to Folders in this Share Link. */
		permissions?:
			| 'read'
			| 'write'
			| 'read_write'
			| 'full'
			| 'none'
			| 'preview_only';
		/** Show a registration page that captures the downloader's name and email address? */
		require_registration?: boolean;
		/** Only allow access to recipients who have explicitly received the share via an email sent through the Files.com UI? */
		require_share_recipient?: boolean;
		/** If true, require_share_recipient bundles will send a one-time password to the recipient when they register. Cannot be enabled if the bundle has a password set. */
		send_one_time_password_to_recipient_at_registration?: boolean;
		/** Send delivery receipt to the uploader. Note: For writable share only */
		send_email_receipt_to_uploader?: boolean;
		/** BundleRegistrations can be saved without providing company? */
		skip_company?: boolean;
		/** Date when share will start to be accessible. If `nil` access granted right after create. */
		start_access_on_date?: string;
		/** BundleRegistrations can be saved without providing email? */
		skip_email?: boolean;
		/** BundleRegistrations can be saved without providing name? */
		skip_name?: boolean;
		/** The owning user id. Only site admins can set this. */
		user_id?: number;
		/** If true, will delete the file stored in watermark_attachment */
		watermark_attachment_delete?: boolean;
		/** Preview watermark image applied to all bundle items. */
		watermark_attachment_file?: FileInput;
		/** Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value */
		watermark_value?: Record<string, FilesComJsonValue>;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
	};
	'certificates.activate.create': {
		/** Certificate ID. */
		id: number;
		/** Leave blank or set to `any` to replace any currently active certificate, if applicable. Set to `new_ips` to activate this certificate as an additional certificate on your Site by allocating a new set of Dedicated IPs (may require a Plan upgrade). Set to the ID of a currently active certificate… */
		replace_cert?: string;
	};
	'certificates.create': {
		/** Internal name of the SSL certificate. */
		name: string;
		/** Domain for certificate. */
		certificate_domain?: string;
		/** Additional domains for the certificate CSR. */
		certificate_extra_domains?: Array<string>;
		/** Country. */
		certificate_country?: string;
		/** State or province. */
		certificate_state_or_province?: string;
		/** City or locale. */
		certificate_city_or_locale?: string;
		/** Company name. */
		certificate_company_name?: string;
		/** Department name or organization unit 1 */
		csr_ou1?: string;
		/** Department name or organization unit 2 */
		csr_ou2?: string;
		/** Department name or organization unit 3 */
		csr_ou3?: string;
		/** Email address for the certificate owner. */
		certificate_email_address?: string;
		/** Any supported key type. Defaults to `RSA-4096`. */
		key_type?: string;
		/** The certificate. PEM or PKCS7 formats accepted. */
		certificate?: string;
		/** Certificate private key. */
		private_key?: string;
		/** Certificate password. */
		password?: string;
		/** Intermediate certificates. PEM or PKCS7 formats accepted. */
		intermediates?: string;
	};
	'certificates.deactivate.create': {
		/** Certificate ID. */
		id: number;
	};
	'certificates.delete': {
		/** Certificate ID. */
		id: number;
	};
	'certificates.get': {
		/** Certificate ID. */
		id: number;
	};
	'certificates.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'certificates.replaceWithFilesCertificate.create': {
		/** Certificate ID. */
		id: number;
	};
	'certificates.update': {
		/** Certificate ID. */
		id: number;
		/** Internal certificate name. */
		name?: string;
		/** Any intermediate certificates. PEM or PKCS7 formats accepted. */
		intermediates?: string;
		/** The certificate. PEM or PKCS7 formats accepted. */
		certificate?: string;
	};
	'chatSessions.get': {
		/** Chat Session ID. */
		id: string;
	};
	'chatSessions.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `ai_task_id`, `user_id` or `workspace_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'childSiteManagementPolicies.create': {
		/** Policy configuration data. Attributes differ by policy type. For more information, refer to the Value Hash section of the developer documentation. */
		value?: Record<string, FilesComJsonValue>;
		/** IDs of child sites excluded from this default policy. */
		skip_child_site_ids?: Array<number>;
		/** IDs of child sites explicitly assigned to this non-default policy. */
		child_site_ids?: Array<number>;
		/** Whether this policy applies to child sites not explicitly assigned to another policy. */
		default_policy?: boolean;
		/** Type of policy. Valid values: `settings`. */
		policy_type: 'settings';
		/** Name for this policy. */
		name?: string;
		/** Description for this policy. */
		description?: string;
	};
	'childSiteManagementPolicies.delete': {
		/** Child Site Management Policy ID. */
		id: number;
	};
	'childSiteManagementPolicies.get': {
		/** Child Site Management Policy ID. */
		id: number;
	};
	'childSiteManagementPolicies.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'childSiteManagementPolicies.update': {
		/** Child Site Management Policy ID. */
		id: number;
		/** Policy configuration data. Attributes differ by policy type. For more information, refer to the Value Hash section of the developer documentation. */
		value?: Record<string, FilesComJsonValue>;
		/** IDs of child sites excluded from this default policy. */
		skip_child_site_ids?: Array<number>;
		/** IDs of child sites explicitly assigned to this non-default policy. */
		child_site_ids?: Array<number>;
		/** Whether this policy applies to child sites not explicitly assigned to another policy. */
		default_policy?: boolean;
		/** Type of policy. Valid values: `settings`. */
		policy_type?: 'settings';
		/** Name for this policy. */
		name?: string;
		/** Description for this policy. */
		description?: string;
	};
	'clickwraps.create': {
		/** Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.) */
		name?: string;
		/** Body text of Clickwrap (supports Markdown formatting). */
		body?: string;
		/** Use this Clickwrap for Bundles? */
		use_with_bundles?:
			| 'none'
			| 'available'
			| 'require'
			| 'available_to_all_users';
		/** Use this Clickwrap for Inboxes? */
		use_with_inboxes?:
			| 'none'
			| 'available'
			| 'require'
			| 'available_to_all_users';
		/** Use this Clickwrap for Users? Values: `none`, `require` (new user signup via email invitation only), `require_all_users_once` (show to all users at their next web login; once accepted, not shown again), `require_all_users_always` (show to all users on every web login). */
		use_with_users?:
			| 'none'
			| 'require'
			| 'require_all_users_once'
			| 'require_all_users_always';
	};
	'clickwraps.delete': {
		/** Clickwrap ID. */
		id: number;
	};
	'clickwraps.get': {
		/** Clickwrap ID. */
		id: number;
	};
	'clickwraps.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are . */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'clickwraps.update': {
		/** Clickwrap ID. */
		id: number;
		/** Name of the Clickwrap agreement (used when selecting from multiple Clickwrap agreements.) */
		name?: string;
		/** Body text of Clickwrap (supports Markdown formatting). */
		body?: string;
		/** Use this Clickwrap for Bundles? */
		use_with_bundles?:
			| 'none'
			| 'available'
			| 'require'
			| 'available_to_all_users';
		/** Use this Clickwrap for Inboxes? */
		use_with_inboxes?:
			| 'none'
			| 'available'
			| 'require'
			| 'available_to_all_users';
		/** Use this Clickwrap for Users? Values: `none`, `require` (new user signup via email invitation only), `require_all_users_once` (show to all users at their next web login; once accepted, not shown again), `require_all_users_always` (show to all users on every web login). */
		use_with_users?:
			| 'none'
			| 'require'
			| 'require_all_users_once'
			| 'require_all_users_always';
	};
	'customDomains.allocateIps.create': {
		/** Custom Domain ID. */
		id: number;
		/** Number of dedicated IP addresses to allocate. */
		count: 1 | 2;
	};
	'customDomains.create': {
		/** Allow all workspaces to use this default-workspace Custom Domain. */
		available_to_all_workspaces?: boolean;
		/** Workspace ID (0 for the default workspace). */
		workspace_id?: number;
		/** Where this custom domain routes. Can be `site_alias`, `public_hosting`, `s3_endpoint`, `file_content`, or `unassigned` (not routing traffic). Each Site can have one File Content domain in its default workspace. It applies to the whole Site and uses the Site's existing dedicated HTTPS IPs. Set to… */
		destination?:
			| 'site_alias'
			| 'public_hosting'
			| 's3_endpoint'
			| 'unassigned'
			| 'file_content';
		/** Public Hosting behavior ID when this domain routes to a specific Public Hosting behavior. Preserved as historical context when `destination` becomes `unassigned`. */
		folder_behavior_id?: number;
		/** Current SSL certificate ID. */
		ssl_certificate_id?: number;
		/** Customer-owned domain name. */
		domain: string;
	};
	'customDomains.delete': {
		/** Custom Domain ID. */
		id: number;
	};
	'customDomains.get': {
		/** Custom Domain ID. */
		id: number;
	};
	'customDomains.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `id` or `available_to_all_workspaces`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'customDomains.update': {
		/** Custom Domain ID. */
		id: number;
		/** Allow all workspaces to use this default-workspace Custom Domain. */
		available_to_all_workspaces?: boolean;
		/** Workspace ID (0 for the default workspace). */
		workspace_id?: number;
		/** Where this custom domain routes. Can be `site_alias`, `public_hosting`, `s3_endpoint`, `file_content`, or `unassigned` (not routing traffic). Each Site can have one File Content domain in its default workspace. It applies to the whole Site and uses the Site's existing dedicated HTTPS IPs. Set to… */
		destination?:
			| 'site_alias'
			| 'public_hosting'
			| 's3_endpoint'
			| 'unassigned'
			| 'file_content';
		/** Public Hosting behavior ID when this domain routes to a specific Public Hosting behavior. Preserved as historical context when `destination` becomes `unassigned`. */
		folder_behavior_id?: number;
		/** Current SSL certificate ID. */
		ssl_certificate_id?: number;
		/** Customer-owned domain name. */
		domain?: string;
	};
	'databaseDestinations.create': {
		/** Name of the destination. */
		name: string;
		/** Database provider. */
		provider: 'snowflake' | 'bigquery' | 'supabase' | 'postgresql' | 'mysql';
		/** Provider settings for the destination. Use the schema matching provider. The connection address and table are fixed after creation. */
		config: Record<string, FilesComJsonValue>;
		/** ID of a Secret in the same Workspace. Use a Token Secret for Snowflake, a service account Key/Value Secret for BigQuery, or a Username/Password Secret for a database login. */
		secret_id: number;
		/** Workspace ID. 0 means the default workspace. */
		workspace_id?: number;
	};
	'databaseDestinations.delete': {
		/** Database Destination ID. */
		id: number;
	};
	'databaseDestinations.get': {
		/** Database Destination ID. */
		id: number;
	};
	'databaseDestinations.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id` and `name`. Valid field combinations are `[ workspace_id, name ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `name`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
	};
	'databaseDestinations.update': {
		/** Database Destination ID. */
		id: number;
		/** Name of the destination. */
		name?: string;
		/** ID of a Secret in the same Workspace. Use a Token Secret for Snowflake, a service account Key/Value Secret for BigQuery, or a Username/Password Secret for a database login. */
		secret_id?: number;
		/** Provider settings for the destination. Use the schema matching provider. The connection address and table are fixed after creation. */
		config?: Record<string, FilesComJsonValue>;
	};
	'desktopConfigurationProfiles.create': {
		/** Profile name */
		name: string;
		/** Mount point mappings for the desktop app. Keys must be a single uppercase Windows drive letter other than A, B, or C, and values are Files.com paths to mount there. */
		mount_mappings: Record<string, FilesComJsonValue>;
		/** Workspace ID */
		workspace_id?: number;
		/** Whether this profile applies to all users in the Workspace by default */
		use_for_all_users?: boolean;
		/** Whether the desktop app should hide drive mounting, prevent new drive mounts, and unmount active drive mounts for users with this profile */
		disable_drive_mounting?: boolean;
	};
	'desktopConfigurationProfiles.delete': {
		/** Desktop Configuration Profile ID. */
		id: number;
	};
	'desktopConfigurationProfiles.get': {
		/** Desktop Configuration Profile ID. */
		id: number;
	};
	'desktopConfigurationProfiles.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'desktopConfigurationProfiles.update': {
		/** Desktop Configuration Profile ID. */
		id: number;
		/** Profile name */
		name?: string;
		/** Workspace ID */
		workspace_id?: number;
		/** Mount point mappings for the desktop app. Keys must be a single uppercase Windows drive letter other than A, B, or C, and values are Files.com paths to mount there. */
		mount_mappings?: Record<string, FilesComJsonValue>;
		/** Whether this profile applies to all users in the Workspace by default */
		use_for_all_users?: boolean;
		/** Whether the desktop app should hide drive mounting, prevent new drive mounts, and unmount active drive mounts for users with this profile */
		disable_drive_mounting?: boolean;
	};
	'dnsRecords.get': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'emailIncomingMessages.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`, `workspace_id`, `sender`, `status` or `inbox_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `inbox_id`, `sender`, `status` or `workspace_id`. Valid field combinations are `[ inbox_id, created_at ]`, `[ sender, created_at ]`, `[ status, created_at ]`, `[ workspace_id,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `sender`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'emailLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `status` and `created_at`. Valid field combinations are `[ status ]`, `[ created_at ]` or `[ status, created_at ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ status ]`, `[ created_at ]` or `[ status, created_at ]`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ status ]`, `[ created_at ]` or `[ status, created_at ]`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ status ]`, `[ created_at ]` or `[ status, created_at ]`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ status ]`, `[ created_at ]` or `[ status, created_at ]`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'eventChannels.create': {
		/** Event Channel name. */
		name: string;
		/** Workspace ID. 0 means the default workspace. */
		workspace_id?: number;
		/** Event Channel description. */
		description?: string;
		/** Whether this Event Channel can dispatch events. */
		enabled?: boolean;
		/** Whether this Event Channel is the default destination for newly published events. */
		default_channel?: boolean;
	};
	'eventChannels.delete': {
		/** Event Channel ID. */
		id: number;
	};
	'eventChannels.get': {
		/** Event Channel ID. */
		id: number;
	};
	'eventChannels.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `name`, `enabled`, `default_channel` or `workspace_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `enabled`, `default_channel` or `workspace_id`. Valid field combinations are `[ workspace_id, enabled ]` and `[ workspace_id, default_channel ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'eventChannels.update': {
		/** Event Channel ID. */
		id: number;
		/** Event Channel name. */
		name?: string;
		/** Workspace ID. 0 means the default workspace. */
		workspace_id?: number;
		/** Event Channel description. */
		description?: string;
		/** Whether this Event Channel can dispatch events. */
		enabled?: boolean;
		/** Whether this Event Channel is the default destination for newly published events. */
		default_channel?: boolean;
	};
	'eventDeliveryAttempts.get': {
		/** Event Delivery Attempt ID. */
		id: number;
	};
	'eventDeliveryAttempts.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`, `status`, `event_record_id`, `event_target_id` or `workspace_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `status`, `workspace_id`, `event_record_id` or `event_target_id`. Valid field combinations are `[ workspace_id, status ]`, `[ workspace_id, event_record_id ]` or `[ workspace_id, event_target_id ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'eventRecords.get': {
		/** Event Record ID. */
		id: number;
	};
	'eventRecords.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `event_type`, `created_at` or `workspace_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `event_type` or `workspace_id`. Valid field combinations are `[ event_type, created_at ]`, `[ workspace_id, created_at ]`, `[ workspace_id, event_type ]` or `[ workspace_id,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `event_type`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'eventSubscriptions.create': {
		/** Event Channel ID */
		event_channel_id?: number;
		/** Workspace ID. 0 means the default workspace or site-wide. */
		workspace_id?: number;
		/** If true, this default-workspace subscription applies to events from all workspaces. */
		apply_to_all_workspaces?: boolean;
		/** Event Subscription name. */
		name: string;
		/** Custom subject line to use for notification emails. */
		subject?: string;
		/** Custom message to include in notification emails. */
		message?: string;
		/** If true, notification email bodies contain only the custom message, omitting event details and the review button. Requires a custom message, defaults to false, and does not affect non-email targets. */
		message_only?: boolean;
		/** Whether this Event Subscription can dispatch events. */
		enabled?: boolean;
		/** Event type strings matched by this subscription. Blank means all event types. Valid values: `automation_run.canceled.v1`, `automation_run.failure.v1`, `automation_run.failure_will_retry.v1`, `automation_run.partial_failure.v1`, `automation_run.partial_failure_will_retry.v1`,… */
		event_types?: Array<string>;
		/** Conditions on event fields that an event must meet to be delivered, keyed by dot-notation field path. All conditions must match. */
		filter?: Record<string, FilesComJsonValue>;
		/** Event Subscription delivery policy. Overrides retry settings from each Event Target's delivery policy. */
		delivery_policy?: Record<string, FilesComJsonValue>;
		/** Event Target IDs this subscription sends to. */
		event_target_ids?: Array<number>;
	};
	'eventSubscriptions.delete': {
		/** Event Subscription ID. */
		id: number;
	};
	'eventSubscriptions.get': {
		/** Event Subscription ID. */
		id: number;
	};
	'eventSubscriptions.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `name`, `enabled`, `event_channel_id` or `workspace_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `enabled`, `event_channel_id` or `workspace_id`. Valid field combinations are `[ enabled, event_channel_id ]`, `[ workspace_id, enabled ]`, `[ workspace_id, event_channel_id ]` or `[ workspace_id,… */
		filter?: Record<string, FilesComJsonValue>;
	};
	'eventSubscriptions.update': {
		/** Event Subscription ID. */
		id: number;
		/** Event Channel ID */
		event_channel_id?: number;
		/** Workspace ID. 0 means the default workspace or site-wide. */
		workspace_id?: number;
		/** If true, this default-workspace subscription applies to events from all workspaces. */
		apply_to_all_workspaces?: boolean;
		/** Event Subscription name. */
		name?: string;
		/** Custom subject line to use for notification emails. */
		subject?: string;
		/** Custom message to include in notification emails. */
		message?: string;
		/** If true, notification email bodies contain only the custom message, omitting event details and the review button. Requires a custom message, defaults to false, and does not affect non-email targets. */
		message_only?: boolean;
		/** Whether this Event Subscription can dispatch events. */
		enabled?: boolean;
		/** Event type strings matched by this subscription. Blank means all event types. Valid values: `automation_run.canceled.v1`, `automation_run.failure.v1`, `automation_run.failure_will_retry.v1`, `automation_run.partial_failure.v1`, `automation_run.partial_failure_will_retry.v1`,… */
		event_types?: Array<string>;
		/** Conditions on event fields that an event must meet to be delivered, keyed by dot-notation field path. All conditions must match. */
		filter?: Record<string, FilesComJsonValue>;
		/** Event Subscription delivery policy. Overrides retry settings from each Event Target's delivery policy. */
		delivery_policy?: Record<string, FilesComJsonValue>;
		/** Event Target IDs this subscription sends to. */
		event_target_ids?: Array<number>;
	};
	'eventTargets.create': {
		/** Event Target name. */
		name: string;
		/** Workspace ID. 0 means the default workspace or site-wide. */
		workspace_id?: number;
		/** If true, this default-workspace target can receive events from all workspaces. */
		apply_to_all_workspaces?: boolean;
		/** Whether this Event Target can receive events. */
		enabled?: boolean;
		/** Event Target configuration. Fields depend on target_type. */
		config: Record<string, FilesComJsonValue>;
		/** Event Target delivery policy. Email and folder targets support batch_interval in seconds, between 600 and 86400. Slack and Teams support delivery_mode (immediate or subfolder_summary), summary_path (empty string means root), and summary_delay (15–300 seconds, default 60). The summary applies to… */
		delivery_policy?: Record<string, FilesComJsonValue>;
		/** Event Target type. */
		target_type:
			| 'email'
			| 'webhook'
			| 'slack_webhook'
			| 'teams_webhook'
			| 'amazon_sns'
			| 'google_pubsub'
			| 'folder'
			| 'amazon_sqs'
			| 'azure_service_bus';
	};
	'eventTargets.delete': {
		/** Event Target ID. */
		id: number;
	};
	'eventTargets.get': {
		/** Event Target ID. */
		id: number;
	};
	'eventTargets.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `name`, `enabled` or `workspace_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `enabled`, `target_type` or `workspace_id`. Valid field combinations are `[ enabled, target_type ]`, `[ workspace_id, enabled ]` or `[ workspace_id, enabled, target_type ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'eventTargets.update': {
		/** Event Target ID. */
		id: number;
		/** Event Target name. */
		name?: string;
		/** Workspace ID. 0 means the default workspace or site-wide. */
		workspace_id?: number;
		/** If true, this default-workspace target can receive events from all workspaces. */
		apply_to_all_workspaces?: boolean;
		/** Whether this Event Target can receive events. */
		enabled?: boolean;
		/** Event Target configuration. Fields depend on target_type. */
		config?: Record<string, FilesComJsonValue>;
		/** Event Target delivery policy. Email and folder targets support batch_interval in seconds, between 600 and 86400. Slack and Teams support delivery_mode (immediate or subfolder_summary), summary_path (empty string means root), and summary_delay (15–300 seconds, default 60). The summary applies to… */
		delivery_policy?: Record<string, FilesComJsonValue>;
	};
	'exavaultApiRequestLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `request_ip`, `request_method`, `success` or `created_at`. Valid field combinations are `[ request_ip ]`, `[ request_method ]`, `[ success ]`, `[ created_at ]`, `[ request_ip, request_method ]`, `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ request_ip ]`, `[ request_method ]`, `[ success ]`, `[ created_at ]`, `[ request_ip, request_method ]`, `[ request_ip, success ]`, `[ request_ip,… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ request_ip ]`, `[ request_method ]`, `[ success ]`, `[ created_at ]`, `[ request_ip, request_method ]`, `[ request_ip, success ]`, `[… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `request_ip` and `request_method`. Valid field combinations are `[ request_ip ]`, `[ request_method ]`, `[ success ]`, `[ created_at ]`, `[ request_ip, request_method ]`, `[ request_ip, success… */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ request_ip ]`, `[ request_method ]`, `[ success ]`, `[ created_at ]`, `[ request_ip, request_method ]`, `[ request_ip, success ]`, `[ request_ip,… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ request_ip ]`, `[ request_method ]`, `[ success ]`, `[ created_at ]`, `[ request_ip, request_method ]`, `[ request_ip, success ]`, `[… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'expectationEvaluations.get': {
		/** Expectation Evaluation ID. */
		id: number;
	};
	'expectationEvaluations.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `created_at` or `expectation_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `expectation_id` and `workspace_id`. Valid field combinations are `[ workspace_id, expectation_id ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'expectationIncidents.acknowledge.create': {
		/** Expectation Incident ID. */
		id: number;
	};
	'expectationIncidents.get': {
		/** Expectation Incident ID. */
		id: number;
	};
	'expectationIncidents.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `created_at` or `expectation_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `expectation_id` and `workspace_id`. Valid field combinations are `[ workspace_id, expectation_id ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'expectationIncidents.resolve.create': {
		/** Expectation Incident ID. */
		id: number;
	};
	'expectationIncidents.snooze.create': {
		/** Expectation Incident ID. */
		id: number;
		/** Time until which the incident should remain snoozed. */
		snoozed_until: string;
	};
	'expectations.create': {
		/** Expectation name. */
		name?: string;
		/** Expectation description. */
		description?: string;
		/** Path scope for the expectation. Supports workspace-relative presentation. */
		path?: string;
		/** Source glob used to select candidate files. */
		source?: string;
		/** Optional source exclusion glob. */
		exclude_pattern?: string;
		/** If true, the expectation is disabled. */
		disabled?: boolean;
		/** How this expectation opens windows. */
		trigger?: 'manual' | 'upload' | 'daily' | 'custom_schedule';
		/** If trigger is `daily`, this specifies how often to run the expectation. */
		interval?: string;
		/** If trigger is `daily`, this selects the day number inside the chosen interval. */
		recurring_day?: number;
		/** If trigger is `daily`, this selects one or more day numbers inside a `week`, `month`, `quarter`, or `year` interval. */
		recurring_days?: Array<number>;
		/** If trigger is `custom_schedule`, the reusable Schedule used instead of the Expectation's schedule fields. */
		schedule_id?: number;
		/** If trigger is `custom_schedule`, the 0-based weekdays used by the schedule. */
		schedule_days_of_week?: Array<number>;
		/** Set a delivery deadline every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
		schedule_interval_minutes?: number;
		/** Times of day in HH:MM format for the Expectation schedule. */
		schedule_times_of_day?: Array<string>;
		/** Time zone used by the Expectation schedule. */
		schedule_time_zone?: string;
		/** Optional holiday region used by the Expectation schedule. */
		holiday_region?: string;
		/** Calendar-based replacement due times. Matching dates replace all normal times; holiday exclusions still apply. Calendars specifying different times on the same date conflict. */
		schedule_time_exceptions?: Array<Record<string, FilesComJsonValue>>;
		/** How many seconds before the due boundary the window starts. */
		lookback_interval?: number;
		/** How many seconds a schedule-driven window may remain eligible to close as late. */
		late_acceptance_interval?: number;
		/** How many quiet seconds are required before final closure. */
		inactivity_interval?: number;
		/** Hard-stop duration in seconds for unscheduled expectations. */
		max_open_interval?: number;
		/** Versioned success criteria definition for the expectation, including optional Files Transform Script content validation in criteria v2. */
		criteria?: Record<string, FilesComJsonValue>;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
	};
	'expectations.delete': {
		/** Expectation ID. */
		id: number;
	};
	'expectations.get': {
		/** Expectation ID. */
		id: number;
	};
	'expectations.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `name` or `disabled`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `disabled` and `workspace_id`. Valid field combinations are `[ workspace_id, disabled ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'expectations.triggerEvaluation': {
		/** Expectation ID. */
		id: number;
	};
	'expectations.update': {
		/** Expectation ID. */
		id: number;
		/** Expectation name. */
		name?: string;
		/** Expectation description. */
		description?: string;
		/** Path scope for the expectation. Supports workspace-relative presentation. */
		path?: string;
		/** Source glob used to select candidate files. */
		source?: string;
		/** Optional source exclusion glob. */
		exclude_pattern?: string;
		/** If true, the expectation is disabled. */
		disabled?: boolean;
		/** How this expectation opens windows. */
		trigger?: 'manual' | 'upload' | 'daily' | 'custom_schedule';
		/** If trigger is `daily`, this specifies how often to run the expectation. */
		interval?: string;
		/** If trigger is `daily`, this selects the day number inside the chosen interval. */
		recurring_day?: number;
		/** If trigger is `daily`, this selects one or more day numbers inside a `week`, `month`, `quarter`, or `year` interval. */
		recurring_days?: Array<number>;
		/** If trigger is `custom_schedule`, the reusable Schedule used instead of the Expectation's schedule fields. */
		schedule_id?: number;
		/** If trigger is `custom_schedule`, the 0-based weekdays used by the schedule. */
		schedule_days_of_week?: Array<number>;
		/** Set a delivery deadline every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
		schedule_interval_minutes?: number;
		/** Times of day in HH:MM format for the Expectation schedule. */
		schedule_times_of_day?: Array<string>;
		/** Time zone used by the Expectation schedule. */
		schedule_time_zone?: string;
		/** Optional holiday region used by the Expectation schedule. */
		holiday_region?: string;
		/** Calendar-based replacement due times. Matching dates replace all normal times; holiday exclusions still apply. Calendars specifying different times on the same date conflict. */
		schedule_time_exceptions?: Array<Record<string, FilesComJsonValue>>;
		/** How many seconds before the due boundary the window starts. */
		lookback_interval?: number;
		/** How many seconds a schedule-driven window may remain eligible to close as late. */
		late_acceptance_interval?: number;
		/** How many quiet seconds are required before final closure. */
		inactivity_interval?: number;
		/** Hard-stop duration in seconds for unscheduled expectations. */
		max_open_interval?: number;
		/** Versioned success criteria definition for the expectation, including optional Files Transform Script content validation in criteria v2. */
		criteria?: Record<string, FilesComJsonValue>;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
	};
	'externalEvents.create': {
		/** Status of event. */
		status:
			| 'success'
			| 'failure'
			| 'partial_failure'
			| 'in_progress'
			| 'skipped';
		/** Event body */
		body: string;
	};
	'externalEvents.get': {
		/** External Event ID. */
		id: number;
	};
	'externalEvents.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`, `status` or `event_type`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `status` or `workspace_id`. Valid field combinations are `[ status, created_at ]`, `[ workspace_id, created_at ]`, `[ workspace_id, status ]` or `[ workspace_id, status, created_at ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'fileActions.beginUpload': {
		/** Path to operate on. */
		path: string;
		/** Create parent directories if they do not exist? */
		mkdir_parents?: boolean;
		/** Part if uploading a part. */
		part?: number;
		/** How many parts to fetch? */
		parts?: number;
		ref?: string;
		/** File byte offset to restart from. */
		restart?: number;
		/** Total bytes of file being uploaded (include bytes being retained if appending/restarting). */
		size?: number;
		/** Allow file rename instead of overwrite? */
		with_rename?: boolean;
		/** If true, and the path refers to a destination not stored on Files.com (such as a remote server mount), the upload will be uploaded first to Files.com before being sent to the remote server mount. This can allow clients to upload using parallel parts to a remote server destination that does not… */
		buffered_upload?: boolean;
		/** Include optional direct connection information for a direct Agent transfer attempt? */
		with_direct_connection_info?: boolean;
	};
	'fileActions.copy.create': {
		/** Path to operate on. */
		path: string;
		/** Copy destination path. */
		destination: string;
		/** If copying a folder, also copy supported behaviors, email notification subscriptions, and per-folder branding to the destination folder tree? */
		copy_behaviors?: boolean;
		/** Copy structure only? */
		structure?: boolean;
		/** Overwrite existing file(s) in the destination? */
		overwrite?: boolean;
	};
	'fileActions.delete.create': {
		/** Path to operate on. */
		path: string;
		/** If true, will recursively delete folders. Otherwise, will error on non-empty folders. */
		recursive?: boolean;
	};
	'fileActions.gpgDecrypt.create': {
		/** Path to operate on. */
		path: string;
		/** Destination file path for the decrypted file. */
		destination: string;
		/** GPG Key IDs to decrypt with. If omitted, every accessible private GPG key in the source workspace is used. */
		gpg_key_ids?: Array<number>;
		/** Partner ID whose GPG keys should be used for decryption. */
		gpg_key_partner_id?: number;
		/** Use every accessible private GPG key in the source workspace for decryption. */
		use_all_private_keys?: boolean;
		/** Ignore errors from the MDC (modification detection code) check. */
		ignore_mdc_error?: boolean;
		/** Overwrite existing file in the destination? */
		overwrite?: boolean;
	};
	'fileActions.gpgEncrypt.create': {
		/** Path to operate on. */
		path: string;
		/** Destination file path for the encrypted file. */
		destination: string;
		/** GPG Key IDs to encrypt with. */
		gpg_key_ids?: Array<number>;
		/** Partner ID whose GPG keys should be used for encryption. */
		gpg_key_partner_id?: number;
		/** Optional GPG Key ID to sign with. */
		signing_key_id?: number;
		/** Output ASCII-armored encrypted data. */
		armor?: boolean;
		/** Overwrite existing file in the destination? */
		overwrite?: boolean;
	};
	'fileActions.metadata.get': {
		/** Path to operate on. */
		path: string;
		/** Request a preview size. Can be `small` (default), `large`, `xlarge`, or `pdf`. */
		preview_size?: string;
		/** Include file preview information? */
		with_previews?: boolean;
		/** Include file priority color information? */
		with_priority_color?: boolean;
	};
	'fileActions.move.create': {
		/** Path to operate on. */
		path: string;
		/** Move destination path. */
		destination: string;
		/** Overwrite existing file(s) in the destination? */
		overwrite?: boolean;
	};
	'fileActions.transform.create': {
		/** Path to operate on. */
		path: string;
		/** Destination file path for the transformed output. */
		destination: string;
		/** Transform type. Supported values are `image_convert`, `document_convert`, and `files_transform_script_execute`. */
		transform_type: string;
		/** Destination format to create. */
		target_format: string;
		/** Files TransformScript source. Required when transform_type is `files_transform_script_execute`. */
		script?: string;
		/** Maximum output width for image_convert. */
		width?: number;
		/** Maximum output height for image_convert. */
		height?: number;
		/** Overwrite existing file in the destination? */
		overwrite?: boolean;
	};
	'fileActions.unzip.create': {
		/** ZIP file path to extract. */
		path: string;
		/** Destination folder path for extracted files. */
		destination: string;
		/** Optional single entry filename to extract. */
		filename?: string;
		/** Overwrite existing files in the destination? */
		overwrite?: boolean;
	};
	'fileActions.zip.create': {
		/** Paths to include in the ZIP. */
		paths: Array<string>;
		/** Destination file path for the ZIP. */
		destination: string;
		/** Archive format to create. */
		archive_format?: 'zip' | 'tar' | 'tar.gz' | 'tgz';
		/** Overwrite existing file in the destination? */
		overwrite?: boolean;
	};
	'fileActions.zipList': {
		/** Path to operate on. */
		path: string;
	};
	'fileCommentReactions.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** ID of file comment to attach reaction to. */
		file_comment_id: number;
		/** Emoji to react with. */
		emoji: string;
	};
	'fileCommentReactions.delete': {
		/** File Comment Reaction ID. */
		id: number;
	};
	'fileComments.create': {
		/** Comment body. */
		body: string;
		/** File path. */
		path: string;
	};
	'fileComments.delete': {
		/** File Comment ID. */
		id: number;
	};
	'fileComments.files.list': {
		/** Path to operate on. */
		path: string;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'fileComments.update': {
		/** File Comment ID. */
		id: number;
		/** Comment body. */
		body: string;
	};
	'fileMigrationLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `file_migration_id`, `operation`, `status`, `type` or `created_at`. Valid field combinations are `[ file_migration_id ]`, `[ operation ]`, `[ status ]`, `[ type ]`, `[ created_at ]`, `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ file_migration_id ]`, `[ operation ]`, `[ status ]`, `[ type ]`, `[ created_at ]`, `[ file_migration_id, operation ]`, `[ file_migration_id, status… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ file_migration_id ]`, `[ operation ]`, `[ status ]`, `[ type ]`, `[ created_at ]`, `[ file_migration_id, operation ]`, `[… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ file_migration_id ]`, `[ operation ]`, `[ status ]`, `[ type ]`, `[ created_at ]`, `[ file_migration_id, operation ]`, `[ file_migration_id, status ]`,… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ file_migration_id ]`, `[ operation ]`, `[ status ]`, `[ type ]`, `[ created_at ]`, `[ file_migration_id, operation ]`, `[ file_migration_id,… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'fileMigrations.get': {
		/** File Migration ID. */
		id: number;
	};
	'files.delete': {
		/** Path to operate on. */
		path: string;
		/** If true, will recursively delete folders. Otherwise, will error on non-empty folders. */
		recursive?: boolean;
	};
	'files.getDownload': {
		/** Path to operate on. */
		path: string;
		/** Can be blank, `redirect` or `stat`. If set to `stat`, we will return file information but without a download URL, and without logging a download. If set to `redirect` we will serve a 302 redirect directly to the file. This is used for integrations with Zapier, and is not recommended for most… */
		action?: string;
		/** Request a preview size. Can be `small` (default), `large`, `xlarge`, or `pdf`. */
		preview_size?: string;
		/** Include file preview information? */
		with_previews?: boolean;
		/** Include file priority color information? */
		with_priority_color?: boolean;
		/** Include optional direct connection information for a direct Agent transfer attempt? */
		with_direct_connection_info?: boolean;
	};
	'files.updateMetadata': {
		/** Path to operate on. */
		path: string;
		/** Custom metadata map. Replaces existing metadata; an empty map clears it. Requires Full or Admin permission. Uploaders with Write permission can supply custom metadata when completing an upload instead. */
		custom_metadata?: Record<string, FilesComJsonValue>;
		/** Modified time of file. */
		provided_mtime?: string;
		/** Priority/Bookmark color of file. */
		priority_color?: string;
	};
	'files.upload': {
		/** Path to operate on. */
		path: string;
		/** The action to perform. Can be `append`, `attachment`, `end`, `upload`, `put`, or may not exist */
		action?: string;
		/** Custom metadata map to save when `action=end` completes the upload. Replaces existing metadata; an empty map clears it. No separate metadata-edit permission is required. Supported on native files and configured remote mounts, excluding remote server automount paths. Limited to 32 keys, 256… */
		custom_metadata?: Record<string, FilesComJsonValue>;
		/** etag identifier. */
		'etags[etag]': Array<string>;
		/** Part number. */
		'etags[part]': Array<number>;
		/** Length of file. */
		length?: number;
		/** Create parent directories if they do not exist? */
		mkdir_parents?: boolean;
		/** Part if uploading a part. */
		part?: number;
		/** How many parts to fetch? */
		parts?: number;
		/** User provided modification time. */
		provided_mtime?: string;
		ref?: string;
		/** File byte offset to restart from. */
		restart?: number;
		/** Size of file. */
		size?: number;
		/** If copying a folder, also copy supported behaviors, email notification subscriptions, and per-folder branding to the destination folder tree? */
		copy_behaviors?: boolean;
		/** If copying folder, copy just the structure? */
		structure?: string;
		/** Allow file rename instead of overwrite? */
		with_rename?: boolean;
		/** If true, and the path refers to a destination not stored on Files.com (such as a remote server mount), the upload will be uploaded first to Files.com before being sent to the remote server mount. This can allow clients to upload using parallel parts to a remote server destination that does not… */
		buffered_upload?: boolean;
		/** Include optional direct connection information for a direct Agent transfer attempt? */
		with_direct_connection_info?: boolean;
	};
	'folders.create': {
		/** Path to operate on. */
		path: string;
		/** Create parent directories if they do not exist? */
		mkdir_parents?: boolean;
		/** User provided modification time. */
		provided_mtime?: string;
	};
	'folders.list': {
		/** Path to operate on. */
		path?: string;
		/** Send cursor to resume an existing list from the point at which you left off. Get a cursor from an existing list via the X-Files-Cursor-Next header or the X-Files-Cursor-Prev header. */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** Request a preview size. Can be `small` (default), `large`, `xlarge`, or `pdf`. */
		preview_size?: string;
		/** Search by field and direction. Valid fields are `path`, `size`, `modified_at_datetime`, `provided_modified_at`. Valid directions are `asc` and `desc`. Defaults to `{"path":"asc"}`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If specified, will search the folders/files list by name. Ignores text before last `/`. This is the same API used by the search bar in the web UI when running 'Search This Folder'. Search results are a best effort, not real time, and not guaranteed to perfectly match the latest folder listing.… */
		search?: string;
		/** If provided, the search string in `search` will search for files where this custom metadata key matches the value sent in `search`. Set this to `*` to allow any metadata key to match the value sent in `search`. */
		search_custom_metadata_key?: string;
		/** Search entire site? If true, we will search the entire site. Do not provide a path when using this parameter. The search term must contain at least 3 characters after replacing `*` with spaces and trimming leading and trailing whitespace. This is the same API used by the search bar in the web UI… */
		search_all?: boolean;
		/** Include file previews? */
		with_previews?: boolean;
		/** Include file priority color information? */
		with_priority_color?: boolean;
		/** Type of objects to return. Can be `folder` or `file`. */
		type?: string;
		/** If provided, will only return files/folders modified after this time. Can be used only in combination with `type` filter. */
		modified_at_datetime?: string;
	};
	'formFieldSets.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Title to be displayed */
		title?: string;
		/** Reject answers over 1024 characters or more than 32 answered custom fields to ensure complete file metadata capture */
		require_complete_metadata_capture?: boolean;
		/** Workspace ID */
		workspace_id?: number;
		/** Skip validating form email */
		skip_email?: boolean;
		/** Skip validating form name */
		skip_name?: boolean;
		/** Skip validating company */
		skip_company?: boolean;
		form_fields?: Array<{
			/** Id of existing Form Field */
			id?: number;
			/** Label of Field */
			label?: string;
			/** Type of field: text, text_area, dropdown, radio, date, or multi_select */
			field_type?: string;
			/** Help text of field */
			help_text?: string;
			/** Is this a required field? (default true) */
			required?: boolean;
			/** List of options for dropdown, radio, or multi_select */
			options_for_select?: string;
			/** Default option to be preselected in dropdown, radio, or multi_select. */
			default_option?: string;
		}>;
	};
	'formFieldSets.delete': {
		/** Form Field Set ID. */
		id: number;
	};
	'formFieldSets.get': {
		/** Form Field Set ID. */
		id: number;
	};
	'formFieldSets.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'formFieldSets.update': {
		/** Form Field Set ID. */
		id: number;
		/** Title to be displayed */
		title?: string;
		/** Reject answers over 1024 characters or more than 32 answered custom fields to ensure complete file metadata capture */
		require_complete_metadata_capture?: boolean;
		/** Workspace ID */
		workspace_id?: number;
		/** Skip validating form email */
		skip_email?: boolean;
		/** Skip validating form name */
		skip_name?: boolean;
		/** Skip validating company */
		skip_company?: boolean;
		form_fields?: Array<{
			/** Id of existing Form Field */
			id?: number;
			/** Label of Field */
			label?: string;
			/** Type of field: text, text_area, dropdown, radio, date, or multi_select */
			field_type?: string;
			/** Help text of field */
			help_text?: string;
			/** Is this a required field? (default true) */
			required?: boolean;
			/** List of options for dropdown, radio, or multi_select */
			options_for_select?: string;
			/** Default option to be preselected in dropdown, radio, or multi_select. */
			default_option?: string;
		}>;
	};
	'ftpActionLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `path`, `true_path`, `remote_ip`, `session_uuid`, `success`, `status`, `action_type`, `username` or `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ session_uuid ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[ created_at ]`, `[… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ session_uuid ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `path`, `true_path`, `action_type` or `username`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ session_uuid ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[… */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ session_uuid ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[ created_at ]`, `[… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ session_uuid ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[ created_at… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'gpgKeys.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Partner ID who owns this GPG Key, if applicable. */
		partner_id?: number;
		/** The GPG public key */
		public_key?: string;
		/** The GPG private key */
		private_key?: string;
		/** The GPG private key password */
		private_key_password?: string;
		/** GPG key name. */
		name: string;
		/** Workspace ID (0 for default workspace). */
		workspace_id?: number;
		/** Expiration date of the key. Used for the generation of the key. Will be ignored if `generate_keypair` is false. */
		generate_expires_at?: string;
		/** If true, generate a new GPG key pair. Can not be used with `public_key`/`private_key` */
		generate_keypair?: boolean;
		/** Full name of the key owner. Used for the generation of the key. Will be ignored if `generate_keypair` is false. */
		generate_full_name?: string;
		/** Email address of the key owner. Used for the generation of the key. Will be ignored if `generate_keypair` is false. */
		generate_email?: string;
	};
	'gpgKeys.delete': {
		/** Gpg Key ID. */
		id: number;
	};
	'gpgKeys.get': {
		/** Gpg Key ID. */
		id: number;
	};
	'gpgKeys.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `name` or `expires_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`, `partner_id` or `expires_at`. Valid field combinations are `[ workspace_id, partner_id ]`, `[ workspace_id, expires_at ]`, `[ partner_id, expires_at ]` or `[ workspace_id,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `expires_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `expires_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `expires_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `expires_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'gpgKeys.update': {
		/** Gpg Key ID. */
		id: number;
		/** Partner ID who owns this GPG Key, if applicable. */
		partner_id?: number;
		/** The GPG public key */
		public_key?: string;
		/** The GPG private key */
		private_key?: string;
		/** The GPG private key password */
		private_key_password?: string;
		/** GPG key name. */
		name?: string;
	};
	'groupUsers.create': {
		/** Group ID to add user to. */
		group_id: number;
		/** User ID to add to group. */
		user_id: number;
		/** Is the user a group administrator? */
		admin?: boolean;
	};
	'groupUsers.delete': {
		/** Group User ID. */
		id: number;
		/** Group ID from which to remove user. */
		group_id: number;
		/** User ID to remove from group. */
		user_id: number;
	};
	'groupUsers.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** Group ID. If provided, returns memberships of this group. Requires a Site Administrator, a Read-only Administrator, a Workspace Administrator for the group's workspace, or a Group Administrator of this group. */
		group_id?: number;
		/** User ID. If provided, will return group_users of this user. */
		user_id?: number;
	};
	'groupUsers.update': {
		/** Group User ID. */
		id: number;
		/** Group ID to add user to. */
		group_id: number;
		/** User ID to add to group. */
		user_id: number;
		/** Is the user a group administrator? */
		admin?: boolean;
	};
	'groups.create': {
		/** Group notes. */
		notes?: string;
		/** A list of user ids. If sent as a string, should be comma-delimited. */
		user_ids?: string;
		/** A list of group admin user ids. If sent as a string, should be comma-delimited. */
		admin_ids?: string;
		/** AI Assistant Personality ID assigned to this Group, if any. Users in the Group inherit it unless a direct per-user or Partner assignment overrides it. */
		ai_assistant_personality_id?: number;
		/** If true, users in this group can use FTP to login. This will override a false value of `ftp_permission` on the user level. */
		ftp_permission?: boolean;
		/** If true, users in this group can use SFTP to login. This will override a false value of `sftp_permission` on the user level. */
		sftp_permission?: boolean;
		/** If true, users in this group can use WebDAV to login. This will override a false value of `dav_permission` on the user level. */
		dav_permission?: boolean;
		/** If true, users in this group can use the REST API to login. This will override a false value of `restapi_permission` on the user level. */
		restapi_permission?: boolean;
		/** If true, users in this group can access the S3-compatible endpoint. This will override a false value of `s3_compatible_endpoint_permission` on the user level. Defaults to false. */
		s3_compatible_endpoint_permission?: boolean;
		/** Desktop Configuration Profile ID assigned to this Group, if any. Users in the Group inherit it unless a direct per-user assignment overrides it. */
		desktop_configuration_profile_id?: number;
		/** Integration Centric Profile ID assigned to this Group, if any. Users in the Group inherit it unless a direct per-user assignment overrides it. */
		integration_centric_profile_id?: number;
		/** A list of allowed IPs if applicable. Newline delimited */
		allowed_ips?: string;
		/** Group name. */
		name: string;
		/** Workspace ID */
		workspace_id?: number;
	};
	'groups.delete': {
		/** Group ID. */
		id: number;
	};
	'groups.get': {
		/** Group ID. */
		id: number;
	};
	'groups.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `site_id`, `workspace_id` or `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `name` and `workspace_id`. Valid field combinations are `[ workspace_id, name ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `name`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** Comma-separated list of group ids to include in results. */
		ids?: string;
		/** Include groups from the parent site. */
		include_parent_site_groups?: boolean;
		/** When scoped to a Custom Workspace, include Default Workspace groups that have permissions in that Workspace. Available to Site Administrators, and to Workspace Administrators and Folder Admins in that Workspace when the site shares its Default Workspace directory with Workspaces. */
		include_default_workspace_groups?: boolean;
	};
	'groups.update': {
		/** Group ID. */
		id: number;
		/** Group notes. */
		notes?: string;
		/** A list of user ids. If sent as a string, should be comma-delimited. */
		user_ids?: string;
		/** A list of group admin user ids. If sent as a string, should be comma-delimited. */
		admin_ids?: string;
		/** AI Assistant Personality ID assigned to this Group, if any. Users in the Group inherit it unless a direct per-user or Partner assignment overrides it. */
		ai_assistant_personality_id?: number;
		/** If true, users in this group can use FTP to login. This will override a false value of `ftp_permission` on the user level. */
		ftp_permission?: boolean;
		/** If true, users in this group can use SFTP to login. This will override a false value of `sftp_permission` on the user level. */
		sftp_permission?: boolean;
		/** If true, users in this group can use WebDAV to login. This will override a false value of `dav_permission` on the user level. */
		dav_permission?: boolean;
		/** If true, users in this group can use the REST API to login. This will override a false value of `restapi_permission` on the user level. */
		restapi_permission?: boolean;
		/** If true, users in this group can access the S3-compatible endpoint. This will override a false value of `s3_compatible_endpoint_permission` on the user level. Defaults to false. */
		s3_compatible_endpoint_permission?: boolean;
		/** Desktop Configuration Profile ID assigned to this Group, if any. Users in the Group inherit it unless a direct per-user assignment overrides it. */
		desktop_configuration_profile_id?: number;
		/** Integration Centric Profile ID assigned to this Group, if any. Users in the Group inherit it unless a direct per-user assignment overrides it. */
		integration_centric_profile_id?: number;
		/** A list of allowed IPs if applicable. Newline delimited */
		allowed_ips?: string;
		/** Group name. */
		name?: string;
		/** Custom Workspace a new Group member will use as their Preferred Workspace if they have no saved preference. The Group must have a Permission in that Workspace. */
		preferred_workspace_id?: number;
	};
	'history.files.list': {
		/** Path to operate on. */
		path: string;
		/** Leave blank or set to a date/time to filter earlier entries. */
		start_at?: string;
		/** Leave blank or set to a date/time to filter later entries. */
		end_at?: string;
		/** Display format. Leave blank or set to `full` or `parent`. */
		display?: string;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'history.folders.list': {
		/** Path to operate on. */
		path: string;
		/** Leave blank or set to a date/time to filter earlier entries. */
		start_at?: string;
		/** Leave blank or set to a date/time to filter later entries. */
		end_at?: string;
		/** Display format. Leave blank or set to `full` or `parent`. */
		display?: string;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'history.list': {
		/** Leave blank or set to a date/time to filter earlier entries. */
		start_at?: string;
		/** Leave blank or set to a date/time to filter later entries. */
		end_at?: string;
		/** Display format. Leave blank or set to `full` or `parent`. */
		display?: string;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `user_id`, `folder` or `path`. Valid field combinations are `[ ]`, `[ path ]`, `[ path ]` or `[ path ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `path`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
	};
	'history.login.list': {
		/** Leave blank or set to a date/time to filter earlier entries. */
		start_at?: string;
		/** Leave blank or set to a date/time to filter later entries. */
		end_at?: string;
		/** Display format. Leave blank or set to `full` or `parent`. */
		display?: string;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'history.users.list': {
		/** User ID. */
		user_id: number;
		/** Leave blank or set to a date/time to filter earlier entries. */
		start_at?: string;
		/** Leave blank or set to a date/time to filter later entries. */
		end_at?: string;
		/** Display format. Leave blank or set to `full` or `parent`. */
		display?: string;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'historyExportResults.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** ID of the associated history export. */
		history_export_id: number;
	};
	'historyExports.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Start date/time of export range. */
		start_at?: string;
		/** End date/time of export range. */
		end_at?: string;
		/** Filter results by this this action type. Valid values: `create`, `read`, `update`, `destroy`, `move`, `login`, `failedlogin`, `copy`, `user_create`, `user_update`, `user_destroy`, `group_create`, `group_update`, `group_destroy`, `permission_create`, `permission_destroy`, `api_key_create`,… */
		query_action?: string;
		/** Filter results by this this interface type. Valid values: `web`, `ftp`, `robot`, `jsapi`, `webdesktopapi`, `sftp`, `dav`, `desktop`, `restapi`, `scim`, `office`, `mobile`, `as2`, `inbound_email`, `remote`, `inbound_s3` */
		query_interface?: string;
		/** Return results that are actions performed by the user indicated by this User ID */
		query_user_id?: string;
		/** Return results that are file actions related to the file indicated by this File ID */
		query_file_id?: string;
		/** Return results that are file actions inside the parent folder specified by this folder ID */
		query_parent_id?: string;
		/** Return results that are file actions related to paths matching this pattern. */
		query_path?: string;
		/** Return results that are file actions related to files or folders inside folder paths matching this pattern. */
		query_folder?: string;
		/** Return results that are file moves originating from paths matching this pattern. */
		query_src?: string;
		/** Return results that are file moves with paths matching this pattern as destination. */
		query_destination?: string;
		/** Filter results by this IP address. */
		query_ip?: string;
		/** Filter results by this username. */
		query_username?: string;
		/** If searching for Histories about login failures, this parameter restricts results to failures of this specific type. Valid values: `expired_trial`, `account_overdue`, `locked_out`, `ip_mismatch`, `password_mismatch`, `site_mismatch`, `username_not_found`, `none`, `no_ftp_permission`,… */
		query_failure_type?: string;
		/** If searching for Histories about specific objects (such as Users, or API Keys), this parameter restricts results to objects that match this ID. */
		query_target_id?: string;
		/** If searching for Histories about Users, Groups or other objects with names, this parameter restricts results to objects with this name/username. */
		query_target_name?: string;
		/** If searching for Histories about Permissions, this parameter restricts results to permissions of this level. */
		query_target_permission?: string;
		/** If searching for Histories about API keys, this parameter restricts results to API keys created by/for this user ID. */
		query_target_user_id?: string;
		/** If searching for Histories about API keys, this parameter restricts results to API keys created by/for this username. */
		query_target_username?: string;
		/** If searching for Histories about API keys, this parameter restricts results to API keys associated with this platform. */
		query_target_platform?: string;
		/** If searching for Histories about API keys, this parameter restricts results to API keys with this permission set. */
		query_target_permission_set?: string;
	};
	'historyExports.get': {
		/** History Export ID. */
		id: number;
	};
	'holidayCalendars.create': {
		/** Holiday rules for the calendar. */
		definition: Record<string, FilesComJsonValue>;
		/** Holiday Calendar name. */
		name: string;
	};
	'holidayCalendars.delete': {
		/** Holiday Calendar ID. */
		id: number;
	};
	'holidayCalendars.get': {
		/** Holiday Calendar ID. */
		id: number;
	};
	'holidayCalendars.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are . */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'holidayCalendars.update': {
		/** Holiday Calendar ID. */
		id: number;
		/** Holiday rules for the calendar. */
		definition?: Record<string, FilesComJsonValue>;
		/** Holiday Calendar name. */
		name?: string;
	};
	'holidayRegions.supported.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'inboundS3Logs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `operation`, `status`, `path`, `client_ip` or `created_at`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[ operation, status ]`, `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[ operation, status ]`, `[ operation, path ]`, `[ operation, client_ip… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[ operation, status ]`, `[ operation, path ]`, `[ operation,… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `operation`, `status`, `path` or `client_ip`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[ operation, status ]`, `[ operation,… */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[ operation, status ]`, `[ operation, path ]`, `[ operation, client_ip ]`,… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[ operation, status ]`, `[ operation, path ]`, `[ operation,… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'inboxRecipients.create': {
		/** Inbox to share. */
		inbox_id: number;
		/** Email address to share this inbox with. */
		recipient: string;
		/** Name of recipient. */
		name?: string;
		/** Company of recipient. */
		company?: string;
		/** Note to include in email. */
		note?: string;
		/** Set to true to share the link with the recipient upon creation. */
		share_after_create?: boolean;
	};
	'inboxRecipients.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are . */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `has_registrations`. */
		filter?: Record<string, FilesComJsonValue>;
		/** List recipients for the inbox with this ID. */
		inbox_id: number;
	};
	'inboxRegistrations.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** ID of the associated Inbox. This is required if the user is not a site admin. */
		folder_behavior_id?: number;
	};
	'inboxUploads.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `folder_behavior_id` or `inbox_registration_id`. Valid field combinations are `[ folder_behavior_id, created_at ]`, `[ inbox_registration_id, created_at ]`, `[ folder_behavior_id,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'integrationCentricProfiles.create': {
		/** Profile name */
		name: string;
		/** Remote Server integrations the user is expected to add and connect. Each entry requires `server_type` and may include a display `name`. */
		expected_remote_servers: Array<Record<string, FilesComJsonValue>>;
		/** Workspace ID */
		workspace_id?: number;
		/** Whether this profile applies to all users in the Workspace by default */
		use_for_all_users?: boolean;
	};
	'integrationCentricProfiles.delete': {
		/** Integration Centric Profile ID. */
		id: number;
	};
	'integrationCentricProfiles.get': {
		/** Integration Centric Profile ID. */
		id: number;
	};
	'integrationCentricProfiles.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'integrationCentricProfiles.update': {
		/** Integration Centric Profile ID. */
		id: number;
		/** Profile name */
		name?: string;
		/** Workspace ID */
		workspace_id?: number;
		/** Remote Server integrations the user is expected to add and connect. Each entry requires `server_type` and may include a display `name`. */
		expected_remote_servers?: Array<Record<string, FilesComJsonValue>>;
		/** Whether this profile applies to all users in the Workspace by default */
		use_for_all_users?: boolean;
	};
	'invoices.get': {
		/** Invoice ID. */
		id: number;
	};
	'invoices.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'ipAddresses.exavaultReserved.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'ipAddresses.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'ipAddresses.reserved.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'ipAddresses.smartfileReserved.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'keyLifecycleRules.create': {
		/** If true, a default-workspace rule also applies to keys in all workspaces. */
		apply_to_all_workspaces?: boolean;
		/** Number of days after creation before an SSH key expires. Applies only to SSH keys. */
		expiration_days?: number;
		/** Key type for which the rule will apply (gpg, ssh, or api). */
		key_type?: 'gpg' | 'ssh' | 'api';
		/** Number of days of inactivity before the rule applies. */
		inactivity_days?: number;
		/** Key Lifecycle Rule name */
		name?: string;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
	};
	'keyLifecycleRules.delete': {
		/** Key Lifecycle Rule ID. */
		id: number;
	};
	'keyLifecycleRules.get': {
		/** Key Lifecycle Rule ID. */
		id: number;
	};
	'keyLifecycleRules.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `key_type`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `key_type` and `workspace_id`. Valid field combinations are `[ workspace_id, key_type ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'keyLifecycleRules.update': {
		/** Key Lifecycle Rule ID. */
		id: number;
		/** If true, a default-workspace rule also applies to keys in all workspaces. */
		apply_to_all_workspaces?: boolean;
		/** Number of days after creation before an SSH key expires. Applies only to SSH keys. */
		expiration_days?: number;
		/** Key type for which the rule will apply (gpg, ssh, or api). */
		key_type?: 'gpg' | 'ssh' | 'api';
		/** Number of days of inactivity before the rule applies. */
		inactivity_days?: number;
		/** Key Lifecycle Rule name */
		name?: string;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
	};
	'locks.create': {
		/** Path */
		path: string;
		/** Lock token. With expected_token, use the same value to refresh or a different value to replace the existing token. */
		token?: string;
		/** Require this existing, unexpired token before refreshing or replacing a lock. Set token to the same value to refresh, or a different value to replace. */
		expected_token?: string;
		/** Can lock be modified by users other than its creator? */
		allow_access_by_any_user?: boolean;
		/** Is lock exclusive? */
		exclusive?: boolean;
		/** Does lock apply to subfolders? */
		recursive?: boolean;
		/** Arbitrary descriptive label for the lock. Does not change the lock creator or permissions. */
		owner?: string;
		/** Lock timeout in seconds */
		timeout?: number;
	};
	'locks.delete': {
		/** Path */
		path: string;
		/** Lock token */
		token: string;
	};
	'locks.list': {
		/** Path to operate on. */
		path: string;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** Include locks from children objects? */
		include_children?: boolean;
	};
	'metadataCategories.create': {
		/** Name of the metadata category. */
		name: string;
		/** Metadata keys that should appear as columns in the UI by default. */
		default_columns?: Array<string>;
	};
	'metadataCategories.delete': {
		/** Metadata Category ID. */
		id: number;
	};
	'metadataCategories.get': {
		/** Metadata Category ID. */
		id: number;
	};
	'metadataCategories.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are . */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'metadataCategories.listByPath.list': {
		/** Path to operate on. */
		path: string;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'metadataCategories.update': {
		/** Metadata Category ID. */
		id: number;
		/** Name of the metadata category. */
		name?: string;
		/** Metadata keys that should appear as columns in the UI by default. */
		default_columns?: Array<string>;
	};
	'notifications.create': {
		/** The id of the user to notify. Provide `user_id`, `username` or `group_id`. */
		user_id?: number;
		/** If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads. */
		notify_on_copy?: boolean;
		/** Trigger on files deleted in this path? */
		notify_on_delete?: boolean;
		/** Trigger on files downloaded in this path? */
		notify_on_download?: boolean;
		/** Trigger on files moved to this path? */
		notify_on_move?: boolean;
		/** Trigger on files created/uploaded/updated/changed in this path? */
		notify_on_upload?: boolean;
		/** If `true` actions initiated by the user will still result in a notification */
		notify_user_actions?: boolean;
		/** If `true`, enable notifications for each subfolder in this path */
		recursive?: boolean;
		/** The time interval that notifications are aggregated by. Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`. */
		send_interval?: string;
		/** Custom subject line to use for notification emails */
		subject?: string;
		/** Custom message to include in notification emails */
		message?: string;
		/** Array of filenames (possibly with wildcards) to scope trigger */
		triggering_filenames?: Array<string>;
		/** If set, will only notify on actions made by a member of one of the specified groups */
		triggering_group_ids?: Array<number>;
		/** If set, will only notify on actions made one of the specified users */
		triggering_user_ids?: Array<number>;
		/** Notify when actions are performed by a share recipient? */
		trigger_by_share_recipients?: boolean;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
		/** The ID of the group to notify. Provide `user_id`, `username` or `group_id`. */
		group_id?: number;
		/** Group IDs when the notification requires multiple groups. If sent as a string, it should be comma-delimited. */
		group_ids?: string;
		/** Path */
		path?: string;
		/** The username of the user to notify. Provide `user_id`, `username` or `group_id`. */
		username?: string;
	};
	'notifications.delete': {
		/** Notification ID. */
		id: number;
	};
	'notifications.get': {
		/** Notification ID. */
		id: number;
	};
	'notifications.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `path`, `user_id` or `group_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `path`, `user_id`, `workspace_id` or `group_id`. Valid field combinations are `[ workspace_id, path ]`, `[ workspace_id, user_id ]`, `[ workspace_id, group_id ]` or `[ workspace_id, user_id, path ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `path`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** Show notifications for this Path. */
		path?: string;
		/** If `include_ancestors` is `true` and `path` is specified, include notifications for any parent paths. Ignored if `path` is not specified. */
		include_ancestors?: boolean;
		group_id?: string;
	};
	'notifications.update': {
		/** Notification ID. */
		id: number;
		/** If `true`, copying or moving resources into this path will trigger a notification, in addition to just uploads. */
		notify_on_copy?: boolean;
		/** Trigger on files deleted in this path? */
		notify_on_delete?: boolean;
		/** Trigger on files downloaded in this path? */
		notify_on_download?: boolean;
		/** Trigger on files moved to this path? */
		notify_on_move?: boolean;
		/** Trigger on files created/uploaded/updated/changed in this path? */
		notify_on_upload?: boolean;
		/** If `true` actions initiated by the user will still result in a notification */
		notify_user_actions?: boolean;
		/** If `true`, enable notifications for each subfolder in this path */
		recursive?: boolean;
		/** The time interval that notifications are aggregated by. Can be `five_minutes`, `fifteen_minutes`, `hourly`, or `daily`. */
		send_interval?: string;
		/** Custom subject line to use for notification emails */
		subject?: string;
		/** Custom message to include in notification emails */
		message?: string;
		/** Array of filenames (possibly with wildcards) to scope trigger */
		triggering_filenames?: Array<string>;
		/** If set, will only notify on actions made by a member of one of the specified groups */
		triggering_group_ids?: Array<number>;
		/** If set, will only notify on actions made one of the specified users */
		triggering_user_ids?: Array<number>;
		/** Notify when actions are performed by a share recipient? */
		trigger_by_share_recipients?: boolean;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
	};
	'outboundConnectionLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `operation`, `status`, `src_remote_server_id`, `dest_remote_server_id`, `path`, `client_ip` or `created_at`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ src_remote_server_id ]`,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ src_remote_server_id ]`, `[ dest_remote_server_id ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[ operation,… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ src_remote_server_id ]`, `[ dest_remote_server_id ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `path`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ src_remote_server_id ]`, `[ dest_remote_server_id ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[ operation, status… */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ src_remote_server_id ]`, `[ dest_remote_server_id ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[ operation,… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ operation ]`, `[ status ]`, `[ src_remote_server_id ]`, `[ dest_remote_server_id ]`, `[ path ]`, `[ client_ip ]`, `[ created_at ]`, `[… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'partnerChannelTemplates.create': {
		/** Channel directions. `two_way` enables both directions, `to_partner` enables outgoing downloads, and `from_partner` enables incoming uploads. */
		direction?: 'two_way' | 'to_partner' | 'from_partner';
		/** Use the Channel folder directly for a one-way exchange. Defaults to false. Cannot be changed after creation. Folder name overrides must be blank when enabled, and the Template must remain one-way. */
		use_channel_root?: boolean;
		/** Optional Channel-level from-Partner folder name override. */
		from_partner_folder_name?: string;
		/** Managed folder paths inside the from-Partner folder. */
		from_partner_managed_folder_paths?: Array<string>;
		/** Form Field Sets for From Partner upload destinations, copied to managed Partner Channels. Each entry has a `path` relative to the From Partner folder and a `form_field_set_id`. Use an empty `path` when the Template has no managed folders. Providing this replaces all assignments, and an empty… */
		from_partner_upload_forms?: Array<Record<string, FilesComJsonValue>>;
		/** Optional route path pattern for files uploaded by the Partner. Supports {{partner_name}}. */
		from_partner_route_path_pattern?: string;
		/** Optional Channel-level to-Partner folder name override. */
		to_partner_folder_name?: string;
		/** Managed folder paths inside the to-Partner folder. */
		to_partner_managed_folder_paths?: Array<string>;
		/** Optional route path pattern for files delivered to the Partner. Supports {{partner_name}}. */
		to_partner_route_path_pattern?: string;
		/** The name of the Partner Channel Template. */
		name: string;
		/** Channel path relative to the Partner root folder. */
		path: string;
		/** ID of the Workspace associated with this Partner Channel Template. */
		workspace_id?: number;
	};
	'partnerChannelTemplates.delete': {
		/** Partner Channel Template ID. */
		id: number;
	};
	'partnerChannelTemplates.get': {
		/** Partner Channel Template ID. */
		id: number;
	};
	'partnerChannelTemplates.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'partnerChannelTemplates.update': {
		/** Partner Channel Template ID. */
		id: number;
		/** Channel directions. `two_way` enables both directions, `to_partner` enables outgoing downloads, and `from_partner` enables incoming uploads. */
		direction?: 'two_way' | 'to_partner' | 'from_partner';
		/** Use the Channel folder directly for a one-way exchange. Defaults to false. Cannot be changed after creation. Folder name overrides must be blank when enabled, and the Template must remain one-way. */
		use_channel_root?: boolean;
		/** Optional Channel-level from-Partner folder name override. */
		from_partner_folder_name?: string;
		/** Managed folder paths inside the from-Partner folder. */
		from_partner_managed_folder_paths?: Array<string>;
		/** Form Field Sets for From Partner upload destinations, copied to managed Partner Channels. Each entry has a `path` relative to the From Partner folder and a `form_field_set_id`. Use an empty `path` when the Template has no managed folders. Providing this replaces all assignments, and an empty… */
		from_partner_upload_forms?: Array<Record<string, FilesComJsonValue>>;
		/** Optional route path pattern for files uploaded by the Partner. Supports {{partner_name}}. */
		from_partner_route_path_pattern?: string;
		/** Optional Channel-level to-Partner folder name override. */
		to_partner_folder_name?: string;
		/** Managed folder paths inside the to-Partner folder. */
		to_partner_managed_folder_paths?: Array<string>;
		/** Optional route path pattern for files delivered to the Partner. Supports {{partner_name}}. */
		to_partner_route_path_pattern?: string;
		/** The name of the Partner Channel Template. */
		name?: string;
		/** Channel path relative to the Partner root folder. */
		path?: string;
	};
	'partnerChannels.create': {
		/** Channel directions. `two_way` enables both directions, `to_partner` enables outgoing downloads, and `from_partner` enables incoming uploads. */
		direction?: 'two_way' | 'to_partner' | 'from_partner';
		/** Use the Channel folder directly for a one-way exchange. Defaults to false. Cannot be changed after creation. Folder name overrides must be blank when enabled, and the Channel must remain one-way. */
		use_channel_root?: boolean;
		/** Optional Channel-level from-Partner folder name override. */
		from_partner_folder_name?: string;
		/** Managed folder paths inside the from-Partner folder. */
		from_partner_managed_folder_paths?: Array<string>;
		/** Form Field Sets for From Partner upload destinations. Each entry has a `path` relative to the From Partner folder and a `form_field_set_id`. Use an empty `path` when the Channel has no managed folders. Providing this replaces all assignments, and an empty array removes them. */
		from_partner_upload_forms?: Array<Record<string, FilesComJsonValue>>;
		/** Optional route path for files uploaded by the Partner. */
		from_partner_route_path?: string;
		/** Optional Channel-level to-Partner folder name override. */
		to_partner_folder_name?: string;
		/** Managed folder paths inside the to-Partner folder. */
		to_partner_managed_folder_paths?: Array<string>;
		/** Optional route path for files delivered to the Partner. */
		to_partner_route_path?: string;
		/** ID of the Partner this Channel belongs to. */
		partner_id: number;
		/** Channel path relative to the Partner root folder. */
		path: string;
		/** ID of the Workspace associated with this Partner Channel. */
		workspace_id?: number;
	};
	'partnerChannels.delete': {
		/** Partner Channel ID. */
		id: number;
	};
	'partnerChannels.get': {
		/** Partner Channel ID. */
		id: number;
	};
	'partnerChannels.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `path` or `partner_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `partner_id` and `workspace_id`. Valid field combinations are `[ workspace_id, partner_id ]`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'partnerChannels.update': {
		/** Partner Channel ID. */
		id: number;
		/** Channel directions. `two_way` enables both directions, `to_partner` enables outgoing downloads, and `from_partner` enables incoming uploads. */
		direction?: 'two_way' | 'to_partner' | 'from_partner';
		/** Use the Channel folder directly for a one-way exchange. Defaults to false. Cannot be changed after creation. Folder name overrides must be blank when enabled, and the Channel must remain one-way. */
		use_channel_root?: boolean;
		/** Optional Channel-level from-Partner folder name override. */
		from_partner_folder_name?: string;
		/** Managed folder paths inside the from-Partner folder. */
		from_partner_managed_folder_paths?: Array<string>;
		/** Form Field Sets for From Partner upload destinations. Each entry has a `path` relative to the From Partner folder and a `form_field_set_id`. Use an empty `path` when the Channel has no managed folders. Providing this replaces all assignments, and an empty array removes them. */
		from_partner_upload_forms?: Array<Record<string, FilesComJsonValue>>;
		/** Optional route path for files uploaded by the Partner. */
		from_partner_route_path?: string;
		/** Optional Channel-level to-Partner folder name override. */
		to_partner_folder_name?: string;
		/** Managed folder paths inside the to-Partner folder. */
		to_partner_managed_folder_paths?: Array<string>;
		/** Optional route path for files delivered to the Partner. */
		to_partner_route_path?: string;
		/** Channel path relative to the Partner root folder. */
		path?: string;
	};
	'partnerSiteRequests.approve.create': {
		/** Pairing key for the partner site request */
		pairing_key: string;
		/** ID of an existing Partner on this site, with the host role, that represents the requesting organization. The connection binds to that Partner and makes it host_and_guest. When omitted, a guest Partner named after the host site is created. */
		partner_id?: number;
	};
	'partnerSiteRequests.create': {
		/** Host Partner ID to link with */
		host_partner_id: number;
		/** Guest Site URL to link to */
		guest_site_url: string;
	};
	'partnerSiteRequests.delete': {
		/** Partner Site Request ID. */
		id: number;
	};
	'partnerSiteRequests.findByPairingKey.get': {
		/** Pairing key for the partner site request */
		pairing_key: string;
	};
	'partnerSiteRequests.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `host_partner_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `host_partner_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'partnerSiteRequests.reject.create': {
		/** Pairing key for the partner site request */
		pairing_key: string;
	};
	'partnerSites.delete': {
		/** Partner Site ID. */
		id: number;
	};
	'partners.create': {
		/** AI Assistant Personality ID assigned to this Partner, if any. Users in the Partner inherit it unless a direct per-user assignment overrides it. */
		ai_assistant_personality_id?: number;
		/** A list of allowed IPs for this Partner. Newline delimited. Partner User IP access is allowed when the IP matches the Partner, User, or Site allowed IP lists. */
		allowed_ips?: string;
		/** Allow Partner Admins to change Two-Factor Authentication requirements for Partner Users. */
		allow_bypassing_2fa_policies?: boolean;
		/** Allow Partner Admins to change or reset credentials for users belonging to this Partner. */
		allow_credential_changes?: boolean;
		/** Allow Partner Admins to provide GPG keys. */
		allow_providing_gpg_keys?: boolean;
		/** Allow Partner Admins to create users. */
		allow_user_creation?: boolean;
		/** When `true`, the responsible User or Group receives eligible email copies for Partner Users without their own Responsible Party. Welcome emails trigger a separate onboarding notice. Password recovery links, email verification codes, and signed export links go only to the primary email address. */
		cc_emails_to_responsible_party?: boolean;
		/** Notes about this Partner. */
		notes?: string;
		/** ID of the Partner Channel Template assigned to this Partner. */
		partner_channel_template_id?: number;
		/** ID of the Group responsible for this Partner. */
		responsible_group_id?: number;
		/** ID of the User responsible for this Partner. */
		responsible_user_id?: number;
		/** Show Partner users a simplified home page built from this Partner's Channels. */
		show_partner_channel_home_page?: boolean;
		/** Comma-separated list of Tags for this Partner. Tags are used for other features, such as UserLifecycleRules, which can target specific tags. Tags must only contain lowercase letters, numbers, and hyphens. */
		tags?: string;
		/** The name of the Partner. */
		name: string;
		/** The root folder path for this Partner. */
		root_folder: string;
		/** ID of the Workspace associated with this Partner. */
		workspace_id?: number;
	};
	'partners.delete': {
		/** Partner ID. */
		id: number;
	};
	'partners.get': {
		/** Partner ID. */
		id: number;
	};
	'partners.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'partners.update': {
		/** Partner ID. */
		id: number;
		/** AI Assistant Personality ID assigned to this Partner, if any. Users in the Partner inherit it unless a direct per-user assignment overrides it. */
		ai_assistant_personality_id?: number;
		/** A list of allowed IPs for this Partner. Newline delimited. Partner User IP access is allowed when the IP matches the Partner, User, or Site allowed IP lists. */
		allowed_ips?: string;
		/** Allow Partner Admins to change Two-Factor Authentication requirements for Partner Users. */
		allow_bypassing_2fa_policies?: boolean;
		/** Allow Partner Admins to change or reset credentials for users belonging to this Partner. */
		allow_credential_changes?: boolean;
		/** Allow Partner Admins to provide GPG keys. */
		allow_providing_gpg_keys?: boolean;
		/** Allow Partner Admins to create users. */
		allow_user_creation?: boolean;
		/** When `true`, the responsible User or Group receives eligible email copies for Partner Users without their own Responsible Party. Welcome emails trigger a separate onboarding notice. Password recovery links, email verification codes, and signed export links go only to the primary email address. */
		cc_emails_to_responsible_party?: boolean;
		/** Notes about this Partner. */
		notes?: string;
		/** ID of the Partner Channel Template assigned to this Partner. */
		partner_channel_template_id?: number;
		/** ID of the Group responsible for this Partner. */
		responsible_group_id?: number;
		/** ID of the User responsible for this Partner. */
		responsible_user_id?: number;
		/** Show Partner users a simplified home page built from this Partner's Channels. */
		show_partner_channel_home_page?: boolean;
		/** Comma-separated list of Tags for this Partner. Tags are used for other features, such as UserLifecycleRules, which can target specific tags. Tags must only contain lowercase letters, numbers, and hyphens. */
		tags?: string;
		/** The name of the Partner. */
		name?: string;
		/** This site's role for this Partner in Connected Sites relationships. `host` is a Partner this site configured. `guest` is a Partner created by approving another site's connection request; it has no root folder and cannot hold users, permissions, or Partner Channels, or host a connection.… */
		partnership_role?: 'host' | 'guest' | 'host_and_guest';
		/** The root folder path for this Partner. */
		root_folder?: string;
	};
	'payments.get': {
		/** Payment ID. */
		id: number;
	};
	'payments.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'pendingWorkEvents.get': {
		/** Pending Work Event ID. */
		id: number;
	};
	'pendingWorkEvents.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`, `status` or `folder_behavior_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `folder_behavior_id` or `status`. Valid field combinations are `[ folder_behavior_id, created_at ]`, `[ status, created_at ]`, `[ folder_behavior_id, status ]` or `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'permissions.create': {
		/** Folder path */
		path: string;
		/** Group ID. Provide `group_name` or `group_id` */
		group_id?: number;
		/** Group IDs when the Permission requires membership in every listed group. If sent as a string, it should be comma-delimited. */
		group_ids?: string;
		/** Permission type. Can be `admin`, `full`, `readonly`, `writeonly`, `list`, or `history` */
		permission?: string;
		/** Apply to subfolders recursively? Must be true for `admin` Permissions. */
		recursive?: boolean;
		/** Partner ID if this Permission belongs to a partner. */
		partner_id?: number;
		/** User ID. Provide `username` or `user_id` */
		user_id?: number;
		/** User username. Provide `username` or `user_id` */
		username?: string;
		/** Group name. Provide `group_name` or `group_id` */
		group_name?: string;
		/** Site ID. If not provided, will default to current site. Used when creating a permission for a child site. */
		site_id?: number;
	};
	'permissions.delete': {
		/** Permission ID. */
		id: number;
	};
	'permissions.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `site_id`, `group_id`, `path`, `user_id`, `partner_id` or `id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `path`, `group_id`, `partner_id` or `user_id`. Valid field combinations are `[ group_id, path ]`, `[ partner_id, path ]`, `[ user_id, path ]`, `[ user_id, group_id ]`, `[ user_id, group_id, path ]`,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `path`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** Permission path. If provided, will scope all permissions(including upward) to this path. */
		path?: string;
		/** If searching by user or group, also include user's permissions that are inherited from its groups? */
		include_groups?: boolean;
		group_id?: string;
		partner_id?: string;
		user_id?: string;
	};
	'publicHostingRequestLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `path`, `remote_ip`, `success` or `created_at`. Valid field combinations are `[ path ]`, `[ remote_ip ]`, `[ success ]`, `[ created_at ]`, `[ path, remote_ip ]`, `[ path, success ]`, `[ path,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ remote_ip ]`, `[ success ]`, `[ created_at ]`, `[ path, remote_ip ]`, `[ path, success ]`, `[ path, created_at ]`, `[ remote_ip, success… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ remote_ip ]`, `[ success ]`, `[ created_at ]`, `[ path, remote_ip ]`, `[ path, success ]`, `[ path, created_at ]`, `[… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `path`. Valid field combinations are `[ path ]`, `[ remote_ip ]`, `[ success ]`, `[ created_at ]`, `[ path, remote_ip ]`, `[ path, success ]`, `[ path, created_at ]`, `[ remote_ip, success ]`, `[… */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ remote_ip ]`, `[ success ]`, `[ created_at ]`, `[ path, remote_ip ]`, `[ path, success ]`, `[ path, created_at ]`, `[ remote_ip, success… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ remote_ip ]`, `[ success ]`, `[ created_at ]`, `[ path, remote_ip ]`, `[ path, success ]`, `[ path, created_at ]`, `[ remote_ip,… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'publicKeys.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Internal reference for key. */
		title: string;
		/** Actual contents of SSH key. */
		public_key?: string;
		/** If true, generate a new SSH key pair. Can not be used with `public_key` */
		generate_keypair?: boolean;
		/** Password for the private key. Used for the generation of the key. Will be ignored if `generate_keypair` is false. */
		generate_private_key_password?: string;
		/** Type of key to generate. One of rsa, dsa, ecdsa, ed25519. Used for the generation of the key. Will be ignored if `generate_keypair` is false. */
		generate_algorithm?: string;
		/** Length of key to generate. If algorithm is ecdsa, this is the signature size. Used for the generation of the key. Will be ignored if `generate_keypair` is false. */
		generate_length?: number;
	};
	'publicKeys.delete': {
		/** Public Key ID. */
		id: number;
	};
	'publicKeys.get': {
		/** Public Key ID. */
		id: number;
	};
	'publicKeys.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `user_id`, `title` or `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at` and `workspace_id`. Valid field combinations are `[ workspace_id, created_at ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'publicKeys.update': {
		/** Public Key ID. */
		id: number;
		/** Internal reference for key. */
		title: string;
	};
	'remoteBandwidthSnapshots.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `logged_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `logged_at`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `logged_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `logged_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `logged_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `logged_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'remoteMountBackends.create': {
		/** True if this backend is enabled. */
		enabled?: boolean;
		/** Number of consecutive failures before considering the backend unhealthy. */
		fall?: number;
		/** True if health checks are enabled for this backend. */
		health_check_enabled?: boolean;
		/** Type of health check to perform. */
		health_check_type?: 'active' | 'passive';
		/** Interval in seconds between health checks. */
		interval?: number;
		/** Minimum free CPU percentage required for this backend to be considered healthy. */
		min_free_cpu?: number;
		/** Minimum free memory percentage required for this backend to be considered healthy. */
		min_free_mem?: number;
		/** Priority of this backend. */
		priority?: number;
		/** Path on the remote server to treat as the root of this mount. */
		remote_path?: string;
		/** Number of consecutive successes before considering the backend healthy. */
		rise?: number;
		/** Path to the canary file used for health checks. */
		canary_file_path: string;
		/** The mount ID of the Remote Server Mount that this backend is associated with. */
		remote_server_mount_id: number;
		/** The remote server that this backend is associated with. */
		remote_server_id: number;
	};
	'remoteMountBackends.delete': {
		/** Remote Mount Backend ID. */
		id: number;
	};
	'remoteMountBackends.get': {
		/** Remote Mount Backend ID. */
		id: number;
	};
	'remoteMountBackends.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `remote_server_mount_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'remoteMountBackends.resetStatus': {
		/** Remote Mount Backend ID. */
		id: number;
	};
	'remoteMountBackends.update': {
		/** Remote Mount Backend ID. */
		id: number;
		/** True if this backend is enabled. */
		enabled?: boolean;
		/** Number of consecutive failures before considering the backend unhealthy. */
		fall?: number;
		/** True if health checks are enabled for this backend. */
		health_check_enabled?: boolean;
		/** Type of health check to perform. */
		health_check_type?: 'active' | 'passive';
		/** Interval in seconds between health checks. */
		interval?: number;
		/** Minimum free CPU percentage required for this backend to be considered healthy. */
		min_free_cpu?: number;
		/** Minimum free memory percentage required for this backend to be considered healthy. */
		min_free_mem?: number;
		/** Priority of this backend. */
		priority?: number;
		/** Path on the remote server to treat as the root of this mount. */
		remote_path?: string;
		/** Number of consecutive successes before considering the backend healthy. */
		rise?: number;
		/** Path to the canary file used for health checks. */
		canary_file_path?: string;
		/** The remote server that this backend is associated with. */
		remote_server_id?: number;
	};
	'remoteServerCredentials.create': {
		/** Internal name for your reference */
		name?: string;
		/** Internal description for your reference */
		description?: string;
		/** Remote server type. Remote Server Credentials are only valid for a single type of Remote Server. */
		server_type?:
			| 'ftp'
			| 'sftp'
			| 's3'
			| 'google_cloud_storage'
			| 'webdav'
			| 'wasabi'
			| 'backblaze_b2'
			| 'one_drive'
			| 'box'
			| 'dropbox'
			| 'google_drive'
			| 'azure'
			| 'sharepoint'
			| 's3_compatible'
			| 'azure_files'
			| 'files_agent'
			| 'filebase'
			| 'cloudflare'
			| 'linode'
			| 'files_com';
		/** AWS Access Key. */
		aws_access_key?: string;
		/** AWS IAM Role ARN for AssumeRole authentication. */
		s3_assume_role_arn?: string;
		/** Session duration in seconds for AssumeRole authentication (900-43200). */
		s3_assume_role_duration_seconds?: number;
		/** Cloudflare: Access Key. */
		cloudflare_access_key?: string;
		/** Filebase: Access Key. */
		filebase_access_key?: string;
		/** Google Cloud Storage: S3-compatible Access Key. */
		google_cloud_storage_s3_compatible_access_key?: string;
		/** Linode: Access Key */
		linode_access_key?: string;
		/** S3-compatible: Access Key */
		s3_compatible_access_key?: string;
		/** SharePoint: Microsoft Entra application client ID for app-only authentication. */
		sharepoint_client_id?: string;
		/** SharePoint: Microsoft Entra tenant ID for app-only authentication. */
		sharepoint_tenant_id?: string;
		/** Remote server username. */
		username?: string;
		/** Wasabi: Access Key. */
		wasabi_access_key?: string;
		/** Password, if needed. */
		password?: string;
		/** Private key, if needed. */
		private_key?: string;
		/** Passphrase for private key if needed. */
		private_key_passphrase?: string;
		/** AWS: secret key. */
		aws_secret_key?: string;
		/** Azure Blob Storage: Access Key */
		azure_blob_storage_access_key?: string;
		/** Azure Blob Storage: Shared Access Signature (SAS) token */
		azure_blob_storage_sas_token?: string;
		/** Azure File Storage: Access Key */
		azure_files_storage_access_key?: string;
		/** Azure File Storage: Shared Access Signature (SAS) token */
		azure_files_storage_sas_token?: string;
		/** Backblaze B2 Cloud Storage: applicationKey */
		backblaze_b2_application_key?: string;
		/** Backblaze B2 Cloud Storage: keyID */
		backblaze_b2_key_id?: string;
		/** Cloudflare: Secret Key */
		cloudflare_secret_key?: string;
		/** Filebase: Secret Key */
		filebase_secret_key?: string;
		/** Google Cloud Storage: JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey */
		google_cloud_storage_credentials_json?: string;
		/** Google Cloud Storage: S3-compatible secret key */
		google_cloud_storage_s3_compatible_secret_key?: string;
		/** Linode: Secret Key */
		linode_secret_key?: string;
		/** S3-compatible: Secret Key */
		s3_compatible_secret_key?: string;
		/** SharePoint: PEM-encoded certificate and unencrypted private key for app-only authentication. */
		sharepoint_client_certificate?: string;
		/** SharePoint: Microsoft Entra application client secret for app-only authentication. */
		sharepoint_client_secret?: string;
		/** Wasabi: Secret Key */
		wasabi_secret_key?: string;
		/** Workspace ID (0 for default workspace) */
		workspace_id?: number;
		/** ID of Remote Server Credential to copy omitted values from. */
		copy_values_from_credential_id?: number;
	};
	'remoteServerCredentials.delete': {
		/** Remote Server Credential ID. */
		id: number;
	};
	'remoteServerCredentials.get': {
		/** Remote Server Credential ID. */
		id: number;
	};
	'remoteServerCredentials.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id` and `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id` and `name`. Valid field combinations are `[ workspace_id, name ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `name`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
	};
	'remoteServerCredentials.update': {
		/** Remote Server Credential ID. */
		id: number;
		/** Internal name for your reference */
		name?: string;
		/** Internal description for your reference */
		description?: string;
		/** Remote server type. Remote Server Credentials are only valid for a single type of Remote Server. */
		server_type?:
			| 'ftp'
			| 'sftp'
			| 's3'
			| 'google_cloud_storage'
			| 'webdav'
			| 'wasabi'
			| 'backblaze_b2'
			| 'one_drive'
			| 'box'
			| 'dropbox'
			| 'google_drive'
			| 'azure'
			| 'sharepoint'
			| 's3_compatible'
			| 'azure_files'
			| 'files_agent'
			| 'filebase'
			| 'cloudflare'
			| 'linode'
			| 'files_com';
		/** AWS Access Key. */
		aws_access_key?: string;
		/** AWS IAM Role ARN for AssumeRole authentication. */
		s3_assume_role_arn?: string;
		/** Session duration in seconds for AssumeRole authentication (900-43200). */
		s3_assume_role_duration_seconds?: number;
		/** Cloudflare: Access Key. */
		cloudflare_access_key?: string;
		/** Filebase: Access Key. */
		filebase_access_key?: string;
		/** Google Cloud Storage: S3-compatible Access Key. */
		google_cloud_storage_s3_compatible_access_key?: string;
		/** Linode: Access Key */
		linode_access_key?: string;
		/** S3-compatible: Access Key */
		s3_compatible_access_key?: string;
		/** SharePoint: Microsoft Entra application client ID for app-only authentication. */
		sharepoint_client_id?: string;
		/** SharePoint: Microsoft Entra tenant ID for app-only authentication. */
		sharepoint_tenant_id?: string;
		/** Remote server username. */
		username?: string;
		/** Wasabi: Access Key. */
		wasabi_access_key?: string;
		/** Password, if needed. */
		password?: string;
		/** Private key, if needed. */
		private_key?: string;
		/** Passphrase for private key if needed. */
		private_key_passphrase?: string;
		/** AWS: secret key. */
		aws_secret_key?: string;
		/** Azure Blob Storage: Access Key */
		azure_blob_storage_access_key?: string;
		/** Azure Blob Storage: Shared Access Signature (SAS) token */
		azure_blob_storage_sas_token?: string;
		/** Azure File Storage: Access Key */
		azure_files_storage_access_key?: string;
		/** Azure File Storage: Shared Access Signature (SAS) token */
		azure_files_storage_sas_token?: string;
		/** Backblaze B2 Cloud Storage: applicationKey */
		backblaze_b2_application_key?: string;
		/** Backblaze B2 Cloud Storage: keyID */
		backblaze_b2_key_id?: string;
		/** Cloudflare: Secret Key */
		cloudflare_secret_key?: string;
		/** Filebase: Secret Key */
		filebase_secret_key?: string;
		/** Google Cloud Storage: JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey */
		google_cloud_storage_credentials_json?: string;
		/** Google Cloud Storage: S3-compatible secret key */
		google_cloud_storage_s3_compatible_secret_key?: string;
		/** Linode: Secret Key */
		linode_secret_key?: string;
		/** S3-compatible: Secret Key */
		s3_compatible_secret_key?: string;
		/** SharePoint: PEM-encoded certificate and unencrypted private key for app-only authentication. */
		sharepoint_client_certificate?: string;
		/** SharePoint: Microsoft Entra application client secret for app-only authentication. */
		sharepoint_client_secret?: string;
		/** Wasabi: Secret Key */
		wasabi_secret_key?: string;
	};
	'remoteServers.agentNodes.list': {
		/** Remote Server ID. */
		id: number;
	};
	'remoteServers.agentPushUpdate.create': {
		/** Remote Server ID. */
		id: number;
	};
	'remoteServers.configurationFile.get': {
		/** Remote Server ID. */
		id: number;
	};
	'remoteServers.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Password, if needed. */
		password?: string;
		/** Private key, if needed. */
		private_key?: string;
		/** Passphrase for private key if needed. */
		private_key_passphrase?: string;
		/** Reset authenticated account? */
		reset_authentication?: boolean;
		/** SharePoint: PEM-encoded certificate and unencrypted private key for app-only authentication. */
		sharepoint_client_certificate?: string;
		/** SharePoint: Microsoft Entra application client secret for app-only authentication. */
		sharepoint_client_secret?: string;
		/** SSL client certificate. */
		ssl_certificate?: string;
		/** AWS: secret key. */
		aws_secret_key?: string;
		/** Azure Blob Storage: Access Key */
		azure_blob_storage_access_key?: string;
		/** Azure Blob Storage: Shared Access Signature (SAS) token */
		azure_blob_storage_sas_token?: string;
		/** Azure File Storage: Access Key */
		azure_files_storage_access_key?: string;
		/** Azure File Storage: Shared Access Signature (SAS) token */
		azure_files_storage_sas_token?: string;
		/** Backblaze B2 Cloud Storage: applicationKey */
		backblaze_b2_application_key?: string;
		/** Backblaze B2 Cloud Storage: keyID */
		backblaze_b2_key_id?: string;
		/** Cloudflare: Secret Key */
		cloudflare_secret_key?: string;
		/** Filebase: Secret Key */
		filebase_secret_key?: string;
		/** Google Cloud Storage: JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey */
		google_cloud_storage_credentials_json?: string;
		/** Google Cloud Storage: S3-compatible secret key */
		google_cloud_storage_s3_compatible_secret_key?: string;
		/** Linode: Secret Key */
		linode_secret_key?: string;
		/** S3-compatible: Secret Key */
		s3_compatible_secret_key?: string;
		/** Wasabi: Secret Key */
		wasabi_secret_key?: string;
		/** Allow relative paths in SFTP. If true, paths will not be forced to be absolute, allowing operations relative to the user's home directory. */
		allow_relative_paths?: boolean;
		/** AWS Access Key. */
		aws_access_key?: string;
		/** Azure Blob Storage: Account name */
		azure_blob_storage_account?: string;
		/** Azure Blob Storage: Container name */
		azure_blob_storage_container?: string;
		/** Azure Blob Storage: Custom DNS suffix */
		azure_blob_storage_dns_suffix?: string;
		/** Azure Blob Storage: Does the storage account has hierarchical namespace feature enabled? */
		azure_blob_storage_hierarchical_namespace?: boolean;
		/** Azure Files: Storage Account name */
		azure_files_storage_account?: string;
		/** Azure Files: Custom DNS suffix */
		azure_files_storage_dns_suffix?: string;
		/** Azure Files: Storage Share name */
		azure_files_storage_share_name?: string;
		/** Backblaze B2 Cloud Storage: Bucket name */
		backblaze_b2_bucket?: string;
		/** Backblaze B2 Cloud Storage: S3 Endpoint */
		backblaze_b2_s3_endpoint?: string;
		/** If set to always, uploads to this server will be uploaded first to Files.com before being sent to the remote server. This can improve performance in certain access patterns, such as high-latency connections. It will cause data to be temporarily stored in Files.com. If set to auto, we will… */
		buffer_uploads?: 'auto' | 'always' | 'never';
		/** Cloudflare: Access Key. */
		cloudflare_access_key?: string;
		/** Cloudflare: Bucket name */
		cloudflare_bucket?: string;
		/** Cloudflare: endpoint */
		cloudflare_endpoint?: string;
		/** Internal description for your reference */
		description?: string;
		/** Dropbox: If true, list Team folders in root? */
		dropbox_teams?: boolean;
		/** `true` if remote server only accepts connections from dedicated IPs */
		enable_dedicated_ips?: boolean;
		/** Filebase: Access Key. */
		filebase_access_key?: string;
		/** Filebase: Bucket name */
		filebase_bucket?: string;
		/** Files.com direct link: API key used once to pair the remote server. */
		files_api_key?: string;
		/** Agent file permissions: `read_only`, `write_only`, or `read_write`. Files.com writes this value as `permission_set` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the permissions in… */
		files_agent_permission_set?: 'read_write' | 'read_only' | 'write_only';
		/** Agent local root path. Files.com writes this value as `root` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the root in its local configuration file, controlled by the host's system… */
		files_agent_root?: string;
		/** Files.com Agent version reported by the Agent at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not update the running Agent. */
		files_agent_version?: string;
		/** Route traffic to outbound on a files-agent */
		outbound_agent_id?: number;
		/** Custom Domain ID whose dedicated IP addresses are selected when this Remote Server uses dedicated IPs. Must be available to this Remote Server's workspace. Requires enable_dedicated_ips and cannot be combined with an outbound Agent. Set to null to use the site's default dedicated IPs. */
		custom_domain_id?: number | null;
		/** Google Cloud Storage: Authentication method. Can be json, hmac, or oauth. */
		google_cloud_storage_authentication_method?: 'json' | 'hmac' | 'oauth';
		/** Google Cloud Storage: Bucket Name */
		google_cloud_storage_bucket?: string;
		/** Google Cloud Storage: OAuth scope. Can be https://www.googleapis.com/auth/devstorage.read_only or https://www.googleapis.com/auth/devstorage.read_write. */
		google_cloud_storage_oauth_scope?: string;
		/** Google Cloud Storage: Project ID */
		google_cloud_storage_project_id?: string;
		/** Google Cloud Storage: S3-compatible Access Key. */
		google_cloud_storage_s3_compatible_access_key?: string;
		/** Hostname or IP address. For Agent Remote Servers, the Agent reports the hostname it connects from at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent. */
		hostname?: string;
		/** Linode: Access Key */
		linode_access_key?: string;
		/** Linode: Bucket name */
		linode_bucket?: string;
		/** Linode: region */
		linode_region?: string;
		/** Max number of parallel connections. Ignored for S3 connections (we will parallelize these as much as possible). */
		max_connections?: number;
		/** Internal name for your reference */
		name?: string;
		/** OneDrive: Either personal or business_other account types */
		one_drive_account_type?: 'personal' | 'business_other';
		/** If true, we will ensure that all communications with this remote server are made through the primary region of the site. This setting can also be overridden by a site-wide setting which will force it to true. */
		pin_to_site_region?: boolean;
		/** Port for remote server. For Agent Remote Servers, the Agent reports its downstream proxy port at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent. */
		port?: number;
		/** Upload staging path. Applies to SFTP only. If a path is provided here, files will first be uploaded to this path on the remote folder and the moved into the final correct path via an SFTP move command. This is required by some remote MFT systems to emulate atomic uploads, which are otherwise not… */
		upload_staging_path?: string;
		/** ID of Remote Server Credential, if applicable. */
		remote_server_credential_id?: number;
		/** AWS IAM Role ARN for AssumeRole authentication. */
		s3_assume_role_arn?: string;
		/** Session duration in seconds for AssumeRole authentication (900-43200). */
		s3_assume_role_duration_seconds?: number;
		/** S3 bucket name */
		s3_bucket?: string;
		/** S3-compatible: Access Key */
		s3_compatible_access_key?: string;
		/** S3-compatible: Bucket name */
		s3_compatible_bucket?: string;
		/** S3-compatible: endpoint */
		s3_compatible_endpoint?: string;
		/** S3-compatible: region */
		s3_compatible_region?: string;
		/** S3-compatible: If true, use virtual-hosted-style URLs instead of path-style URLs */
		s3_compatible_virtual_hosted_style?: boolean;
		/** ARN of the AWS KMS key that encrypts files written to the bucket (SSE-KMS). Leave blank unless your bucket requires a specific key. */
		s3_kms_key_id?: string;
		/** S3 region */
		s3_region?: string;
		/** Remote server certificate */
		server_certificate?: 'require_match' | 'allow_any';
		/** Pinned SSH host key or OpenSSH host certificate for SFTP. If omitted, Files.com detects and stores a host key, preferring plain keys over certificates. With `server_certificate=require_match` (the default), the server must present the exact pinned key or certificate and prove it holds the… */
		server_host_key?: string;
		/** Remote server type. */
		server_type?:
			| 'ftp'
			| 'sftp'
			| 's3'
			| 'google_cloud_storage'
			| 'webdav'
			| 'wasabi'
			| 'backblaze_b2'
			| 'one_drive'
			| 'box'
			| 'dropbox'
			| 'google_drive'
			| 'azure'
			| 'sharepoint'
			| 's3_compatible'
			| 'azure_files'
			| 'files_agent'
			| 'filebase'
			| 'cloudflare'
			| 'linode'
			| 'files_com';
		/** Owner's preference for administrator access to this user-owned Remote Server. Null uses the Site policy's default. Only the owner may change it when the Site policy allows user choice. */
		site_admin_access?: boolean;
		/** SharePoint: Microsoft Entra application client ID for app-only authentication. */
		sharepoint_client_id?: string;
		/** SharePoint: Site URL to scope app-only authentication to a single site. Leave blank to browse all sites. */
		sharepoint_site_url?: string;
		/** SharePoint: Microsoft Entra tenant ID for app-only authentication. */
		sharepoint_tenant_id?: string;
		/** Should we require SSL? */
		ssl?: 'if_available' | 'require' | 'require_implicit' | 'never';
		/** Remote server username. */
		username?: string;
		/** Wasabi: Access Key. */
		wasabi_access_key?: string;
		/** Wasabi: Bucket name */
		wasabi_bucket?: string;
		/** Wasabi: Region */
		wasabi_region?: string;
		/** Workspace ID (0 for default workspace) */
		workspace_id?: number;
	};
	'remoteServers.delete': {
		/** Remote Server ID. */
		id: number;
	};
	'remoteServers.get': {
		/** Remote Server ID. */
		id: number;
	};
	'remoteServers.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `name`, `server_type`, `backblaze_b2_bucket`, `google_cloud_storage_bucket`, `wasabi_bucket`, `s3_bucket`, `azure_blob_storage_container`, `azure_files_storage_share_name`,… */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `name`, `server_type`, `workspace_id`, `backblaze_b2_bucket`, `google_cloud_storage_bucket`, `wasabi_bucket`, `s3_bucket`, `azure_blob_storage_container`, `azure_files_storage_share_name`,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `name`, `backblaze_b2_bucket`, `google_cloud_storage_bucket`, `wasabi_bucket`, `s3_bucket`, `azure_blob_storage_container`, `azure_files_storage_share_name`, `s3_compatible_bucket`,… */
		filter_prefix?: Record<string, FilesComJsonValue>;
	};
	'remoteServers.update': {
		/** Remote Server ID. */
		id: number;
		/** Password, if needed. */
		password?: string;
		/** Private key, if needed. */
		private_key?: string;
		/** Passphrase for private key if needed. */
		private_key_passphrase?: string;
		/** Reset authenticated account? */
		reset_authentication?: boolean;
		/** SharePoint: PEM-encoded certificate and unencrypted private key for app-only authentication. */
		sharepoint_client_certificate?: string;
		/** SharePoint: Microsoft Entra application client secret for app-only authentication. */
		sharepoint_client_secret?: string;
		/** SSL client certificate. */
		ssl_certificate?: string;
		/** AWS: secret key. */
		aws_secret_key?: string;
		/** Azure Blob Storage: Access Key */
		azure_blob_storage_access_key?: string;
		/** Azure Blob Storage: Shared Access Signature (SAS) token */
		azure_blob_storage_sas_token?: string;
		/** Azure File Storage: Access Key */
		azure_files_storage_access_key?: string;
		/** Azure File Storage: Shared Access Signature (SAS) token */
		azure_files_storage_sas_token?: string;
		/** Backblaze B2 Cloud Storage: applicationKey */
		backblaze_b2_application_key?: string;
		/** Backblaze B2 Cloud Storage: keyID */
		backblaze_b2_key_id?: string;
		/** Cloudflare: Secret Key */
		cloudflare_secret_key?: string;
		/** Filebase: Secret Key */
		filebase_secret_key?: string;
		/** Google Cloud Storage: JSON file that contains the private key. To generate see https://cloud.google.com/storage/docs/json_api/v1/how-tos/authorizing#APIKey */
		google_cloud_storage_credentials_json?: string;
		/** Google Cloud Storage: S3-compatible secret key */
		google_cloud_storage_s3_compatible_secret_key?: string;
		/** Linode: Secret Key */
		linode_secret_key?: string;
		/** S3-compatible: Secret Key */
		s3_compatible_secret_key?: string;
		/** Wasabi: Secret Key */
		wasabi_secret_key?: string;
		/** Allow relative paths in SFTP. If true, paths will not be forced to be absolute, allowing operations relative to the user's home directory. */
		allow_relative_paths?: boolean;
		/** AWS Access Key. */
		aws_access_key?: string;
		/** Azure Blob Storage: Account name */
		azure_blob_storage_account?: string;
		/** Azure Blob Storage: Container name */
		azure_blob_storage_container?: string;
		/** Azure Blob Storage: Custom DNS suffix */
		azure_blob_storage_dns_suffix?: string;
		/** Azure Blob Storage: Does the storage account has hierarchical namespace feature enabled? */
		azure_blob_storage_hierarchical_namespace?: boolean;
		/** Azure Files: Storage Account name */
		azure_files_storage_account?: string;
		/** Azure Files: Custom DNS suffix */
		azure_files_storage_dns_suffix?: string;
		/** Azure Files: Storage Share name */
		azure_files_storage_share_name?: string;
		/** Backblaze B2 Cloud Storage: Bucket name */
		backblaze_b2_bucket?: string;
		/** Backblaze B2 Cloud Storage: S3 Endpoint */
		backblaze_b2_s3_endpoint?: string;
		/** If set to always, uploads to this server will be uploaded first to Files.com before being sent to the remote server. This can improve performance in certain access patterns, such as high-latency connections. It will cause data to be temporarily stored in Files.com. If set to auto, we will… */
		buffer_uploads?: 'auto' | 'always' | 'never';
		/** Cloudflare: Access Key. */
		cloudflare_access_key?: string;
		/** Cloudflare: Bucket name */
		cloudflare_bucket?: string;
		/** Cloudflare: endpoint */
		cloudflare_endpoint?: string;
		/** Internal description for your reference */
		description?: string;
		/** Dropbox: If true, list Team folders in root? */
		dropbox_teams?: boolean;
		/** `true` if remote server only accepts connections from dedicated IPs */
		enable_dedicated_ips?: boolean;
		/** Filebase: Access Key. */
		filebase_access_key?: string;
		/** Filebase: Bucket name */
		filebase_bucket?: string;
		/** Files.com direct link: API key used once to pair the remote server. */
		files_api_key?: string;
		/** Agent file permissions: `read_only`, `write_only`, or `read_write`. Files.com writes this value as `permission_set` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the permissions in… */
		files_agent_permission_set?: 'read_write' | 'read_only' | 'write_only';
		/** Agent local root path. Files.com writes this value as `root` in the configuration file generated for this Remote Server. Setting it on Create or Update changes the generated file, not a running Agent. The Agent enforces the root in its local configuration file, controlled by the host's system… */
		files_agent_root?: string;
		/** Files.com Agent version reported by the Agent at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not update the running Agent. */
		files_agent_version?: string;
		/** Route traffic to outbound on a files-agent */
		outbound_agent_id?: number;
		/** Custom Domain ID whose dedicated IP addresses are selected when this Remote Server uses dedicated IPs. Must be available to this Remote Server's workspace. Requires enable_dedicated_ips and cannot be combined with an outbound Agent. Set to null to use the site's default dedicated IPs. */
		custom_domain_id?: number | null;
		/** Google Cloud Storage: Authentication method. Can be json, hmac, or oauth. */
		google_cloud_storage_authentication_method?: 'json' | 'hmac' | 'oauth';
		/** Google Cloud Storage: Bucket Name */
		google_cloud_storage_bucket?: string;
		/** Google Cloud Storage: OAuth scope. Can be https://www.googleapis.com/auth/devstorage.read_only or https://www.googleapis.com/auth/devstorage.read_write. */
		google_cloud_storage_oauth_scope?: string;
		/** Google Cloud Storage: Project ID */
		google_cloud_storage_project_id?: string;
		/** Google Cloud Storage: S3-compatible Access Key. */
		google_cloud_storage_s3_compatible_access_key?: string;
		/** Hostname or IP address. For Agent Remote Servers, the Agent reports the hostname it connects from at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent. */
		hostname?: string;
		/** Linode: Access Key */
		linode_access_key?: string;
		/** Linode: Bucket name */
		linode_bucket?: string;
		/** Linode: region */
		linode_region?: string;
		/** Max number of parallel connections. Ignored for S3 connections (we will parallelize these as much as possible). */
		max_connections?: number;
		/** Internal name for your reference */
		name?: string;
		/** OneDrive: Either personal or business_other account types */
		one_drive_account_type?: 'personal' | 'business_other';
		/** If true, we will ensure that all communications with this remote server are made through the primary region of the site. This setting can also be overridden by a site-wide setting which will force it to true. */
		pin_to_site_region?: boolean;
		/** Port for remote server. For Agent Remote Servers, the Agent reports its downstream proxy port at each registration, replacing the stored value. This field is not included in the generated Agent configuration file. Setting it on Create or Update does not change the running Agent. */
		port?: number;
		/** Upload staging path. Applies to SFTP only. If a path is provided here, files will first be uploaded to this path on the remote folder and the moved into the final correct path via an SFTP move command. This is required by some remote MFT systems to emulate atomic uploads, which are otherwise not… */
		upload_staging_path?: string;
		/** ID of Remote Server Credential, if applicable. */
		remote_server_credential_id?: number;
		/** AWS IAM Role ARN for AssumeRole authentication. */
		s3_assume_role_arn?: string;
		/** Session duration in seconds for AssumeRole authentication (900-43200). */
		s3_assume_role_duration_seconds?: number;
		/** S3 bucket name */
		s3_bucket?: string;
		/** S3-compatible: Access Key */
		s3_compatible_access_key?: string;
		/** S3-compatible: Bucket name */
		s3_compatible_bucket?: string;
		/** S3-compatible: endpoint */
		s3_compatible_endpoint?: string;
		/** S3-compatible: region */
		s3_compatible_region?: string;
		/** S3-compatible: If true, use virtual-hosted-style URLs instead of path-style URLs */
		s3_compatible_virtual_hosted_style?: boolean;
		/** ARN of the AWS KMS key that encrypts files written to the bucket (SSE-KMS). Leave blank unless your bucket requires a specific key. */
		s3_kms_key_id?: string;
		/** S3 region */
		s3_region?: string;
		/** Remote server certificate */
		server_certificate?: 'require_match' | 'allow_any';
		/** Pinned SSH host key or OpenSSH host certificate for SFTP. If omitted, Files.com detects and stores a host key, preferring plain keys over certificates. With `server_certificate=require_match` (the default), the server must present the exact pinned key or certificate and prove it holds the… */
		server_host_key?: string;
		/** Remote server type. */
		server_type?:
			| 'ftp'
			| 'sftp'
			| 's3'
			| 'google_cloud_storage'
			| 'webdav'
			| 'wasabi'
			| 'backblaze_b2'
			| 'one_drive'
			| 'box'
			| 'dropbox'
			| 'google_drive'
			| 'azure'
			| 'sharepoint'
			| 's3_compatible'
			| 'azure_files'
			| 'files_agent'
			| 'filebase'
			| 'cloudflare'
			| 'linode'
			| 'files_com';
		/** Owner's preference for administrator access to this user-owned Remote Server. Null uses the Site policy's default. Only the owner may change it when the Site policy allows user choice. */
		site_admin_access?: boolean;
		/** SharePoint: Microsoft Entra application client ID for app-only authentication. */
		sharepoint_client_id?: string;
		/** SharePoint: Site URL to scope app-only authentication to a single site. Leave blank to browse all sites. */
		sharepoint_site_url?: string;
		/** SharePoint: Microsoft Entra tenant ID for app-only authentication. */
		sharepoint_tenant_id?: string;
		/** Should we require SSL? */
		ssl?: 'if_available' | 'require' | 'require_implicit' | 'never';
		/** Remote server username. */
		username?: string;
		/** Wasabi: Access Key. */
		wasabi_access_key?: string;
		/** Wasabi: Bucket name */
		wasabi_bucket?: string;
		/** Wasabi: Region */
		wasabi_region?: string;
	};
	'requests.create': {
		/** Folder path on which to request the file. */
		path: string;
		/** Destination filename (without extension) to request. */
		destination: string;
		/** A list of user IDs to request the file from. If sent as a string, it should be comma-delimited. */
		user_ids?: string;
		/** A list of group IDs to request the file from. If sent as a string, it should be comma-delimited. */
		group_ids?: string;
	};
	'requests.delete': {
		/** Request ID. */
		id: number;
	};
	'requests.folders.list': {
		/** Path to show requests for. If omitted, shows all paths. Send `/` to represent the root directory. */
		path: string;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are . */
		sort_by?: Record<string, FilesComJsonValue>;
		/** Only show requests of the current user? (Defaults to true if current user is not a site admin.) */
		mine?: boolean;
	};
	'requests.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are . */
		sort_by?: Record<string, FilesComJsonValue>;
		/** Only show requests of the current user? (Defaults to true if current user is not a site admin.) */
		mine?: boolean;
		/** Path to show requests for. If omitted, shows all paths. Send `/` to represent the root directory. */
		path?: string;
	};
	'restores.create': {
		/** Restore files or users deleted on or after this date/time. Don't set this earlier than you need. Can not be greater than 365 days prior to the restore request. */
		earliest_date: string;
		/** Prefix of the files/folders to restore, or a case-insensitive username prefix for a user restore. A trailing slash selects that folder and its contents only; without it, the prefix matches any path beginning with that text. Do not use a leading slash. To restore all deleted items of the selected… */
		prefix?: string;
		/** Type of restoration to perform. `files` restores deleted filesystem items. `users` restores deleted users and associated authentication records, plus permissions when `restore_deleted_permissions=true`. A 5-minute grace period allows for batch deletion processes: associated records deleted… */
		restoration_type?: 'files' | 'users';
		/** If true, a user restore restores permissions deleted along with the selected users, including permissions removed independently within the 5 minutes before user deletion. Permissions deleted earlier, or before `earliest_date`, remain deleted. An in-place file restore restores user and group… */
		restore_deleted_permissions?: boolean;
		/** If true, we will restore the files in place (into their original paths). If false, we will create a new restoration folder in the root and restore files there. */
		restore_in_place?: boolean;
		/** If true, we will update the last modified timestamp of restored files to today's date. If false, we might trigger File Expiration to delete the file again. */
		update_timestamps?: boolean;
		/** Workspace ID for a workspace-scoped restore. `0` means the default site-wide scope. */
		workspace_id?: number;
	};
	'restores.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `restoration_type`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'scheduledExports.create': {
		/** Name for this scheduled export. */
		name: string;
		/** Export report type. Valid values: folder_size_audit, group_membership_audit, permission_audit, share_link_audit */
		export_type: string;
		/** Options for the report selected by export_type. */
		export_options?: Record<string, FilesComJsonValue>;
		/** Site Admin user who receives the completed export e-mail. */
		user_id?: number;
		/** If true, this scheduled export will not run. */
		disabled?: boolean;
		/** Schedule trigger type: `daily` or `custom_schedule`. */
		trigger?: 'daily' | 'custom_schedule';
		/** If trigger is `daily`, this specifies how often to run the scheduled export. */
		interval?: string;
		/** If trigger is `daily`, this selects the day number inside the chosen interval. */
		recurring_day?: number;
		/** If trigger is `daily`, this selects one or more day numbers inside a `week`, `month`, `quarter`, or `year` interval. */
		recurring_days?: Array<number>;
		/** If trigger is `custom_schedule`, the reusable Schedule used instead of the scheduled export's schedule fields. */
		schedule_id?: number;
		/** If trigger is `custom_schedule`, the 0-based weekdays used by the schedule. */
		schedule_days_of_week?: Array<number>;
		/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
		schedule_interval_minutes?: number;
		/** Times of day in HH:MM format for the scheduled export schedule. */
		schedule_times_of_day?: Array<string>;
		/** Time zone used by the scheduled export schedule. */
		schedule_time_zone?: string;
		/** Optional holiday region used by the scheduled export schedule. */
		holiday_region?: string;
	};
	'scheduledExports.delete': {
		/** Scheduled Export ID. */
		id: number;
	};
	'scheduledExports.get': {
		/** Scheduled Export ID. */
		id: number;
	};
	'scheduledExports.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `name`, `export_type` or `disabled`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `disabled` and `export_type`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `export_type`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
	};
	'scheduledExports.update': {
		/** Scheduled Export ID. */
		id: number;
		/** Name for this scheduled export. */
		name?: string;
		/** Export report type. Valid values: folder_size_audit, group_membership_audit, permission_audit, share_link_audit */
		export_type?: string;
		/** Options for the report selected by export_type. */
		export_options?: Record<string, FilesComJsonValue>;
		/** Site Admin user who receives the completed export e-mail. */
		user_id?: number;
		/** If true, this scheduled export will not run. */
		disabled?: boolean;
		/** Schedule trigger type: `daily` or `custom_schedule`. */
		trigger?: 'daily' | 'custom_schedule';
		/** If trigger is `daily`, this specifies how often to run the scheduled export. */
		interval?: string;
		/** If trigger is `daily`, this selects the day number inside the chosen interval. */
		recurring_day?: number;
		/** If trigger is `daily`, this selects one or more day numbers inside a `week`, `month`, `quarter`, or `year` interval. */
		recurring_days?: Array<number>;
		/** If trigger is `custom_schedule`, the reusable Schedule used instead of the scheduled export's schedule fields. */
		schedule_id?: number;
		/** If trigger is `custom_schedule`, the 0-based weekdays used by the schedule. */
		schedule_days_of_week?: Array<number>;
		/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
		schedule_interval_minutes?: number;
		/** Times of day in HH:MM format for the scheduled export schedule. */
		schedule_times_of_day?: Array<string>;
		/** Time zone used by the scheduled export schedule. */
		schedule_time_zone?: string;
		/** Optional holiday region used by the scheduled export schedule. */
		holiday_region?: string;
	};
	'schedules.create': {
		/** Schedule name. */
		name: string;
		/** 0-based weekdays used by the Schedule. 0 is Sunday. */
		schedule_days_of_week: Array<number>;
		/** Times of day in HH:MM format (24-hour). */
		schedule_times_of_day: Array<string>;
		/** Time zone for scheduled times. If not set, times are interpreted as UTC. */
		schedule_time_zone?: string;
		/** Optional holiday region on which linked resources do not run. */
		holiday_region?: string;
	};
	'schedules.delete': {
		/** Schedule ID. */
		id: number;
	};
	'schedules.get': {
		/** Schedule ID. */
		id: number;
	};
	'schedules.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'schedules.update': {
		/** Schedule ID. */
		id: number;
		/** Schedule name. */
		name?: string;
		/** 0-based weekdays used by the Schedule. 0 is Sunday. */
		schedule_days_of_week?: Array<number>;
		/** Times of day in HH:MM format (24-hour). */
		schedule_times_of_day?: Array<string>;
		/** Time zone for scheduled times. If not set, times are interpreted as UTC. */
		schedule_time_zone?: string;
		/** Optional holiday region on which linked resources do not run. */
		holiday_region?: string;
	};
	'scimLogs.get': {
		/** Scim Log ID. */
		id: number;
	};
	'scimLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'secrets.create': {
		/** Secret name. */
		name: string;
		/** Internal description for your reference. */
		description?: string;
		/** Secret type. */
		secret_type: 'basic' | 'token' | 'headers' | 'certificate' | 'key_value';
		/** Non-secret metadata for the Secret type. */
		metadata?: Record<string, FilesComJsonValue>;
		/** Workspace ID. 0 means the default workspace. */
		workspace_id?: number;
	};
	'secrets.delete': {
		/** Secret ID. */
		id: number;
	};
	'secrets.get': {
		/** Secret ID. */
		id: number;
	};
	'secrets.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `workspace_id`, `name` or `secret_type`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`, `name` or `secret_type`. Valid field combinations are `[ workspace_id, name ]`, `[ workspace_id, secret_type ]`, `[ secret_type, name ]` or `[ workspace_id, secret_type, name ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `name`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
	};
	'secrets.update': {
		/** Secret ID. */
		id: number;
		/** Secret name. */
		name?: string;
		/** Internal description for your reference. */
		description?: string;
		/** Secret type. */
		secret_type?: 'basic' | 'token' | 'headers' | 'certificate' | 'key_value';
		/** Non-secret metadata for the Secret type. */
		metadata?: Record<string, FilesComJsonValue>;
	};
	'settingsChanges.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`, `api_key_id` or `user_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `api_key_id` and `user_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'sftpActionLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `path`, `true_path`, `remote_ip`, `session_uuid`, `success`, `status`, `action_type`, `username` or `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ session_uuid ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[ created_at ]`, `[… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ session_uuid ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `path`, `true_path`, `action_type` or `username`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ session_uuid ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[… */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ session_uuid ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[ created_at ]`, `[… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ session_uuid ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[ created_at… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'sftpHostKeys.create': {
		/** If true, use this SFTP Host Key. */
		active?: boolean;
		/** Custom Domain ID. If set, this key is used only for that Custom Domain. */
		custom_domain_id?: number;
		/** The friendly name of this SFTP Host Key. */
		name?: string;
		/** The private key data. */
		private_key?: string;
	};
	'sftpHostKeys.delete': {
		/** Sftp Host Key ID. */
		id: number;
	};
	'sftpHostKeys.get': {
		/** Sftp Host Key ID. */
		id: number;
	};
	'sftpHostKeys.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'sftpHostKeys.update': {
		/** Sftp Host Key ID. */
		id: number;
		/** If true, use this SFTP Host Key. */
		active?: boolean;
		/** Custom Domain ID. If set, this key is used only for that Custom Domain. */
		custom_domain_id?: number;
		/** The friendly name of this SFTP Host Key. */
		name?: string;
		/** The private key data. */
		private_key?: string;
	};
	'shareGroups.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Additional notes of the share group */
		notes?: string;
		/** Name of the share group */
		name: string;
		/** A list of share group members. */
		members: Array<Record<string, FilesComJsonValue>>;
	};
	'shareGroups.delete': {
		/** Share Group ID. */
		id: number;
	};
	'shareGroups.get': {
		/** Share Group ID. */
		id: number;
	};
	'shareGroups.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'shareGroups.update': {
		/** Share Group ID. */
		id: number;
		/** Additional notes of the share group */
		notes?: string;
		/** Name of the share group */
		name?: string;
		/** A list of share group members. */
		members?: Array<Record<string, FilesComJsonValue>>;
	};
	'sharedWorkflows.get': {
		/** Shared Workflow ID. */
		id: number;
	};
	'sharedWorkflows.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are . */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'sharedWorkflows.runWorkflow.create': {
		/** Shared Workflow ID. */
		id: number;
		/** Revision returned when opening the Shared Workflow. */
		submission_revision: string;
		/** Client-generated UUID used to retry the same submission without starting another run. */
		submission_id: string;
		/** Path of a file the recipient can read, including a file uploaded to a Snapshot created for this workflow. */
		file_path: string;
	};
	'sharedWorkflows.runs.get': {
		/** Shared Workflow ID. */
		id: number;
		/** ID of the run returned by the Shared Workflow submission. */
		run_id: number;
	};
	'siemHttpDestinationEvents.get': {
		/** Siem Http Destination Event ID. */
		id: number;
	};
	'siemHttpDestinationEvents.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`, `status` or `siem_http_destination_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `siem_http_destination_id` or `status`. Valid field combinations are `[ siem_http_destination_id, created_at ]`, `[ status, created_at ]`, `[ siem_http_destination_id, status ]` or `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'siemHttpDestinations.create': {
		/** Name for this Destination */
		name?: string;
		/** Additional HTTP Headers included in calls to the destination URL */
		additional_headers?: Record<string, FilesComJsonValue>;
		/** Whether this SIEM HTTP Destination is currently being sent to or not */
		sending_active?: boolean;
		/** Applicable only for destination type: generic. Indicates the type of HTTP body. Can be json_newline or json_array. json_newline is multiple log entries as JSON separated by newlines. json_array is a single JSON array containing multiple log entries as JSON. */
		generic_payload_type?: 'json_newline' | 'json_array';
		/** Applicable only for destination type: file. Destination folder path on Files.com. */
		file_destination_path?: string;
		/** Applicable only for destination type: file. Generated file format. */
		file_format?: 'json' | 'csv';
		/** Applicable only for destination type: file. Interval, in minutes, between file deliveries. Valid values are 5, 10, 15, 20, 30, 60, 90, 180, 240, 360. */
		file_interval_minutes?: number;
		/** Applicable only for destination types: splunk, splunk_compatible. Authentication token for the destination. */
		splunk_token?: string;
		/** Applicable only for destination type: crowdstrike. Authentication token provided by Crowdstrike. */
		crowdstrike_token?: string;
		/** Applicable only for destination types: azure, azure_legacy. Immutable ID of the Data Collection Rule. */
		azure_dcr_immutable_id?: string;
		/** Applicable only for destination type: azure. Name of the stream in the DCR that represents the destination table. */
		azure_stream_name?: string;
		/** Applicable only for destination types: azure, azure_legacy. Client Credentials OAuth Tenant ID. */
		azure_oauth_client_credentials_tenant_id?: string;
		/** Applicable only for destination types: azure, azure_legacy. Client Credentials OAuth Client ID. */
		azure_oauth_client_credentials_client_id?: string;
		/** Applicable only for destination type: azure. Client Credentials OAuth Client Secret. */
		azure_oauth_client_credentials_client_secret?: string;
		/** Applicable only for destination type: qradar. Basic auth username provided by QRadar. */
		qradar_username?: string;
		/** Applicable only for destination type: qradar. Basic auth password provided by QRadar. */
		qradar_password?: string;
		/** Applicable only for destination type: solar_winds. Authentication token provided by Solar Winds. */
		solar_winds_token?: string;
		/** Applicable only for destination type: new_relic. API key provided by New Relic. */
		new_relic_api_key?: string;
		/** Applicable only for destination type: datadog. API key provided by Datadog. */
		datadog_api_key?: string;
		/** Whether or not sending is enabled for action logs. */
		action_send_enabled?: boolean;
		/** Whether or not sending is enabled for sftp_action logs. */
		sftp_action_send_enabled?: boolean;
		/** Whether or not sending is enabled for ftp_action logs. */
		ftp_action_send_enabled?: boolean;
		/** Whether or not sending is enabled for web_dav_action logs. */
		web_dav_action_send_enabled?: boolean;
		/** Whether or not sending is enabled for sync logs. */
		sync_send_enabled?: boolean;
		/** Whether or not sending is enabled for outbound_connection logs. */
		outbound_connection_send_enabled?: boolean;
		/** Whether or not sending is enabled for automation logs. */
		automation_send_enabled?: boolean;
		/** Whether or not sending is enabled for api_request logs. */
		api_request_send_enabled?: boolean;
		/** Whether or not sending is enabled for public_hosting_request logs. */
		public_hosting_request_send_enabled?: boolean;
		/** Whether or not sending is enabled for email logs. */
		email_send_enabled?: boolean;
		/** Whether or not sending is enabled for exavault_api_request logs. */
		exavault_api_request_send_enabled?: boolean;
		/** Whether or not sending is enabled for settings_change logs. */
		settings_change_send_enabled?: boolean;
		/** Destination Type */
		destination_type:
			| 'generic'
			| 'splunk'
			| 'azure_legacy'
			| 'qradar'
			| 'sumo'
			| 'rapid7'
			| 'solar_winds'
			| 'new_relic'
			| 'datadog'
			| 'azure'
			| 'file'
			| 'crowdstrike'
			| 'splunk_compatible';
		/** Destination Url */
		destination_url?: string;
	};
	'siemHttpDestinations.delete': {
		/** Siem Http Destination ID. */
		id: number;
	};
	'siemHttpDestinations.get': {
		/** Siem Http Destination ID. */
		id: number;
	};
	'siemHttpDestinations.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'siemHttpDestinations.sendTestEntry': {
		/** SIEM HTTP Destination ID */
		siem_http_destination_id?: number;
		/** Destination Type */
		destination_type?:
			| 'generic'
			| 'splunk'
			| 'azure_legacy'
			| 'qradar'
			| 'sumo'
			| 'rapid7'
			| 'solar_winds'
			| 'new_relic'
			| 'datadog'
			| 'azure'
			| 'file'
			| 'crowdstrike'
			| 'splunk_compatible';
		/** Destination Url */
		destination_url?: string;
		/** Name for this Destination */
		name?: string;
		/** Additional HTTP Headers included in calls to the destination URL */
		additional_headers?: Record<string, FilesComJsonValue>;
		/** Whether this SIEM HTTP Destination is currently being sent to or not */
		sending_active?: boolean;
		/** Applicable only for destination type: generic. Indicates the type of HTTP body. Can be json_newline or json_array. json_newline is multiple log entries as JSON separated by newlines. json_array is a single JSON array containing multiple log entries as JSON. */
		generic_payload_type?: 'json_newline' | 'json_array';
		/** Applicable only for destination type: file. Destination folder path on Files.com. */
		file_destination_path?: string;
		/** Applicable only for destination type: file. Generated file format. */
		file_format?: 'json' | 'csv';
		/** Applicable only for destination type: file. Interval, in minutes, between file deliveries. Valid values are 5, 10, 15, 20, 30, 60, 90, 180, 240, 360. */
		file_interval_minutes?: number;
		/** Applicable only for destination types: splunk, splunk_compatible. Authentication token for the destination. */
		splunk_token?: string;
		/** Applicable only for destination type: crowdstrike. Authentication token provided by Crowdstrike. */
		crowdstrike_token?: string;
		/** Applicable only for destination types: azure, azure_legacy. Immutable ID of the Data Collection Rule. */
		azure_dcr_immutable_id?: string;
		/** Applicable only for destination type: azure. Name of the stream in the DCR that represents the destination table. */
		azure_stream_name?: string;
		/** Applicable only for destination types: azure, azure_legacy. Client Credentials OAuth Tenant ID. */
		azure_oauth_client_credentials_tenant_id?: string;
		/** Applicable only for destination types: azure, azure_legacy. Client Credentials OAuth Client ID. */
		azure_oauth_client_credentials_client_id?: string;
		/** Applicable only for destination type: azure. Client Credentials OAuth Client Secret. */
		azure_oauth_client_credentials_client_secret?: string;
		/** Applicable only for destination type: qradar. Basic auth username provided by QRadar. */
		qradar_username?: string;
		/** Applicable only for destination type: qradar. Basic auth password provided by QRadar. */
		qradar_password?: string;
		/** Applicable only for destination type: solar_winds. Authentication token provided by Solar Winds. */
		solar_winds_token?: string;
		/** Applicable only for destination type: new_relic. API key provided by New Relic. */
		new_relic_api_key?: string;
		/** Applicable only for destination type: datadog. API key provided by Datadog. */
		datadog_api_key?: string;
		/** Whether or not sending is enabled for action logs. */
		action_send_enabled?: boolean;
		/** Whether or not sending is enabled for sftp_action logs. */
		sftp_action_send_enabled?: boolean;
		/** Whether or not sending is enabled for ftp_action logs. */
		ftp_action_send_enabled?: boolean;
		/** Whether or not sending is enabled for web_dav_action logs. */
		web_dav_action_send_enabled?: boolean;
		/** Whether or not sending is enabled for sync logs. */
		sync_send_enabled?: boolean;
		/** Whether or not sending is enabled for outbound_connection logs. */
		outbound_connection_send_enabled?: boolean;
		/** Whether or not sending is enabled for automation logs. */
		automation_send_enabled?: boolean;
		/** Whether or not sending is enabled for api_request logs. */
		api_request_send_enabled?: boolean;
		/** Whether or not sending is enabled for public_hosting_request logs. */
		public_hosting_request_send_enabled?: boolean;
		/** Whether or not sending is enabled for email logs. */
		email_send_enabled?: boolean;
		/** Whether or not sending is enabled for exavault_api_request logs. */
		exavault_api_request_send_enabled?: boolean;
		/** Whether or not sending is enabled for settings_change logs. */
		settings_change_send_enabled?: boolean;
	};
	'siemHttpDestinations.update': {
		/** Siem Http Destination ID. */
		id: number;
		/** Name for this Destination */
		name?: string;
		/** Additional HTTP Headers included in calls to the destination URL */
		additional_headers?: Record<string, FilesComJsonValue>;
		/** Whether this SIEM HTTP Destination is currently being sent to or not */
		sending_active?: boolean;
		/** Applicable only for destination type: generic. Indicates the type of HTTP body. Can be json_newline or json_array. json_newline is multiple log entries as JSON separated by newlines. json_array is a single JSON array containing multiple log entries as JSON. */
		generic_payload_type?: 'json_newline' | 'json_array';
		/** Applicable only for destination type: file. Destination folder path on Files.com. */
		file_destination_path?: string;
		/** Applicable only for destination type: file. Generated file format. */
		file_format?: 'json' | 'csv';
		/** Applicable only for destination type: file. Interval, in minutes, between file deliveries. Valid values are 5, 10, 15, 20, 30, 60, 90, 180, 240, 360. */
		file_interval_minutes?: number;
		/** Applicable only for destination types: splunk, splunk_compatible. Authentication token for the destination. */
		splunk_token?: string;
		/** Applicable only for destination type: crowdstrike. Authentication token provided by Crowdstrike. */
		crowdstrike_token?: string;
		/** Applicable only for destination types: azure, azure_legacy. Immutable ID of the Data Collection Rule. */
		azure_dcr_immutable_id?: string;
		/** Applicable only for destination type: azure. Name of the stream in the DCR that represents the destination table. */
		azure_stream_name?: string;
		/** Applicable only for destination types: azure, azure_legacy. Client Credentials OAuth Tenant ID. */
		azure_oauth_client_credentials_tenant_id?: string;
		/** Applicable only for destination types: azure, azure_legacy. Client Credentials OAuth Client ID. */
		azure_oauth_client_credentials_client_id?: string;
		/** Applicable only for destination type: azure. Client Credentials OAuth Client Secret. */
		azure_oauth_client_credentials_client_secret?: string;
		/** Applicable only for destination type: qradar. Basic auth username provided by QRadar. */
		qradar_username?: string;
		/** Applicable only for destination type: qradar. Basic auth password provided by QRadar. */
		qradar_password?: string;
		/** Applicable only for destination type: solar_winds. Authentication token provided by Solar Winds. */
		solar_winds_token?: string;
		/** Applicable only for destination type: new_relic. API key provided by New Relic. */
		new_relic_api_key?: string;
		/** Applicable only for destination type: datadog. API key provided by Datadog. */
		datadog_api_key?: string;
		/** Whether or not sending is enabled for action logs. */
		action_send_enabled?: boolean;
		/** Whether or not sending is enabled for sftp_action logs. */
		sftp_action_send_enabled?: boolean;
		/** Whether or not sending is enabled for ftp_action logs. */
		ftp_action_send_enabled?: boolean;
		/** Whether or not sending is enabled for web_dav_action logs. */
		web_dav_action_send_enabled?: boolean;
		/** Whether or not sending is enabled for sync logs. */
		sync_send_enabled?: boolean;
		/** Whether or not sending is enabled for outbound_connection logs. */
		outbound_connection_send_enabled?: boolean;
		/** Whether or not sending is enabled for automation logs. */
		automation_send_enabled?: boolean;
		/** Whether or not sending is enabled for api_request logs. */
		api_request_send_enabled?: boolean;
		/** Whether or not sending is enabled for public_hosting_request logs. */
		public_hosting_request_send_enabled?: boolean;
		/** Whether or not sending is enabled for email logs. */
		email_send_enabled?: boolean;
		/** Whether or not sending is enabled for exavault_api_request logs. */
		exavault_api_request_send_enabled?: boolean;
		/** Whether or not sending is enabled for settings_change logs. */
		settings_change_send_enabled?: boolean;
		/** Destination Type */
		destination_type?:
			| 'generic'
			| 'splunk'
			| 'azure_legacy'
			| 'qradar'
			| 'sumo'
			| 'rapid7'
			| 'solar_winds'
			| 'new_relic'
			| 'datadog'
			| 'azure'
			| 'file'
			| 'crowdstrike'
			| 'splunk_compatible';
		/** Destination Url */
		destination_url?: string;
	};
	'site.extendAutomationMigrationWindow.create': {
		/** New conversion-window end date in YYYY-MM-DD format, in Eastern Time (EST/EDT). Must be a Tuesday, Wednesday, or Thursday. Can only extend the current end date, within six weeks of the originally announced end date. */
		end_date: string;
	};
	'site.get': Record<string, never>;
	'site.update': {
		/** Site name */
		name?: string;
		/** Site subdomain */
		subdomain?: string;
		/** Custom domain */
		domain?: string;
		/** Send HSTS (HTTP Strict Transport Security) header when visitors access the site via a custom domain? */
		domain_hsts_header?: boolean;
		/** Letsencrypt chain to use when registering SSL Certificate for domain. No longer used as of 2026. */
		domain_letsencrypt_chain?: string;
		/** Main email for this site */
		email?: string;
		/** Reply-to email for this site */
		reply_to_email?: string;
		/** Are manual Bundle names allowed? */
		allow_bundle_names?: boolean;
		/** Site-wide Bundle expiration in days */
		bundle_expiration?: number;
		/** Maximum visitors per Share Link on this Site. Applies immediately to existing Share Links and across all Workspaces. Null disables the Site-wide cap. */
		bundle_max_uses?: number;
		/** Allow eligible Remote Server Mount and Files.com Agent transfer URLs to use the Site's custom domain. Enabling can serve file content from the same hostname as the signed-in web app. Disabled by default. */
		dangerously_use_custom_domain_for_transfer_urls?: boolean;
		/** Will the welcome email be sent to new users? */
		welcome_email_enabled?: boolean;
		/** If false, rename conflicting files instead of asking for overwrite confirmation. Only applies to web interface. */
		ask_about_overwrites?: boolean;
		/** Show request access link for users without access? Currently unused. */
		show_request_access_link?: boolean;
		/** Create parent directories if they do not exist during uploads? This is primarily used to work around broken upload clients that assume servers will perform this step. */
		always_mkdir_parents?: boolean;
		/** Copy welcome emails to this address when the email contains neither a create-password link nor a password. */
		welcome_email_cc?: string;
		/** Include this email subject in welcome emails if enabled */
		welcome_email_subject?: string;
		/** Custom text send in user welcome email */
		welcome_custom_text?: string;
		/** Site default language */
		language?: string;
		/** Does FTP user Windows emulation mode? */
		windows_mode_ftp?: boolean;
		/** Site default time zone */
		default_time_zone?: string;
		/** Is the desktop app enabled? */
		desktop_app?: boolean;
		/** Is desktop app session IP pinning enabled? */
		desktop_app_session_ip_pinning?: boolean;
		/** Desktop app session lifetime (in hours) */
		desktop_app_session_lifetime?: number;
		/** Is the mobile app enabled? */
		mobile_app?: boolean;
		/** Is mobile app session IP pinning enabled? */
		mobile_app_session_ip_pinning?: boolean;
		/** Mobile app session lifetime (in hours) */
		mobile_app_session_lifetime?: number;
		/** If true, permissions for this site must be bound to a group (not a user). */
		folder_permissions_groups_only?: boolean;
		/** Does the welcome screen appear? */
		welcome_screen?: string;
		/** If true, allows users to use a document editing integration. */
		office_integration_available?: boolean;
		/** Which document editing integration to support. Files.com Editor or Microsoft Office for the Web. */
		office_integration_type?: string;
		/** If true, we will ensure that all internal communications with any remote server are made through the primary region of the site. This setting overrides individual remote server settings. */
		pin_all_remote_servers_to_site_region?: boolean;
		/** A message to show users when they connect via FTP or SFTP. */
		motd_text?: string;
		/** Show message to users connecting via FTP */
		motd_use_for_ftp?: boolean;
		/** Show message to users connecting via SFTP */
		motd_use_for_sftp?: boolean;
		/** Visibility settings for account navigation */
		left_navigation_visibility?: Record<string, FilesComJsonValue>;
		/** If true, all AI features are disabled for this site. */
		disable_all_ai_features?: boolean;
		/** Availability settings for AI features. Each feature requires the site_admins, workspace_admins, folder_admins, and all_users keys. Optional selected_group_members defaults to false; when true, members of at least one group in group_ids get access regardless of the other options. All availability… */
		ai_feature_availability?: Record<string, FilesComJsonValue>;
		/** Is OAuth DCR (dynamic client registration) for MCP enabled? */
		mcp_dcr_enabled?: boolean;
		/** Additional extensions that are considered text files */
		additional_text_file_types?: Array<string>;
		/** Do Bundles require internal notes? */
		bundle_require_note?: boolean;
		/** Do Bundle creators receive receipts of invitations? */
		bundle_send_shared_receipts?: boolean;
		/** If true, new Share Links created by a user with a primary group will default to that group as owner. */
		bundles_default_owned_by_primary_group?: boolean;
		/** Calculate CRC32 checksums for files? */
		calculate_file_checksums_crc32?: boolean;
		/** Calculate MD5 checksums for files? */
		calculate_file_checksums_md5?: boolean;
		/** Calculate SHA1 checksums for files? */
		calculate_file_checksums_sha1?: boolean;
		/** Calculate SHA256 checksums for files? */
		calculate_file_checksums_sha256?: boolean;
		/** Use legacy checksums mode? */
		legacy_checksums_mode?: boolean;
		/** If true, we will migrate all remote server syncs to the new Sync model. */
		migrate_remote_server_sync_to_sync?: boolean;
		/** Number of days to retain AS2 messages (incoming and outgoing). */
		as2_message_retention_days?: number;
		/** If true, file operations produce file_action.activity.v1 EventChannel events in all workspaces. Defaults to false; subscription filters and workspace access still control delivery. */
		file_activity_events_enabled?: boolean;
		/** How usernames are displayed in the web UI. Can be `username_only`, `full_name_only`, `full_name_username`, `full_name_company`, or `full_name_username_company`. */
		username_display?: string;
		/** Administrator access to user-owned Remote Servers in every Workspace: always_visible (default), never_visible, user_choice_default_visible, or user_choice_default_personal. Forced modes override owner preferences; choice modes use the preference or their default. */
		integration_centric_remote_server_admin_access?: string;
		/** Session expiry in minutes */
		session_expiry_minutes?: number;
		/** Allow legacy app pairing in all workspaces? Disabled for new sites; existing sites remain enabled until changed. Disabling blocks new pairing exchanges without revoking existing app credentials or affecting OAuth sign-in. Site administrators can re-enable it. */
		legacy_pairing_enabled?: boolean;
		/** Is SSL required? Disabling this is insecure. */
		ssl_required?: boolean;
		/** Require TLS-protected FTP data connections to reuse the control connection TLS session? Applies to all workspaces. */
		ftp_tls_session_reuse_required?: boolean;
		/** If true, we will allow weak and known insecure ciphers to be used for SFTP connections. Enabling this setting severely weakens the security of your site and it is not recommend, except as a last resort for compatibility. */
		sftp_insecure_ciphers?: boolean;
		/** If true, we will allow weak Diffie Hellman parameters to be used within ciphers for SFTP that are otherwise on our secure list. This has the effect of making the cipher weaker than our normal threshold for security, but is required to support certain legacy or broken SSH and MFT clients.… */
		sftp_insecure_diffie_hellman?: boolean;
		/** If set, Files.com will not set the CAA records required to generate future SSL certificates for this domain. */
		disable_files_certificate_generation?: boolean;
		/** Are FedRAMP security restrictions enabled for this site? */
		fedramp?: boolean;
		/** Will users be locked out after incorrect login attempts? */
		user_lockout?: boolean;
		/** Number of login tries within `user_lockout_within` hours before users are locked out */
		user_lockout_tries?: number;
		/** Number of hours for user lockout window */
		user_lockout_within?: number;
		/** How many hours to lock user out for failed password? */
		user_lockout_lock_period?: number;
		/** Include password in emails to new users? */
		include_password_in_welcome_email?: boolean;
		/** Comma separated list of allowed Country codes */
		allowed_countries?: string;
		/** List of allowed IP addresses */
		allowed_ips?: string;
		/** Allow the site-wide two-factor authentication requirement to be overriden on a per-user-basis? */
		allow_user_level_2fa_override?: boolean;
		/** Allow the site-wide allowed IP restriction to be overriden on a per-user-basis? */
		allow_user_level_allowed_ip_override?: boolean;
		/** Allow the site-wide FTP SSL requirement to be overriden on a per-user-basis? */
		allow_user_level_ssl_override?: boolean;
		/** Allow per-user overrides of the FTP TLS session reuse requirement? */
		allow_user_level_ftp_tls_session_reuse_override?: boolean;
		/** Require Parent Site users entering this Child Site to match its allowed IP addresses in addition to their existing IP restrictions. Applies to all Workspaces. Defaults to false. */
		enforce_parent_site_user_ip_restrictions?: boolean;
		/** Comma separated list of disallowed Country codes */
		disallowed_countries?: string;
		/** Number of days to keep deleted files */
		days_to_retain_backups?: number;
		/** Number of prior passwords to disallow */
		max_prior_passwords?: number;
		/** Number of days password is valid */
		password_validity_days?: number;
		/** Shortest password length for users */
		password_min_length?: number;
		/** Require a letter in passwords? */
		password_require_letter?: boolean;
		/** Require lower and upper case letters in passwords? */
		password_require_mixed?: boolean;
		/** Require special characters in password? */
		password_require_special?: boolean;
		/** Require a number in passwords? */
		password_require_number?: boolean;
		/** Require passwords that have not been previously breached? (see https://haveibeenpwned.com/) */
		password_require_unbreached?: boolean;
		/** If true, we will hide the 'Remember Me' box on Inbox and Bundle registration pages, requiring that the user logout and log back in every time they visit the page. */
		require_logout_from_bundles_and_inboxes?: boolean;
		/** Use user FTP roots also for WebDAV? */
		dav_user_root_enabled?: boolean;
		/** Use user FTP roots also for SFTP? */
		sftp_user_root_enabled?: boolean;
		/** Is password reset disabled? */
		disable_password_reset?: boolean;
		/** Are files protected from modification? */
		immutable_files?: boolean;
		/** Custom error message to show when bundle is not found. */
		bundle_not_found_message?: string;
		/** Do Bundles require password protection? */
		bundle_password_required?: boolean;
		/** Do Bundles require registration? */
		bundle_require_registration?: boolean;
		/** Do Bundles require recipients for sharing? */
		bundle_require_share_recipient?: boolean;
		/** If true, new Share Links must send a one-time password to the recipient when they register. Requires bundle_require_share_recipient and cannot be enabled with bundle_password_required. */
		bundle_send_one_time_password_to_recipient_at_registration?: boolean;
		/** Do Bundle owners receive registration notification? */
		bundle_registration_notifications?: string;
		/** Do Bundle owners receive activity notifications? */
		bundle_activity_notifications?: string;
		/** Do Bundle uploaders receive upload confirmation notifications? */
		bundle_upload_receipt_notifications?: string;
		/** If true, allow public viewers of Bundles with full permissions to use document editing integrations. */
		document_edits_in_bundle_allowed?: boolean;
		/** Require bundles' passwords, and passwords for other items (inboxes, public shares, etc.) to conform to the same requirements as users' passwords? */
		password_requirements_apply_to_bundles?: boolean;
		/** If true, we will prevent non-administrators from receiving any permissions directly on the root folder. This is commonly used to prevent the accidental application of permissions. */
		prevent_root_permissions_for_non_site_admins?: boolean;
		/** If true, only site admins may create, modify, or delete any behavior at the site root, or a skip that would disable one. */
		restrict_root_folder_behaviors_to_site_admins?: boolean;
		/** If true, supported protective behaviors at the site root also apply within named workspaces. Requires restrict_root_folder_behaviors_to_site_admins to be enabled. */
		root_folder_behaviors_apply_to_workspaces?: boolean;
		/** Use servers in the USA only? */
		opt_out_global?: boolean;
		/** Allow uploaders to set `provided_modified_at` for uploaded files? */
		use_provided_modified_at?: boolean;
		/** Is this site using a custom namespace for users? */
		custom_namespace?: boolean;
		/** If true, groups can be manually created / modified / deleted by Site Admins. Otherwise, groups can only be managed via your SSO provider. */
		non_sso_groups_allowed?: boolean;
		/** If true, users can be manually created / modified / deleted by Site Admins. Otherwise, users can only be managed via your SSO provider. */
		non_sso_users_allowed?: boolean;
		/** Allow bundle creation */
		sharing_enabled?: boolean;
		/** Allow snapshot share links creation */
		snapshot_sharing_enabled?: boolean;
		/** Enable User Requests feature */
		user_requests_enabled?: boolean;
		/** Send email to site admins when a user request is received? */
		user_requests_notify_admins?: boolean;
		/** Is WebDAV enabled? */
		dav_enabled?: boolean;
		/** Allow other Files.com sites to use this site's API keys for native Files.com Remote Server connections? Defaults to true and applies to all keys and workspaces on this site. When false, new pairings and access through existing connections are rejected without revoking keys or deleting… */
		files_com_remote_server_enabled?: boolean;
		/** Is FTP enabled? */
		ftp_enabled?: boolean;
		/** Is the S3-compatible endpoint enabled for all users and workspaces on this site? Defaults to true. When false, user and group S3 permissions do not allow access. */
		s3_compatible_endpoint_enabled?: boolean;
		/** Is SFTP enabled? */
		sftp_enabled?: boolean;
		/** Finalize partial SFTP uploads from interrupted connections? Default: true. */
		sftp_finalize_partial_uploads?: boolean;
		/** Allow users to create their own API keys? */
		users_can_create_api_keys?: boolean;
		/** Allow users to create their own SSH keys? */
		users_can_create_ssh_keys?: boolean;
		/** Show log in link in user notifications? */
		show_user_notifications_log_in_link?: boolean;
		/** Sftp Host Key Type */
		sftp_host_key_type?: string;
		/** Id of the currently selected custom SFTP Host Key */
		active_sftp_host_key_id?: number;
		/** Ids of the selected custom SFTP Host Keys */
		active_sftp_host_key_ids?: Array<number>;
		/** If true, protocol access permissions on users will be ignored, and only protocol access permissions set on Groups will be honored. Make sure that your current user is a member of a group with API permission when changing this value to avoid locking yourself out of your site. */
		protocol_access_groups_only?: boolean;
		/** Auto-removes bundles for disabled/deleted users and enforces bundle expiry within user access period. */
		revoke_bundle_access_on_disable_or_delete?: boolean;
		/** Allow group admins to create users in their groups */
		group_admins_can_add_users?: boolean;
		/** Allow group admins to add or remove existing users in their groups */
		group_admins_can_manage_group_memberships?: boolean;
		/** Allow group admins to delete users in their groups */
		group_admins_can_delete_users?: boolean;
		/** Allow group admins to enable or disable users in their groups */
		group_admins_can_enable_disable_users?: boolean;
		/** Allow group admins to modify users in their groups */
		group_admins_can_modify_users?: boolean;
		/** Allow group admins to exempt users in their groups from lifecycle rules */
		group_admins_can_bypass_user_lifecycle_rules?: boolean;
		/** Allow group admins to reset passwords for users in their groups */
		group_admins_can_reset_passwords?: boolean;
		/** Allow group admins to set password authentication method */
		group_admins_can_set_user_password?: boolean;
		/** If true, administrators on this site's Child Sites, including Folder Admins, can list this site's Default Workspace users and groups and grant them folder permissions and notifications on Child Site paths. */
		child_site_folder_admins_can_see_parent_site_directory?: boolean;
		/** If true, Workspace Administrators and Folder Admins in a Custom Workspace can list the Default Workspace users and groups that have permissions in that Workspace and choose them as Email Notification recipients. */
		workspace_folder_admins_can_see_default_workspace_directory?: boolean;
		/** Disallow free email domains for Bundle/Inbox recipients? */
		bundle_recipient_blacklist_free_email_domains?: boolean;
		/** List of email domains to disallow when entering a Bundle/Inbox recipients */
		bundle_recipient_blacklist_domains?: Array<string>;
		/** Allow admins to bypass the locked subfolders setting. */
		admins_bypass_locked_subfolders?: boolean;
		/** Is SMS two factor authentication allowed? */
		allowed_2fa_method_sms?: boolean;
		/** Is TOTP two factor authentication allowed? */
		allowed_2fa_method_totp?: boolean;
		/** Is WebAuthn two factor authentication allowed? */
		allowed_2fa_method_webauthn?: boolean;
		/** Is yubikey two factor authentication allowed? */
		allowed_2fa_method_yubi?: boolean;
		/** Is OTP via email two factor authentication allowed? */
		allowed_2fa_method_email?: boolean;
		/** Is OTP via static codes for two factor authentication allowed? */
		allowed_2fa_method_static?: boolean;
		/** Are users allowed to configure their two factor authentication to be bypassed for FTP/SFTP/WebDAV? */
		allowed_2fa_method_bypass_for_ftp_sftp_dav?: boolean;
		/** Require two-factor authentication for all users? */
		require_2fa?: boolean;
		/** If true, SSO users using the default user-level two-factor authentication setting are exempt from the site-wide two-factor authentication requirement. */
		require_2fa_exempt_all_sso_users?: boolean;
		/** What type of user is required to use two-factor authentication (when require_2fa is set to `true` for this site)? */
		require_2fa_user_type?: string;
		/** Top bar background color */
		color2_top?: string;
		/** Page link and button color */
		color2_left?: string;
		/** Top bar link color */
		color2_link?: string;
		/** Page link and button color */
		color2_text?: string;
		/** Top bar text color */
		color2_top_text?: string;
		/** Custom site header text for authenticated pages */
		site_header?: string;
		/** Custom site footer text for authenticated pages */
		site_footer?: string;
		/** Custom site header text for public pages */
		site_public_header?: string;
		/** Custom site footer text for public pages */
		site_public_footer?: string;
		/** Login help text */
		login_help_text?: string;
		/** If using custom SMTP, should we use dedicated IPs to deliver emails? */
		use_dedicated_ips_for_smtp?: boolean;
		/** Custom footer text for system-generated emails (as Markdown). Supports standard strftime date/time patterns like %Y (4-digit year), %m (month), %d (day). */
		email_footer_custom_text?: string;
		/** SMTP server hostname or IP */
		smtp_address?: string;
		/** SMTP server authentication type */
		smtp_authentication?: string;
		/** From address to use when mailing through custom SMTP */
		smtp_from?: string;
		/** SMTP server username */
		smtp_username?: string;
		/** SMTP server port */
		smtp_port?: number;
		/** Custom SMTP encryption mode: if_available (default) uses STARTTLS when offered and otherwise sends credentials and messages unencrypted. A certificate-verified STARTTLS connection automatically changes if_available to require unless smtp_ssl is managed by a parent policy. require requires… */
		smtp_ssl?: string;
		/** Require email authentication, virus, and spam checks for incoming emails to Inboxes and Incoming Email Automations in every Workspace on this site? */
		uploads_via_email_authentication?: boolean;
		/** Preview watermark settings applied to all bundle items. Uses the same keys as Behavior.value */
		bundle_watermark_value?: Record<string, FilesComJsonValue>;
		icon16_file?: FileInput;
		/** If true, will delete the file stored in icon16 */
		icon16_delete?: boolean;
		icon32_file?: FileInput;
		/** If true, will delete the file stored in icon32 */
		icon32_delete?: boolean;
		icon48_file?: FileInput;
		/** If true, will delete the file stored in icon48 */
		icon48_delete?: boolean;
		icon128_file?: FileInput;
		/** If true, will delete the file stored in icon128 */
		icon128_delete?: boolean;
		logo_file?: FileInput;
		/** If true, will delete the file stored in logo */
		logo_delete?: boolean;
		bundle_watermark_attachment_file?: FileInput;
		/** If true, will delete the file stored in bundle_watermark_attachment */
		bundle_watermark_attachment_delete?: boolean;
		login_page_background_image_file?: FileInput;
		/** If true, will delete the file stored in login_page_background_image */
		login_page_background_image_delete?: boolean;
		/** If set to true, we will begin the process of disabling 2FA on this site. */
		disable_2fa_with_delay?: boolean;
		/** If true, and if changing the site subdomain, then create a redirect from the previous Files.com subdomain to the new Files.com subdomain. */
		redirect_old_subdomain?: boolean;
		/** Password for SMTP server. */
		smtp_password?: string;
	};
	'site.usage.get': Record<string, never>;
	'siteSubdomainRedirects.delete': {
		/** Site Subdomain Redirect ID. */
		id: number;
	};
	'siteSubdomainRedirects.get': {
		/** Site Subdomain Redirect ID. */
		id: number;
	};
	'siteSubdomainRedirects.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `id`. */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'snapshots.create': {
		/** When the snapshot expires. */
		expires_at?: string;
		/** A name for the snapshot. */
		name?: string;
		/** An array of paths to add to the snapshot. */
		paths?: Array<string>;
		/** Workspace ID. `0` means the default workspace. */
		workspace_id?: number;
		/** Shared Workflow for which the Snapshot was created. */
		shared_workflow_id?: number;
	};
	'snapshots.delete': {
		/** Snapshot ID. */
		id: number;
	};
	'snapshots.finalize.create': {
		/** Snapshot ID. */
		id: number;
	};
	'snapshots.get': {
		/** Snapshot ID. */
		id: number;
	};
	'snapshots.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'snapshots.update': {
		/** Snapshot ID. */
		id: number;
		/** When the snapshot expires. */
		expires_at?: string;
		/** A name for the snapshot. */
		name?: string;
		/** An array of paths to add to the snapshot. */
		paths?: Array<string>;
	};
	'ssoEvents.get': {
		/** Sso Event ID. */
		id: number;
	};
	'ssoEvents.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`, `event_type`, `status` or `user_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `event_type`, `idp_uid`, `ip`, `provider`, `status`, `user_id` or `username`. Valid field combinations are `[ event_type, created_at ]`, `[ idp_uid, created_at ]`, `[ ip, created_at… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `idp_uid`, `ip`, `provider` or `username`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'ssoStrategies.get': {
		/** Sso Strategy ID. */
		id: number;
	};
	'ssoStrategies.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are . */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'ssoStrategies.sync.create': {
		/** Sso Strategy ID. */
		id: number;
	};
	'styles.delete': {
		/** Style path. */
		path: string;
	};
	'styles.get': {
		/** Style path. */
		path: string;
	};
	'styles.update': {
		/** Style path. */
		path: string;
		/** Logo for custom branding. Required when creating a new style. */
		file?: FileInput;
		/** URL to open when a public visitor clicks the logo. */
		logo_click_href?: string;
	};
	'syncLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `external_event_id`, `operation`, `status`, `sync_id`, `created_at` or `sync_run_id`. Valid field combinations are `[ external_event_id ]`, `[ operation ]`, `[ status ]`, `[ sync_id ]`, `[… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ external_event_id ]`, `[ operation ]`, `[ status ]`, `[ sync_id ]`, `[ created_at ]`, `[ sync_run_id ]`, `[ external_event_id, operation ]`, `[… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ external_event_id ]`, `[ operation ]`, `[ status ]`, `[ sync_id ]`, `[ created_at ]`, `[ sync_run_id ]`, `[ external_event_id, operation… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ external_event_id ]`, `[ operation ]`, `[ status ]`, `[ sync_id ]`, `[ created_at ]`, `[ sync_run_id ]`, `[ external_event_id, operation ]`, `[… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ external_event_id ]`, `[ operation ]`, `[ status ]`, `[ sync_id ]`, `[ created_at ]`, `[ sync_run_id ]`, `[ external_event_id, operation ]`,… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'syncRuns.get': {
		/** Sync Run ID. */
		id: number;
	};
	'syncRuns.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `site_id`, `workspace_id`, `sync_id`, `created_at` or `status`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at`, `status`, `dry_run`, `workspace_id`, `src_remote_server_type`, `dest_remote_server_type` or `sync_id`. Valid field combinations are `[ status, created_at ]`, `[ workspace_id,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'syncs.create': {
		/** Delete empty folders after sync? */
		delete_empty_folders?: boolean;
		/** Description for this sync job */
		description?: string;
		/** Absolute destination path for the sync */
		dest_path?: string;
		/** Remote server ID for the destination (if remote) */
		dest_remote_server_id?: number;
		/** Is this sync disabled? */
		disabled?: boolean;
		/** Array of glob patterns to exclude */
		exclude_patterns?: Array<string>;
		/** Skip the sync if there is a formal, observed holiday for this region. */
		holiday_region?: string;
		/** Array of glob patterns to include */
		include_patterns?: Array<string>;
		/** If trigger is `daily`, this specifies how often to run this sync. One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end` */
		interval?: string;
		/** Keep files after copying? */
		keep_after_copy?: boolean;
		/** Name for this sync job */
		name?: string;
		/** If trigger type is `daily`, this specifies a day number to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
		recurring_day?: number;
		/** If trigger type is `daily`, this specifies one or more day numbers to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
		recurring_days?: Array<number>;
		/** If trigger is `custom_schedule`, the reusable Schedule used instead of the sync's schedule fields. */
		schedule_id?: number;
		/** If trigger is `custom_schedule`, Custom schedule description for when the sync should be run. 0-based days of the week. 0 is Sunday, 1 is Monday, etc. */
		schedule_days_of_week?: Array<number>;
		/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
		schedule_interval_minutes?: number;
		/** Time zone for the schedule. If not set, times are interpreted as UTC. */
		schedule_time_zone?: string;
		/** Times of day to run in HH:MM format. For `custom_schedule`, run at these times on specified days of week. For `daily`, run at these times on the scheduled interval date. */
		schedule_times_of_day?: Array<string>;
		/** Absolute source path for the sync */
		src_path?: string;
		/** Remote server ID for the source (if remote) */
		src_remote_server_id?: number;
		/** Frequency in minutes between syncs. If set, this value must be greater than or equal to the `remote_sync_interval` value for the site's plan. If left blank, the plan's `remote_sync_interval` will be used. This setting is only used if `trigger` is empty. */
		sync_interval_minutes?: number;
		/** Trigger type: daily, custom_schedule, or manual */
		trigger?: 'daily' | 'custom_schedule' | 'manual';
		/** Some MFT services request an empty file (known as a trigger file) to signal the sync is complete and they can begin further processing. If trigger_file is set, a zero-byte file will be sent at the end of the sync. */
		trigger_file?: string;
		/** If true, the trigger file will be sent at the end of a successful sync even when no files were transferred. */
		always_write_trigger_file?: boolean;
		/** Workspace ID this sync belongs to */
		workspace_id?: number;
	};
	'syncs.delete': {
		/** Sync ID. */
		id: number;
	};
	'syncs.dryRun.create': {
		/** Sync ID. */
		id: number;
	};
	'syncs.get': {
		/** Sync ID. */
		id: number;
	};
	'syncs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `site_id`, `workspace_id` or `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`, `disabled`, `src_remote_server_id` or `dest_remote_server_id`. Valid field combinations are `[ workspace_id, disabled ]`, `[ workspace_id, src_remote_server_id ]`, `[ workspace_id,… */
		filter?: Record<string, FilesComJsonValue>;
	};
	'syncs.manualRun': {
		/** Sync ID. */
		id: number;
	};
	'syncs.update': {
		/** Sync ID. */
		id: number;
		/** Delete empty folders after sync? */
		delete_empty_folders?: boolean;
		/** Description for this sync job */
		description?: string;
		/** Absolute destination path for the sync */
		dest_path?: string;
		/** Remote server ID for the destination (if remote) */
		dest_remote_server_id?: number;
		/** Is this sync disabled? */
		disabled?: boolean;
		/** Array of glob patterns to exclude */
		exclude_patterns?: Array<string>;
		/** Skip the sync if there is a formal, observed holiday for this region. */
		holiday_region?: string;
		/** Array of glob patterns to include */
		include_patterns?: Array<string>;
		/** If trigger is `daily`, this specifies how often to run this sync. One of: `day`, `week`, `week_end`, `month`, `month_end`, `quarter`, `quarter_end`, `year`, `year_end` */
		interval?: string;
		/** Keep files after copying? */
		keep_after_copy?: boolean;
		/** Name for this sync job */
		name?: string;
		/** If trigger type is `daily`, this specifies a day number to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
		recurring_day?: number;
		/** If trigger type is `daily`, this specifies one or more day numbers to run in one of the supported intervals: `week`, `month`, `quarter`, `year`. */
		recurring_days?: Array<number>;
		/** If trigger is `custom_schedule`, the reusable Schedule used instead of the sync's schedule fields. */
		schedule_id?: number;
		/** If trigger is `custom_schedule`, Custom schedule description for when the sync should be run. 0-based days of the week. 0 is Sunday, 1 is Monday, etc. */
		schedule_days_of_week?: Array<number>;
		/** Run every N minutes (1–59, subject to the Site plan minimum). Use by itself with `custom_schedule`. */
		schedule_interval_minutes?: number;
		/** Time zone for the schedule. If not set, times are interpreted as UTC. */
		schedule_time_zone?: string;
		/** Times of day to run in HH:MM format. For `custom_schedule`, run at these times on specified days of week. For `daily`, run at these times on the scheduled interval date. */
		schedule_times_of_day?: Array<string>;
		/** Absolute source path for the sync */
		src_path?: string;
		/** Remote server ID for the source (if remote) */
		src_remote_server_id?: number;
		/** Frequency in minutes between syncs. If set, this value must be greater than or equal to the `remote_sync_interval` value for the site's plan. If left blank, the plan's `remote_sync_interval` will be used. This setting is only used if `trigger` is empty. */
		sync_interval_minutes?: number;
		/** Trigger type: daily, custom_schedule, or manual */
		trigger?: 'daily' | 'custom_schedule' | 'manual';
		/** Some MFT services request an empty file (known as a trigger file) to signal the sync is complete and they can begin further processing. If trigger_file is set, a zero-byte file will be sent at the end of the sync. */
		trigger_file?: string;
		/** If true, the trigger file will be sent at the end of a successful sync even when no files were transferred. */
		always_write_trigger_file?: boolean;
	};
	'usageDailySnapshots.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `date`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `date` and `usage_snapshot_id`. Valid field combinations are `[ usage_snapshot_id, date ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `date`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `date`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `date`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `date`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'usageSnapshots.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'userAdditionalEmailRecipients.create': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Additional email recipient address */
		email: string;
	};
	'userAdditionalEmailRecipients.delete': {
		/** User Additional Email Recipient ID. */
		id: number;
	};
	'userAdditionalEmailRecipients.get': {
		/** User Additional Email Recipient ID. */
		id: number;
	};
	'userAdditionalEmailRecipients.list': {
		/** User ID. Provide a value of `0` to operate the current session's user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `email`, `user_id` or `workspace_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `email`, `workspace_id` or `user_id`. Valid field combinations are `[ workspace_id, email ]`, `[ user_id, email ]`, `[ workspace_id, user_id ]` or `[ workspace_id, user_id, email ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `email`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
	};
	'userAdditionalEmailRecipients.update': {
		/** User Additional Email Recipient ID. */
		id: number;
		/** Additional email recipient address */
		email?: string;
	};
	'userCipherUses.list': {
		/** User ID. If provided, will return uses for this user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `updated_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `insecure` and `updated_at`. Valid field combinations are `[ insecure, updated_at ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `updated_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `updated_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `updated_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `updated_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'userLifecycleRules.create': {
		/** Action to take on inactive users (disable or delete) */
		action?: 'disable' | 'delete';
		/** If true, a Default Workspace rule also applies to users in all Custom Workspaces. Can only be enabled when `workspace_id` is `0`. */
		apply_to_all_workspaces?: boolean;
		/** User authentication method for which the rule will apply. Use `all_non_sso` to target every non-SSO authentication method with one rule. */
		authentication_method?:
			| 'all'
			| 'password'
			| 'sso'
			| 'none'
			| 'email_signup'
			| 'password_with_imported_hash'
			| 'password_and_ssh_key'
			| 'all_non_sso';
		/** Array of Group IDs to which the rule applies. If empty or not set, the rule applies to all users. */
		group_ids?: Array<number>;
		/** Number of days of inactivity before the rule applies */
		inactivity_days?: number;
		/** If true, the rule includes Site Administrators, who always belong to the Default Workspace. Can only be enabled when `workspace_id` is `0`. */
		include_site_admins?: boolean;
		/** If true, the rule will apply to folder admins. */
		include_folder_admins?: boolean;
		/** User Lifecycle Rule name */
		name?: string;
		/** If true, users will be emailed before the rule disables or deletes them. */
		notify_users?: boolean;
		/** If provided, only users belonging to Partners with this tag at the Partner level will be affected by the rule. Tags must only contain lowercase letters, numbers, and hyphens. */
		partner_tag?: string;
		/** State of the users to apply the rule to (inactive or disabled) */
		user_state?: 'inactive' | 'disabled';
		/** If provided, only users with this tag will be affected by the rule. Tags must only contain lowercase letters, numbers, and hyphens. */
		user_tag?: string;
		/** Workspace whose users the rule applies to. `0` means the Default Workspace. A Custom Workspace rule applies only to users who belong to that Workspace, regardless of access granted to other users. */
		workspace_id?: number;
	};
	'userLifecycleRules.delete': {
		/** User Lifecycle Rule ID. */
		id: number;
	};
	'userLifecycleRules.get': {
		/** User Lifecycle Rule ID. */
		id: number;
	};
	'userLifecycleRules.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `site_id` and `workspace_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `workspace_id`. */
		filter?: Record<string, FilesComJsonValue>;
	};
	'userLifecycleRules.update': {
		/** User Lifecycle Rule ID. */
		id: number;
		/** Action to take on inactive users (disable or delete) */
		action?: 'disable' | 'delete';
		/** If true, a Default Workspace rule also applies to users in all Custom Workspaces. Can only be enabled when `workspace_id` is `0`. */
		apply_to_all_workspaces?: boolean;
		/** User authentication method for which the rule will apply. Use `all_non_sso` to target every non-SSO authentication method with one rule. */
		authentication_method?:
			| 'all'
			| 'password'
			| 'sso'
			| 'none'
			| 'email_signup'
			| 'password_with_imported_hash'
			| 'password_and_ssh_key'
			| 'all_non_sso';
		/** Array of Group IDs to which the rule applies. If empty or not set, the rule applies to all users. */
		group_ids?: Array<number>;
		/** Number of days of inactivity before the rule applies */
		inactivity_days?: number;
		/** If true, the rule includes Site Administrators, who always belong to the Default Workspace. Can only be enabled when `workspace_id` is `0`. */
		include_site_admins?: boolean;
		/** If true, the rule will apply to folder admins. */
		include_folder_admins?: boolean;
		/** User Lifecycle Rule name */
		name?: string;
		/** If true, users will be emailed before the rule disables or deletes them. */
		notify_users?: boolean;
		/** If provided, only users belonging to Partners with this tag at the Partner level will be affected by the rule. Tags must only contain lowercase letters, numbers, and hyphens. */
		partner_tag?: string;
		/** State of the users to apply the rule to (inactive or disabled) */
		user_state?: 'inactive' | 'disabled';
		/** If provided, only users with this tag will be affected by the rule. Tags must only contain lowercase letters, numbers, and hyphens. */
		user_tag?: string;
		/** Workspace whose users the rule applies to. `0` means the Default Workspace. A Custom Workspace rule applies only to users who belong to that Workspace, regardless of access granted to other users. */
		workspace_id?: number;
	};
	'userRequests.create': {
		/** Name of user requested */
		name: string;
		/** Email of user requested */
		email: string;
		/** Details of the user request */
		details: string;
		/** Company of the user requested */
		company?: string;
	};
	'userRequests.delete': {
		/** User Request ID. */
		id: number;
	};
	'userRequests.get': {
		/** User Request ID. */
		id: number;
	};
	'userRequests.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
	};
	'userSecurityEvents.get': {
		/** User Security Event ID. */
		id: number;
	};
	'userSecurityEvents.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at` and `user_id`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `created_at` and `user_id`. Valid field combinations are `[ user_id, created_at ]`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'userSftpClientUses.list': {
		/** User ID. If provided, will return uses for this user. */
		user_id?: number;
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `created_at`. */
		sort_by?: Record<string, FilesComJsonValue>;
	};
	'users.create': {
		/** An image file for your user avatar. */
		avatar_file?: FileInput;
		/** If true, the avatar will be deleted. */
		avatar_delete?: boolean;
		/** Used for changing a password on an existing user. */
		change_password?: string;
		/** Optional, but if provided, we will ensure that it matches the value sent in `change_password`. */
		change_password_confirmation?: string;
		/** User's email. */
		email?: string;
		/** Permission to grant on the User Root upon creation, or on the Workspace root when the User Root is blank. For the Default Workspace, a blank User Root uses the site root. `admin` on a Custom Workspace's root grants Workspace Administrator access; on a subfolder it grants Folder Admin access. Can… */
		grant_permission?: string;
		/** Group ID to associate this user with. */
		group_id?: number;
		/** A list of group ids to associate this user with. Comma delimited. */
		group_ids?: string;
		/** Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash methods are MD5, SHA1, and SHA256. */
		imported_password_hash?: string;
		/** User password. */
		password?: string;
		/** Optional, but if provided, we will ensure that it matches the value sent in `password`. */
		password_confirmation?: string;
		/** Signifies that the user has read all the announcements in the UI. */
		announcements_read?: boolean;
		/** AI Assistant Personality ID assigned directly to this user, if any. */
		ai_assistant_personality_id?: number;
		/** A list of allowed IPs if applicable. Newline delimited */
		allowed_ips?: string;
		/** DEPRECATED: If `true`, the user can user create Bundles (aka Share Links). Use the bundle permission instead. */
		attachments_permission?: boolean;
		/** Scheduled Date/Time at which user will be deactivated */
		authenticate_until?: string;
		/** How is this user authenticated? */
		authentication_method?:
			| 'password'
			| 'sso'
			| 'none'
			| 'email_signup'
			| 'password_with_imported_hash'
			| 'password_and_ssh_key';
		/** Allow this user to perform operations on the account, payments, and invoices? */
		billing_permission?: boolean;
		/** Exempt this user from user lifecycle rules? */
		bypass_user_lifecycle_rules?: boolean;
		/** Allow this user to skip site-wide IP blacklists? */
		bypass_site_allowed_ips?: boolean;
		/** Can the user connect with WebDAV? */
		dav_permission?: boolean;
		/** Desktop Configuration Profile ID assigned directly to this user, if any. */
		desktop_configuration_profile_id?: number;
		/** Workspace ID the user should land in by default when more than one Workspace is available. */
		preferred_workspace_id?: number;
		/** Is user disabled? Disabled users cannot log in, and do not count for billing purposes. Users can be automatically disabled after an inactivity period via a Site setting or schedule to be deactivated after specific date. */
		disabled?: boolean;
		/** File system layout */
		filesystem_layout?:
			| 'site_root'
			| 'user_root'
			| 'partner_root'
			| 'integration_centric'
			| 'workspace_root';
		/** Can the user access with FTP/FTPS? */
		ftp_permission?: boolean;
		/** Text to display to the user in the header of the UI */
		header_text?: string;
		/** Integration Centric Profile ID assigned directly to this user, if any. */
		integration_centric_profile_id?: number;
		/** Preferred language */
		language?: string;
		/** Hour of the day at which daily notifications should be sent. Can be in range 0 to 23 */
		notification_daily_send_time?: number;
		/** User's full name */
		name?: string;
		/** User's company */
		company?: string;
		/** Any internal notes on the user */
		notes?: string;
		/** Enable integration with Office for the web? */
		office_integration_enabled?: boolean;
		/** Is this user a Partner administrator? */
		partner_admin?: boolean;
		/** Partner ID if this user belongs to a Partner */
		partner_id?: number;
		/** Number of days to allow user to use the same password */
		password_validity_days?: number;
		/** Primary group ID for Group Admin scoping */
		primary_group_id?: number;
		/** Is the user an allowed to view all (non-billing) site configuration for this site? */
		readonly_site_admin?: boolean;
		/** Deprecated. Use notify_on_all_site_warnings and granular failure notification preferences instead. */
		receive_admin_alerts?: boolean;
		/** Should the user receive site warnings via email? */
		notify_on_all_site_warnings?: boolean;
		/** Should the user receive sso/scim/ldap configuration/sync failures via email? */
		notify_on_all_sso_failures?: boolean;
		/** Should the user receive user security events via email? */
		notify_on_all_user_security_events?: boolean;
		/** Should the user receive pending work failures via email? */
		notify_on_all_pending_work_failures?: boolean;
		/** Should the user receive siem failures via email? */
		notify_on_all_siem_http_destination_failures?: boolean;
		/** Should the user receive sync failures via email? */
		notify_on_all_sync_failures?: boolean;
		/** Should the user receive automation failures via email? */
		notify_on_all_automation_failures?: boolean;
		/** Should the user receive expectation failures and misses via email? */
		notify_on_all_expectation_failures?: boolean;
		/** Require user to login by specified date otherwise it will be disabled. */
		require_login_by?: string;
		/** Is a password change required upon next user login? */
		require_password_change?: boolean;
		/** ID of the internal Group responsible for this Partner User, overriding the Partner default. */
		responsible_group_id?: number;
		/** ID of the internal User responsible for this Partner User, overriding the Partner default. */
		responsible_user_id?: number;
		/** Can this user access the Web app, Desktop app, SDKs, or REST API? (All of these tools use the API internally, so this is one unified permission set.) */
		restapi_permission?: boolean;
		/** Can the user access the S3-compatible endpoint? Defaults to true. */
		s3_compatible_endpoint_permission?: boolean;
		/** Does this user manage it's own credentials or is it a shared/bot user? */
		self_managed?: boolean;
		/** Can the user access with SFTP? */
		sftp_permission?: boolean;
		/** Is the user an administrator for this site? */
		site_admin?: boolean;
		/** Skip Welcome page in the UI? */
		skip_welcome_screen?: boolean;
		/** SSL required setting */
		ssl_required?: 'use_system_setting' | 'always_require' | 'never_require';
		/** FTP TLS session reuse requirement: use_system_setting, always_require, or never_require */
		ftp_tls_session_reuse_required?:
			| 'use_system_setting'
			| 'always_require'
			| 'never_require';
		/** SSO (Single Sign On) strategy ID for the user, if applicable. */
		sso_strategy_id?: number;
		/** 2FA required setting. `use_system_setting` uses the site-wide setting, including SSO exemptions. `always_require` and `never_require` override the site-wide setting when user-level overrides are allowed. */
		require_2fa?: 'use_system_setting' | 'always_require' | 'never_require';
		/** Comma-separated list of Tags for this user. Tags are used for other features, such as UserLifecycleRules, which can target specific tags. Tags must only contain lowercase letters, numbers, and hyphens. */
		tags?: string;
		/** User time zone */
		time_zone?: string;
		/** If filesystem layout is user_root, this path is the root path the user is fixed to for all interfaces. If the filesystem layout is site_root or partner_root, this acts as a root folder only for FTP and SFTP (SFTP applicability also requires a site-wide setting to be set). For partner_root… */
		user_root?: string;
		/** Home folder for FTP/SFTP. For users with the partner_root filesystem layout, this path is relative to the Partner root folder. In all other cases, it is an absolute path. Only applies to FTP and SFTP, and not any other interface. */
		user_home?: string;
		/** Whether the user is an administrator of their own Custom Workspace. Does not reflect administration granted through Permissions. */
		workspace_admin?: boolean;
		/** User's username */
		username: string;
		/** ID of the Workspace the user belongs to. 0 is the Default Workspace. */
		workspace_id?: number;
	};
	'users.delete': {
		/** User ID. */
		id: number;
		/** Provide a User ID here to transfer ownership of certain resources such as Automations and Share Links (Bundles) to that new user. */
		new_owner_id?: number;
	};
	'users.get': {
		/** User ID. */
		id: number;
	};
	'users.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `site_id`, `company`, `name`, `email`, `username`, `workspace_id`, `last_desktop_login_at`, `authenticate_until`, `last_login_at`, `site_admin`, `disabled`, `password_validity_days`, `ssl_required`… */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `username`, `name`, `email`, `company`, `site_admin`, `password_validity_days`, `ssl_required`, `ftp_tls_session_reuse_required`, `last_login_at`, `authenticate_until`, `not_site_admin`, `disabled`,… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `password_validity_days`, `last_login_at` or `authenticate_until`. */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `password_validity_days`, `last_login_at` or `authenticate_until`. */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `username`, `name`, `email` or `company`. Valid field combinations are `[ company, name ]`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `password_validity_days`, `last_login_at` or `authenticate_until`. */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `password_validity_days`, `last_login_at` or `authenticate_until`. */
		filter_lteq?: Record<string, FilesComJsonValue>;
		/** comma-separated list of User IDs */
		ids?: string;
		/** Include users from the parent site. */
		include_parent_site_users?: boolean;
		/** When scoped to a Custom Workspace, include Default Workspace users who have permissions in that Workspace. Available to Site Administrators, and to Workspace Administrators and Folder Admins in that Workspace when the site shares its Default Workspace directory with Workspaces. */
		include_default_workspace_users?: boolean;
		/** Searches for partial matches of name, username, or email. */
		search?: string;
	};
	'users.resendWelcomeEmail': {
		/** User ID. */
		id: number;
	};
	'users.resetTwoFactor': {
		/** User ID. */
		id: number;
	};
	'users.unlock.create': {
		/** User ID. */
		id: number;
	};
	'users.update': {
		/** User ID. */
		id: number;
		/** An image file for your user avatar. */
		avatar_file?: FileInput;
		/** If true, the avatar will be deleted. */
		avatar_delete?: boolean;
		/** Used for changing a password on an existing user. */
		change_password?: string;
		/** Optional, but if provided, we will ensure that it matches the value sent in `change_password`. */
		change_password_confirmation?: string;
		/** User's email. */
		email?: string;
		/** Permission to grant on the User Root upon creation, or on the Workspace root when the User Root is blank. For the Default Workspace, a blank User Root uses the site root. `admin` on a Custom Workspace's root grants Workspace Administrator access; on a subfolder it grants Folder Admin access. Can… */
		grant_permission?: string;
		/** Group ID to associate this user with. */
		group_id?: number;
		/** A list of group ids to associate this user with. Comma delimited. */
		group_ids?: string;
		/** Pre-calculated hash of the user's password. If supplied, this will be used to authenticate the user on first login. Supported hash methods are MD5, SHA1, and SHA256. */
		imported_password_hash?: string;
		/** User password. */
		password?: string;
		/** Optional, but if provided, we will ensure that it matches the value sent in `password`. */
		password_confirmation?: string;
		/** Signifies that the user has read all the announcements in the UI. */
		announcements_read?: boolean;
		/** AI Assistant Personality ID assigned directly to this user, if any. */
		ai_assistant_personality_id?: number;
		/** A list of allowed IPs if applicable. Newline delimited */
		allowed_ips?: string;
		/** DEPRECATED: If `true`, the user can user create Bundles (aka Share Links). Use the bundle permission instead. */
		attachments_permission?: boolean;
		/** Scheduled Date/Time at which user will be deactivated */
		authenticate_until?: string;
		/** How is this user authenticated? */
		authentication_method?:
			| 'password'
			| 'sso'
			| 'none'
			| 'email_signup'
			| 'password_with_imported_hash'
			| 'password_and_ssh_key';
		/** Allow this user to perform operations on the account, payments, and invoices? */
		billing_permission?: boolean;
		/** Exempt this user from user lifecycle rules? */
		bypass_user_lifecycle_rules?: boolean;
		/** Allow this user to skip site-wide IP blacklists? */
		bypass_site_allowed_ips?: boolean;
		/** Can the user connect with WebDAV? */
		dav_permission?: boolean;
		/** Desktop Configuration Profile ID assigned directly to this user, if any. */
		desktop_configuration_profile_id?: number;
		/** Workspace ID the user should land in by default when more than one Workspace is available. */
		preferred_workspace_id?: number;
		/** Is user disabled? Disabled users cannot log in, and do not count for billing purposes. Users can be automatically disabled after an inactivity period via a Site setting or schedule to be deactivated after specific date. */
		disabled?: boolean;
		/** File system layout */
		filesystem_layout?:
			| 'site_root'
			| 'user_root'
			| 'partner_root'
			| 'integration_centric'
			| 'workspace_root';
		/** Can the user access with FTP/FTPS? */
		ftp_permission?: boolean;
		/** Text to display to the user in the header of the UI */
		header_text?: string;
		/** Integration Centric Profile ID assigned directly to this user, if any. */
		integration_centric_profile_id?: number;
		/** Preferred language */
		language?: string;
		/** Hour of the day at which daily notifications should be sent. Can be in range 0 to 23 */
		notification_daily_send_time?: number;
		/** User's full name */
		name?: string;
		/** User's company */
		company?: string;
		/** Any internal notes on the user */
		notes?: string;
		/** Enable integration with Office for the web? */
		office_integration_enabled?: boolean;
		/** Is this user a Partner administrator? */
		partner_admin?: boolean;
		/** Partner ID if this user belongs to a Partner */
		partner_id?: number;
		/** Number of days to allow user to use the same password */
		password_validity_days?: number;
		/** Primary group ID for Group Admin scoping */
		primary_group_id?: number;
		/** Is the user an allowed to view all (non-billing) site configuration for this site? */
		readonly_site_admin?: boolean;
		/** Deprecated. Use notify_on_all_site_warnings and granular failure notification preferences instead. */
		receive_admin_alerts?: boolean;
		/** Should the user receive site warnings via email? */
		notify_on_all_site_warnings?: boolean;
		/** Should the user receive sso/scim/ldap configuration/sync failures via email? */
		notify_on_all_sso_failures?: boolean;
		/** Should the user receive user security events via email? */
		notify_on_all_user_security_events?: boolean;
		/** Should the user receive pending work failures via email? */
		notify_on_all_pending_work_failures?: boolean;
		/** Should the user receive siem failures via email? */
		notify_on_all_siem_http_destination_failures?: boolean;
		/** Should the user receive sync failures via email? */
		notify_on_all_sync_failures?: boolean;
		/** Should the user receive automation failures via email? */
		notify_on_all_automation_failures?: boolean;
		/** Should the user receive expectation failures and misses via email? */
		notify_on_all_expectation_failures?: boolean;
		/** Require user to login by specified date otherwise it will be disabled. */
		require_login_by?: string;
		/** Is a password change required upon next user login? */
		require_password_change?: boolean;
		/** ID of the internal Group responsible for this Partner User, overriding the Partner default. */
		responsible_group_id?: number;
		/** ID of the internal User responsible for this Partner User, overriding the Partner default. */
		responsible_user_id?: number;
		/** Can this user access the Web app, Desktop app, SDKs, or REST API? (All of these tools use the API internally, so this is one unified permission set.) */
		restapi_permission?: boolean;
		/** Can the user access the S3-compatible endpoint? Defaults to true. */
		s3_compatible_endpoint_permission?: boolean;
		/** Does this user manage it's own credentials or is it a shared/bot user? */
		self_managed?: boolean;
		/** Can the user access with SFTP? */
		sftp_permission?: boolean;
		/** Is the user an administrator for this site? */
		site_admin?: boolean;
		/** Skip Welcome page in the UI? */
		skip_welcome_screen?: boolean;
		/** SSL required setting */
		ssl_required?: 'use_system_setting' | 'always_require' | 'never_require';
		/** FTP TLS session reuse requirement: use_system_setting, always_require, or never_require */
		ftp_tls_session_reuse_required?:
			| 'use_system_setting'
			| 'always_require'
			| 'never_require';
		/** SSO (Single Sign On) strategy ID for the user, if applicable. */
		sso_strategy_id?: number;
		/** 2FA required setting. `use_system_setting` uses the site-wide setting, including SSO exemptions. `always_require` and `never_require` override the site-wide setting when user-level overrides are allowed. */
		require_2fa?: 'use_system_setting' | 'always_require' | 'never_require';
		/** Comma-separated list of Tags for this user. Tags are used for other features, such as UserLifecycleRules, which can target specific tags. Tags must only contain lowercase letters, numbers, and hyphens. */
		tags?: string;
		/** User time zone */
		time_zone?: string;
		/** If filesystem layout is user_root, this path is the root path the user is fixed to for all interfaces. If the filesystem layout is site_root or partner_root, this acts as a root folder only for FTP and SFTP (SFTP applicability also requires a site-wide setting to be set). For partner_root… */
		user_root?: string;
		/** Home folder for FTP/SFTP. For users with the partner_root filesystem layout, this path is relative to the Partner root folder. In all other cases, it is an absolute path. Only applies to FTP and SFTP, and not any other interface. */
		user_home?: string;
		/** Whether the user is an administrator of their own Custom Workspace. Does not reflect administration granted through Permissions. */
		workspace_admin?: boolean;
		/** User's username */
		username?: string;
		/** Workspace ID. Only Site Administrators can change this field. Values supplied by Workspace Administrators, Group Administrators, or other non-Site Administrators using `/user` are ignored. */
		workspace_id?: number;
		/** If true when changing authentication_method from `password` to `sso`, remove all two-factor methods; ignored in all other cases. Whenever this is true and the user has a two-factor method whose setup is complete, the request requires re-authentication. */
		clear_2fa?: boolean;
		/** Required when assigning a Partner to an existing non-Partner user. If true, convert the user by assigning the partner_id provided. */
		convert_to_partner_user?: boolean;
	};
	'webDavActionLogs.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 1000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `path`, `true_path`, `remote_ip`, `success`, `status`, `action_type`, `username` or `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ success ]`, `[ status… */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[ created_at ]`, `[ path, true_path ]`,… */
		filter_gt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is greater than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[ created_at ]`, `[ path,… */
		filter_gteq?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `path`, `true_path`, `action_type` or `username`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[… */
		filter_prefix?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[ created_at ]`, `[ path, true_path ]`, `[… */
		filter_lt?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is less than or equal the supplied value. Valid fields are `created_at`. Valid field combinations are `[ path ]`, `[ true_path ]`, `[ remote_ip ]`, `[ success ]`, `[ status ]`, `[ action_type ]`, `[ username ]`, `[ created_at ]`, `[ path,… */
		filter_lteq?: Record<string, FilesComJsonValue>;
	};
	'webhookTests.create': {
		/** URL for testing the webhook. */
		url: string;
		/** HTTP method(GET or POST). */
		method?: string;
		/** HTTP encoding method. Can be JSON, XML, or RAW (form data). */
		encoding?: string;
		/** Additional request headers. */
		headers?: Record<string, FilesComJsonValue>;
		/** Additional body parameters. */
		body?: Record<string, FilesComJsonValue>;
		/** raw body text */
		raw_body?: string;
		/** Send the file data as the request body? */
		file_as_body?: boolean;
		/** Send the file data as a named parameter in the request POST body */
		file_form_field?: string;
		/** action for test body */
		action?: string;
		/** Use dedicated IPs for sending the webhook? */
		use_dedicated_ips?: boolean;
	};
	'workspaces.create': {
		/** Workspace name */
		name?: string;
	};
	'workspaces.delete': {
		/** Workspace ID. */
		id: number;
	};
	'workspaces.get': {
		/** Workspace ID. */
		id: number;
	};
	'workspaces.list': {
		/** Used for pagination. When a list request has more records available, cursors are provided in the response headers `X-Files-Cursor-Next` and `X-Files-Cursor-Prev`. Send one of those cursor value here to resume an existing list from the next available record. Note: many of our SDKs have iterator… */
		cursor?: string;
		/** Number of records to show per page. (Max: 10000, 1,000 or less is recommended). */
		per_page?: number;
		/** If set, sort records by the specified field in either `asc` or `desc` direction. Valid fields are `name`. */
		sort_by?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is equal to the supplied value. Valid fields are `name`. */
		filter?: Record<string, FilesComJsonValue>;
		/** If set, return records where the specified field is prefixed by the supplied value. Valid fields are `name`. */
		filter_prefix?: Record<string, FilesComJsonValue>;
	};
	'workspaces.update': {
		/** Workspace ID. */
		id: number;
		/** Workspace name */
		name?: string;
	};
};

export type FilesComOperationOutputs = {
	'actionLogs.list': {
		/** This page of results. */
		items: Array<FilesComActionLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'actionNotificationExportResults.list': {
		/** This page of results. */
		items: Array<FilesComActionNotificationExportResultEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'actionNotificationExports.create': FilesComActionNotificationExportEntity;
	'actionNotificationExports.get': FilesComActionNotificationExportEntity;
	'aiAssistantPersonalities.create': FilesComAiAssistantPersonalityEntity;
	'aiAssistantPersonalities.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'aiAssistantPersonalities.get': FilesComAiAssistantPersonalityEntity;
	'aiAssistantPersonalities.list': {
		/** This page of results. */
		items: Array<FilesComAiAssistantPersonalityEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'aiAssistantPersonalities.update': FilesComAiAssistantPersonalityEntity;
	'aiTasks.create': FilesComAiTaskEntity;
	'aiTasks.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'aiTasks.get': FilesComAiTaskEntity;
	'aiTasks.list': {
		/** This page of results. */
		items: Array<FilesComAiTaskEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'aiTasks.manualRun': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'aiTasks.update': FilesComAiTaskEntity;
	'apiKeys.create': FilesComApiKeyEntity;
	'apiKeys.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'apiKeys.deleteCurrent': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'apiKeys.get': FilesComApiKeyEntity;
	'apiKeys.getCurrent': FilesComApiKeyEntity;
	'apiKeys.list': {
		/** This page of results. */
		items: Array<FilesComApiKeyEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'apiKeys.update': FilesComApiKeyEntity;
	'apiKeys.updateCurrent': FilesComApiKeyEntity;
	'apiRequestLogs.list': {
		/** This page of results. */
		items: Array<FilesComApiRequestLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'applicationConnections.create': FilesComApplicationConnectionEntity;
	'applicationConnections.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'applicationConnections.get': FilesComApplicationConnectionEntity;
	'applicationConnections.list': {
		/** This page of results. */
		items: Array<FilesComApplicationConnectionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'applicationConnections.update': FilesComApplicationConnectionEntity;
	'apps.list': {
		/** This page of results. */
		items: Array<FilesComAppEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'as2IncomingMessages.get': FilesComAs2IncomingMessageEntity;
	'as2IncomingMessages.list': {
		/** This page of results. */
		items: Array<FilesComAs2IncomingMessageEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'as2IncomingMessages.replay.create': FilesComAs2IncomingMessageEntity;
	'as2OutgoingMessages.list': {
		/** This page of results. */
		items: Array<FilesComAs2OutgoingMessageEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'as2Partners.create': FilesComAs2PartnerEntity;
	'as2Partners.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'as2Partners.get': FilesComAs2PartnerEntity;
	'as2Partners.list': {
		/** This page of results. */
		items: Array<FilesComAs2PartnerEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'as2Partners.update': FilesComAs2PartnerEntity;
	'as2Stations.create': FilesComAs2StationEntity;
	'as2Stations.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'as2Stations.get': FilesComAs2StationEntity;
	'as2Stations.list': {
		/** This page of results. */
		items: Array<FilesComAs2StationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'as2Stations.update': FilesComAs2StationEntity;
	'automationLogs.list': {
		/** This page of results. */
		items: Array<FilesComAutomationLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'automationRuns.cancel.create': FilesComAutomationRunEntity;
	'automationRuns.get': FilesComAutomationRunEntity;
	'automationRuns.list': {
		/** This page of results. */
		items: Array<FilesComAutomationRunEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'automationRuns.node.get': FilesComAutomationExecutionNodeEntity;
	'automationRuns.rerun.create': FilesComAutomationRunEntity;
	'automationVersions.get': FilesComAutomationVersionEntity;
	'automationVersions.list': {
		/** This page of results. */
		items: Array<FilesComAutomationVersionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'automationVersions.restore.create': FilesComAutomationEntity;
	'automations.applicationActions.list': {
		/** This page of results. */
		items: Array<FilesComAutomationApplicationActionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'automations.applications.list': {
		/** This page of results. */
		items: Array<FilesComAutomationApplicationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'automations.authoringSchema.get': FilesComAutomationAuthoringSchemaEntity;
	'automations.create': FilesComAutomationEntity;
	'automations.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'automations.get': FilesComAutomationEntity;
	'automations.list': {
		/** This page of results. */
		items: Array<FilesComAutomationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'automations.manualRun': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'automations.update': FilesComAutomationEntity;
	'automations.upgrade.create': FilesComAutomationEntity;
	'bandwidthSnapshots.list': {
		/** This page of results. */
		items: Array<FilesComBandwidthSnapshotEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'behaviors.create': FilesComBehaviorEntity;
	'behaviors.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'behaviors.folders.list': {
		/** This page of results. */
		items: Array<FilesComBehaviorEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'behaviors.get': FilesComBehaviorEntity;
	'behaviors.list': {
		/** This page of results. */
		items: Array<FilesComBehaviorEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'behaviors.update': FilesComBehaviorEntity;
	'behaviors.webhookTest.create': FilesComStatusEntity;
	'bundleActions.list': {
		/** This page of results. */
		items: Array<FilesComBundleActionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'bundleDownloads.list': {
		/** This page of results. */
		items: Array<FilesComBundleDownloadEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'bundleNotifications.create': FilesComBundleNotificationEntity;
	'bundleNotifications.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'bundleNotifications.get': FilesComBundleNotificationEntity;
	'bundleNotifications.list': {
		/** This page of results. */
		items: Array<FilesComBundleNotificationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'bundleNotifications.update': FilesComBundleNotificationEntity;
	'bundleRecipients.create': FilesComBundleRecipientEntity;
	'bundleRecipients.list': {
		/** This page of results. */
		items: Array<FilesComBundleRecipientEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'bundleRegistrations.list': {
		/** This page of results. */
		items: Array<FilesComBundleRegistrationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'bundles.create': FilesComBundleEntity;
	'bundles.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'bundles.get': FilesComBundleEntity;
	'bundles.list': {
		/** This page of results. */
		items: Array<FilesComBundleEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'bundles.paths.update': FilesComBundlePathEntity;
	'bundles.share.create': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'bundles.update': FilesComBundleEntity;
	'certificates.activate.create': FilesComStatusEntity;
	'certificates.create': FilesComCertificateEntity;
	'certificates.deactivate.create': FilesComStatusEntity;
	'certificates.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'certificates.get': FilesComCertificateEntity;
	'certificates.list': {
		/** This page of results. */
		items: Array<FilesComCertificateEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'certificates.replaceWithFilesCertificate.create': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'certificates.update': FilesComCertificateEntity;
	'chatSessions.get': FilesComChatSessionEntity;
	'chatSessions.list': {
		/** This page of results. */
		items: Array<FilesComChatSessionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'childSiteManagementPolicies.create': FilesComChildSiteManagementPolicyEntity;
	'childSiteManagementPolicies.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'childSiteManagementPolicies.get': FilesComChildSiteManagementPolicyEntity;
	'childSiteManagementPolicies.list': {
		/** This page of results. */
		items: Array<FilesComChildSiteManagementPolicyEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'childSiteManagementPolicies.update': FilesComChildSiteManagementPolicyEntity;
	'clickwraps.create': FilesComClickwrapEntity;
	'clickwraps.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'clickwraps.get': FilesComClickwrapEntity;
	'clickwraps.list': {
		/** This page of results. */
		items: Array<FilesComClickwrapEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'clickwraps.update': FilesComClickwrapEntity;
	'customDomains.allocateIps.create': FilesComCustomDomainEntity;
	'customDomains.create': FilesComCustomDomainEntity;
	'customDomains.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'customDomains.get': FilesComCustomDomainEntity;
	'customDomains.list': {
		/** This page of results. */
		items: Array<FilesComCustomDomainEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'customDomains.update': FilesComCustomDomainEntity;
	'databaseDestinations.create': FilesComDatabaseDestinationEntity;
	'databaseDestinations.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'databaseDestinations.get': FilesComDatabaseDestinationEntity;
	'databaseDestinations.list': {
		/** This page of results. */
		items: Array<FilesComDatabaseDestinationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'databaseDestinations.update': FilesComDatabaseDestinationEntity;
	'desktopConfigurationProfiles.create': FilesComDesktopConfigurationProfileEntity;
	'desktopConfigurationProfiles.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'desktopConfigurationProfiles.get': FilesComDesktopConfigurationProfileEntity;
	'desktopConfigurationProfiles.list': {
		/** This page of results. */
		items: Array<FilesComDesktopConfigurationProfileEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'desktopConfigurationProfiles.update': FilesComDesktopConfigurationProfileEntity;
	'dnsRecords.get': {
		/** This page of results. */
		items: Array<FilesComDnsRecordEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'emailIncomingMessages.list': {
		/** This page of results. */
		items: Array<FilesComEmailIncomingMessageEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'emailLogs.list': {
		/** This page of results. */
		items: Array<FilesComEmailLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'eventChannels.create': FilesComEventChannelEntity;
	'eventChannels.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'eventChannels.get': FilesComEventChannelEntity;
	'eventChannels.list': {
		/** This page of results. */
		items: Array<FilesComEventChannelEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'eventChannels.update': FilesComEventChannelEntity;
	'eventDeliveryAttempts.get': FilesComEventDeliveryAttemptEntity;
	'eventDeliveryAttempts.list': {
		/** This page of results. */
		items: Array<FilesComEventDeliveryAttemptEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'eventRecords.get': FilesComEventRecordEntity;
	'eventRecords.list': {
		/** This page of results. */
		items: Array<FilesComEventRecordEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'eventSubscriptions.create': FilesComEventSubscriptionEntity;
	'eventSubscriptions.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'eventSubscriptions.get': FilesComEventSubscriptionEntity;
	'eventSubscriptions.list': {
		/** This page of results. */
		items: Array<FilesComEventSubscriptionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'eventSubscriptions.update': FilesComEventSubscriptionEntity;
	'eventTargets.create': FilesComEventTargetEntity;
	'eventTargets.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'eventTargets.get': FilesComEventTargetEntity;
	'eventTargets.list': {
		/** This page of results. */
		items: Array<FilesComEventTargetEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'eventTargets.update': FilesComEventTargetEntity;
	'exavaultApiRequestLogs.list': {
		/** This page of results. */
		items: Array<FilesComExavaultApiRequestLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'expectationEvaluations.get': FilesComExpectationEvaluationEntity;
	'expectationEvaluations.list': {
		/** This page of results. */
		items: Array<FilesComExpectationEvaluationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'expectationIncidents.acknowledge.create': FilesComExpectationIncidentEntity;
	'expectationIncidents.get': FilesComExpectationIncidentEntity;
	'expectationIncidents.list': {
		/** This page of results. */
		items: Array<FilesComExpectationIncidentEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'expectationIncidents.resolve.create': FilesComExpectationIncidentEntity;
	'expectationIncidents.snooze.create': FilesComExpectationIncidentEntity;
	'expectations.create': FilesComExpectationEntity;
	'expectations.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'expectations.get': FilesComExpectationEntity;
	'expectations.list': {
		/** This page of results. */
		items: Array<FilesComExpectationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'expectations.triggerEvaluation': FilesComExpectationEvaluationEntity;
	'expectations.update': FilesComExpectationEntity;
	'externalEvents.create': FilesComExternalEventEntity;
	'externalEvents.get': FilesComExternalEventEntity;
	'externalEvents.list': {
		/** This page of results. */
		items: Array<FilesComExternalEventEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'fileActions.beginUpload': Array<FilesComFileUploadPartEntity>;
	'fileActions.copy.create': FilesComFileActionEntity;
	'fileActions.delete.create': FilesComFileActionEntity;
	'fileActions.gpgDecrypt.create': FilesComFileActionEntity;
	'fileActions.gpgEncrypt.create': FilesComFileActionEntity;
	'fileActions.metadata.get': FilesComFileEntity;
	'fileActions.move.create': FilesComFileActionEntity;
	'fileActions.transform.create': FilesComFileActionEntity;
	'fileActions.unzip.create': FilesComFileActionEntity;
	'fileActions.zip.create': FilesComFileActionEntity;
	'fileActions.zipList': Array<FilesComZipListEntryEntity>;
	'fileCommentReactions.create': FilesComFileCommentReactionEntity;
	'fileCommentReactions.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'fileComments.create': FilesComFileCommentEntity;
	'fileComments.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'fileComments.files.list': {
		/** This page of results. */
		items: Array<FilesComFileCommentEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'fileComments.update': FilesComFileCommentEntity;
	'fileMigrationLogs.list': {
		/** This page of results. */
		items: Array<FilesComFileMigrationLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'fileMigrations.get': FilesComFileMigrationEntity;
	'files.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'files.getDownload': FilesComFileEntity;
	'files.updateMetadata': FilesComFileEntity;
	'files.upload': FilesComFileEntity;
	'folders.create': FilesComFileEntity;
	'folders.list': {
		/** This page of results. */
		items: Array<FilesComFileEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'formFieldSets.create': FilesComFormFieldSetEntity;
	'formFieldSets.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'formFieldSets.get': FilesComFormFieldSetEntity;
	'formFieldSets.list': {
		/** This page of results. */
		items: Array<FilesComFormFieldSetEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'formFieldSets.update': FilesComFormFieldSetEntity;
	'ftpActionLogs.list': {
		/** This page of results. */
		items: Array<FilesComFtpActionLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'gpgKeys.create': FilesComGpgKeyEntity;
	'gpgKeys.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'gpgKeys.get': FilesComGpgKeyEntity;
	'gpgKeys.list': {
		/** This page of results. */
		items: Array<FilesComGpgKeyEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'gpgKeys.update': FilesComGpgKeyEntity;
	'groupUsers.create': FilesComGroupUserEntity;
	'groupUsers.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'groupUsers.list': {
		/** This page of results. */
		items: Array<FilesComGroupUserEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'groupUsers.update': FilesComGroupUserEntity;
	'groups.create': FilesComGroupEntity;
	'groups.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'groups.get': FilesComGroupEntity;
	'groups.list': {
		/** This page of results. */
		items: Array<FilesComGroupEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'groups.update': FilesComGroupEntity;
	'history.files.list': {
		/** This page of results. */
		items: Array<FilesComActionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'history.folders.list': {
		/** This page of results. */
		items: Array<FilesComActionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'history.list': {
		/** This page of results. */
		items: Array<FilesComActionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'history.login.list': {
		/** This page of results. */
		items: Array<FilesComActionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'history.users.list': {
		/** This page of results. */
		items: Array<FilesComActionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'historyExportResults.list': {
		/** This page of results. */
		items: Array<FilesComHistoryExportResultEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'historyExports.create': FilesComHistoryExportEntity;
	'historyExports.get': FilesComHistoryExportEntity;
	'holidayCalendars.create': FilesComHolidayCalendarEntity;
	'holidayCalendars.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'holidayCalendars.get': FilesComHolidayCalendarEntity;
	'holidayCalendars.list': {
		/** This page of results. */
		items: Array<FilesComHolidayCalendarEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'holidayCalendars.update': FilesComHolidayCalendarEntity;
	'holidayRegions.supported.list': {
		/** This page of results. */
		items: Array<FilesComHolidayRegionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'inboundS3Logs.list': {
		/** This page of results. */
		items: Array<FilesComInboundS3LogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'inboxRecipients.create': FilesComInboxRecipientEntity;
	'inboxRecipients.list': {
		/** This page of results. */
		items: Array<FilesComInboxRecipientEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'inboxRegistrations.list': {
		/** This page of results. */
		items: Array<FilesComInboxRegistrationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'inboxUploads.list': {
		/** This page of results. */
		items: Array<FilesComInboxUploadEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'integrationCentricProfiles.create': FilesComIntegrationCentricProfileEntity;
	'integrationCentricProfiles.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'integrationCentricProfiles.get': FilesComIntegrationCentricProfileEntity;
	'integrationCentricProfiles.list': {
		/** This page of results. */
		items: Array<FilesComIntegrationCentricProfileEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'integrationCentricProfiles.update': FilesComIntegrationCentricProfileEntity;
	'invoices.get': FilesComAccountLineItemEntity;
	'invoices.list': {
		/** This page of results. */
		items: Array<FilesComAccountLineItemEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'ipAddresses.exavaultReserved.list': {
		/** This page of results. */
		items: Array<FilesComPublicIpAddressEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'ipAddresses.list': {
		/** This page of results. */
		items: Array<FilesComIpAddressEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'ipAddresses.reserved.list': {
		/** This page of results. */
		items: Array<FilesComPublicIpAddressEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'ipAddresses.smartfileReserved.list': {
		/** This page of results. */
		items: Array<FilesComPublicIpAddressEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'keyLifecycleRules.create': FilesComKeyLifecycleRuleEntity;
	'keyLifecycleRules.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'keyLifecycleRules.get': FilesComKeyLifecycleRuleEntity;
	'keyLifecycleRules.list': {
		/** This page of results. */
		items: Array<FilesComKeyLifecycleRuleEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'keyLifecycleRules.update': FilesComKeyLifecycleRuleEntity;
	'locks.create': FilesComLockEntity;
	'locks.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'locks.list': {
		/** This page of results. */
		items: Array<FilesComLockEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'metadataCategories.create': FilesComMetadataCategoryEntity;
	'metadataCategories.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'metadataCategories.get': FilesComMetadataCategoryEntity;
	'metadataCategories.list': {
		/** This page of results. */
		items: Array<FilesComMetadataCategoryEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'metadataCategories.listByPath.list': {
		/** This page of results. */
		items: Array<FilesComMetadataCategoryEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'metadataCategories.update': FilesComMetadataCategoryEntity;
	'notifications.create': FilesComNotificationEntity;
	'notifications.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'notifications.get': FilesComNotificationEntity;
	'notifications.list': {
		/** This page of results. */
		items: Array<FilesComNotificationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'notifications.update': FilesComNotificationEntity;
	'outboundConnectionLogs.list': {
		/** This page of results. */
		items: Array<FilesComOutboundConnectionLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'partnerChannelTemplates.create': FilesComPartnerChannelTemplateEntity;
	'partnerChannelTemplates.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'partnerChannelTemplates.get': FilesComPartnerChannelTemplateEntity;
	'partnerChannelTemplates.list': {
		/** This page of results. */
		items: Array<FilesComPartnerChannelTemplateEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'partnerChannelTemplates.update': FilesComPartnerChannelTemplateEntity;
	'partnerChannels.create': FilesComPartnerChannelEntity;
	'partnerChannels.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'partnerChannels.get': FilesComPartnerChannelEntity;
	'partnerChannels.list': {
		/** This page of results. */
		items: Array<FilesComPartnerChannelEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'partnerChannels.update': FilesComPartnerChannelEntity;
	'partnerSiteRequests.approve.create': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'partnerSiteRequests.create': FilesComPartnerSiteRequestEntity;
	'partnerSiteRequests.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'partnerSiteRequests.findByPairingKey.get': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'partnerSiteRequests.list': {
		/** This page of results. */
		items: Array<FilesComPartnerSiteRequestEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'partnerSiteRequests.reject.create': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'partnerSites.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'partners.create': FilesComPartnerEntity;
	'partners.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'partners.get': FilesComPartnerEntity;
	'partners.list': {
		/** This page of results. */
		items: Array<FilesComPartnerEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'partners.update': FilesComPartnerEntity;
	'payments.get': FilesComAccountLineItemEntity;
	'payments.list': {
		/** This page of results. */
		items: Array<FilesComAccountLineItemEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'pendingWorkEvents.get': FilesComPendingWorkEventEntity;
	'pendingWorkEvents.list': {
		/** This page of results. */
		items: Array<FilesComPendingWorkEventEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'permissions.create': FilesComPermissionEntity;
	'permissions.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'permissions.list': {
		/** This page of results. */
		items: Array<FilesComPermissionEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'publicHostingRequestLogs.list': {
		/** This page of results. */
		items: Array<FilesComPublicHostingRequestLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'publicKeys.create': FilesComPublicKeyEntity;
	'publicKeys.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'publicKeys.get': FilesComPublicKeyEntity;
	'publicKeys.list': {
		/** This page of results. */
		items: Array<FilesComPublicKeyEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'publicKeys.update': FilesComPublicKeyEntity;
	'remoteBandwidthSnapshots.list': {
		/** This page of results. */
		items: Array<FilesComRemoteBandwidthSnapshotEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'remoteMountBackends.create': FilesComRemoteMountBackendEntity;
	'remoteMountBackends.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'remoteMountBackends.get': FilesComRemoteMountBackendEntity;
	'remoteMountBackends.list': {
		/** This page of results. */
		items: Array<FilesComRemoteMountBackendEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'remoteMountBackends.resetStatus': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'remoteMountBackends.update': FilesComRemoteMountBackendEntity;
	'remoteServerCredentials.create': FilesComRemoteServerCredentialEntity;
	'remoteServerCredentials.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'remoteServerCredentials.get': FilesComRemoteServerCredentialEntity;
	'remoteServerCredentials.list': {
		/** This page of results. */
		items: Array<FilesComRemoteServerCredentialEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'remoteServerCredentials.update': FilesComRemoteServerCredentialEntity;
	'remoteServers.agentNodes.list': FilesComAgentNodeEntity;
	'remoteServers.agentPushUpdate.create': FilesComAgentPushUpdateEntity;
	'remoteServers.configurationFile.get': FilesComRemoteServerConfigurationFileEntity;
	'remoteServers.create': FilesComRemoteServerEntity;
	'remoteServers.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'remoteServers.get': FilesComRemoteServerEntity;
	'remoteServers.list': {
		/** This page of results. */
		items: Array<FilesComRemoteServerEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'remoteServers.update': FilesComRemoteServerEntity;
	'requests.create': FilesComRequestEntity;
	'requests.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'requests.folders.list': {
		/** This page of results. */
		items: Array<FilesComRequestEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'requests.list': {
		/** This page of results. */
		items: Array<FilesComRequestEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'restores.create': FilesComRestoreEntity;
	'restores.list': {
		/** This page of results. */
		items: Array<FilesComRestoreEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'scheduledExports.create': FilesComScheduledExportEntity;
	'scheduledExports.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'scheduledExports.get': FilesComScheduledExportEntity;
	'scheduledExports.list': {
		/** This page of results. */
		items: Array<FilesComScheduledExportEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'scheduledExports.update': FilesComScheduledExportEntity;
	'schedules.create': FilesComScheduleEntity;
	'schedules.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'schedules.get': FilesComScheduleEntity;
	'schedules.list': {
		/** This page of results. */
		items: Array<FilesComScheduleEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'schedules.update': FilesComScheduleEntity;
	'scimLogs.get': FilesComScimLogEntity;
	'scimLogs.list': {
		/** This page of results. */
		items: Array<FilesComScimLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'secrets.create': FilesComSecretEntity;
	'secrets.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'secrets.get': FilesComSecretEntity;
	'secrets.list': {
		/** This page of results. */
		items: Array<FilesComSecretEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'secrets.update': FilesComSecretEntity;
	'settingsChanges.list': {
		/** This page of results. */
		items: Array<FilesComSettingsChangeEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'sftpActionLogs.list': {
		/** This page of results. */
		items: Array<FilesComSftpActionLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'sftpHostKeys.create': FilesComSftpHostKeyEntity;
	'sftpHostKeys.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'sftpHostKeys.get': FilesComSftpHostKeyEntity;
	'sftpHostKeys.list': {
		/** This page of results. */
		items: Array<FilesComSftpHostKeyEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'sftpHostKeys.update': FilesComSftpHostKeyEntity;
	'shareGroups.create': FilesComShareGroupEntity;
	'shareGroups.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'shareGroups.get': FilesComShareGroupEntity;
	'shareGroups.list': {
		/** This page of results. */
		items: Array<FilesComShareGroupEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'shareGroups.update': FilesComShareGroupEntity;
	'sharedWorkflows.get': FilesComSharedWorkflowEntity;
	'sharedWorkflows.list': {
		/** This page of results. */
		items: Array<FilesComSharedWorkflowEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'sharedWorkflows.runWorkflow.create': FilesComAutomationRunEntity;
	'sharedWorkflows.runs.get': FilesComAutomationRunEntity;
	'siemHttpDestinationEvents.get': FilesComSiemHttpDestinationEventEntity;
	'siemHttpDestinationEvents.list': {
		/** This page of results. */
		items: Array<FilesComSiemHttpDestinationEventEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'siemHttpDestinations.create': FilesComSiemHttpDestinationEntity;
	'siemHttpDestinations.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'siemHttpDestinations.get': FilesComSiemHttpDestinationEntity;
	'siemHttpDestinations.list': {
		/** This page of results. */
		items: Array<FilesComSiemHttpDestinationEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'siemHttpDestinations.sendTestEntry': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'siemHttpDestinations.update': FilesComSiemHttpDestinationEntity;
	'site.extendAutomationMigrationWindow.create': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'site.get': FilesComSiteEntity;
	'site.update': FilesComSiteEntity;
	'site.usage.get': FilesComUsageSnapshotEntity;
	'siteSubdomainRedirects.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'siteSubdomainRedirects.get': FilesComSiteSubdomainRedirectEntity;
	'siteSubdomainRedirects.list': {
		/** This page of results. */
		items: Array<FilesComSiteSubdomainRedirectEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'snapshots.create': FilesComSnapshotEntity;
	'snapshots.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'snapshots.finalize.create': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'snapshots.get': FilesComSnapshotEntity;
	'snapshots.list': {
		/** This page of results. */
		items: Array<FilesComSnapshotEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'snapshots.update': FilesComSnapshotEntity;
	'ssoEvents.get': FilesComSsoEventEntity;
	'ssoEvents.list': {
		/** This page of results. */
		items: Array<FilesComSsoEventEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'ssoStrategies.get': FilesComSsoStrategyEntity;
	'ssoStrategies.list': {
		/** This page of results. */
		items: Array<FilesComSsoStrategyEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'ssoStrategies.sync.create': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'styles.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'styles.get': FilesComStyleEntity;
	'styles.update': FilesComStyleEntity;
	'syncLogs.list': {
		/** This page of results. */
		items: Array<FilesComSyncLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'syncRuns.get': FilesComSyncRunEntity;
	'syncRuns.list': {
		/** This page of results. */
		items: Array<FilesComSyncRunEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'syncs.create': FilesComSyncEntity;
	'syncs.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'syncs.dryRun.create': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'syncs.get': FilesComSyncEntity;
	'syncs.list': {
		/** This page of results. */
		items: Array<FilesComSyncEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'syncs.manualRun': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'syncs.update': FilesComSyncEntity;
	'usageDailySnapshots.list': {
		/** This page of results. */
		items: Array<FilesComUsageDailySnapshotEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'usageSnapshots.list': {
		/** This page of results. */
		items: Array<FilesComUsageSnapshotEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userAdditionalEmailRecipients.create': FilesComUserAdditionalEmailRecipientEntity;
	'userAdditionalEmailRecipients.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'userAdditionalEmailRecipients.get': FilesComUserAdditionalEmailRecipientEntity;
	'userAdditionalEmailRecipients.list': {
		/** This page of results. */
		items: Array<FilesComUserAdditionalEmailRecipientEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userAdditionalEmailRecipients.update': FilesComUserAdditionalEmailRecipientEntity;
	'userCipherUses.list': {
		/** This page of results. */
		items: Array<FilesComUserCipherUseEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userLifecycleRules.create': FilesComUserLifecycleRuleEntity;
	'userLifecycleRules.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'userLifecycleRules.get': FilesComUserLifecycleRuleEntity;
	'userLifecycleRules.list': {
		/** This page of results. */
		items: Array<FilesComUserLifecycleRuleEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userLifecycleRules.update': FilesComUserLifecycleRuleEntity;
	'userRequests.create': FilesComUserRequestEntity;
	'userRequests.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'userRequests.get': FilesComUserRequestEntity;
	'userRequests.list': {
		/** This page of results. */
		items: Array<FilesComUserRequestEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userSecurityEvents.get': FilesComUserSecurityEventEntity;
	'userSecurityEvents.list': {
		/** This page of results. */
		items: Array<FilesComUserSecurityEventEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'userSftpClientUses.list': {
		/** This page of results. */
		items: Array<FilesComUserSftpClientUseEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'users.create': FilesComUserEntity;
	'users.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'users.get': FilesComUserEntity;
	'users.list': {
		/** This page of results. */
		items: Array<FilesComUserEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'users.resendWelcomeEmail': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'users.resetTwoFactor': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'users.unlock.create': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'users.update': FilesComUserEntity;
	'webDavActionLogs.list': {
		/** This page of results. */
		items: Array<FilesComWebDavActionLogEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'webhookTests.create': FilesComWebhookTestEntity;
	'workspaces.create': FilesComWorkspaceEntity;
	'workspaces.delete': {
		/** Files.com accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.get': FilesComWorkspaceEntity;
	'workspaces.list': {
		/** This page of results. */
		items: Array<FilesComWorkspaceEntity>;
		/** Pass as cursor to read the next page; null on the last page. */
		nextCursor: string | null;
	};
	'workspaces.update': FilesComWorkspaceEntity;
};
