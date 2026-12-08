// Generated from Looker's OpenAPI spec (https://github.com/looker-open-source/sdk-codegen/blob/main/spec/Looker.4.0.oas.json,
// fetched 2026-12-08); looker-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileInput, FileOutput } from 'corsair/http';

export type LookerJsonValue =
	| null
	| boolean
	| number
	| string
	| LookerJsonValue[]
	| { [key: string]: LookerJsonValue | undefined };

export const LOOKER_OPERATION_IDS = [
	'agents.create',
	'agents.delete',
	'agents.get',
	'agents.lookml.get',
	'agents.search',
	'agents.update',
	'alertNotifications.list',
	'alertNotifications.update',
	'alerts.create',
	'alerts.delete',
	'alerts.enqueue',
	'alerts.follow',
	'alerts.get',
	'alerts.search',
	'alerts.unfollow',
	'alerts.updateAlert',
	'alerts.updateAlertField',
	'apiSpec.get',
	'artifact.delete',
	'artifact.list',
	'artifact.namespaces.list',
	'artifact.purge.deleteAll',
	'artifact.search',
	'artifact.usage.get',
	'artifact.value.get',
	'artifacts.update',
	'boardItems.create',
	'boardItems.delete',
	'boardItems.get',
	'boardItems.list',
	'boardItems.update',
	'boardSections.create',
	'boardSections.delete',
	'boardSections.get',
	'boardSections.list',
	'boardSections.update',
	'boards.create',
	'boards.delete',
	'boards.get',
	'boards.list',
	'boards.search',
	'boards.update',
	'cloudStorage.get',
	'cloudStorage.update',
	'colorCollections.active.get',
	'colorCollections.create',
	'colorCollections.custom.list',
	'colorCollections.default.get',
	'colorCollections.default.update',
	'colorCollections.delete',
	'colorCollections.get',
	'colorCollections.list',
	'colorCollections.standard.list',
	'colorCollections.update',
	'connections.columns.list',
	'connections.connectionOverride.delete',
	'connections.costEstimate.create',
	'connections.create',
	'connections.databases.list',
	'connections.delete',
	'connections.features.get',
	'connections.get',
	'connections.list',
	'connections.schemas.list',
	'connections.searchColumns.list',
	'connections.tables.list',
	'connections.test.updateTestConnection',
	'connections.test.updateTestConnectionConfig',
	'connections.update',
	'content.search',
	'contentFavorite.create',
	'contentFavorite.delete',
	'contentFavorite.get',
	'contentFavorite.search',
	'contentMetadata.get',
	'contentMetadata.list',
	'contentMetadata.update',
	'contentMetadataAccess.create',
	'contentMetadataAccess.delete',
	'contentMetadataAccess.list',
	'contentMetadataAccess.update',
	'contentSummary.list',
	'contentThumbnail.get',
	'contentValidation.get',
	'contentView.search',
	'conversationalAnalytics.chat.create',
	'conversations.create',
	'conversations.delete',
	'conversations.get',
	'conversations.messages.create',
	'conversations.messages.delete',
	'conversations.messages.get',
	'conversations.messages.list',
	'conversations.messages.update',
	'conversations.messagesResponses.list',
	'conversations.search',
	'conversations.update',
	'credentialsEmail.search',
	'customWelcomeEmailTest.update',
	'dashboardElements.create',
	'dashboardElements.delete',
	'dashboardElements.get',
	'dashboardElements.search',
	'dashboardElements.update',
	'dashboardFilterState.bookmark.delete',
	'dashboardFilterState.create',
	'dashboardFilterState.get',
	'dashboardFilters.create',
	'dashboardFilters.delete',
	'dashboardFilters.get',
	'dashboardFilters.update',
	'dashboardLayoutComponents.get',
	'dashboardLayoutComponents.update',
	'dashboardLayouts.create',
	'dashboardLayouts.dashboardLayoutComponents.list',
	'dashboardLayouts.delete',
	'dashboardLayouts.get',
	'dashboardLayouts.update',
	'dashboards.aggregateTableLookml.get',
	'dashboards.certification.update',
	'dashboards.copy',
	'dashboards.create',
	'dashboards.dashboardElements.list',
	'dashboards.dashboardFilters.list',
	'dashboards.dashboardLayouts.list',
	'dashboards.delete',
	'dashboards.fromLookml.create',
	'dashboards.get',
	'dashboards.images.get',
	'dashboards.import',
	'dashboards.list',
	'dashboards.lookml.get',
	'dashboards.lookml.import',
	'dashboards.lookml.search',
	'dashboards.lookmlCertification.update',
	'dashboards.move',
	'dashboards.search',
	'dashboards.sync.update',
	'dashboards.update',
	'dataActions.create',
	'dataActions.form.create',
	'datagroups.get',
	'datagroups.list',
	'datagroups.update',
	'derivedTable.graphModel.get',
	'derivedTable.graphView.get',
	'derivedTable.start.get',
	'derivedTable.status.get',
	'derivedTable.stop.get',
	'dialectInfo.list',
	'digestEmailSend.create',
	'digestEmailsEnabled.get',
	'digestEmailsEnabled.update',
	'embed.cookielessSession.delete',
	'embed.cookielessSessionAcquire.create',
	'embed.cookielessSessionGenerateTokens.update',
	'embed.sso.validate',
	'embed.ssoUrl.create',
	'embed.tokenUrlMe.create',
	'embedConfig.secrets.create',
	'embedConfig.secrets.delete',
	'externalOauthApplications.create',
	'externalOauthApplications.delete',
	'externalOauthApplications.list',
	'externalOauthApplications.update',
	'externalOauthApplications.userState.create',
	'fetchAndParseSamlIdpMetadata.create',
	'folders.ancestors.list',
	'folders.children.list',
	'folders.children.search',
	'folders.create',
	'folders.dashboards.list',
	'folders.delete',
	'folders.get',
	'folders.list',
	'folders.looks.list',
	'folders.parent.get',
	'folders.search',
	'folders.update',
	'goldenQueries.create',
	'goldenQueries.delete',
	'goldenQueries.update',
	'groups.attributeValues.delete',
	'groups.attributeValues.update',
	'groups.create',
	'groups.delete',
	'groups.get',
	'groups.groups.create',
	'groups.groups.delete',
	'groups.groups.list',
	'groups.list',
	'groups.search',
	'groups.searchWithHierarchy.search',
	'groups.searchWithRoles.search',
	'groups.update',
	'groups.users.create',
	'groups.users.delete',
	'groups.users.list',
	'integrationHubs.acceptLegalAgreement.create',
	'integrationHubs.create',
	'integrationHubs.delete',
	'integrationHubs.get',
	'integrationHubs.health.get',
	'integrationHubs.list',
	'integrationHubs.update',
	'integrations.form.create',
	'integrations.get',
	'integrations.list',
	'integrations.test.create',
	'integrations.update',
	'internal.kdaAnalyze.run',
	'internalHelpResources.update',
	'internalHelpResourcesContent.get',
	'internalHelpResourcesContent.update',
	'internalHelpResourcesEnabled.get',
	'ldapConfig.get',
	'ldapConfig.testAuth.update',
	'ldapConfig.testConnection.update',
	'ldapConfig.testUserAuth.update',
	'ldapConfig.testUserInfo.update',
	'ldapConfig.update',
	'legacyFeatures.get',
	'legacyFeatures.list',
	'legacyFeatures.update',
	'locales.list',
	'login.create',
	'lookmlModels.create',
	'lookmlModels.delete',
	'lookmlModels.explores.get',
	'lookmlModels.get',
	'lookmlModels.list',
	'lookmlModels.update',
	'looks.certification.update',
	'looks.copy',
	'looks.create',
	'looks.delete',
	'looks.get',
	'looks.list',
	'looks.move',
	'looks.run',
	'looks.search',
	'looks.update',
	'mergeQueries.create',
	'mergeQueries.get',
	'mobile.device.create',
	'mobile.device.delete',
	'mobile.device.update',
	'mobile.settings.get',
	'modelSets.create',
	'modelSets.delete',
	'modelSets.get',
	'modelSets.list',
	'modelSets.search',
	'modelSets.update',
	'models.get',
	'models.viewsFieldsSuggestions.get',
	'oauthClientApps.create',
	'oauthClientApps.delete',
	'oauthClientApps.get',
	'oauthClientApps.list',
	'oauthClientApps.tokens.delete',
	'oauthClientApps.update',
	'oauthClientApps.users.create',
	'oauthClientApps.users.delete',
	'oidcConfig.get',
	'oidcConfig.update',
	'oidcTestConfigs.create',
	'oidcTestConfigs.delete',
	'oidcTestConfigs.get',
	'parseSamlIdpMetadata.create',
	'passwordConfig.forcePasswordResetAtNextLoginForAllUsers.update',
	'passwordConfig.get',
	'passwordConfig.update',
	'permissionSets.create',
	'permissionSets.delete',
	'permissionSets.get',
	'permissionSets.list',
	'permissionSets.search',
	'permissionSets.update',
	'permissions.list',
	'primaryHomepageSections.list',
	'projects.asyncDeployRefToProduction.create',
	'projects.continuousIntegrationRuns.cancel',
	'projects.continuousIntegrationRuns.create',
	'projects.continuousIntegrationRuns.get',
	'projects.continuousIntegrationRuns.search',
	'projects.continuousIntegrationRunsDuplicate.create',
	'projects.continuousIntegrationSuites.create',
	'projects.continuousIntegrationSuites.delete',
	'projects.continuousIntegrationSuites.get',
	'projects.continuousIntegrationSuites.list',
	'projects.continuousIntegrationSuites.update',
	'projects.create',
	'projects.credential.delete',
	'projects.credential.update',
	'projects.credentials.list',
	'projects.currentWorkspace.get',
	'projects.deployRefToProduction.deploy',
	'projects.deployStatus.get',
	'projects.deployToProduction.deploy',
	'projects.files.list',
	'projects.filesFile.get',
	'projects.get',
	'projects.getValidation',
	'projects.gitBranch.create',
	'projects.gitBranch.delete',
	'projects.gitBranch.getFindGitBranch',
	'projects.gitBranch.getGitBranch',
	'projects.gitBranch.update',
	'projects.gitBranches.list',
	'projects.gitConnectionTests.list',
	'projects.gitConnectionTests.run',
	'projects.gitDeployKey.create',
	'projects.gitDeployKey.get',
	'projects.list',
	'projects.lookmlTests.list',
	'projects.lookmlTests.run',
	'projects.manifest.get',
	'projects.manifestLockAll.create',
	'projects.pullFromProduction.create',
	'projects.pullFromRemote.create',
	'projects.resetToProduction.reset',
	'projects.resetToRemote.reset',
	'projects.tag.create',
	'projects.update',
	'projects.validate',
	'publicEgressIpAddresses.get',
	'queries.create',
	'queries.get',
	'queries.modelsViews.run',
	'queries.runInlineQuery',
	'queries.runQuery',
	'queries.slug.get',
	'queryTasks.create',
	'queryTasks.get',
	'queryTasks.multiResults.get',
	'queryTasks.results.get',
	'renderTasks.dashboardElements.create',
	'renderTasks.dashboards.create',
	'renderTasks.get',
	'renderTasks.looks.create',
	'renderTasks.queries.create',
	'renderTasks.results.get',
	'reports.search',
	'roles.create',
	'roles.delete',
	'roles.get',
	'roles.groups.list',
	'roles.groups.update',
	'roles.list',
	'roles.search',
	'roles.searchWithUserCount.search',
	'roles.update',
	'roles.users.list',
	'roles.users.update',
	'runningQueries.delete',
	'runningQueries.list',
	'samlConfig.get',
	'samlConfig.update',
	'samlTestConfigs.create',
	'samlTestConfigs.delete',
	'samlTestConfigs.get',
	'scheduledPlans.create',
	'scheduledPlans.dashboard.get',
	'scheduledPlans.delete',
	'scheduledPlans.get',
	'scheduledPlans.list',
	'scheduledPlans.look.get',
	'scheduledPlans.lookmlDashboard.get',
	'scheduledPlans.runOnce.createScheduledPlanRunOnce',
	'scheduledPlans.runOnce.createScheduledPlanRunOnceById',
	'scheduledPlans.search',
	'scheduledPlans.space.get',
	'scheduledPlans.update',
	'selfServiceModels.allowedConnections.list',
	'selfServiceModels.certification.update',
	'selfServiceModels.lookml.get',
	'selfServiceModels.upload.create',
	'session.get',
	'session.update',
	'sessionConfig.get',
	'sessionConfig.update',
	'setting.get',
	'setting.update',
	'smtpSettings.create',
	'smtpStatus.get',
	'sqlInterfaceQueries.create',
	'sqlInterfaceQueries.metadata.get',
	'sqlInterfaceQueries.run',
	'sqlQueries.create',
	'sqlQueries.get',
	'sqlQueries.run',
	'sshPublicKey.get',
	'sshServer.delete',
	'sshServer.get',
	'sshServer.test.get',
	'sshServer.update',
	'sshServers.create',
	'sshServers.list',
	'sshTunnel.delete',
	'sshTunnel.get',
	'sshTunnel.test.get',
	'sshTunnel.update',
	'sshTunnels.create',
	'sshTunnels.list',
	'supportAccess.allowlist.create',
	'supportAccess.allowlist.delete',
	'supportAccess.allowlist.list',
	'supportAccess.disable.update',
	'supportAccess.enable.update',
	'supportAccess.status.get',
	'themes.active.list',
	'themes.create',
	'themes.defaultTheme.get',
	'themes.defaultTheme.update',
	'themes.delete',
	'themes.get',
	'themes.list',
	'themes.search',
	'themes.themeOrDefault.get',
	'themes.update',
	'themes.validate',
	'timezones.list',
	'userAttributes.create',
	'userAttributes.delete',
	'userAttributes.get',
	'userAttributes.groupValues.create',
	'userAttributes.groupValues.list',
	'userAttributes.list',
	'userAttributes.update',
	'userDbConnections.delete',
	'userDbConnections.list',
	'userDbConnections.update',
	'userLoginLockout.delete',
	'userLoginLockouts.list',
	'userLoginLockouts.search',
	'users.attributeValues.delete',
	'users.attributeValues.list',
	'users.attributeValues.update',
	'users.create',
	'users.credential.get',
	'users.credentialsApi3.create',
	'users.credentialsApi3.delete',
	'users.credentialsApi3.get',
	'users.credentialsApi3.list',
	'users.credentialsApi3.update',
	'users.credentialsEmail.create',
	'users.credentialsEmail.delete',
	'users.credentialsEmail.get',
	'users.credentialsEmail.update',
	'users.credentialsEmailPasswordReset.create',
	'users.credentialsEmailSendPasswordReset.create',
	'users.credentialsEmbed.delete',
	'users.credentialsEmbed.get',
	'users.credentialsEmbed.list',
	'users.credentialsGoogle.delete',
	'users.credentialsGoogle.get',
	'users.credentialsLdap.delete',
	'users.credentialsLdap.get',
	'users.credentialsLookerOpenid.delete',
	'users.credentialsLookerOpenid.get',
	'users.credentialsOidc.delete',
	'users.credentialsOidc.get',
	'users.credentialsSaml.delete',
	'users.credentialsSaml.get',
	'users.credentialsTotp.create',
	'users.credentialsTotp.delete',
	'users.credentialsTotp.get',
	'users.delete',
	'users.embedUser.create',
	'users.get',
	'users.list',
	'users.me',
	'users.roles.list',
	'users.roles.update',
	'users.search',
	'users.searchNames.search',
	'users.serviceAccounts.create',
	'users.serviceAccounts.delete',
	'users.serviceAccounts.update',
	'users.sessions.delete',
	'users.sessions.get',
	'users.sessions.list',
	'users.update',
	'users.updateEmails.create',
	'versions.get',
	'workforceConfig.get',
	'workforceConfig.update',
	'workforceTestConfigs.create',
	'workforceTestConfigs.delete',
	'workforceTestConfigs.get',
	'workspaces.get',
	'workspaces.list',
] as const;

export type LookerOperationId = (typeof LOOKER_OPERATION_IDS)[number];

export type LookerAgentInput = {
	/** User that created the Agent */
	created_by_user_id?: string;
	/** Agent name */
	name?: string;
	/** Agent description */
	description?: string;
	/** The category of the agent (e.g., dashboard, conversation) */
	category?: string | null;
	/** Agent sources */
	sources?: Array<LookerSourceInput>;
	/** Dashboard ID associated with the agent (UDD numeric or slug ID, or model::dashboard LookML dashboard ID) */
	dashboard_id?: string | null;
	/** LookML project name associated with the dashboard, used to disambiguate LookML dashboards across projects */
	project_name?: string | null;
	/** IDs of golden queries linked to the agent */
	golden_query_ids?: Array<number> | null;
	context?: LookerContextInput;
	/** Is Agent soft deleted */
	deleted?: boolean;
	/** Enables Code Interpreter for this Agent */
	code_interpreter?: boolean;
	workflow_params?: LookerWorkflowParamsInput;
};

export type LookerAlertAppliedDashboardFilterInput = {
	/** Field Title. Refer to `DashboardFilter.title` in [DashboardFilter](#!/types/DashboardFilter). Example `Name` */
	filter_title: string | null;
	/** Field Name. Refer to `DashboardFilter.dimension` in [DashboardFilter](#!/types/DashboardFilter). Example `distribution_centers.name` */
	field_name: string;
	/** Field Value. [Filter Expressions](https://docs.cloud.google.com/looker/docs/reference/filter-expressions). Example `Los Angeles CA` */
	filter_value: string;
};

export type LookerAlertConditionStateInput = {
	/** (Write-Only) The second latest time string the alert has seen. */
	previous_time_series_id?: string | null;
	/** (Write-Only) Latest time string the alert has seen. */
	latest_time_series_id?: string | null;
};

export type LookerAlertDestinationInput = {
	/** Type of destination that the alert will be sent to Valid values are: "EMAIL", "ACTION_HUB". */
	destination_type: 'EMAIL' | 'ACTION_HUB';
	/** Email address for the 'email' type */
	email_address?: string | null;
	/** Action hub integration id for the 'action_hub' type. [Integration](#!/types/Integration) */
	action_hub_integration_id?: string | null;
	/** Action hub form params json for the 'action_hub' type [IntegrationParam](#!/types/IntegrationParam) */
	action_hub_form_params_json?: string | null;
};

export type LookerAlertFieldInput = {
	/** Field's title. Usually auto-generated to reflect field name and its filters */
	title: string;
	/** Field's name. Has the format `<view>.<field>` Refer to [docs](https://docs.cloud.google.com/looker/docs/sharing-and-publishing/creating-alerts) for more details */
	name: string;
	/** (Optional / Advance Use) List of fields filter. This further restricts the alert to certain dashboard element's field values. This can be used on top of dashboard filters `applied_dashboard_filters`. To keep thing simple, it's suggested to just use dashboard filters. Example: `{ 'title': '12… */
	filter?: Array<LookerAlertFieldFilterInput> | null;
};

export type LookerAlertFieldFilterInput = {
	/** Field Name. Has format `<view>.<field>` */
	field_name: string;
	/** Field Value. Depends on the type of field - numeric or string. For [location](https://docs.cloud.google.com/looker/docs/reference/field-reference/dimension-type-reference#location) type, it's a list of floats. Example `[1.0, 56.0]` */
	field_value: LookerJsonValue;
	/** Filter Value. Usually null except for [location](https://docs.cloud.google.com/looker/docs/reference/field-reference/dimension-type-reference#location) type. It'll be a string of lat,long ie `'1.0,56.0'` */
	filter_value?: string | null;
};

export type LookerCertificationInput = {
	/** Certification status: "certified" or "revoked" Valid values are: "certified", "revoked". */
	certification_status?: 'certified' | 'revoked' | null;
	/** Certification notes */
	notes?: string | null;
};

export type LookerColorStopInput = {
	/** CSS color string */
	color?: string;
	/** Offset in continuous palette (0 to 100) */
	offset?: number;
};

export type LookerContextInput = {
	/** Agent instructions */
	instructions?: string;
	/** Show analytical details in preview */
	show_analytical_details?: boolean | null;
	/** Show debug info in preview */
	show_debug?: boolean | null;
};

export type LookerContinuousPaletteInput = {
	/** Label for palette */
	label?: string | null;
	/** Type of palette */
	type?: string;
	/** Array of ColorStops in the palette */
	stops?: Array<LookerColorStopInput>;
};

export type LookerCredentialsEmailInput = {
	/** EMail address used for user login */
	email?: string | null;
	/** Force the user to change their password upon their next login */
	forced_password_reset_at_next_login?: boolean;
};

export type LookerCredentialsGoogleInput = Record<string, LookerJsonValue>;

export type LookerCredentialsLDAPInput = Record<string, LookerJsonValue>;

export type LookerCredentialsLookerOpenidInput = Record<
	string,
	LookerJsonValue
>;

export type LookerCredentialsOIDCInput = Record<string, LookerJsonValue>;

export type LookerCredentialsSamlInput = Record<string, LookerJsonValue>;

export type LookerCredentialsTotpInput = Record<string, LookerJsonValue>;

export type LookerCredentialsWorkforceInput = Record<string, LookerJsonValue>;

export type LookerCustomWelcomeEmailInput = {
	/** If true, custom email content will replace the default body of welcome emails */
	enabled?: boolean;
	/** The HTML to use as custom content for welcome emails. Script elements and other potentially dangerous markup will be removed. */
	content?: string | null;
	/** The text to appear in the email subject line. Only available with a whitelabel license and whitelabel_configuration.advanced_custom_welcome_email enabled. */
	subject?: string | null;
	/** The text to appear in the header line of the email body. Only available with a whitelabel license and whitelabel_configuration.advanced_custom_welcome_email enabled. */
	header?: string | null;
};

export type LookerDBConnectionOverrideInput = {
	/** Context in which to override (`pdt` is the only allowed value) */
	context?: string;
	/** Host name/address of server */
	host?: string | null;
	/** Host name/address of server (same as host) */
	pdt_host?: string | null;
	/** Port number on server */
	port?: string | null;
	/** Port number on server (same as port) */
	pdt_port?: string | null;
	/** Username for server authentication */
	username?: string | null;
	/** Username for server authentication (same as username) */
	pdt_username?: string | null;
	/** (Write-Only) Password for server authentication */
	password?: string | null;
	/** (Write-Only) Password for server authentication (same as password) */
	pdt_password?: string | null;
	/** (Write-Only) Base64 encoded Certificate body for server authentication (when appropriate for dialect). */
	certificate?: string | null;
	/** (Write-Only) Base64 encoded Certificate body for server authentication (when appropriate for dialect) (same as certificate). */
	pdt_certificate?: string | null;
	/** (Write-Only) Certificate keyfile type - .json or .p12 */
	file_type?: string | null;
	/** (Write-Only) Certificate keyfile type - .json or .p12 (same as file_type) */
	pdt_file_type?: string | null;
	/** Database name */
	database?: string | null;
	/** Database name (same as database) */
	pdt_database?: string | null;
	/** Schema name */
	schema?: string | null;
	/** Schema name (same as schema) */
	pdt_schema?: string | null;
	/** Additional params to add to JDBC connection string */
	jdbc_additional_params?: string | null;
	/** Additional params to add to JDBC connection string (same as jdbc_additional_params) */
	pdt_jdbc_additional_params?: string | null;
	/** SQL statements (semicolon separated) to issue after connecting to the database. Requires `custom_after_connect_statements` license feature */
	after_connect_statements?: string | null;
	/** SQL statements (semicolon separated) to issue after connecting to the database. Requires `custom_after_connect_statements` license feature (same as after_connect_statements) */
	pdt_after_connect_statements?: string | null;
	/** Service name used for connections with TNS enabled */
	pdt_service_name?: string | null;
};

export type LookerDBConnectionServiceAccountRuleInput = {
	/** Looker group ID associated with this rule (nil for default rule) */
	group_id?: string | null;
	/** Whether this rule is the default fallback rule for the connection */
	is_default?: boolean;
	/** Evaluation priority order for the rule (lower numbers evaluated first) */
	priority?: number | null;
	/** Type of credential (e.g. GCP_SERVICE_ACCOUNT_KEY_JSON) */
	credential_type?: string | null;
	/** (Write-Only) Base64 or raw JSON service account key for authentication */
	certificate?: string | null;
};

export type LookerDashboardAppearanceInput = {
	/** Page margin (side) width */
	page_side_margins?: number | null;
	/** Background color for the dashboard */
	page_background_color?: string | null;
	/** Title alignment on dashboard tiles */
	tile_title_alignment?: string | null;
	/** Space between tiles */
	tile_space_between?: number | null;
	/** Background color for tiles */
	tile_background_color?: string | null;
	/** Tile shadow on/off */
	tile_shadow?: boolean | null;
	/** Key color */
	key_color?: string | null;
	/** Whether to modernize visualizations on this dashboard */
	modern_vis2026?: boolean | null;
	/** Toggle to show dashboard header. Defaults to true. */
	show_dashboard_header?: boolean | null;
	/** Toggle to show dashboard title. Defaults to true. */
	show_title?: boolean | null;
	/** Toggle to show filters bar. Defaults to true. */
	show_filters_bar?: boolean | null;
	/** Toggle to show filters toggle button. Defaults to true. */
	show_filters_toggle?: boolean | null;
	/** Toggle to show reload data icon/button. Defaults to true. */
	show_reload_data_icon?: boolean | null;
	/** Toggle to show dashboard actions menu. Defaults to true. */
	show_dashboard_menu?: boolean | null;
	/** Toggle to show last updated indicator. Defaults to true. */
	show_last_updated_indicator?: boolean | null;
	/** Background image opacity (0.0 to 1.0) */
	background_opacity?: number | null;
};

export type LookerDashboardBaseInput = {
	model?: LookerLookModelInput;
	folder?: LookerFolderBaseInput;
	certification_metadata?: LookerCertificationInput;
};

export type LookerDashboardDownloadSettingsInput = {
	/** Format option */
	format_option?: string | null;
	/** Value option */
	value_options?: string | null;
	/** Result option */
	result_options?: string | null;
	/** Limit option */
	limit_options?: string | null;
	/** Rows limit */
	rows_limit?: number | null;
	/** Columns limit */
	columns_limit?: number | null;
	/** Append Excel metadata */
	append_excel_metadata?: boolean | null;
	/** Include filter context in PNG downloads */
	include_filters?: boolean | null;
};

export type LookerDialectInput = Record<string, LookerJsonValue>;

export type LookerDiscretePaletteInput = {
	/** Label for palette */
	label?: string | null;
	/** Type of palette */
	type?: string;
	/** Array of colors in the palette */
	colors?: Array<string>;
};

export type LookerEmbedConfigInput = {
	/** List of domains to allow for embedding */
	domain_allowlist?: Array<string> | null;
	/** List of base urls to allow for alert/schedule */
	alert_url_allowlist?: Array<string> | null;
	/** Owner of who defines the alert/schedule params on the base url */
	alert_url_param_owner?: string | null;
	/** Label for the alert/schedule url */
	alert_url_label?: string | null;
	/** Is SSO embedding enabled for this Looker */
	sso_auth_enabled?: boolean;
	/** Is Cookieless embedding enabled for this Looker */
	embed_cookieless_v2?: boolean;
	/** Is embed content navigation enabled for this looker */
	embed_content_navigation?: boolean;
	/** Is embed content management enabled for this Looker */
	embed_content_management?: boolean;
	/** When true, filter information is shown on embedded dashboard tiles */
	embed_show_tile_filter_information?: boolean;
	/** When true, prohibits the use of Looker login pages in non-Looker iframes. When false, Looker login pages may be used in non-Looker hosted iframes. */
	strict_sameorigin_for_login?: boolean;
	/** When true, filters are enabled on embedded Looks */
	look_filters?: boolean;
	/** When true, removes navigation to Looks from embedded dashboards and explores. */
	hide_look_navigation?: boolean;
};

export type LookerFolderBaseInput = {
	/** Unique Name */
	name: string;
	/** Id of Parent. If the parent id is null, this is a root-level entry */
	parent_id?: string | null;
};

export type LookerInstanceConfigInput = Record<string, LookerJsonValue>;

export type LookerIntegrationParamInput = {
	/** Name of the parameter. */
	name?: string | null;
	/** The current value of the parameter. Always null if the value is sensitive. When writing, null values will be ignored. Set the value to an empty string to clear it. */
	value?: string | null;
	/** When present, the param's value comes from this user attribute instead of the 'value' parameter. Set to null to use the 'value'. */
	user_attribute_name?: string | null;
};

export type LookerKdaDataSourceInput = {
	query_id?: string | null;
	model_name?: string | null;
	explore_name?: string | null;
};

export type LookerLDAPGroupWriteInput = {
	/** Unique Id */
	id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in LDAP */
	name?: string | null;
	/** Looker Role Ids */
	role_ids?: Array<string> | null;
};

export type LookerLDAPUserAttributeWriteInput = {
	/** Name of User Attribute in LDAP */
	name?: string | null;
	/** Required to be in LDAP assertion for login to be allowed to succeed */
	required?: boolean;
	/** Looker User Attribute Ids */
	user_attribute_ids?: Array<string> | null;
};

export type LookerLookBasicInput = {
	/** User Id */
	user_id?: string | null;
	certification_metadata?: LookerCertificationInput;
};

export type LookerLookModelInput = Record<string, LookerJsonValue>;

export type LookerLookWithQueryInput = {
	/** Look Title */
	title?: string | null;
	/** User Id */
	user_id?: string | null;
	certification_metadata?: LookerCertificationInput;
	/** Whether or not a look is 'soft' deleted. */
	deleted?: boolean;
	/** Description */
	description?: string | null;
	/** auto-run query when Look viewed */
	is_run_on_load?: boolean;
	model?: LookerLookModelInput;
	/** Is Public */
	public?: boolean;
	/** Query Id */
	query_id?: string | null;
	folder?: LookerFolderBaseInput;
	/** Folder Id */
	folder_id?: string | null;
	query?: LookerQueryInput;
};

export type LookerMarketplaceAutomationInput = {
	/** Whether marketplace auto installation is enabled */
	install_enabled?: boolean;
	/** Whether marketplace auto update is enabled for looker extensions */
	update_looker_enabled?: boolean;
	/** Whether marketplace auto update is enabled for third party extensions */
	update_third_party_enabled?: boolean;
};

export type LookerMcpToolSettingInput = {
	/** Is this tool enabled */
	enabled?: boolean;
};

export type LookerMcpToolsInput = {
	/** Enable all MCP tools */
	enable_all?: boolean;
	add_dashboard_element?: LookerMcpToolSettingInput;
	add_dashboard_filter?: LookerMcpToolSettingInput;
	create_dashboard_layout?: LookerMcpToolSettingInput;
	create_git_branch?: LookerMcpToolSettingInput;
	create_project_file?: LookerMcpToolSettingInput;
	delete_git_branch?: LookerMcpToolSettingInput;
	delete_project_file?: LookerMcpToolSettingInput;
	dev_mode?: LookerMcpToolSettingInput;
	generate_embed_url?: LookerMcpToolSettingInput;
	get_connection_databases?: LookerMcpToolSettingInput;
	get_connection_schemas?: LookerMcpToolSettingInput;
	get_connection_table_columns?: LookerMcpToolSettingInput;
	get_connection_tables?: LookerMcpToolSettingInput;
	get_connections?: LookerMcpToolSettingInput;
	get_dashboard?: LookerMcpToolSettingInput;
	get_dashboards?: LookerMcpToolSettingInput;
	get_dimensions?: LookerMcpToolSettingInput;
	get_explore?: LookerMcpToolSettingInput;
	get_explores?: LookerMcpToolSettingInput;
	get_field_value_suggestions?: LookerMcpToolSettingInput;
	get_filters?: LookerMcpToolSettingInput;
	get_git_branch?: LookerMcpToolSettingInput;
	get_looks?: LookerMcpToolSettingInput;
	get_measures?: LookerMcpToolSettingInput;
	get_models?: LookerMcpToolSettingInput;
	get_parameters?: LookerMcpToolSettingInput;
	get_project_file?: LookerMcpToolSettingInput;
	get_project_files?: LookerMcpToolSettingInput;
	get_projects?: LookerMcpToolSettingInput;
	health_analyze?: LookerMcpToolSettingInput;
	health_pulse?: LookerMcpToolSettingInput;
	health_vacuum?: LookerMcpToolSettingInput;
	list_git_branches?: LookerMcpToolSettingInput;
	make_dashboard?: LookerMcpToolSettingInput;
	make_look?: LookerMcpToolSettingInput;
	query?: LookerMcpToolSettingInput;
	query_sql?: LookerMcpToolSettingInput;
	query_url?: LookerMcpToolSettingInput;
	run_dashboard?: LookerMcpToolSettingInput;
	run_look?: LookerMcpToolSettingInput;
	switch_git_branch?: LookerMcpToolSettingInput;
	update_dashboard_element?: LookerMcpToolSettingInput;
	update_dashboard_layout_component?: LookerMcpToolSettingInput;
	update_project_file?: LookerMcpToolSettingInput;
	validate_project?: LookerMcpToolSettingInput;
	get_project_directories?: LookerMcpToolSettingInput;
	create_project_directory?: LookerMcpToolSettingInput;
	delete_project_directory?: LookerMcpToolSettingInput;
	get_lookml_tests?: LookerMcpToolSettingInput;
	run_lookml_tests?: LookerMcpToolSettingInput;
	create_view_from_table?: LookerMcpToolSettingInput;
	render_visualization?: LookerMcpToolSettingInput;
	render_dashboard?: LookerMcpToolSettingInput;
};

export type LookerMergeFieldsInput = {
	/** Field name to map onto in the merged results */
	field_name?: string | null;
	/** Field name from the source query */
	source_field_name?: string | null;
};

export type LookerMergeQuerySourceQueryInput = {
	/** An array defining which fields of the source query are mapped onto fields of the merge query */
	merge_fields?: Array<LookerMergeFieldsInput> | null;
	/** Display name */
	name?: string | null;
	/** Id of the query to merge */
	query_id?: string | null;
	/** Slug of the query to merge */
	query_slug?: string | null;
};

export type LookerModelSetInput = {
	models?: Array<string> | null;
	/** Name of ModelSet */
	name?: string | null;
};

export type LookerOIDCGroupWriteInput = {
	/** Unique Id */
	id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in OIDC */
	name?: string | null;
	/** Looker Role Ids */
	role_ids?: Array<string> | null;
};

export type LookerOIDCUserAttributeWriteInput = {
	/** Name of User Attribute in OIDC */
	name?: string | null;
	/** Required to be in OIDC assertion for login to be allowed to succeed */
	required?: boolean;
	/** Looker User Attribute Ids */
	user_attribute_ids?: Array<string> | null;
};

export type LookerPermissionSetInput = {
	/** Name of PermissionSet */
	name?: string | null;
	permissions?: Array<string> | null;
};

export type LookerPrivatelabelConfigurationInput = {
	/** Customer logo image. Expected base64 encoded data (write-only) */
	logo_file?: string | null;
	/** Custom favicon image. Expected base64 encoded data (write-only) */
	favicon_file?: string | null;
	/** Default page title */
	default_title?: string | null;
	/** Boolean to toggle showing help menus */
	show_help_menu?: boolean;
	/** Boolean to toggle showing docs */
	show_docs?: boolean;
	/** Boolean to toggle showing email subscription options. */
	show_email_sub_options?: boolean;
	/** Boolean to toggle mentions of Looker in emails */
	allow_looker_mentions?: boolean;
	/** Boolean to toggle links to Looker in emails */
	allow_looker_links?: boolean;
	/** Allow subject line and email heading customization in customized emails” */
	custom_welcome_email_advanced?: boolean;
	/** Remove the word Looker from appearing in the account setup page */
	setup_mentions?: boolean;
	/** Remove Looker logo from Alerts */
	alerts_logo?: boolean;
	/** Remove Looker links from Alerts */
	alerts_links?: boolean;
	/** Remove Looker mentions in home folder page when you don’t have any items saved */
	folders_mentions?: boolean;
};

export type LookerQueryInput = {
	/** Model */
	model: string;
	/** Explore Name */
	view: string;
	/** Fields */
	fields?: Array<string> | null;
	/** Pivots */
	pivots?: Array<string> | null;
	/** Fill Fields */
	fill_fields?: Array<string> | null;
	/** Filters will contain data pertaining to complex filters that do not contain "or" conditions. When "or" conditions are present, filter data will be found on the `filter_expression` property. */
	filters?: { [key: string]: string } | null;
	/** Filter Expression */
	filter_expression?: string | null;
	/** Sorting for the query results. Use the format `["view.field", ...]` to sort on fields in ascending order. Use the format `["view.field desc", ...]` to sort on fields in descending order. Use `["__UNSORTED__"]` (2 underscores before and after) to disable sorting entirely. Empty sorts `[]` will… */
	sorts?: Array<string> | null;
	/** Row limit. To download unlimited results, set the limit to -1 (negative one). */
	limit?: string | null;
	/** Column Limit */
	column_limit?: string | null;
	/** Total */
	total?: boolean | null;
	/** Raw Total */
	row_total?: string | null;
	/** Fields on which to run subtotals */
	subtotals?: Array<string> | null;
	/** Visualization configuration properties. These properties are typically opaque and differ based on the type of visualization used. There is no specified set of allowed keys. The values can be any type supported by JSON. A "type" key with a string value is often present, and is used by Looker to… */
	vis_config?: { [key: string]: LookerJsonValue } | null;
	/** The filter_config represents the state of the filter UI on the explore page for a given query. When running a query via the Looker UI, this parameter takes precedence over "filters". When creating a query or modifying an existing query, "filter_config" should be set to null. Setting it to any… */
	filter_config?: { [key: string]: LookerJsonValue } | null;
	/** Visible UI Sections */
	visible_ui_sections?: string | null;
	/** Dynamic Fields */
	dynamic_fields?: string | null;
	/** Client Id: used to generate shortened explore URLs. If set by client, must be a unique 22 character alphanumeric string. Otherwise one will be generated. */
	client_id?: string | null;
	/** Query Timezone */
	query_timezone?: string | null;
};

export type LookerResultMakerFilterablesInput = {
	/** The model this filterable comes from (used for field suggestions). */
	model?: string | null;
	/** The view this filterable comes from (used for field suggestions). */
	view?: string | null;
	/** The name of the filterable thing (Query or Merged Results). */
	name?: string | null;
};

export type LookerResultMakerWithIdVisConfigAndDynamicFieldsInput = {
	/** JSON string of dynamic field information. */
	dynamic_fields?: string | null;
	/** array of items that can be filtered and information about them. */
	filterables?: Array<LookerResultMakerFilterablesInput> | null;
	/** Sorts of the constituent Look, Query, or Merge Query */
	sorts?: Array<string> | null;
	/** ID of merge result if this is a merge_result. */
	merge_result_id?: string | null;
	/** Total of the constituent Look, Query, or Merge Query */
	total?: boolean;
	/** ID of SQL Query if this is a SQL Runner Query */
	sql_query_id?: string | null;
	query?: LookerQueryInput;
	/** Vis config of the constituent Query, or Merge Query. */
	vis_config?: { [key: string]: LookerJsonValue } | null;
};

export type LookerSamlGroupWriteInput = {
	/** Unique Id */
	id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in Saml */
	name?: string | null;
	/** Looker Role Ids */
	role_ids?: Array<string> | null;
};

export type LookerSamlIdpCertMultiInput = {
	/** List of signing certificates. Values should be without pre-encapsulation and post-encapsulation boundaries */
	signing?: Array<string> | null;
};

export type LookerSamlUserAttributeWriteInput = {
	/** Name of User Attribute in Saml */
	name?: string | null;
	/** Required to be in Saml assertion for login to be allowed to succeed */
	required?: boolean;
	/** Looker User Attribute Ids */
	user_attribute_ids?: Array<string> | null;
};

export type LookerScheduledPlanDestinationInput = {
	/** Id of a scheduled plan you own */
	scheduled_plan_id?: string | null;
	/** The data format to send to the given destination. Supported formats vary by destination, but include: "txt", "csv", "inline_json", "json", "json_detail", "xlsx", "html", "wysiwyg_pdf", "assembled_pdf", "wysiwyg_png" */
	format?: string | null;
	/** Are values formatted? (containing currency symbols, digit separators, etc. */
	apply_formatting?: boolean;
	/** Whether visualization options are applied to the results. */
	apply_vis?: boolean;
	/** Address for recipient. For email e.g. 'user@example.com'. For webhooks e.g. 'https://domain/path'. For Amazon S3 e.g. 's3://bucket-name/path/'. For SFTP e.g. 'sftp://host-name/path/'. */
	address?: string | null;
	/** Type of the address ('email', 'webhook', 's3', or 'sftp') */
	type?: string | null;
	/** JSON object containing parameters for external scheduling. For Amazon S3, this requires keys and values for access_key_id and region. For SFTP, this requires a key and value for username. */
	parameters?: string | null;
	/** (Write-Only) JSON object containing secret parameters for external scheduling. For Amazon S3, this requires a key and value for secret_access_key. For SFTP, this requires a key and value for password. */
	secret_parameters?: string | null;
	/** Whether or not to include filters context */
	include_filters?: boolean;
	/** Optional message to be included in scheduled emails */
	message?: string | null;
};

export type LookerSourceInput = {
	/** Source model */
	model?: string;
	/** Source explore */
	explore?: string;
};

export type LookerThemeSettingsInput = {
	/** Default background color */
	background_color?: string;
	/** URL for background image */
	background_image_url?: string | null;
	/** Optional. ID of theme background image. */
	background_image_id?: string | null;
	/** Background image opacity (0.0 to 1.0). */
	background_opacity?: number | null;
	/** Base font size for scaling fonts (only supported by legacy dashboards) */
	base_font_size?: string | null;
	/** Optional. ID of color collection to use with the theme. Use an empty string for none. */
	color_collection_id?: string;
	/** Default font color */
	font_color?: string | null;
	/** Primary font family */
	font_family?: string;
	/** Source specification for font */
	font_source?: string | null;
	/** (DEPRECATED) Info button color */
	info_button_color?: string;
	/** Primary button color */
	primary_button_color?: string;
	/** Toggle to show filters. Defaults to true. */
	show_filters_bar?: boolean;
	/** Toggle to show the title. Defaults to true. */
	show_title?: boolean;
	/** Text color for text tiles */
	text_tile_text_color?: string;
	/** Background color for tiles */
	tile_background_color?: string;
	/** Background color for text tiles */
	text_tile_background_color?: string;
	/** Text color for tiles */
	tile_text_color?: string;
	/** Color for titles */
	title_color?: string;
	/** (DEPRECATED) Warning button color */
	warn_button_color?: string;
	/** The text alignment of tile titles (New Dashboards) */
	tile_title_alignment?: string;
	/** Toggles the tile shadow (not supported) */
	tile_shadow?: boolean;
	/** Toggle to show the dashboard last updated indicator. Defaults to true. */
	show_last_updated_indicator?: boolean;
	/** Toggle to show reload data icon/button. Defaults to true. */
	show_reload_data_icon?: boolean;
	/** Toggle to show the dashboard actions menu. Defaults to true. */
	show_dashboard_menu?: boolean;
	/** Toggle to show the filters icon/toggle. Defaults to true. */
	show_filters_toggle?: boolean;
	/** Toggle to show the dashboard header. Defaults to true. */
	show_dashboard_header?: boolean;
	/** Toggle to center the dashboard title. Defaults to false. */
	center_dashboard_title?: boolean;
	/** Dashboard title font size. */
	dashboard_title_font_size?: string;
	/** Default box shadow. */
	box_shadow?: string;
	/** Dashboard page margin top. */
	page_margin_top?: string;
	/** Dashboard page margin bottom. */
	page_margin_bottom?: string;
	/** Dashboard page margin left and right. */
	page_margin_sides?: string;
	/** Toggle to show the explore page header. Defaults to true. */
	show_explore_header?: boolean;
	/** Toggle to show the explore page title. Defaults to true. */
	show_explore_title?: boolean;
	/** Toggle to show the explore page last run. Defaults to true. */
	show_explore_last_run?: boolean;
	/** Toggle to show the explore page timezone. Defaults to true. */
	show_explore_timezone?: boolean;
	/** Toggle to show the explore page run button. Defaults to true. */
	show_explore_run_stop_button?: boolean;
	/** Toggle to show the explore page actions button. Defaults to true. */
	show_explore_actions_button?: boolean;
	/** Toggle to show the look page header. Defaults to true. */
	show_look_header?: boolean;
	/** Toggle to show the look page title. Defaults to true. */
	show_look_title?: boolean;
	/** Toggle to show the look page last run. Defaults to true. */
	show_look_last_run?: boolean;
	/** Toggle to show the look page timezone Defaults to true. */
	show_look_timezone?: boolean;
	/** Toggle to show the look page run button. Defaults to true. */
	show_look_run_stop_button?: boolean;
	/** Toggle to show the look page actions button. Defaults to true. */
	show_look_actions_button?: boolean;
	/** Font size for tiles. */
	tile_title_font_size?: string;
	/** The vertical gap/gutter size between tiles. */
	column_gap_size?: string;
	/** The horizontal gap/gutter size between tiles. */
	row_gap_size?: string;
	/** The border radius for tiles. */
	border_radius?: string;
};

export type LookerUpdateArtifactInput = {
	/** Key of value to store. Namespace + Key must be unique. */
	key: string;
	/** Value to store. */
	value: string;
	/** MIME type of content. This can only be used to override content that is detected as text/plain. Needed to set application/json content types, which are analyzed as plain text. */
	content_type?: string | null;
};

export type LookerUserAttributeGroupValueInput = Record<
	string,
	LookerJsonValue
>;

export type LookerUserAttributeOverrideInput = {
	/** Name of user attribute that should be overridden for CI Run */
	name?: string;
	/** Value of user attribute that should be set for CI Run */
	value?: string;
};

export type LookerUserPublicInput = Record<string, LookerJsonValue>;

export type LookerWorkflowDestinationInput = {
	/** Defines the delivery mechanism ('email' or 'action_hub'). */
	type?: string;
	/** The routing configuration. */
	parameters?: string;
};

export type LookerWorkflowParamsInput = {
	/** The ID of the primary parent agent */
	primary_agent?: string | null;
	/** Crontab specifying the execution frequency */
	polling_frequency_cron?: string;
	destination?: LookerWorkflowDestinationInput;
};

export type LookerWorkforceGroupWriteInput = {
	/** Unique Id */
	id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in Workforce */
	name?: string | null;
	/** Looker Role Ids */
	role_ids?: Array<string> | null;
};

export type LookerWorkforceUserAttributeWriteInput = {
	/** Name of User Attribute in Workforce */
	name?: string | null;
	/** Required to be in Workforce assertion for login to be allowed to succeed */
	required?: boolean;
	/** Looker User Attribute Ids */
	user_attribute_ids?: Array<string> | null;
};

export type LookerAccessToken = {
	/** Access Token used for API calls */
	access_token?: string | null;
	/** Type of Token */
	token_type?: string | null;
	/** Number of seconds before the token expires */
	expires_in?: number | null;
	/** Refresh token which can be used to obtain a new access token */
	refresh_token?: string | null;
};

export type LookerActiveColorCollections = {
	/** ID of default color collection */
	default_collection_id?: string | null;
	/** Legacy default colors if defined */
	default_colors?: Array<string> | null;
	/** Active custom color collections */
	custom?: Array<LookerColorCollection> | null;
	/** Active standard color collections */
	standard?: Array<LookerColorCollection> | null;
};

export type LookerAgent = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Agent unique identifier */
	id?: string | null;
	/** User that created the Agent */
	created_by_user_id?: string | null;
	/** Name of user that created the Agent */
	created_by_name?: string | null;
	/** Name of user that created the Agent */
	created_by_first_name?: string | null;
	/** Name of user that created the Agent */
	created_by_last_name?: string | null;
	/** Avatar URL of user that created the Agent */
	created_by_avatar_url?: string | null;
	/** Agent name */
	name?: string | null;
	/** Agent description */
	description?: string | null;
	/** The category of the agent (e.g., dashboard, conversation) */
	category?: string | null;
	/** Agent sources */
	sources?: Array<LookerSource> | null;
	/** Dashboard ID associated with the agent (UDD numeric or slug ID, or model::dashboard LookML dashboard ID) */
	dashboard_id?: string | null;
	/** LookML project name associated with the dashboard, used to disambiguate LookML dashboards across projects */
	project_name?: string | null;
	/** Has inaccessible source */
	has_inaccessible_source?: boolean | null;
	/** Agent golden questions */
	golden_queries?: Array<LookerGoldenQuery> | null;
	/** IDs of golden queries linked to the agent */
	golden_query_ids?: Array<number> | null;
	context?: LookerContext | null;
	/** Is Agent soft deleted */
	deleted?: boolean | null;
	/** Agent created_at */
	created_at?: string | null;
	/** Agent updated_at */
	updated_at?: string | null;
	/** Content metadata ID for this Agent */
	content_metadata_id?: string | null;
	/** Enables Code Interpreter for this Agent */
	code_interpreter?: boolean | null;
	/** Studio Agent ID (if this agent was migrated) */
	studio_agent_id?: string | null;
	workflow_params?: LookerWorkflowParams | null;
	/** Whether the agent is defined in LookML */
	is_lookml?: boolean | null;
	/** LookML Agent ID */
	lookml_agent_id?: string | null;
	/** URI to edit the LookML definition of this agent */
	lookml_edit_uri?: string | null;
};

export type LookerAgentLookml = {
	/** Id of Agent */
	agent_id?: string | null;
	/** lookml of UDD Agent */
	lookml?: string | null;
};

export type LookerAlert = {
	/** Filters coming from the dashboard that are applied. Example `[{ "filter_title": "Name", "field_name": "distribution_centers.name", "filter_value": "Los Angeles CA" }]` */
	applied_dashboard_filters?: Array<LookerAlertAppliedDashboardFilter> | null;
	/** This property informs the check what kind of comparison we are performing. Only certain condition types are valid for time series alerts. For details, refer to [Setting Alert Conditions](https://docs.cloud.google.com/looker/docs/sharing-and-publishing/creating-alerts#setting_alert_conditions)… */
	comparison_type?: string | null;
	/** Vixie-Style crontab specification when to run. At minimum, it has to be longer than 15 minute intervals */
	cron?: string | null;
	/** ID of the query */
	query_id?: string | null;
	/** Domain for the custom url selected by the alert creator from the admin defined domain allowlist */
	custom_url_base?: string | null;
	/** Parameters and path for the custom url defined by the alert creator */
	custom_url_params?: string | null;
	/** Label for the custom url defined by the alert creator */
	custom_url_label?: string | null;
	/** Boolean to determine if the custom url should be used */
	show_custom_url?: boolean | null;
	/** An optional, user-defined title for the alert */
	custom_title?: string | null;
	/** ID of the dashboard element associated with the alert. Refer to [dashboard_element()](#!/Dashboard/DashboardElement) */
	dashboard_element_id?: string | null;
	/** An optional description for the alert. This supplements the title */
	description?: string | null;
	/** Enum of additional alert properties. Valid values are: "NONE", "STRATEGIC_NARRATIVE". */
	enhancements?: string | null;
	/** Array of destinations to send alerts to. Must be the same type of destination. Example `[{ "destination_type": "EMAIL", "email_address": "test@test.com" }]` */
	destinations?: Array<LookerAlertDestination> | null;
	field?: LookerAlertField | null;
	/** Whether or not the user follows this alert. */
	followed?: boolean | null;
	/** Whether or not the alert is followable */
	followable?: boolean | null;
	/** ID of the alert */
	id?: string | null;
	/** Whether or not the alert is disabled */
	is_disabled?: boolean | null;
	/** Reason for disabling alert */
	disabled_reason?: string | null;
	/** Whether or not the alert is public */
	is_public?: boolean | null;
	/** The type of the investigative content Valid values are: "dashboard". */
	investigative_content_type?: string | null;
	/** The ID of the investigative content. For dashboards, this will be the dashboard ID */
	investigative_content_id?: string | null;
	/** The title of the investigative content. */
	investigative_content_title?: string | null;
	/** ID of the LookML dashboard associated with the alert */
	lookml_dashboard_id?: string | null;
	/** ID of the LookML dashboard element associated with the alert */
	lookml_link_id?: string | null;
	/** User id of alert owner */
	owner_id?: string | null;
	/** Alert owner's display name */
	owner_display_name?: string | null;
	/** Value of the alert threshold */
	threshold?: number | null;
	time_series_condition_state?: LookerAlertConditionState | null;
};

export type LookerAlertAppliedDashboardFilter = {
	/** Field Title. Refer to `DashboardFilter.title` in [DashboardFilter](#!/types/DashboardFilter). Example `Name` */
	filter_title?: string | null;
	/** Field Name. Refer to `DashboardFilter.dimension` in [DashboardFilter](#!/types/DashboardFilter). Example `distribution_centers.name` */
	field_name?: string | null;
	/** Field Value. [Filter Expressions](https://docs.cloud.google.com/looker/docs/reference/filter-expressions). Example `Los Angeles CA` */
	filter_value?: string | null;
	/** Human Readable Filter Description. This may be null or auto-generated. Example `is Los Angeles CA` */
	filter_description?: string | null;
};

export type LookerAlertConditionState = {
	/** (Write-Only) The second latest time string the alert has seen. */
	previous_time_series_id?: string | null;
	/** (Write-Only) Latest time string the alert has seen. */
	latest_time_series_id?: string | null;
};

export type LookerAlertDestination = {
	/** Type of destination that the alert will be sent to Valid values are: "EMAIL", "ACTION_HUB". */
	destination_type?: string | null;
	/** Email address for the 'email' type */
	email_address?: string | null;
	/** Action hub integration id for the 'action_hub' type. [Integration](#!/types/Integration) */
	action_hub_integration_id?: string | null;
	/** Action hub form params json for the 'action_hub' type [IntegrationParam](#!/types/IntegrationParam) */
	action_hub_form_params_json?: string | null;
};

export type LookerAlertField = {
	/** Field's title. Usually auto-generated to reflect field name and its filters */
	title?: string | null;
	/** Field's name. Has the format `<view>.<field>` Refer to [docs](https://docs.cloud.google.com/looker/docs/sharing-and-publishing/creating-alerts) for more details */
	name?: string | null;
	/** (Optional / Advance Use) List of fields filter. This further restricts the alert to certain dashboard element's field values. This can be used on top of dashboard filters `applied_dashboard_filters`. To keep thing simple, it's suggested to just use dashboard filters. Example: `{ 'title': '12… */
	filter?: Array<LookerAlertFieldFilter> | null;
};

export type LookerAlertFieldFilter = {
	/** Field Name. Has format `<view>.<field>` */
	field_name?: string | null;
	/** Field Value. Depends on the type of field - numeric or string. For [location](https://docs.cloud.google.com/looker/docs/reference/field-reference/dimension-type-reference#location) type, it's a list of floats. Example `[1.0, 56.0]` */
	field_value?: LookerJsonValue | null;
	/** Filter Value. Usually null except for [location](https://docs.cloud.google.com/looker/docs/reference/field-reference/dimension-type-reference#location) type. It'll be a string of lat,long ie `'1.0,56.0'` */
	filter_value?: string | null;
};

export type LookerAlertNotifications = {
	/** ID of the notification */
	notification_id?: string | null;
	/** ID of the alert */
	alert_condition_id?: string | null;
	/** ID of the user */
	user_id?: string | null;
	/** Read state of the notification */
	is_read?: boolean | null;
	/** The value of the field on which the alert condition is set */
	field_value?: number | null;
	/** The value of the threshold which triggers the alert notification */
	threshold_value?: number | null;
	/** The time at which the alert query ran */
	ran_at?: string | null;
	alert?: LookerMobilePayload | null;
	/** The type of notification, 'email' or 'slack' */
	notification_type?: string | null;
	/** The title of the field on which the alert condition is set */
	triggering_field_title?: string | null;
};

export type LookerAnalysisEvent = {
	/** Python codegen planner's reasoning. */
	plannerReasoning?: string | null;
	/** Instructions issued for code generation. */
	coderInstruction?: string | null;
	/** Generated code. */
	code?: string | null;
	/** Output from code execution. */
	executionOutput?: string | null;
	/** An error from code execution. */
	executionError?: string | null;
	/** Result as Vega chart JSON string. */
	resultVegaChartJson?: string | null;
	/** Result as NL string. */
	resultNaturalLanguage?: string | null;
	/** Result as CSV string. */
	resultCsvData?: string | null;
	/** Result as a reference to a data source. */
	resultReferenceData?: string | null;
	/** A generic error message. */
	error?: string | null;
};

export type LookerAnalysisMessage = {
	query?: LookerAnalysisQuery | null;
	progressEvent?: LookerAnalysisEvent | null;
};

export type LookerAnalysisQuery = {
	/** An analysis question. */
	question?: string | null;
	/** The names of previously retrieved data results to analyze. */
	dataResultNames?: Array<string> | null;
};

export type LookerApiSession = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** The id of active workspace for this session */
	workspace_id?: string | null;
	/** The id of the actual user in the case when this session represents one user sudo'ing as another */
	sudo_user_id?: string | null;
};

export type LookerApiVersion = {
	/** Current Looker release version number */
	looker_release_version?: string | null;
	current_version?: LookerApiVersionElement | null;
	/** Array of versions supported by this Looker instance */
	supported_versions?: Array<LookerApiVersionElement> | null;
	/** API server base url */
	api_server_url?: string | null;
	/** Web server base url */
	web_server_url?: string | null;
};

export type LookerApiVersionElement = {
	/** Version number as it appears in '/api/xxx/' urls */
	version?: string | null;
	/** Full version number including minor version */
	full_version?: string | null;
	/** Status of this version */
	status?: string | null;
	/** Url for swagger.json for this version */
	swagger_url?: string | null;
};

export type LookerArtifact = {
	/** Key of value to store. Namespace + Key must be unique. */
	key?: string | null;
	/** Value to store. */
	value?: string | null;
	/** MIME type of content. This can only be used to override content that is detected as text/plain. Needed to set application/json content types, which are analyzed as plain text. */
	content_type?: string | null;
	/** Version number of the stored value. The version must be provided for any updates to an existing artifact. */
	version?: number | null;
	/** Artifact storage namespace. */
	namespace?: string | null;
	/** Timestamp when this artifact was created. */
	created_at?: string | null;
	/** Timestamp when this artifact was updated. */
	updated_at?: string | null;
	/** Size (in bytes) of the stored value. */
	value_size?: number | null;
	/** User id of the artifact creator. */
	created_by_userid?: string | null;
	/** User id of the artifact updater. */
	updated_by_userid?: string | null;
};

export type LookerArtifactNamespace = {
	/** Artifact storage namespace. */
	namespace?: string | null;
	/** The number of artifacts stored in the namespace. */
	count?: number | null;
};

export type LookerArtifactUsage = {
	/** The configured maximum size in bytes of the entire artifact store. */
	max_size?: number | null;
	/** The currently used storage size in bytes of the entire artifact store. */
	usage?: number | null;
};

export type LookerAsyncDeployResponse = {
	/** Status of the async deploy request (e.g., 'queued') */
	status?: string | null;
};

export type LookerBackupConfiguration = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Type of backup: looker-s3 or custom-s3 */
	type?: string | null;
	/** Name of bucket for custom-s3 backups */
	custom_s3_bucket?: string | null;
	/** Name of region where the bucket is located */
	custom_s3_bucket_region?: string | null;
	/** (Write-Only) AWS S3 key used for custom-s3 backups */
	custom_s3_key?: string | null;
	/** (Write-Only) AWS S3 secret used for custom-s3 backups */
	custom_s3_secret?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerBigQueryJob = {
	/** The project that the job belongs to. */
	projectId?: string | null;
	/** The ID of the job. */
	jobId?: string | null;
	/** The location of the job. */
	location?: string | null;
	destinationTable?: LookerBigQueryTableReference | null;
	schema?: LookerDataSourceSchema | null;
};

export type LookerBigQueryTableReference = {
	/** The project that the table belongs to. */
	projectId?: string | null;
	/** The dataset that the table belongs to. */
	datasetId?: string | null;
	/** The table id. */
	tableId?: string | null;
	schema?: LookerDataSourceSchema | null;
};

export type LookerBlob = {
	/** The IANA standard MIME type of the message data. */
	mimeType?: string | null;
	/** The data represented as bytes. */
	data?: string | null;
};

export type LookerBoard = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Id of associated content_metadata record */
	content_metadata_id?: string | null;
	/** Date of board creation */
	created_at?: string | null;
	/** Date of board deletion */
	deleted_at?: string | null;
	/** Description of the board */
	description?: string | null;
	/** Sections of the board */
	board_sections?: Array<LookerBoardSection> | null;
	/** Unique Id */
	id?: string | null;
	/** ids of the board sections in the order they should be displayed */
	section_order?: Array<string> | null;
	/** Title of the board */
	title?: string | null;
	/** Date of last board update */
	updated_at?: string | null;
	/** User id of board creator */
	user_id?: string | null;
	/** Whether the board is the primary homepage or not */
	primary_homepage?: boolean | null;
};

export type LookerBoardItem = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Name of user who created the content this item is based on */
	content_created_by?: string | null;
	/** Content favorite id associated with the item this content is based on */
	content_favorite_id?: string | null;
	/** Content metadata id associated with the item this content is based on */
	content_metadata_id?: string | null;
	/** Last time the content that this item is based on was updated */
	content_updated_at?: string | null;
	/** Custom description entered by the user, if present */
	custom_description?: string | null;
	/** Custom title entered by the user, if present */
	custom_title?: string | null;
	/** Custom url entered by the user, if present */
	custom_url?: string | null;
	/** Dashboard to base this item on */
	dashboard_id?: string | null;
	/** The actual description for display */
	description?: string | null;
	/** Number of times content has been favorited, if present */
	favorite_count?: number | null;
	/** Associated Board Section */
	board_section_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** The actual image_url for display */
	image_url?: string | null;
	/** The container folder name of the content */
	location?: string | null;
	/** Look to base this item on */
	look_id?: string | null;
	/** LookML Dashboard to base this item on */
	lookml_dashboard_id?: string | null;
	/** An arbitrary integer representing the sort order within the section */
	order?: number | null;
	/** The actual title for display */
	title?: string | null;
	/** Relative url for the associated content */
	url?: string | null;
	/** Whether the custom description should be used instead of the content description, if the item is associated with content */
	use_custom_description?: boolean | null;
	/** Whether the custom title should be used instead of the content title, if the item is associated with content */
	use_custom_title?: boolean | null;
	/** Whether the custom url should be used instead of the content url, if the item is associated with content */
	use_custom_url?: boolean | null;
	/** Number of times content has been viewed, if present */
	view_count?: number | null;
	/** (Write-Only) base64 encoded image data */
	custom_image_data_base64?: string | null;
	/** Custom image_url entered by the user, if present */
	custom_image_url?: string | null;
	/** Whether the custom image should be used instead of the content image, if the item is associated with content */
	use_custom_image?: boolean | null;
};

export type LookerBoardSection = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Time at which this section was created. */
	created_at?: string | null;
	/** Time at which this section was deleted. */
	deleted_at?: string | null;
	/** Description of the content found in this section. */
	description?: string | null;
	/** Id reference to parent board */
	board_id?: string | null;
	/** Items in the board section */
	board_items?: Array<LookerBoardItem> | null;
	/** Unique Id */
	id?: string | null;
	/** ids of the board items in the order they should be displayed */
	item_order?: Array<string> | null;
	/** ids of the homepage items the user can see in the order they should be displayed */
	visible_item_order?: Array<string> | null;
	/** Name of row */
	title?: string | null;
	/** Time at which this section was last updated. */
	updated_at?: string | null;
};

export type LookerCIAssertValidatorErrorItem = {
	assert_error?: LookerCIAssertValidatorTestError | null;
	generic_error?: LookerCIGenericError | null;
};

export type LookerCIAssertValidatorResult = {
	/** Name of the validator (assert) */
	name?: string | null;
	/** Status of the validation (unknown, failed, passed, skipped, errored, cancelled, queued, running) */
	status?: string | null;
	/** Results of the validation */
	tested?: Array<LookerCIAssertValidatorTestedExplore> | null;
};

export type LookerCIAssertValidatorTestError = {
	/** LookML model that contains the data test */
	model?: string | null;
	/** LookML Explore that is used as the explore_source for the data test */
	explore?: string | null;
	/** Name of the data test */
	test_name?: string | null;
	/** URL to the Explore */
	explore_url?: string | null;
	/** URL to the LookML file where the data test is defined */
	lookml_url?: string | null;
	/** Message returned by the data test */
	message?: string | null;
};

export type LookerCIAssertValidatorTestSuccess = {
	/** LookML model that contains the data test */
	model?: string | null;
	/** LookML Explore that is used as the explore_source for the data test */
	explore?: string | null;
	/** Name of the data test */
	test_name?: string | null;
	/** URL to the Explore */
	explore_url?: string | null;
	/** URL to the LookML file where the data test is defined */
	lookml_url?: string | null;
};

export type LookerCIAssertValidatorTestedExplore = {
	/** LookML model that was tested */
	model?: string | null;
	/** LookML Explore that was tested */
	explore?: string | null;
	/** Status of the validation (unknown, failed, passed, skipped, errored, cancelled, queued, running) */
	status?: string | null;
	/** Reason the validation was skipped */
	skip_reason?: string | null;
	/** Total number of failed data tests */
	error_count?: number | null;
	/** Details of data tests that failed validation */
	errors?: Array<LookerCIAssertValidatorErrorItem> | null;
	/** Total number of successful data tests */
	success_count?: string | null;
	/** Details of data tests that passed validation */
	successes?: Array<LookerCIAssertValidatorTestSuccess> | null;
};

export type LookerCIContentValidatorContentError = {
	/** A URI reference that identifies the problem type */
	type?: string | null;
	/** Overview of the error */
	title?: string | null;
	/** Detail of the error */
	detail?: string | null;
	/** The HTTP status code for the problem */
	status?: string | null;
	/** URI reference that identifies the specific occurrence of the problem */
	instance?: string | null;
	/** LookML model that contains the error */
	model?: string | null;
	/** LookML Explore that contains the error */
	explore?: string | null;
	/** LookML field that caused the error */
	field_name?: string | null;
	/** Type of the content (dashboard, look) */
	content_type?: string | null;
	/** Folder of the content */
	folder?: string | null;
	/** URL of the content */
	url?: string | null;
	/** Type of the tile (dashboard_element, dashboard_filter) */
	tile_type?: string | null;
	/** Title of the tile */
	tile_title?: string | null;
	/** Message returned by the content validator */
	message?: string | null;
};

export type LookerCIContentValidatorErrorItem = {
	content_error?: LookerCIContentValidatorContentError | null;
	generic_error?: LookerCIGenericError | null;
};

export type LookerCIContentValidatorResult = {
	/** Name of the validator (content) */
	name?: string | null;
	/** Whether the validation was incremental */
	incremental?: boolean | null;
	/** Status of the validation (unknown, failed, passed, skipped, errored, cancelled, queued, running) */
	status?: string | null;
	/** Results of the content validation */
	tested?: Array<LookerCIContentValidatorTestedExplore> | null;
};

export type LookerCIContentValidatorTestedExplore = {
	/** LookML model that was tested */
	model?: string | null;
	/** LookML Explore that was tested */
	explore?: string | null;
	/** Status of the validation (unknown, failed, passed, skipped, errored, cancelled, queued, running) */
	status?: string | null;
	/** Reason the validation was skipped */
	skip_reason?: string | null;
	/** Total number of failed content validations */
	error_count?: number | null;
	/** Details of the content that failed validation */
	errors?: Array<LookerCIContentValidatorErrorItem> | null;
};

export type LookerCIGenericError = {
	/** A URI reference that identifies the problem type */
	type?: string | null;
	/** Overview of the error */
	title?: string | null;
	/** Detail of the error */
	detail?: string | null;
	/** The HTTP status code for the problem */
	status?: string | null;
	/** URI reference that identifies the specific occurrence of the problem */
	instance?: string | null;
};

export type LookerCILookMLValidatorError = {
	/** A URI reference that identifies the problem type */
	type?: string | null;
	/** Overview of the error */
	title?: string | null;
	/** Detail of the error */
	detail?: string | null;
	/** The HTTP status code for the problem */
	status?: string | null;
	/** URI reference that identifies the specific occurrence of the problem */
	instance?: string | null;
	/** LookML model that contains the error */
	model?: string | null;
	/** LookML Explore that contains the error */
	explore?: string | null;
	/** LookML field that caused the error */
	field_name?: string | null;
	/** Message returned by the LookML validator */
	message?: string | null;
	/** Severity of the error (warning, error, fatal, info, success) */
	severity?: string | null;
	/** Line number of the error in the LookML file */
	line_number?: string | null;
	/** URL to the LookML that caused the error */
	lookml_url?: string | null;
	/** IDE folder path to the LookML file that caused the error */
	file_path?: string | null;
};

export type LookerCILookMLValidatorErrorItem = {
	lookml_error?: LookerCILookMLValidatorError | null;
	generic_error?: LookerCIGenericError | null;
};

export type LookerCILookMLValidatorResult = {
	/** Name of the validator (lookml) */
	name?: string | null;
	/** Status of the validation (unknown, failed, passed, skipped, errored, cancelled, queued, running) */
	status?: string | null;
	/** Total number of failed LookML validations */
	error_count?: number | null;
	/** Details of the LookML that failed validation */
	errors?: Array<LookerCILookMLValidatorErrorItem> | null;
};

export type LookerCIRun = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Public ID of the CI run */
	id?: string | null;
	/** ID of the CI suite */
	ci_suite_id?: string | null;
	/** ID of the project */
	project_id?: string | null;
	/** Status of the CI run */
	status?: string | null;
	/** Title of the CI run */
	title?: string | null;
	/** Trigger type of the CI run */
	trigger_type?: string | null;
	/** ID of the user that triggered the CI run */
	user_id?: number | null;
	/** Name of user that triggered the CI run */
	triggered_by_name?: string | null;
	/** Execution ID of the CI run */
	execution_id?: string | null;
	result?: LookerCIRunResult | null;
	/** Change request number of the CI run */
	change_request_number?: number | null;
	/** Change request URL of the CI run */
	change_request_url?: string | null;
	/** Change request name of the CI run */
	change_request_name?: string | null;
	/** Change request commits URL of the CI run */
	change_request_commits_url?: string | null;
	/** Git service name of the CI run */
	git_service_name?: string | null;
	/** Git commit ref of the CI run */
	git_commit_ref?: string | null;
	/** Git branch name of the CI run */
	git_branch_name?: string | null;
	/** Git repository name of the CI run */
	git_repository_name?: string | null;
	/** Git target branch name of the CI run */
	git_target_branch_name?: string | null;
	/** Git status URL of the CI run */
	git_status_url?: string | null;
	/** Git target URL of the CI run */
	git_target_url?: string | null;
	/** Git branch name in dbt Cloud */
	dbt_cloud_git_branch_name?: string | null;
	/** Git commit ref in dbt Cloud */
	dbt_cloud_git_commit_ref?: string | null;
	/** Git repository name in dbt Cloud */
	dbt_cloud_git_repository_name?: string | null;
	/** Time and date that the CI run was created */
	created_at?: string | null;
	/** Time and date that the CI run was started */
	started_at?: string | null;
	/** Time and date that the CI run was finished */
	finished_at?: string | null;
	/** Number of retries of the CI run */
	retries?: number | null;
	/** ID of the CI user assigned to the CI run */
	assigned_ci_user_id?: number | null;
	/** Time and date that the CI user was assigned to the CI run */
	assigned_ci_user_at?: string | null;
	/** Number of crashed checks of the CI run */
	crashed_check_count?: number | null;
	/** URL of the CI run */
	run_url?: string | null;
	/** User attributes for the CI run */
	user_attributes?: Array<LookerCIRunUserAttribute> | null;
	/** Map of upstream project names to the commit ref pinned for the CI run */
	project_imports?: { [key: string]: LookerJsonValue } | null;
};

export type LookerCIRunResult = {
	sql_result?: LookerCISqlValidatorResult | null;
	sql_error?: LookerCIGenericError | null;
	assert_result?: LookerCIAssertValidatorResult | null;
	assert_error?: LookerCIGenericError | null;
	content_result?: LookerCIContentValidatorResult | null;
	content_error?: LookerCIGenericError | null;
	lookml_result?: LookerCILookMLValidatorResult | null;
	lookml_error?: LookerCIGenericError | null;
	style_result?: LookerCIStyleValidatorResult | null;
	style_error?: LookerCIGenericError | null;
	generic_error?: LookerCIGenericError | null;
};

export type LookerCIRunUserAttribute = {
	/** ID of the user attribute */
	id?: number | null;
	/** Name of the user attribute */
	name?: string | null;
	/** Value of the user attribute */
	value?: string | null;
};

export type LookerCISqlValidatorError = {
	/** A URI reference that identifies the problem type */
	type?: string | null;
	/** Overview of the error */
	title?: string | null;
	/** Detail of the error */
	detail?: string | null;
	/** The HTTP status code for the problem */
	status?: string | null;
	/** URI reference that identifies the specific occurrence of the problem */
	instance?: string | null;
	/** LookML model that contains the Explore that failed SQL validation */
	model?: string | null;
	/** LookML Explore that failed SQL validation */
	explore?: string | null;
	/** Message returned by the SQL validation */
	message?: string | null;
	/** URL to the Explore */
	explore_url?: string | null;
	/** URL to the LookML that caused the error */
	lookml_url?: string | null;
	/** LookML dimension that caused the error */
	dimension?: string | null;
	/** Line of the error in the LookML file */
	line_number?: string | null;
};

export type LookerCISqlValidatorErrorItem = {
	sql_error?: LookerCISqlValidatorError | null;
	generic_error?: LookerCIGenericError | null;
};

export type LookerCISqlValidatorResult = {
	/** Name of the validator (sql) */
	name?: string | null;
	/** Whether the validation was incremental */
	incremental?: boolean | null;
	/** Status of the validation (unknown, failed, passed, skipped, errored, cancelled, queued, running) */
	status?: string | null;
	/** The results of tested Explores */
	tested?: Array<LookerCISqlValidatorTestedExplore> | null;
};

export type LookerCISqlValidatorTestedExplore = {
	/** LookML model that was tested */
	model?: string | null;
	/** LookML Explore that was tested */
	explore?: string | null;
	/** Status of the validation (unknown, failed, passed, skipped, errored, cancelled, queued, running) */
	status?: string | null;
	/** Reason the validation was skipped */
	skip_reason?: string | null;
	/** Total number of failed validations */
	error_count?: number | null;
	/** Details of the LookML that failed SQL validation */
	errors?: Array<LookerCISqlValidatorErrorItem> | null;
};

export type LookerCIStyleValidatorError = {
	/** A URI reference that identifies the problem type */
	type?: string | null;
	/** Overview of the error */
	title?: string | null;
	/** Detail of the error */
	detail?: string | null;
	/** The HTTP status code for the problem */
	status?: string | null;
	/** URI reference that identifies the specific occurrence of the problem */
	instance?: string | null;
	/** LookML model that contains the error */
	model?: string | null;
	/** LookML Explore that contains the error */
	explore?: string | null;
	/** LookML field that caused the error */
	field_name?: string | null;
	/** Message returned by the style validator */
	message?: string | null;
	/** Severity of the error (warning, error, fatal, info, success) */
	severity?: string | null;
	/** Line number of the error in the LookML file */
	line_number?: number | null;
	/** Character offset of the error in the LookML file */
	character?: number | null;
	/** URL to the LookML that caused the error */
	lookml_url?: string | null;
	/** IDE folder path to the LookML file that caused the error */
	file_path?: string | null;
	/** Name of the style rule */
	rule_name?: string | null;
	/** Type of LookML entity evaluated */
	entity_type?: string | null;
	/** Name of LookML entity evaluated */
	entity_name?: string | null;
	/** Whether the error was newly introduced */
	is_incremental?: boolean | null;
	/** Deterministic fingerprint of the violation */
	error_id?: string | null;
	/** URL to documentation for the style rule */
	documentation_url?: string | null;
	/** LookML source code snippet lines surrounding the error */
	context?: Array<string> | null;
	/** Line number where the context code snippet begins */
	context_line_number?: number | null;
};

export type LookerCIStyleValidatorErrorItem = {
	style_error?: LookerCIStyleValidatorError | null;
	generic_error?: LookerCIGenericError | null;
};

export type LookerCIStyleValidatorResult = {
	/** Name of the validator (style) */
	name?: string | null;
	/** Whether the validation was incremental */
	incremental?: boolean | null;
	/** Status of the validation (unknown, failed, passed, skipped, errored, cancelled, queued, running) */
	status?: string | null;
	/** Total number of failed style validations */
	error_count?: number | null;
	/** Details of the LookML that failed style validation */
	errors?: Array<LookerCIStyleValidatorErrorItem> | null;
};

export type LookerCertification = {
	/** Certification status: "certified" or "revoked" Valid values are: "certified", "revoked". */
	certification_status?: string | null;
	/** Indicates whether the underlying model is ungoverned */
	ui_status?: string | null;
	/** Display name of user who certified the content, derived from user_id */
	user_name?: string | null;
	/** Certification notes */
	notes?: string | null;
	/** Timestamp of certification */
	updated_at?: string | null;
};

export type LookerChartMessage = {
	query?: LookerChartQuery | null;
	result?: LookerChartResult | null;
};

export type LookerChartQuery = {
	/** Natural language instructions for generating the chart. */
	instructions?: string | null;
	/** The name of a previously retrieved data result to use in the chart. */
	dataResultName?: string | null;
};

export type LookerChartResult = {
	/** A generated Vega chart config. */
	vegaConfig?: string | null;
	image?: LookerBlob | null;
};

export type LookerChatMessage = {
	/** The time at which the message was received or generated. */
	timestamp?: string | null;
	userMessage?: LookerUserMessage | null;
	systemMessage?: LookerSystemMessage | null;
	/** Unique id of the message in the conversation. */
	messageId?: string | null;
};

export type LookerColorCollection = {
	/** Unique Id */
	id?: string | null;
	/** Label of color collection */
	label?: string | null;
	/** Array of categorical palette definitions */
	categoricalPalettes?: Array<LookerDiscretePalette> | null;
	/** Array of discrete palette definitions */
	sequentialPalettes?: Array<LookerContinuousPalette> | null;
	/** Array of diverging palette definitions */
	divergingPalettes?: Array<LookerContinuousPalette> | null;
};

export type LookerColorStop = {
	/** CSS color string */
	color?: string | null;
	/** Offset in continuous palette (0 to 100) */
	offset?: number | null;
};

export type LookerColumnSearch = {
	/** Name of schema containing the table */
	schema_name?: string | null;
	/** Name of table containing the column */
	table_name?: string | null;
	/** Name of column */
	column_name?: string | null;
	/** Column data type */
	data_type?: string | null;
};

export type LookerConnectionFeatures = {
	/** Name of the dialect for this connection */
	dialect_name?: string | null;
	/** True for cost estimating support */
	cost_estimate?: boolean | null;
	/** True for multiple database support */
	multiple_databases?: boolean | null;
	/** True for cost estimating support */
	column_search?: boolean | null;
	/** True for secondary index support */
	persistent_table_indexes?: boolean | null;
	/** True for persistent derived table support */
	persistent_derived_tables?: boolean | null;
	/** True for turtles support */
	turtles?: boolean | null;
	/** True for percentile support */
	percentile?: boolean | null;
	/** True for distinct percentile support */
	distinct_percentile?: boolean | null;
	/** True for stable views support */
	stable_views?: boolean | null;
	/** True for millisecond support */
	milliseconds?: boolean | null;
	/** True for microsecond support */
	microseconds?: boolean | null;
	/** True for subtotal support */
	subtotals?: boolean | null;
	/** True for geographic location support */
	location?: boolean | null;
	/** True for timezone conversion in query support */
	timezone?: boolean | null;
	/** True for connection pooling support */
	connection_pooling?: boolean | null;
};

export type LookerContentFavorite = {
	/** Unique Id */
	id?: string | null;
	/** User Id which owns this ContentFavorite */
	user_id?: string | null;
	/** Content Metadata Id associated with this ContentFavorite */
	content_metadata_id?: string | null;
	/** Id of a look */
	look_id?: string | null;
	/** Id of a dashboard */
	dashboard_id?: string | null;
	look?: LookerLookBasic | null;
	dashboard?: LookerDashboardBase | null;
	/** Id of a board */
	board_id?: string | null;
	/** Id of a lookml dashboard */
	lookml_dashboard_id?: string | null;
	lookml_dashboard?: LookerDashboardBase | null;
};

export type LookerContentMeta = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Name or title of underlying content */
	name?: string | null;
	/** Id of Parent Content */
	parent_id?: string | null;
	/** Id of associated dashboard when content_type is "dashboard" */
	dashboard_id?: string | null;
	/** Id of associated look when content_type is "look" */
	look_id?: string | null;
	/** Id of associated folder when content_type is "space" */
	folder_id?: string | null;
	/** Id of associated board when content_type is "board" */
	homepage_id?: string | null;
	/** Id of associated agent when content_type is "agent" */
	agent_id?: string | null;
	/** Content Type ("dashboard", "look", or "folder") */
	content_type?: string | null;
	/** Whether content inherits its access levels from parent. Can be false only if the associated content is a folder, an agent or a board. */
	inherits?: boolean | null;
	/** Id of Inherited Content */
	inheriting_id?: string | null;
	/** Content Slug */
	slug?: string | null;
};

export type LookerContentMetaGroupUser = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Id of associated Content Metadata */
	content_metadata_id?: string | null;
	/** Type of permission: "view" or "edit" Valid values are: "view", "edit". */
	permission_type?: string | null;
	/** ID of associated group */
	group_id?: string | null;
	/** ID of associated user */
	user_id?: string | null;
};

export type LookerContentSearch = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Primary id associated with the content */
	content_id?: string | null;
	/** Type of content */
	type?: string | null;
	/** Content title */
	title?: string | null;
	/** Content description */
	description?: string | null;
	/** Id of the folder where the content is saved */
	folder_id?: string | null;
	/** Name of the folder where the content is saved */
	folder_name?: string | null;
	/** Number of times the content has been viewed */
	view_count?: number | null;
	/** Preferred way of viewing the content (only applies to dashboards) */
	preferred_viewer?: string | null;
	/** Name of the model the explore belongs to */
	model?: string | null;
	/** Creator Id of the content */
	created_by_id?: number | null;
	/** Certification status of the content */
	certification_status?: string | null;
	/** Name of the parent folder of the content */
	parent_folder_name?: string | null;
	/** Name of the parent project of the content */
	parent_project_name?: string | null;
};

export type LookerContentSummary = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique id */
	id?: string | null;
	/** Content type */
	content_type?: string | null;
	/** Content id */
	content_id?: string | null;
	/** Content slug */
	content_slug?: string | null;
	/** Content url */
	content_url?: string | null;
	/** Content title */
	title?: string | null;
	/** Content Description */
	description?: string | null;
	/** Last time viewed by current user */
	last_viewed_at?: string | null;
	/** ID of user who created the content */
	user_id?: string | null;
	/** Full name of user who created the content */
	user_full_name?: string | null;
	/** If the content is scheduled by the current user */
	is_scheduled?: boolean | null;
	/** Number of favorites */
	favorite_count?: number | null;
	/** Number of views */
	view_count?: number | null;
	/** Corresponding favorite id if item is favorited by current user */
	favorite_id?: string | null;
	weighted_score?: number | null;
	group_weighted_score?: number | null;
	suggestion_score?: number | null;
	/** The preferred route for viewing this content (ie: dashboards or dashboards-next) */
	preferred_viewer?: string | null;
	certification_metadata?: LookerCertification | null;
};

export type LookerContentValidation = {
	/** A list of content errors */
	content_with_errors?: Array<LookerContentValidatorError> | null;
	/** Duration of content validation in seconds */
	computation_time?: number | null;
	/** The number of looks validated */
	total_looks_validated?: number | null;
	/** The number of dashboard elements validated */
	total_dashboard_elements_validated?: number | null;
	/** The number of dashboard filters validated */
	total_dashboard_filters_validated?: number | null;
	/** The number of scheduled plans validated */
	total_scheduled_plans_validated?: number | null;
	/** The number of alerts validated */
	total_alerts_validated?: number | null;
	/** The number of explores used across all content validated */
	total_explores_validated?: number | null;
};

export type LookerContentValidationAlert = {
	/** ID of the alert */
	id?: string | null;
	/** ID of the LookML dashboard associated with the alert */
	lookml_dashboard_id?: string | null;
	/** ID of the LookML dashboard element associated with the alert */
	lookml_link_id?: string | null;
	/** Domain for the custom url selected by the alert creator from the admin defined domain allowlist */
	custom_url_base?: string | null;
	/** Parameters and path for the custom url defined by the alert creator */
	custom_url_params?: string | null;
	/** Label for the custom url defined by the alert creator */
	custom_url_label?: string | null;
	/** Boolean to determine if the custom url should be used */
	show_custom_url?: boolean | null;
	/** An optional, user-defined title for the alert */
	custom_title?: string | null;
};

export type LookerContentValidationDashboard = {
	/** Description */
	description?: string | null;
	/** Unique Id */
	id?: string | null;
	folder?: LookerContentValidationFolder | null;
	/** Dashboard Title */
	title?: string | null;
	/** Relative URL of the dashboard */
	url?: string | null;
};

export type LookerContentValidationDashboardElement = {
	/** Text tile body text */
	body_text?: string | null;
	/** Id of Dashboard */
	dashboard_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Id Of Look */
	look_id?: string | null;
	/** Note Display */
	note_display?: string | null;
	/** Note State */
	note_state?: string | null;
	/** Note Text */
	note_text?: string | null;
	/** Note Text as Html */
	note_text_as_html?: string | null;
	/** Id Of Query */
	query_id?: string | null;
	/** ID of the filter this element represents */
	filter_id?: string | null;
	/** Text tile subtitle text */
	subtitle_text?: string | null;
	/** Title of dashboard element */
	title?: string | null;
	/** Whether title is hidden */
	title_hidden?: boolean | null;
	/** Text tile title */
	title_text?: string | null;
	/** Type */
	type?: string | null;
	/** JSON with all the properties required for rich editor and buttons elements */
	rich_content_json?: string | null;
	/** Extension ID */
	extension_id?: string | null;
	/** Custom ARIA description text */
	aria_description?: string | null;
};

export type LookerContentValidationDashboardFilter = {
	/** Unique Id */
	id?: string | null;
	/** Id of Dashboard */
	dashboard_id?: string | null;
	/** Name of filter */
	name?: string | null;
	/** Title of filter */
	title?: string | null;
	/** Type of filter: one of date, number, string, or field */
	type?: string | null;
	/** Default value of filter */
	default_value?: string | null;
	/** Model of filter (required if type = field) */
	model?: string | null;
	/** Explore of filter (required if type = field) */
	explore?: string | null;
	/** Dimension of filter (required if type = field) */
	dimension?: string | null;
};

export type LookerContentValidationError = {
	/** Error message */
	message?: string | null;
	/** Name of the field involved in the error */
	field_name?: string | null;
	/** Name of the model involved in the error */
	model_name?: string | null;
	/** Name of the explore involved in the error */
	explore_name?: string | null;
	/** Whether this validation error is removable */
	removable?: boolean | null;
};

export type LookerContentValidationFolder = {
	/** Unique Name */
	name?: string | null;
	/** Unique Id */
	id?: string | null;
};

export type LookerContentValidationLook = {
	/** Unique Id */
	id?: string | null;
	/** Look Title */
	title?: string | null;
	/** Short Url */
	short_url?: string | null;
	folder?: LookerContentValidationFolder | null;
};

export type LookerContentValidationLookMLDashboard = {
	/** ID of the LookML Dashboard */
	id?: string | null;
	/** Title of the LookML Dashboard */
	title?: string | null;
	/** ID of Space */
	space_id?: string | null;
};

export type LookerContentValidationLookMLDashboardElement = {
	/** Link ID of the LookML Dashboard Element */
	lookml_link_id?: string | null;
	/** Title of the LookML Dashboard Element */
	title?: string | null;
};

export type LookerContentValidationScheduledPlan = {
	/** Name of this scheduled plan */
	name?: string | null;
	/** Id of a look */
	look_id?: string | null;
	/** Unique Id */
	id?: string | null;
};

export type LookerContentValidatorError = {
	look?: LookerContentValidationLook | null;
	dashboard?: LookerContentValidationDashboard | null;
	dashboard_element?: LookerContentValidationDashboardElement | null;
	dashboard_filter?: LookerContentValidationDashboardFilter | null;
	scheduled_plan?: LookerContentValidationScheduledPlan | null;
	alert?: LookerContentValidationAlert | null;
	lookml_dashboard?: LookerContentValidationLookMLDashboard | null;
	lookml_dashboard_element?: LookerContentValidationLookMLDashboardElement | null;
	/** A list of errors found for this piece of content */
	errors?: Array<LookerContentValidationError> | null;
	/** An id unique to this piece of content for this validation run */
	id?: string | null;
};

export type LookerContentView = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Id of viewed Look */
	look_id?: string | null;
	/** Id of the viewed Dashboard */
	dashboard_id?: string | null;
	/** Name or title of underlying content */
	title?: string | null;
	/** Content metadata id of the Look or Dashboard */
	content_metadata_id?: string | null;
	/** Id of user content was viewed by */
	user_id?: string | null;
	/** Id of group content was viewed by */
	group_id?: string | null;
	/** Number of times piece of content was viewed */
	view_count?: number | null;
	/** Number of times piece of content was favorited */
	favorite_count?: number | null;
	/** Date the piece of content was last viewed */
	last_viewed_at?: string | null;
	/** Week start date for the view and favorite count during that given week */
	start_of_week_date?: string | null;
};

export type LookerContext = {
	/** Agent instructions */
	instructions?: string | null;
	/** Show analytical details in preview */
	show_analytical_details?: boolean | null;
	/** Show debug info in preview */
	show_debug?: boolean | null;
};

export type LookerContinuousPalette = {
	/** Unique identity string */
	id?: string | null;
	/** Label for palette */
	label?: string | null;
	/** Type of palette */
	type?: string | null;
	/** Array of ColorStops in the palette */
	stops?: Array<LookerColorStop> | null;
};

export type LookerConversation = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Conversation unique identifier */
	id?: string | null;
	/** Conversation name */
	name?: string | null;
	/** The category of the conversation (e.g., dashboard, conversation) */
	category?: string | null;
	/** Conversation sources */
	sources?: Array<LookerSource> | null;
	/** User id */
	user_id?: string | null;
	/** Agent id */
	agent_id?: string | null;
	/** Is conversation soft deleted */
	deleted?: boolean | null;
	/** Conversation created_at */
	created_at?: string | null;
	/** Conversation updated_at */
	updated_at?: string | null;
	/** Conversation messages */
	messages?: Array<LookerConversationMessage> | null;
	conversation_agent?: LookerAgent | null;
	/** Agent associated with this conversation was deleted */
	missing_agent?: boolean | null;
	/** Studio Conversation ID (if this conversation was migrated) */
	studio_conversation_id?: string | null;
};

export type LookerConversationMessage = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Message unique identifier */
	id?: string | null;
	/** Message content */
	message?: { [key: string]: LookerJsonValue } | null;
	/** Message type */
	type?: string | null;
	/** Message order */
	order?: number | null;
};

export type LookerCostEstimate = {
	/** Cost of SQL statement */
	cost?: number | null;
	/** Does the result come from the cache? */
	cache_hit?: boolean | null;
	/** Cost measurement size */
	cost_unit?: string | null;
	/** Human-friendly message */
	message?: string | null;
};

export type LookerCreateCredentialsApi3 = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** API key client_id */
	client_id?: string | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** User defined purpose for this credential. */
	purpose?: string | null;
	/** API key client_secret */
	client_secret?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerCreateOAuthApplicationUserStateResponse = {
	/** User Id */
	user_id?: string | null;
	/** OAuth Application ID */
	oauth_application_id?: string | null;
};

export type LookerCredentialsApi3 = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** API key client_id */
	client_id?: string | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** User defined purpose for this credential. */
	purpose?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerCredentialsEmail = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** EMail address used for user login */
	email?: string | null;
	/** Force the user to change their password upon their next login */
	forced_password_reset_at_next_login?: boolean | null;
	/** Unique Id of the user */
	user_id?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Timestamp for most recent login using credential */
	logged_in_at?: string | null;
	/** Url with one-time use secret token that the user can use to reset password */
	password_reset_url?: string | null;
	/** Url with one-time use secret token that the user can use to setup account */
	account_setup_url?: string | null;
	/** Is password_reset_url expired or not present? */
	password_reset_url_expired?: boolean | null;
	/** Is account_setup_url expired or not present? */
	account_setup_url_expired?: boolean | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** Link to get this item */
	url?: string | null;
	/** Link to get this user */
	user_url?: string | null;
};

export type LookerCredentialsEmailSearch = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** EMail address used for user login */
	email?: string | null;
	/** Force the user to change their password upon their next login */
	forced_password_reset_at_next_login?: boolean | null;
	/** Unique Id of the user */
	user_id?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Timestamp for most recent login using credential */
	logged_in_at?: string | null;
	/** Url with one-time use secret token that the user can use to reset password */
	password_reset_url?: string | null;
	/** Url with one-time use secret token that the user can use to setup account */
	account_setup_url?: string | null;
	/** Is password_reset_url expired or not present? */
	password_reset_url_expired?: boolean | null;
	/** Is account_setup_url expired or not present? */
	account_setup_url_expired?: boolean | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** Link to get this item */
	url?: string | null;
	/** Link to get this user */
	user_url?: string | null;
};

export type LookerCredentialsEmbed = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** Embedder's id for a group to which this user was added during the most recent login */
	external_group_id?: string | null;
	/** Embedder's unique id for the user */
	external_user_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Timestamp for most recent login using credential */
	logged_in_at?: string | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerCredentialsGoogle = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** Google domain */
	domain?: string | null;
	/** EMail address */
	email?: string | null;
	/** Google's Unique ID for this user */
	google_user_id?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Timestamp for most recent login using credential */
	logged_in_at?: string | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerCredentialsLDAP = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** EMail address */
	email?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** LDAP Distinguished name for this user (as-of the last login) */
	ldap_dn?: string | null;
	/** LDAP Unique ID for this user */
	ldap_id?: string | null;
	/** Timestamp for most recent login using credential */
	logged_in_at?: string | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerCredentialsLookerOpenid = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** EMail address used for user login */
	email?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Timestamp for most recent login using credential */
	logged_in_at?: string | null;
	/** IP address of client for most recent login using credential */
	logged_in_ip?: string | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** Link to get this item */
	url?: string | null;
	/** Link to get this user */
	user_url?: string | null;
};

export type LookerCredentialsOIDC = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** EMail address */
	email?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Timestamp for most recent login using credential */
	logged_in_at?: string | null;
	/** OIDC OP's Unique ID for this user */
	oidc_user_id?: string | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerCredentialsSaml = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** EMail address */
	email?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Timestamp for most recent login using credential */
	logged_in_at?: string | null;
	/** Saml IdP's Unique ID for this user */
	saml_user_id?: string | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerCredentialsTotp = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** User has verified */
	verified?: boolean | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerCredentialsWorkforce = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for the creation of this credential */
	created_at?: string | null;
	/** Email address */
	email?: string | null;
	/** Has this credential been disabled? */
	is_disabled?: boolean | null;
	/** Timestamp for most recent login using credential */
	logged_in_at?: string | null;
	/** Workforce Unique ID for this user */
	workforce_user_id?: string | null;
	/** Short name for the type of this kind of credential */
	type?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerCustomWelcomeEmail = {
	/** If true, custom email content will replace the default body of welcome emails */
	enabled?: boolean | null;
	/** The HTML to use as custom content for welcome emails. Script elements and other potentially dangerous markup will be removed. */
	content?: string | null;
	/** The text to appear in the email subject line. Only available with a whitelabel license and whitelabel_configuration.advanced_custom_welcome_email enabled. */
	subject?: string | null;
	/** The text to appear in the header line of the email body. Only available with a whitelabel license and whitelabel_configuration.advanced_custom_welcome_email enabled. */
	header?: string | null;
};

export type LookerDBConnection = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Name of the connection. Also used as the unique identifier */
	name?: string | null;
	dialect?: LookerDialect | null;
	/** SQL Runner snippets for this connection */
	snippets?: Array<LookerSnippet> | null;
	/** True if PDTs are enabled on this connection */
	pdts_enabled?: boolean | null;
	/** ID of the LookML project to which this connection is scoped. Excluding or passing 'NULL' in this field makes the connection global. Beware that once configured this field cannot be modified. */
	project_id?: string | null;
	/** Requested JDBC driver version name */
	named_driver_version_requested?: string | null;
	/** Resolved JDBC driver version */
	named_driver_version_actual?: string | null;
	/** Host name/address of server; or the string 'localhost' in case of a connection over an SSH tunnel. */
	host?: string | null;
	/** Port number on server. If the connection is over an SSH tunnel, then the local port associated with the SSH tunnel. */
	port?: string | null;
	/** Username for server authentication */
	username?: string | null;
	/** (Write-Only) Password for server authentication */
	password?: string | null;
	/** Whether or not the password is present */
	has_password?: boolean | null;
	/** Whether Service Account OAuth authentication is enabled for this connection */
	service_account_auth_enabled?: boolean | null;
	/** Service Account OAuth authentication credential rules for this connection */
	service_account_rules?: Array<LookerDBConnectionServiceAccountRule> | null;
	/** Whether the connection uses OAuth for authentication. */
	uses_oauth?: boolean | null;
	/** Whether the connection uses key-pair for authentication. */
	uses_key_pair_auth?: boolean | null;
	/** Whether the integration uses the oauth instance account. */
	uses_instance_oauth?: boolean | null;
	/** Whether the connection uses service authentication certificate. */
	uses_service_auth?: boolean | null;
	/** (Write-Only) Base64 encoded Certificate body for server authentication (when appropriate for dialect). */
	certificate?: string | null;
	/** The name of the user attribute containing the connection certificate. */
	user_attr_certificate?: string | null;
	/** (Write-Only) Certificate keyfile type - .json, .p8 or .p12 */
	file_type?: string | null;
	/** Database name */
	database?: string | null;
	/** Time zone of database */
	db_timezone?: string | null;
	/** Timezone to use in queries */
	query_timezone?: string | null;
	/** Schema name */
	schema?: string | null;
	/** Maximum number of concurrent connection to use */
	max_connections?: number | null;
	/** Maximum number of concurrent queries to begin on this connection */
	max_queries?: number | null;
	/** Maximum number of concurrent queries per user to begin on this connection */
	max_queries_per_user?: number | null;
	/** Maximum size of query in GBs (BigQuery only, can be a user_attribute name) */
	max_billing_gigabytes?: string | null;
	/** Use SSL/TLS when connecting to server */
	ssl?: boolean | null;
	/** Verify the SSL */
	verify_ssl?: boolean | null;
	/** Name of temporary database (if used) */
	tmp_db_name?: string | null;
	/** Name of temporary host (if used) */
	tmp_db_host?: string | null;
	/** Additional params to add to JDBC connection string */
	jdbc_additional_params?: string | null;
	/** Connection Pool Timeout, in seconds */
	pool_timeout?: number | null;
	/** (Read/Write) SQL Dialect name */
	dialect_name?: string | null;
	/** Database connection has the ability to support open data studio from explore */
	supports_data_studio_link?: boolean | null;
	/** Creation date for this connection */
	created_at?: string | null;
	/** Id of user who last modified this connection configuration */
	user_id?: string | null;
	/** Is this an example connection? */
	example?: boolean | null;
	/** (Limited access feature) Are per user db credentials enabled. Enabling will remove previously set username and password */
	user_db_credentials?: boolean | null;
	/** Fields whose values map to user attribute names */
	user_attribute_fields?: Array<string> | null;
	/** Cron string specifying when maintenance such as PDT trigger checks and drops should be performed */
	maintenance_cron?: string | null;
	/** Unix timestamp at start of last completed PDT trigger check process */
	last_regen_at?: string | null;
	/** Unix timestamp at start of last completed PDT reap process */
	last_reap_at?: string | null;
	/** Precache tables in the SQL Runner */
	sql_runner_precache_tables?: boolean | null;
	/** Fetch Information Schema For SQL Writing */
	sql_writing_with_info_schema?: boolean | null;
	/** SQL statements (semicolon separated) to issue after connecting to the database. Requires `custom_after_connect_statements` license feature */
	after_connect_statements?: string | null;
	pdt_context_override?: LookerDBConnectionOverride | null;
	/** Is this connection created and managed by Looker */
	managed?: boolean | null;
	/** This field is only applicable to connections over an SSH Tunnel. The value of this field would be the local port associated with the SSH tunnel if configured manually. Otherwise either enter NULL or exclude this field. */
	custom_local_port?: number | null;
	/** The Id of the ssh tunnel this connection uses */
	tunnel_id?: string | null;
	/** Enable Transparent Network Substrate (TNS) connections */
	uses_tns?: boolean | null;
	/** Maximum number of threads to use to build PDTs in parallel */
	pdt_concurrency?: number | null;
	/** When disable_context_comment is true comment will not be added to SQL */
	disable_context_comment?: boolean | null;
	/** An External OAuth Application to use for authenticating to the database */
	oauth_application_id?: string | null;
	/** When true, error PDTs will be retried every regenerator cycle */
	always_retry_failed_builds?: boolean | null;
	/** After this many consecutive failed builds of a production PDT, queries that need to build it return its last build error instead of starting another build. Set to null to use the default (3). Doesn't apply when failed PDT builds are always retried. */
	pdt_build_retry_limit?: number | null;
	/** Whether the connection should authenticate with the Application Default Credentials of the host environment (limited to GCP and certain dialects). */
	uses_application_default_credentials?: boolean | null;
	/** An alternative Service Account to use for querying datasets (used primarily with `uses_application_default_credentials`) (limited to GCP and certain dialects). */
	impersonated_service_account?: string | null;
	/** When true, query cost estimate will be displayed in explore. */
	cost_estimate_enabled?: boolean | null;
	/** PDT builds on this connection can be kicked off and cancelled via API. */
	pdt_api_control_enabled?: boolean | null;
	/** Enable database connection pooling. */
	connection_pooling?: boolean | null;
	/** When true, represents that this connection is the default BQ connection. */
	default_bq_connection?: boolean | null;
	/** The project id of the default BigQuery storage project. */
	bq_storage_project_id?: string | null;
	/** When true, represents that all project roles have been verified. */
	bq_roles_verified?: boolean | null;
	/** The name of P4SA service account that is associated with the Looker instance */
	p4sa_name?: string | null;
	/** Disable query holding for this connection. */
	query_holding_disabled?: boolean | null;
	/** Service name used for connections with TNS enabled */
	service_name?: string | null;
};

export type LookerDBConnectionBase = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Name of the connection. Also used as the unique identifier */
	name?: string | null;
	dialect?: LookerDialect | null;
	/** SQL Runner snippets for this connection */
	snippets?: Array<LookerSnippet> | null;
	/** True if PDTs are enabled on this connection */
	pdts_enabled?: boolean | null;
	/** ID of the LookML project to which this connection is scoped. Excluding or passing 'NULL' in this field makes the connection global. Beware that once configured this field cannot be modified. */
	project_id?: string | null;
};

export type LookerDBConnectionOverride = {
	/** Context in which to override (`pdt` is the only allowed value) */
	context?: string | null;
	/** Host name/address of server */
	host?: string | null;
	/** Host name/address of server (same as host) */
	pdt_host?: string | null;
	/** Port number on server */
	port?: string | null;
	/** Port number on server (same as port) */
	pdt_port?: string | null;
	/** Username for server authentication */
	username?: string | null;
	/** Username for server authentication (same as username) */
	pdt_username?: string | null;
	/** (Write-Only) Password for server authentication */
	password?: string | null;
	/** (Write-Only) Password for server authentication (same as password) */
	pdt_password?: string | null;
	/** Whether or not the password is overridden in this context */
	has_password?: boolean | null;
	/** (Write-Only) Base64 encoded Certificate body for server authentication (when appropriate for dialect). */
	certificate?: string | null;
	/** (Write-Only) Base64 encoded Certificate body for server authentication (when appropriate for dialect) (same as certificate). */
	pdt_certificate?: string | null;
	/** (Write-Only) Certificate keyfile type - .json or .p12 */
	file_type?: string | null;
	/** (Write-Only) Certificate keyfile type - .json or .p12 (same as file_type) */
	pdt_file_type?: string | null;
	/** Database name */
	database?: string | null;
	/** Database name (same as database) */
	pdt_database?: string | null;
	/** Schema name */
	schema?: string | null;
	/** Schema name (same as schema) */
	pdt_schema?: string | null;
	/** Additional params to add to JDBC connection string */
	jdbc_additional_params?: string | null;
	/** Additional params to add to JDBC connection string (same as jdbc_additional_params) */
	pdt_jdbc_additional_params?: string | null;
	/** SQL statements (semicolon separated) to issue after connecting to the database. Requires `custom_after_connect_statements` license feature */
	after_connect_statements?: string | null;
	/** SQL statements (semicolon separated) to issue after connecting to the database. Requires `custom_after_connect_statements` license feature (same as after_connect_statements) */
	pdt_after_connect_statements?: string | null;
	/** Service name used for connections with TNS enabled */
	pdt_service_name?: string | null;
};

export type LookerDBConnectionServiceAccountRule = {
	/** Unique ID of the service account rule */
	id?: string | null;
	/** ID of the associated database connection */
	db_connection_id?: string | null;
	/** Looker group ID associated with this rule (nil for default rule) */
	group_id?: string | null;
	/** Whether this rule is the default fallback rule for the connection */
	is_default?: boolean | null;
	/** Evaluation priority order for the rule (lower numbers evaluated first) */
	priority?: number | null;
	/** Type of credential (e.g. GCP_SERVICE_ACCOUNT_KEY_JSON) */
	credential_type?: string | null;
	/** (Write-Only) Base64 or raw JSON service account key for authentication */
	certificate?: string | null;
	/** Whether credentials have been configured for this rule */
	has_credentials?: boolean | null;
	/** Timestamp when the rule was created */
	created_at?: string | null;
	/** Timestamp when the rule was last updated */
	updated_at?: string | null;
};

export type LookerDBConnectionTestResult = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** JDBC connection string. (only populated in the 'connect' test) */
	connection_string?: string | null;
	/** Result message of test */
	message?: string | null;
	/** Name of test */
	name?: string | null;
	/** Result code of test */
	status?: string | null;
};

export type LookerDashboard = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Content Favorite Id */
	content_favorite_id?: string | null;
	/** Id of content metadata */
	content_metadata_id?: string | null;
	/** Description */
	description?: string | null;
	/** Is Hidden */
	hidden?: boolean | null;
	/** Unique Id */
	id?: string | null;
	model?: LookerLookModel | null;
	/** Timezone in which the Dashboard will run by default. */
	query_timezone?: string | null;
	/** Is Read-only */
	readonly?: boolean | null;
	/** Refresh Interval, as a time duration phrase like "2 hours 30 minutes". A number with no time units will be interpreted as whole seconds. */
	refresh_interval?: string | null;
	/** Refresh Interval in milliseconds */
	refresh_interval_to_i?: number | null;
	folder?: LookerFolderBase | null;
	/** Dashboard Title */
	title?: string | null;
	/** Id of User */
	user_id?: string | null;
	/** Content Metadata Slug */
	slug?: string | null;
	/** The preferred route for viewing this dashboard (ie: dashboards or dashboards-next) */
	preferred_viewer?: string | null;
	certification_metadata?: LookerCertification | null;
	/** Enables alerts to keep in sync with dashboard filter changes */
	alert_sync_with_dashboard_filter_enabled?: boolean | null;
	/** Whether chat is enabled for this dashboard */
	chat_enabled?: boolean | null;
	/** Background color */
	background_color?: string | null;
	/** Time that the Dashboard was created. */
	created_at?: string | null;
	/** Enables crossfiltering in dashboards - only available in dashboards-next (beta) */
	crossfilter_enabled?: boolean | null;
	/** Elements */
	dashboard_elements?: Array<LookerDashboardElement> | null;
	/** Filters */
	dashboard_filters?: Array<LookerDashboardFilter> | null;
	/** Layouts */
	dashboard_layouts?: Array<LookerDashboardLayout> | null;
	/** Whether or not a dashboard is 'soft' deleted. */
	deleted?: boolean | null;
	/** Time that the Dashboard was 'soft' deleted. */
	deleted_at?: string | null;
	/** Id of User that 'soft' deleted the dashboard. */
	deleter_id?: string | null;
	/** Relative path of URI of LookML file to edit the dashboard (LookML dashboard only). */
	edit_uri?: string | null;
	/** Allow visualizations to be viewed in full screen mode */
	enable_viz_full_screen?: boolean | null;
	/** Number of times favorited */
	favorite_count?: number | null;
	/** Sets the default state of the filters bar to collapsed or open */
	filters_bar_collapsed?: boolean | null;
	/** Sets the default state of the filters location to top(true) or right(false) */
	filters_location_top?: boolean | null;
	/** Time the dashboard was last accessed */
	last_accessed_at?: string | null;
	/** Time last viewed in the Looker web UI */
	last_viewed_at?: string | null;
	/** Time that the Dashboard was most recently updated. */
	updated_at?: string | null;
	/** Id of User that most recently updated the dashboard. */
	last_updater_id?: string | null;
	/** Name of User that most recently updated the dashboard. */
	last_updater_name?: string | null;
	/** Name of User that created the dashboard. */
	user_name?: string | null;
	/** configuration option that governs how dashboard loading will happen. */
	load_configuration?: string | null;
	/** Links this dashboard to a particular LookML dashboard such that calling a **sync** operation on that LookML dashboard will update this dashboard to match. */
	lookml_link_id?: string | null;
	/** Show filters bar. **Security Note:** This property only affects the *cosmetic* appearance of the dashboard, not a user's ability to access data. Hiding the filters bar does **NOT** prevent users from changing filters by other means. For information on how to set up secure data access control… */
	show_filters_bar?: boolean | null;
	/** Show title */
	show_title?: boolean | null;
	/** Id of folder */
	folder_id?: string | null;
	/** Color of text on text tiles */
	text_tile_text_color?: string | null;
	/** Tile background color */
	tile_background_color?: string | null;
	/** Tile text color */
	tile_text_color?: string | null;
	/** Title color */
	title_color?: string | null;
	/** Number of times viewed in the Looker web UI */
	view_count?: number | null;
	appearance?: LookerDashboardAppearance | null;
	/** Number of queries executed on this dashboard in the last N days */
	usage_count?: number | null;
	/** Is the owner disabled */
	is_owner_disabled?: boolean | null;
	/** Relative URL of the dashboard */
	url?: string | null;
	/** The layout granularity to apply to this dashboard (ie: default or granular) */
	layout_granularity?: string | null;
	/** Whether to preserve the desktop layout on mobile viewports. i.e. don't force a single column layout on mobile. */
	preserve_desktop_layout?: boolean | null;
	/** Dashboard style. Allowed values are "classic", "modern" */
	style?: string | null;
	download_settings?: LookerDashboardDownloadSettings | null;
};

export type LookerDashboardAggregateTableLookml = {
	/** Dashboard Id */
	dashboard_id?: string | null;
	/** Aggregate Table LookML */
	aggregate_table_lookml?: string | null;
};

export type LookerDashboardAppearance = {
	/** Page margin (side) width */
	page_side_margins?: number | null;
	/** Background color for the dashboard */
	page_background_color?: string | null;
	/** Title alignment on dashboard tiles */
	tile_title_alignment?: string | null;
	/** Space between tiles */
	tile_space_between?: number | null;
	/** Background color for tiles */
	tile_background_color?: string | null;
	/** Tile shadow on/off */
	tile_shadow?: boolean | null;
	/** Key color */
	key_color?: string | null;
	/** Whether to modernize visualizations on this dashboard */
	modern_vis2026?: boolean | null;
	/** Toggle to show dashboard header. Defaults to true. */
	show_dashboard_header?: boolean | null;
	/** Toggle to show dashboard title. Defaults to true. */
	show_title?: boolean | null;
	/** Toggle to show filters bar. Defaults to true. */
	show_filters_bar?: boolean | null;
	/** Toggle to show filters toggle button. Defaults to true. */
	show_filters_toggle?: boolean | null;
	/** Toggle to show reload data icon/button. Defaults to true. */
	show_reload_data_icon?: boolean | null;
	/** Toggle to show dashboard actions menu. Defaults to true. */
	show_dashboard_menu?: boolean | null;
	/** Toggle to show last updated indicator. Defaults to true. */
	show_last_updated_indicator?: boolean | null;
	/** Background image opacity (0.0 to 1.0) */
	background_opacity?: number | null;
};

export type LookerDashboardBase = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Content Favorite Id */
	content_favorite_id?: string | null;
	/** Id of content metadata */
	content_metadata_id?: string | null;
	/** Description */
	description?: string | null;
	/** Is Hidden */
	hidden?: boolean | null;
	/** Unique Id */
	id?: string | null;
	model?: LookerLookModel | null;
	/** Timezone in which the Dashboard will run by default. */
	query_timezone?: string | null;
	/** Is Read-only */
	readonly?: boolean | null;
	/** Refresh Interval, as a time duration phrase like "2 hours 30 minutes". A number with no time units will be interpreted as whole seconds. */
	refresh_interval?: string | null;
	/** Refresh Interval in milliseconds */
	refresh_interval_to_i?: number | null;
	folder?: LookerFolderBase | null;
	/** Dashboard Title */
	title?: string | null;
	/** Id of User */
	user_id?: string | null;
	/** Content Metadata Slug */
	slug?: string | null;
	/** The preferred route for viewing this dashboard (ie: dashboards or dashboards-next) */
	preferred_viewer?: string | null;
	certification_metadata?: LookerCertification | null;
};

export type LookerDashboardDownloadSettings = {
	/** Format option */
	format_option?: string | null;
	/** Value option */
	value_options?: string | null;
	/** Result option */
	result_options?: string | null;
	/** Limit option */
	limit_options?: string | null;
	/** Rows limit */
	rows_limit?: number | null;
	/** Columns limit */
	columns_limit?: number | null;
	/** Append Excel metadata */
	append_excel_metadata?: boolean | null;
	/** Include filter context in PNG downloads */
	include_filters?: boolean | null;
};

export type LookerDashboardElement = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Text tile body text */
	body_text?: string | null;
	/** Text tile body text as Html */
	body_text_as_html?: string | null;
	/** Id of Dashboard */
	dashboard_id?: string | null;
	/** Id of Dashboard Layout */
	dashboard_layout_id?: string | null;
	/** ID of the group to place this element under in the layout */
	group_id?: string | null;
	/** Relative path of URI of LookML file to edit the dashboard element (LookML dashboard only). */
	edit_uri?: string | null;
	/** Unique Id */
	id?: string | null;
	look?: LookerLookWithQuery | null;
	/** Id Of Look */
	look_id?: string | null;
	/** LookML link ID */
	lookml_link_id?: string | null;
	/** ID of merge result */
	merge_result_id?: string | null;
	/** Note Display */
	note_display?: string | null;
	/** Note State */
	note_state?: string | null;
	/** Note Text */
	note_text?: string | null;
	/** Note Text as Html */
	note_text_as_html?: string | null;
	query?: LookerQuery | null;
	/** Id Of Query */
	query_id?: string | null;
	/** ID of the filter this element represents */
	filter_id?: string | null;
	/** Refresh Interval */
	refresh_interval?: string | null;
	/** Refresh Interval as integer */
	refresh_interval_to_i?: number | null;
	result_maker?: LookerResultMakerWithIdVisConfigAndDynamicFields | null;
	/** ID of the ResultMakerLookup entry. */
	result_maker_id?: string | null;
	/** Text tile subtitle text */
	subtitle_text?: string | null;
	/** Title of dashboard element */
	title?: string | null;
	/** Whether title is hidden */
	title_hidden?: boolean | null;
	/** Text tile title */
	title_text?: string | null;
	/** Type */
	type?: string | null;
	/** Count of Alerts associated to a dashboard element */
	alert_count?: number | null;
	/** JSON with all the properties required for rich editor and buttons elements */
	rich_content_json?: string | null;
	/** Text tile title text as Html */
	title_text_as_html?: string | null;
	/** Text tile subtitle text as Html */
	subtitle_text_as_html?: string | null;
	/** Extension ID */
	extension_id?: string | null;
	/** Custom ARIA description text */
	aria_description?: string | null;
	certification_metadata?: LookerCertification | null;
	/** ID of Dashboard Image */
	image_id?: string | null;
	/** Images */
	images?: Array<LookerImage> | null;
};

export type LookerDashboardFilter = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Id of Dashboard */
	dashboard_id?: string | null;
	/** Name of filter */
	name?: string | null;
	/** Title of filter */
	title?: string | null;
	/** Type of filter: one of date, number, string, or field */
	type?: string | null;
	/** Default value of filter */
	default_value?: string | null;
	/** Model of filter (required if type = field) */
	model?: string | null;
	/** Explore of filter (required if type = field) */
	explore?: string | null;
	/** Dimension of filter (required if type = field) */
	dimension?: string | null;
	/** Field information */
	field?: { [key: string]: LookerJsonValue } | null;
	/** Display order of this filter relative to other filters */
	row?: number | null;
	/** Array of listeners for faceted filters */
	listens_to_filters?: Array<string> | null;
	/** Whether the filter allows multiple filter values (deprecated in the latest version of dashboards) */
	allow_multiple_values?: boolean | null;
	/** Whether the filter requires a value to run the dashboard */
	required?: boolean | null;
	/** The visual configuration for this filter. Used to set up how the UI for this filter should appear. */
	ui_config?: { [key: string]: LookerJsonValue } | null;
};

export type LookerDashboardLayout = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Id of Dashboard */
	dashboard_id?: string | null;
	/** Type */
	type?: string | null;
	/** Is Active */
	active?: boolean | null;
	/** Column Width */
	column_width?: number | null;
	/** Width */
	width?: number | null;
	/** Whether or not the dashboard layout is deleted. */
	deleted?: boolean | null;
	/** Title extracted from the dashboard this layout represents. */
	dashboard_title?: string | null;
	/** Components */
	dashboard_layout_components?: Array<LookerDashboardLayoutComponent> | null;
	/** Label */
	label?: string | null;
	/** Description */
	description?: string | null;
	/** Order */
	order?: number | null;
	/** LookML link ID (stable name) */
	lookml_link_id?: string | null;
};

export type LookerDashboardLayoutComponent = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Id of Dashboard Layout */
	dashboard_layout_id?: string | null;
	/** Id Of Dashboard Element */
	dashboard_element_id?: string | null;
	/** Row */
	row?: number | null;
	/** Column */
	column?: number | null;
	/** Width */
	width?: number | null;
	/** Height */
	height?: number | null;
	/** Whether or not the dashboard layout component is deleted */
	deleted?: boolean | null;
	/** Dashboard element title, extracted from the Dashboard Element. */
	element_title?: string | null;
	/** Whether or not the dashboard element title is displayed. */
	element_title_hidden?: boolean | null;
	/** Visualization type, extracted from a query's vis_config */
	vis_type?: string | null;
	/** Row (granular layout) */
	granular_row?: number | null;
	/** Column (granular layout) */
	granular_column?: number | null;
	/** Width (granular layout) */
	granular_width?: number | null;
	/** Height (granular layout) */
	granular_height?: number | null;
	/** Id of parent Dashboard Layout Component group */
	group_id?: string | null;
};

export type LookerDashboardLookml = {
	/** Id of Dashboard */
	dashboard_id?: string | null;
	/** (Write-Only) Id of the folder */
	folder_id?: string | null;
	/** lookml of UDD */
	lookml?: string | null;
};

export type LookerDataActionForm = {
	state?: LookerDataActionUserState | null;
	/** Array of form fields. */
	fields?: Array<LookerDataActionFormField> | null;
};

export type LookerDataActionFormField = {
	/** Name */
	name?: string | null;
	/** Human-readable label */
	label?: string | null;
	/** Description of field */
	description?: string | null;
	/** Type of field. */
	type?: string | null;
	/** Default value of the field. */
	default?: string | null;
	/** The URL for an oauth link, if type is 'oauth_link'. */
	oauth_url?: string | null;
	/** Whether or not a field supports interactive forms. */
	interactive?: boolean | null;
	/** Whether or not the field is required. This is a user-interface hint. A user interface displaying this form should not submit it without a value for this field. The action server must also perform this validation. */
	required?: boolean | null;
	/** If the form type is 'select', a list of options to be selected from. */
	options?: Array<LookerDataActionFormSelectOption> | null;
};

export type LookerDataActionFormSelectOption = {
	/** Name */
	name?: string | null;
	/** Human-readable label */
	label?: string | null;
};

export type LookerDataActionResponse = {
	/** ID of the webhook event that sent this data action. In some error conditions, this may be null. */
	webhook_id?: string | null;
	/** Whether the data action was successful. */
	success?: boolean | null;
	/** When true, indicates that the client should refresh (rerun) the source query because the data may have been changed by the action. */
	refresh_query?: boolean | null;
	validation_errors?: LookerValidationError | null;
	/** Optional message returned by the data action server describing the state of the action that took place. This can be used to implement custom failure messages. If a failure is related to a particular form field, the server should send back a validation error instead. The Looker web UI does not… */
	message?: string | null;
};

export type LookerDataActionUserState = {
	/** User state data */
	data?: string | null;
	/** Time in seconds until the state needs to be refreshed */
	refresh_time?: number | null;
};

export type LookerDataFilter = {
	/** The field to filter on. */
	field?: string | null;
	/** The default value used for this filter. */
	value?: string | null;
	/** The type of filter present on a datasource. */
	type?: string | null;
};

export type LookerDataMessage = {
	query?: LookerDataQuery | null;
	/** SQL generated by the system. */
	generatedSql?: string | null;
	result?: LookerDataResult | null;
	generatedLookerQuery?: LookerQuery | null;
	bigQueryJob?: LookerBigQueryJob | null;
};

export type LookerDataQuery = {
	/** A natural language question to answer. */
	question?: string | null;
	/** A snake-case name for the query. */
	name?: string | null;
	/** The datasources available to answer the question. */
	datasources?: Array<LookerDatasource> | null;
	looker?: LookerQuery | null;
};

export type LookerDataResult = {
	/** A snake-case name for the data result. */
	name?: string | null;
	schema?: LookerDataSourceSchema | null;
	/** The content of the data. */
	data?: Array<LookerJsonValue> | null;
};

export type LookerDataSourceSchema = {
	/** The fields in the schema. */
	fields?: Array<LookerField> | null;
	/** A textual description of the table's content and purpose. */
	description?: string | null;
	/** A list of alternative names or synonyms. */
	synonyms?: Array<string> | null;
	/** A list of tags or keywords. */
	tags?: Array<string> | null;
	/** Table displayName. */
	displayName?: string | null;
	/** The filters on the datasource's underlying data. */
	filters?: Array<LookerDataFilter> | null;
};

export type LookerDatagroup = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** UNIX timestamp at which this entry was created. */
	created_at?: number | null;
	/** Unique ID of the datagroup */
	id?: string | null;
	/** Name of the model containing the datagroup. Unique when combined with name. */
	model_name?: string | null;
	/** Name of the datagroup. Unique when combined with model_name. */
	name?: string | null;
	/** UNIX timestamp before which cache entries are considered stale. Cannot be in the future. */
	stale_before?: number | null;
	/** UNIX timestamp at which this entry trigger was last checked. */
	trigger_check_at?: number | null;
	/** The message returned with the error of the last trigger check. */
	trigger_error?: string | null;
	/** The value of the trigger when last checked. */
	trigger_value?: string | null;
	/** UNIX timestamp at which this entry became triggered. Cannot be in the future. */
	triggered_at?: number | null;
};

export type LookerDatasource = {
	lookerExploreReference?: LookerLookerExploreReference | null;
	schema?: LookerDataSourceSchema | null;
	/** A struct representation of the schema. */
	structSchema?: { [key: string]: LookerJsonValue } | null;
};

export type LookerDelegateOauthTest = {
	/** Delegate Oauth Connection Name */
	name?: string | null;
	/** The ID of the installation target. For Slack, this would be workspace id. */
	installation_target_id?: string | null;
	/** Installation ID */
	installation_id?: string | null;
	/** Whether or not the test was successful */
	success?: boolean | null;
};

export type LookerDependencyGraph = {
	/** The graph structure in the dot language that can be rendered into an image. */
	graph_text?: string | null;
};

export type LookerDeployStatusResponse = {
	/** Status of the deploy (e.g., 'PENDING', 'COMPILING', 'SUCCESS', 'FAILED') */
	status?: string | null;
	/** Error message if the deploy failed */
	error?: string | null;
	/** Commit SHA of the deployment */
	commit_sha?: string | null;
};

export type LookerDialect = {
	/** The name of the dialect */
	name?: string | null;
	/** The human-readable label of the connection */
	label?: string | null;
	/** Whether the dialect supports query cost estimates */
	supports_cost_estimate?: boolean | null;
	/** How the dialect handles cost estimation */
	cost_estimate_style?: string | null;
	/** PDT index columns */
	persistent_table_indexes?: string | null;
	/** PDT sortkey columns */
	persistent_table_sortkeys?: string | null;
	/** PDT distkey column */
	persistent_table_distkey?: string | null;
	/** Supports streaming results */
	supports_streaming?: boolean | null;
	/** Should SQL Runner snippets automatically be run */
	automatically_run_sql_runner_snippets?: boolean | null;
	/** Array of names of the tests that can be run on a connection using this dialect */
	connection_tests?: Array<string> | null;
	/** Is supported with the inducer (i.e. generate from sql) */
	supports_inducer?: boolean | null;
	/** Can multiple databases be accessed from a connection using this dialect */
	supports_multiple_databases?: boolean | null;
	/** Whether the dialect supports allowing Looker to build persistent derived tables */
	supports_persistent_derived_tables?: boolean | null;
	/** Does the database have client SSL support settable through the JDBC string explicitly? */
	has_ssl_support?: boolean | null;
};

export type LookerDialectDriverNamesVersion = {
	/** Name to be passed to the backend */
	name?: string | null;
	/** Name to be displayed in the frontend. */
	display_name?: string | null;
};

export type LookerDialectInfo = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Default number max connections */
	default_max_connections?: string | null;
	/** Default port number */
	default_port?: string | null;
	/** Default number max queries */
	default_max_queries?: string | null;
	/** Default number max queries per user */
	default_max_queries_per_user?: string | null;
	/** Is the supporting driver installed */
	installed?: boolean | null;
	/** The human-readable label of the connection */
	label?: string | null;
	/** What the dialect calls the equivalent of a normal SQL table */
	label_for_database_equivalent?: string | null;
	/** What the dialect calls the equivalent of a schema-level namespace */
	label_for_schema_equivalent?: string | null;
	/** The name of the dialect */
	name?: string | null;
	/** The name of the driver used for this dialect */
	supported_driver_name?: string | null;
	/** Array of supported drivers for a given dialect */
	supported_driver_versions?: Array<LookerDialectDriverNamesVersion> | null;
	supported_options?: LookerDialectInfoOptions | null;
};

export type LookerDialectInfoOptions = {
	/** Has additional params support */
	additional_params?: boolean | null;
	/** Has support for issuing statements after connecting to the database */
	after_connect_statements?: boolean | null;
	/** Has analytical view support */
	analytical_view_dataset?: boolean | null;
	/** Has auth support */
	auth?: boolean | null;
	/** Has configurable cost estimation */
	cost_estimate?: boolean | null;
	/** Disable this connection. This will prevent any queries from running on this connection. */
	disabled?: boolean | null;
	/** Disable query holding for this connection. */
	query_holding_disabled?: boolean | null;
	/** Can disable query context comments */
	disable_context_comment?: boolean | null;
	/** Host is required */
	host?: boolean | null;
	/** Instance name is required */
	instance_name?: boolean | null;
	/** Has support for key pair authentication */
	key_pair_authentication?: boolean | null;
	/** Has max billing gigabytes support */
	max_billing_gigabytes?: boolean | null;
	/** Has support for a service account */
	oauth_credentials?: boolean | null;
	/** Has OAuth for PDT support */
	pdts_for_oauth?: boolean | null;
	/** Port can be specified */
	port?: boolean | null;
	/** Has project name support */
	project_name?: boolean | null;
	/** Schema can be specified */
	schema?: boolean | null;
	/** Has support for a service account */
	service_account_credentials?: boolean | null;
	/** Has TLS/SSL support */
	ssl?: boolean | null;
	/** Has timezone support */
	timezone?: boolean | null;
	/** Has tmp table support */
	tmp_table?: boolean | null;
	/** Has Oracle TNS support */
	tns?: boolean | null;
	/** Username can be specified */
	username?: boolean | null;
	/** Username is required */
	username_required?: boolean | null;
	/** Has support for connection pooling */
	supports_connection_pooling?: boolean | null;
	/** Has user attribute certificate support */
	user_attribute_certificate?: boolean | null;
};

export type LookerDigestEmailSend = {
	/** True if content was successfully generated and delivered */
	configuration_delivered?: boolean | null;
};

export type LookerDigestEmails = {
	/** Whether or not digest emails are enabled */
	is_enabled?: boolean | null;
};

export type LookerDiscretePalette = {
	/** Unique identity string */
	id?: string | null;
	/** Label for palette */
	label?: string | null;
	/** Type of palette */
	type?: string | null;
	/** Array of colors in the palette */
	colors?: Array<string> | null;
};

export type LookerEgressIpAddresses = {
	/** Egress IP addresses */
	egress_ip_addresses?: Array<string> | null;
};

export type LookerEmbedConfig = {
	/** List of domains to allow for embedding */
	domain_allowlist?: Array<string> | null;
	/** List of base urls to allow for alert/schedule */
	alert_url_allowlist?: Array<string> | null;
	/** Owner of who defines the alert/schedule params on the base url */
	alert_url_param_owner?: string | null;
	/** Label for the alert/schedule url */
	alert_url_label?: string | null;
	/** Is SSO embedding enabled for this Looker */
	sso_auth_enabled?: boolean | null;
	/** Is Cookieless embedding enabled for this Looker */
	embed_cookieless_v2?: boolean | null;
	/** Is embed content navigation enabled for this looker */
	embed_content_navigation?: boolean | null;
	/** Is embed content management enabled for this Looker */
	embed_content_management?: boolean | null;
	/** When true, filter information is shown on embedded dashboard tiles */
	embed_show_tile_filter_information?: boolean | null;
	/** Default net new visualizations in embedded context to Modern theme */
	embed_vis_modernization_default?: boolean | null;
	/** When true, prohibits the use of Looker login pages in non-Looker iframes. When false, Looker login pages may be used in non-Looker hosted iframes. */
	strict_sameorigin_for_login?: boolean | null;
	/** When true, filters are enabled on embedded Looks */
	look_filters?: boolean | null;
	/** When true, removes navigation to Looks from embedded dashboards and explores. */
	hide_look_navigation?: boolean | null;
	/** Tree of allowed embed permissions */
	permissions?: { [key: string]: LookerJsonValue } | null;
	/** True if embedding is licensed for this Looker instance. */
	embed_enabled?: boolean | null;
};

export type LookerEmbedCookielessSessionAcquireResponse = {
	/** One time token used to create or to attach to an embedded session in the Looker application server. */
	authentication_token?: string | null;
	/** Authentication token time to live in seconds. */
	authentication_token_ttl?: number | null;
	/** Token used to load and navigate between Looker pages. */
	navigation_token?: string | null;
	/** Navigation token time to live in seconds. */
	navigation_token_ttl?: number | null;
	/** Token to used to call Looker APIs. */
	api_token?: string | null;
	/** Api token time to live in seconds. */
	api_token_ttl?: number | null;
	/** Token referencing the actual embed session. It is used to generate new api, navigation and authentication tokens. api and navigation tokens are short lived and must be refreshed regularly. A new authentication token must be acquired for each IFRAME that is created. The session_reference_token… */
	session_reference_token?: string | null;
	/** Session reference token time to live in seconds. Note that this is the same as actual embed session. The session is expired when the value is set to zero. It is important to note that the generate token endpoint does NOT return an error when the embed session has expired. If an embedding… */
	session_reference_token_ttl?: number | null;
};

export type LookerEmbedCookielessSessionGenerateTokensResponse = {
	/** Token used to load and navigate between Looker pages. */
	navigation_token?: string | null;
	/** Navigation token time to live in seconds. */
	navigation_token_ttl?: number | null;
	/** Token to used to call Looker APIs. */
	api_token?: string | null;
	/** Api token time to live in seconds. */
	api_token_ttl?: number | null;
	/** Token referencing the embed session and is used to generate new authentication, navigation and api tokens. */
	session_reference_token?: string | null;
	/** Session reference token time to live in seconds. Note that this is the same as actual session. */
	session_reference_token_ttl?: number | null;
};

export type LookerEmbedSecret = {
	/** Signing algorithm to use with this secret. Either `hmac/sha-256`(default) or `hmac/sha-1` */
	algorithm?: string | null;
	/** When secret was created */
	created_at?: string | null;
	/** Is this secret currently enabled */
	enabled?: boolean | null;
	/** Unique Id */
	id?: string | null;
	/** Secret for use with SSO embedding */
	secret?: string | null;
	/** Id of user who created this secret */
	user_id?: string | null;
	/** Field to distinguish between SSO secrets and JWT secrets Valid values are: "SSO", "JWT". */
	secret_type?: string | null;
};

export type LookerEmbedUrlResponse = {
	/** The embed URL. Any modification to this string will make the URL unusable. */
	url?: string | null;
};

export type LookerErrorMessage = {
	/** The text of the error. */
	text?: string | null;
};

export type LookerExampleQueries = {
	/** A list of derived and authored example queries. */
	exampleQueries?: Array<LookerExampleQuery> | null;
};

export type LookerExampleQuery = {
	/** A natural language question that a user might ask. */
	naturalLanguageQuestion?: string | null;
	/** The SQL query that should be generated to answer the natural language question. */
	sqlQuery?: string | null;
};

export type LookerExternalOauthApplication = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** ID of this OAuth Application */
	id?: string | null;
	/** The name of this application. For Snowflake connections, this should be the name of the host database. */
	name?: string | null;
	/** The OAuth Client ID for this application */
	client_id?: string | null;
	/** (Write-Only) The OAuth Client Secret for this application */
	client_secret?: string | null;
	/** The OAuth Tenant ID for this application */
	tenant_id?: string | null;
	/** The database dialect for this application. */
	dialect_name?: string | null;
	/** The OAuth provider for this application (e.g., 'entra'). Null for standard dialect OAuth. */
	provider?: string | null;
	/** Space-delimited OAuth scopes to request when authorizing users. Required when provider is 'entra': the Snowflake resource application's scope, e.g. 'api://<application-id-uri>/session:role-any' (offline_access is added automatically). */
	scopes?: string | null;
	/** Whether this application supports bi-directional data access. */
	bi_directional_data_access?: boolean | null;
	/** Creation time for this application */
	created_at?: string | null;
};

export type LookerField = {
	/** The name of the field. */
	name?: string | null;
	/** The type of the field. */
	type?: string | null;
	/** A brief description of the field. */
	description?: string | null;
	/** The mode of the field (e.g., NULLABLE, REPEATED). */
	mode?: string | null;
	/** A list of alternative names or synonyms. */
	synonyms?: Array<string> | null;
	/** A list of tags or keywords. */
	tags?: Array<string> | null;
	/** Field displayName. */
	displayName?: string | null;
	/** Recursive property for nested schema structures. */
	subfields?: Array<LookerJsonValue> | null;
	/** Field category. */
	category?: string | null;
	/** Looker only. Value format of the field. */
	valueFormat?: string | null;
};

export type LookerFolder = {
	/** Unique Name */
	name?: string | null;
	/** Id of Parent. If the parent id is null, this is a root-level entry */
	parent_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Id of content metadata */
	content_metadata_id?: string | null;
	/** Time the space was created */
	created_at?: string | null;
	/** User Id of Creator */
	creator_id?: string | null;
	/** Children Count */
	child_count?: number | null;
	/** Embedder's Id if this folder was autogenerated as an embedding shared folder via 'external_group_id' in an SSO embed login */
	external_id?: string | null;
	/** Folder is an embed folder */
	is_embed?: boolean | null;
	/** Folder is the root embed shared folder */
	is_embed_shared_root?: boolean | null;
	/** Folder is the root embed users folder */
	is_embed_users_root?: boolean | null;
	/** Folder is a user's personal folder */
	is_personal?: boolean | null;
	/** Folder is descendant of a user's personal folder */
	is_personal_descendant?: boolean | null;
	/** Folder is the root shared folder */
	is_shared_root?: boolean | null;
	/** Folder is the root user folder */
	is_users_root?: boolean | null;
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Dashboards */
	dashboards?: Array<LookerDashboardBase> | null;
	/** Looks */
	looks?: Array<LookerLookWithDashboards> | null;
};

export type LookerFolderBase = {
	/** Unique Name */
	name?: string | null;
	/** Id of Parent. If the parent id is null, this is a root-level entry */
	parent_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Id of content metadata */
	content_metadata_id?: string | null;
	/** Time the folder was created */
	created_at?: string | null;
	/** User Id of Creator */
	creator_id?: string | null;
	/** Children Count */
	child_count?: number | null;
	/** Embedder's Id if this folder was autogenerated as an embedding shared folder via 'external_group_id' in an SSO embed login */
	external_id?: string | null;
	/** Folder is an embed folder */
	is_embed?: boolean | null;
	/** Folder is the root embed shared folder */
	is_embed_shared_root?: boolean | null;
	/** Folder is the root embed users folder */
	is_embed_users_root?: boolean | null;
	/** Folder is a user's personal folder */
	is_personal?: boolean | null;
	/** Folder is descendant of a user's personal folder */
	is_personal_descendant?: boolean | null;
	/** Folder is the root shared folder */
	is_shared_root?: boolean | null;
	/** Folder is the root user folder */
	is_users_root?: boolean | null;
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
};

export type LookerGitBranch = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** The short name on the local. Updating `name` results in `git checkout <new_name>` */
	name?: string | null;
	/** The name of the remote */
	remote?: string | null;
	/** The short name on the remote */
	remote_name?: string | null;
	/** Name of error */
	error?: string | null;
	/** Message describing an error if present */
	message?: string | null;
	/** Name of the owner of a personal branch */
	owner_name?: string | null;
	/** Whether or not this branch is readonly */
	readonly?: boolean | null;
	/** Whether or not this branch is a personal branch - readonly for all developers except the owner */
	personal?: boolean | null;
	/** Whether or not a local ref exists for the branch */
	is_local?: boolean | null;
	/** Whether or not a remote ref exists for the branch */
	is_remote?: boolean | null;
	/** Whether or not this is the production branch */
	is_production?: boolean | null;
	/** Number of commits the local branch is ahead of the remote */
	ahead_count?: number | null;
	/** Number of commits the local branch is behind the remote */
	behind_count?: number | null;
	/** UNIX timestamp at which this branch was last committed. */
	commit_at?: number | null;
	/** The resolved ref of this branch. Updating `ref` results in `git reset --hard <new_ref>``. */
	ref?: string | null;
	/** The resolved ref of this branch remote. */
	remote_ref?: string | null;
};

export type LookerGitConnectionTest = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Human readable string describing the test */
	description?: string | null;
	/** A short string, uniquely naming this test */
	id?: string | null;
};

export type LookerGitConnectionTestResult = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** A short string, uniquely naming this test */
	id?: string | null;
	/** Additional data from the test */
	message?: string | null;
	/** Either 'pass' or 'fail' */
	status?: string | null;
};

export type LookerGitStatus = {
	/** Git action: add, delete, etc */
	action?: string | null;
	/** When true, changes to the local file conflict with the remote repository */
	conflict?: boolean | null;
	/** When true, the file can be reverted to an earlier state */
	revertable?: boolean | null;
	/** Git description of the action */
	text?: string | null;
};

export type LookerGoldenQuery = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique identifier for the golden question */
	id?: number | null;
	/** ID of the associated Looker Query resolved from the answer */
	query_id?: number | null;
	/** Variations of the golden question text */
	questions?: Array<string> | null;
	/** The Explore URL representing the answer to the question */
	answer?: string | null;
	/** Whether this golden question should be utilized by the agent */
	is_active?: boolean | null;
	/** ID of the user who created the question */
	created_by_user_id?: number | null;
	/** ID of the user who last updated the question */
	last_updated_by_user_id?: number | null;
	/** Time when the question was created */
	created_at?: string | null;
	/** Time when the question was last updated */
	last_updated_at?: string | null;
	/** The explore name of the golden query */
	explore?: string | null;
	/** The LookML model name of the golden query */
	model?: string | null;
	/** Fields of the associated Looker Query */
	fields?: Array<string> | null;
	/** Filters of the associated Looker Query */
	filters?: { [key: string]: string } | null;
	/** Sorts of the associated Looker Query */
	sorts?: Array<string> | null;
	/** Limit of the associated Looker Query */
	limit?: string | null;
	/** Client ID of the associated Looker Query */
	client_id?: string | null;
	/** Pivots of the associated Looker Query */
	pivots?: Array<string> | null;
	/** Dynamic fields of the associated Looker Query */
	dynamic_fields?: string | null;
};

export type LookerGroup = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Group can be used in content access controls */
	can_add_to_content_metadata?: boolean | null;
	/** Currently logged in user is group member */
	contains_current_user?: boolean | null;
	/** External Id group if embed group */
	external_group_id?: string | null;
	/** Group membership controlled outside of Looker */
	externally_managed?: boolean | null;
	/** Unique Id */
	id?: string | null;
	/** New users are added to this group by default */
	include_by_default?: boolean | null;
	/** Name of group */
	name?: string | null;
	/** Number of users included in this group */
	user_count?: number | null;
};

export type LookerGroupHierarchy = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Group can be used in content access controls */
	can_add_to_content_metadata?: boolean | null;
	/** Currently logged in user is group member */
	contains_current_user?: boolean | null;
	/** External Id group if embed group */
	external_group_id?: string | null;
	/** Group membership controlled outside of Looker */
	externally_managed?: boolean | null;
	/** Unique Id */
	id?: string | null;
	/** New users are added to this group by default */
	include_by_default?: boolean | null;
	/** Name of group */
	name?: string | null;
	/** Number of users included in this group */
	user_count?: number | null;
	/** IDs of parents of this group */
	parent_group_ids?: Array<string> | null;
	/** Role IDs assigned to group */
	role_ids?: Array<string> | null;
};

export type LookerGroupSearch = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Group can be used in content access controls */
	can_add_to_content_metadata?: boolean | null;
	/** Currently logged in user is group member */
	contains_current_user?: boolean | null;
	/** External Id group if embed group */
	external_group_id?: string | null;
	/** Group membership controlled outside of Looker */
	externally_managed?: boolean | null;
	/** Unique Id */
	id?: string | null;
	/** New users are added to this group by default */
	include_by_default?: boolean | null;
	/** Name of group */
	name?: string | null;
	/** Number of users included in this group */
	user_count?: number | null;
	/** Roles assigned to group */
	roles?: Array<LookerRole> | null;
};

export type LookerHomepageItem = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Name of user who created the content this item is based on */
	content_created_by?: string | null;
	/** Content favorite id associated with the item this content is based on */
	content_favorite_id?: string | null;
	/** Content metadata id associated with the item this content is based on */
	content_metadata_id?: string | null;
	/** Last time the content that this item is based on was updated */
	content_updated_at?: string | null;
	/** Custom description entered by the user, if present */
	custom_description?: string | null;
	/** (Write-Only) base64 encoded image data */
	custom_image_data_base64?: string | null;
	/** Custom image_url entered by the user, if present */
	custom_image_url?: string | null;
	/** Custom title entered by the user, if present */
	custom_title?: string | null;
	/** Custom url entered by the user, if present */
	custom_url?: string | null;
	/** Dashboard to base this item on */
	dashboard_id?: string | null;
	/** The actual description for display */
	description?: string | null;
	/** Number of times content has been favorited, if present */
	favorite_count?: number | null;
	/** Associated Homepage Section */
	homepage_section_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** The actual image_url for display */
	image_url?: string | null;
	/** The container folder name of the content */
	location?: string | null;
	/** Look to base this item on */
	look_id?: string | null;
	/** LookML Dashboard to base this item on */
	lookml_dashboard_id?: string | null;
	/** An arbitrary integer representing the sort order within the section */
	order?: number | null;
	/** Number of seconds it took to fetch the section this item is in */
	section_fetch_time?: number | null;
	/** The actual title for display */
	title?: string | null;
	/** The actual url for display */
	url?: string | null;
	/** Whether the custom description should be used instead of the content description, if the item is associated with content */
	use_custom_description?: boolean | null;
	/** Whether the custom image should be used instead of the content image, if the item is associated with content */
	use_custom_image?: boolean | null;
	/** Whether the custom title should be used instead of the content title, if the item is associated with content */
	use_custom_title?: boolean | null;
	/** Whether the custom url should be used instead of the content url, if the item is associated with content */
	use_custom_url?: boolean | null;
	/** Number of times content has been viewed, if present */
	view_count?: number | null;
};

export type LookerHomepageSection = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Time at which this section was created. */
	created_at?: string | null;
	/** Time at which this section was deleted. */
	deleted_at?: string | null;
	/** A URL pointing to a page showing further information about the content in the section. */
	detail_url?: string | null;
	/** Id reference to parent homepage */
	homepage_id?: string | null;
	/** Items in the homepage section */
	homepage_items?: Array<LookerHomepageItem> | null;
	/** Unique Id */
	id?: string | null;
	/** Is this a header section (has no items) */
	is_header?: boolean | null;
	/** ids of the homepage items in the order they should be displayed */
	item_order?: Array<string> | null;
	/** Name of row */
	title?: string | null;
	/** Time at which this section was last updated. */
	updated_at?: string | null;
	/** Description of the content found in this section. */
	description?: string | null;
	/** ids of the homepage items the user can see in the order they should be displayed */
	visible_item_order?: Array<string> | null;
};

export type LookerImage = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Original file name */
	file_name?: string | null;
	/** Image format (e.g. PNG, JPG) */
	format?: string | null;
	/** Accessibility label */
	label?: string | null;
	/** URL of the image */
	url?: string | null;
	/** Creation timestamp */
	created_at?: string | null;
	/** Update timestamp */
	updated_at?: string | null;
};

export type LookerImportedProject = {
	/** Dependency name */
	name?: string | null;
	/** Url for a remote dependency */
	url?: string | null;
	/** Ref for a remote dependency */
	ref?: string | null;
	/** Flag signifying if a dependency is remote or local */
	is_remote?: boolean | null;
};

export type LookerInstanceConfig = {
	/** Feature flags enabled on the instance */
	feature_flags?: { [key: string]: boolean } | null;
	/** License features enabled on the instance */
	license_features?: { [key: string]: boolean } | null;
};

export type LookerIntegration = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** ID of the integration. */
	id?: string | null;
	/** ID of the integration hub. */
	integration_hub_id?: string | null;
	/** Label for the integration. */
	label?: string | null;
	/** Description of the integration. */
	description?: string | null;
	/** Whether the integration is available to users. */
	enabled?: boolean | null;
	/** Array of params for the integration. */
	params?: Array<LookerIntegrationParam> | null;
	/** A list of data formats the integration supports. If unspecified, the default is all data formats. Valid values are: "txt", "csv", "inline_json", "json", "json_label", "json_detail", "json_detail_lite_stream", "json_bi", "xlsx", "html", "wysiwyg_pdf", "assembled_pdf", "wysiwyg_png", "csv_zip". */
	supported_formats?: string | null;
	/** A list of action types the integration supports. Valid values are: "cell", "query", "dashboard", "none". */
	supported_action_types?: string | null;
	/** A list of formatting options the integration supports. If unspecified, defaults to all formats. Valid values are: "formatted", "unformatted". */
	supported_formattings?: string | null;
	/** A list of visualization formatting options the integration supports. If unspecified, defaults to all formats. Valid values are: "apply", "noapply". */
	supported_visualization_formattings?: string | null;
	/** A list of all the download mechanisms the integration supports. The order of values is not significant: Looker will select the most appropriate supported download mechanism for a given query. The integration must ensure it can handle any of the mechanisms it claims to support. If unspecified,… */
	supported_download_settings?: string | null;
	/** URL to an icon for the integration. */
	icon_url?: string | null;
	/** Whether the integration uses oauth. */
	uses_oauth?: boolean | null;
	/** A list of descriptions of required fields that this integration is compatible with. If there are multiple entries in this list, the integration requires more than one field. If unspecified, no fields will be required. */
	required_fields?: Array<LookerIntegrationRequiredField> | null;
	/** Link to privacy policy for destination */
	privacy_link?: string | null;
	/** Whether the integration uses delegate oauth, which allows federation between an integration installation scope specific entity (like org, group, and team, etc.) and Looker. */
	delegate_oauth?: boolean | null;
	/** Whether the integration is available to users. */
	installed_delegate_oauth_targets?: Array<string> | null;
};

export type LookerIntegrationHub = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** ID of the hub. */
	id?: string | null;
	/** URL of the hub. */
	url?: string | null;
	/** Label of the hub. */
	label?: string | null;
	/** Whether this hub is a first-party integration hub operated by Looker. */
	official?: boolean | null;
	/** An error message, present if the integration hub metadata could not be fetched. If this is present, the integration hub is unusable. */
	fetch_error_message?: string | null;
	/** (Write-Only) An authorization key that will be sent to the integration hub on every request. */
	authorization_token?: string | null;
	/** Whether the authorization_token is set for the hub. */
	has_authorization_token?: boolean | null;
	/** Whether the legal agreement message has been signed by the user. This only matters if legal_agreement_required is true. */
	legal_agreement_signed?: boolean | null;
	/** Whether the legal terms for the integration hub are required before use. */
	legal_agreement_required?: boolean | null;
	/** The legal agreement text for this integration hub. */
	legal_agreement_text?: string | null;
};

export type LookerIntegrationHubHealthResult = {
	/** Whether or not the health check was successful */
	success?: boolean | null;
	/** A message representing the results of the health check. */
	message?: string | null;
};

export type LookerIntegrationParam = {
	/** Name of the parameter. */
	name?: string | null;
	/** Label of the parameter. */
	label?: string | null;
	/** Short description of the parameter. */
	description?: string | null;
	/** Whether the parameter is required to be set to use the destination. If unspecified, this defaults to false. */
	required?: boolean | null;
	/** Whether the parameter has a value set. */
	has_value?: boolean | null;
	/** The current value of the parameter. Always null if the value is sensitive. When writing, null values will be ignored. Set the value to an empty string to clear it. */
	value?: string | null;
	/** When present, the param's value comes from this user attribute instead of the 'value' parameter. Set to null to use the 'value'. */
	user_attribute_name?: string | null;
	/** Whether the parameter contains sensitive data like API credentials. If unspecified, this defaults to true. */
	sensitive?: boolean | null;
	/** When true, this parameter must be assigned to a user attribute in the admin panel (instead of a constant value), and that value may be updated by the user as part of the integration flow. */
	per_user?: boolean | null;
	/** When present, the param represents the oauth url the user will be taken to. */
	delegate_oauth_url?: string | null;
};

export type LookerIntegrationRequiredField = {
	/** Matches a field that has this tag. */
	tag?: string | null;
	/** If present, supersedes 'tag' and matches a field that has any of the provided tags. */
	any_tag?: Array<string> | null;
	/** If present, supersedes 'tag' and matches a field that has all of the provided tags. */
	all_tags?: Array<string> | null;
};

export type LookerIntegrationTestResult = {
	/** Whether or not the test was successful */
	success?: boolean | null;
	/** A message representing the results of the test. */
	message?: string | null;
	/** An array of connection test result for delegate oauth actions. */
	delegate_oauth_result?: Array<LookerDelegateOauthTest> | null;
};

export type LookerInternalHelpResources = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** If true and internal help resources content is not blank then the link for internal help resources will be shown in the help menu and the content displayed within Looker */
	enabled?: boolean | null;
};

export type LookerInternalHelpResourcesContent = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Text to display in the help menu item which will display the internal help resources */
	organization_name?: string | null;
	/** Content to be displayed in the internal help resources page/modal */
	markdown_content?: string | null;
};

export type LookerKdaResponsePayload = {
	/** Status of the analysis (e.g., 'SUCCESS', 'FAILED') */
	status?: string | null;
	/** Dimensions that were analyzed */
	dimensions?: Array<string> | null;
	/** List of identified key drivers */
	drivers?: Array<LookerJsonValue> | null;
};

export type LookerLDAPConfig = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
	alternate_email_login_allowed?: boolean | null;
	/** (Write-Only) Password for the LDAP account used to access the LDAP server */
	auth_password?: string | null;
	/** Users will not be allowed to login at all unless a role for them is found in LDAP if set to true */
	auth_requires_role?: boolean | null;
	/** Distinguished name of LDAP account used to access the LDAP server */
	auth_username?: string | null;
	/** LDAP server hostname */
	connection_host?: string | null;
	/** LDAP host port */
	connection_port?: string | null;
	/** Use Transport Layer Security */
	connection_tls?: boolean | null;
	/** Do not verify peer when using TLS */
	connection_tls_no_verify?: boolean | null;
	/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via LDAP */
	default_new_user_group_ids?: Array<string> | null;
	/** (Read-only) Groups that will be applied to new users the first time they login via LDAP */
	default_new_user_groups?: Array<LookerGroup> | null;
	/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via LDAP */
	default_new_user_role_ids?: Array<string> | null;
	/** (Read-only) Roles that will be applied to new users the first time they login via LDAP */
	default_new_user_roles?: Array<LookerRole> | null;
	/** Enable/Disable LDAP authentication for the server */
	enabled?: boolean | null;
	/** Don't attempt to do LDAP search result paging (RFC 2696) even if the LDAP server claims to support it. */
	force_no_page?: boolean | null;
	/** (Read-only) Array of mappings between LDAP Groups and Looker Roles */
	groups?: Array<LookerLDAPGroupRead> | null;
	/** Base dn for finding groups in LDAP searches */
	groups_base_dn?: string | null;
	/** Identifier for a strategy for how Looker will search for groups in the LDAP server */
	groups_finder_type?: string | null;
	/** LDAP Group attribute that signifies the members of the groups. Most commonly 'member' */
	groups_member_attribute?: string | null;
	/** Optional comma-separated list of supported LDAP objectclass for groups when doing groups searches */
	groups_objectclasses?: string | null;
	/** LDAP Group attribute that signifies the user in a group. Most commonly 'dn' */
	groups_user_attribute?: string | null;
	/** (Read/Write) Array of mappings between LDAP Groups and arrays of Looker Role ids */
	groups_with_role_ids?: Array<LookerLDAPGroupWrite> | null;
	/** (Read-only) Has the password been set for the LDAP account used to access the LDAP server */
	has_auth_password?: boolean | null;
	/** Merge first-time ldap login to existing user account by email addresses. When a user logs in for the first time via ldap this option will connect this user into their existing account by finding the account with a matching email address. Otherwise a new user account will be created for the user. */
	merge_new_users_by_email?: boolean | null;
	/** When this config was last modified */
	modified_at?: string | null;
	/** User id of user who last modified this config */
	modified_by?: string | null;
	/** Set user roles in Looker based on groups from LDAP */
	set_roles_from_groups?: boolean | null;
	/** (Write-Only) Test LDAP user password. For ldap tests only. */
	test_ldap_password?: string | null;
	/** (Write-Only) Test LDAP user login id. For ldap tests only. */
	test_ldap_user?: string | null;
	/** Name of user record attributes used to indicate email address field */
	user_attribute_map_email?: string | null;
	/** Name of user record attributes used to indicate first name */
	user_attribute_map_first_name?: string | null;
	/** Name of user record attributes used to indicate last name */
	user_attribute_map_last_name?: string | null;
	/** Name of user record attributes used to indicate unique record id */
	user_attribute_map_ldap_id?: string | null;
	/** (Read-only) Array of mappings between LDAP User Attributes and Looker User Attributes */
	user_attributes?: Array<LookerLDAPUserAttributeRead> | null;
	/** (Read/Write) Array of mappings between LDAP User Attributes and arrays of Looker User Attribute ids */
	user_attributes_with_ids?: Array<LookerLDAPUserAttributeWrite> | null;
	/** Distinguished name of LDAP node used as the base for user searches */
	user_bind_base_dn?: string | null;
	/** (Optional) Custom RFC-2254 filter clause for use in finding user during login. Combined via 'and' with the other generated filter clauses. */
	user_custom_filter?: string | null;
	/** Name(s) of user record attributes used for matching user login id (comma separated list) */
	user_id_attribute_names?: string | null;
	/** (Optional) Name of user record objectclass used for finding user during login id */
	user_objectclass?: string | null;
	/** Allow LDAP auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
	allow_normal_group_membership?: boolean | null;
	/** LDAP auth'd users will be able to inherit roles from non-reflected Looker groups. */
	allow_roles_from_normal_groups?: boolean | null;
	/** Allows roles to be directly assigned to LDAP auth'd users. */
	allow_direct_roles?: boolean | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerLDAPConfigTestIssue = {
	/** Severity of the issue. Error or Warning */
	severity?: string | null;
	/** Message describing the issue */
	message?: string | null;
};

export type LookerLDAPConfigTestResult = {
	/** Additional details for error cases */
	details?: string | null;
	/** Array of issues/considerations about the result */
	issues?: Array<LookerLDAPConfigTestIssue> | null;
	/** Short human readable test about the result */
	message?: string | null;
	/** Test status code: always 'success' or 'error' */
	status?: string | null;
	/** A more detailed trace of incremental results during auth tests */
	trace?: string | null;
	user?: LookerLDAPUser | null;
	/** Link to ldap config */
	url?: string | null;
};

export type LookerLDAPGroupRead = {
	/** Unique Id */
	id?: string | null;
	/** Unique Id of group in Looker */
	looker_group_id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in LDAP */
	name?: string | null;
	/** Looker Roles */
	roles?: Array<LookerRole> | null;
	/** Link to ldap config */
	url?: string | null;
};

export type LookerLDAPGroupWrite = {
	/** Unique Id */
	id?: string | null;
	/** Unique Id of group in Looker */
	looker_group_id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in LDAP */
	name?: string | null;
	/** Looker Role Ids */
	role_ids?: Array<string> | null;
	/** Link to ldap config */
	url?: string | null;
};

export type LookerLDAPUser = {
	/** Array of user's email addresses and aliases for use in migration */
	all_emails?: Array<string> | null;
	/** Dictionary of user's attributes (name/value) */
	attributes?: { [key: string]: string } | null;
	/** Primary email address */
	email?: string | null;
	/** First name */
	first_name?: string | null;
	/** Array of user's groups (group names only) */
	groups?: Array<string> | null;
	/** Last Name */
	last_name?: string | null;
	/** LDAP's distinguished name for the user record */
	ldap_dn?: string | null;
	/** LDAP's Unique ID for the user */
	ldap_id?: string | null;
	/** Array of user's roles (role names only) */
	roles?: Array<string> | null;
	/** Link to ldap config */
	url?: string | null;
};

export type LookerLDAPUserAttributeRead = {
	/** Name of User Attribute in LDAP */
	name?: string | null;
	/** Required to be in LDAP assertion for login to be allowed to succeed */
	required?: boolean | null;
	/** Looker User Attributes */
	user_attributes?: Array<LookerUserAttribute> | null;
	/** Link to ldap config */
	url?: string | null;
};

export type LookerLDAPUserAttributeWrite = {
	/** Name of User Attribute in LDAP */
	name?: string | null;
	/** Required to be in LDAP assertion for login to be allowed to succeed */
	required?: boolean | null;
	/** Looker User Attribute Ids */
	user_attribute_ids?: Array<string> | null;
	/** Link to ldap config */
	url?: string | null;
};

export type LookerLegacyFeature = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Name */
	name?: string | null;
	/** Description */
	description?: string | null;
	/** Whether this feature has been enabled by a user */
	enabled_locally?: boolean | null;
	/** Whether this feature is currently enabled */
	enabled?: boolean | null;
	/** Looker version where this feature became a legacy feature */
	disallowed_as_of_version?: string | null;
	/** Looker version where this feature will be automatically disabled */
	disable_on_upgrade_to_version?: string | null;
	/** Future Looker version where this feature will be removed */
	end_of_life_version?: string | null;
	/** URL for documentation about this feature */
	documentation_url?: string | null;
	/** Approximate date that this feature will be automatically disabled. */
	approximate_disable_date?: string | null;
	/** Approximate date that this feature will be removed. */
	approximate_end_of_life_date?: string | null;
	/** Whether this legacy feature may have been automatically disabled when upgrading to the current version. */
	has_disabled_on_upgrade?: boolean | null;
};

export type LookerLocale = {
	/** Code for Locale */
	code?: string | null;
	/** Name of Locale in its own language */
	native_name?: string | null;
	/** Name of Locale in English */
	english_name?: string | null;
};

export type LookerLocalizationSettings = {
	/** Default locale for localization */
	default_locale?: string | null;
	/** Localization level - strict or permissive */
	localization_level?: string | null;
};

export type LookerLook = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Id of content metadata */
	content_metadata_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Look Title */
	title?: string | null;
	/** User Id */
	user_id?: string | null;
	certification_metadata?: LookerCertification | null;
	/** Content Favorite Id */
	content_favorite_id?: string | null;
	/** Time that the Look was created. */
	created_at?: string | null;
	/** Whether or not a look is 'soft' deleted. */
	deleted?: boolean | null;
	/** Time that the Look was deleted. */
	deleted_at?: string | null;
	/** Id of User that deleted the look. */
	deleter_id?: string | null;
	/** Description */
	description?: string | null;
	/** Embed Url */
	embed_url?: string | null;
	/** Excel File Url */
	excel_file_url?: string | null;
	/** Number of times favorited */
	favorite_count?: number | null;
	/** Google Spreadsheet Formula */
	google_spreadsheet_formula?: string | null;
	/** Image Embed Url */
	image_embed_url?: string | null;
	/** auto-run query when Look viewed */
	is_run_on_load?: boolean | null;
	/** Time that the Look was last accessed by any user */
	last_accessed_at?: string | null;
	/** Id of User that last updated the look. */
	last_updater_id?: string | null;
	/** Time last viewed in the Looker web UI */
	last_viewed_at?: string | null;
	model?: LookerLookModel | null;
	/** Is Public */
	public?: boolean | null;
	/** Public Slug */
	public_slug?: string | null;
	/** Public Url */
	public_url?: string | null;
	/** Query Id */
	query_id?: string | null;
	/** Short Url */
	short_url?: string | null;
	folder?: LookerFolderBase | null;
	/** Folder Id */
	folder_id?: string | null;
	/** Time that the Look was updated. */
	updated_at?: string | null;
	/** Name of User that created the look. */
	user_name?: string | null;
	/** Number of times viewed in the Looker web UI */
	view_count?: number | null;
	/** Number of queries executed on this look in the last N days */
	usage_count?: number | null;
	/** Is the owner disabled */
	is_owner_disabled?: boolean | null;
};

export type LookerLookBasic = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Id of content metadata */
	content_metadata_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Look Title */
	title?: string | null;
	/** User Id */
	user_id?: string | null;
	certification_metadata?: LookerCertification | null;
};

export type LookerLookModel = {
	/** Model Id */
	id?: string | null;
	/** Model Label */
	label?: string | null;
};

export type LookerLookWithDashboards = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Id of content metadata */
	content_metadata_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Look Title */
	title?: string | null;
	/** User Id */
	user_id?: string | null;
	certification_metadata?: LookerCertification | null;
	/** Content Favorite Id */
	content_favorite_id?: string | null;
	/** Time that the Look was created. */
	created_at?: string | null;
	/** Whether or not a look is 'soft' deleted. */
	deleted?: boolean | null;
	/** Time that the Look was deleted. */
	deleted_at?: string | null;
	/** Id of User that deleted the look. */
	deleter_id?: string | null;
	/** Description */
	description?: string | null;
	/** Embed Url */
	embed_url?: string | null;
	/** Excel File Url */
	excel_file_url?: string | null;
	/** Number of times favorited */
	favorite_count?: number | null;
	/** Google Spreadsheet Formula */
	google_spreadsheet_formula?: string | null;
	/** Image Embed Url */
	image_embed_url?: string | null;
	/** auto-run query when Look viewed */
	is_run_on_load?: boolean | null;
	/** Time that the Look was last accessed by any user */
	last_accessed_at?: string | null;
	/** Id of User that last updated the look. */
	last_updater_id?: string | null;
	/** Time last viewed in the Looker web UI */
	last_viewed_at?: string | null;
	model?: LookerLookModel | null;
	/** Is Public */
	public?: boolean | null;
	/** Public Slug */
	public_slug?: string | null;
	/** Public Url */
	public_url?: string | null;
	/** Query Id */
	query_id?: string | null;
	/** Short Url */
	short_url?: string | null;
	folder?: LookerFolderBase | null;
	/** Folder Id */
	folder_id?: string | null;
	/** Time that the Look was updated. */
	updated_at?: string | null;
	/** Name of User that created the look. */
	user_name?: string | null;
	/** Number of times viewed in the Looker web UI */
	view_count?: number | null;
	/** Number of queries executed on this look in the last N days */
	usage_count?: number | null;
	/** Is the owner disabled */
	is_owner_disabled?: boolean | null;
	/** Dashboards */
	dashboards?: Array<LookerDashboardBase> | null;
};

export type LookerLookWithQuery = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Id of content metadata */
	content_metadata_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Look Title */
	title?: string | null;
	/** User Id */
	user_id?: string | null;
	certification_metadata?: LookerCertification | null;
	/** Content Favorite Id */
	content_favorite_id?: string | null;
	/** Time that the Look was created. */
	created_at?: string | null;
	/** Whether or not a look is 'soft' deleted. */
	deleted?: boolean | null;
	/** Time that the Look was deleted. */
	deleted_at?: string | null;
	/** Id of User that deleted the look. */
	deleter_id?: string | null;
	/** Description */
	description?: string | null;
	/** Embed Url */
	embed_url?: string | null;
	/** Excel File Url */
	excel_file_url?: string | null;
	/** Number of times favorited */
	favorite_count?: number | null;
	/** Google Spreadsheet Formula */
	google_spreadsheet_formula?: string | null;
	/** Image Embed Url */
	image_embed_url?: string | null;
	/** auto-run query when Look viewed */
	is_run_on_load?: boolean | null;
	/** Time that the Look was last accessed by any user */
	last_accessed_at?: string | null;
	/** Id of User that last updated the look. */
	last_updater_id?: string | null;
	/** Time last viewed in the Looker web UI */
	last_viewed_at?: string | null;
	model?: LookerLookModel | null;
	/** Is Public */
	public?: boolean | null;
	/** Public Slug */
	public_slug?: string | null;
	/** Public Url */
	public_url?: string | null;
	/** Query Id */
	query_id?: string | null;
	/** Short Url */
	short_url?: string | null;
	folder?: LookerFolderBase | null;
	/** Folder Id */
	folder_id?: string | null;
	/** Time that the Look was updated. */
	updated_at?: string | null;
	/** Name of User that created the look. */
	user_name?: string | null;
	/** Number of times viewed in the Looker web UI */
	view_count?: number | null;
	/** Number of queries executed on this look in the last N days */
	usage_count?: number | null;
	/** Is the owner disabled */
	is_owner_disabled?: boolean | null;
	query?: LookerQuery | null;
	/** Url */
	url?: string | null;
};

export type LookerLookerExploreReference = {
	/** The base url of the Looker instance. */
	lookerInstanceUri?: string | null;
	privateLookerInstanceInfo?: LookerPrivateLookerInstanceInfo | null;
	/** Name of the LookML model. */
	lookmlModel?: string | null;
	/** Name of the LookML Explore. */
	explore?: string | null;
	schema?: LookerDataSourceSchema | null;
};

export type LookerLookmlFieldLink = {
	/** The name of the link as it would appear to users. */
	label?: string | null;
	/** URL the link will go to. */
	url?: string | null;
	/** A URL containing an image file to display with a link. */
	icon_url?: string | null;
};

export type LookerLookmlModel = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Array of names of connections this model is allowed to use */
	allowed_db_connection_names?: Array<string> | null;
	/** Array of explores (if has_content) */
	explores?: Array<LookerLookmlModelNavExplore> | null;
	/** Does this model declaration have have lookml content? */
	has_content?: boolean | null;
	/** UI-friendly name for this model */
	label?: string | null;
	/** Name of the model. Also used as the unique identifier */
	name?: string | null;
	/** Name of project containing the model */
	project_name?: string | null;
	/** Is this model allowed to use all current and future connections */
	unlimited_db_connections?: boolean | null;
};

export type LookerLookmlModelExplore = {
	/** Fully qualified explore name (model name plus explore name) */
	id?: string | null;
	/** Explore name */
	name?: string | null;
	/** Description */
	description?: string | null;
	/** Label */
	label?: string | null;
	/** Explore title */
	title?: string | null;
	/** Scopes */
	scopes?: Array<string> | null;
	/** Can Total */
	can_total?: boolean | null;
	/** Can Develop LookML */
	can_develop?: boolean | null;
	/** Can See LookML */
	can_see_lookml?: boolean | null;
	/** A URL linking to the definition of this explore in the LookML IDE. */
	lookml_link?: string | null;
	/** Can Save */
	can_save?: boolean | null;
	/** Can Explain */
	can_explain?: boolean | null;
	/** Can pivot in the DB */
	can_pivot_in_db?: boolean | null;
	/** Can use subtotals */
	can_subtotal?: boolean | null;
	/** Has timezone support */
	has_timezone_support?: boolean | null;
	self_service_explore_data?: LookerSelfServiceModelUploadData | null;
	/** Cost estimates supported */
	supports_cost_estimate?: boolean | null;
	/** Connection name */
	connection_name?: string | null;
	/** Dialect name */
	dialect_name?: string | null;
	/** How nulls are sorted, possible values are "low", "high", "first" and "last" */
	null_sort_treatment?: string | null;
	/** List of model source files */
	files?: Array<string> | null;
	/** Primary source_file file */
	source_file?: string | null;
	/** Name of project */
	project_name?: string | null;
	/** Name of model */
	model_name?: string | null;
	/** Name of view */
	view_name?: string | null;
	/** Is hidden */
	hidden?: boolean | null;
	/** A sql_table_name expression that defines what sql table the view/explore maps onto. Example: "prod_orders2 AS orders" in a view named orders. */
	sql_table_name?: string | null;
	/** (DEPRECATED) Array of access filter field names */
	access_filter_fields?: Array<string> | null;
	/** Access filters */
	access_filters?: Array<LookerLookmlModelExploreAccessFilter> | null;
	/** Aliases */
	aliases?: Array<LookerLookmlModelExploreAlias> | null;
	/** Always filter */
	always_filter?: Array<LookerLookmlModelExploreAlwaysFilter> | null;
	/** Conditionally filter */
	conditionally_filter?: Array<LookerLookmlModelExploreConditionallyFilter> | null;
	/** Array of index fields */
	index_fields?: Array<string> | null;
	/** Sets */
	sets?: Array<LookerLookmlModelExploreSet> | null;
	/** An array of arbitrary string tags provided in the model for this explore. */
	tags?: Array<string> | null;
	/** Errors */
	errors?: Array<LookerLookmlModelExploreError> | null;
	fields?: LookerLookmlModelExploreFieldset | null;
	/** Views joined into this explore */
	joins?: Array<LookerLookmlModelExploreJoins> | null;
	/** Label used to group explores in the navigation menus */
	group_label?: string | null;
	/** An array of items describing which custom measure types are supported for creating a custom measure 'based_on' each possible dimension type. */
	supported_measure_types?: Array<LookerLookmlModelExploreSupportedMeasureType> | null;
	/** An array of joins that will always be included in the SQL for this explore, even if the user has not selected a field from the joined view. */
	always_join?: Array<string> | null;
};

export type LookerLookmlModelExploreAccessFilter = {
	/** Field to be filtered */
	field?: string | null;
	/** User attribute name */
	user_attribute?: string | null;
};

export type LookerLookmlModelExploreAlias = {
	/** Name */
	name?: string | null;
	/** Value */
	value?: string | null;
};

export type LookerLookmlModelExploreAlwaysFilter = {
	/** Name */
	name?: string | null;
	/** Value */
	value?: string | null;
};

export type LookerLookmlModelExploreConditionallyFilter = {
	/** Name */
	name?: string | null;
	/** Value */
	value?: string | null;
};

export type LookerLookmlModelExploreError = {
	/** Error Message */
	message?: string | null;
	/** Details */
	details?: LookerJsonValue | null;
	/** Error source location */
	error_pos?: string | null;
	/** Is this a field error */
	field_error?: boolean | null;
};

export type LookerLookmlModelExploreField = {
	/** The appropriate horizontal text alignment the values of this field should be displayed in. Valid values are: "left", "right". */
	align?: string | null;
	/** An array of custom timeframes available for this field for filtering, if applicable. */
	available_custom_timeframes?: Array<string> | null;
	/** A map of timeframe keys to their localized labels. */
	timeframe_labels?: { [key: string]: string } | null;
	/** Whether it's possible to filter on this field. */
	can_filter?: boolean | null;
	/** Field category Valid values are: "parameter", "filter", "measure", "dimension". */
	category?: string | null;
	/** The default value that this field uses when filtering. Null if there is no default value. */
	default_filter_value?: string | null;
	/** Description */
	description?: string | null;
	/** Dimension group if this field is part of a dimension group. If not, this will be null. */
	dimension_group?: string | null;
	/** Drill fields declared for this field in LookML or default drills for certain types. */
	drill_fields?: Array<string> | null;
	/** An array enumerating all the possible values that this field can contain. When null, there is no limit to the set of possible values this field can contain. */
	enumerations?: Array<LookerLookmlModelExploreFieldEnumeration> | null;
	/** An error message indicating a problem with the definition of this field. If there are no errors, this will be null. */
	error?: string | null;
	/** A label creating a grouping of fields. All fields with this label should be presented together when displayed in a UI. */
	field_group_label?: string | null;
	/** When presented in a field group via field_group_label, a shorter name of the field to be displayed in that context. */
	field_group_variant?: string | null;
	/** The style of dimension fill that is possible for this field. Null if no dimension fill is possible. Valid values are: "enumeration", "range". */
	fill_style?: string | null;
	/** An offset (in months) from the calendar start month to the fiscal start month defined in the LookML model this field belongs to. */
	fiscal_month_offset?: number | null;
	/** Whether this field has a set of allowed_values specified in LookML. */
	has_allowed_values?: boolean | null;
	/** Whether this field has links or drill fields defined. */
	has_drills_metadata?: boolean | null;
	/** Whether this field should be hidden from the user interface. */
	hidden?: boolean | null;
	/** Whether this field is a filter. */
	is_filter?: boolean | null;
	/** Whether this field represents a fiscal time value. */
	is_fiscal?: boolean | null;
	/** Whether this field is of a type that represents a numeric value. */
	is_numeric?: boolean | null;
	/** Whether this field is of a type that represents a time value. */
	is_timeframe?: boolean | null;
	/** Whether this field can be time filtered. */
	can_time_filter?: boolean | null;
	time_interval?: LookerLookmlModelExploreFieldTimeInterval | null;
	/** Fully-qualified human-readable label of the field. */
	label?: string | null;
	/** The name of the parameter that will provide a parameterized label for this field, if available in the current context. */
	label_from_parameter?: string | null;
	/** The human-readable label of the field, without the view label. */
	label_short?: string | null;
	/** A URL linking to the definition of this field in the LookML IDE. */
	lookml_link?: string | null;
	/** Links associated with this field. */
	links?: Array<LookerLookmlFieldLink> | null;
	map_layer?: LookerLookmlModelExploreFieldMapLayer | null;
	/** Whether this field is a measure. */
	measure?: boolean | null;
	/** Fully-qualified name of the field. */
	name?: string | null;
	/** If yes, the field will not be localized with the user attribute number_format. Defaults to no */
	strict_value_format?: boolean | null;
	/** Whether this field is a parameter. */
	parameter?: boolean | null;
	period_over_period_params?: LookerLookmlModelExploreFieldPeriodOverPeriodParams | null;
	/** Whether this field can be removed from a query. */
	permanent?: boolean | null;
	/** Whether or not the field represents a primary key. */
	primary_key?: boolean | null;
	/** The name of the project this field is defined in. */
	project_name?: string | null;
	/** When true, it's not possible to re-sort this field's values without re-running the SQL query, due to database logic that affects the sort. */
	requires_refresh_on_sort?: boolean | null;
	/** The LookML scope this field belongs to. The scope is typically the field's view. */
	scope?: string | null;
	/** Whether this field can be sorted. */
	sortable?: boolean | null;
	/** The path portion of source_file_path. */
	source_file?: string | null;
	/** The fully-qualified path of the project file this field is defined in. */
	source_file_path?: string | null;
	/** SQL expression as defined in the LookML model. The SQL syntax shown here is a representation intended for auditability, and is not neccessarily an exact match for what will ultimately be run in the database. It may contain special LookML syntax or annotations that are not valid SQL. This will be… */
	sql?: string | null;
	/** An array of conditions and values that make up a SQL Case expression, as defined in the LookML model. The SQL syntax shown here is a representation intended for auditability, and is not neccessarily an exact match for what will ultimately be run in the database. It may contain special LookML… */
	sql_case?: Array<LookerLookmlModelExploreFieldSqlCase> | null;
	/** Array of filter conditions defined for the measure in LookML. */
	filters?: Array<LookerLookmlModelExploreFieldMeasureFilters> | null;
	/** The name of the dimension to base suggest queries from. */
	suggest_dimension?: string | null;
	/** The name of the explore to base suggest queries from. */
	suggest_explore?: string | null;
	/** Whether or not suggestions are possible for this field. */
	suggestable?: boolean | null;
	/** If available, a list of suggestions for this field. For most fields, a suggest query is a more appropriate way to get an up-to-date list of suggestions. Or use enumerations to list all the possible values. */
	suggestions?: Array<string> | null;
	/** A list of string synonyms (words or phrases) that can be used to help large language models and app developers understand other ways that users may refer to a field. */
	synonyms?: Array<string> | null;
	/** An array of arbitrary string tags provided in the model for this field. */
	tags?: Array<string> | null;
	/** The LookML type of the field. */
	type?: string | null;
	/** An array of user attribute types that are allowed to be used in filters on this field. Valid values are: "advanced_filter_string", "advanced_filter_number", "advanced_filter_datetime", "string", "number", "datetime", "relative_url", "yesno", "zipcode". */
	user_attribute_filter_types?: string | null;
	/** If specified, the LookML value format string for formatting values of this field. */
	value_format?: string | null;
	/** If specified, the name of the value format, as defined in the LookML model. */
	value_format_name?: string | null;
	/** The name of the view this field belongs to. */
	view?: string | null;
	/** The human-readable label of the view the field belongs to. */
	view_label?: string | null;
	/** Whether this field was specified in "dynamic_fields" and is not part of the model. */
	dynamic?: boolean | null;
	/** The name of the starting day of the week. Valid values are: "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday". */
	week_start_day?: string | null;
	/** The number of times this field has been used in queries */
	times_used?: number | null;
	/** The name of the view this field is defined in. This will be different than "view" when the view has been joined via a different name using the "from" parameter. */
	original_view?: string | null;
	/** The data_type for a date in lookml */
	datatype?: string | null;
	/** Whether time zones should be converted for datetime fields */
	convert_tz?: boolean | null;
};

export type LookerLookmlModelExploreFieldEnumeration = {
	/** Label */
	label?: string | null;
	/** Value */
	value?: LookerJsonValue | null;
};

export type LookerLookmlModelExploreFieldMapLayer = {
	/** URL to the map layer resource. */
	url?: string | null;
	/** Name of the map layer, as defined in LookML. */
	name?: string | null;
	/** Specifies the name of the TopoJSON object that the map layer references. If not specified, use the first object.. */
	feature_key?: string | null;
	/** Selects which property from the TopoJSON data to plot against. TopoJSON supports arbitrary metadata for each region. When null, the first matching property should be used. */
	property_key?: string | null;
	/** Which property from the TopoJSON data to use to label the region. When null, property_key should be used. */
	property_label_key?: string | null;
	/** The preferred geographic projection of the map layer when displayed in a visualization that supports multiple geographic projections. */
	projection?: string | null;
	/** Specifies the data format of the region information. Valid values are: "topojson", "vector_tile_region". */
	format?: string | null;
	/** Specifies the URL to a JSON file that defines the geographic extents of each region available in the map layer. This data is used to automatically center the map on the available data for visualization purposes. The JSON file must be a JSON object where the keys are the mapping value of the… */
	extents_json_url?: string | null;
	/** The minimum zoom level that the map layer may be displayed at, for visualizations that support zooming. */
	max_zoom_level?: number | null;
	/** The maximum zoom level that the map layer may be displayed at, for visualizations that support zooming. */
	min_zoom_level?: number | null;
};

export type LookerLookmlModelExploreFieldMeasureFilters = {
	/** Filter field name */
	field?: string | null;
	/** Filter condition value */
	condition?: string | null;
};

export type LookerLookmlModelExploreFieldPeriodOverPeriodParams = {
	/** Specifies the measure that will be calculated over the different periods. */
	based_on?: string | null;
	/** Specifies the time dimension that this measure will operate over. */
	based_on_time?: string | null;
	/** Specifies the time frame for the comparison. Valid values are: "year", "fiscal_year", "quarter", "fiscal_quarter", "month", "week", "date". */
	period?: string | null;
	/** The type of calculation for the period_over_period measure. Valid values are: "previous", "difference", "relative_change". */
	kind?: string | null;
	/** specifies whether to compare the current partially completed period to an equivalent part of the previous period, or to use the entire previous period. */
	value_to_date?: boolean | null;
};

export type LookerLookmlModelExploreFieldSqlCase = {
	/** SQL Case label value */
	value?: string | null;
	/** SQL Case condition expression */
	condition?: string | null;
};

export type LookerLookmlModelExploreFieldTimeInterval = {
	/** The type of time interval this field represents a grouping of. Valid values are: "day", "hour", "minute", "second", "millisecond", "microsecond", "week", "month", "quarter", "year". */
	name?: string | null;
	/** The number of intervals this field represents a grouping of. */
	count?: number | null;
};

export type LookerLookmlModelExploreFieldset = {
	/** Array of dimensions */
	dimensions?: Array<LookerLookmlModelExploreField> | null;
	/** Array of measures */
	measures?: Array<LookerLookmlModelExploreField> | null;
	/** Array of filters */
	filters?: Array<LookerLookmlModelExploreField> | null;
	/** Array of parameters */
	parameters?: Array<LookerLookmlModelExploreField> | null;
};

export type LookerLookmlModelExploreJoins = {
	/** Name of this join (and name of the view to join) */
	name?: string | null;
	/** Fields referenced by the join */
	dependent_fields?: Array<string> | null;
	/** Fields of the joined view to pull into this explore */
	fields?: Array<string> | null;
	/** Name of the dimension in this explore whose value is in the primary key of the joined view */
	foreign_key?: string | null;
	/** Name of view to join */
	from?: string | null;
	/** Specifies whether all queries must use an outer join */
	outer_only?: boolean | null;
	/** many_to_one, one_to_one, one_to_many, many_to_many */
	relationship?: string | null;
	/** Names of joins that must always be included in SQL queries */
	required_joins?: Array<string> | null;
	/** SQL expression that produces a foreign key */
	sql_foreign_key?: string | null;
	/** SQL ON expression describing the join condition */
	sql_on?: string | null;
	/** SQL table name to join */
	sql_table_name?: string | null;
	/** The join type: left_outer, full_outer, inner, or cross */
	type?: string | null;
	/** Label to display in UI selectors */
	view_label?: string | null;
};

export type LookerLookmlModelExploreSet = {
	/** Name */
	name?: string | null;
	/** Value set */
	value?: Array<string> | null;
};

export type LookerLookmlModelExploreSupportedMeasureType = {
	dimension_type?: string | null;
	measure_types?: Array<string> | null;
};

export type LookerLookmlModelNavExplore = {
	/** Name of the explore */
	name?: string | null;
	/** Description for the explore */
	description?: string | null;
	/** Label for the explore */
	label?: string | null;
	/** Is this explore marked as hidden */
	hidden?: boolean | null;
	/** Label used to group explores in the navigation menus */
	group_label?: string | null;
};

export type LookerLookmlTest = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Name of model containing this test. */
	model_name?: string | null;
	/** Name of this test. */
	name?: string | null;
	/** Name of the explore this test runs a query against */
	explore_name?: string | null;
	/** The url parameters that can be used to reproduce this test's query on an explore. */
	query_url_params?: string | null;
	/** Name of the LookML file containing this test. */
	file?: string | null;
	/** Line number of this test in LookML. */
	line?: number | null;
};

export type LookerLookmlTestResult = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Name of model containing this test. */
	model_name?: string | null;
	/** Name of this test. */
	test_name?: string | null;
	/** Number of assertions in this test */
	assertions_count?: number | null;
	/** Number of assertions passed in this test */
	assertions_failed?: number | null;
	/** A list of any errors encountered by the test. */
	errors?: Array<LookerProjectError> | null;
	/** A list of any warnings encountered by the test. */
	warnings?: Array<LookerProjectError> | null;
	/** True if this test passsed without errors. */
	success?: boolean | null;
};

export type LookerManifest = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Manifest project name */
	name?: string | null;
	/** Imports for a project */
	imports?: Array<LookerImportedProject> | null;
	localization_settings?: LookerLocalizationSettings | null;
};

export type LookerMarketplaceAutomation = {
	/** Whether marketplace auto installation is enabled */
	install_enabled?: boolean | null;
	/** Whether marketplace auto update is enabled for looker extensions */
	update_looker_enabled?: boolean | null;
	/** Whether marketplace auto update is enabled for third party extensions */
	update_third_party_enabled?: boolean | null;
};

export type LookerMaterializePDT = {
	/** The ID of the enqueued materialization task */
	materialization_id?: string | null;
	/** Detailed response in text format */
	resp_text?: string | null;
};

export type LookerMcpToolSetting = {
	/** Is this tool enabled */
	enabled?: boolean | null;
	/** Tool description */
	description?: string | null;
	/** Tool category */
	category?: string | null;
	/** Tool access level */
	access_level?: string | null;
	/** Tools that this tool depends on */
	dependencies?: Array<string> | null;
};

export type LookerMcpTools = {
	/** Enable all MCP tools */
	enable_all?: boolean | null;
	add_dashboard_element?: LookerMcpToolSetting | null;
	add_dashboard_filter?: LookerMcpToolSetting | null;
	create_dashboard_layout?: LookerMcpToolSetting | null;
	create_git_branch?: LookerMcpToolSetting | null;
	create_project_file?: LookerMcpToolSetting | null;
	delete_git_branch?: LookerMcpToolSetting | null;
	delete_project_file?: LookerMcpToolSetting | null;
	dev_mode?: LookerMcpToolSetting | null;
	generate_embed_url?: LookerMcpToolSetting | null;
	get_connection_databases?: LookerMcpToolSetting | null;
	get_connection_schemas?: LookerMcpToolSetting | null;
	get_connection_table_columns?: LookerMcpToolSetting | null;
	get_connection_tables?: LookerMcpToolSetting | null;
	get_connections?: LookerMcpToolSetting | null;
	get_dashboard?: LookerMcpToolSetting | null;
	get_dashboards?: LookerMcpToolSetting | null;
	get_dimensions?: LookerMcpToolSetting | null;
	get_explore?: LookerMcpToolSetting | null;
	get_explores?: LookerMcpToolSetting | null;
	get_field_value_suggestions?: LookerMcpToolSetting | null;
	get_filters?: LookerMcpToolSetting | null;
	get_git_branch?: LookerMcpToolSetting | null;
	get_looks?: LookerMcpToolSetting | null;
	get_measures?: LookerMcpToolSetting | null;
	get_models?: LookerMcpToolSetting | null;
	get_parameters?: LookerMcpToolSetting | null;
	get_project_file?: LookerMcpToolSetting | null;
	get_project_files?: LookerMcpToolSetting | null;
	get_projects?: LookerMcpToolSetting | null;
	health_analyze?: LookerMcpToolSetting | null;
	health_pulse?: LookerMcpToolSetting | null;
	health_vacuum?: LookerMcpToolSetting | null;
	list_git_branches?: LookerMcpToolSetting | null;
	make_dashboard?: LookerMcpToolSetting | null;
	make_look?: LookerMcpToolSetting | null;
	query?: LookerMcpToolSetting | null;
	query_sql?: LookerMcpToolSetting | null;
	query_url?: LookerMcpToolSetting | null;
	run_dashboard?: LookerMcpToolSetting | null;
	run_look?: LookerMcpToolSetting | null;
	switch_git_branch?: LookerMcpToolSetting | null;
	update_dashboard_element?: LookerMcpToolSetting | null;
	update_dashboard_layout_component?: LookerMcpToolSetting | null;
	update_project_file?: LookerMcpToolSetting | null;
	validate_project?: LookerMcpToolSetting | null;
	get_project_directories?: LookerMcpToolSetting | null;
	create_project_directory?: LookerMcpToolSetting | null;
	delete_project_directory?: LookerMcpToolSetting | null;
	get_lookml_tests?: LookerMcpToolSetting | null;
	run_lookml_tests?: LookerMcpToolSetting | null;
	create_view_from_table?: LookerMcpToolSetting | null;
	render_visualization?: LookerMcpToolSetting | null;
	render_dashboard?: LookerMcpToolSetting | null;
};

export type LookerMergeFields = {
	/** Field name to map onto in the merged results */
	field_name?: string | null;
	/** Field name from the source query */
	source_field_name?: string | null;
};

export type LookerMergeQuery = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Column Limit */
	column_limit?: string | null;
	/** Dynamic Fields */
	dynamic_fields?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Pivots */
	pivots?: Array<string> | null;
	/** Unique to get results */
	result_maker_id?: string | null;
	/** Sorts */
	sorts?: Array<string> | null;
	/** Source Queries defining the results to be merged. */
	source_queries?: Array<LookerMergeQuerySourceQuery> | null;
	/** Total */
	total?: boolean | null;
	/** Limit */
	limit?: string | null;
	/** Visualization Config */
	vis_config?: { [key: string]: string } | null;
};

export type LookerMergeQuerySourceQuery = {
	/** An array defining which fields of the source query are mapped onto fields of the merge query */
	merge_fields?: Array<LookerMergeFields> | null;
	/** Display name */
	name?: string | null;
	/** Id of the query to merge */
	query_id?: string | null;
	/** Slug of the query to merge */
	query_slug?: string | null;
};

export type LookerMobileFeatureFlags = {
	/** Specifies the name of feature flag. */
	feature_flag_name?: string | null;
	/** Specifies the state of feature flag */
	feature_flag_state?: boolean | null;
};

export type LookerMobilePayload = {
	/** Title of the alert */
	title?: string | null;
	/** ID of the alert */
	alert_id?: string | null;
	/** ID of the investigative content */
	investigative_content_id?: string | null;
	/** Name of the dashboard on which the alert has been set */
	dashboard_name?: string | null;
	/** ID of the dashboard on which the alert has been set */
	dashboard_id?: string | null;
	/** Slug of the query which runs the alert queries. */
	query_slug?: string | null;
	/** ID of the query */
	query_id?: string | null;
};

export type LookerMobileSettings = {
	/** Specifies whether the force authentication option is enabled for mobile */
	mobile_force_authentication?: boolean | null;
	/** Specifies whether mobile access for this instance is enabled. */
	mobile_app_integration?: boolean | null;
	/** Specifies feature flag and state relevant to mobile. */
	mobile_feature_flags?: Array<LookerMobileFeatureFlags> | null;
	/** Specifies whether enhanced search is enabled on this instance. */
	enhanced_search_enabled?: boolean | null;
};

export type LookerMobileToken = {
	/** Unique ID. */
	id?: string | null;
	/** Specifies the device token */
	device_token?: string | null;
	/** Specifies type of device. Valid values are: "android", "ios". */
	device_type?: string | null;
};

export type LookerModel = {
	connection?: string | null;
	name?: string | null;
	/** Array of named value formats */
	value_formats?: Array<LookerModelNamedValueFormats> | null;
};

export type LookerModelFieldSuggestions = {
	/** List of suggestions */
	suggestions?: Array<string> | null;
	/** Error message */
	error?: string | null;
	/** True if result came from the cache */
	from_cache?: boolean | null;
	/** True if this was a hit limit */
	hit_limit?: boolean | null;
	/** True if calcite was used */
	used_calcite_materialization?: boolean | null;
};

export type LookerModelNamedValueFormats = {
	format_string?: string | null;
	label?: string | null;
	name?: string | null;
	strict_value_format?: boolean | null;
};

export type LookerModelSet = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	all_access?: boolean | null;
	built_in?: boolean | null;
	/** Unique Id */
	id?: string | null;
	models?: Array<string> | null;
	/** Name of ModelSet */
	name?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerModelsNotValidated = {
	/** Model name */
	name?: string | null;
	/** Project file */
	project_file_id?: string | null;
};

export type LookerOIDCConfig = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
	alternate_email_login_allowed?: boolean | null;
	/** OpenID Provider Audience */
	audience?: string | null;
	/** Users will not be allowed to login at all unless a role for them is found in OIDC if set to true */
	auth_requires_role?: boolean | null;
	/** OpenID Provider Authorization Url */
	authorization_endpoint?: string | null;
	/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via OIDC */
	default_new_user_group_ids?: Array<string> | null;
	/** (Read-only) Groups that will be applied to new users the first time they login via OIDC */
	default_new_user_groups?: Array<LookerGroup> | null;
	/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via OIDC */
	default_new_user_role_ids?: Array<string> | null;
	/** (Read-only) Roles that will be applied to new users the first time they login via OIDC */
	default_new_user_roles?: Array<LookerRole> | null;
	/** Enable/Disable OIDC authentication for the server */
	enabled?: boolean | null;
	/** (Read-only) Array of mappings between OIDC Groups and Looker Roles */
	groups?: Array<LookerOIDCGroupRead> | null;
	/** Name of user record attributes used to indicate groups. Used when 'groups_finder_type' is set to 'grouped_attribute_values' */
	groups_attribute?: string | null;
	/** (Read/Write) Array of mappings between OIDC Groups and arrays of Looker Role ids */
	groups_with_role_ids?: Array<LookerOIDCGroupWrite> | null;
	/** Relying Party Identifier (provided by OpenID Provider) */
	identifier?: string | null;
	/** OpenID Provider Issuer */
	issuer?: string | null;
	/** When this config was last modified */
	modified_at?: string | null;
	/** User id of user who last modified this config */
	modified_by?: string | null;
	/** Merge first-time oidc login to existing user account by email addresses. When a user logs in for the first time via oidc this option will connect this user into their existing account by finding the account with a matching email address by testing the given types of credentials for existing… */
	new_user_migration_types?: string | null;
	/** Array of scopes to request. */
	scopes?: Array<string> | null;
	/** (Write-Only) Relying Party Secret (provided by OpenID Provider) */
	secret?: string | null;
	/** Set user roles in Looker based on groups from OIDC */
	set_roles_from_groups?: boolean | null;
	/** Slug to identify configurations that are created in order to run a OIDC config test */
	test_slug?: string | null;
	/** OpenID Provider Token Url */
	token_endpoint?: string | null;
	/** Name of user record attributes used to indicate email address field */
	user_attribute_map_email?: string | null;
	/** Name of user record attributes used to indicate first name */
	user_attribute_map_first_name?: string | null;
	/** Name of user record attributes used to indicate last name */
	user_attribute_map_last_name?: string | null;
	/** (Read-only) Array of mappings between OIDC User Attributes and Looker User Attributes */
	user_attributes?: Array<LookerOIDCUserAttributeRead> | null;
	/** (Read/Write) Array of mappings between OIDC User Attributes and arrays of Looker User Attribute ids */
	user_attributes_with_ids?: Array<LookerOIDCUserAttributeWrite> | null;
	/** OpenID Provider User Information Url */
	userinfo_endpoint?: string | null;
	/** Allow OIDC auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
	allow_normal_group_membership?: boolean | null;
	/** OIDC auth'd users will inherit roles from non-reflected Looker groups. */
	allow_roles_from_normal_groups?: boolean | null;
	/** Allows roles to be directly assigned to OIDC auth'd users. */
	allow_direct_roles?: boolean | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerOIDCGroupRead = {
	/** Unique Id */
	id?: string | null;
	/** Unique Id of group in Looker */
	looker_group_id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in OIDC */
	name?: string | null;
	/** Looker Roles */
	roles?: Array<LookerRole> | null;
};

export type LookerOIDCGroupWrite = {
	/** Unique Id */
	id?: string | null;
	/** Unique Id of group in Looker */
	looker_group_id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in OIDC */
	name?: string | null;
	/** Looker Role Ids */
	role_ids?: Array<string> | null;
};

export type LookerOIDCUserAttributeRead = {
	/** Name of User Attribute in OIDC */
	name?: string | null;
	/** Required to be in OIDC assertion for login to be allowed to succeed */
	required?: boolean | null;
	/** Looker User Attributes */
	user_attributes?: Array<LookerUserAttribute> | null;
};

export type LookerOIDCUserAttributeWrite = {
	/** Name of User Attribute in OIDC */
	name?: string | null;
	/** Required to be in OIDC assertion for login to be allowed to succeed */
	required?: boolean | null;
	/** Looker User Attribute Ids */
	user_attribute_ids?: Array<string> | null;
};

export type LookerOauthClientApp = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** The globally unique id of this application */
	client_guid?: string | null;
	/** (DEPRECATED) The uri with which this application will receive an auth code by browser redirect. (DEPRECATED: Use redirect_uris instead) */
	redirect_uri?: string | null;
	/** The authorized uris for which this application will receive an auth code by browser redirect. */
	redirect_uris?: Array<string> | null;
	/** The application's display name */
	display_name?: string | null;
	/** A description of the application that will be displayed to users */
	description?: string | null;
	/** When enabled is true, OAuth2 and API requests will be accepted from this app. When false, all requests from this app will be refused. Setting disabled invalidates existing tokens. */
	enabled?: boolean | null;
	/** If set, only Looker users who are members of this group can use this web app with Looker. If group_id is not set, any Looker user may use this app to access this Looker instance */
	group_id?: string | null;
	/** All auth codes, access tokens, and refresh tokens issued for this application prior to this date-time for ALL USERS will be invalid. */
	tokens_invalid_before?: string | null;
	/** All users who have been activated to use this app */
	activated_users?: Array<LookerUserPublic> | null;
};

export type LookerPasswordConfig = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Minimum number of characters required for a new password. Must be between 7 and 100 */
	min_length?: number | null;
	/** Require at least one numeric character */
	require_numeric?: boolean | null;
	/** Require at least one uppercase and one lowercase letter */
	require_upperlower?: boolean | null;
	/** Require at least one special character */
	require_special?: boolean | null;
	/** Enable/Disable password expiration policy. */
	expiration_enabled?: boolean | null;
	/** Number of days before passwords expire. Must be between 30 and 365. */
	expiration_duration_days?: number | null;
	/** The timestamp of when the password expiration policy was last enabled. */
	policy_enabled_at?: string | null;
};

export type LookerPermission = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Permission symbol */
	permission?: string | null;
	/** Dependency parent symbol */
	parent?: string | null;
	/** Description */
	description?: string | null;
};

export type LookerPermissionSet = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	all_access?: boolean | null;
	built_in?: boolean | null;
	/** Unique Id */
	id?: string | null;
	/** Name of PermissionSet */
	name?: string | null;
	permissions?: Array<string> | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerPrivateLookerInstanceInfo = {
	/** The Looker instance id. */
	lookerInstanceId?: string | null;
	/** The service directory name of the Looker instance. */
	serviceDirectoryName?: string | null;
};

export type LookerPrivatelabelConfiguration = {
	/** Customer logo image. Expected base64 encoded data (write-only) */
	logo_file?: string | null;
	/** Logo image url (read-only) */
	logo_url?: string | null;
	/** Custom favicon image. Expected base64 encoded data (write-only) */
	favicon_file?: string | null;
	/** Favicon image url (read-only) */
	favicon_url?: string | null;
	/** Default page title */
	default_title?: string | null;
	/** Boolean to toggle showing help menus */
	show_help_menu?: boolean | null;
	/** Boolean to toggle showing docs */
	show_docs?: boolean | null;
	/** Boolean to toggle showing email subscription options. */
	show_email_sub_options?: boolean | null;
	/** Boolean to toggle mentions of Looker in emails */
	allow_looker_mentions?: boolean | null;
	/** Boolean to toggle links to Looker in emails */
	allow_looker_links?: boolean | null;
	/** Allow subject line and email heading customization in customized emails” */
	custom_welcome_email_advanced?: boolean | null;
	/** Remove the word Looker from appearing in the account setup page */
	setup_mentions?: boolean | null;
	/** Remove Looker logo from Alerts */
	alerts_logo?: boolean | null;
	/** Remove Looker links from Alerts */
	alerts_links?: boolean | null;
	/** Remove Looker mentions in home folder page when you don’t have any items saved */
	folders_mentions?: boolean | null;
};

export type LookerProject = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Project Id */
	id?: string | null;
	/** Project display name */
	name?: string | null;
	/** If true the project is configured with a git repository */
	uses_git?: boolean | null;
	/** If true, the project git repository is locked. */
	is_git_dev_locked?: boolean | null;
	/** Git remote repository url */
	git_remote_url?: string | null;
	/** Git username for HTTPS authentication. (For production only, if using user attributes.) */
	git_username?: string | null;
	/** (Write-Only) Git password for HTTPS authentication. (For production only, if using user attributes.) */
	git_password?: string | null;
	/** Git production branch name. Defaults to master. Supported only in Looker 21.0 and higher. */
	git_production_branch_name?: string | null;
	/** If true, the project uses a git cookie for authentication. */
	use_git_cookie_auth?: boolean | null;
	/** User attribute name for username in per-user HTTPS authentication. */
	git_username_user_attribute?: string | null;
	/** User attribute name for password in per-user HTTPS authentication. */
	git_password_user_attribute?: string | null;
	/** Name of the git service provider */
	git_service_name?: string | null;
	/** Port that HTTP(S) application server is running on (for PRs, file browsing, etc.) */
	git_application_server_http_port?: number | null;
	/** Scheme that is running on application server (for PRs, file browsing, etc.) */
	git_application_server_http_scheme?: string | null;
	/** (Write-Only) Optional secret token with which to authenticate requests to the webhook deploy endpoint. If not set, endpoint is unauthenticated. */
	deploy_secret?: string | null;
	/** (Write-Only) When true, unsets the deploy secret to allow unauthenticated access to the webhook deploy endpoint. */
	unset_deploy_secret?: boolean | null;
	/** The git pull request policy for this project. Valid values are: "off", "links", "recommended", "required". */
	pull_request_mode?: string | null;
	/** Validation policy: If true, the project must pass validation checks before project changes can be committed to the git repository */
	validation_required?: boolean | null;
	/** If true, advanced git release management is enabled for this project */
	git_release_mgmt_enabled?: boolean | null;
	/** Validation policy: If true, the project can be committed with warnings when `validation_required` is true. (`allow_warnings` does nothing if `validation_required` is false). */
	allow_warnings?: boolean | null;
	/** If true the project is an example project and cannot be modified */
	is_example?: boolean | null;
	/** If true the project has been pushed to production. */
	has_production_counterpart?: boolean | null;
	/** Status of dependencies in your manifest & lockfile */
	dependency_status?: string | null;
};

export type LookerProjectCISuite = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** ID of the CI suite */
	id?: string | null;
	/** Name of the CI suite */
	name?: string | null;
	/** ID of the LookML project */
	project_id?: string | null;
	/** Time and date that the CI suite was created */
	created_at?: string | null;
	/** Time and date that the CI suite was updated */
	updated_at?: string | null;
	/** Whether the CI suite schedule trigger is active */
	schedule_trigger_is_enabled?: boolean | null;
	/** Crontab that the CI suite is scheduled to run */
	schedule_trigger_crontab?: string | null;
	/** Timezone for the CI suite schedule */
	schedule_trigger_timezone?: string | null;
	/** Whether alerting is enabled for the CI suite */
	alerting_enabled?: boolean | null;
	/** Email addresses to send alerts to */
	alert_email_addresses?: Array<string> | null;
	/** Whether to alert on failed status */
	alert_on_failed_status?: boolean | null;
	/** Whether to alert on error status */
	alert_on_error_status?: boolean | null;
	/** Whether to alert on passed status */
	alert_on_passed_status?: boolean | null;
	/** Whether to alert on cancelled status */
	alert_on_cancelled_status?: boolean | null;
	/** Whether the CI suite change request trigger is active */
	change_request_trigger_is_enabled?: boolean | null;
	/** ID of the hook that triggers the CI Suite to run */
	change_request_trigger_hook_id?: string | null;
	/** Git branch that should be compared against when the CI suite is run, used when the run is incremental */
	change_request_trigger_target_branch?: string | null;
	/** GUID of the CI suite */
	guid?: string | null;
	/** Whether the CI suite dbt Cloud trigger is active */
	dbt_cloud_trigger_is_enabled?: boolean | null;
	/** Job ID of the dbt Cloud job */
	dbt_cloud_trigger_job_id?: number | null;
	/** User Attribute ID used for schema substitution */
	dbt_cloud_trigger_user_attribute_id?: string | null;
	/** Webhook ID registered in dbt Cloud */
	dbt_cloud_webhook_id?: string | null;
	/** (Write-Only) Webhook secret used to authenticate incoming webhook requests */
	webhook_secret?: string | null;
	/** Whether the CI suite has a webhook secret configured */
	has_webhook_secret?: boolean | null;
	/** Whether assert validation is enabled for the CI suite */
	assert_validator_config_is_enabled?: boolean | null;
	/** Number of tests that should run concurrently during assert validation */
	assert_validator_config_concurrency?: number | null;
	/** Explores that assert validation should run for (model_name/explore_name) */
	assert_validator_config_selectors?: Array<string> | null;
	/** Explores that should be excluded from assert validation (model_name/explore_name) */
	assert_validator_config_exclusions?: Array<string> | null;
	/** Whether content validation is enabled for the CI suite */
	content_validator_config_is_enabled?: boolean | null;
	/** Whether content validation should ignore personal folders */
	content_validator_config_exclude_personal?: boolean | null;
	/** Whether content should validate incrementally */
	content_validator_config_incremental?: boolean | null;
	/** Folders whose content should not be validated */
	content_validator_config_exclude_folders?: Array<string> | null;
	/** Folders whose content should be validated */
	content_validator_config_include_folders?: Array<string> | null;
	/** Explores whose content should be validated (model_name/explore_name) */
	content_validator_config_selectors?: Array<string> | null;
	/** Explores that should be excluded from content validation (model_name/explore_name) */
	content_validator_config_exclusions?: Array<string> | null;
	/** Whether LookML validation is enabled for the CI suite */
	lookml_validator_config_is_enabled?: boolean | null;
	/** Severity of the error that the LookML validator should report (warning, error, fatal, info, success) */
	lookml_validator_config_severity?: string | null;
	/** Amount of time after which LookML Validation should stop running */
	lookml_validator_config_timeout?: number | null;
	/** Whether LookML Style Validator is enabled for the CI suite */
	style_validator_config_is_enabled?: boolean | null;
	/** Whether LookML Style Validator should run incrementally on changed LookML files only */
	style_validator_config_incremental?: boolean | null;
	/** Whether SQL validation is enabled for the CI suite */
	sql_validator_config_is_enabled?: boolean | null;
	/** Whether SQL validation should stop after the first failure */
	sql_validator_config_fail_fast?: boolean | null;
	/** Whether SQL should validate incrementally */
	sql_validator_config_incremental?: boolean | null;
	/** Whether SQL validation should ignore hidden fields */
	sql_validator_config_ignore_hidden?: boolean | null;
	/** Number of queries that should run concurrently during SQL validation */
	sql_validator_config_query_concurrency?: number | null;
	/** The max number of rows that should be returned for each query */
	sql_validator_config_chunk_size?: number | null;
	/** Explores whose sql should be validated (model_name/explore_name) */
	sql_validator_config_selectors?: Array<string> | null;
	/** Explores that should be excluded from SQL validation (model_name/explore_name) */
	sql_validator_config_exclusions?: Array<string> | null;
	/** Whether the CI suite upstream project imports trigger is active */
	upstream_trigger_is_enabled?: boolean | null;
	/** Names of upstream projects subscribed for pull request triggers */
	upstream_projects?: Array<string> | null;
	/** User attribute overrides for the CI suite */
	user_attributes?: Array<LookerUserAttributeOverride> | null;
};

export type LookerProjectError = {
	/** A stable token that uniquely identifies this class of error, ignoring parameter values. Error message text may vary due to parameters or localization, but error codes do not. For example, a "File not found" error will have the same error code regardless of the filename in question or the user's… */
	code?: string | null;
	/** Severity: fatal, error, warning, info, success */
	severity?: string | null;
	/** Error classification: syntax, deprecation, model_configuration, etc */
	kind?: string | null;
	/** Error message which may contain information such as dashboard or model names that may be considered sensitive in some use cases. Avoid storing or sending this message outside of Looker */
	message?: string | null;
	/** The field associated with this error */
	field_name?: string | null;
	/** Name of the file containing this error */
	file_path?: string | null;
	/** Line number in the file of this error */
	line_number?: number | null;
	/** The model associated with this error */
	model_id?: string | null;
	/** The explore associated with this error */
	explore?: string | null;
	/** A link to Looker documentation about this error */
	help_url?: string | null;
	/** Error parameters */
	params?: { [key: string]: LookerJsonValue } | null;
	/** A version of the error message that does not contain potentially sensitive information. Suitable for situations in which messages are stored or sent to consumers outside of Looker, such as external logs. Sanitized messages will display "(?)" where sensitive information would appear in the… */
	sanitized_message?: string | null;
};

export type LookerProjectFile = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** An opaque token uniquely identifying a file within a project. Avoid parsing or decomposing the text of this token. This token is stable within a Looker release but may change between Looker releases */
	id?: string | null;
	/** Path, file name, and extension of the file relative to the project root directory */
	path?: string | null;
	/** Display name */
	title?: string | null;
	/** File type: model, view, etc */
	type?: string | null;
	/** The extension of the file: .view.lkml, .model.lkml, etc */
	extension?: string | null;
	/** File mime type */
	mime_type?: string | null;
	/** State of editability for the file. */
	editable?: boolean | null;
	git_status?: LookerGitStatus | null;
};

export type LookerProjectValidation = {
	/** A list of project errors */
	errors?: Array<LookerProjectError> | null;
	/** A hash value computed from the project's current state */
	project_digest?: string | null;
	/** A list of models which were not fully validated */
	models_not_validated?: Array<LookerModelsNotValidated> | null;
	/** Duration of project validation in seconds */
	computation_time?: number | null;
};

export type LookerProjectValidationCache = {
	/** A list of project errors */
	errors?: Array<LookerProjectError> | null;
	/** A hash value computed from the project's current state */
	project_digest?: string | null;
	/** A list of models which were not fully validated */
	models_not_validated?: Array<LookerModelsNotValidated> | null;
	/** Duration of project validation in seconds */
	computation_time?: number | null;
	/** If true, the cached project validation results are no longer accurate because the project has changed since the cached results were calculated */
	stale?: boolean | null;
};

export type LookerProjectWorkspace = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** The id of the project */
	project_id?: string | null;
	/** The id of the local workspace containing the project files */
	workspace_id?: string | null;
	/** The status of the local git directory */
	git_status?: string | null;
	/** Git head revision name */
	git_head?: string | null;
	/** Status of the dependencies in your project. Valid values are: "lock_optional", "lock_required", "lock_error", "install_none". */
	dependency_status?: string | null;
	git_branch?: LookerGitBranch | null;
	/** The lookml syntax used by all files in this project */
	lookml_type?: string | null;
};

export type LookerQuery = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Model */
	model?: string | null;
	/** Explore Name */
	view?: string | null;
	/** Fields */
	fields?: Array<string> | null;
	/** Pivots */
	pivots?: Array<string> | null;
	/** Fill Fields */
	fill_fields?: Array<string> | null;
	/** Filters will contain data pertaining to complex filters that do not contain "or" conditions. When "or" conditions are present, filter data will be found on the `filter_expression` property. */
	filters?: { [key: string]: string } | null;
	/** Filter Expression */
	filter_expression?: string | null;
	/** Sorting for the query results. Use the format `["view.field", ...]` to sort on fields in ascending order. Use the format `["view.field desc", ...]` to sort on fields in descending order. Use `["__UNSORTED__"]` (2 underscores before and after) to disable sorting entirely. Empty sorts `[]` will… */
	sorts?: Array<string> | null;
	/** Row limit. To download unlimited results, set the limit to -1 (negative one). */
	limit?: string | null;
	/** Column Limit */
	column_limit?: string | null;
	/** Total */
	total?: boolean | null;
	/** Raw Total */
	row_total?: string | null;
	/** Fields on which to run subtotals */
	subtotals?: Array<string> | null;
	/** Visualization configuration properties. These properties are typically opaque and differ based on the type of visualization used. There is no specified set of allowed keys. The values can be any type supported by JSON. A "type" key with a string value is often present, and is used by Looker to… */
	vis_config?: { [key: string]: LookerJsonValue } | null;
	/** The filter_config represents the state of the filter UI on the explore page for a given query. When running a query via the Looker UI, this parameter takes precedence over "filters". When creating a query or modifying an existing query, "filter_config" should be set to null. Setting it to any… */
	filter_config?: { [key: string]: LookerJsonValue } | null;
	/** Visible UI Sections */
	visible_ui_sections?: string | null;
	/** Slug */
	slug?: string | null;
	/** Dynamic Fields */
	dynamic_fields?: string | null;
	/** Client Id: used to generate shortened explore URLs. If set by client, must be a unique 22 character alphanumeric string. Otherwise one will be generated. */
	client_id?: string | null;
	/** Share Url */
	share_url?: string | null;
	/** Expanded Share Url */
	expanded_share_url?: string | null;
	/** Expanded Url */
	url?: string | null;
	/** Query Timezone */
	query_timezone?: string | null;
	/** Has Table Calculations */
	has_table_calculations?: boolean | null;
};

export type LookerQueryTask = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Id of query */
	query_id?: string | null;
	query?: LookerQuery | null;
	/** whether or not to generate links in the query response. */
	generate_links?: boolean | null;
	/** Use production models to run query (even is user is in dev mode). */
	force_production?: boolean | null;
	/** Prefix to use for drill links. */
	path_prefix?: string | null;
	/** Whether or not to use the cache */
	cache?: boolean | null;
	/** Whether or not to run table calculations on the server */
	server_table_calcs?: boolean | null;
	/** Retrieve any results from cache even if the results have expired. */
	cache_only?: boolean | null;
	/** cache key used to cache query. */
	cache_key?: string | null;
	/** Status of query task. */
	status?: string | null;
	/** Source of query task. */
	source?: string | null;
	/** Runtime of prior queries. */
	runtime?: number | null;
	/** Rebuild PDTS used in query. */
	rebuild_pdts?: boolean | null;
	/** Source of the results of the query. */
	result_source?: string | null;
	/** Id of look associated with query. */
	look_id?: string | null;
	/** Id of dashboard associated with query. */
	dashboard_id?: string | null;
	/** The data format of the query results. */
	result_format?: string | null;
};

export type LookerRenderTask = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Date/Time render task was created */
	created_at?: string | null;
	/** Filter values to apply to the dashboard queries, in URL query format */
	dashboard_filters?: string | null;
	/** Id of dashboard to render */
	dashboard_id?: string | null;
	/** Dashboard layout style: single_column or tiled */
	dashboard_style?: string | null;
	/** Date/Time render task was completed */
	finalized_at?: string | null;
	/** Output height in pixels. Flowed layouts may ignore this value. */
	height?: number | null;
	/** Id of this render task */
	id?: string | null;
	/** Id of look to render */
	look_id?: string | null;
	/** Id of lookml dashboard to render */
	lookml_dashboard_id?: string | null;
	/** Id of query to render */
	query_id?: string | null;
	/** Id of dashboard element to render: UDD dashboard element would be numeric and LookML dashboard element would be model_name::dashboard_title::lookml_link_id */
	dashboard_element_id?: string | null;
	/** Number of seconds elapsed running queries */
	query_runtime?: number | null;
	/** Number of seconds elapsed rendering data */
	render_runtime?: number | null;
	/** Output format: pdf, png, or jpg */
	result_format?: string | null;
	/** Total seconds elapsed for render task */
	runtime?: number | null;
	/** Render task status: enqueued_for_query, querying, enqueued_for_render, rendering, success, failure */
	status?: string | null;
	/** Additional information about the current status */
	status_detail?: string | null;
	/** The user account permissions in which the render task will execute */
	user_id?: string | null;
	/** Output width in pixels */
	width?: number | null;
};

export type LookerReport = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** ID of the report */
	id?: string | null;
	/** Title of the report */
	title?: string | null;
	/** User Id of the owner of the report */
	user_id?: string | null;
	/** Created at */
	created_at?: string | null;
	/** Modified at */
	updated_at?: string | null;
	/** Last viewed at */
	last_viewed_at?: string | null;
	/** Is favorite report */
	favorite?: boolean | null;
	/** Favorite count */
	favorite_count?: number | null;
	/** View count */
	view_count?: number | null;
	folder?: LookerFolderBase | null;
	/** Id of the folder where the report is stored */
	folder_id?: string | null;
	/** Relative URL of the report */
	url?: string | null;
	/** Name of User that created the Studio Report. */
	user_name?: string | null;
	/** Deleted at */
	deleted_at?: string | null;
	/** Last Accessed at */
	last_accessed_at?: string | null;
	/** User Id of the deleter of the report */
	deleter_user_id?: string | null;
	/** Name of User that deleted the Report. */
	deleter_user_name?: string | null;
	/** Count of schedules on the report. */
	schedule_count?: number | null;
};

export type LookerRepositoryCredential = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Root project Id */
	root_project_id?: string | null;
	/** Git remote repository url */
	remote_url?: string | null;
	/** Git username for HTTPS authentication. */
	git_username?: string | null;
	/** (Write-Only) Git password for HTTPS authentication. */
	git_password?: string | null;
	/** Public deploy key for SSH authentication. */
	ssh_public_key?: string | null;
	/** Whether the credentials have been configured for the Git Repository. */
	is_configured?: boolean | null;
};

export type LookerResultMakerFilterables = {
	/** The model this filterable comes from (used for field suggestions). */
	model?: string | null;
	/** The view this filterable comes from (used for field suggestions). */
	view?: string | null;
	/** The name of the filterable thing (Query or Merged Results). */
	name?: string | null;
	/** array of dashboard_filter_name: and field: objects. */
	listen?: Array<LookerResultMakerFilterablesListen> | null;
};

export type LookerResultMakerFilterablesListen = {
	/** The name of a dashboard filter to listen to. */
	dashboard_filter_name?: string | null;
	/** The name of the field in the filterable to filter with the value of the dashboard filter. */
	field?: string | null;
};

export type LookerResultMakerWithIdVisConfigAndDynamicFields = {
	/** Unique Id. */
	id?: string | null;
	/** JSON string of dynamic field information. */
	dynamic_fields?: string | null;
	/** array of items that can be filtered and information about them. */
	filterables?: Array<LookerResultMakerFilterables> | null;
	/** Sorts of the constituent Look, Query, or Merge Query */
	sorts?: Array<string> | null;
	/** ID of merge result if this is a merge_result. */
	merge_result_id?: string | null;
	/** Total of the constituent Look, Query, or Merge Query */
	total?: boolean | null;
	/** ID of query if this is a query. */
	query_id?: string | null;
	/** ID of SQL Query if this is a SQL Runner Query */
	sql_query_id?: string | null;
	query?: LookerQuery | null;
	/** Vis config of the constituent Query, or Merge Query. */
	vis_config?: { [key: string]: LookerJsonValue } | null;
};

export type LookerRole = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Name of Role */
	name?: string | null;
	permission_set?: LookerPermissionSet | null;
	/** (Write-Only) Id of permission set */
	permission_set_id?: string | null;
	model_set?: LookerModelSet | null;
	/** (Write-Only) Id of model set */
	model_set_id?: string | null;
	/** Is this a Looker internal role */
	internal?: boolean | null;
	/** Link to get this item */
	url?: string | null;
	/** Link to get list of users with this role */
	users_url?: string | null;
};

export type LookerRoleSearch = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Name of Role */
	name?: string | null;
	permission_set?: LookerPermissionSet | null;
	/** (Write-Only) Id of permission set */
	permission_set_id?: string | null;
	model_set?: LookerModelSet | null;
	/** (Write-Only) Id of model set */
	model_set_id?: string | null;
	/** Is this a Looker internal role */
	internal?: boolean | null;
	/** Count of users with this role */
	user_count?: number | null;
	/** Link to get this item */
	url?: string | null;
	/** Link to get list of users with this role */
	users_url?: string | null;
};

export type LookerRunningQueries = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	user?: LookerUserPublic | null;
	query?: LookerQuery | null;
	sql_query?: LookerSqlQuery | null;
	look?: LookerLookBasic | null;
	/** Date/Time Query was initiated */
	created_at?: string | null;
	/** Date/Time Query was completed */
	completed_at?: string | null;
	/** Query Id */
	query_id?: string | null;
	/** Source (look, dashboard, queryrunner, explore, etc.) */
	source?: string | null;
	/** Node Id */
	node_id?: string | null;
	/** Slug */
	slug?: string | null;
	/** ID of a Query Task */
	query_task_id?: string | null;
	/** Cache Key */
	cache_key?: string | null;
	/** Connection */
	connection_name?: string | null;
	/** Dialect */
	dialect?: string | null;
	/** Connection ID */
	connection_id?: string | null;
	/** Additional Information(Error message or verbose status) */
	message?: string | null;
	/** Status description */
	status?: string | null;
	/** Number of seconds elapsed running the Query */
	runtime?: number | null;
	/** SQL text of the query as run */
	sql?: string | null;
	/** SQL text of the SQL Interface query as run */
	sql_interface_sql?: string | null;
};

export type LookerSamlConfig = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Enable/Disable Saml authentication for the server */
	enabled?: boolean | null;
	/** Identity Provider Certificate (provided by IdP) */
	idp_cert?: string | null;
	idp_cert_multi?: LookerSamlIdpCertMulti | null;
	/** Indicates whether this SAML configuration is set up to use multiple Identity Provider certificates (idp_cert_multi) or a single certificate (idp_cert). When true, idp_cert_multi is used; otherwise, idp_cert is used. */
	multi_certs_supported?: boolean | null;
	/** Identity Provider Url (provided by IdP) */
	idp_url?: string | null;
	/** Identity Provider Issuer (provided by IdP) */
	idp_issuer?: string | null;
	/** Identity Provider Audience (set in IdP config). Optional in Looker. Set this only if you want Looker to validate the audience value returned by the IdP. */
	idp_audience?: string | null;
	/** Count of seconds of clock drift to allow when validating timestamps of assertions. */
	allowed_clock_drift?: number | null;
	/** Name of user record attributes used to indicate email address field */
	user_attribute_map_email?: string | null;
	/** Name of user record attributes used to indicate first name */
	user_attribute_map_first_name?: string | null;
	/** Name of user record attributes used to indicate last name */
	user_attribute_map_last_name?: string | null;
	/** Merge first-time saml login to existing user account by email addresses. When a user logs in for the first time via saml this option will connect this user into their existing account by finding the account with a matching email address by testing the given types of credentials for existing… */
	new_user_migration_types?: string | null;
	/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
	alternate_email_login_allowed?: boolean | null;
	/** Slug to identify configurations that are created in order to run a Saml config test */
	test_slug?: string | null;
	/** When this config was last modified */
	modified_at?: string | null;
	/** User id of user who last modified this config */
	modified_by?: string | null;
	/** (Read-only) Roles that will be applied to new users the first time they login via Saml */
	default_new_user_roles?: Array<LookerRole> | null;
	/** (Read-only) Groups that will be applied to new users the first time they login via Saml */
	default_new_user_groups?: Array<LookerGroup> | null;
	/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via Saml */
	default_new_user_role_ids?: Array<string> | null;
	/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via Saml */
	default_new_user_group_ids?: Array<string> | null;
	/** Set user roles in Looker based on groups from Saml */
	set_roles_from_groups?: boolean | null;
	/** Name of user record attributes used to indicate groups. Used when 'groups_finder_type' is set to 'grouped_attribute_values' */
	groups_attribute?: string | null;
	/** (Read-only) Array of mappings between Saml Groups and Looker Roles */
	groups?: Array<LookerSamlGroupRead> | null;
	/** (Read/Write) Array of mappings between Saml Groups and arrays of Looker Role ids */
	groups_with_role_ids?: Array<LookerSamlGroupWrite> | null;
	/** Users will not be allowed to login at all unless a role for them is found in Saml if set to true */
	auth_requires_role?: boolean | null;
	/** (Read-only) Array of mappings between Saml User Attributes and Looker User Attributes */
	user_attributes?: Array<LookerSamlUserAttributeRead> | null;
	/** (Read/Write) Array of mappings between Saml User Attributes and arrays of Looker User Attribute ids */
	user_attributes_with_ids?: Array<LookerSamlUserAttributeWrite> | null;
	/** Identifier for a strategy for how Looker will find groups in the SAML response. One of ['grouped_attribute_values', 'individual_attributes'] */
	groups_finder_type?: string | null;
	/** Value for group attribute used to indicate membership. Used when 'groups_finder_type' is set to 'individual_attributes' */
	groups_member_value?: string | null;
	/** Bypass the login page when user authentication is required. Redirect to IdP immediately instead. */
	bypass_login_page?: boolean | null;
	/** Allow SAML auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
	allow_normal_group_membership?: boolean | null;
	/** SAML auth'd users will inherit roles from non-reflected Looker groups. */
	allow_roles_from_normal_groups?: boolean | null;
	/** Allows roles to be directly assigned to SAML auth'd users. */
	allow_direct_roles?: boolean | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerSamlGroupRead = {
	/** Unique Id */
	id?: string | null;
	/** Unique Id of group in Looker */
	looker_group_id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in Saml */
	name?: string | null;
	/** Looker Roles */
	roles?: Array<LookerRole> | null;
	/** Link to saml config */
	url?: string | null;
};

export type LookerSamlGroupWrite = {
	/** Unique Id */
	id?: string | null;
	/** Unique Id of group in Looker */
	looker_group_id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in Saml */
	name?: string | null;
	/** Looker Role Ids */
	role_ids?: Array<string> | null;
	/** Link to saml config */
	url?: string | null;
};

export type LookerSamlIdpCertMulti = {
	/** List of signing certificates. Values should be without pre-encapsulation and post-encapsulation boundaries */
	signing?: Array<string> | null;
};

export type LookerSamlMetadataParseResult = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Identify Provider Issuer */
	idp_issuer?: string | null;
	/** Identify Provider Url */
	idp_url?: string | null;
	/** Identify Provider Certificate */
	idp_cert?: string | null;
	idp_cert_multi?: LookerSamlIdpCertMulti | null;
};

export type LookerSamlUserAttributeRead = {
	/** Name of User Attribute in Saml */
	name?: string | null;
	/** Required to be in Saml assertion for login to be allowed to succeed */
	required?: boolean | null;
	/** Looker User Attributes */
	user_attributes?: Array<LookerUserAttribute> | null;
	/** Link to saml config */
	url?: string | null;
};

export type LookerSamlUserAttributeWrite = {
	/** Name of User Attribute in Saml */
	name?: string | null;
	/** Required to be in Saml assertion for login to be allowed to succeed */
	required?: boolean | null;
	/** Looker User Attribute Ids */
	user_attribute_ids?: Array<string> | null;
	/** Link to saml config */
	url?: string | null;
};

export type LookerScheduledPlan = {
	/** Name of this scheduled plan */
	name?: string | null;
	/** User Id which owns this scheduled plan */
	user_id?: string | null;
	/** Whether schedule is run as recipient (only applicable for email recipients) */
	run_as_recipient?: boolean | null;
	/** Whether the ScheduledPlan is enabled */
	enabled?: boolean | null;
	/** Id of a look */
	look_id?: string | null;
	/** Id of a dashboard */
	dashboard_id?: string | null;
	/** Id of a LookML dashboard */
	lookml_dashboard_id?: string | null;
	/** Query string to run look or dashboard with */
	filters_string?: string | null;
	/** (DEPRECATED) Alias for filters_string field */
	dashboard_filters?: string | null;
	/** Delivery should occur if running the dashboard or look returns results */
	require_results?: boolean | null;
	/** Delivery should occur if the dashboard look does not return results */
	require_no_results?: boolean | null;
	/** Delivery should occur if data have changed since the last run */
	require_change?: boolean | null;
	/** Will run an unlimited query and send all results. */
	send_all_results?: boolean | null;
	/** Vixie-Style crontab specification when to run */
	crontab?: string | null;
	/** Name of a datagroup; if specified will run when datagroup triggered (can't be used with cron string) */
	datagroup?: string | null;
	/** Timezone for interpreting the specified crontab (default is Looker instance timezone) */
	timezone?: string | null;
	/** Scheduled plan destinations */
	scheduled_plan_destination?: Array<LookerScheduledPlanDestination> | null;
	/** Whether the plan in question should only be run once (usually for testing) */
	run_once?: boolean | null;
	/** Whether links back to Looker should be included in this ScheduledPlan */
	include_links?: boolean | null;
	/** Whether to include a dashboard summary in the scheduled email */
	include_dashboard_summary?: boolean | null;
	/** Custom url domain for the scheduled entity */
	custom_url_base?: string | null;
	/** Custom url path and parameters for the scheduled entity */
	custom_url_params?: string | null;
	/** Custom url label for the scheduled entity */
	custom_url_label?: string | null;
	/** Whether to show custom link back instead of standard looker link */
	show_custom_url?: boolean | null;
	/** The size of paper the PDF should be formatted to fit. Valid values are: "letter", "legal", "tabloid", "a0", "a1", "a2", "a3", "a4", "a5". */
	pdf_paper_size?: string | null;
	/** Whether the PDF should be formatted for landscape orientation */
	pdf_landscape?: boolean | null;
	/** Whether this schedule is in an embed context or not */
	embed?: boolean | null;
	/** Color scheme of the dashboard if applicable */
	color_theme?: string | null;
	/** Whether or not to expand table vis to full length */
	long_tables?: boolean | null;
	/** Whether or not to add page breaks between tabs */
	pdf_page_breaks?: boolean | null;
	/** Whether or not to include filters context */
	include_filters?: boolean | null;
	/** IDs of tabs to render (ID on a UDD and a tab label on lookml dashboards) */
	tab_ids?: Array<string> | null;
	/** The pixel width at which we render the inline table visualizations */
	inline_table_width?: number | null;
	/** Query id */
	query_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Date and time when ScheduledPlan was created */
	created_at?: string | null;
	/** Date and time when ScheduledPlan was last updated */
	updated_at?: string | null;
	/** Title */
	title?: string | null;
	/** Title of the underlying content (Dashboard, Look, LookML Dashboard, or Explore) associated with this ScheduledPlan */
	content_title?: string | null;
	user?: LookerUserPublic | null;
	/** When the ScheduledPlan will next run (null if running once) */
	next_run_at?: string | null;
	/** When the ScheduledPlan was last run */
	last_run_at?: string | null;
	/** Status of the last run for this ScheduledPlan */
	last_run_status?: string | null;
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
};

export type LookerScheduledPlanDestination = {
	/** Unique Id */
	id?: string | null;
	/** Id of a scheduled plan you own */
	scheduled_plan_id?: string | null;
	/** The data format to send to the given destination. Supported formats vary by destination, but include: "txt", "csv", "inline_json", "json", "json_detail", "xlsx", "html", "wysiwyg_pdf", "assembled_pdf", "wysiwyg_png" */
	format?: string | null;
	/** Are values formatted? (containing currency symbols, digit separators, etc. */
	apply_formatting?: boolean | null;
	/** Whether visualization options are applied to the results. */
	apply_vis?: boolean | null;
	/** Address for recipient. For email e.g. 'user@example.com'. For webhooks e.g. 'https://domain/path'. For Amazon S3 e.g. 's3://bucket-name/path/'. For SFTP e.g. 'sftp://host-name/path/'. */
	address?: string | null;
	/** Whether the recipient is a Looker user on the current instance (only applicable for email recipients) */
	looker_recipient?: boolean | null;
	/** Type of the address ('email', 'webhook', 's3', or 'sftp') */
	type?: string | null;
	/** JSON object containing parameters for external scheduling. For Amazon S3, this requires keys and values for access_key_id and region. For SFTP, this requires a key and value for username. */
	parameters?: string | null;
	/** (Write-Only) JSON object containing secret parameters for external scheduling. For Amazon S3, this requires a key and value for secret_access_key. For SFTP, this requires a key and value for password. */
	secret_parameters?: string | null;
	/** Whether or not to include filters context */
	include_filters?: boolean | null;
	/** Optional message to be included in scheduled emails */
	message?: string | null;
};

export type LookerSchema = {
	/** Schema name */
	name?: string | null;
	/** True if this is the default schema */
	is_default?: boolean | null;
};

export type LookerSchemaColumn = {
	/** Schema item name */
	name?: string | null;
	/** Full name of item */
	sql_escaped_name?: string | null;
	/** Name of schema */
	schema_name?: string | null;
	/** SQL dialect data type */
	data_type_database?: string | null;
	/** Data type */
	data_type?: string | null;
	/** Looker data type */
	data_type_looker?: string | null;
	/** SQL data type */
	description?: string | null;
	/** Column data size */
	column_size?: number | null;
	/** SQL Runner snippets for this connection */
	snippets?: Array<LookerSnippet> | null;
};

export type LookerSchemaColumns = {
	/** Schema item name */
	name?: string | null;
	/** Full name of item */
	sql_escaped_name?: string | null;
	/** Name of schema */
	schema_name?: string | null;
	/** Columns for this schema */
	columns?: Array<LookerSchemaColumn> | null;
};

export type LookerSchemaMessage = {
	query?: LookerSchemaQuery | null;
	result?: LookerSchemaResult | null;
};

export type LookerSchemaQuery = {
	/** The question for schema resolution. */
	question?: string | null;
};

export type LookerSchemaResult = {
	/** The datasources used to resolve the schema query. */
	datasources?: Array<LookerDatasource> | null;
};

export type LookerSchemaTable = {
	/** Schema item name */
	name?: string | null;
	/** Full name of item */
	sql_escaped_name?: string | null;
	/** Name of schema */
	schema_name?: string | null;
	/** Number of data rows */
	rows?: number | null;
	/** External reference??? */
	external?: string | null;
	/** SQL Runner snippets for connection */
	snippets?: Array<LookerSnippet> | null;
};

export type LookerSchemaTables = {
	/** Schema name */
	name?: string | null;
	/** True if this is the default schema */
	is_default?: boolean | null;
	/** Tables for this schema */
	tables?: Array<LookerSchemaTable> | null;
	/** True if the table limit was hit while retrieving tables in this schema */
	table_limit_hit?: boolean | null;
};

export type LookerSelfServiceModelUploadData = {
	/** Type of the upload (e.g. 'csv', 'sheet') */
	upload_type?: string | null;
	/** Drive URL */
	drive_url?: string | null;
	/** User ID of the uploaded data owner */
	owner_id?: string | null;
	/** GUID of the visual canvas */
	canvas_guid?: string | null;
};

export type LookerServiceAccount = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id of the service account */
	id?: string | null;
	/** Display name of the service account. */
	service_account_name?: string | null;
	/** Indicates whether this user is a service account */
	is_service_account?: boolean | null;
	/** Indicates if the service account is disabled */
	is_disabled?: boolean | null;
	/** Array of ids of the groups associated with this service account */
	group_ids?: Array<string> | null;
	/** Array of ids of the roles associated with this service account */
	role_ids?: Array<string> | null;
	/** API3 credentials for the service account */
	credentials_api3?: Array<LookerCredentialsApi3> | null;
	/** Service account creation timestamp */
	created_at?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerSession = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** IP address of user when this session was initiated */
	ip_address?: string | null;
	/** User's browser type */
	browser?: string | null;
	/** User's Operating System */
	operating_system?: string | null;
	/** City component of user location (derived from IP address) */
	city?: string | null;
	/** State component of user location (derived from IP address) */
	state?: string | null;
	/** Country component of user location (derived from IP address) */
	country?: string | null;
	/** Type of credentials used for logging in this session */
	credentials_type?: string | null;
	/** Time when this session was last extended by the user */
	extended_at?: string | null;
	/** Number of times this session was extended */
	extended_count?: number | null;
	/** Actual user in the case when this session represents one user sudo'ing as another */
	sudo_user_id?: string | null;
	/** Time when this session was initiated */
	created_at?: string | null;
	/** Time when this session will expire */
	expires_at?: string | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerSessionConfig = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Allow users to have persistent sessions when they login */
	allow_persistent_sessions?: boolean | null;
	/** Number of minutes for user sessions. Must be between 5 and 43200 */
	session_minutes?: number | null;
	/** Allow users to have an unbounded number of concurrent sessions (otherwise, users will be limited to only one session at a time). */
	unlimited_sessions_per_user?: boolean | null;
	/** Enforce session logout for sessions that are inactive for 15 minutes. */
	use_inactivity_based_logout?: boolean | null;
	/** Track location of session when user logs in. */
	track_session_location?: boolean | null;
};

export type LookerSetting = {
	instance_config?: LookerInstanceConfig | null;
	/** Toggle extension framework on or off */
	extension_framework_enabled?: boolean | null;
	/** (DEPRECATED) Toggle extension load url on or off. Do not use. This is temporary setting that will eventually become a noop and subsequently deleted. */
	extension_load_url_enabled?: boolean | null;
	/** (DEPRECATED) Toggle marketplace auto install on or off. Deprecated - do not use. Auto install can now be enabled via marketplace automation settings */
	marketplace_auto_install_enabled?: boolean | null;
	marketplace_automation?: LookerMarketplaceAutomation | null;
	/** Toggle marketplace on or off */
	marketplace_enabled?: boolean | null;
	/** Location of Looker marketplace CDN */
	marketplace_site?: string | null;
	/** Accept marketplace terms by setting this value to true, or get the current status. Marketplace terms CANNOT be declined once accepted. Accepting marketplace terms automatically enables the marketplace. The marketplace can still be disabled after it has been enabled. */
	marketplace_terms_accepted?: boolean | null;
	privatelabel_configuration?: LookerPrivatelabelConfiguration | null;
	custom_welcome_email?: LookerCustomWelcomeEmail | null;
	/** Toggle onboarding on or off */
	onboarding_enabled?: boolean | null;
	/** Change instance-wide default timezone */
	timezone?: string | null;
	/** Toggle user-specific timezones on or off */
	allow_user_timezones?: boolean | null;
	/** Toggle default future connectors on or off */
	data_connector_default_enabled?: boolean | null;
	/** Change the base portion of your Looker instance URL setting */
	host_url?: string | null;
	/** (Write-Only) If warnings are preventing a host URL change, this parameter allows for overriding warnings to force update the setting. Does not directly change any Looker settings. */
	override_warnings?: boolean | null;
	/** An array of Email Domain Allowlist of type string for Scheduled Content */
	email_domain_allowlist?: Array<string> | null;
	/** (DEPRECATED) Use embed_config.embed_cookieless_v2 instead. If embed_config.embed_cookieless_v2 is specified, it overrides this value. */
	embed_cookieless_v2?: boolean | null;
	/** Default net new visualizations in embedded context to Modern theme */
	embed_vis_modernization_default?: boolean | null;
	/** True if embedding is enabled https://docs.cloud.google.com/looker/docs/r/looker-core-feature-embed, false otherwise */
	embed_enabled?: boolean | null;
	embed_config?: LookerEmbedConfig | null;
	/** Login notification enabled */
	login_notification_enabled?: boolean | null;
	/** Login notification text */
	login_notification_text?: string | null;
	/** Toggle Dashboard Auto Refresh restriction */
	dashboard_auto_refresh_restriction?: boolean | null;
	/** Minimum time interval for dashboard element automatic refresh. Examples: (30 seconds, 1 minute) */
	dashboard_auto_refresh_minimum_interval?: string | null;
	/** Array of URIs pointing to the location of a root certificate in Secret Manager */
	managed_certificate_uri?: Array<string> | null;
	/** Link to content certification documentation. */
	content_certification_documentation_link?: string | null;
	/** Allow content certification to be revoked on edits. */
	revoke_certification_on_edits?: boolean | null;
	/** Automatically enable Multi-Factor Authentication for users. */
	automated_mfa_enabled?: boolean | null;
	/** Allow content certification. */
	is_content_certification_enabled?: boolean | null;
	/** Allow auto certification of lookml content. */
	auto_certify_lookml_content?: boolean | null;
	/** Toggle Conversational Analytics Agent Token usage */
	ca_agent_observability?: boolean | null;
	mcp_tools?: LookerMcpTools | null;
};

export type LookerSmtpNodeStatus = {
	/** SMTP status of node */
	is_valid?: boolean | null;
	/** Error message for node */
	message?: string | null;
	/** Host name of node */
	hostname?: string | null;
};

export type LookerSmtpStatus = {
	/** Overall SMTP status of cluster */
	is_valid?: boolean | null;
	/** Total number of nodes in cluster */
	node_count?: number | null;
	/** array of each node's status containing is_valid, message, hostname */
	node_status?: Array<LookerSmtpNodeStatus> | null;
};

export type LookerSnippet = {
	/** Name of the snippet */
	name?: string | null;
	/** Label of the snippet */
	label?: string | null;
	/** SQL text of the snippet */
	sql?: string | null;
};

export type LookerSource = {
	/** Source model */
	model?: string | null;
	/** Source explore */
	explore?: string | null;
};

export type LookerSqlInterfaceQuery = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: number | null;
	/** Calcite signature */
	signature?: string | null;
};

export type LookerSqlInterfaceQueryMetadata = {
	/** JDBC Metadata to inflate Avatica response classes. */
	results?: string | null;
};

export type LookerSqlQuery = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** The identifier of the SQL query */
	slug?: string | null;
	/** Number of seconds this query took to run the most recent time it was run */
	last_runtime?: number | null;
	/** Number of times this query has been run */
	run_count?: number | null;
	/** Maximum number of rows this query will display on the SQL Runner page */
	browser_limit?: number | null;
	/** SQL query text */
	sql?: string | null;
	/** The most recent time this query was run */
	last_run_at?: string | null;
	connection?: LookerDBConnectionBase | null;
	/** Model name this query uses */
	model_name?: string | null;
	creator?: LookerUserPublic | null;
	/** Explore page URL for this SQL query */
	explore_url?: string | null;
	/** Should this query be rendered as plain text */
	plaintext?: boolean | null;
	/** Visualization configuration properties. These properties are typically opaque and differ based on the type of visualization used. There is no specified set of allowed keys. The values can be any type supported by JSON. A "type" key with a string value is often present, and is used by Looker to… */
	vis_config?: { [key: string]: LookerJsonValue } | null;
	/** ID of the ResultMakerLookup entry. */
	result_maker_id?: string | null;
};

export type LookerSshPublicKey = {
	/** The SSH public key created for this instance */
	public_key?: string | null;
};

export type LookerSshServer = {
	/** A unique id used to identify this SSH Server */
	ssh_server_id?: string | null;
	/** The name to identify this SSH Server */
	ssh_server_name?: string | null;
	/** The hostname or ip address of the SSH Server */
	ssh_server_host?: string | null;
	/** The port to connect to on the SSH Server */
	ssh_server_port?: number | null;
	/** The username used to connect to the SSH Server */
	ssh_server_user?: string | null;
	/** The md5 fingerprint used to identify the SSH Server */
	finger_print?: string | null;
	/** The SHA fingerprint used to identify the SSH Server */
	sha_finger_print?: string | null;
	/** The SSH public key created for this instance */
	public_key?: string | null;
	/** The current connection status to this SSH Server */
	status?: string | null;
};

export type LookerSshTunnel = {
	/** Unique ID for the tunnel */
	tunnel_id?: string | null;
	/** SSH Server ID */
	ssh_server_id?: string | null;
	/** SSH Server name */
	ssh_server_name?: string | null;
	/** SSH Server Hostname or IP Address */
	ssh_server_host?: string | null;
	/** SSH Server port */
	ssh_server_port?: number | null;
	/** Username used to connect to the SSH Server */
	ssh_server_user?: string | null;
	/** Time of last connect attempt */
	last_attempt?: string | null;
	/** Localhost Port used by the Looker instance to connect to the remote DB */
	local_host_port?: number | null;
	/** Hostname or IP Address of the Database Server */
	database_host?: string | null;
	/** Port that the Database Server is listening on */
	database_port?: number | null;
	/** Current connection status for this Tunnel */
	status?: string | null;
};

export type LookerSupportAccessAllowlistEntry = {
	/** Unique ID */
	id?: string | null;
	/** Email address */
	email?: string | null;
	/** Full name of allowlisted user */
	full_name?: string | null;
	/** Reason the Email is included in the Allowlist */
	reason?: string | null;
	/** Date the Email was added to the Allowlist */
	created_date?: string | null;
};

export type LookerSupportAccessStatus = {
	/** Whether or not Support Access is open */
	open?: boolean | null;
	/** Time that Support Access will expire */
	open_until?: string | null;
};

export type LookerSystemMessage = {
	text?: LookerTextMessage | null;
	schema?: LookerSchemaMessage | null;
	data?: LookerDataMessage | null;
	analysis?: LookerAnalysisMessage | null;
	chart?: LookerChartMessage | null;
	error?: LookerErrorMessage | null;
	exampleQueries?: LookerExampleQueries | null;
	/** Identifies the group that the event belongs to. */
	groupId?: number | null;
};

export type LookerTextMessage = {
	/** The parts of the message. */
	parts?: Array<string> | null;
	/** The type of the text message. */
	textType?: string | null;
};

export type LookerTheme = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Timestamp for when this theme becomes active. Null=always */
	begin_at?: string | null;
	/** Timestamp for when this theme expires. Null=never */
	end_at?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Name of theme. Can only be alphanumeric and underscores. */
	name?: string | null;
	settings?: LookerThemeSettings | null;
};

export type LookerThemeSettings = {
	/** Default background color */
	background_color?: string | null;
	/** URL for background image */
	background_image_url?: string | null;
	/** Optional. ID of theme background image. */
	background_image_id?: string | null;
	/** Background image opacity (0.0 to 1.0). */
	background_opacity?: number | null;
	/** Base font size for scaling fonts (only supported by legacy dashboards) */
	base_font_size?: string | null;
	/** Optional. ID of color collection to use with the theme. Use an empty string for none. */
	color_collection_id?: string | null;
	/** Default font color */
	font_color?: string | null;
	/** Primary font family */
	font_family?: string | null;
	/** Source specification for font */
	font_source?: string | null;
	/** (DEPRECATED) Info button color */
	info_button_color?: string | null;
	/** Primary button color */
	primary_button_color?: string | null;
	/** Toggle to show filters. Defaults to true. */
	show_filters_bar?: boolean | null;
	/** Toggle to show the title. Defaults to true. */
	show_title?: boolean | null;
	/** Text color for text tiles */
	text_tile_text_color?: string | null;
	/** Background color for tiles */
	tile_background_color?: string | null;
	/** Background color for text tiles */
	text_tile_background_color?: string | null;
	/** Text color for tiles */
	tile_text_color?: string | null;
	/** Color for titles */
	title_color?: string | null;
	/** (DEPRECATED) Warning button color */
	warn_button_color?: string | null;
	/** The text alignment of tile titles (New Dashboards) */
	tile_title_alignment?: string | null;
	/** Toggles the tile shadow (not supported) */
	tile_shadow?: boolean | null;
	/** Toggle to show the dashboard last updated indicator. Defaults to true. */
	show_last_updated_indicator?: boolean | null;
	/** Toggle to show reload data icon/button. Defaults to true. */
	show_reload_data_icon?: boolean | null;
	/** Toggle to show the dashboard actions menu. Defaults to true. */
	show_dashboard_menu?: boolean | null;
	/** Toggle to show the filters icon/toggle. Defaults to true. */
	show_filters_toggle?: boolean | null;
	/** Toggle to show the dashboard header. Defaults to true. */
	show_dashboard_header?: boolean | null;
	/** Toggle to center the dashboard title. Defaults to false. */
	center_dashboard_title?: boolean | null;
	/** Dashboard title font size. */
	dashboard_title_font_size?: string | null;
	/** Default box shadow. */
	box_shadow?: string | null;
	/** Dashboard page margin top. */
	page_margin_top?: string | null;
	/** Dashboard page margin bottom. */
	page_margin_bottom?: string | null;
	/** Dashboard page margin left and right. */
	page_margin_sides?: string | null;
	/** Toggle to show the explore page header. Defaults to true. */
	show_explore_header?: boolean | null;
	/** Toggle to show the explore page title. Defaults to true. */
	show_explore_title?: boolean | null;
	/** Toggle to show the explore page last run. Defaults to true. */
	show_explore_last_run?: boolean | null;
	/** Toggle to show the explore page timezone. Defaults to true. */
	show_explore_timezone?: boolean | null;
	/** Toggle to show the explore page run button. Defaults to true. */
	show_explore_run_stop_button?: boolean | null;
	/** Toggle to show the explore page actions button. Defaults to true. */
	show_explore_actions_button?: boolean | null;
	/** Toggle to show the look page header. Defaults to true. */
	show_look_header?: boolean | null;
	/** Toggle to show the look page title. Defaults to true. */
	show_look_title?: boolean | null;
	/** Toggle to show the look page last run. Defaults to true. */
	show_look_last_run?: boolean | null;
	/** Toggle to show the look page timezone Defaults to true. */
	show_look_timezone?: boolean | null;
	/** Toggle to show the look page run button. Defaults to true. */
	show_look_run_stop_button?: boolean | null;
	/** Toggle to show the look page actions button. Defaults to true. */
	show_look_actions_button?: boolean | null;
	/** Font size for tiles. */
	tile_title_font_size?: string | null;
	/** The vertical gap/gutter size between tiles. */
	column_gap_size?: string | null;
	/** The horizontal gap/gutter size between tiles. */
	row_gap_size?: string | null;
	/** The border radius for tiles. */
	border_radius?: string | null;
};

export type LookerTimezone = {
	/** Timezone */
	value?: string | null;
	/** Description of timezone */
	label?: string | null;
	/** Timezone group (e.g Common, Other, etc.) */
	group?: string | null;
};

export type LookerUploadedModel = {
	/** The internal, unique name of the model */
	model_name?: string | null;
	/** The explore name in the model */
	explore?: string | null;
	/** The user-desired friendly name for the model */
	explore_label?: string | null;
	/** The original filename provided by the user */
	uploaded_data_name?: string | null;
	/** UNIX timestamp at which this upload was created. */
	created_at?: number | null;
	/** Id of the user who created this upload. */
	uploader?: number | null;
};

export type LookerUser = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Evaluated abilities and permissions for UI capability gating. The abilities property is not returned by default. Please explicitly request this attribute if needed via the fields query param. */
	abilities?: { [key: string]: LookerJsonValue } | null;
	/** URL for the avatar image (may be generic) */
	avatar_url?: string | null;
	/** URL for the avatar image (may be generic), does not specify size */
	avatar_url_without_sizing?: string | null;
	/** API credentials */
	credentials_api3?: Array<LookerCredentialsApi3> | null;
	credentials_email?: LookerCredentialsEmail | null;
	/** Embed credentials */
	credentials_embed?: Array<LookerCredentialsEmbed> | null;
	credentials_google?: LookerCredentialsGoogle | null;
	credentials_ldap?: LookerCredentialsLDAP | null;
	credentials_looker_openid?: LookerCredentialsLookerOpenid | null;
	credentials_oidc?: LookerCredentialsOIDC | null;
	credentials_saml?: LookerCredentialsSaml | null;
	credentials_totp?: LookerCredentialsTotp | null;
	credentials_workforce?: LookerCredentialsWorkforce | null;
	/** Full name for display (available only if both first_name and last_name are set) */
	display_name?: string | null;
	/** EMail address */
	email?: string | null;
	/** (DEPRECATED) (Embed only) ID of user's group space based on the external_group_id optionally specified during embed user login */
	embed_group_space_id?: string | null;
	/** First name */
	first_name?: string | null;
	/** Array of ids of the groups for this user */
	group_ids?: Array<string> | null;
	/** ID string for user's home folder */
	home_folder_id?: string | null;
	/** Unique Id */
	id?: string | null;
	/** Account has been disabled */
	is_disabled?: boolean | null;
	/** Last name */
	last_name?: string | null;
	/** User's preferred locale. User locale takes precedence over Looker's system-wide default locale. Locale determines language of display strings and date and numeric formatting in API responses. Locale string must be a 2 letter language code or a combination of language code and region code: 'en'… */
	locale?: string | null;
	/** Array of strings representing the Looker versions that this user has used (this only goes back as far as '3.54.0') */
	looker_versions?: Array<string> | null;
	/** User's dev workspace has been checked for presence of applicable production projects */
	models_dir_validated?: boolean | null;
	/** ID of user's personal folder */
	personal_folder_id?: string | null;
	/** (DEPRECATED) User is identified as an employee of Looker */
	presumed_looker_employee?: boolean | null;
	/** Array of ids of the roles for this user */
	role_ids?: Array<string> | null;
	/** Active sessions */
	sessions?: Array<LookerSession> | null;
	/** Per user dictionary of undocumented state information owned by the Looker UI. */
	ui_state?: { [key: string]: string } | null;
	/** User is identified as an employee of Looker who has been verified via Looker corporate authentication */
	verified_looker_employee?: boolean | null;
	/** User's roles are managed by an external directory like SAML or LDAP and can not be changed directly. */
	roles_externally_managed?: boolean | null;
	/** User can be directly assigned a role. */
	allow_direct_roles?: boolean | null;
	/** User can be a direct member of a normal Looker group. */
	allow_normal_group_membership?: boolean | null;
	/** User can inherit roles from a normal Looker group. */
	allow_roles_from_normal_groups?: boolean | null;
	/** (Embed only) ID of user's group folder based on the external_group_id optionally specified during embed user login */
	embed_group_folder_id?: string | null;
	/** User is an IAM Admin. This field may only be applicable for [Looker (Google Cloud core)](https://docs.cloud.google.com/looker/docs/r/looker-core/overview). The is_iam_admin is not returned by default. Please explicitly request this attribute if needed via the fields query param. Note: Including… */
	is_iam_admin?: boolean | null;
	/** Indicates if the user can manage API3 credentials. This is an experimental feature and may not yet be available on your instance. */
	can_manage_api3_creds?: boolean | null;
	/** Indicates if this user is a service account. */
	is_service_account?: boolean | null;
	/** The display name of the service account. This field is omitted for non service account users. */
	service_account_name?: string | null;
	/** Indicates if this user is an embed user. */
	is_embed_user?: boolean | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerUserAttribute = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** Name of user attribute */
	name?: string | null;
	/** Human-friendly label for user attribute */
	label?: string | null;
	/** Type of user attribute ("string", "number", "datetime", "yesno", "zipcode", "advanced_filter_string", "advanced_filter_number", "file") */
	type?: string | null;
	/** Default value for when no value is set on the user */
	default_value?: string | null;
	/** Attribute is a system default */
	is_system?: boolean | null;
	/** Attribute is permanent and cannot be deleted */
	is_permanent?: boolean | null;
	/** If true, users will not be able to view values of this attribute */
	value_is_hidden?: boolean | null;
	/** Non-admin users can see the values of their attributes and use them in filters */
	user_can_view?: boolean | null;
	/** Users can change the value of this attribute for themselves */
	user_can_edit?: boolean | null;
	/** Destinations to which a hidden attribute may be sent. Once set, cannot be edited. */
	hidden_value_domain_whitelist?: string | null;
	/** Whether this user attribute is needed for a CI run */
	needed_for_ci_run?: boolean | null;
	/** The value to use for this user attribute during a CI run */
	value_for_ci_run?: string | null;
};

export type LookerUserAttributeGroupValue = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id of this group-attribute relation */
	id?: string | null;
	/** Id of group */
	group_id?: string | null;
	/** Id of user attribute */
	user_attribute_id?: string | null;
	/** If true, the "value" field will be null, because the attribute settings block access to this value */
	value_is_hidden?: boolean | null;
	/** Precedence for resolving value for user */
	rank?: number | null;
	/** Value of user attribute for group */
	value?: string | null;
};

export type LookerUserAttributeOverride = {
	/** Name of user attribute that should be overridden for CI Run */
	name?: string | null;
	/** Value of user attribute that should be set for CI Run */
	value?: string | null;
};

export type LookerUserAttributeWithValue = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Name of user attribute */
	name?: string | null;
	/** Human-friendly label for user attribute */
	label?: string | null;
	/** Precedence for setting value on user (lowest wins) */
	rank?: number | null;
	/** Value of attribute for user */
	value?: string | null;
	/** Id of User */
	user_id?: string | null;
	/** Can the user set this value */
	user_can_edit?: boolean | null;
	/** If true, the "value" field will be null, because the attribute settings block access to this value */
	value_is_hidden?: boolean | null;
	/** Id of User Attribute */
	user_attribute_id?: string | null;
	/** How user got this value for this attribute */
	source?: string | null;
	/** If this user attribute is hidden, allowed list of destinations to which it may be sent. */
	hidden_value_domain_whitelist?: string | null;
};

export type LookerUserDbConnection = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** ID of the connection */
	id?: string | null;
	/** Name of the connection (must match virtual namespace pattern) */
	name?: string | null;
	/** User-specified display label for the connection */
	label?: string | null;
	/** ID of the user who owns the connection */
	user_id?: number | null;
	/** Database dialect name */
	dialect?: string | null;
	/** Authentication type (oauth, service_account, password) */
	auth_type?: string | null;
	/** Host name/address of server */
	host?: string | null;
	/** Port number on server */
	port?: string | null;
	/** Database name */
	database?: string | null;
	/** Schema name */
	schema?: string | null;
	/** Additional JDBC parameters */
	jdbc_additional_params?: string | null;
	/** OAuth application ID (if auth_type is oauth) */
	oauth_application_id?: number | null;
	/** Whether this connection is enabled */
	enabled?: boolean | null;
	/** When the connection was created */
	created_at?: string | null;
	/** When the connection was last updated */
	updated_at?: string | null;
};

export type LookerUserLoginLockout = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Hash of user's client id */
	key?: string | null;
	/** Authentication method for login failures */
	auth_type?: string | null;
	/** IP address of most recent failed attempt */
	ip?: string | null;
	/** User ID */
	user_id?: string | null;
	/** Remote ID of user if using LDAP */
	remote_id?: string | null;
	/** User's name */
	full_name?: string | null;
	/** Email address associated with the user's account */
	email?: string | null;
	/** Number of failures that triggered the lockout */
	fail_count?: number | null;
	/** Time when lockout was triggered */
	lockout_at?: string | null;
};

export type LookerUserMessage = {
	/** Text content of the user message. */
	text?: string | null;
};

export type LookerUserPublic = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Unique Id */
	id?: string | null;
	/** First Name */
	first_name?: string | null;
	/** Last Name */
	last_name?: string | null;
	/** Full name for display (available only if both first_name and last_name are set) */
	display_name?: string | null;
	/** URL for the avatar image (may be generic) */
	avatar_url?: string | null;
	/** Indicates if this user is a service account. */
	is_service_account?: boolean | null;
	/** Indicates if this user is an embed user. */
	is_embed_user?: boolean | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerValidationError = {
	/** Error details */
	message?: string | null;
	/** Error detail array */
	errors?: Array<LookerValidationErrorDetail> | null;
	/** Documentation link */
	documentation_url?: string | null;
};

export type LookerValidationErrorDetail = {
	/** Field with error */
	field?: string | null;
	/** Error code */
	code?: string | null;
	/** Error info message */
	message?: string | null;
	/** Documentation link */
	documentation_url?: string | null;
};

export type LookerWelcomeEmailTest = {
	/** The content that would be sent in the body of a custom welcome email */
	content?: string | null;
	/** The subject that would be sent for the custom welcome email */
	subject?: string | null;
	/** The header that would be sent in the body of a custom welcome email */
	header?: string | null;
};

export type LookerWorkflowDestination = {
	/** Defines the delivery mechanism ('email' or 'action_hub'). */
	type?: string | null;
	/** The routing configuration. */
	parameters?: string | null;
};

export type LookerWorkflowParams = {
	/** The ID of the primary parent agent */
	primary_agent?: string | null;
	/** Crontab specifying the execution frequency */
	polling_frequency_cron?: string | null;
	destination?: LookerWorkflowDestination | null;
};

export type LookerWorkforceConfig = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** Enable/Disable Workforce authentication for the server. This property cannot be modified on Looker (Google Cloud core) instances. Manage this setting via the instance configuration page instead. */
	enabled?: boolean | null;
	/** Merge first-time workforce login to existing user account by email addresses. When a user logs in for the first time via workforce this option will connect this user into their existing account by finding the account with a matching email address by testing the given types of credentials for… */
	new_user_migration_types?: string | null;
	/** Slug to identify configurations that are created in order to run a Workforce config test */
	test_slug?: string | null;
	/** When this config was last modified */
	modified_at?: string | null;
	/** User id of user who last modified this config */
	modified_by?: string | null;
	/** (Read-only) Roles that will be applied to new users the first time they login via Workforce */
	default_new_user_roles?: Array<LookerRole> | null;
	/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via Workforce */
	default_new_user_role_ids?: Array<string> | null;
	/** (Read-only) Groups that will be applied to new users the first time they login via Workforce */
	default_new_user_groups?: Array<LookerGroup> | null;
	/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via Workforce */
	default_new_user_group_ids?: Array<string> | null;
	/** Set user roles in Looker based on groups from Workforce */
	set_roles_from_groups?: boolean | null;
	/** (Read-only) Array of mappings between Workforce Groups and Looker Roles */
	groups?: Array<LookerWorkforceGroupRead> | null;
	/** (Read/Write) Array of mappings between Workforce Groups and arrays of Looker Role ids */
	groups_with_role_ids?: Array<LookerWorkforceGroupWrite> | null;
	/** (Read-only) Array of mappings between Workforce User Attributes and Looker User Attributes */
	user_attributes?: Array<LookerWorkforceUserAttributeRead> | null;
	/** (Read/Write) Array of mappings between Workforce User Attributes and arrays of Looker User Attribute ids */
	user_attributes_with_ids?: Array<LookerWorkforceUserAttributeWrite> | null;
	/** Allow Workforce auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
	allow_normal_group_membership?: boolean | null;
	/** Workforce auth'd users will inherit roles from non-reflected Looker groups. */
	allow_roles_from_normal_groups?: boolean | null;
	/** Allows roles to be directly assigned to Workforce auth'd users. */
	allow_direct_roles?: boolean | null;
	/** Users will not be allowed to login at all unless a role for them is found in Workforce if set to true */
	auth_requires_role?: boolean | null;
	/** Bypass the login page and redirect to Workforce Identity Federation if set to true */
	bypass_login_page?: boolean | null;
	/** Link to get this item */
	url?: string | null;
};

export type LookerWorkforceGroupRead = {
	/** Unique Id */
	id?: string | null;
	/** Unique Id of group in Looker */
	looker_group_id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in Workforce */
	name?: string | null;
	/** Looker Roles */
	roles?: Array<LookerRole> | null;
};

export type LookerWorkforceGroupWrite = {
	/** Unique Id */
	id?: string | null;
	/** Unique Id of group in Looker */
	looker_group_id?: string | null;
	/** Name of group in Looker */
	looker_group_name?: string | null;
	/** Name of group in Workforce */
	name?: string | null;
	/** Looker Role Ids */
	role_ids?: Array<string> | null;
};

export type LookerWorkforceUserAttributeRead = {
	/** Name of User Attribute in Workforce */
	name?: string | null;
	/** Required to be in Workforce assertion for login to be allowed to succeed */
	required?: boolean | null;
	/** Looker User Attributes */
	user_attributes?: Array<LookerUserAttribute> | null;
};

export type LookerWorkforceUserAttributeWrite = {
	/** Name of User Attribute in Workforce */
	name?: string | null;
	/** Required to be in Workforce assertion for login to be allowed to succeed */
	required?: boolean | null;
	/** Looker User Attribute Ids */
	user_attribute_ids?: Array<string> | null;
};

export type LookerWorkspace = {
	/** Operations the current user is able to perform on this object */
	can?: { [key: string]: boolean } | null;
	/** The unique id of this user workspace. Predefined workspace ids include "production" and "dev" */
	id?: string | null;
	/** The local state of each project in the workspace */
	projects?: Array<LookerProject> | null;
};

export type LookerOperationInputs = {
	'agents.create': {
		/** Requested fields */
		fields?: string;
		/** User that created the Agent */
		created_by_user_id?: string;
		/** Agent name */
		name?: string;
		/** Agent description */
		description?: string;
		/** The category of the agent (e.g., dashboard, conversation) */
		category?: string | null;
		/** Agent sources */
		sources?: Array<LookerSourceInput>;
		/** Dashboard ID associated with the agent (UDD numeric or slug ID, or model::dashboard LookML dashboard ID) */
		dashboard_id?: string | null;
		/** LookML project name associated with the dashboard, used to disambiguate LookML dashboards across projects */
		project_name?: string | null;
		/** IDs of golden queries linked to the agent */
		golden_query_ids?: Array<number> | null;
		context?: LookerContextInput;
		/** Is Agent soft deleted */
		deleted?: boolean;
		/** Enables Code Interpreter for this Agent */
		code_interpreter?: boolean;
		workflow_params?: LookerWorkflowParamsInput;
	};
	'agents.delete': {
		/** Agent id. Can be a comma-separated list of ids. */
		id: string;
		/** Requested fields */
		fields?: string;
	};
	'agents.get': {
		/** Agent ID */
		agent_id: string;
		/** Requested fields */
		fields?: string;
	};
	'agents.lookml.get': {
		/** Id of agent */
		agent_id: string;
	};
	'agents.search': {
		/** Match agent id. Can be a comma-separated list of ids. */
		id?: string;
		/** Match agent name. */
		name?: string;
		/** Match agent description. */
		description?: string;
		/** Filter on agents created by a particular user. */
		created_by_user_id?: string;
		/** Requested fields. */
		fields?: string;
		/** Number of results to return. (used with offset) */
		limit?: number;
		/** Filter on agent category. Can be a comma-separated list of categories. */
		category?: string;
		/** Number of results to skip before returning. (used with limit) */
		offset?: number;
		/** One or more fields to sort by. Sortable fields: [:id, :name, :description, :created_by_user_id, :created_at, :content_metadata_id, :category] */
		sorts?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Filter out the agents owned by the user passed at the :created_by_user_id params */
		not_owned_by?: boolean;
		/** Filter on soft deleted agents. */
		deleted?: boolean;
		/** Match workflow agents with a particular primary agent (parent). Pass "null" to find agents with no primary agent. */
		primary_agent_id?: string;
		/** Match or verify dashboard id for dashboard category agents. */
		dashboard_id?: string;
		/** LookML project name, used to disambiguate dashboards with the same model and dashboard name across projects. */
		project_name?: string;
	};
	'agents.update': {
		/** Agent ID */
		agent_id: string;
		/** Requested fields */
		fields?: string;
		/** User that created the Agent */
		created_by_user_id?: string;
		/** Agent name */
		name?: string;
		/** Agent description */
		description?: string;
		/** The category of the agent (e.g., dashboard, conversation) */
		category?: string | null;
		/** Agent sources */
		sources?: Array<LookerSourceInput>;
		/** Dashboard ID associated with the agent (UDD numeric or slug ID, or model::dashboard LookML dashboard ID) */
		dashboard_id?: string | null;
		/** LookML project name associated with the dashboard, used to disambiguate LookML dashboards across projects */
		project_name?: string | null;
		/** IDs of golden queries linked to the agent */
		golden_query_ids?: Array<number> | null;
		context?: LookerContextInput;
		/** Is Agent soft deleted */
		deleted?: boolean;
		/** Enables Code Interpreter for this Agent */
		code_interpreter?: boolean;
		workflow_params?: LookerWorkflowParamsInput;
	};
	'alertNotifications.list': {
		/** (Optional) Number of results to return (used with `offset`). */
		limit?: number;
		/** (Optional) Number of results to skip before returning any (used with `limit`). */
		offset?: number;
	};
	'alertNotifications.update': {
		/** ID of a notification */
		alert_notification_id: string;
	};
	'alerts.create': {
		/** Filters coming from the dashboard that are applied. Example `[{ "filter_title": "Name", "field_name": "distribution_centers.name", "filter_value": "Los Angeles CA" }]` */
		applied_dashboard_filters?: Array<LookerAlertAppliedDashboardFilterInput> | null;
		/** This property informs the check what kind of comparison we are performing. Only certain condition types are valid for time series alerts. For details, refer to [Setting Alert Conditions](https://docs.cloud.google.com/looker/docs/sharing-and-publishing/creating-alerts#setting_alert_conditions)… */
		comparison_type:
			| 'EQUAL_TO'
			| 'GREATER_THAN'
			| 'GREATER_THAN_OR_EQUAL_TO'
			| 'LESS_THAN'
			| 'LESS_THAN_OR_EQUAL_TO'
			| 'INCREASES_BY'
			| 'DECREASES_BY'
			| 'CHANGES_BY';
		/** Vixie-Style crontab specification when to run. At minimum, it has to be longer than 15 minute intervals */
		cron: string;
		/** ID of the query */
		query_id?: string | null;
		/** Domain for the custom url selected by the alert creator from the admin defined domain allowlist */
		custom_url_base?: string | null;
		/** Parameters and path for the custom url defined by the alert creator */
		custom_url_params?: string | null;
		/** Label for the custom url defined by the alert creator */
		custom_url_label?: string | null;
		/** Boolean to determine if the custom url should be used */
		show_custom_url?: boolean;
		/** An optional, user-defined title for the alert */
		custom_title?: string | null;
		/** ID of the dashboard element associated with the alert. Refer to [dashboard_element()](#!/Dashboard/DashboardElement) */
		dashboard_element_id?: string | null;
		/** An optional description for the alert. This supplements the title */
		description?: string | null;
		/** Enum of additional alert properties. Valid values are: "NONE", "STRATEGIC_NARRATIVE". */
		enhancements?: 'NONE' | 'STRATEGIC_NARRATIVE' | null;
		/** Array of destinations to send alerts to. Must be the same type of destination. Example `[{ "destination_type": "EMAIL", "email_address": "test@test.com" }]` */
		destinations: Array<LookerAlertDestinationInput> | null;
		field: LookerAlertFieldInput;
		/** Whether or not the alert is disabled */
		is_disabled?: boolean;
		/** Reason for disabling alert */
		disabled_reason?: string | null;
		/** Whether or not the alert is public */
		is_public?: boolean;
		/** The type of the investigative content Valid values are: "dashboard". */
		investigative_content_type?: 'dashboard' | null;
		/** The ID of the investigative content. For dashboards, this will be the dashboard ID */
		investigative_content_id?: string | null;
		/** ID of the LookML dashboard associated with the alert */
		lookml_dashboard_id?: string | null;
		/** ID of the LookML dashboard element associated with the alert */
		lookml_link_id?: string | null;
		/** User id of alert owner */
		owner_id: string;
		/** Value of the alert threshold */
		threshold: number;
		time_series_condition_state?: LookerAlertConditionStateInput;
	};
	'alerts.delete': {
		/** ID of an alert */
		alert_id: string;
	};
	'alerts.enqueue': {
		/** ID of an alert */
		alert_id: string;
		/** Whether to enqueue an alert again if its already running. */
		force?: boolean;
	};
	'alerts.follow': {
		/** ID of an alert */
		alert_id: string;
	};
	'alerts.get': {
		/** ID of an alert */
		alert_id: string;
	};
	'alerts.search': {
		/** (Optional) Number of results to return (used with `offset`). */
		limit?: number;
		/** (Optional) Number of results to skip before returning any (used with `limit`). */
		offset?: number;
		/** (Optional) Dimension by which to order the results(`dashboard` | `owner`) */
		group_by?: string;
		/** (Optional) Requested fields. */
		fields?: string;
		/** (Optional) Filter on returning only enabled or disabled alerts. */
		disabled?: boolean;
		/** (Optional) Filter on alert frequency, such as: monthly, weekly, daily, hourly, minutes */
		frequency?: string;
		/** (Optional) Filter on whether the alert has met its condition when it last executed */
		condition_met?: boolean;
		/** (Optional) Filter on the start range of the last time the alerts were run. Example: 2021-01-01T01:01:01-08:00. */
		last_run_start?: string;
		/** (Optional) Filter on the start range of the last time the alerts were run. Example: 2021-01-01T01:01:01-08:00. */
		last_run_end?: string;
		/** (Admin only) (Optional) Filter for all owners. */
		all_owners?: boolean;
	};
	'alerts.unfollow': {
		/** ID of an alert */
		alert_id: string;
	};
	'alerts.updateAlert': {
		/** ID of an alert */
		alert_id: string;
		/** Filters coming from the dashboard that are applied. Example `[{ "filter_title": "Name", "field_name": "distribution_centers.name", "filter_value": "Los Angeles CA" }]` */
		applied_dashboard_filters?: Array<LookerAlertAppliedDashboardFilterInput> | null;
		/** This property informs the check what kind of comparison we are performing. Only certain condition types are valid for time series alerts. For details, refer to [Setting Alert Conditions](https://docs.cloud.google.com/looker/docs/sharing-and-publishing/creating-alerts#setting_alert_conditions)… */
		comparison_type:
			| 'EQUAL_TO'
			| 'GREATER_THAN'
			| 'GREATER_THAN_OR_EQUAL_TO'
			| 'LESS_THAN'
			| 'LESS_THAN_OR_EQUAL_TO'
			| 'INCREASES_BY'
			| 'DECREASES_BY'
			| 'CHANGES_BY';
		/** Vixie-Style crontab specification when to run. At minimum, it has to be longer than 15 minute intervals */
		cron: string;
		/** ID of the query */
		query_id?: string | null;
		/** Domain for the custom url selected by the alert creator from the admin defined domain allowlist */
		custom_url_base?: string | null;
		/** Parameters and path for the custom url defined by the alert creator */
		custom_url_params?: string | null;
		/** Label for the custom url defined by the alert creator */
		custom_url_label?: string | null;
		/** Boolean to determine if the custom url should be used */
		show_custom_url?: boolean;
		/** An optional, user-defined title for the alert */
		custom_title?: string | null;
		/** ID of the dashboard element associated with the alert. Refer to [dashboard_element()](#!/Dashboard/DashboardElement) */
		dashboard_element_id?: string | null;
		/** An optional description for the alert. This supplements the title */
		description?: string | null;
		/** Enum of additional alert properties. Valid values are: "NONE", "STRATEGIC_NARRATIVE". */
		enhancements?: 'NONE' | 'STRATEGIC_NARRATIVE' | null;
		/** Array of destinations to send alerts to. Must be the same type of destination. Example `[{ "destination_type": "EMAIL", "email_address": "test@test.com" }]` */
		destinations: Array<LookerAlertDestinationInput> | null;
		field: LookerAlertFieldInput;
		/** Whether or not the alert is disabled */
		is_disabled?: boolean;
		/** Reason for disabling alert */
		disabled_reason?: string | null;
		/** Whether or not the alert is public */
		is_public?: boolean;
		/** The type of the investigative content Valid values are: "dashboard". */
		investigative_content_type?: 'dashboard' | null;
		/** The ID of the investigative content. For dashboards, this will be the dashboard ID */
		investigative_content_id?: string | null;
		/** ID of the LookML dashboard associated with the alert */
		lookml_dashboard_id?: string | null;
		/** ID of the LookML dashboard element associated with the alert */
		lookml_link_id?: string | null;
		/** User id of alert owner */
		owner_id: string;
		/** Value of the alert threshold */
		threshold: number;
		time_series_condition_state?: LookerAlertConditionStateInput;
	};
	'alerts.updateAlertField': {
		/** ID of an alert */
		alert_id: string;
		/** New owner ID of the alert */
		owner_id?: string | null;
		/** Set alert enabled or disabled */
		is_disabled?: boolean | null;
		/** The reason this alert is disabled */
		disabled_reason?: string | null;
		/** Set alert public or private */
		is_public?: boolean | null;
		/** New threshold value */
		threshold?: number | null;
		/** Enum of additional alert properties. Valid values are: "NONE", "STRATEGIC_NARRATIVE". */
		enhancements?: 'NONE' | 'STRATEGIC_NARRATIVE' | null;
	};
	'apiSpec.get': {
		/** API version */
		api_version: string;
		/** Specification name. Typically, this is "swagger.json" */
		specification: string;
	};
	'artifact.delete': {
		/** Artifact storage namespace */
		namespace: string;
		/** Comma-delimited list of keys. Wildcards not allowed. */
		key: string;
	};
	'artifact.list': {
		/** Artifact storage namespace */
		namespace: string;
		/** Comma-delimited list of keys. Wildcards not allowed. */
		key: string;
		/** Comma-delimited names of fields to return in responses. Omit for all fields */
		fields?: string;
		/** Number of results to return. (used with offset) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit) */
		offset?: number;
		/** Return the full count of results in the X-Total-Count response header. (Slight performance hit.) */
		tally?: boolean;
	};
	'artifact.namespaces.list': {
		/** Comma-delimited names of fields to return in responses. Omit for all fields */
		fields?: string;
		/** Number of results to return. (used with offset) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit) */
		offset?: number;
	};
	'artifact.purge.deleteAll': {
		/** Artifact storage namespace */
		namespace: string;
	};
	'artifact.search': {
		/** Artifact storage namespace */
		namespace: string;
		/** Comma-delimited names of fields to return in responses. Omit for all fields */
		fields?: string;
		/** Key pattern to match */
		key?: string;
		/** Ids of users who created or updated the artifact (comma-delimited list) */
		user_ids?: string;
		/** Minimum storage size of the artifact */
		min_size?: number;
		/** Maximum storage size of the artifact */
		max_size?: number;
		/** Number of results to return. (used with offset) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit) */
		offset?: number;
		/** Return the full count of results in the X-Total-Count response header. (Slight performance hit.) */
		tally?: boolean;
	};
	'artifact.usage.get': {
		/** Comma-delimited names of fields to return in responses. Omit for all fields */
		fields?: string;
	};
	'artifact.value.get': {
		/** Artifact storage namespace */
		namespace: string;
		/** Artifact storage key. Namespace + Key must be unique */
		key?: string;
	};
	'artifacts.update': {
		/** Artifact storage namespace */
		namespace: string;
		/** Comma-delimited names of fields to return in responses. Omit for all fields */
		fields?: string;
		body: Array<LookerUpdateArtifactInput>;
	};
	'boardItems.create': {
		/** Requested fields. */
		fields?: string;
		/** Custom description entered by the user, if present */
		custom_description?: string | null;
		/** Custom title entered by the user, if present */
		custom_title?: string | null;
		/** Custom url entered by the user, if present */
		custom_url?: string | null;
		/** Dashboard to base this item on */
		dashboard_id?: string | null;
		/** Associated Board Section */
		board_section_id?: string | null;
		/** Look to base this item on */
		look_id?: string | null;
		/** LookML Dashboard to base this item on */
		lookml_dashboard_id?: string | null;
		/** An arbitrary integer representing the sort order within the section */
		order?: number | null;
		/** Whether the custom description should be used instead of the content description, if the item is associated with content */
		use_custom_description?: boolean;
		/** Whether the custom title should be used instead of the content title, if the item is associated with content */
		use_custom_title?: boolean;
		/** Whether the custom url should be used instead of the content url, if the item is associated with content */
		use_custom_url?: boolean;
		/** (Write-Only) base64 encoded image data */
		custom_image_data_base64?: string | null;
		/** Whether the custom image should be used instead of the content image, if the item is associated with content */
		use_custom_image?: boolean;
	};
	'boardItems.delete': {
		/** Id of board item */
		board_item_id: string;
	};
	'boardItems.get': {
		/** Id of board item */
		board_item_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'boardItems.list': {
		/** Requested fields. */
		fields?: string;
		/** Fields to sort by. */
		sorts?: string;
		/** Filter to a specific board section */
		board_section_id?: string;
	};
	'boardItems.update': {
		/** Id of board item */
		board_item_id: string;
		/** Requested fields. */
		fields?: string;
		/** Custom description entered by the user, if present */
		custom_description?: string | null;
		/** Custom title entered by the user, if present */
		custom_title?: string | null;
		/** Custom url entered by the user, if present */
		custom_url?: string | null;
		/** Dashboard to base this item on */
		dashboard_id?: string | null;
		/** Associated Board Section */
		board_section_id?: string | null;
		/** Look to base this item on */
		look_id?: string | null;
		/** LookML Dashboard to base this item on */
		lookml_dashboard_id?: string | null;
		/** An arbitrary integer representing the sort order within the section */
		order?: number | null;
		/** Whether the custom description should be used instead of the content description, if the item is associated with content */
		use_custom_description?: boolean;
		/** Whether the custom title should be used instead of the content title, if the item is associated with content */
		use_custom_title?: boolean;
		/** Whether the custom url should be used instead of the content url, if the item is associated with content */
		use_custom_url?: boolean;
		/** (Write-Only) base64 encoded image data */
		custom_image_data_base64?: string | null;
		/** Whether the custom image should be used instead of the content image, if the item is associated with content */
		use_custom_image?: boolean;
	};
	'boardSections.create': {
		/** Requested fields. */
		fields?: string;
		/** Time at which this section was deleted. */
		deleted_at?: string | null;
		/** Description of the content found in this section. */
		description?: string | null;
		/** Id reference to parent board */
		board_id?: string | null;
		/** ids of the board items in the order they should be displayed */
		item_order?: Array<string> | null;
		/** Name of row */
		title?: string | null;
	};
	'boardSections.delete': {
		/** Id of board section */
		board_section_id: string;
	};
	'boardSections.get': {
		/** Id of board section */
		board_section_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'boardSections.list': {
		/** Requested fields. */
		fields?: string;
		/** Fields to sort by. */
		sorts?: string;
	};
	'boardSections.update': {
		/** Id of board section */
		board_section_id: string;
		/** Requested fields. */
		fields?: string;
		/** Time at which this section was deleted. */
		deleted_at?: string | null;
		/** Description of the content found in this section. */
		description?: string | null;
		/** Id reference to parent board */
		board_id?: string | null;
		/** ids of the board items in the order they should be displayed */
		item_order?: Array<string> | null;
		/** Name of row */
		title?: string | null;
	};
	'boards.create': {
		/** Requested fields. */
		fields?: string;
		/** Date of board deletion */
		deleted_at?: string | null;
		/** Description of the board */
		description?: string | null;
		/** ids of the board sections in the order they should be displayed */
		section_order?: Array<string> | null;
		/** Title of the board */
		title?: string | null;
		/** User id of board creator */
		user_id?: string | null;
	};
	'boards.delete': {
		/** Id of board */
		board_id: string;
	};
	'boards.get': {
		/** Id of board */
		board_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'boards.list': {
		/** Requested fields. */
		fields?: string;
	};
	'boards.search': {
		/** Matches board title. */
		title?: string;
		/** Matches the timestamp for when the board was created. */
		created_at?: string;
		/** The first name of the user who created this board. */
		first_name?: string;
		/** The last name of the user who created this board. */
		last_name?: string;
		/** Requested fields. */
		fields?: string;
		/** Return favorited boards when true. */
		favorited?: boolean;
		/** Filter on boards created by a particular user. */
		creator_id?: string;
		/** The fields to sort the results by */
		sorts?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		offset?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		limit?: number;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Filter results based on permission, either show (default) or update */
		permission?: string;
	};
	'boards.update': {
		/** Id of board */
		board_id: string;
		/** Requested fields. */
		fields?: string;
		/** Date of board deletion */
		deleted_at?: string | null;
		/** Description of the board */
		description?: string | null;
		/** ids of the board sections in the order they should be displayed */
		section_order?: Array<string> | null;
		/** Title of the board */
		title?: string | null;
		/** User id of board creator */
		user_id?: string | null;
	};
	'cloudStorage.get': Record<string, never>;
	'cloudStorage.update': {
		/** Type of backup: looker-s3 or custom-s3 */
		type?: string | null;
		/** Name of bucket for custom-s3 backups */
		custom_s3_bucket?: string | null;
		/** Name of region where the bucket is located */
		custom_s3_bucket_region?: string | null;
		/** (Write-Only) AWS S3 key used for custom-s3 backups */
		custom_s3_key?: string | null;
		/** (Write-Only) AWS S3 secret used for custom-s3 backups */
		custom_s3_secret?: string | null;
	};
	'colorCollections.active.get': Record<string, never>;
	'colorCollections.create': {
		/** Label of color collection */
		label?: string;
		/** Array of categorical palette definitions */
		categoricalPalettes?: Array<LookerDiscretePaletteInput>;
		/** Array of discrete palette definitions */
		sequentialPalettes?: Array<LookerContinuousPaletteInput>;
		/** Array of diverging palette definitions */
		divergingPalettes?: Array<LookerContinuousPaletteInput>;
	};
	'colorCollections.custom.list': {
		/** Requested fields. */
		fields?: string;
	};
	'colorCollections.default.get': Record<string, never>;
	'colorCollections.default.update': {
		/** ID of color collection to set as default */
		collection_id: string;
	};
	'colorCollections.delete': {
		/** Id of Color Collection */
		collection_id: string;
	};
	'colorCollections.get': {
		/** Id of Color Collection */
		collection_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'colorCollections.list': {
		/** Requested fields. */
		fields?: string;
	};
	'colorCollections.standard.list': {
		/** Requested fields. */
		fields?: string;
	};
	'colorCollections.update': {
		/** Id of Custom Color Collection */
		collection_id: string;
		/** Label of color collection */
		label?: string;
		/** Array of categorical palette definitions */
		categoricalPalettes?: Array<LookerDiscretePaletteInput>;
		/** Array of discrete palette definitions */
		sequentialPalettes?: Array<LookerContinuousPaletteInput>;
		/** Array of diverging palette definitions */
		divergingPalettes?: Array<LookerContinuousPaletteInput>;
	};
	'connections.columns.list': {
		/** Name of connection */
		connection_name: string;
		/** For dialects that support multiple databases, optionally identify which to use */
		database?: string;
		/** Name of schema to use. */
		schema_name?: string;
		/** True to fetch from cache, false to load fresh */
		cache?: boolean;
		/** limits the tables per schema returned */
		table_limit?: number;
		/** only fetch columns for a given (comma-separated) list of tables */
		table_names?: string;
		/** Requested fields. */
		fields?: string;
	};
	'connections.connectionOverride.delete': {
		/** Name of connection */
		connection_name: string;
		/** Context of connection override */
		override_context: string;
	};
	'connections.costEstimate.create': {
		/** Name of connection */
		connection_name: string;
		/** Requested fields. */
		fields?: string;
	};
	'connections.create': {
		/** Name of the connection. Also used as the unique identifier */
		name?: string;
		dialect?: LookerDialectInput;
		/** ID of the LookML project to which this connection is scoped. Excluding or passing 'NULL' in this field makes the connection global. Beware that once configured this field cannot be modified. */
		project_id?: string | null;
		/** Requested JDBC driver version name */
		named_driver_version_requested?: string | null;
		/** Host name/address of server; or the string 'localhost' in case of a connection over an SSH tunnel. */
		host?: string | null;
		/** Port number on server. If the connection is over an SSH tunnel, then the local port associated with the SSH tunnel. */
		port?: string | null;
		/** Username for server authentication */
		username?: string | null;
		/** (Write-Only) Password for server authentication */
		password?: string | null;
		/** Whether Service Account OAuth authentication is enabled for this connection */
		service_account_auth_enabled?: boolean;
		/** Service Account OAuth authentication credential rules for this connection */
		service_account_rules?: Array<LookerDBConnectionServiceAccountRuleInput> | null;
		/** Whether the connection uses key-pair for authentication. */
		uses_key_pair_auth?: boolean;
		/** (Write-Only) Base64 encoded Certificate body for server authentication (when appropriate for dialect). */
		certificate?: string | null;
		/** The name of the user attribute containing the connection certificate. */
		user_attr_certificate?: string | null;
		/** (Write-Only) Certificate keyfile type - .json, .p8 or .p12 */
		file_type?: string | null;
		/** Database name */
		database?: string | null;
		/** Time zone of database */
		db_timezone?: string | null;
		/** Timezone to use in queries */
		query_timezone?: string | null;
		/** Schema name */
		schema?: string | null;
		/** Maximum number of concurrent connection to use */
		max_connections?: number | null;
		/** Maximum number of concurrent queries to begin on this connection */
		max_queries?: number | null;
		/** Maximum number of concurrent queries per user to begin on this connection */
		max_queries_per_user?: number | null;
		/** Maximum size of query in GBs (BigQuery only, can be a user_attribute name) */
		max_billing_gigabytes?: string | null;
		/** Use SSL/TLS when connecting to server */
		ssl?: boolean;
		/** Verify the SSL */
		verify_ssl?: boolean;
		/** Name of temporary database (if used) */
		tmp_db_name?: string | null;
		/** Name of temporary host (if used) */
		tmp_db_host?: string | null;
		/** Additional params to add to JDBC connection string */
		jdbc_additional_params?: string | null;
		/** Connection Pool Timeout, in seconds */
		pool_timeout?: number | null;
		/** (Read/Write) SQL Dialect name */
		dialect_name?: string | null;
		/** (Limited access feature) Are per user db credentials enabled. Enabling will remove previously set username and password */
		user_db_credentials?: boolean | null;
		/** Fields whose values map to user attribute names */
		user_attribute_fields?: Array<string> | null;
		/** Cron string specifying when maintenance such as PDT trigger checks and drops should be performed */
		maintenance_cron?: string | null;
		/** Precache tables in the SQL Runner */
		sql_runner_precache_tables?: boolean;
		/** Fetch Information Schema For SQL Writing */
		sql_writing_with_info_schema?: boolean;
		/** SQL statements (semicolon separated) to issue after connecting to the database. Requires `custom_after_connect_statements` license feature */
		after_connect_statements?: string | null;
		pdt_context_override?: LookerDBConnectionOverrideInput;
		/** This field is only applicable to connections over an SSH Tunnel. The value of this field would be the local port associated with the SSH tunnel if configured manually. Otherwise either enter NULL or exclude this field. */
		custom_local_port?: number | null;
		/** The Id of the ssh tunnel this connection uses */
		tunnel_id?: string | null;
		/** Enable Transparent Network Substrate (TNS) connections */
		uses_tns?: boolean | null;
		/** Maximum number of threads to use to build PDTs in parallel */
		pdt_concurrency?: number | null;
		/** When disable_context_comment is true comment will not be added to SQL */
		disable_context_comment?: boolean | null;
		/** An External OAuth Application to use for authenticating to the database */
		oauth_application_id?: string | null;
		/** When true, error PDTs will be retried every regenerator cycle */
		always_retry_failed_builds?: boolean | null;
		/** After this many consecutive failed builds of a production PDT, queries that need to build it return its last build error instead of starting another build. Set to null to use the default (3). Doesn't apply when failed PDT builds are always retried. */
		pdt_build_retry_limit?: number | null;
		/** Whether the connection should authenticate with the Application Default Credentials of the host environment (limited to GCP and certain dialects). */
		uses_application_default_credentials?: boolean | null;
		/** An alternative Service Account to use for querying datasets (used primarily with `uses_application_default_credentials`) (limited to GCP and certain dialects). */
		impersonated_service_account?: string | null;
		/** When true, query cost estimate will be displayed in explore. */
		cost_estimate_enabled?: boolean | null;
		/** PDT builds on this connection can be kicked off and cancelled via API. */
		pdt_api_control_enabled?: boolean | null;
		/** Enable database connection pooling. */
		connection_pooling?: boolean;
		/** The project id of the default BigQuery storage project. */
		bq_storage_project_id?: string | null;
		/** When true, represents that all project roles have been verified. */
		bq_roles_verified?: boolean | null;
		/** Disable query holding for this connection. */
		query_holding_disabled?: boolean;
		/** Service name used for connections with TNS enabled */
		service_name?: string | null;
	};
	'connections.databases.list': {
		/** Name of connection */
		connection_name: string;
	};
	'connections.delete': {
		/** Name of connection */
		connection_name: string;
	};
	'connections.features.get': {
		/** Name of connection */
		connection_name: string;
		/** Requested fields. */
		fields?: string;
	};
	'connections.get': {
		/** Name of connection */
		connection_name: string;
		/** Requested fields. */
		fields?: string;
	};
	'connections.list': {
		/** Requested fields. */
		fields?: string;
	};
	'connections.schemas.list': {
		/** Name of connection */
		connection_name: string;
		/** For dialects that support multiple databases, optionally identify which to use */
		database?: string;
		/** True to use fetch from cache, false to load fresh */
		cache?: boolean;
		/** Requested fields. */
		fields?: string;
	};
	'connections.searchColumns.list': {
		/** Name of connection */
		connection_name: string;
		/** Column name to find */
		column_name?: string;
		/** Requested fields. */
		fields?: string;
	};
	'connections.tables.list': {
		/** Name of connection */
		connection_name: string;
		/** Optional. Name of database to use for the query, only if applicable */
		database?: string;
		/** Optional. Return only tables for this schema */
		schema_name?: string;
		/** True to fetch from cache, false to load fresh */
		cache?: boolean;
		/** Requested fields. */
		fields?: string;
		/** Optional. Return tables with names that contain this value */
		table_filter?: string;
		/** Optional. Return tables up to the table_limit */
		table_limit?: number;
	};
	'connections.test.updateTestConnection': {
		/** Name of connection */
		connection_name: string;
		/** Array of names of tests to run */
		tests?: Array<string>;
	};
	'connections.test.updateTestConnectionConfig': {
		/** Array of names of tests to run */
		tests?: Array<string>;
		/** Name of the connection. Also used as the unique identifier */
		name?: string;
		dialect?: LookerDialectInput;
		/** ID of the LookML project to which this connection is scoped. Excluding or passing 'NULL' in this field makes the connection global. Beware that once configured this field cannot be modified. */
		project_id?: string | null;
		/** Requested JDBC driver version name */
		named_driver_version_requested?: string | null;
		/** Host name/address of server; or the string 'localhost' in case of a connection over an SSH tunnel. */
		host?: string | null;
		/** Port number on server. If the connection is over an SSH tunnel, then the local port associated with the SSH tunnel. */
		port?: string | null;
		/** Username for server authentication */
		username?: string | null;
		/** (Write-Only) Password for server authentication */
		password?: string | null;
		/** Whether Service Account OAuth authentication is enabled for this connection */
		service_account_auth_enabled?: boolean;
		/** Service Account OAuth authentication credential rules for this connection */
		service_account_rules?: Array<LookerDBConnectionServiceAccountRuleInput> | null;
		/** Whether the connection uses key-pair for authentication. */
		uses_key_pair_auth?: boolean;
		/** (Write-Only) Base64 encoded Certificate body for server authentication (when appropriate for dialect). */
		certificate?: string | null;
		/** The name of the user attribute containing the connection certificate. */
		user_attr_certificate?: string | null;
		/** (Write-Only) Certificate keyfile type - .json, .p8 or .p12 */
		file_type?: string | null;
		/** Database name */
		database?: string | null;
		/** Time zone of database */
		db_timezone?: string | null;
		/** Timezone to use in queries */
		query_timezone?: string | null;
		/** Schema name */
		schema?: string | null;
		/** Maximum number of concurrent connection to use */
		max_connections?: number | null;
		/** Maximum number of concurrent queries to begin on this connection */
		max_queries?: number | null;
		/** Maximum number of concurrent queries per user to begin on this connection */
		max_queries_per_user?: number | null;
		/** Maximum size of query in GBs (BigQuery only, can be a user_attribute name) */
		max_billing_gigabytes?: string | null;
		/** Use SSL/TLS when connecting to server */
		ssl?: boolean;
		/** Verify the SSL */
		verify_ssl?: boolean;
		/** Name of temporary database (if used) */
		tmp_db_name?: string | null;
		/** Name of temporary host (if used) */
		tmp_db_host?: string | null;
		/** Additional params to add to JDBC connection string */
		jdbc_additional_params?: string | null;
		/** Connection Pool Timeout, in seconds */
		pool_timeout?: number | null;
		/** (Read/Write) SQL Dialect name */
		dialect_name?: string | null;
		/** (Limited access feature) Are per user db credentials enabled. Enabling will remove previously set username and password */
		user_db_credentials?: boolean | null;
		/** Fields whose values map to user attribute names */
		user_attribute_fields?: Array<string> | null;
		/** Cron string specifying when maintenance such as PDT trigger checks and drops should be performed */
		maintenance_cron?: string | null;
		/** Precache tables in the SQL Runner */
		sql_runner_precache_tables?: boolean;
		/** Fetch Information Schema For SQL Writing */
		sql_writing_with_info_schema?: boolean;
		/** SQL statements (semicolon separated) to issue after connecting to the database. Requires `custom_after_connect_statements` license feature */
		after_connect_statements?: string | null;
		pdt_context_override?: LookerDBConnectionOverrideInput;
		/** This field is only applicable to connections over an SSH Tunnel. The value of this field would be the local port associated with the SSH tunnel if configured manually. Otherwise either enter NULL or exclude this field. */
		custom_local_port?: number | null;
		/** The Id of the ssh tunnel this connection uses */
		tunnel_id?: string | null;
		/** Enable Transparent Network Substrate (TNS) connections */
		uses_tns?: boolean | null;
		/** Maximum number of threads to use to build PDTs in parallel */
		pdt_concurrency?: number | null;
		/** When disable_context_comment is true comment will not be added to SQL */
		disable_context_comment?: boolean | null;
		/** An External OAuth Application to use for authenticating to the database */
		oauth_application_id?: string | null;
		/** When true, error PDTs will be retried every regenerator cycle */
		always_retry_failed_builds?: boolean | null;
		/** After this many consecutive failed builds of a production PDT, queries that need to build it return its last build error instead of starting another build. Set to null to use the default (3). Doesn't apply when failed PDT builds are always retried. */
		pdt_build_retry_limit?: number | null;
		/** Whether the connection should authenticate with the Application Default Credentials of the host environment (limited to GCP and certain dialects). */
		uses_application_default_credentials?: boolean | null;
		/** An alternative Service Account to use for querying datasets (used primarily with `uses_application_default_credentials`) (limited to GCP and certain dialects). */
		impersonated_service_account?: string | null;
		/** When true, query cost estimate will be displayed in explore. */
		cost_estimate_enabled?: boolean | null;
		/** PDT builds on this connection can be kicked off and cancelled via API. */
		pdt_api_control_enabled?: boolean | null;
		/** Enable database connection pooling. */
		connection_pooling?: boolean;
		/** The project id of the default BigQuery storage project. */
		bq_storage_project_id?: string | null;
		/** When true, represents that all project roles have been verified. */
		bq_roles_verified?: boolean | null;
		/** Disable query holding for this connection. */
		query_holding_disabled?: boolean;
		/** Service name used for connections with TNS enabled */
		service_name?: string | null;
	};
	'connections.update': {
		/** Name of connection */
		connection_name: string;
		/** Name of the connection. Also used as the unique identifier */
		name?: string;
		dialect?: LookerDialectInput;
		/** ID of the LookML project to which this connection is scoped. Excluding or passing 'NULL' in this field makes the connection global. Beware that once configured this field cannot be modified. */
		project_id?: string | null;
		/** Requested JDBC driver version name */
		named_driver_version_requested?: string | null;
		/** Host name/address of server; or the string 'localhost' in case of a connection over an SSH tunnel. */
		host?: string | null;
		/** Port number on server. If the connection is over an SSH tunnel, then the local port associated with the SSH tunnel. */
		port?: string | null;
		/** Username for server authentication */
		username?: string | null;
		/** (Write-Only) Password for server authentication */
		password?: string | null;
		/** Whether Service Account OAuth authentication is enabled for this connection */
		service_account_auth_enabled?: boolean;
		/** Service Account OAuth authentication credential rules for this connection */
		service_account_rules?: Array<LookerDBConnectionServiceAccountRuleInput> | null;
		/** Whether the connection uses key-pair for authentication. */
		uses_key_pair_auth?: boolean;
		/** (Write-Only) Base64 encoded Certificate body for server authentication (when appropriate for dialect). */
		certificate?: string | null;
		/** The name of the user attribute containing the connection certificate. */
		user_attr_certificate?: string | null;
		/** (Write-Only) Certificate keyfile type - .json, .p8 or .p12 */
		file_type?: string | null;
		/** Database name */
		database?: string | null;
		/** Time zone of database */
		db_timezone?: string | null;
		/** Timezone to use in queries */
		query_timezone?: string | null;
		/** Schema name */
		schema?: string | null;
		/** Maximum number of concurrent connection to use */
		max_connections?: number | null;
		/** Maximum number of concurrent queries to begin on this connection */
		max_queries?: number | null;
		/** Maximum number of concurrent queries per user to begin on this connection */
		max_queries_per_user?: number | null;
		/** Maximum size of query in GBs (BigQuery only, can be a user_attribute name) */
		max_billing_gigabytes?: string | null;
		/** Use SSL/TLS when connecting to server */
		ssl?: boolean;
		/** Verify the SSL */
		verify_ssl?: boolean;
		/** Name of temporary database (if used) */
		tmp_db_name?: string | null;
		/** Name of temporary host (if used) */
		tmp_db_host?: string | null;
		/** Additional params to add to JDBC connection string */
		jdbc_additional_params?: string | null;
		/** Connection Pool Timeout, in seconds */
		pool_timeout?: number | null;
		/** (Read/Write) SQL Dialect name */
		dialect_name?: string | null;
		/** (Limited access feature) Are per user db credentials enabled. Enabling will remove previously set username and password */
		user_db_credentials?: boolean | null;
		/** Fields whose values map to user attribute names */
		user_attribute_fields?: Array<string> | null;
		/** Cron string specifying when maintenance such as PDT trigger checks and drops should be performed */
		maintenance_cron?: string | null;
		/** Precache tables in the SQL Runner */
		sql_runner_precache_tables?: boolean;
		/** Fetch Information Schema For SQL Writing */
		sql_writing_with_info_schema?: boolean;
		/** SQL statements (semicolon separated) to issue after connecting to the database. Requires `custom_after_connect_statements` license feature */
		after_connect_statements?: string | null;
		pdt_context_override?: LookerDBConnectionOverrideInput;
		/** This field is only applicable to connections over an SSH Tunnel. The value of this field would be the local port associated with the SSH tunnel if configured manually. Otherwise either enter NULL or exclude this field. */
		custom_local_port?: number | null;
		/** The Id of the ssh tunnel this connection uses */
		tunnel_id?: string | null;
		/** Enable Transparent Network Substrate (TNS) connections */
		uses_tns?: boolean | null;
		/** Maximum number of threads to use to build PDTs in parallel */
		pdt_concurrency?: number | null;
		/** When disable_context_comment is true comment will not be added to SQL */
		disable_context_comment?: boolean | null;
		/** An External OAuth Application to use for authenticating to the database */
		oauth_application_id?: string | null;
		/** When true, error PDTs will be retried every regenerator cycle */
		always_retry_failed_builds?: boolean | null;
		/** After this many consecutive failed builds of a production PDT, queries that need to build it return its last build error instead of starting another build. Set to null to use the default (3). Doesn't apply when failed PDT builds are always retried. */
		pdt_build_retry_limit?: number | null;
		/** Whether the connection should authenticate with the Application Default Credentials of the host environment (limited to GCP and certain dialects). */
		uses_application_default_credentials?: boolean | null;
		/** An alternative Service Account to use for querying datasets (used primarily with `uses_application_default_credentials`) (limited to GCP and certain dialects). */
		impersonated_service_account?: string | null;
		/** When true, query cost estimate will be displayed in explore. */
		cost_estimate_enabled?: boolean | null;
		/** PDT builds on this connection can be kicked off and cancelled via API. */
		pdt_api_control_enabled?: boolean | null;
		/** Enable database connection pooling. */
		connection_pooling?: boolean;
		/** The project id of the default BigQuery storage project. */
		bq_storage_project_id?: string | null;
		/** When true, represents that all project roles have been verified. */
		bq_roles_verified?: boolean | null;
		/** Disable query holding for this connection. */
		query_holding_disabled?: boolean;
		/** Service name used for connections with TNS enabled */
		service_name?: string | null;
	};
	'content.search': {
		/** Search terms */
		terms: string;
		/** Requested fields. */
		fields?: string;
		/** Content types requested (dashboard, look, lookml_dashboard). */
		types?: string;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
	};
	'contentFavorite.create': {
		/** User Id which owns this ContentFavorite */
		user_id?: string;
		/** Content Metadata Id associated with this ContentFavorite */
		content_metadata_id?: string;
		look?: LookerLookBasicInput;
		dashboard?: LookerDashboardBaseInput;
		lookml_dashboard?: LookerDashboardBaseInput;
	};
	'contentFavorite.delete': {
		/** Id of favorite content */
		content_favorite_id: string;
	};
	'contentFavorite.get': {
		/** Id of favorite content */
		content_favorite_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'contentFavorite.search': {
		/** Match content favorite id(s) */
		id?: string;
		/** Match user id(s). To create a list of multiple ids, use commas as separators */
		user_id?: string;
		/** Match content metadata id(s). To create a list of multiple ids, use commas as separators */
		content_metadata_id?: string;
		/** Match dashboard id(s). To create a list of multiple ids, use commas as separators */
		dashboard_id?: string;
		/** Match look id(s). To create a list of multiple ids, use commas as separators */
		look_id?: string;
		/** Match board id(s). To create a list of multiple ids, use commas as separators */
		board_id?: string;
		/** Match lookml dashboard id(s). To create a list of multiple ids, use commas as separators */
		lookml_dashboard_id?: string;
		/** If true, and board_id is provided, returns the content favorites for all items on the board. If false, returns the content favorite for the board itself. */
		include_board_items?: boolean;
		/** Number of results to return. (used with offset) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit) */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Requested fields. */
		fields?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
	};
	'contentMetadata.get': {
		/** Id of content metadata */
		content_metadata_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'contentMetadata.list': {
		/** Parent space of content. */
		parent_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'contentMetadata.update': {
		/** Id of content metadata */
		content_metadata_id: string;
		/** Whether content inherits its access levels from parent. Can be false only if the associated content is a folder, an agent or a board. */
		inherits?: boolean;
	};
	'contentMetadataAccess.create': {
		/** Optionally sends notification email when granting access to a board. */
		send_boards_notification_email?: boolean;
	};
	'contentMetadataAccess.delete': {
		/** Id of content metadata access */
		content_metadata_access_id: string;
	};
	'contentMetadataAccess.list': {
		/** Id of content metadata */
		content_metadata_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'contentMetadataAccess.update': {
		/** Id of content metadata access */
		content_metadata_access_id: string;
	};
	'contentSummary.list': {
		/** Comma-delimited names of fields to return in responses. Omit for all fields */
		fields?: string;
		/** Number of results to return. (used with offset) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit) */
		offset?: number;
		/** Match group id */
		target_group_id?: string;
		/** Match user id */
		target_user_id?: string;
		/** Content type to match, options are: look, dashboard. Can be provided as a comma delimited list. */
		target_content_type?: string;
		/** Fields to sort by */
		sorts?: string;
	};
	'contentThumbnail.get': {
		/** Either dashboard or look */
		type: string;
		/** ID of the dashboard or look to render */
		resource_id: string;
		/** Whether or not to refresh the rendered image with the latest content */
		reload?: string;
		/** Light or dark background. Default is "light" */
		theme?: string;
		/** A value of png produces a thumbnail in PNG format instead of SVG (default) */
		format?: string;
		/** The width of the image if format is supplied */
		width?: number;
		/** The height of the image if format is supplied */
		height?: number;
	};
	'contentValidation.get': {
		/** Requested fields. */
		fields?: string;
		/** Optional list of project names to filter by */
		project_names?: Array<string>;
		/** Optional list of space ids to filter by */
		space_ids?: Array<string>;
	};
	'contentView.search': {
		/** Match view count */
		view_count?: string;
		/** Match Group Id */
		group_id?: string;
		/** Match look_id */
		look_id?: string;
		/** Match dashboard_id */
		dashboard_id?: string;
		/** Match content metadata id */
		content_metadata_id?: string;
		/** Match start of week date (format is "YYYY-MM-DD") */
		start_of_week_date?: string;
		/** True if only all time view records should be returned */
		all_time?: boolean;
		/** Match user id */
		user_id?: string;
		/** Requested fields */
		fields?: string;
		/** Number of results to return. Use with `offset` to manage pagination of results */
		limit?: number;
		/** Number of results to skip before returning data */
		offset?: number;
		/** Fields to sort by */
		sorts?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
	};
	'conversationalAnalytics.chat.create': {
		/** A unique identifier for the conversation. */
		conversation_id: string;
		/** The text content of the most recent message in the conversation. */
		user_message: string;
		/** Thinking mode for the agent. Defaults to "FAST" when omitted. Valid values are: "FAST", "THINKING". */
		thinking_mode?: 'FAST' | 'THINKING' | null;
	};
	'conversations.create': {
		/** Requested fields */
		fields?: string;
		/** Conversation name */
		name?: string;
		/** The category of the conversation (e.g., dashboard, conversation) */
		category?: string | null;
		/** Conversation sources */
		sources?: Array<LookerSourceInput>;
		/** Agent id */
		agent_id?: string | null;
		/** Is conversation soft deleted */
		deleted?: boolean;
		conversation_agent?: LookerAgentInput;
	};
	'conversations.delete': {
		/** Conversation id. Can be a comma-separated list of ids. */
		id: string;
		/** Requested fields */
		fields?: string;
	};
	'conversations.get': {
		/** Conversation ID */
		conversation_id: string;
		/** Requested fields */
		fields?: string;
	};
	'conversations.messages.create': {
		/** Conversation ID */
		conversation_id: string;
		/** Requested fields */
		fields?: string;
		/** Array of conversation messages to create */
		messages?: Array<LookerJsonValue>;
	};
	'conversations.messages.delete': {
		/** Conversation ID */
		conversation_id: string;
		/** Conversation message id. Can be a comma-separated list of ids. */
		id: string;
		/** Requested fields */
		fields?: string;
	};
	'conversations.messages.get': {
		/** Conversation ID */
		conversation_id: string;
		/** Conversation Message ID */
		message_id: string;
		/** Requested fields */
		fields?: string;
	};
	'conversations.messages.list': {
		/** Conversation ID */
		conversation_id: string;
		/** Requested fields */
		fields?: string;
	};
	'conversations.messages.update': {
		/** Conversation ID */
		conversation_id: string;
		/** Conversation Message ID */
		message_id: string;
		/** Requested fields */
		fields?: string;
		/** Message content */
		message?: { [key: string]: LookerJsonValue };
		/** Message type */
		type?: string;
	};
	'conversations.messagesResponses.list': {
		/** Conversation ID */
		conversation_id: string;
		/** User Conversation Message ID */
		user_message_id: string;
		/** Requested fields */
		fields?: string;
	};
	'conversations.search': {
		/** Match conversation id. Can be a comma-separated list of ids. */
		id?: string;
		/** Match conversation name. */
		name?: string;
		/** Match conversations with a particular agent. Pass "null" to find conversations with no agent, or "not null" to find conversations with any agent. */
		agent_id?: string;
		/** Requested fields. */
		fields?: string;
		/** Number of results to return. (used with offset) */
		limit?: number;
		/** Number of results to skip before returning. (used with limit) */
		offset?: number;
		/** One or more fields to sort by. Sortable fields: [:id, :name, :user_id, :agent_id, :created_at, :updated_at, :category] */
		sorts?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Filter on conversation category. If omitted, only Explore conversations are returned. Pass 'explore' for Explore conversations, 'dashboard' for dashboard conversations, or a comma-separated list such as 'explore,dashboard' for both. */
		category?: string;
		/** Filter on soft deleted conversations. */
		deleted?: boolean;
	};
	'conversations.update': {
		/** Conversation ID */
		conversation_id: string;
		/** Requested fields */
		fields?: string;
		/** Conversation name */
		name?: string;
		/** The category of the conversation (e.g., dashboard, conversation) */
		category?: string | null;
		/** Conversation sources */
		sources?: Array<LookerSourceInput>;
		/** Agent id */
		agent_id?: string | null;
		/** Is conversation soft deleted */
		deleted?: boolean;
		conversation_agent?: LookerAgentInput;
	};
	'credentialsEmail.search': {
		/** Requested fields. */
		fields?: string;
		/** Number of results to return (used with `offset`). */
		limit?: number;
		/** Number of results to skip before returning any (used with `limit`). */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Match credentials_email id. */
		id?: string;
		/** Match credentials_email email. */
		email?: string;
		/** Find credentials_email that match given emails. */
		emails?: string;
		/** Combine given search criteria in a boolean OR expression. */
		filter_or?: boolean;
	};
	'customWelcomeEmailTest.update': {
		/** The content that would be sent in the body of a custom welcome email */
		content?: string | null;
		/** The subject that would be sent for the custom welcome email */
		subject?: string | null;
		/** The header that would be sent in the body of a custom welcome email */
		header?: string | null;
	};
	'dashboardElements.create': {
		/** Requested fields. */
		fields?: string;
		/** Apply relevant filters on dashboard to this tile */
		apply_filters?: boolean;
		/** Text tile body text */
		body_text?: string | null;
		/** Id of Dashboard */
		dashboard_id?: string | null;
		/** Id of Dashboard Layout */
		dashboard_layout_id?: string | null;
		look?: LookerLookWithQueryInput;
		/** Id Of Look */
		look_id?: string | null;
		/** ID of merge result */
		merge_result_id?: string | null;
		/** Note Display */
		note_display?: string | null;
		/** Note State */
		note_state?: string | null;
		/** Note Text */
		note_text?: string | null;
		query?: LookerQueryInput;
		/** Id Of Query */
		query_id?: string | null;
		/** ID of the filter this element represents */
		filter_id?: string | null;
		/** Refresh Interval */
		refresh_interval?: string | null;
		result_maker?: LookerResultMakerWithIdVisConfigAndDynamicFieldsInput;
		/** ID of the ResultMakerLookup entry. */
		result_maker_id?: string | null;
		/** Text tile subtitle text */
		subtitle_text?: string | null;
		/** Title of dashboard element */
		title?: string | null;
		/** Whether title is hidden */
		title_hidden?: boolean;
		/** Text tile title */
		title_text?: string | null;
		/** Type */
		type?: string | null;
		/** JSON with all the properties required for rich editor and buttons elements */
		rich_content_json?: string | null;
		/** Extension ID */
		extension_id?: string | null;
		/** Custom ARIA description text */
		aria_description?: string | null;
		certification_metadata?: LookerCertificationInput;
		/** ID of Dashboard Image */
		image_id?: string | null;
	};
	'dashboardElements.delete': {
		/** Id of dashboard element */
		dashboard_element_id: string;
	};
	'dashboardElements.get': {
		/** Id of dashboard element */
		dashboard_element_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'dashboardElements.search': {
		/** Select elements that refer to a given dashboard id */
		dashboard_id?: string;
		/** Select elements that refer to a given look id */
		look_id?: string;
		/** Match the title of element */
		title?: string;
		/** Select soft-deleted dashboard elements */
		deleted?: boolean;
		/** Requested fields. */
		fields?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Fields to sort by. Sortable fields: [:look_id, :dashboard_id, :deleted, :title] */
		sorts?: string;
	};
	'dashboardElements.update': {
		/** Id of dashboard element */
		dashboard_element_id: string;
		/** Requested fields. */
		fields?: string;
		/** Text tile body text */
		body_text?: string | null;
		/** Id of Dashboard */
		dashboard_id?: string | null;
		/** Id of Dashboard Layout */
		dashboard_layout_id?: string | null;
		look?: LookerLookWithQueryInput;
		/** Id Of Look */
		look_id?: string | null;
		/** ID of merge result */
		merge_result_id?: string | null;
		/** Note Display */
		note_display?: string | null;
		/** Note State */
		note_state?: string | null;
		/** Note Text */
		note_text?: string | null;
		query?: LookerQueryInput;
		/** Id Of Query */
		query_id?: string | null;
		/** ID of the filter this element represents */
		filter_id?: string | null;
		/** Refresh Interval */
		refresh_interval?: string | null;
		result_maker?: LookerResultMakerWithIdVisConfigAndDynamicFieldsInput;
		/** ID of the ResultMakerLookup entry. */
		result_maker_id?: string | null;
		/** Text tile subtitle text */
		subtitle_text?: string | null;
		/** Title of dashboard element */
		title?: string | null;
		/** Whether title is hidden */
		title_hidden?: boolean;
		/** Text tile title */
		title_text?: string | null;
		/** Type */
		type?: string | null;
		/** JSON with all the properties required for rich editor and buttons elements */
		rich_content_json?: string | null;
		/** Extension ID */
		extension_id?: string | null;
		/** Custom ARIA description text */
		aria_description?: string | null;
		certification_metadata?: LookerCertificationInput;
		/** ID of Dashboard Image */
		image_id?: string | null;
	};
	'dashboardFilterState.bookmark.delete': {
		/** GUID of the filter state */
		guid: string;
	};
	'dashboardFilterState.create': {
		body: string;
	};
	'dashboardFilterState.get': {
		/** GUID of the filter state */
		guid: string;
	};
	'dashboardFilters.create': {
		/** Requested fields */
		fields?: string;
		/** Id of Dashboard */
		dashboard_id: string | null;
		/** Name of filter */
		name: string | null;
		/** Title of filter */
		title: string | null;
		/** Type of filter: one of date, number, string, or field */
		type: string | null;
		/** Default value of filter */
		default_value?: string | null;
		/** Model of filter (required if type = field) */
		model?: string | null;
		/** Explore of filter (required if type = field) */
		explore?: string | null;
		/** Dimension of filter (required if type = field) */
		dimension?: string | null;
		/** Display order of this filter relative to other filters */
		row?: number | null;
		/** Array of listeners for faceted filters */
		listens_to_filters?: Array<string> | null;
		/** Whether the filter allows multiple filter values (deprecated in the latest version of dashboards) */
		allow_multiple_values?: boolean;
		/** Whether the filter requires a value to run the dashboard */
		required?: boolean;
		/** The visual configuration for this filter. Used to set up how the UI for this filter should appear. */
		ui_config?: { [key: string]: LookerJsonValue } | null;
	};
	'dashboardFilters.delete': {
		/** Id of dashboard filter */
		dashboard_filter_id: string;
	};
	'dashboardFilters.get': {
		/** Id of dashboard filters */
		dashboard_filter_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'dashboardFilters.update': {
		/** Id of dashboard filter */
		dashboard_filter_id: string;
		/** Requested fields. */
		fields?: string;
		/** Name of filter */
		name?: string | null;
		/** Title of filter */
		title?: string | null;
		/** Type of filter: one of date, number, string, or field */
		type?: string | null;
		/** Default value of filter */
		default_value?: string | null;
		/** Model of filter (required if type = field) */
		model?: string | null;
		/** Explore of filter (required if type = field) */
		explore?: string | null;
		/** Dimension of filter (required if type = field) */
		dimension?: string | null;
		/** Display order of this filter relative to other filters */
		row?: number | null;
		/** Array of listeners for faceted filters */
		listens_to_filters?: Array<string> | null;
		/** Whether the filter allows multiple filter values (deprecated in the latest version of dashboards) */
		allow_multiple_values?: boolean;
		/** Whether the filter requires a value to run the dashboard */
		required?: boolean;
		/** The visual configuration for this filter. Used to set up how the UI for this filter should appear. */
		ui_config?: { [key: string]: LookerJsonValue } | null;
	};
	'dashboardLayoutComponents.get': {
		/** Id of dashboard layout component */
		dashboard_layout_component_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'dashboardLayoutComponents.update': {
		/** Id of dashboard layout component */
		dashboard_layout_component_id: string;
		/** Requested fields. */
		fields?: string;
		/** Id of Dashboard Layout */
		dashboard_layout_id?: string | null;
		/** Id Of Dashboard Element */
		dashboard_element_id?: string | null;
		/** Row */
		row?: number | null;
		/** Column */
		column?: number | null;
		/** Width */
		width?: number | null;
		/** Height */
		height?: number | null;
		/** Whether or not the dashboard layout component is deleted */
		deleted?: boolean;
		/** Row (granular layout) */
		granular_row?: number | null;
		/** Column (granular layout) */
		granular_column?: number | null;
		/** Width (granular layout) */
		granular_width?: number | null;
		/** Height (granular layout) */
		granular_height?: number | null;
		/** Id of parent Dashboard Layout Component group */
		group_id?: string | null;
	};
	'dashboardLayouts.create': {
		/** Requested fields. */
		fields?: string;
		/** Id of Dashboard */
		dashboard_id?: string | null;
		/** Type */
		type?: string | null;
		/** Is Active */
		active?: boolean;
		/** Column Width */
		column_width?: number | null;
		/** Width */
		width?: number | null;
		/** Label */
		label?: string | null;
		/** Description */
		description?: string | null;
		/** Order */
		order?: number | null;
		/** LookML link ID (stable name) */
		lookml_link_id?: string | null;
	};
	'dashboardLayouts.dashboardLayoutComponents.list': {
		/** Id of dashboard layout component */
		dashboard_layout_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'dashboardLayouts.delete': {
		/** Id of dashboard layout */
		dashboard_layout_id: string;
	};
	'dashboardLayouts.get': {
		/** Id of dashboard layouts */
		dashboard_layout_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'dashboardLayouts.update': {
		/** Id of dashboard layout */
		dashboard_layout_id: string;
		/** Requested fields. */
		fields?: string;
		/** Id of Dashboard */
		dashboard_id?: string | null;
		/** Type */
		type?: string | null;
		/** Is Active */
		active?: boolean;
		/** Column Width */
		column_width?: number | null;
		/** Width */
		width?: number | null;
		/** Label */
		label?: string | null;
		/** Description */
		description?: string | null;
		/** Order */
		order?: number | null;
		/** LookML link ID (stable name) */
		lookml_link_id?: string | null;
	};
	'dashboards.aggregateTableLookml.get': {
		/** Id of dashboard */
		dashboard_id: string;
	};
	'dashboards.certification.update': {
		/** Dashboard id to update certification. */
		dashboard_id: string;
		/** Certification status: "certified" or "revoked" Valid values are: "certified", "revoked". */
		certification_status?: 'certified' | 'revoked' | null;
		/** Certification notes */
		notes?: string | null;
	};
	'dashboards.copy': {
		/** Dashboard id to copy. */
		dashboard_id: string;
		/** Folder id to copy to. */
		folder_id?: string;
	};
	'dashboards.create': {
		/** Description */
		description?: string | null;
		/** Is Hidden */
		hidden?: boolean;
		model?: LookerLookModelInput;
		/** Timezone in which the Dashboard will run by default. */
		query_timezone?: string | null;
		/** Refresh Interval, as a time duration phrase like "2 hours 30 minutes". A number with no time units will be interpreted as whole seconds. */
		refresh_interval?: string | null;
		folder?: LookerFolderBaseInput;
		/** Dashboard Title */
		title?: string | null;
		/** Id of User */
		user_id?: string | null;
		/** Content Metadata Slug */
		slug?: string | null;
		/** The preferred route for viewing this dashboard (ie: dashboards or dashboards-next) */
		preferred_viewer?: string | null;
		certification_metadata?: LookerCertificationInput;
		/** Enables alerts to keep in sync with dashboard filter changes */
		alert_sync_with_dashboard_filter_enabled?: boolean;
		/** Whether chat is enabled for this dashboard */
		chat_enabled?: boolean;
		/** Background color */
		background_color?: string | null;
		/** Enables crossfiltering in dashboards - only available in dashboards-next (beta) */
		crossfilter_enabled?: boolean;
		/** Whether or not a dashboard is 'soft' deleted. */
		deleted?: boolean;
		/** Allow visualizations to be viewed in full screen mode */
		enable_viz_full_screen?: boolean;
		/** Sets the default state of the filters bar to collapsed or open */
		filters_bar_collapsed?: boolean;
		/** Sets the default state of the filters location to top(true) or right(false) */
		filters_location_top?: boolean;
		/** configuration option that governs how dashboard loading will happen. */
		load_configuration?: string | null;
		/** Links this dashboard to a particular LookML dashboard such that calling a **sync** operation on that LookML dashboard will update this dashboard to match. */
		lookml_link_id?: string | null;
		/** Show filters bar. **Security Note:** This property only affects the *cosmetic* appearance of the dashboard, not a user's ability to access data. Hiding the filters bar does **NOT** prevent users from changing filters by other means. For information on how to set up secure data access control… */
		show_filters_bar?: boolean | null;
		/** Show title */
		show_title?: boolean | null;
		/** Id of folder */
		folder_id?: string | null;
		/** Color of text on text tiles */
		text_tile_text_color?: string | null;
		/** Tile background color */
		tile_background_color?: string | null;
		/** Tile text color */
		tile_text_color?: string | null;
		/** Title color */
		title_color?: string | null;
		appearance?: LookerDashboardAppearanceInput;
		/** The layout granularity to apply to this dashboard (ie: default or granular) */
		layout_granularity?: string | null;
		/** Whether to preserve the desktop layout on mobile viewports. i.e. don't force a single column layout on mobile. */
		preserve_desktop_layout?: boolean;
		/** Dashboard style. Allowed values are "classic", "modern" */
		style?: string | null;
		download_settings?: LookerDashboardDownloadSettingsInput;
	};
	'dashboards.dashboardElements.list': {
		/** Id of dashboard */
		dashboard_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'dashboards.dashboardFilters.list': {
		/** Id of dashboard */
		dashboard_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'dashboards.dashboardLayouts.list': {
		/** Id of dashboard */
		dashboard_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'dashboards.delete': {
		/** Id of dashboard */
		dashboard_id: string;
	};
	'dashboards.fromLookml.create': {
		/** (Write-Only) Id of the folder */
		folder_id?: string | null;
		/** lookml of UDD */
		lookml?: string | null;
	};
	'dashboards.get': {
		/** Id of dashboard */
		dashboard_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'dashboards.images.get': {
		/** Id of dashboard */
		dashboard_id: string;
		/** Slug of image */
		image_slug: string;
	};
	'dashboards.import': {
		/** Id of LookML dashboard */
		lookml_dashboard_id: string;
		/** Id of space to import the dashboard to */
		space_id: string;
		/** If true, and this dashboard is localized, export it with the raw keys, not localized. */
		raw_locale?: boolean;
		/** Description */
		description?: string | null;
		/** Is Hidden */
		hidden?: boolean;
		model?: LookerLookModelInput;
		/** Timezone in which the Dashboard will run by default. */
		query_timezone?: string | null;
		/** Refresh Interval, as a time duration phrase like "2 hours 30 minutes". A number with no time units will be interpreted as whole seconds. */
		refresh_interval?: string | null;
		folder?: LookerFolderBaseInput;
		/** Dashboard Title */
		title?: string | null;
		/** Id of User */
		user_id?: string | null;
		/** Content Metadata Slug */
		slug?: string | null;
		/** The preferred route for viewing this dashboard (ie: dashboards or dashboards-next) */
		preferred_viewer?: string | null;
		certification_metadata?: LookerCertificationInput;
		/** Enables alerts to keep in sync with dashboard filter changes */
		alert_sync_with_dashboard_filter_enabled?: boolean;
		/** Whether chat is enabled for this dashboard */
		chat_enabled?: boolean;
		/** Background color */
		background_color?: string | null;
		/** Enables crossfiltering in dashboards - only available in dashboards-next (beta) */
		crossfilter_enabled?: boolean;
		/** Whether or not a dashboard is 'soft' deleted. */
		deleted?: boolean;
		/** Allow visualizations to be viewed in full screen mode */
		enable_viz_full_screen?: boolean;
		/** Sets the default state of the filters bar to collapsed or open */
		filters_bar_collapsed?: boolean;
		/** Sets the default state of the filters location to top(true) or right(false) */
		filters_location_top?: boolean;
		/** configuration option that governs how dashboard loading will happen. */
		load_configuration?: string | null;
		/** Links this dashboard to a particular LookML dashboard such that calling a **sync** operation on that LookML dashboard will update this dashboard to match. */
		lookml_link_id?: string | null;
		/** Show filters bar. **Security Note:** This property only affects the *cosmetic* appearance of the dashboard, not a user's ability to access data. Hiding the filters bar does **NOT** prevent users from changing filters by other means. For information on how to set up secure data access control… */
		show_filters_bar?: boolean | null;
		/** Show title */
		show_title?: boolean | null;
		/** Id of folder */
		folder_id?: string | null;
		/** Color of text on text tiles */
		text_tile_text_color?: string | null;
		/** Tile background color */
		tile_background_color?: string | null;
		/** Tile text color */
		tile_text_color?: string | null;
		/** Title color */
		title_color?: string | null;
		appearance?: LookerDashboardAppearanceInput;
		/** The layout granularity to apply to this dashboard (ie: default or granular) */
		layout_granularity?: string | null;
		/** Whether to preserve the desktop layout on mobile viewports. i.e. don't force a single column layout on mobile. */
		preserve_desktop_layout?: boolean;
		/** Dashboard style. Allowed values are "classic", "modern" */
		style?: string | null;
		download_settings?: LookerDashboardDownloadSettingsInput;
	};
	'dashboards.list': {
		/** Requested fields. */
		fields?: string;
	};
	'dashboards.lookml.get': {
		/** Id of dashboard */
		dashboard_id: string;
	};
	'dashboards.lookml.import': {
		/** (Write-Only) Id of the folder */
		folder_id?: string | null;
		/** lookml of UDD */
		lookml?: string | null;
	};
	'dashboards.lookml.search': {
		/** Filter on a particular folder. */
		folder_id?: string;
		/** Match LookML Dashboard title. Note: This matches on the dashboard_name defined in the LookML code, not the display title. */
		title?: string;
		/** Filter on a content favorite id. */
		content_favorite_id?: string;
		/** Requested fields. */
		fields?: string;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** One or more fields to sort by. Sortable fields: [:title, :id, :folder_id, :content_favorite_id, :content_metadata_id, :certification_status]. Note: Sorting by title sorts by the dashboard_name defined in the LookML code, not the display title. */
		sorts?: string;
	};
	'dashboards.lookmlCertification.update': {
		/** LookML Dashboard id to update certification. */
		dashboard_id: string;
		/** Certification status: "certified" or "revoked" Valid values are: "certified", "revoked". */
		certification_status?: 'certified' | 'revoked' | null;
		/** Certification notes */
		notes?: string | null;
	};
	'dashboards.move': {
		/** Dashboard id to move. */
		dashboard_id: string;
		/** Folder id to move to. */
		folder_id: string;
		/** LookML project name, used to disambiguate dashboards with the same model and dashboard name across projects. */
		project_name?: string;
	};
	'dashboards.search': {
		/** Match dashboard id. */
		id?: string;
		/** Match dashboard slug. */
		slug?: string;
		/** Match Dashboard title. */
		title?: string;
		/** Match Dashboard description. */
		description?: string;
		/** Filter on a content favorite id. */
		content_favorite_id?: string;
		/** Filter on a particular folder. */
		folder_id?: string;
		/** Filter on dashboards deleted status. */
		deleted?: string;
		/** Filter on dashboards created by a particular user. */
		user_id?: string;
		/** Filter on a particular value of view_count */
		view_count?: string;
		/** Filter on a content favorite id. */
		content_metadata_id?: string;
		/** Exclude items that exist only in personal spaces other than the users */
		curate?: boolean;
		/** Select dashboards based on when they were last viewed */
		last_viewed_at?: string;
		/** Requested fields. */
		fields?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** One or more fields to sort by. Sortable fields: [:title, :user_id, :id, :created_at, :space_id, :folder_id, :description, :view_count, :favorite_count, :slug, :content_favorite_id, :content_metadata_id, :deleted, :deleted_at, :last_viewed_at, :last_accessed_at, :certification_status] */
		sorts?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Filter out the dashboards owned by the user passed at the :user_id params */
		not_owned_by?: boolean;
	};
	'dashboards.sync.update': {
		/** Id of LookML dashboard, in the form 'model::dashboardname' */
		lookml_dashboard_id: string;
		/** If true, and this dashboard is localized, export it with the raw keys, not localized. */
		raw_locale?: boolean;
		/** An array of UDD dashboard IDs to sync. If not specified, all UDD dashboards will be synced. */
		dashboard_ids?: Array<string>;
	};
	'dashboards.update': {
		/** Id of dashboard */
		dashboard_id: string;
		/** Description */
		description?: string | null;
		/** Is Hidden */
		hidden?: boolean;
		model?: LookerLookModelInput;
		/** Timezone in which the Dashboard will run by default. */
		query_timezone?: string | null;
		/** Refresh Interval, as a time duration phrase like "2 hours 30 minutes". A number with no time units will be interpreted as whole seconds. */
		refresh_interval?: string | null;
		folder?: LookerFolderBaseInput;
		/** Dashboard Title */
		title?: string | null;
		/** Id of User */
		user_id?: string | null;
		/** Content Metadata Slug */
		slug?: string | null;
		/** The preferred route for viewing this dashboard (ie: dashboards or dashboards-next) */
		preferred_viewer?: string | null;
		certification_metadata?: LookerCertificationInput;
		/** Enables alerts to keep in sync with dashboard filter changes */
		alert_sync_with_dashboard_filter_enabled?: boolean;
		/** Whether chat is enabled for this dashboard */
		chat_enabled?: boolean;
		/** Background color */
		background_color?: string | null;
		/** Enables crossfiltering in dashboards - only available in dashboards-next (beta) */
		crossfilter_enabled?: boolean;
		/** Whether or not a dashboard is 'soft' deleted. */
		deleted?: boolean;
		/** Allow visualizations to be viewed in full screen mode */
		enable_viz_full_screen?: boolean;
		/** Sets the default state of the filters bar to collapsed or open */
		filters_bar_collapsed?: boolean;
		/** Sets the default state of the filters location to top(true) or right(false) */
		filters_location_top?: boolean;
		/** configuration option that governs how dashboard loading will happen. */
		load_configuration?: string | null;
		/** Links this dashboard to a particular LookML dashboard such that calling a **sync** operation on that LookML dashboard will update this dashboard to match. */
		lookml_link_id?: string | null;
		/** Show filters bar. **Security Note:** This property only affects the *cosmetic* appearance of the dashboard, not a user's ability to access data. Hiding the filters bar does **NOT** prevent users from changing filters by other means. For information on how to set up secure data access control… */
		show_filters_bar?: boolean | null;
		/** Show title */
		show_title?: boolean | null;
		/** Id of folder */
		folder_id?: string | null;
		/** Color of text on text tiles */
		text_tile_text_color?: string | null;
		/** Tile background color */
		tile_background_color?: string | null;
		/** Tile text color */
		tile_text_color?: string | null;
		/** Title color */
		title_color?: string | null;
		appearance?: LookerDashboardAppearanceInput;
		/** The layout granularity to apply to this dashboard (ie: default or granular) */
		layout_granularity?: string | null;
		/** Whether to preserve the desktop layout on mobile viewports. i.e. don't force a single column layout on mobile. */
		preserve_desktop_layout?: boolean;
		/** Dashboard style. Allowed values are "classic", "modern" */
		style?: string | null;
		download_settings?: LookerDashboardDownloadSettingsInput;
	};
	'dataActions.create': {
		/** The JSON describing the data action. This JSON should be considered opaque and should be passed through unmodified from the query result it came from. */
		action?: { [key: string]: LookerJsonValue } | null;
		/** User input for any form values the data action might use. */
		form_values?: { [key: string]: string } | null;
	};
	'dataActions.form.create': Record<string, never>;
	'datagroups.get': {
		/** ID of datagroup. */
		datagroup_id: string;
	};
	'datagroups.list': Record<string, never>;
	'datagroups.update': {
		/** ID of datagroup. */
		datagroup_id: string;
		/** UNIX timestamp before which cache entries are considered stale. Cannot be in the future. */
		stale_before?: number | null;
		/** UNIX timestamp at which this entry became triggered. Cannot be in the future. */
		triggered_at?: number | null;
	};
	'derivedTable.graphModel.get': {
		/** The name of the Lookml model. */
		model: string;
		/** The format of the graph. Valid values are [dot]. Default is `dot` */
		format?: string;
		/** Color denoting the build status of the graph. Grey = not built, green = built, yellow = building, red = error. */
		color?: string;
	};
	'derivedTable.graphView.get': {
		/** The derived table's view name. */
		view: string;
		/** The models where this derived table is defined. */
		models?: string;
		/** The model directory to look in, either `dev` or `production`. */
		workspace?: string;
	};
	'derivedTable.start.get': {
		/** The model of the PDT to start building. */
		model_name: string;
		/** The view name of the PDT to start building. */
		view_name: string;
		/** Force rebuild of required dependent PDTs, even if they are already materialized. */
		force_rebuild?: string;
		/** Force involved incremental PDTs to fully re-materialize. */
		force_full_incremental?: string;
		/** Workspace in which to materialize selected PDT ('dev' or default 'production'). */
		workspace?: string;
		/** The source of this request. */
		source?: string;
	};
	'derivedTable.status.get': {
		/** The materialization id to check status for. */
		materialization_id: string;
	};
	'derivedTable.stop.get': {
		/** The materialization id to stop. */
		materialization_id: string;
		/** The source of this request. */
		source?: string;
	};
	'dialectInfo.list': {
		/** Requested fields. */
		fields?: string;
	};
	'digestEmailSend.create': Record<string, never>;
	'digestEmailsEnabled.get': Record<string, never>;
	'digestEmailsEnabled.update': {
		/** Whether or not digest emails are enabled */
		is_enabled?: boolean;
	};
	'embed.cookielessSession.delete': {
		/** Embed session reference token */
		session_reference_token: string;
	};
	'embed.cookielessSessionAcquire.create': {
		/** Number of seconds the signed embed session will be valid after the embed session is started. Defaults to 300 seconds. Maximum session length accepted is 2592000 seconds (30 days). */
		session_length?: number | null;
		/** When true, the embed session will purge any residual Looker login state (such as in browser cookies) before creating a new login state with the given embed user info. Defaults to true. */
		force_logout_login?: boolean;
		/** A value from an external system that uniquely identifies the embed user. Since the user_ids of Looker embed users may change with every embed session, external_user_id provides a way to assign a known, stable user identifier across multiple embed sessions. When the same external user id value is… */
		external_user_id?: string | null;
		/** First name of the embed user. Defaults to 'Embed' if not specified */
		first_name?: string | null;
		/** Last name of the embed user. Defaults to 'User' if not specified */
		last_name?: string | null;
		/** Sets the user timezone for the embed user session, if the User Specific Timezones setting is enabled in the Looker admin settings. A value of `null` forces the embed user to use the Looker Application Default Timezone. You MUST omit this property from the request if the User Specific Timezones… */
		user_timezone?: string | null;
		/** List of Looker permission names to grant to the embed user. Requested permissions will be filtered to permissions allowed for embed sessions. */
		permissions?: Array<string> | null;
		/** List of model names that the embed user may access */
		models?: Array<string> | null;
		/** List of Looker group ids in which to enroll the embed user */
		group_ids?: Array<string> | null;
		/** A unique value identifying an embed-exclusive group. Multiple embed users using the same `external_group_id` value will be able to share Looker content with each other. Content and embed users associated with the `external_group_id` will not be accessible to normal Looker users or embed users… */
		external_group_id?: string | null;
		/** A dictionary of name-value pairs associating a Looker user attribute name with a value. */
		user_attributes?: { [key: string]: LookerJsonValue } | null;
		/** The domain of the server embedding the Looker IFRAME. This is an alternative to specifying the domain in the embedded domain allow list in the Looker embed admin page. */
		embed_domain?: string | null;
		/** Token referencing the embed session and is used to generate new authentication, navigation and api tokens. */
		session_reference_token?: string | null;
	};
	'embed.cookielessSessionGenerateTokens.update': {
		/** Token referencing the embed session and is used to generate new authentication, navigation and api tokens. */
		session_reference_token: string;
		/** Token used to load and navigate between Looker pages. */
		navigation_token?: string | null;
		/** Token to used to call Looker APIs. */
		api_token?: string | null;
	};
	'embed.sso.validate': {
		/** URL to validate */
		url?: string;
	};
	'embed.ssoUrl.create': {
		/** The complete URL of the Looker UI page to display in the embed context. For example, to display the dashboard with id 34, `target_url` would look like: `https://mycompany.looker.com:9999/dashboards/34`. `target_uri` MUST contain a scheme (HTTPS), domain name, and URL path. Port must be included… */
		target_url: string;
		/** Number of seconds the signed embed session will be valid after the embed session is started. Defaults to 300 seconds. Maximum session length accepted is 2592000 seconds (30 days). */
		session_length?: number | null;
		/** When true, the embed session will purge any residual Looker login state (such as in browser cookies) before creating a new login state with the given embed user info. Defaults to true. */
		force_logout_login?: boolean;
		/** A value from an external system that uniquely identifies the embed user. Since the user_ids of Looker embed users may change with every embed session, external_user_id provides a way to assign a known, stable user identifier across multiple embed sessions. When the same external user id value is… */
		external_user_id?: string | null;
		/** First name of the embed user. Defaults to 'Embed' if not specified */
		first_name?: string | null;
		/** Last name of the embed user. Defaults to 'User' if not specified */
		last_name?: string | null;
		/** Sets the user timezone for the embed user session, if the User Specific Timezones setting is enabled in the Looker admin settings. A value of `null` forces the embed user to use the Looker Application Default Timezone. You MUST omit this property from the request if the User Specific Timezones… */
		user_timezone?: string | null;
		/** List of Looker permission names to grant to the embed user. Requested permissions will be filtered to permissions allowed for embed sessions. */
		permissions?: Array<string> | null;
		/** List of model names that the embed user may access */
		models?: Array<string> | null;
		/** List of Looker group ids in which to enroll the embed user */
		group_ids?: Array<string> | null;
		/** A unique value identifying an embed-exclusive group. Multiple embed users using the same `external_group_id` value will be able to share Looker content with each other. Content and embed users associated with the `external_group_id` will not be accessible to normal Looker users or embed users… */
		external_group_id?: string | null;
		/** A dictionary of name-value pairs associating a Looker user attribute name with a value. */
		user_attributes?: { [key: string]: LookerJsonValue } | null;
		/** Id of the embed secret to use to sign this SSO url. If specified, the value must be an id of a valid (active) secret defined in the Looker instance. If not specified, the URL will be signed with the newest active embed secret defined in the Looker instance. */
		secret_id?: string | null;
		/** Optional. URL of the domain hosting the signed embed URL. If provided and valid, the embed_domain will be added to the embed domain allowlist if it is not currently in the list */
		embed_domain?: string | null;
	};
	'embed.tokenUrlMe.create': {
		/** The complete URL of the Looker UI page to display in the embed context. For example, to display the dashboard with id 34, `target_url` would look like: `https://mycompany.looker.com:9999/dashboards/34`. `target_uri` MUST contain a scheme (HTTPS), domain name, and URL path. Port must be included… */
		target_url: string;
		/** Number of seconds the signed embed session will be valid after the embed session is started. Defaults to 300 seconds. Maximum session length accepted is 2592000 seconds (30 days). */
		session_length?: number | null;
		/** When true, the embed session will purge any residual Looker login state (such as in browser cookies) before creating a new login state with the given embed user info. Defaults to true. */
		force_logout_login?: boolean;
	};
	'embedConfig.secrets.create': {
		/** Signing algorithm to use with this secret. Either `hmac/sha-256`(default) or `hmac/sha-1` */
		algorithm?: string | null;
		/** Is this secret currently enabled */
		enabled?: boolean;
		/** Field to distinguish between SSO secrets and JWT secrets Valid values are: "SSO", "JWT". */
		secret_type?: 'SSO' | 'JWT';
	};
	'embedConfig.secrets.delete': {
		/** Id of Embed Secret */
		embed_secret_id: string;
	};
	'externalOauthApplications.create': {
		/** The name of this application. For Snowflake connections, this should be the name of the host database. */
		name?: string;
		/** The OAuth Client ID for this application */
		client_id?: string;
		/** (Write-Only) The OAuth Client Secret for this application */
		client_secret?: string;
		/** The OAuth Tenant ID for this application */
		tenant_id?: string | null;
		/** The database dialect for this application. */
		dialect_name?: string | null;
		/** The OAuth provider for this application (e.g., 'entra'). Null for standard dialect OAuth. */
		provider?: string | null;
		/** Space-delimited OAuth scopes to request when authorizing users. Required when provider is 'entra': the Snowflake resource application's scope, e.g. 'api://<application-id-uri>/session:role-any' (offline_access is added automatically). */
		scopes?: string | null;
		/** Whether this application supports bi-directional data access. */
		bi_directional_data_access?: boolean | null;
	};
	'externalOauthApplications.delete': {
		/** The client ID of the OAuth App to delete */
		client_id: string;
	};
	'externalOauthApplications.list': {
		/** Application name */
		name?: string;
		/** Application Client ID */
		client_id?: string;
	};
	'externalOauthApplications.update': {
		/** The client ID of the OAuth App to update */
		client_id: string;
		/** The name of this application. For Snowflake connections, this should be the name of the host database. */
		name?: string;
		/** (Write-Only) The OAuth Client Secret for this application */
		client_secret?: string;
		/** The OAuth Tenant ID for this application */
		tenant_id?: string | null;
		/** The database dialect for this application. */
		dialect_name?: string | null;
		/** The OAuth provider for this application (e.g., 'entra'). Null for standard dialect OAuth. */
		provider?: string | null;
		/** Space-delimited OAuth scopes to request when authorizing users. Required when provider is 'entra': the Snowflake resource application's scope, e.g. 'api://<application-id-uri>/session:role-any' (offline_access is added automatically). */
		scopes?: string | null;
		/** Whether this application supports bi-directional data access. */
		bi_directional_data_access?: boolean | null;
	};
	'externalOauthApplications.userState.create': {
		user_id: string;
		oauth_application_id: string;
		access_token: string;
		access_token_expires_at: string;
		refresh_token?: string | null;
		refresh_token_expires_at?: string | null;
	};
	'fetchAndParseSamlIdpMetadata.create': {
		body: string;
	};
	'folders.ancestors.list': {
		/** Id of folder */
		folder_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'folders.children.list': {
		/** Id of folder */
		folder_id: string;
		/** Requested fields. */
		fields?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
	};
	'folders.children.search': {
		/** Id of folder */
		folder_id: string;
		/** Requested fields. */
		fields?: string;
		/** Fields to sort by. */
		sorts?: string;
		/** Match folder name. */
		name?: string;
	};
	'folders.create': {
		/** Unique Name */
		name: string;
		/** Id of Parent. If the parent id is null, this is a root-level entry */
		parent_id: string;
	};
	'folders.dashboards.list': {
		/** Id of folder */
		folder_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'folders.delete': {
		/** Id of folder */
		folder_id: string;
	};
	'folders.get': {
		/** Id of folder */
		folder_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'folders.list': {
		/** Requested fields. */
		fields?: string;
	};
	'folders.looks.list': {
		/** Id of folder */
		folder_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'folders.parent.get': {
		/** Id of folder */
		folder_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'folders.search': {
		/** Requested fields. */
		fields?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Match Space title. */
		name?: string;
		/** Match Space id */
		id?: string;
		/** Filter on a children of a particular folder. */
		parent_id?: string;
		/** Filter on folder created by a particular user. */
		creator_id?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Match is shared root */
		is_shared_root?: boolean;
		/** Match is users root */
		is_users_root?: boolean;
	};
	'folders.update': {
		/** Id of folder */
		folder_id: string;
		/** Unique Name */
		name?: string;
		/** Id of Parent. If the parent id is null, this is a root-level entry */
		parent_id?: string;
	};
	'goldenQueries.create': {
		/** Variations of the golden question text */
		questions?: Array<string>;
		/** The Explore URL representing the answer to the question */
		answer?: string;
	};
	'goldenQueries.delete': {
		/** Golden Query ID */
		golden_query_id: number;
	};
	'goldenQueries.update': {
		/** Golden Query ID */
		golden_query_id: number;
		/** Variations of the golden question text */
		questions?: Array<string>;
		/** The Explore URL representing the answer to the question */
		answer?: string;
	};
	'groups.attributeValues.delete': {
		/** Id of group */
		group_id: string;
		/** Id of user attribute */
		user_attribute_id: string;
	};
	'groups.attributeValues.update': {
		/** Id of group */
		group_id: string;
		/** Id of user attribute */
		user_attribute_id: string;
	};
	'groups.create': {
		/** Requested fields. */
		fields?: string;
		/** Group can be used in content access controls */
		can_add_to_content_metadata?: boolean;
		/** Name of group */
		name?: string | null;
	};
	'groups.delete': {
		/** Id of group */
		group_id: string;
	};
	'groups.get': {
		/** Id of group */
		group_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'groups.groups.create': {
		/** Id of group */
		group_id: string;
	};
	'groups.groups.delete': {
		/** Id of group */
		group_id: string;
		/** Id of group to delete */
		deleting_group_id: string;
	};
	'groups.groups.list': {
		/** Id of group */
		group_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'groups.list': {
		/** Requested fields. */
		fields?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Optional of ids to get specific groups. */
		ids?: Array<string>;
		/** Id of content metadata to which groups must have access. */
		content_metadata_id?: string;
		/** Select only groups that either can/cannot be given access to content. */
		can_add_to_content_metadata?: boolean;
	};
	'groups.search': {
		/** Requested fields. */
		fields?: string;
		/** Number of results to return (used with `offset`). */
		limit?: number;
		/** Number of results to skip before returning any (used with `limit`). */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Match group id. */
		id?: string;
		/** Match group name. */
		name?: string;
		/** Match group external_group_id. */
		external_group_id?: string;
		/** Match group externally_managed. */
		externally_managed?: boolean;
		/** Match group externally_orphaned. */
		externally_orphaned?: boolean;
	};
	'groups.searchWithHierarchy.search': {
		/** Requested fields. */
		fields?: string;
		/** Number of results to return (used with `offset`). */
		limit?: number;
		/** Number of results to skip before returning any (used with `limit`). */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Match group id. */
		id?: string;
		/** Match group name. */
		name?: string;
		/** Match group external_group_id. */
		external_group_id?: string;
		/** Match group externally_managed. */
		externally_managed?: boolean;
		/** Match group externally_orphaned. */
		externally_orphaned?: boolean;
	};
	'groups.searchWithRoles.search': {
		/** Requested fields. */
		fields?: string;
		/** Number of results to return (used with `offset`). */
		limit?: number;
		/** Number of results to skip before returning any (used with `limit`). */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Match group id. */
		id?: string;
		/** Match group name. */
		name?: string;
		/** Match group external_group_id. */
		external_group_id?: string;
		/** Match group externally_managed. */
		externally_managed?: boolean;
		/** Match group externally_orphaned. */
		externally_orphaned?: boolean;
	};
	'groups.update': {
		/** Id of group */
		group_id: string;
		/** Requested fields. */
		fields?: string;
		/** Group can be used in content access controls */
		can_add_to_content_metadata?: boolean;
		/** Name of group */
		name?: string | null;
	};
	'groups.users.create': {
		/** Id of group */
		group_id: string;
	};
	'groups.users.delete': {
		/** Id of group */
		group_id: string;
		/** Id of user to remove from group */
		user_id: string;
	};
	'groups.users.list': {
		/** Id of group */
		group_id: string;
		/** Requested fields. */
		fields?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
	};
	'integrationHubs.acceptLegalAgreement.create': {
		/** Id of integration_hub */
		integration_hub_id: string;
	};
	'integrationHubs.create': {
		/** Requested fields. */
		fields?: string;
		/** URL of the hub. */
		url?: string;
		/** (Write-Only) An authorization key that will be sent to the integration hub on every request. */
		authorization_token?: string | null;
	};
	'integrationHubs.delete': {
		/** Id of integration_hub */
		integration_hub_id: string;
	};
	'integrationHubs.get': {
		/** Id of integration_hub */
		integration_hub_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'integrationHubs.health.get': {
		/** Id of integration_hub */
		integration_hub_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'integrationHubs.list': {
		/** Requested fields. */
		fields?: string;
	};
	'integrationHubs.update': {
		/** Id of integration_hub */
		integration_hub_id: string;
		/** Requested fields. */
		fields?: string;
		/** URL of the hub. */
		url?: string;
		/** (Write-Only) An authorization key that will be sent to the integration hub on every request. */
		authorization_token?: string | null;
	};
	'integrations.form.create': {
		/** Id of integration */
		integration_id: string;
	};
	'integrations.get': {
		/** Id of integration */
		integration_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'integrations.list': {
		/** Requested fields. */
		fields?: string;
		/** Filter to a specific provider */
		integration_hub_id?: string;
	};
	'integrations.test.create': {
		/** Id of integration */
		integration_id: string;
	};
	'integrations.update': {
		/** Id of integration */
		integration_id: string;
		/** Requested fields. */
		fields?: string;
		/** Whether the integration is available to users. */
		enabled?: boolean;
		/** Array of params for the integration. */
		params?: Array<LookerIntegrationParamInput>;
		/** Whether the integration is available to users. */
		installed_delegate_oauth_targets?: Array<string>;
	};
	'internal.kdaAnalyze.run': {
		data_source: LookerKdaDataSourceInput;
		/** The LookML measure to analyze (e.g., 'orders.total_revenue'). */
		contribution_metric: string | null;
		/** List of LookML dimensions to analyze as drivers. Max 6 dimensions allowed. */
		dimensions: Array<string> | null;
		/** Optional Looker-syntax filters to scope the entire dataset (e.g., {'users.country': 'India'}). */
		base_filters?: { [key: string]: string } | null;
		/** Defines the EXPECTED, PAST, or NORMAL group (State A). For time KDA, put the past date filter here (e.g., {'orders.created_date': 'last week'}). For cohort KDA, put the baseline segment here (e.g., {'users.status': 'Active'}). */
		baseline_filters?: { [key: string]: string } | null;
		/** Defines the ANOMALOUS, CURRENT, or COMPARISON group (State B). For time KDA, put the current date here. For 'Rest of Population' cohort comparisons, use a minus sign to negate the baseline (e.g., {'users.status': '-Active'}). */
		breach_filters?: { [key: string]: string } | null;
	};
	'internalHelpResources.update': {
		/** If true and internal help resources content is not blank then the link for internal help resources will be shown in the help menu and the content displayed within Looker */
		enabled?: boolean;
	};
	'internalHelpResourcesContent.get': Record<string, never>;
	'internalHelpResourcesContent.update': {
		/** Text to display in the help menu item which will display the internal help resources */
		organization_name?: string | null;
		/** Content to be displayed in the internal help resources page/modal */
		markdown_content?: string | null;
	};
	'internalHelpResourcesEnabled.get': Record<string, never>;
	'ldapConfig.get': Record<string, never>;
	'ldapConfig.testAuth.update': {
		/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
		alternate_email_login_allowed?: boolean;
		/** (Write-Only) Password for the LDAP account used to access the LDAP server */
		auth_password?: string | null;
		/** Users will not be allowed to login at all unless a role for them is found in LDAP if set to true */
		auth_requires_role?: boolean;
		/** Distinguished name of LDAP account used to access the LDAP server */
		auth_username?: string | null;
		/** LDAP server hostname */
		connection_host?: string | null;
		/** LDAP host port */
		connection_port?: string | null;
		/** Use Transport Layer Security */
		connection_tls?: boolean;
		/** Do not verify peer when using TLS */
		connection_tls_no_verify?: boolean;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via LDAP */
		default_new_user_group_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via LDAP */
		default_new_user_role_ids?: Array<string> | null;
		/** Enable/Disable LDAP authentication for the server */
		enabled?: boolean;
		/** Don't attempt to do LDAP search result paging (RFC 2696) even if the LDAP server claims to support it. */
		force_no_page?: boolean;
		/** Base dn for finding groups in LDAP searches */
		groups_base_dn?: string | null;
		/** Identifier for a strategy for how Looker will search for groups in the LDAP server */
		groups_finder_type?: string | null;
		/** LDAP Group attribute that signifies the members of the groups. Most commonly 'member' */
		groups_member_attribute?: string | null;
		/** Optional comma-separated list of supported LDAP objectclass for groups when doing groups searches */
		groups_objectclasses?: string | null;
		/** LDAP Group attribute that signifies the user in a group. Most commonly 'dn' */
		groups_user_attribute?: string | null;
		/** (Read/Write) Array of mappings between LDAP Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerLDAPGroupWriteInput> | null;
		/** Merge first-time ldap login to existing user account by email addresses. When a user logs in for the first time via ldap this option will connect this user into their existing account by finding the account with a matching email address. Otherwise a new user account will be created for the user. */
		merge_new_users_by_email?: boolean;
		/** Set user roles in Looker based on groups from LDAP */
		set_roles_from_groups?: boolean;
		/** (Write-Only) Test LDAP user password. For ldap tests only. */
		test_ldap_password?: string | null;
		/** (Write-Only) Test LDAP user login id. For ldap tests only. */
		test_ldap_user?: string | null;
		/** Name of user record attributes used to indicate email address field */
		user_attribute_map_email?: string | null;
		/** Name of user record attributes used to indicate first name */
		user_attribute_map_first_name?: string | null;
		/** Name of user record attributes used to indicate last name */
		user_attribute_map_last_name?: string | null;
		/** Name of user record attributes used to indicate unique record id */
		user_attribute_map_ldap_id?: string | null;
		/** (Read/Write) Array of mappings between LDAP User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerLDAPUserAttributeWriteInput> | null;
		/** Distinguished name of LDAP node used as the base for user searches */
		user_bind_base_dn?: string | null;
		/** (Optional) Custom RFC-2254 filter clause for use in finding user during login. Combined via 'and' with the other generated filter clauses. */
		user_custom_filter?: string | null;
		/** Name(s) of user record attributes used for matching user login id (comma separated list) */
		user_id_attribute_names?: string | null;
		/** (Optional) Name of user record objectclass used for finding user during login id */
		user_objectclass?: string | null;
		/** Allow LDAP auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** LDAP auth'd users will be able to inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to LDAP auth'd users. */
		allow_direct_roles?: boolean;
	};
	'ldapConfig.testConnection.update': {
		/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
		alternate_email_login_allowed?: boolean;
		/** (Write-Only) Password for the LDAP account used to access the LDAP server */
		auth_password?: string | null;
		/** Users will not be allowed to login at all unless a role for them is found in LDAP if set to true */
		auth_requires_role?: boolean;
		/** Distinguished name of LDAP account used to access the LDAP server */
		auth_username?: string | null;
		/** LDAP server hostname */
		connection_host?: string | null;
		/** LDAP host port */
		connection_port?: string | null;
		/** Use Transport Layer Security */
		connection_tls?: boolean;
		/** Do not verify peer when using TLS */
		connection_tls_no_verify?: boolean;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via LDAP */
		default_new_user_group_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via LDAP */
		default_new_user_role_ids?: Array<string> | null;
		/** Enable/Disable LDAP authentication for the server */
		enabled?: boolean;
		/** Don't attempt to do LDAP search result paging (RFC 2696) even if the LDAP server claims to support it. */
		force_no_page?: boolean;
		/** Base dn for finding groups in LDAP searches */
		groups_base_dn?: string | null;
		/** Identifier for a strategy for how Looker will search for groups in the LDAP server */
		groups_finder_type?: string | null;
		/** LDAP Group attribute that signifies the members of the groups. Most commonly 'member' */
		groups_member_attribute?: string | null;
		/** Optional comma-separated list of supported LDAP objectclass for groups when doing groups searches */
		groups_objectclasses?: string | null;
		/** LDAP Group attribute that signifies the user in a group. Most commonly 'dn' */
		groups_user_attribute?: string | null;
		/** (Read/Write) Array of mappings between LDAP Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerLDAPGroupWriteInput> | null;
		/** Merge first-time ldap login to existing user account by email addresses. When a user logs in for the first time via ldap this option will connect this user into their existing account by finding the account with a matching email address. Otherwise a new user account will be created for the user. */
		merge_new_users_by_email?: boolean;
		/** Set user roles in Looker based on groups from LDAP */
		set_roles_from_groups?: boolean;
		/** (Write-Only) Test LDAP user password. For ldap tests only. */
		test_ldap_password?: string | null;
		/** (Write-Only) Test LDAP user login id. For ldap tests only. */
		test_ldap_user?: string | null;
		/** Name of user record attributes used to indicate email address field */
		user_attribute_map_email?: string | null;
		/** Name of user record attributes used to indicate first name */
		user_attribute_map_first_name?: string | null;
		/** Name of user record attributes used to indicate last name */
		user_attribute_map_last_name?: string | null;
		/** Name of user record attributes used to indicate unique record id */
		user_attribute_map_ldap_id?: string | null;
		/** (Read/Write) Array of mappings between LDAP User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerLDAPUserAttributeWriteInput> | null;
		/** Distinguished name of LDAP node used as the base for user searches */
		user_bind_base_dn?: string | null;
		/** (Optional) Custom RFC-2254 filter clause for use in finding user during login. Combined via 'and' with the other generated filter clauses. */
		user_custom_filter?: string | null;
		/** Name(s) of user record attributes used for matching user login id (comma separated list) */
		user_id_attribute_names?: string | null;
		/** (Optional) Name of user record objectclass used for finding user during login id */
		user_objectclass?: string | null;
		/** Allow LDAP auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** LDAP auth'd users will be able to inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to LDAP auth'd users. */
		allow_direct_roles?: boolean;
	};
	'ldapConfig.testUserAuth.update': {
		/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
		alternate_email_login_allowed?: boolean;
		/** (Write-Only) Password for the LDAP account used to access the LDAP server */
		auth_password?: string | null;
		/** Users will not be allowed to login at all unless a role for them is found in LDAP if set to true */
		auth_requires_role?: boolean;
		/** Distinguished name of LDAP account used to access the LDAP server */
		auth_username?: string | null;
		/** LDAP server hostname */
		connection_host?: string | null;
		/** LDAP host port */
		connection_port?: string | null;
		/** Use Transport Layer Security */
		connection_tls?: boolean;
		/** Do not verify peer when using TLS */
		connection_tls_no_verify?: boolean;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via LDAP */
		default_new_user_group_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via LDAP */
		default_new_user_role_ids?: Array<string> | null;
		/** Enable/Disable LDAP authentication for the server */
		enabled?: boolean;
		/** Don't attempt to do LDAP search result paging (RFC 2696) even if the LDAP server claims to support it. */
		force_no_page?: boolean;
		/** Base dn for finding groups in LDAP searches */
		groups_base_dn?: string | null;
		/** Identifier for a strategy for how Looker will search for groups in the LDAP server */
		groups_finder_type?: string | null;
		/** LDAP Group attribute that signifies the members of the groups. Most commonly 'member' */
		groups_member_attribute?: string | null;
		/** Optional comma-separated list of supported LDAP objectclass for groups when doing groups searches */
		groups_objectclasses?: string | null;
		/** LDAP Group attribute that signifies the user in a group. Most commonly 'dn' */
		groups_user_attribute?: string | null;
		/** (Read/Write) Array of mappings between LDAP Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerLDAPGroupWriteInput> | null;
		/** Merge first-time ldap login to existing user account by email addresses. When a user logs in for the first time via ldap this option will connect this user into their existing account by finding the account with a matching email address. Otherwise a new user account will be created for the user. */
		merge_new_users_by_email?: boolean;
		/** Set user roles in Looker based on groups from LDAP */
		set_roles_from_groups?: boolean;
		/** (Write-Only) Test LDAP user password. For ldap tests only. */
		test_ldap_password?: string | null;
		/** (Write-Only) Test LDAP user login id. For ldap tests only. */
		test_ldap_user?: string | null;
		/** Name of user record attributes used to indicate email address field */
		user_attribute_map_email?: string | null;
		/** Name of user record attributes used to indicate first name */
		user_attribute_map_first_name?: string | null;
		/** Name of user record attributes used to indicate last name */
		user_attribute_map_last_name?: string | null;
		/** Name of user record attributes used to indicate unique record id */
		user_attribute_map_ldap_id?: string | null;
		/** (Read/Write) Array of mappings between LDAP User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerLDAPUserAttributeWriteInput> | null;
		/** Distinguished name of LDAP node used as the base for user searches */
		user_bind_base_dn?: string | null;
		/** (Optional) Custom RFC-2254 filter clause for use in finding user during login. Combined via 'and' with the other generated filter clauses. */
		user_custom_filter?: string | null;
		/** Name(s) of user record attributes used for matching user login id (comma separated list) */
		user_id_attribute_names?: string | null;
		/** (Optional) Name of user record objectclass used for finding user during login id */
		user_objectclass?: string | null;
		/** Allow LDAP auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** LDAP auth'd users will be able to inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to LDAP auth'd users. */
		allow_direct_roles?: boolean;
	};
	'ldapConfig.testUserInfo.update': {
		/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
		alternate_email_login_allowed?: boolean;
		/** (Write-Only) Password for the LDAP account used to access the LDAP server */
		auth_password?: string | null;
		/** Users will not be allowed to login at all unless a role for them is found in LDAP if set to true */
		auth_requires_role?: boolean;
		/** Distinguished name of LDAP account used to access the LDAP server */
		auth_username?: string | null;
		/** LDAP server hostname */
		connection_host?: string | null;
		/** LDAP host port */
		connection_port?: string | null;
		/** Use Transport Layer Security */
		connection_tls?: boolean;
		/** Do not verify peer when using TLS */
		connection_tls_no_verify?: boolean;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via LDAP */
		default_new_user_group_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via LDAP */
		default_new_user_role_ids?: Array<string> | null;
		/** Enable/Disable LDAP authentication for the server */
		enabled?: boolean;
		/** Don't attempt to do LDAP search result paging (RFC 2696) even if the LDAP server claims to support it. */
		force_no_page?: boolean;
		/** Base dn for finding groups in LDAP searches */
		groups_base_dn?: string | null;
		/** Identifier for a strategy for how Looker will search for groups in the LDAP server */
		groups_finder_type?: string | null;
		/** LDAP Group attribute that signifies the members of the groups. Most commonly 'member' */
		groups_member_attribute?: string | null;
		/** Optional comma-separated list of supported LDAP objectclass for groups when doing groups searches */
		groups_objectclasses?: string | null;
		/** LDAP Group attribute that signifies the user in a group. Most commonly 'dn' */
		groups_user_attribute?: string | null;
		/** (Read/Write) Array of mappings between LDAP Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerLDAPGroupWriteInput> | null;
		/** Merge first-time ldap login to existing user account by email addresses. When a user logs in for the first time via ldap this option will connect this user into their existing account by finding the account with a matching email address. Otherwise a new user account will be created for the user. */
		merge_new_users_by_email?: boolean;
		/** Set user roles in Looker based on groups from LDAP */
		set_roles_from_groups?: boolean;
		/** (Write-Only) Test LDAP user password. For ldap tests only. */
		test_ldap_password?: string | null;
		/** (Write-Only) Test LDAP user login id. For ldap tests only. */
		test_ldap_user?: string | null;
		/** Name of user record attributes used to indicate email address field */
		user_attribute_map_email?: string | null;
		/** Name of user record attributes used to indicate first name */
		user_attribute_map_first_name?: string | null;
		/** Name of user record attributes used to indicate last name */
		user_attribute_map_last_name?: string | null;
		/** Name of user record attributes used to indicate unique record id */
		user_attribute_map_ldap_id?: string | null;
		/** (Read/Write) Array of mappings between LDAP User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerLDAPUserAttributeWriteInput> | null;
		/** Distinguished name of LDAP node used as the base for user searches */
		user_bind_base_dn?: string | null;
		/** (Optional) Custom RFC-2254 filter clause for use in finding user during login. Combined via 'and' with the other generated filter clauses. */
		user_custom_filter?: string | null;
		/** Name(s) of user record attributes used for matching user login id (comma separated list) */
		user_id_attribute_names?: string | null;
		/** (Optional) Name of user record objectclass used for finding user during login id */
		user_objectclass?: string | null;
		/** Allow LDAP auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** LDAP auth'd users will be able to inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to LDAP auth'd users. */
		allow_direct_roles?: boolean;
	};
	'ldapConfig.update': {
		/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
		alternate_email_login_allowed?: boolean;
		/** (Write-Only) Password for the LDAP account used to access the LDAP server */
		auth_password?: string | null;
		/** Users will not be allowed to login at all unless a role for them is found in LDAP if set to true */
		auth_requires_role?: boolean;
		/** Distinguished name of LDAP account used to access the LDAP server */
		auth_username?: string | null;
		/** LDAP server hostname */
		connection_host?: string | null;
		/** LDAP host port */
		connection_port?: string | null;
		/** Use Transport Layer Security */
		connection_tls?: boolean;
		/** Do not verify peer when using TLS */
		connection_tls_no_verify?: boolean;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via LDAP */
		default_new_user_group_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via LDAP */
		default_new_user_role_ids?: Array<string> | null;
		/** Enable/Disable LDAP authentication for the server */
		enabled?: boolean;
		/** Don't attempt to do LDAP search result paging (RFC 2696) even if the LDAP server claims to support it. */
		force_no_page?: boolean;
		/** Base dn for finding groups in LDAP searches */
		groups_base_dn?: string | null;
		/** Identifier for a strategy for how Looker will search for groups in the LDAP server */
		groups_finder_type?: string | null;
		/** LDAP Group attribute that signifies the members of the groups. Most commonly 'member' */
		groups_member_attribute?: string | null;
		/** Optional comma-separated list of supported LDAP objectclass for groups when doing groups searches */
		groups_objectclasses?: string | null;
		/** LDAP Group attribute that signifies the user in a group. Most commonly 'dn' */
		groups_user_attribute?: string | null;
		/** (Read/Write) Array of mappings between LDAP Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerLDAPGroupWriteInput> | null;
		/** Merge first-time ldap login to existing user account by email addresses. When a user logs in for the first time via ldap this option will connect this user into their existing account by finding the account with a matching email address. Otherwise a new user account will be created for the user. */
		merge_new_users_by_email?: boolean;
		/** Set user roles in Looker based on groups from LDAP */
		set_roles_from_groups?: boolean;
		/** (Write-Only) Test LDAP user password. For ldap tests only. */
		test_ldap_password?: string | null;
		/** (Write-Only) Test LDAP user login id. For ldap tests only. */
		test_ldap_user?: string | null;
		/** Name of user record attributes used to indicate email address field */
		user_attribute_map_email?: string | null;
		/** Name of user record attributes used to indicate first name */
		user_attribute_map_first_name?: string | null;
		/** Name of user record attributes used to indicate last name */
		user_attribute_map_last_name?: string | null;
		/** Name of user record attributes used to indicate unique record id */
		user_attribute_map_ldap_id?: string | null;
		/** (Read/Write) Array of mappings between LDAP User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerLDAPUserAttributeWriteInput> | null;
		/** Distinguished name of LDAP node used as the base for user searches */
		user_bind_base_dn?: string | null;
		/** (Optional) Custom RFC-2254 filter clause for use in finding user during login. Combined via 'and' with the other generated filter clauses. */
		user_custom_filter?: string | null;
		/** Name(s) of user record attributes used for matching user login id (comma separated list) */
		user_id_attribute_names?: string | null;
		/** (Optional) Name of user record objectclass used for finding user during login id */
		user_objectclass?: string | null;
		/** Allow LDAP auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** LDAP auth'd users will be able to inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to LDAP auth'd users. */
		allow_direct_roles?: boolean;
	};
	'legacyFeatures.get': {
		/** id of legacy feature */
		legacy_feature_id: string;
	};
	'legacyFeatures.list': Record<string, never>;
	'legacyFeatures.update': {
		/** id of legacy feature */
		legacy_feature_id: string;
		/** Whether this feature has been enabled by a user */
		enabled_locally?: boolean;
	};
	'locales.list': Record<string, never>;
	'login.create': {
		/** Id of user. */
		user_id: string;
	};
	'lookmlModels.create': {
		/** Array of names of connections this model is allowed to use */
		allowed_db_connection_names?: Array<string> | null;
		/** Name of the model. Also used as the unique identifier */
		name?: string | null;
		/** Name of project containing the model */
		project_name?: string | null;
		/** Is this model allowed to use all current and future connections */
		unlimited_db_connections?: boolean;
	};
	'lookmlModels.delete': {
		/** Name of lookml model. */
		lookml_model_name: string;
	};
	'lookmlModels.explores.get': {
		/** Name of lookml model. */
		lookml_model_name: string;
		/** Name of explore. */
		explore_name: string;
		/** Requested fields. */
		fields?: string;
		/** Whether response should include drill field metadata. */
		add_drills_metadata?: boolean;
	};
	'lookmlModels.get': {
		/** Name of lookml model. */
		lookml_model_name: string;
		/** Requested fields. */
		fields?: string;
	};
	'lookmlModels.list': {
		/** Requested fields. */
		fields?: string;
		/** Number of results to return. (can be used with offset) */
		limit?: number;
		/** Number of results to skip before returning any. (Defaults to 0 if not set when limit is used) */
		offset?: number;
		/** Whether or not to exclude models with no explores from the response (Defaults to false) */
		exclude_empty?: boolean;
		/** Whether or not to exclude hidden explores from the response (Defaults to false) */
		exclude_hidden?: boolean;
		/** Whether or not to include built-in models such as System Activity (Defaults to false) */
		include_internal?: boolean;
		/** Whether or not to include self service models (Defaults to false) */
		include_self_service?: boolean;
	};
	'lookmlModels.update': {
		/** Name of lookml model. */
		lookml_model_name: string;
		/** Array of names of connections this model is allowed to use */
		allowed_db_connection_names?: Array<string> | null;
		/** Name of the model. Also used as the unique identifier */
		name?: string | null;
		/** Name of project containing the model */
		project_name?: string | null;
		/** Is this model allowed to use all current and future connections */
		unlimited_db_connections?: boolean;
	};
	'looks.certification.update': {
		/** Look id to update certification. */
		look_id: string;
		/** Certification status: "certified" or "revoked" Valid values are: "certified", "revoked". */
		certification_status?: 'certified' | 'revoked' | null;
		/** Certification notes */
		notes?: string | null;
	};
	'looks.copy': {
		/** Look id to copy. */
		look_id: string;
		/** Folder id to copy to. */
		folder_id?: string;
	};
	'looks.create': {
		/** Requested fields. */
		fields?: string;
		/** Look Title */
		title?: string | null;
		/** User Id */
		user_id?: string | null;
		certification_metadata?: LookerCertificationInput;
		/** Whether or not a look is 'soft' deleted. */
		deleted?: boolean;
		/** Description */
		description?: string | null;
		/** auto-run query when Look viewed */
		is_run_on_load?: boolean;
		model?: LookerLookModelInput;
		/** Is Public */
		public?: boolean;
		/** Query Id */
		query_id?: string | null;
		folder?: LookerFolderBaseInput;
		/** Folder Id */
		folder_id?: string | null;
		query?: LookerQueryInput;
	};
	'looks.delete': {
		/** Id of look */
		look_id: string;
	};
	'looks.get': {
		/** Id of look */
		look_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'looks.list': {
		/** Requested fields. */
		fields?: string;
	};
	'looks.move': {
		/** Look id to move. */
		look_id: string;
		/** Folder id to move to. */
		folder_id: string;
	};
	'looks.run': {
		/** Id of look */
		look_id: string;
		/** Return JSON results. */
		result_format: 'json';
		/** Row limit (may override the limit in the saved query). */
		limit?: number;
		/** Apply model-specified formatting to each result. */
		apply_formatting?: boolean;
		/** Apply visualization options to results. */
		apply_vis?: boolean;
		/** Get results from cache if available. */
		cache?: boolean;
		/** Render width for image formats. */
		image_width?: number;
		/** Render height for image formats. */
		image_height?: number;
		/** Generate drill links (only applicable to 'json_detail' format. */
		generate_drill_links?: boolean;
		/** Force use of production models even if the user is in development mode. Note that this flag being false does not guarantee development models will be used. */
		force_production?: boolean;
		/** Retrieve any results from cache even if the results have expired. */
		cache_only?: boolean;
		/** Prefix to use for drill links (url encoded). */
		path_prefix?: string;
		/** Rebuild PDTS used in query. */
		rebuild_pdts?: boolean;
		/** Perform table calculations on query results */
		server_table_calcs?: boolean;
	};
	'looks.search': {
		/** Match look id. */
		id?: string;
		/** Match Look title. */
		title?: string;
		/** Match Look description. */
		description?: string;
		/** Select looks with a particular content favorite id */
		content_favorite_id?: string;
		/** Select looks in a particular folder. */
		folder_id?: string;
		/** Select looks created by a particular user. */
		user_id?: string;
		/** Select looks with particular view_count value */
		view_count?: string;
		/** Select soft-deleted looks */
		deleted?: boolean;
		/** Select looks that reference a particular query by query_id */
		query_id?: string;
		/** Exclude items that exist only in personal spaces other than the users */
		curate?: boolean;
		/** Select looks based on when they were last viewed */
		last_viewed_at?: string;
		/** Requested fields. */
		fields?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** One or more fields to sort results by. Sortable fields: [:title, :user_id, :id, :created_at, :space_id, :folder_id, :description, :updated_at, :last_updater_id, :view_count, :favorite_count, :content_favorite_id, :deleted, :deleted_at, :last_viewed_at, :last_accessed_at, :query_id,… */
		sorts?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
	};
	'looks.update': {
		/** Id of look */
		look_id: string;
		/** Requested fields. */
		fields?: string;
		/** Look Title */
		title?: string | null;
		/** User Id */
		user_id?: string | null;
		certification_metadata?: LookerCertificationInput;
		/** Whether or not a look is 'soft' deleted. */
		deleted?: boolean;
		/** Description */
		description?: string | null;
		/** auto-run query when Look viewed */
		is_run_on_load?: boolean;
		model?: LookerLookModelInput;
		/** Is Public */
		public?: boolean;
		/** Query Id */
		query_id?: string | null;
		folder?: LookerFolderBaseInput;
		/** Folder Id */
		folder_id?: string | null;
		query?: LookerQueryInput;
	};
	'mergeQueries.create': {
		/** Requested fields */
		fields?: string;
		/** Column Limit */
		column_limit?: string | null;
		/** Dynamic Fields */
		dynamic_fields?: string | null;
		/** Pivots */
		pivots?: Array<string> | null;
		/** Sorts */
		sorts?: Array<string> | null;
		/** Source Queries defining the results to be merged. */
		source_queries?: Array<LookerMergeQuerySourceQueryInput> | null;
		/** Total */
		total?: boolean;
		/** Limit */
		limit?: string | null;
		/** Visualization Config */
		vis_config?: { [key: string]: string } | null;
	};
	'mergeQueries.get': {
		/** Merge Query Id */
		merge_query_id: string;
		/** Requested fields */
		fields?: string;
	};
	'mobile.device.create': {
		/** Specifies the device token */
		device_token: string;
		/** Specifies type of device. Valid values are: "android", "ios". */
		device_type: 'android' | 'ios';
	};
	'mobile.device.delete': {
		/** Unique id of the device. */
		device_id: string;
	};
	'mobile.device.update': {
		/** Unique id of the device. */
		device_id: string;
	};
	'mobile.settings.get': Record<string, never>;
	'modelSets.create': {
		models?: Array<string> | null;
		/** Name of ModelSet */
		name?: string | null;
	};
	'modelSets.delete': {
		/** id of model set */
		model_set_id: string;
	};
	'modelSets.get': {
		/** Id of model set */
		model_set_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'modelSets.list': {
		/** Requested fields. */
		fields?: string;
	};
	'modelSets.search': {
		/** Requested fields. */
		fields?: string;
		/** Number of results to return (used with `offset`). */
		limit?: number;
		/** Number of results to skip before returning any (used with `limit`). */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Match model set id. */
		id?: string;
		/** Match model set name. */
		name?: string;
		/** Match model sets by all_access status. */
		all_access?: boolean;
		/** Match model sets by built_in status. */
		built_in?: boolean;
		/** Combine given search criteria in a boolean OR expression. */
		filter_or?: boolean;
		/** Matches model sets that contain all of the specified models (comma separated). This is an experimental feature and may not yet be available on your instance. */
		models?: string;
	};
	'modelSets.update': {
		/** id of model set */
		model_set_id: string;
		models?: Array<string> | null;
		/** Name of ModelSet */
		name?: string | null;
	};
	'models.get': {
		/** Name of model */
		model_name: string;
	};
	'models.viewsFieldsSuggestions.get': {
		/** Name of model */
		model_name: string;
		/** Name of view */
		view_name: string;
		/** Name of field to use for suggestions */
		field_name: string;
		/** Search term pattern (evaluated as as `%term%`) */
		term?: string;
		/** Suggestion filters with field name keys and comparison expressions */
		filters?: Record<string, LookerJsonValue>;
	};
	'oauthClientApps.create': {
		/** The unique id of this application */
		client_guid: string;
		/** Requested fields. */
		fields?: string;
		/** (DEPRECATED) The uri with which this application will receive an auth code by browser redirect. (DEPRECATED: Use redirect_uris instead) */
		redirect_uri?: string;
		/** The authorized uris for which this application will receive an auth code by browser redirect. */
		redirect_uris?: Array<string>;
		/** The application's display name */
		display_name?: string;
		/** A description of the application that will be displayed to users */
		description?: string;
		/** When enabled is true, OAuth2 and API requests will be accepted from this app. When false, all requests from this app will be refused. Setting disabled invalidates existing tokens. */
		enabled?: boolean;
		/** If set, only Looker users who are members of this group can use this web app with Looker. If group_id is not set, any Looker user may use this app to access this Looker instance */
		group_id?: string | null;
	};
	'oauthClientApps.delete': {
		/** The unique id of this application */
		client_guid: string;
	};
	'oauthClientApps.get': {
		/** The unique id of this application */
		client_guid: string;
		/** Requested fields. */
		fields?: string;
	};
	'oauthClientApps.list': {
		/** Requested fields. */
		fields?: string;
	};
	'oauthClientApps.tokens.delete': {
		/** The unique id of the application */
		client_guid: string;
	};
	'oauthClientApps.update': {
		/** The unique id of this application */
		client_guid: string;
		/** Requested fields. */
		fields?: string;
		/** (DEPRECATED) The uri with which this application will receive an auth code by browser redirect. (DEPRECATED: Use redirect_uris instead) */
		redirect_uri?: string;
		/** The authorized uris for which this application will receive an auth code by browser redirect. */
		redirect_uris?: Array<string>;
		/** The application's display name */
		display_name?: string;
		/** A description of the application that will be displayed to users */
		description?: string;
		/** When enabled is true, OAuth2 and API requests will be accepted from this app. When false, all requests from this app will be refused. Setting disabled invalidates existing tokens. */
		enabled?: boolean;
		/** If set, only Looker users who are members of this group can use this web app with Looker. If group_id is not set, any Looker user may use this app to access this Looker instance */
		group_id?: string | null;
	};
	'oauthClientApps.users.create': {
		/** The unique id of this application */
		client_guid: string;
		/** The id of the user to enable use of this app */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'oauthClientApps.users.delete': {
		/** The unique id of this application */
		client_guid: string;
		/** The id of the user to enable use of this app */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'oidcConfig.get': Record<string, never>;
	'oidcConfig.update': {
		/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
		alternate_email_login_allowed?: boolean;
		/** OpenID Provider Audience */
		audience?: string | null;
		/** Users will not be allowed to login at all unless a role for them is found in OIDC if set to true */
		auth_requires_role?: boolean;
		/** OpenID Provider Authorization Url */
		authorization_endpoint?: string | null;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via OIDC */
		default_new_user_group_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via OIDC */
		default_new_user_role_ids?: Array<string> | null;
		/** Enable/Disable OIDC authentication for the server */
		enabled?: boolean;
		/** Name of user record attributes used to indicate groups. Used when 'groups_finder_type' is set to 'grouped_attribute_values' */
		groups_attribute?: string | null;
		/** (Read/Write) Array of mappings between OIDC Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerOIDCGroupWriteInput> | null;
		/** Relying Party Identifier (provided by OpenID Provider) */
		identifier?: string | null;
		/** OpenID Provider Issuer */
		issuer?: string | null;
		/** Merge first-time oidc login to existing user account by email addresses. When a user logs in for the first time via oidc this option will connect this user into their existing account by finding the account with a matching email address by testing the given types of credentials for existing… */
		new_user_migration_types?: string | null;
		/** Array of scopes to request. */
		scopes?: Array<string> | null;
		/** (Write-Only) Relying Party Secret (provided by OpenID Provider) */
		secret?: string | null;
		/** Set user roles in Looker based on groups from OIDC */
		set_roles_from_groups?: boolean;
		/** OpenID Provider Token Url */
		token_endpoint?: string | null;
		/** Name of user record attributes used to indicate email address field */
		user_attribute_map_email?: string | null;
		/** Name of user record attributes used to indicate first name */
		user_attribute_map_first_name?: string | null;
		/** Name of user record attributes used to indicate last name */
		user_attribute_map_last_name?: string | null;
		/** (Read/Write) Array of mappings between OIDC User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerOIDCUserAttributeWriteInput> | null;
		/** OpenID Provider User Information Url */
		userinfo_endpoint?: string | null;
		/** Allow OIDC auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** OIDC auth'd users will inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to OIDC auth'd users. */
		allow_direct_roles?: boolean;
	};
	'oidcTestConfigs.create': {
		/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
		alternate_email_login_allowed?: boolean;
		/** OpenID Provider Audience */
		audience?: string | null;
		/** Users will not be allowed to login at all unless a role for them is found in OIDC if set to true */
		auth_requires_role?: boolean;
		/** OpenID Provider Authorization Url */
		authorization_endpoint?: string | null;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via OIDC */
		default_new_user_group_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via OIDC */
		default_new_user_role_ids?: Array<string> | null;
		/** Enable/Disable OIDC authentication for the server */
		enabled?: boolean;
		/** Name of user record attributes used to indicate groups. Used when 'groups_finder_type' is set to 'grouped_attribute_values' */
		groups_attribute?: string | null;
		/** (Read/Write) Array of mappings between OIDC Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerOIDCGroupWriteInput> | null;
		/** Relying Party Identifier (provided by OpenID Provider) */
		identifier?: string | null;
		/** OpenID Provider Issuer */
		issuer?: string | null;
		/** Merge first-time oidc login to existing user account by email addresses. When a user logs in for the first time via oidc this option will connect this user into their existing account by finding the account with a matching email address by testing the given types of credentials for existing… */
		new_user_migration_types?: string | null;
		/** Array of scopes to request. */
		scopes?: Array<string> | null;
		/** (Write-Only) Relying Party Secret (provided by OpenID Provider) */
		secret?: string | null;
		/** Set user roles in Looker based on groups from OIDC */
		set_roles_from_groups?: boolean;
		/** OpenID Provider Token Url */
		token_endpoint?: string | null;
		/** Name of user record attributes used to indicate email address field */
		user_attribute_map_email?: string | null;
		/** Name of user record attributes used to indicate first name */
		user_attribute_map_first_name?: string | null;
		/** Name of user record attributes used to indicate last name */
		user_attribute_map_last_name?: string | null;
		/** (Read/Write) Array of mappings between OIDC User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerOIDCUserAttributeWriteInput> | null;
		/** OpenID Provider User Information Url */
		userinfo_endpoint?: string | null;
		/** Allow OIDC auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** OIDC auth'd users will inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to OIDC auth'd users. */
		allow_direct_roles?: boolean;
	};
	'oidcTestConfigs.delete': {
		/** Slug of test config */
		test_slug: string;
	};
	'oidcTestConfigs.get': {
		/** Slug of test config */
		test_slug: string;
	};
	'parseSamlIdpMetadata.create': {
		body: string;
	};
	'passwordConfig.forcePasswordResetAtNextLoginForAllUsers.update': Record<
		string,
		never
	>;
	'passwordConfig.get': Record<string, never>;
	'passwordConfig.update': {
		/** Minimum number of characters required for a new password. Must be between 7 and 100 */
		min_length?: number | null;
		/** Require at least one numeric character */
		require_numeric?: boolean;
		/** Require at least one uppercase and one lowercase letter */
		require_upperlower?: boolean;
		/** Require at least one special character */
		require_special?: boolean;
		/** Enable/Disable password expiration policy. */
		expiration_enabled?: boolean;
		/** Number of days before passwords expire. Must be between 30 and 365. */
		expiration_duration_days?: number | null;
	};
	'permissionSets.create': {
		/** Name of PermissionSet */
		name?: string | null;
		permissions?: Array<string> | null;
	};
	'permissionSets.delete': {
		/** Id of permission set */
		permission_set_id: string;
	};
	'permissionSets.get': {
		/** Id of permission set */
		permission_set_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'permissionSets.list': {
		/** Requested fields. */
		fields?: string;
	};
	'permissionSets.search': {
		/** Requested fields. */
		fields?: string;
		/** Number of results to return (used with `offset`). */
		limit?: number;
		/** Number of results to skip before returning any (used with `limit`). */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Match permission set id. */
		id?: string;
		/** Match permission set name. */
		name?: string;
		/** Match permission sets by all_access status. */
		all_access?: boolean;
		/** Match permission sets by built_in status. */
		built_in?: boolean;
		/** Combine given search criteria in a boolean OR expression. */
		filter_or?: boolean;
		/** Matches permission sets that contain all of the specified permissions (comma separated). This is an experimental feature and may not yet be available on your instance. */
		permissions?: string;
	};
	'permissionSets.update': {
		/** Id of permission set */
		permission_set_id: string;
		/** Name of PermissionSet */
		name?: string | null;
		permissions?: Array<string> | null;
	};
	'permissions.list': Record<string, never>;
	'primaryHomepageSections.list': {
		/** Requested fields. */
		fields?: string;
	};
	'projects.asyncDeployRefToProduction.create': {
		/** Id of project */
		project_id: string;
		/** Branch to deploy to production */
		branch?: string;
		/** Ref to deploy to production */
		ref?: string;
	};
	'projects.continuousIntegrationRuns.cancel': {
		/** Project Id */
		project_id: string;
		/** Run Id */
		run_id: string;
	};
	'projects.continuousIntegrationRuns.create': {
		/** Project Id */
		project_id: string;
		/** Requested fields */
		fields?: string;
		/** The suite ID. */
		suite_id?: string;
		/** The git branch to use. Required for dev workspace. Omit to test production. */
		branch?: string | null;
		/** Commit that the CI run should validate. Omit to test production. */
		commit?: string | null;
		/** User attributes to override for the CI run. */
		user_attributes?: Array<LookerUserAttributeOverrideInput> | null;
		/** Map of upstream project names to commit SHAs or git configurations to pin for the CI run. */
		project_imports?: { [key: string]: LookerJsonValue } | null;
	};
	'projects.continuousIntegrationRuns.get': {
		/** Project Id */
		project_id: string;
		/** Run Id */
		run_id: string;
		/** Requested fields */
		fields?: string;
	};
	'projects.continuousIntegrationRuns.search': {
		/** Project Id */
		project_id: string;
		/** Requested fields */
		fields?: string;
		/** Filter by suite id. Can be a comma-separated list of ids. */
		suite_id?: string;
		/** Filter by status. Can be a comma-separated list of statuses. */
		status?: string;
		/** Filter by user id. Can be a comma-separated list of ids. */
		user_id?: string;
		/** Filter by trigger type. Can be a comma-separated list of types. */
		trigger_type?: string;
		/** Number of results to return (min 1, max 100, default 50, used with offset) */
		limit?: number;
		/** Number of results to skip before returning. (used with limit) */
		offset?: number;
		/** One or more fields to sort by. Sortable fields: suite_id, status, user_id, trigger_type, created_at */
		sorts?: string;
	};
	'projects.continuousIntegrationRunsDuplicate.create': {
		/** Project Id */
		project_id: string;
		/** Run ID to duplicate and re-run */
		run_id: string;
		/** Requested fields */
		fields?: string;
	};
	'projects.continuousIntegrationSuites.create': {
		/** Project Id */
		project_id: string;
		/** Requested fields */
		fields?: string;
		/** Name of the CI suite */
		name?: string | null;
		/** Whether the CI suite schedule trigger is active */
		schedule_trigger_is_enabled?: boolean | null;
		/** Crontab that the CI suite is scheduled to run */
		schedule_trigger_crontab?: string | null;
		/** Timezone for the CI suite schedule */
		schedule_trigger_timezone?: string | null;
		/** Whether alerting is enabled for the CI suite */
		alerting_enabled?: boolean | null;
		/** Email addresses to send alerts to */
		alert_email_addresses?: Array<string> | null;
		/** Whether to alert on failed status */
		alert_on_failed_status?: boolean | null;
		/** Whether to alert on error status */
		alert_on_error_status?: boolean | null;
		/** Whether to alert on passed status */
		alert_on_passed_status?: boolean | null;
		/** Whether to alert on cancelled status */
		alert_on_cancelled_status?: boolean | null;
		/** Whether the CI suite change request trigger is active */
		change_request_trigger_is_enabled?: boolean | null;
		/** Git branch that should be compared against when the CI suite is run, used when the run is incremental */
		change_request_trigger_target_branch?: string | null;
		/** Whether the CI suite dbt Cloud trigger is active */
		dbt_cloud_trigger_is_enabled?: boolean | null;
		/** Job ID of the dbt Cloud job */
		dbt_cloud_trigger_job_id?: number | null;
		/** User Attribute ID used for schema substitution */
		dbt_cloud_trigger_user_attribute_id?: string | null;
		/** (Write-Only) Webhook secret used to authenticate incoming webhook requests */
		webhook_secret?: string | null;
		/** Whether assert validation is enabled for the CI suite */
		assert_validator_config_is_enabled?: boolean | null;
		/** Number of tests that should run concurrently during assert validation */
		assert_validator_config_concurrency?: number | null;
		/** Explores that assert validation should run for (model_name/explore_name) */
		assert_validator_config_selectors?: Array<string> | null;
		/** Explores that should be excluded from assert validation (model_name/explore_name) */
		assert_validator_config_exclusions?: Array<string> | null;
		/** Whether content validation is enabled for the CI suite */
		content_validator_config_is_enabled?: boolean | null;
		/** Whether content validation should ignore personal folders */
		content_validator_config_exclude_personal?: boolean | null;
		/** Whether content should validate incrementally */
		content_validator_config_incremental?: boolean | null;
		/** Folders whose content should not be validated */
		content_validator_config_exclude_folders?: Array<string> | null;
		/** Folders whose content should be validated */
		content_validator_config_include_folders?: Array<string> | null;
		/** Explores whose content should be validated (model_name/explore_name) */
		content_validator_config_selectors?: Array<string> | null;
		/** Explores that should be excluded from content validation (model_name/explore_name) */
		content_validator_config_exclusions?: Array<string> | null;
		/** Whether LookML validation is enabled for the CI suite */
		lookml_validator_config_is_enabled?: boolean | null;
		/** Severity of the error that the LookML validator should report (warning, error, fatal, info, success) */
		lookml_validator_config_severity?: string | null;
		/** Amount of time after which LookML Validation should stop running */
		lookml_validator_config_timeout?: number | null;
		/** Whether LookML Style Validator is enabled for the CI suite */
		style_validator_config_is_enabled?: boolean | null;
		/** Whether LookML Style Validator should run incrementally on changed LookML files only */
		style_validator_config_incremental?: boolean | null;
		/** Whether SQL validation is enabled for the CI suite */
		sql_validator_config_is_enabled?: boolean | null;
		/** Whether SQL validation should stop after the first failure */
		sql_validator_config_fail_fast?: boolean | null;
		/** Whether SQL should validate incrementally */
		sql_validator_config_incremental?: boolean | null;
		/** Whether SQL validation should ignore hidden fields */
		sql_validator_config_ignore_hidden?: boolean | null;
		/** Number of queries that should run concurrently during SQL validation */
		sql_validator_config_query_concurrency?: number | null;
		/** The max number of rows that should be returned for each query */
		sql_validator_config_chunk_size?: number | null;
		/** Explores whose sql should be validated (model_name/explore_name) */
		sql_validator_config_selectors?: Array<string> | null;
		/** Explores that should be excluded from SQL validation (model_name/explore_name) */
		sql_validator_config_exclusions?: Array<string> | null;
		/** Whether the CI suite upstream project imports trigger is active */
		upstream_trigger_is_enabled?: boolean | null;
		/** Names of upstream projects subscribed for pull request triggers */
		upstream_projects?: Array<string> | null;
		/** User attribute overrides for the CI suite */
		user_attributes?: Array<LookerUserAttributeOverrideInput> | null;
	};
	'projects.continuousIntegrationSuites.delete': {
		/** Project Id */
		project_id: string;
		/** Suite Id */
		suite_id: string;
		/** Requested fields */
		fields?: string;
	};
	'projects.continuousIntegrationSuites.get': {
		/** Project Id */
		project_id: string;
		/** Suite Id */
		suite_id: string;
		/** Requested fields */
		fields?: string;
	};
	'projects.continuousIntegrationSuites.list': {
		/** Project Id */
		project_id: string;
		/** Requested fields */
		fields?: string;
		/** Number of suites to return (min 1, max 100, default 50) */
		limit?: number;
		/** Row offset at which to fetch suites */
		offset?: number;
		/** Time at which to fetch suites */
		created_at?: string;
	};
	'projects.continuousIntegrationSuites.update': {
		/** Project Id */
		project_id: string;
		/** Suite Id */
		suite_id: string;
		/** Requested fields */
		fields?: string;
		/** Name of the CI suite */
		name?: string | null;
		/** Whether the CI suite schedule trigger is active */
		schedule_trigger_is_enabled?: boolean | null;
		/** Crontab that the CI suite is scheduled to run */
		schedule_trigger_crontab?: string | null;
		/** Timezone for the CI suite schedule */
		schedule_trigger_timezone?: string | null;
		/** Whether alerting is enabled for the CI suite */
		alerting_enabled?: boolean | null;
		/** Email addresses to send alerts to */
		alert_email_addresses?: Array<string> | null;
		/** Whether to alert on failed status */
		alert_on_failed_status?: boolean | null;
		/** Whether to alert on error status */
		alert_on_error_status?: boolean | null;
		/** Whether to alert on passed status */
		alert_on_passed_status?: boolean | null;
		/** Whether to alert on cancelled status */
		alert_on_cancelled_status?: boolean | null;
		/** Whether the CI suite change request trigger is active */
		change_request_trigger_is_enabled?: boolean | null;
		/** Git branch that should be compared against when the CI suite is run, used when the run is incremental */
		change_request_trigger_target_branch?: string | null;
		/** Whether the CI suite dbt Cloud trigger is active */
		dbt_cloud_trigger_is_enabled?: boolean | null;
		/** Job ID of the dbt Cloud job */
		dbt_cloud_trigger_job_id?: number | null;
		/** User Attribute ID used for schema substitution */
		dbt_cloud_trigger_user_attribute_id?: string | null;
		/** (Write-Only) Webhook secret used to authenticate incoming webhook requests */
		webhook_secret?: string | null;
		/** Whether assert validation is enabled for the CI suite */
		assert_validator_config_is_enabled?: boolean | null;
		/** Number of tests that should run concurrently during assert validation */
		assert_validator_config_concurrency?: number | null;
		/** Explores that assert validation should run for (model_name/explore_name) */
		assert_validator_config_selectors?: Array<string> | null;
		/** Explores that should be excluded from assert validation (model_name/explore_name) */
		assert_validator_config_exclusions?: Array<string> | null;
		/** Whether content validation is enabled for the CI suite */
		content_validator_config_is_enabled?: boolean | null;
		/** Whether content validation should ignore personal folders */
		content_validator_config_exclude_personal?: boolean | null;
		/** Whether content should validate incrementally */
		content_validator_config_incremental?: boolean | null;
		/** Folders whose content should not be validated */
		content_validator_config_exclude_folders?: Array<string> | null;
		/** Folders whose content should be validated */
		content_validator_config_include_folders?: Array<string> | null;
		/** Explores whose content should be validated (model_name/explore_name) */
		content_validator_config_selectors?: Array<string> | null;
		/** Explores that should be excluded from content validation (model_name/explore_name) */
		content_validator_config_exclusions?: Array<string> | null;
		/** Whether LookML validation is enabled for the CI suite */
		lookml_validator_config_is_enabled?: boolean | null;
		/** Severity of the error that the LookML validator should report (warning, error, fatal, info, success) */
		lookml_validator_config_severity?: string | null;
		/** Amount of time after which LookML Validation should stop running */
		lookml_validator_config_timeout?: number | null;
		/** Whether LookML Style Validator is enabled for the CI suite */
		style_validator_config_is_enabled?: boolean | null;
		/** Whether LookML Style Validator should run incrementally on changed LookML files only */
		style_validator_config_incremental?: boolean | null;
		/** Whether SQL validation is enabled for the CI suite */
		sql_validator_config_is_enabled?: boolean | null;
		/** Whether SQL validation should stop after the first failure */
		sql_validator_config_fail_fast?: boolean | null;
		/** Whether SQL should validate incrementally */
		sql_validator_config_incremental?: boolean | null;
		/** Whether SQL validation should ignore hidden fields */
		sql_validator_config_ignore_hidden?: boolean | null;
		/** Number of queries that should run concurrently during SQL validation */
		sql_validator_config_query_concurrency?: number | null;
		/** The max number of rows that should be returned for each query */
		sql_validator_config_chunk_size?: number | null;
		/** Explores whose sql should be validated (model_name/explore_name) */
		sql_validator_config_selectors?: Array<string> | null;
		/** Explores that should be excluded from SQL validation (model_name/explore_name) */
		sql_validator_config_exclusions?: Array<string> | null;
		/** Whether the CI suite upstream project imports trigger is active */
		upstream_trigger_is_enabled?: boolean | null;
		/** Names of upstream projects subscribed for pull request triggers */
		upstream_projects?: Array<string> | null;
		/** User attribute overrides for the CI suite */
		user_attributes?: Array<LookerUserAttributeOverrideInput> | null;
	};
	'projects.create': {
		/** Project display name */
		name?: string;
		/** Git remote repository url */
		git_remote_url?: string | null;
		/** Git username for HTTPS authentication. (For production only, if using user attributes.) */
		git_username?: string | null;
		/** (Write-Only) Git password for HTTPS authentication. (For production only, if using user attributes.) */
		git_password?: string | null;
		/** Git production branch name. Defaults to master. Supported only in Looker 21.0 and higher. */
		git_production_branch_name?: string;
		/** If true, the project uses a git cookie for authentication. */
		use_git_cookie_auth?: boolean;
		/** User attribute name for username in per-user HTTPS authentication. */
		git_username_user_attribute?: string | null;
		/** User attribute name for password in per-user HTTPS authentication. */
		git_password_user_attribute?: string | null;
		/** Name of the git service provider */
		git_service_name?: string | null;
		/** Port that HTTP(S) application server is running on (for PRs, file browsing, etc.) */
		git_application_server_http_port?: number | null;
		/** Scheme that is running on application server (for PRs, file browsing, etc.) */
		git_application_server_http_scheme?: string | null;
		/** (Write-Only) Optional secret token with which to authenticate requests to the webhook deploy endpoint. If not set, endpoint is unauthenticated. */
		deploy_secret?: string | null;
		/** (Write-Only) When true, unsets the deploy secret to allow unauthenticated access to the webhook deploy endpoint. */
		unset_deploy_secret?: boolean;
		/** The git pull request policy for this project. Valid values are: "off", "links", "recommended", "required". */
		pull_request_mode?: 'off' | 'links' | 'recommended' | 'required';
		/** Validation policy: If true, the project must pass validation checks before project changes can be committed to the git repository */
		validation_required?: boolean;
		/** If true, advanced git release management is enabled for this project */
		git_release_mgmt_enabled?: boolean;
		/** Validation policy: If true, the project can be committed with warnings when `validation_required` is true. (`allow_warnings` does nothing if `validation_required` is false). */
		allow_warnings?: boolean;
		/** Status of dependencies in your manifest & lockfile */
		dependency_status?: string | null;
	};
	'projects.credential.delete': {
		/** Root Project Id */
		root_project_id: string;
		/** Credential Id */
		credential_id: string;
	};
	'projects.credential.update': {
		/** Root Project Id */
		root_project_id: string;
		/** Credential Id */
		credential_id: string;
		/** Git username for HTTPS authentication. */
		git_username?: string | null;
		/** (Write-Only) Git password for HTTPS authentication. */
		git_password?: string | null;
		/** Public deploy key for SSH authentication. */
		ssh_public_key?: string | null;
	};
	'projects.credentials.list': {
		/** Root Project Id */
		root_project_id: string;
	};
	'projects.currentWorkspace.get': {
		/** Project Id */
		project_id: string;
		/** Requested fields */
		fields?: string;
	};
	'projects.deployRefToProduction.deploy': {
		/** Id of project */
		project_id: string;
		/** Branch to deploy to production */
		branch?: string;
		/** Ref to deploy to production */
		ref?: string;
	};
	'projects.deployStatus.get': {
		/** Id of project */
		project_id: string;
		/** Id of deployment */
		deployment_id: number;
	};
	'projects.deployToProduction.deploy': {
		/** Id of project */
		project_id: string;
	};
	'projects.files.list': {
		/** Project Id */
		project_id: string;
		/** Requested fields */
		fields?: string;
	};
	'projects.filesFile.get': {
		/** Project Id */
		project_id: string;
		/** File Id */
		file_id: string;
		/** Requested fields */
		fields?: string;
	};
	'projects.get': {
		/** Project Id */
		project_id: string;
		/** Requested fields */
		fields?: string;
	};
	'projects.getValidation': {
		/** Project Id */
		project_id: string;
		/** Requested fields */
		fields?: string;
	};
	'projects.gitBranch.create': {
		/** Project Id */
		project_id: string;
		/** The short name on the local. Updating `name` results in `git checkout <new_name>` */
		name?: string | null;
		/** The resolved ref of this branch. Updating `ref` results in `git reset --hard <new_ref>``. */
		ref?: string | null;
	};
	'projects.gitBranch.delete': {
		/** Project Id */
		project_id: string;
		/** Branch Name */
		branch_name: string;
	};
	'projects.gitBranch.getFindGitBranch': {
		/** Project Id */
		project_id: string;
		/** Branch Name */
		branch_name: string;
	};
	'projects.gitBranch.getGitBranch': {
		/** Project Id */
		project_id: string;
	};
	'projects.gitBranch.update': {
		/** Project Id */
		project_id: string;
		/** The short name on the local. Updating `name` results in `git checkout <new_name>` */
		name?: string | null;
		/** The resolved ref of this branch. Updating `ref` results in `git reset --hard <new_ref>``. */
		ref?: string | null;
	};
	'projects.gitBranches.list': {
		/** Project Id */
		project_id: string;
	};
	'projects.gitConnectionTests.list': {
		/** Project Id */
		project_id: string;
		/** (Optional: leave blank for root project) The remote url for remote dependency to test. */
		remote_url?: string;
	};
	'projects.gitConnectionTests.run': {
		/** Project Id */
		project_id: string;
		/** Test Id */
		test_id: string;
		/** (Optional: leave blank for root project) The remote url for remote dependency to test. */
		remote_url?: string;
		/** (Optional: leave blank for dev credentials) Whether to use git production credentials. */
		use_production?: string;
	};
	'projects.gitDeployKey.create': {
		/** Project Id */
		project_id: string;
	};
	'projects.gitDeployKey.get': {
		/** Project Id */
		project_id: string;
	};
	'projects.list': {
		/** Requested fields */
		fields?: string;
	};
	'projects.lookmlTests.list': {
		/** Project Id */
		project_id: string;
		/** File Id */
		file_id?: string;
	};
	'projects.lookmlTests.run': {
		/** Project Id */
		project_id: string;
		/** File Name */
		file_id?: string;
		/** Test Name */
		test?: string;
		/** Model Name */
		model?: string;
	};
	'projects.manifest.get': {
		/** Project Id */
		project_id: string;
	};
	'projects.manifestLockAll.create': {
		/** Id of project */
		project_id: string;
		/** Requested fields */
		fields?: string;
	};
	'projects.pullFromProduction.create': {
		/** Id of project */
		project_id: string;
	};
	'projects.pullFromRemote.create': {
		/** Id of project */
		project_id: string;
	};
	'projects.resetToProduction.reset': {
		/** Id of project */
		project_id: string;
	};
	'projects.resetToRemote.reset': {
		/** Id of project */
		project_id: string;
	};
	'projects.tag.create': {
		/** Project Id */
		project_id: string;
		/** (Optional): Commit Sha to Tag */
		commit_sha?: string;
		/** Tag Name */
		tag_name?: string;
		/** (Optional): Tag Message */
		tag_message?: string;
		/** Project display name */
		name?: string;
		/** Git remote repository url */
		git_remote_url?: string | null;
		/** Git username for HTTPS authentication. (For production only, if using user attributes.) */
		git_username?: string | null;
		/** (Write-Only) Git password for HTTPS authentication. (For production only, if using user attributes.) */
		git_password?: string | null;
		/** Git production branch name. Defaults to master. Supported only in Looker 21.0 and higher. */
		git_production_branch_name?: string;
		/** If true, the project uses a git cookie for authentication. */
		use_git_cookie_auth?: boolean;
		/** User attribute name for username in per-user HTTPS authentication. */
		git_username_user_attribute?: string | null;
		/** User attribute name for password in per-user HTTPS authentication. */
		git_password_user_attribute?: string | null;
		/** Name of the git service provider */
		git_service_name?: string | null;
		/** Port that HTTP(S) application server is running on (for PRs, file browsing, etc.) */
		git_application_server_http_port?: number | null;
		/** Scheme that is running on application server (for PRs, file browsing, etc.) */
		git_application_server_http_scheme?: string | null;
		/** (Write-Only) Optional secret token with which to authenticate requests to the webhook deploy endpoint. If not set, endpoint is unauthenticated. */
		deploy_secret?: string | null;
		/** (Write-Only) When true, unsets the deploy secret to allow unauthenticated access to the webhook deploy endpoint. */
		unset_deploy_secret?: boolean;
		/** The git pull request policy for this project. Valid values are: "off", "links", "recommended", "required". */
		pull_request_mode?: 'off' | 'links' | 'recommended' | 'required';
		/** Validation policy: If true, the project must pass validation checks before project changes can be committed to the git repository */
		validation_required?: boolean;
		/** If true, advanced git release management is enabled for this project */
		git_release_mgmt_enabled?: boolean;
		/** Validation policy: If true, the project can be committed with warnings when `validation_required` is true. (`allow_warnings` does nothing if `validation_required` is false). */
		allow_warnings?: boolean;
		/** Status of dependencies in your manifest & lockfile */
		dependency_status?: string | null;
	};
	'projects.update': {
		/** Project Id */
		project_id: string;
		/** Requested fields */
		fields?: string;
		/** Project display name */
		name?: string;
		/** Git remote repository url */
		git_remote_url?: string | null;
		/** Git username for HTTPS authentication. (For production only, if using user attributes.) */
		git_username?: string | null;
		/** (Write-Only) Git password for HTTPS authentication. (For production only, if using user attributes.) */
		git_password?: string | null;
		/** Git production branch name. Defaults to master. Supported only in Looker 21.0 and higher. */
		git_production_branch_name?: string;
		/** If true, the project uses a git cookie for authentication. */
		use_git_cookie_auth?: boolean;
		/** User attribute name for username in per-user HTTPS authentication. */
		git_username_user_attribute?: string | null;
		/** User attribute name for password in per-user HTTPS authentication. */
		git_password_user_attribute?: string | null;
		/** Name of the git service provider */
		git_service_name?: string | null;
		/** Port that HTTP(S) application server is running on (for PRs, file browsing, etc.) */
		git_application_server_http_port?: number | null;
		/** Scheme that is running on application server (for PRs, file browsing, etc.) */
		git_application_server_http_scheme?: string | null;
		/** (Write-Only) Optional secret token with which to authenticate requests to the webhook deploy endpoint. If not set, endpoint is unauthenticated. */
		deploy_secret?: string | null;
		/** (Write-Only) When true, unsets the deploy secret to allow unauthenticated access to the webhook deploy endpoint. */
		unset_deploy_secret?: boolean;
		/** The git pull request policy for this project. Valid values are: "off", "links", "recommended", "required". */
		pull_request_mode?: 'off' | 'links' | 'recommended' | 'required';
		/** Validation policy: If true, the project must pass validation checks before project changes can be committed to the git repository */
		validation_required?: boolean;
		/** If true, advanced git release management is enabled for this project */
		git_release_mgmt_enabled?: boolean;
		/** Validation policy: If true, the project can be committed with warnings when `validation_required` is true. (`allow_warnings` does nothing if `validation_required` is false). */
		allow_warnings?: boolean;
		/** Status of dependencies in your manifest & lockfile */
		dependency_status?: string | null;
	};
	'projects.validate': {
		/** Project Id */
		project_id: string;
		/** Requested fields */
		fields?: string;
	};
	'publicEgressIpAddresses.get': Record<string, never>;
	'queries.create': {
		/** Requested fields. */
		fields?: string;
		/** Model */
		model: string;
		/** Explore Name */
		view: string;
		/** Fields */
		bodyFields?: Array<string> | null;
		/** Pivots */
		pivots?: Array<string> | null;
		/** Fill Fields */
		fill_fields?: Array<string> | null;
		/** Filters will contain data pertaining to complex filters that do not contain "or" conditions. When "or" conditions are present, filter data will be found on the `filter_expression` property. */
		filters?: { [key: string]: string } | null;
		/** Filter Expression */
		filter_expression?: string | null;
		/** Sorting for the query results. Use the format `["view.field", ...]` to sort on fields in ascending order. Use the format `["view.field desc", ...]` to sort on fields in descending order. Use `["__UNSORTED__"]` (2 underscores before and after) to disable sorting entirely. Empty sorts `[]` will… */
		sorts?: Array<string> | null;
		/** Row limit. To download unlimited results, set the limit to -1 (negative one). */
		limit?: string | null;
		/** Column Limit */
		column_limit?: string | null;
		/** Total */
		total?: boolean | null;
		/** Raw Total */
		row_total?: string | null;
		/** Fields on which to run subtotals */
		subtotals?: Array<string> | null;
		/** Visualization configuration properties. These properties are typically opaque and differ based on the type of visualization used. There is no specified set of allowed keys. The values can be any type supported by JSON. A "type" key with a string value is often present, and is used by Looker to… */
		vis_config?: { [key: string]: LookerJsonValue } | null;
		/** The filter_config represents the state of the filter UI on the explore page for a given query. When running a query via the Looker UI, this parameter takes precedence over "filters". When creating a query or modifying an existing query, "filter_config" should be set to null. Setting it to any… */
		filter_config?: { [key: string]: LookerJsonValue } | null;
		/** Visible UI Sections */
		visible_ui_sections?: string | null;
		/** Dynamic Fields */
		dynamic_fields?: string | null;
		/** Client Id: used to generate shortened explore URLs. If set by client, must be a unique 22 character alphanumeric string. Otherwise one will be generated. */
		client_id?: string | null;
		/** Query Timezone */
		query_timezone?: string | null;
	};
	'queries.get': {
		/** Id of query */
		query_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'queries.modelsViews.run': {
		/** Model name */
		model_name: string;
		/** View name */
		view_name: string;
		/** Return JSON results. */
		result_format: 'json';
	};
	'queries.runInlineQuery': {
		/** Return JSON results. */
		result_format: 'json';
		/** Row limit (may override the limit in the saved query). */
		limit?: number;
		/** Apply model-specified formatting to each result. */
		apply_formatting?: boolean;
		/** Apply visualization options to results. */
		apply_vis?: boolean;
		/** Get results from cache if available. */
		cache?: boolean;
		/** Render width for image formats. */
		image_width?: number;
		/** Render height for image formats. */
		image_height?: number;
		/** Generate drill links (only applicable to 'json_detail' format. */
		generate_drill_links?: boolean;
		/** Force use of production models even if the user is in development mode. Note that this flag being false does not guarantee development models will be used. */
		force_production?: boolean;
		/** Retrieve any results from cache even if the results have expired. */
		cache_only?: boolean;
		/** Prefix to use for drill links (url encoded). */
		path_prefix?: string;
		/** Rebuild PDTS used in query. */
		rebuild_pdts?: boolean;
		/** Perform table calculations on query results */
		server_table_calcs?: boolean;
		/** Model */
		model: string;
		/** Explore Name */
		view: string;
		/** Fields */
		fields?: Array<string> | null;
		/** Pivots */
		pivots?: Array<string> | null;
		/** Fill Fields */
		fill_fields?: Array<string> | null;
		/** Filters will contain data pertaining to complex filters that do not contain "or" conditions. When "or" conditions are present, filter data will be found on the `filter_expression` property. */
		filters?: { [key: string]: string } | null;
		/** Filter Expression */
		filter_expression?: string | null;
		/** Sorting for the query results. Use the format `["view.field", ...]` to sort on fields in ascending order. Use the format `["view.field desc", ...]` to sort on fields in descending order. Use `["__UNSORTED__"]` (2 underscores before and after) to disable sorting entirely. Empty sorts `[]` will… */
		sorts?: Array<string> | null;
		/** Row limit. To download unlimited results, set the limit to -1 (negative one). */
		bodyLimit?: string | null;
		/** Column Limit */
		column_limit?: string | null;
		/** Total */
		total?: boolean | null;
		/** Raw Total */
		row_total?: string | null;
		/** Fields on which to run subtotals */
		subtotals?: Array<string> | null;
		/** Visualization configuration properties. These properties are typically opaque and differ based on the type of visualization used. There is no specified set of allowed keys. The values can be any type supported by JSON. A "type" key with a string value is often present, and is used by Looker to… */
		vis_config?: { [key: string]: LookerJsonValue } | null;
		/** The filter_config represents the state of the filter UI on the explore page for a given query. When running a query via the Looker UI, this parameter takes precedence over "filters". When creating a query or modifying an existing query, "filter_config" should be set to null. Setting it to any… */
		filter_config?: { [key: string]: LookerJsonValue } | null;
		/** Visible UI Sections */
		visible_ui_sections?: string | null;
		/** Dynamic Fields */
		dynamic_fields?: string | null;
		/** Client Id: used to generate shortened explore URLs. If set by client, must be a unique 22 character alphanumeric string. Otherwise one will be generated. */
		client_id?: string | null;
		/** Query Timezone */
		query_timezone?: string | null;
	};
	'queries.runQuery': {
		/** Id of query */
		query_id: string;
		/** Return JSON results. */
		result_format: 'json';
		/** Row limit (may override the limit in the saved query). */
		limit?: number;
		/** Apply model-specified formatting to each result. */
		apply_formatting?: boolean;
		/** Apply visualization options to results. */
		apply_vis?: boolean;
		/** Get results from cache if available. */
		cache?: boolean;
		/** Render width for image formats. */
		image_width?: number;
		/** Render height for image formats. */
		image_height?: number;
		/** Generate drill links (only applicable to 'json_detail' format. */
		generate_drill_links?: boolean;
		/** Force use of production models even if the user is in development mode. Note that this flag being false does not guarantee development models will be used. */
		force_production?: boolean;
		/** Retrieve any results from cache even if the results have expired. */
		cache_only?: boolean;
		/** Prefix to use for drill links (url encoded). */
		path_prefix?: string;
		/** Rebuild PDTS used in query. */
		rebuild_pdts?: boolean;
		/** Perform table calculations on query results */
		server_table_calcs?: boolean;
	};
	'queries.slug.get': {
		/** Slug of query */
		slug: string;
		/** Requested fields. */
		fields?: string;
	};
	'queryTasks.create': {
		/** Row limit (may override the limit in the saved query). */
		limit?: number;
		/** Apply model-specified formatting to each result. */
		apply_formatting?: boolean;
		/** Apply visualization options to results. */
		apply_vis?: boolean;
		/** Get results from cache if available. */
		cache?: boolean;
		/** Generate drill links (only applicable to 'json_detail' format. */
		generate_drill_links?: boolean;
		/** Force use of production models even if the user is in development mode. Note that this flag being false does not guarantee development models will be used. */
		force_production?: boolean;
		/** Retrieve any results from cache even if the results have expired. */
		cache_only?: boolean;
		/** Prefix to use for drill links (url encoded). */
		path_prefix?: string;
		/** Rebuild PDTS used in query. */
		rebuild_pdts?: boolean;
		/** Perform table calculations on query results */
		server_table_calcs?: boolean;
		/** Requested fields */
		fields?: string;
		/** Id of query to run */
		query_id: string | null;
		/** Desired async query result format. Valid values are: "inline_json", "json", "json_detail", "json_fe", "json_bi", "csv", "html", "md", "txt", "xlsx", "gsxml", "sql", "odc". */
		result_format:
			| 'inline_json'
			| 'json'
			| 'json_detail'
			| 'json_fe'
			| 'json_bi'
			| 'csv'
			| 'html'
			| 'md'
			| 'txt'
			| 'xlsx'
			| 'gsxml'
			| 'sql'
			| 'odc'
			| null;
		/** Source of query task */
		source?: string | null;
		/** Create the task but defer execution */
		deferred?: boolean;
		/** Id of look associated with query. */
		look_id?: string | null;
		/** Id of dashboard associated with query. */
		dashboard_id?: string | null;
	};
	'queryTasks.get': {
		/** ID of the Query Task */
		query_task_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'queryTasks.multiResults.get': {
		/** List of Query Task IDs */
		query_task_ids: Array<string>;
	};
	'queryTasks.results.get': {
		/** ID of the Query Task */
		query_task_id: string;
	};
	'renderTasks.dashboardElements.create': {
		/** Id of dashboard element to render: UDD dashboard element would be numeric and LookML dashboard element would be model_name::dashboard_title::lookml_link_id */
		dashboard_element_id: string;
		/** Output type: png or jpg */
		result_format: string;
		/** Output width in pixels */
		width: number;
		/** Output height in pixels */
		height: number;
		/** Requested fields. */
		fields?: string;
	};
	'renderTasks.dashboards.create': {
		/** Id of dashboard to render. The ID can be a LookML dashboard also. */
		dashboard_id: string;
		/** Output type: pdf, png, or jpg */
		result_format: string;
		/** Output width in pixels */
		width: number;
		/** Output height in pixels */
		height: number;
		/** Requested fields. */
		fields?: string;
		/** Paper size for pdf. Value can be one of: ["letter","legal","tabloid","a0","a1","a2","a3","a4","a5"] */
		pdf_paper_size?: string;
		/** Whether to render pdf in landscape paper orientation */
		pdf_landscape?: boolean;
		/** Whether or not to expand table vis to full length */
		long_tables?: boolean;
		/** Theme to apply. Will render embedded version of dashboard if valid */
		theme?: string;
		/** Filter values to apply to the dashboard queries, in URL query format */
		dashboard_filters?: string | null;
		/** Dashboard layout style: single_column or tiled */
		dashboard_style?: string | null;
		/** IDs of tabs to render (ID on a UDD and a tab label on lookml dashboards) */
		tab_ids?: Array<string> | null;
	};
	'renderTasks.get': {
		/** Id of render task */
		render_task_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'renderTasks.looks.create': {
		/** Id of look to render */
		look_id: string;
		/** Output type: png, or jpg */
		result_format: string;
		/** Output width in pixels */
		width: number;
		/** Output height in pixels */
		height: number;
		/** Requested fields. */
		fields?: string;
	};
	'renderTasks.queries.create': {
		/** Id of the query to render */
		query_id: string;
		/** Output type: png or jpg */
		result_format: string;
		/** Output width in pixels */
		width: number;
		/** Output height in pixels */
		height: number;
		/** Requested fields. */
		fields?: string;
	};
	'renderTasks.results.get': {
		/** Id of render task */
		render_task_id: string;
	};
	'reports.search': {
		/** Select reports in a particular folder. */
		folder_id?: string;
		/** Select favorite reports. */
		favorite?: boolean;
		/** Select reports viewed recently. */
		recent?: boolean;
		/** Match report id. */
		id?: string;
		/** Match report title. */
		title?: string;
		/** One or more fields to sort results by. */
		sorts?: string;
		/** Number of results to return.(used with next_page_token) */
		limit?: number;
		/** Comma delimited list of field names. If provided, only the fields specified will be included in the response. */
		fields?: string;
		/** Contains a token that can be used to return up to Number of results to return.(used with next_page_token) additional results. A next_page_token will not be returned if there are no additional results to display. */
		next_page_token?: string;
	};
	'roles.create': {
		/** Name of Role */
		name?: string | null;
		permission_set?: LookerPermissionSetInput;
		/** (Write-Only) Id of permission set */
		permission_set_id?: string | null;
		model_set?: LookerModelSetInput;
		/** (Write-Only) Id of model set */
		model_set_id?: string | null;
	};
	'roles.delete': {
		/** id of role */
		role_id: string;
	};
	'roles.get': {
		/** id of role */
		role_id: string;
	};
	'roles.groups.list': {
		/** id of role */
		role_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'roles.groups.update': {
		/** id of role */
		role_id: string;
		body: Array<string>;
	};
	'roles.list': {
		/** Requested fields. */
		fields?: string;
		/** Optional list of ids to get specific roles. */
		ids?: Array<string>;
		/** Get all Looker support roles. */
		get_all_support_roles?: boolean;
	};
	'roles.search': {
		/** Requested fields. */
		fields?: string;
		/** Number of results to return (used with `offset`). */
		limit?: number;
		/** Number of results to skip before returning any (used with `limit`). */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Match role id. */
		id?: string;
		/** Match roles with these model set ids (comma separated). This is an experimental feature and may not yet be available on your instance. */
		model_set_ids?: string;
		/** Match roles with these permission set ids (comma separated). This is an experimental feature and may not yet be available on your instance. */
		permission_set_ids?: string;
		/** Match role name. */
		name?: string;
		/** Match roles by built_in status. */
		built_in?: boolean;
		/** Combine given search criteria in a boolean OR expression. */
		filter_or?: boolean;
	};
	'roles.searchWithUserCount.search': {
		/** Requested fields. */
		fields?: string;
		/** Number of results to return (used with `offset`). */
		limit?: number;
		/** Number of results to skip before returning any (used with `limit`). */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Match role id. */
		id?: string;
		/** Match role name. */
		name?: string;
		/** Match roles by built_in status. */
		built_in?: boolean;
		/** Combine given search criteria in a boolean OR expression. */
		filter_or?: boolean;
	};
	'roles.update': {
		/** id of role */
		role_id: string;
		/** Name of Role */
		name?: string | null;
		permission_set?: LookerPermissionSetInput;
		/** (Write-Only) Id of permission set */
		permission_set_id?: string | null;
		model_set?: LookerModelSetInput;
		/** (Write-Only) Id of model set */
		model_set_id?: string | null;
	};
	'roles.users.list': {
		/** id of role */
		role_id: string;
		/** Requested fields. */
		fields?: string;
		/** Get only users associated directly with the role: exclude those only associated through groups. */
		direct_association_only?: boolean;
	};
	'roles.users.update': {
		/** id of role */
		role_id: string;
		body: Array<string>;
	};
	'runningQueries.delete': {
		/** Query task id. */
		query_task_id: string;
	};
	'runningQueries.list': Record<string, never>;
	'samlConfig.get': Record<string, never>;
	'samlConfig.update': {
		/** Enable/Disable Saml authentication for the server */
		enabled?: boolean;
		/** Identity Provider Certificate (provided by IdP) */
		idp_cert?: string | null;
		idp_cert_multi?: LookerSamlIdpCertMultiInput;
		/** Indicates whether this SAML configuration is set up to use multiple Identity Provider certificates (idp_cert_multi) or a single certificate (idp_cert). When true, idp_cert_multi is used; otherwise, idp_cert is used. */
		multi_certs_supported?: boolean | null;
		/** Identity Provider Url (provided by IdP) */
		idp_url?: string | null;
		/** Identity Provider Issuer (provided by IdP) */
		idp_issuer?: string | null;
		/** Identity Provider Audience (set in IdP config). Optional in Looker. Set this only if you want Looker to validate the audience value returned by the IdP. */
		idp_audience?: string | null;
		/** Count of seconds of clock drift to allow when validating timestamps of assertions. */
		allowed_clock_drift?: number | null;
		/** Name of user record attributes used to indicate email address field */
		user_attribute_map_email?: string | null;
		/** Name of user record attributes used to indicate first name */
		user_attribute_map_first_name?: string | null;
		/** Name of user record attributes used to indicate last name */
		user_attribute_map_last_name?: string | null;
		/** Merge first-time saml login to existing user account by email addresses. When a user logs in for the first time via saml this option will connect this user into their existing account by finding the account with a matching email address by testing the given types of credentials for existing… */
		new_user_migration_types?: string | null;
		/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
		alternate_email_login_allowed?: boolean;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via Saml */
		default_new_user_role_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via Saml */
		default_new_user_group_ids?: Array<string> | null;
		/** Set user roles in Looker based on groups from Saml */
		set_roles_from_groups?: boolean;
		/** Name of user record attributes used to indicate groups. Used when 'groups_finder_type' is set to 'grouped_attribute_values' */
		groups_attribute?: string | null;
		/** (Read/Write) Array of mappings between Saml Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerSamlGroupWriteInput> | null;
		/** Users will not be allowed to login at all unless a role for them is found in Saml if set to true */
		auth_requires_role?: boolean;
		/** (Read/Write) Array of mappings between Saml User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerSamlUserAttributeWriteInput> | null;
		/** Identifier for a strategy for how Looker will find groups in the SAML response. One of ['grouped_attribute_values', 'individual_attributes'] */
		groups_finder_type?: string | null;
		/** Value for group attribute used to indicate membership. Used when 'groups_finder_type' is set to 'individual_attributes' */
		groups_member_value?: string | null;
		/** Bypass the login page when user authentication is required. Redirect to IdP immediately instead. */
		bypass_login_page?: boolean;
		/** Allow SAML auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** SAML auth'd users will inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to SAML auth'd users. */
		allow_direct_roles?: boolean;
	};
	'samlTestConfigs.create': {
		/** Enable/Disable Saml authentication for the server */
		enabled?: boolean;
		/** Identity Provider Certificate (provided by IdP) */
		idp_cert?: string | null;
		idp_cert_multi?: LookerSamlIdpCertMultiInput;
		/** Indicates whether this SAML configuration is set up to use multiple Identity Provider certificates (idp_cert_multi) or a single certificate (idp_cert). When true, idp_cert_multi is used; otherwise, idp_cert is used. */
		multi_certs_supported?: boolean | null;
		/** Identity Provider Url (provided by IdP) */
		idp_url?: string | null;
		/** Identity Provider Issuer (provided by IdP) */
		idp_issuer?: string | null;
		/** Identity Provider Audience (set in IdP config). Optional in Looker. Set this only if you want Looker to validate the audience value returned by the IdP. */
		idp_audience?: string | null;
		/** Count of seconds of clock drift to allow when validating timestamps of assertions. */
		allowed_clock_drift?: number | null;
		/** Name of user record attributes used to indicate email address field */
		user_attribute_map_email?: string | null;
		/** Name of user record attributes used to indicate first name */
		user_attribute_map_first_name?: string | null;
		/** Name of user record attributes used to indicate last name */
		user_attribute_map_last_name?: string | null;
		/** Merge first-time saml login to existing user account by email addresses. When a user logs in for the first time via saml this option will connect this user into their existing account by finding the account with a matching email address by testing the given types of credentials for existing… */
		new_user_migration_types?: string | null;
		/** Allow alternate email-based login via '/login/email' for admins and for specified users with the 'login_special_email' permission. This option is useful as a fallback during ldap setup, if ldap config problems occur later, or if you need to support some users who are not in your ldap directory.… */
		alternate_email_login_allowed?: boolean;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via Saml */
		default_new_user_role_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via Saml */
		default_new_user_group_ids?: Array<string> | null;
		/** Set user roles in Looker based on groups from Saml */
		set_roles_from_groups?: boolean;
		/** Name of user record attributes used to indicate groups. Used when 'groups_finder_type' is set to 'grouped_attribute_values' */
		groups_attribute?: string | null;
		/** (Read/Write) Array of mappings between Saml Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerSamlGroupWriteInput> | null;
		/** Users will not be allowed to login at all unless a role for them is found in Saml if set to true */
		auth_requires_role?: boolean;
		/** (Read/Write) Array of mappings between Saml User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerSamlUserAttributeWriteInput> | null;
		/** Identifier for a strategy for how Looker will find groups in the SAML response. One of ['grouped_attribute_values', 'individual_attributes'] */
		groups_finder_type?: string | null;
		/** Value for group attribute used to indicate membership. Used when 'groups_finder_type' is set to 'individual_attributes' */
		groups_member_value?: string | null;
		/** Bypass the login page when user authentication is required. Redirect to IdP immediately instead. */
		bypass_login_page?: boolean;
		/** Allow SAML auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** SAML auth'd users will inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to SAML auth'd users. */
		allow_direct_roles?: boolean;
	};
	'samlTestConfigs.delete': {
		/** Slug of test config */
		test_slug: string;
	};
	'samlTestConfigs.get': {
		/** Slug of test config */
		test_slug: string;
	};
	'scheduledPlans.create': {
		/** Name of this scheduled plan */
		name?: string | null;
		/** User Id which owns this scheduled plan */
		user_id?: string | null;
		/** Whether schedule is run as recipient (only applicable for email recipients) */
		run_as_recipient?: boolean;
		/** Whether the ScheduledPlan is enabled */
		enabled?: boolean;
		/** Id of a look */
		look_id?: string | null;
		/** Id of a dashboard */
		dashboard_id?: string | null;
		/** Id of a LookML dashboard */
		lookml_dashboard_id?: string | null;
		/** Query string to run look or dashboard with */
		filters_string?: string | null;
		/** (DEPRECATED) Alias for filters_string field */
		dashboard_filters?: string | null;
		/** Delivery should occur if running the dashboard or look returns results */
		require_results?: boolean;
		/** Delivery should occur if the dashboard look does not return results */
		require_no_results?: boolean;
		/** Delivery should occur if data have changed since the last run */
		require_change?: boolean;
		/** Will run an unlimited query and send all results. */
		send_all_results?: boolean;
		/** Vixie-Style crontab specification when to run */
		crontab?: string | null;
		/** Name of a datagroup; if specified will run when datagroup triggered (can't be used with cron string) */
		datagroup?: string | null;
		/** Timezone for interpreting the specified crontab (default is Looker instance timezone) */
		timezone?: string | null;
		/** Scheduled plan destinations */
		scheduled_plan_destination?: Array<LookerScheduledPlanDestinationInput> | null;
		/** Whether the plan in question should only be run once (usually for testing) */
		run_once?: boolean;
		/** Whether links back to Looker should be included in this ScheduledPlan */
		include_links?: boolean;
		/** Whether to include a dashboard summary in the scheduled email */
		include_dashboard_summary?: boolean;
		/** Custom url domain for the scheduled entity */
		custom_url_base?: string | null;
		/** Custom url path and parameters for the scheduled entity */
		custom_url_params?: string | null;
		/** Custom url label for the scheduled entity */
		custom_url_label?: string | null;
		/** Whether to show custom link back instead of standard looker link */
		show_custom_url?: boolean;
		/** The size of paper the PDF should be formatted to fit. Valid values are: "letter", "legal", "tabloid", "a0", "a1", "a2", "a3", "a4", "a5". */
		pdf_paper_size?: string | null;
		/** Whether the PDF should be formatted for landscape orientation */
		pdf_landscape?: boolean;
		/** Whether this schedule is in an embed context or not */
		embed?: boolean;
		/** Color scheme of the dashboard if applicable */
		color_theme?: string | null;
		/** Whether or not to expand table vis to full length */
		long_tables?: boolean;
		/** Whether or not to add page breaks between tabs */
		pdf_page_breaks?: boolean;
		/** Whether or not to include filters context */
		include_filters?: boolean;
		/** IDs of tabs to render (ID on a UDD and a tab label on lookml dashboards) */
		tab_ids?: Array<string> | null;
		/** The pixel width at which we render the inline table visualizations */
		inline_table_width?: number | null;
		/** Query id */
		query_id?: string | null;
		user?: LookerUserPublicInput;
	};
	'scheduledPlans.dashboard.get': {
		/** Dashboard Id */
		dashboard_id: string;
		/** User Id (default is requesting user if not specified) */
		user_id?: string;
		/** Return scheduled plans belonging to all users for the dashboard */
		all_users?: boolean;
		/** Requested fields. */
		fields?: string;
	};
	'scheduledPlans.delete': {
		/** Scheduled Plan Id */
		scheduled_plan_id: string;
	};
	'scheduledPlans.get': {
		/** Scheduled Plan Id */
		scheduled_plan_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'scheduledPlans.list': {
		/** Return scheduled plans belonging to this user_id. If not provided, returns scheduled plans owned by the caller. */
		user_id?: string;
		/** Comma delimited list of field names. If provided, only the fields specified will be included in the response */
		fields?: string;
		/** Return scheduled plans belonging to all users (caller needs see_schedules permission) */
		all_users?: boolean;
	};
	'scheduledPlans.look.get': {
		/** Look Id */
		look_id: string;
		/** User Id (default is requesting user if not specified) */
		user_id?: string;
		/** Requested fields. */
		fields?: string;
		/** Return scheduled plans belonging to all users for the look */
		all_users?: boolean;
	};
	'scheduledPlans.lookmlDashboard.get': {
		/** LookML Dashboard Id */
		lookml_dashboard_id: string;
		/** User Id (default is requesting user if not specified) */
		user_id?: string;
		/** Requested fields. */
		fields?: string;
		/** Return scheduled plans belonging to all users for the dashboard */
		all_users?: boolean;
	};
	'scheduledPlans.runOnce.createScheduledPlanRunOnce': {
		/** Name of this scheduled plan */
		name?: string | null;
		/** User Id which owns this scheduled plan */
		user_id?: string | null;
		/** Whether schedule is run as recipient (only applicable for email recipients) */
		run_as_recipient?: boolean;
		/** Whether the ScheduledPlan is enabled */
		enabled?: boolean;
		/** Id of a look */
		look_id?: string | null;
		/** Id of a dashboard */
		dashboard_id?: string | null;
		/** Id of a LookML dashboard */
		lookml_dashboard_id?: string | null;
		/** Query string to run look or dashboard with */
		filters_string?: string | null;
		/** (DEPRECATED) Alias for filters_string field */
		dashboard_filters?: string | null;
		/** Delivery should occur if running the dashboard or look returns results */
		require_results?: boolean;
		/** Delivery should occur if the dashboard look does not return results */
		require_no_results?: boolean;
		/** Delivery should occur if data have changed since the last run */
		require_change?: boolean;
		/** Will run an unlimited query and send all results. */
		send_all_results?: boolean;
		/** Vixie-Style crontab specification when to run */
		crontab?: string | null;
		/** Name of a datagroup; if specified will run when datagroup triggered (can't be used with cron string) */
		datagroup?: string | null;
		/** Timezone for interpreting the specified crontab (default is Looker instance timezone) */
		timezone?: string | null;
		/** Scheduled plan destinations */
		scheduled_plan_destination?: Array<LookerScheduledPlanDestinationInput> | null;
		/** Whether the plan in question should only be run once (usually for testing) */
		run_once?: boolean;
		/** Whether links back to Looker should be included in this ScheduledPlan */
		include_links?: boolean;
		/** Whether to include a dashboard summary in the scheduled email */
		include_dashboard_summary?: boolean;
		/** Custom url domain for the scheduled entity */
		custom_url_base?: string | null;
		/** Custom url path and parameters for the scheduled entity */
		custom_url_params?: string | null;
		/** Custom url label for the scheduled entity */
		custom_url_label?: string | null;
		/** Whether to show custom link back instead of standard looker link */
		show_custom_url?: boolean;
		/** The size of paper the PDF should be formatted to fit. Valid values are: "letter", "legal", "tabloid", "a0", "a1", "a2", "a3", "a4", "a5". */
		pdf_paper_size?: string | null;
		/** Whether the PDF should be formatted for landscape orientation */
		pdf_landscape?: boolean;
		/** Whether this schedule is in an embed context or not */
		embed?: boolean;
		/** Color scheme of the dashboard if applicable */
		color_theme?: string | null;
		/** Whether or not to expand table vis to full length */
		long_tables?: boolean;
		/** Whether or not to add page breaks between tabs */
		pdf_page_breaks?: boolean;
		/** Whether or not to include filters context */
		include_filters?: boolean;
		/** IDs of tabs to render (ID on a UDD and a tab label on lookml dashboards) */
		tab_ids?: Array<string> | null;
		/** The pixel width at which we render the inline table visualizations */
		inline_table_width?: number | null;
		/** Query id */
		query_id?: string | null;
		user?: LookerUserPublicInput;
	};
	'scheduledPlans.runOnce.createScheduledPlanRunOnceById': {
		/** Id of schedule plan to copy and run */
		scheduled_plan_id: string;
		/** Name of this scheduled plan */
		name?: string | null;
		/** User Id which owns this scheduled plan */
		user_id?: string | null;
		/** Whether schedule is run as recipient (only applicable for email recipients) */
		run_as_recipient?: boolean;
		/** Whether the ScheduledPlan is enabled */
		enabled?: boolean;
		/** Id of a look */
		look_id?: string | null;
		/** Id of a dashboard */
		dashboard_id?: string | null;
		/** Id of a LookML dashboard */
		lookml_dashboard_id?: string | null;
		/** Query string to run look or dashboard with */
		filters_string?: string | null;
		/** (DEPRECATED) Alias for filters_string field */
		dashboard_filters?: string | null;
		/** Delivery should occur if running the dashboard or look returns results */
		require_results?: boolean;
		/** Delivery should occur if the dashboard look does not return results */
		require_no_results?: boolean;
		/** Delivery should occur if data have changed since the last run */
		require_change?: boolean;
		/** Will run an unlimited query and send all results. */
		send_all_results?: boolean;
		/** Vixie-Style crontab specification when to run */
		crontab?: string | null;
		/** Name of a datagroup; if specified will run when datagroup triggered (can't be used with cron string) */
		datagroup?: string | null;
		/** Timezone for interpreting the specified crontab (default is Looker instance timezone) */
		timezone?: string | null;
		/** Scheduled plan destinations */
		scheduled_plan_destination?: Array<LookerScheduledPlanDestinationInput> | null;
		/** Whether the plan in question should only be run once (usually for testing) */
		run_once?: boolean;
		/** Whether links back to Looker should be included in this ScheduledPlan */
		include_links?: boolean;
		/** Whether to include a dashboard summary in the scheduled email */
		include_dashboard_summary?: boolean;
		/** Custom url domain for the scheduled entity */
		custom_url_base?: string | null;
		/** Custom url path and parameters for the scheduled entity */
		custom_url_params?: string | null;
		/** Custom url label for the scheduled entity */
		custom_url_label?: string | null;
		/** Whether to show custom link back instead of standard looker link */
		show_custom_url?: boolean;
		/** The size of paper the PDF should be formatted to fit. Valid values are: "letter", "legal", "tabloid", "a0", "a1", "a2", "a3", "a4", "a5". */
		pdf_paper_size?: string | null;
		/** Whether the PDF should be formatted for landscape orientation */
		pdf_landscape?: boolean;
		/** Whether this schedule is in an embed context or not */
		embed?: boolean;
		/** Color scheme of the dashboard if applicable */
		color_theme?: string | null;
		/** Whether or not to expand table vis to full length */
		long_tables?: boolean;
		/** Whether or not to add page breaks between tabs */
		pdf_page_breaks?: boolean;
		/** Whether or not to include filters context */
		include_filters?: boolean;
		/** IDs of tabs to render (ID on a UDD and a tab label on lookml dashboards) */
		tab_ids?: Array<string> | null;
		/** The pixel width at which we render the inline table visualizations */
		inline_table_width?: number | null;
		/** Query id */
		query_id?: string | null;
	};
	'scheduledPlans.search': {
		/** Return scheduled plans belonging to this user_id. If not provided, returns scheduled plans owned by the caller. */
		user_id?: string;
		/** Comma delimited list of field names. If provided, only the fields specified will be included in the response */
		fields?: string;
		/** Return scheduled plans belonging to all users (caller needs see_schedules permission) */
		all_users?: boolean;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Match Scheduled plan's name. */
		name?: string;
		/** Returns scheduled plans belonging to user with this first name. */
		user_first_name?: string;
		/** Returns scheduled plans belonging to user with this last name. */
		user_last_name?: string;
		/** Returns scheduled plans created on this Dashboard. */
		dashboard_id?: string;
		/** Returns scheduled plans created on this Look. */
		look_id?: string;
		/** Returns scheduled plans created on this LookML Dashboard. */
		lookml_dashboard_id?: string;
		/** Match recipient address. */
		recipient?: string;
		/** Match scheduled plan's destination type. */
		destination_type?: string;
		/** Match scheduled plan's delivery format. */
		delivery_format?: string;
		/** Return all scheduled plans including disabled and run_once plans (requires modernize_schedule_management feature flag). */
		all_states?: boolean;
		/** Match Scheduled plan's run_once. */
		run_once?: boolean;
		/** Match Scheduled plan's enabled status. */
		enabled?: boolean;
		/** Match scheduled plan's last run status. */
		last_run_status?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
	};
	'scheduledPlans.space.get': {
		/** Space Id */
		space_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'scheduledPlans.update': {
		/** Scheduled Plan Id */
		scheduled_plan_id: string;
		/** Name of this scheduled plan */
		name?: string | null;
		/** User Id which owns this scheduled plan */
		user_id?: string | null;
		/** Whether schedule is run as recipient (only applicable for email recipients) */
		run_as_recipient?: boolean;
		/** Whether the ScheduledPlan is enabled */
		enabled?: boolean;
		/** Id of a look */
		look_id?: string | null;
		/** Id of a dashboard */
		dashboard_id?: string | null;
		/** Id of a LookML dashboard */
		lookml_dashboard_id?: string | null;
		/** Query string to run look or dashboard with */
		filters_string?: string | null;
		/** (DEPRECATED) Alias for filters_string field */
		dashboard_filters?: string | null;
		/** Delivery should occur if running the dashboard or look returns results */
		require_results?: boolean;
		/** Delivery should occur if the dashboard look does not return results */
		require_no_results?: boolean;
		/** Delivery should occur if data have changed since the last run */
		require_change?: boolean;
		/** Will run an unlimited query and send all results. */
		send_all_results?: boolean;
		/** Vixie-Style crontab specification when to run */
		crontab?: string | null;
		/** Name of a datagroup; if specified will run when datagroup triggered (can't be used with cron string) */
		datagroup?: string | null;
		/** Timezone for interpreting the specified crontab (default is Looker instance timezone) */
		timezone?: string | null;
		/** Scheduled plan destinations */
		scheduled_plan_destination?: Array<LookerScheduledPlanDestinationInput> | null;
		/** Whether the plan in question should only be run once (usually for testing) */
		run_once?: boolean;
		/** Whether links back to Looker should be included in this ScheduledPlan */
		include_links?: boolean;
		/** Whether to include a dashboard summary in the scheduled email */
		include_dashboard_summary?: boolean;
		/** Custom url domain for the scheduled entity */
		custom_url_base?: string | null;
		/** Custom url path and parameters for the scheduled entity */
		custom_url_params?: string | null;
		/** Custom url label for the scheduled entity */
		custom_url_label?: string | null;
		/** Whether to show custom link back instead of standard looker link */
		show_custom_url?: boolean;
		/** The size of paper the PDF should be formatted to fit. Valid values are: "letter", "legal", "tabloid", "a0", "a1", "a2", "a3", "a4", "a5". */
		pdf_paper_size?: string | null;
		/** Whether the PDF should be formatted for landscape orientation */
		pdf_landscape?: boolean;
		/** Whether this schedule is in an embed context or not */
		embed?: boolean;
		/** Color scheme of the dashboard if applicable */
		color_theme?: string | null;
		/** Whether or not to expand table vis to full length */
		long_tables?: boolean;
		/** Whether or not to add page breaks between tabs */
		pdf_page_breaks?: boolean;
		/** Whether or not to include filters context */
		include_filters?: boolean;
		/** IDs of tabs to render (ID on a UDD and a tab label on lookml dashboards) */
		tab_ids?: Array<string> | null;
		/** The pixel width at which we render the inline table visualizations */
		inline_table_width?: number | null;
		/** Query id */
		query_id?: string | null;
		user?: LookerUserPublicInput;
	};
	'selfServiceModels.allowedConnections.list': {
		/** Include connections allowed for Google Sheets. */
		google_sheets?: boolean;
	};
	'selfServiceModels.certification.update': {
		/** Name of self service model. */
		model_name: string;
		/** Certification status: "certified" or "revoked" Valid values are: "certified", "revoked". */
		certification_status?: 'certified' | 'revoked' | null;
		/** Certification notes */
		notes?: string | null;
	};
	'selfServiceModels.lookml.get': {
		/** Name of self service model */
		model_name: string;
	};
	'selfServiceModels.upload.create': {
		/** The CSV or Excel file to upload. */
		file: FileInput;
		/** The connection ID to upload to. Defaults to the default upload connection. */
		connection_id?: string;
		/** (Optional) The index of the sheet to upload (for Excel files). */
		sheet_index?: number;
	};
	'session.get': Record<string, never>;
	'session.update': {
		/** The id of active workspace for this session */
		workspace_id?: string | null;
	};
	'sessionConfig.get': Record<string, never>;
	'sessionConfig.update': {
		/** Allow users to have persistent sessions when they login */
		allow_persistent_sessions?: boolean;
		/** Number of minutes for user sessions. Must be between 5 and 43200 */
		session_minutes?: number | null;
		/** Allow users to have an unbounded number of concurrent sessions (otherwise, users will be limited to only one session at a time). */
		unlimited_sessions_per_user?: boolean;
		/** Enforce session logout for sessions that are inactive for 15 minutes. */
		use_inactivity_based_logout?: boolean;
		/** Track location of session when user logs in. */
		track_session_location?: boolean;
	};
	'setting.get': {
		/** Requested fields */
		fields?: string;
	};
	'setting.update': {
		/** Requested fields */
		fields?: string;
		instance_config?: LookerInstanceConfigInput;
		/** Toggle extension framework on or off */
		extension_framework_enabled?: boolean;
		/** (DEPRECATED) Toggle extension load url on or off. Do not use. This is temporary setting that will eventually become a noop and subsequently deleted. */
		extension_load_url_enabled?: boolean;
		/** (DEPRECATED) Toggle marketplace auto install on or off. Deprecated - do not use. Auto install can now be enabled via marketplace automation settings */
		marketplace_auto_install_enabled?: boolean;
		marketplace_automation?: LookerMarketplaceAutomationInput;
		/** Toggle marketplace on or off */
		marketplace_enabled?: boolean;
		/** Accept marketplace terms by setting this value to true, or get the current status. Marketplace terms CANNOT be declined once accepted. Accepting marketplace terms automatically enables the marketplace. The marketplace can still be disabled after it has been enabled. */
		marketplace_terms_accepted?: boolean;
		privatelabel_configuration?: LookerPrivatelabelConfigurationInput;
		custom_welcome_email?: LookerCustomWelcomeEmailInput;
		/** Toggle onboarding on or off */
		onboarding_enabled?: boolean;
		/** Change instance-wide default timezone */
		timezone?: string;
		/** Toggle user-specific timezones on or off */
		allow_user_timezones?: boolean;
		/** Toggle default future connectors on or off */
		data_connector_default_enabled?: boolean;
		/** Change the base portion of your Looker instance URL setting */
		host_url?: string;
		/** (Write-Only) If warnings are preventing a host URL change, this parameter allows for overriding warnings to force update the setting. Does not directly change any Looker settings. */
		override_warnings?: boolean;
		/** An array of Email Domain Allowlist of type string for Scheduled Content */
		email_domain_allowlist?: Array<string>;
		/** (DEPRECATED) Use embed_config.embed_cookieless_v2 instead. If embed_config.embed_cookieless_v2 is specified, it overrides this value. */
		embed_cookieless_v2?: boolean;
		/** Default net new visualizations in embedded context to Modern theme */
		embed_vis_modernization_default?: boolean;
		embed_config?: LookerEmbedConfigInput;
		/** Toggle Dashboard Auto Refresh restriction */
		dashboard_auto_refresh_restriction?: boolean;
		/** Minimum time interval for dashboard element automatic refresh. Examples: (30 seconds, 1 minute) */
		dashboard_auto_refresh_minimum_interval?: string | null;
		/** Array of URIs pointing to the location of a root certificate in Secret Manager */
		managed_certificate_uri?: Array<string> | null;
		/** Link to content certification documentation. */
		content_certification_documentation_link?: string | null;
		/** Allow content certification to be revoked on edits. */
		revoke_certification_on_edits?: boolean;
		/** Automatically enable Multi-Factor Authentication for users. */
		automated_mfa_enabled?: boolean;
		/** Allow content certification. */
		is_content_certification_enabled?: boolean;
		/** Allow auto certification of lookml content. */
		auto_certify_lookml_content?: boolean;
		/** Toggle Conversational Analytics Agent Token usage */
		ca_agent_observability?: boolean;
		mcp_tools?: LookerMcpToolsInput;
	};
	'smtpSettings.create': {
		/** SMTP Server url */
		address?: string;
		/** From e-mail address */
		from?: string;
		/** User name */
		user_name?: string | null;
		/** Password */
		password?: string | null;
		/** SMTP Server's port */
		port?: number;
		/** Is TLS encryption enabled? */
		enable_starttls_auto?: boolean;
		/** TLS version selected Valid values are: "TLSv1_1", "SSLv23", "TLSv1_2". */
		ssl_version?: 'TLSv1_1' | 'SSLv23' | 'TLSv1_2' | null;
		/** Auth Type */
		auth_type?: string | null;
		/** The OAuth Client ID */
		client_id?: string | null;
		/** The OAuth Client Secret */
		client_secret?: string | null;
		/** The OAuth Token Endpoint */
		token_endpoint?: string | null;
		/** The OAuth Scopes */
		scopes?: string | null;
		/** Whether to enable built-in Looker SMTP */
		default_smtp?: boolean | null;
	};
	'smtpStatus.get': {
		/** Include only these fields in the response */
		fields?: string;
	};
	'sqlInterfaceQueries.create': {
		/** Original SQL request */
		sql: string | null;
		/** Whether the query should be run for use in a JDBC Client. This changes the formatting of some datetime based values. */
		jdbc_client?: boolean;
	};
	'sqlInterfaceQueries.metadata.get': {
		/** Avatica RPC request */
		avatica_request?: string;
	};
	'sqlInterfaceQueries.run': {
		/** Integer id of query */
		query_id: number;
		/** Return JSON results. */
		result_format: 'json';
	};
	'sqlQueries.create': {
		/** Name of the db connection on which to run this query */
		connection_name?: string | null;
		/** (DEPRECATED) Use `connection_name` instead */
		connection_id?: string | null;
		/** Name of LookML Model (this or `connection_id` required) */
		model_name?: string | null;
		/** SQL query */
		sql?: string | null;
		/** Visualization configuration properties. These properties are typically opaque and differ based on the type of visualization used. There is no specified set of allowed keys. The values can be any type supported by JSON. A "type" key with a string value is often present, and is used by Looker to… */
		vis_config?: { [key: string]: LookerJsonValue } | null;
	};
	'sqlQueries.get': {
		/** slug of query */
		slug: string;
	};
	'sqlQueries.run': {
		/** slug of query */
		slug: string;
		/** Return JSON results. */
		result_format: 'json';
		/** Defaults to false. If set to true, the HTTP response will have content-disposition and other headers set to make the HTTP response behave as a downloadable attachment instead of as inline content. */
		download?: string;
	};
	'sshPublicKey.get': Record<string, never>;
	'sshServer.delete': {
		/** Id of SSH Server */
		ssh_server_id: string;
	};
	'sshServer.get': {
		/** Id of SSH Server */
		ssh_server_id: string;
	};
	'sshServer.test.get': {
		/** Id of SSH Server */
		ssh_server_id: string;
	};
	'sshServer.update': {
		/** Id of SSH Server */
		ssh_server_id: string;
		/** The name to identify this SSH Server */
		ssh_server_name?: string;
		/** The hostname or ip address of the SSH Server */
		ssh_server_host?: string;
		/** The port to connect to on the SSH Server */
		ssh_server_port?: number;
		/** The username used to connect to the SSH Server */
		ssh_server_user?: string;
	};
	'sshServers.create': {
		/** The name to identify this SSH Server */
		ssh_server_name?: string;
		/** The hostname or ip address of the SSH Server */
		ssh_server_host?: string;
		/** The port to connect to on the SSH Server */
		ssh_server_port?: number;
		/** The username used to connect to the SSH Server */
		ssh_server_user?: string;
	};
	'sshServers.list': {
		/** Requested fields. */
		fields?: string;
	};
	'sshTunnel.delete': {
		/** Id of SSH Tunnel */
		ssh_tunnel_id: string;
	};
	'sshTunnel.get': {
		/** Id of SSH Tunnel */
		ssh_tunnel_id: string;
	};
	'sshTunnel.test.get': {
		/** Id of SSH Tunnel */
		ssh_tunnel_id: string;
	};
	'sshTunnel.update': {
		/** Id of SSH Tunnel */
		ssh_tunnel_id: string;
		/** SSH Server ID */
		ssh_server_id?: string;
		/** Localhost Port used by the Looker instance to connect to the remote DB */
		local_host_port?: number;
		/** Hostname or IP Address of the Database Server */
		database_host?: string;
		/** Port that the Database Server is listening on */
		database_port?: number;
	};
	'sshTunnels.create': {
		/** SSH Server ID */
		ssh_server_id?: string;
		/** Localhost Port used by the Looker instance to connect to the remote DB */
		local_host_port?: number;
		/** Hostname or IP Address of the Database Server */
		database_host?: string;
		/** Port that the Database Server is listening on */
		database_port?: number;
	};
	'sshTunnels.list': {
		/** Requested fields. */
		fields?: string;
	};
	'supportAccess.allowlist.create': {
		/** An array of emails to add to the Allowlist */
		emails?: Array<string> | null;
		/** Reason for adding emails to the Allowlist */
		reason?: string | null;
	};
	'supportAccess.allowlist.delete': {
		/** Id of Allowlist Entry */
		entry_id: string;
	};
	'supportAccess.allowlist.list': {
		/** Requested fields. */
		fields?: string;
	};
	'supportAccess.disable.update': Record<string, never>;
	'supportAccess.enable.update': {
		/** Duration Support Access will remain enabled */
		duration_in_seconds: number | null;
	};
	'supportAccess.status.get': Record<string, never>;
	'themes.active.list': {
		/** Name of theme */
		name?: string;
		/** Timestamp representing the target datetime for the active period. Defaults to 'now' */
		ts?: string;
		/** Theme type. */
		theme_type?: string;
		/** Requested fields. */
		fields?: string;
	};
	'themes.create': {
		/** Timestamp for when this theme becomes active. Null=always */
		begin_at?: string | null;
		/** Timestamp for when this theme expires. Null=never */
		end_at?: string | null;
		/** Name of theme. Can only be alphanumeric and underscores. */
		name?: string;
		settings?: LookerThemeSettingsInput;
	};
	'themes.defaultTheme.get': {
		/** Timestamp representing the target datetime for the active period. Defaults to 'now' */
		ts?: string;
		/** Theme type. */
		theme_type: string;
	};
	'themes.defaultTheme.update': {
		/** Name of theme to set as default */
		name: string;
		/** Theme type. */
		theme_type: string;
	};
	'themes.delete': {
		/** Id of theme */
		theme_id: string;
	};
	'themes.get': {
		/** Id of theme */
		theme_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'themes.list': {
		/** Requested fields. */
		fields?: string;
	};
	'themes.search': {
		/** Match theme id. */
		id?: string;
		/** Match theme name. */
		name?: string;
		/** Timestamp for activation. */
		begin_at?: string;
		/** Timestamp for expiration. */
		end_at?: string;
		/** Number of results to return (used with `offset`). */
		limit?: number;
		/** Number of results to skip before returning any (used with `limit`). */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Requested fields. */
		fields?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Match theme type ('internal', 'embed', or 'all'). */
		theme_type?: string;
	};
	'themes.themeOrDefault.get': {
		/** Name of theme */
		name: string;
		/** Timestamp representing the target datetime for the active period. Defaults to 'now' */
		ts?: string;
	};
	'themes.update': {
		/** Id of theme */
		theme_id: string;
		/** Timestamp for when this theme becomes active. Null=always */
		begin_at?: string | null;
		/** Timestamp for when this theme expires. Null=never */
		end_at?: string | null;
		/** Name of theme. Can only be alphanumeric and underscores. */
		name?: string;
		settings?: LookerThemeSettingsInput;
	};
	'themes.validate': {
		/** Timestamp for when this theme becomes active. Null=always */
		begin_at?: string | null;
		/** Timestamp for when this theme expires. Null=never */
		end_at?: string | null;
		/** Name of theme. Can only be alphanumeric and underscores. */
		name?: string;
		settings?: LookerThemeSettingsInput;
	};
	'timezones.list': Record<string, never>;
	'userAttributes.create': {
		/** Requested fields. */
		fields?: string;
		/** Name of user attribute */
		name: string | null;
		/** Human-friendly label for user attribute */
		label: string | null;
		/** Type of user attribute ("string", "number", "datetime", "yesno", "zipcode", "advanced_filter_string", "advanced_filter_number", "file") */
		type: string | null;
		/** Default value for when no value is set on the user */
		default_value?: string | null;
		/** If true, users will not be able to view values of this attribute */
		value_is_hidden?: boolean;
		/** Non-admin users can see the values of their attributes and use them in filters */
		user_can_view?: boolean;
		/** Users can change the value of this attribute for themselves */
		user_can_edit?: boolean;
		/** Destinations to which a hidden attribute may be sent. Once set, cannot be edited. */
		hidden_value_domain_whitelist?: string | null;
		/** Whether this user attribute is needed for a CI run */
		needed_for_ci_run?: boolean;
		/** The value to use for this user attribute during a CI run */
		value_for_ci_run?: string | null;
	};
	'userAttributes.delete': {
		/** Id of user attribute */
		user_attribute_id: string;
	};
	'userAttributes.get': {
		/** Id of user attribute */
		user_attribute_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'userAttributes.groupValues.create': {
		/** Id of user attribute */
		user_attribute_id: string;
		body: Array<LookerUserAttributeGroupValueInput>;
	};
	'userAttributes.groupValues.list': {
		/** Id of user attribute */
		user_attribute_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'userAttributes.list': {
		/** Requested fields. */
		fields?: string;
		/** Fields to order the results by. Sortable fields include: name, label */
		sorts?: string;
	};
	'userAttributes.update': {
		/** Id of user attribute */
		user_attribute_id: string;
		/** Requested fields. */
		fields?: string;
		/** Name of user attribute */
		name: string | null;
		/** Human-friendly label for user attribute */
		label: string | null;
		/** Type of user attribute ("string", "number", "datetime", "yesno", "zipcode", "advanced_filter_string", "advanced_filter_number", "file") */
		type: string | null;
		/** Default value for when no value is set on the user */
		default_value?: string | null;
		/** If true, users will not be able to view values of this attribute */
		value_is_hidden?: boolean;
		/** Non-admin users can see the values of their attributes and use them in filters */
		user_can_view?: boolean;
		/** Users can change the value of this attribute for themselves */
		user_can_edit?: boolean;
		/** Destinations to which a hidden attribute may be sent. Once set, cannot be edited. */
		hidden_value_domain_whitelist?: string | null;
		/** Whether this user attribute is needed for a CI run */
		needed_for_ci_run?: boolean;
		/** The value to use for this user attribute during a CI run */
		value_for_ci_run?: string | null;
	};
	'userDbConnections.delete': {
		/** Id of user DB connection */
		user_db_connection_id: string;
	};
	'userDbConnections.list': {
		/** Requested fields. */
		fields?: string;
	};
	'userDbConnections.update': {
		/** Id of user DB connection */
		user_db_connection_id: string;
		/** Whether this connection is enabled */
		enabled?: boolean;
	};
	'userLoginLockout.delete': {
		/** The key associated with the locked user */
		key: string;
	};
	'userLoginLockouts.list': {
		/** Include only these fields in the response */
		fields?: string;
	};
	'userLoginLockouts.search': {
		/** Include only these fields in the response */
		fields?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Auth type user is locked out for (email, ldap, totp, api) */
		auth_type?: string;
		/** Match name */
		full_name?: string;
		/** Match email */
		email?: string;
		/** Match remote LDAP ID */
		remote_id?: string;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
	};
	'users.attributeValues.delete': {
		/** Id of user */
		user_id: string;
		/** Id of user attribute */
		user_attribute_id: string;
	};
	'users.attributeValues.list': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
		/** Specific user attributes to request. Omit or leave blank to request all user attributes. */
		user_attribute_ids?: Array<string>;
		/** If true, returns all values in the search path instead of just the first value found. Useful for debugging group precedence. */
		all_values?: boolean;
		/** If true, returns an empty record for each requested attribute that has no user, group, or default value. */
		include_unset?: boolean;
	};
	'users.attributeValues.update': {
		/** Id of user */
		user_id: string;
		/** Id of user attribute */
		user_attribute_id: string;
		/** Value of attribute for user */
		value?: string | null;
	};
	'users.create': {
		/** Requested fields. */
		fields?: string;
		credentials_email?: LookerCredentialsEmailInput;
		credentials_google?: LookerCredentialsGoogleInput;
		credentials_ldap?: LookerCredentialsLDAPInput;
		credentials_looker_openid?: LookerCredentialsLookerOpenidInput;
		credentials_oidc?: LookerCredentialsOIDCInput;
		credentials_saml?: LookerCredentialsSamlInput;
		credentials_totp?: LookerCredentialsTotpInput;
		credentials_workforce?: LookerCredentialsWorkforceInput;
		/** First name */
		first_name?: string | null;
		/** ID string for user's home folder */
		home_folder_id?: string | null;
		/** Account has been disabled */
		is_disabled?: boolean;
		/** Last name */
		last_name?: string | null;
		/** User's preferred locale. User locale takes precedence over Looker's system-wide default locale. Locale determines language of display strings and date and numeric formatting in API responses. Locale string must be a 2 letter language code or a combination of language code and region code: 'en'… */
		locale?: string | null;
		/** User's dev workspace has been checked for presence of applicable production projects */
		models_dir_validated?: boolean | null;
		/** Per user dictionary of undocumented state information owned by the Looker UI. */
		ui_state?: { [key: string]: string } | null;
		/** Indicates if the user can manage API3 credentials. This is an experimental feature and may not yet be available on your instance. */
		can_manage_api3_creds?: boolean;
	};
	'users.credential.get': {
		/** Type name of credential */
		credential_type: string;
		/** Id of credential */
		credential_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsApi3.create': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsApi3.delete': {
		/** Id of user */
		user_id: string;
		/** Id of API Credential */
		credentials_api3_id: string;
	};
	'users.credentialsApi3.get': {
		/** Id of user */
		user_id: string;
		/** Id of API Credential */
		credentials_api3_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsApi3.list': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsApi3.update': {
		/** Id of user */
		user_id: string;
		/** Id of API Credential */
		credentials_api3_id: string;
		/** Requested fields. */
		fields?: string;
		/** User defined purpose for this credential. */
		purpose?: string | null;
	};
	'users.credentialsEmail.create': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
		/** EMail address used for user login */
		email?: string | null;
		/** Force the user to change their password upon their next login */
		forced_password_reset_at_next_login?: boolean;
	};
	'users.credentialsEmail.delete': {
		/** Id of user */
		user_id: string;
	};
	'users.credentialsEmail.get': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsEmail.update': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
		/** EMail address used for user login */
		email?: string | null;
		/** Force the user to change their password upon their next login */
		forced_password_reset_at_next_login?: boolean;
	};
	'users.credentialsEmailPasswordReset.create': {
		/** Id of user */
		user_id: string;
		/** Expiring token. */
		expires?: boolean;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsEmailSendPasswordReset.create': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsEmbed.delete': {
		/** Id of user */
		user_id: string;
		/** Id of Embedding Credential */
		credentials_embed_id: string;
	};
	'users.credentialsEmbed.get': {
		/** Id of user */
		user_id: string;
		/** Id of Embedding Credential */
		credentials_embed_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsEmbed.list': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsGoogle.delete': {
		/** Id of user */
		user_id: string;
	};
	'users.credentialsGoogle.get': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsLdap.delete': {
		/** Id of user */
		user_id: string;
	};
	'users.credentialsLdap.get': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsLookerOpenid.delete': {
		/** Id of user */
		user_id: string;
	};
	'users.credentialsLookerOpenid.get': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsOidc.delete': {
		/** Id of user */
		user_id: string;
	};
	'users.credentialsOidc.get': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsSaml.delete': {
		/** Id of user */
		user_id: string;
	};
	'users.credentialsSaml.get': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsTotp.create': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.credentialsTotp.delete': {
		/** Id of user */
		user_id: string;
	};
	'users.credentialsTotp.get': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.delete': {
		/** Id of user */
		user_id: string;
	};
	'users.embedUser.create': {
		external_user_id: string;
	};
	'users.get': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.list': {
		/** Requested fields. */
		fields?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Optional list of ids to get specific users. */
		ids?: Array<string>;
	};
	'users.me': {
		/** Requested fields. */
		fields?: string;
	};
	'users.roles.list': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
		/** Get only roles associated directly with the user: exclude those only associated through groups. */
		direct_association_only?: boolean;
	};
	'users.roles.update': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
		body: Array<string>;
	};
	'users.search': {
		/** Include only these fields in the response */
		fields?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** Fields to sort by. */
		sorts?: string;
		/** Match User Id. */
		id?: string;
		/** Match First name. */
		first_name?: string;
		/** Match Last name. */
		last_name?: string;
		/** Match Full name (First Last). */
		full_name?: string;
		/** Search for user accounts associated with Looker employees. Availability of this filter is limited to users with permission to view complete user details. */
		verified_looker_employee?: boolean;
		/** Search for only embed users */
		embed_user?: boolean;
		/** Search for the user with this email address. Availability of this filter is limited to users with permission to view complete user details. */
		email?: string;
		/** Search for disabled user accounts. Availability of this filter is limited to users with permission to view complete user details. */
		is_disabled?: boolean;
		/** Combine given search criteria in a boolean OR expression */
		filter_or?: boolean;
		/** Search for users who have access to this content_metadata item */
		content_metadata_id?: string;
		/** Search for users who are direct members of this group */
		group_id?: string;
		/** Search for users who can manage API3 credentials. Availability of this filter is limited to users with permission to view complete user details. This is an experimental feature and may not yet be available on your instance. */
		can_manage_api3_creds?: boolean;
		/** Search for service account users. Send true to get only service accounts, or false to get all other types of users. */
		is_service_account?: boolean;
	};
	'users.searchNames.search': {
		/** Pattern to match */
		pattern: string;
		/** Include only these fields in the response */
		fields?: string;
		/** DEPRECATED. Use limit and offset instead. Return only page N of paginated results */
		page?: number;
		/** DEPRECATED. Use limit and offset instead. Return N rows of data per page */
		per_page?: number;
		/** Number of results to return. (used with offset and takes priority over page and per_page) */
		limit?: number;
		/** Number of results to skip before returning any. (used with limit and takes priority over page and per_page) */
		offset?: number;
		/** Fields to sort by */
		sorts?: string;
		/** Match User Id */
		id?: string;
		/** Match First name */
		first_name?: string;
		/** Match Last name */
		last_name?: string;
		/** Match Verified Looker employee */
		verified_looker_employee?: boolean;
		/** Match Email Address */
		email?: string;
		/** Include or exclude disabled accounts in the results */
		is_disabled?: boolean;
	};
	'users.serviceAccounts.create': {
		/** Requested fields. */
		fields?: string;
		/** Display name of the service account. */
		service_account_name?: string;
		/** Indicates if the service account is disabled */
		is_disabled?: boolean;
	};
	'users.serviceAccounts.delete': {
		/** Id of service account user */
		user_id: string;
	};
	'users.serviceAccounts.update': {
		/** Id of service account */
		user_id: string;
		/** Requested fields. */
		fields?: string;
		/** Display name of the service account. */
		service_account_name?: string;
		/** Indicates if the service account is disabled */
		is_disabled?: boolean;
	};
	'users.sessions.delete': {
		/** Id of user */
		user_id: string;
		/** Id of Web Login Session */
		session_id: string;
	};
	'users.sessions.get': {
		/** Id of user */
		user_id: string;
		/** Id of Web Login Session */
		session_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.sessions.list': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
	};
	'users.update': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
		credentials_email?: LookerCredentialsEmailInput;
		credentials_google?: LookerCredentialsGoogleInput;
		credentials_ldap?: LookerCredentialsLDAPInput;
		credentials_looker_openid?: LookerCredentialsLookerOpenidInput;
		credentials_oidc?: LookerCredentialsOIDCInput;
		credentials_saml?: LookerCredentialsSamlInput;
		credentials_totp?: LookerCredentialsTotpInput;
		credentials_workforce?: LookerCredentialsWorkforceInput;
		/** First name */
		first_name?: string | null;
		/** ID string for user's home folder */
		home_folder_id?: string | null;
		/** Account has been disabled */
		is_disabled?: boolean;
		/** Last name */
		last_name?: string | null;
		/** User's preferred locale. User locale takes precedence over Looker's system-wide default locale. Locale determines language of display strings and date and numeric formatting in API responses. Locale string must be a 2 letter language code or a combination of language code and region code: 'en'… */
		locale?: string | null;
		/** User's dev workspace has been checked for presence of applicable production projects */
		models_dir_validated?: boolean | null;
		/** Per user dictionary of undocumented state information owned by the Looker UI. */
		ui_state?: { [key: string]: string } | null;
		/** Indicates if the user can manage API3 credentials. This is an experimental feature and may not yet be available on your instance. */
		can_manage_api3_creds?: boolean;
	};
	'users.updateEmails.create': {
		/** Id of user */
		user_id: string;
		/** Requested fields. */
		fields?: string;
		/** Email Address */
		email: string;
	};
	'versions.get': {
		/** Requested fields. */
		fields?: string;
	};
	'workforceConfig.get': Record<string, never>;
	'workforceConfig.update': {
		/** Enable/Disable Workforce authentication for the server. This property cannot be modified on Looker (Google Cloud core) instances. Manage this setting via the instance configuration page instead. */
		enabled?: boolean;
		/** Merge first-time workforce login to existing user account by email addresses. When a user logs in for the first time via workforce this option will connect this user into their existing account by finding the account with a matching email address by testing the given types of credentials for… */
		new_user_migration_types?: string | null;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via Workforce */
		default_new_user_role_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via Workforce */
		default_new_user_group_ids?: Array<string> | null;
		/** Set user roles in Looker based on groups from Workforce */
		set_roles_from_groups?: boolean;
		/** (Read/Write) Array of mappings between Workforce Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerWorkforceGroupWriteInput> | null;
		/** (Read/Write) Array of mappings between Workforce User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerWorkforceUserAttributeWriteInput> | null;
		/** Allow Workforce auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** Workforce auth'd users will inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to Workforce auth'd users. */
		allow_direct_roles?: boolean;
		/** Users will not be allowed to login at all unless a role for them is found in Workforce if set to true */
		auth_requires_role?: boolean;
		/** Bypass the login page and redirect to Workforce Identity Federation if set to true */
		bypass_login_page?: boolean;
	};
	'workforceTestConfigs.create': {
		/** Enable/Disable Workforce authentication for the server. This property cannot be modified on Looker (Google Cloud core) instances. Manage this setting via the instance configuration page instead. */
		enabled?: boolean;
		/** Merge first-time workforce login to existing user account by email addresses. When a user logs in for the first time via workforce this option will connect this user into their existing account by finding the account with a matching email address by testing the given types of credentials for… */
		new_user_migration_types?: string | null;
		/** (Write-Only) Array of ids of roles that will be applied to new users the first time they login via Workforce */
		default_new_user_role_ids?: Array<string> | null;
		/** (Write-Only) Array of ids of groups that will be applied to new users the first time they login via Workforce */
		default_new_user_group_ids?: Array<string> | null;
		/** Set user roles in Looker based on groups from Workforce */
		set_roles_from_groups?: boolean;
		/** (Read/Write) Array of mappings between Workforce Groups and arrays of Looker Role ids */
		groups_with_role_ids?: Array<LookerWorkforceGroupWriteInput> | null;
		/** (Read/Write) Array of mappings between Workforce User Attributes and arrays of Looker User Attribute ids */
		user_attributes_with_ids?: Array<LookerWorkforceUserAttributeWriteInput> | null;
		/** Allow Workforce auth'd users to be members of non-reflected Looker groups. If 'false', user will be removed from non-reflected groups on login. */
		allow_normal_group_membership?: boolean;
		/** Workforce auth'd users will inherit roles from non-reflected Looker groups. */
		allow_roles_from_normal_groups?: boolean;
		/** Allows roles to be directly assigned to Workforce auth'd users. */
		allow_direct_roles?: boolean;
		/** Users will not be allowed to login at all unless a role for them is found in Workforce if set to true */
		auth_requires_role?: boolean;
		/** Bypass the login page and redirect to Workforce Identity Federation if set to true */
		bypass_login_page?: boolean;
	};
	'workforceTestConfigs.delete': {
		/** Slug of test config */
		test_slug: string;
	};
	'workforceTestConfigs.get': {
		/** Slug of test config */
		test_slug: string;
	};
	'workspaces.get': {
		/** Id of the workspace */
		workspace_id: string;
	};
	'workspaces.list': Record<string, never>;
};

export type LookerOperationOutputs = {
	'agents.create': LookerAgent;
	'agents.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'agents.get': LookerAgent;
	'agents.lookml.get': LookerAgentLookml;
	'agents.search': Array<LookerAgent>;
	'agents.update': LookerAgent;
	'alertNotifications.list': Array<LookerAlertNotifications>;
	'alertNotifications.update': LookerAlertNotifications;
	'alerts.create': LookerAlert;
	'alerts.delete': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.enqueue': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.follow': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.get': LookerAlert;
	'alerts.search': Array<LookerAlert>;
	'alerts.unfollow': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'alerts.updateAlert': LookerAlert;
	'alerts.updateAlertField': LookerAlert;
	'apiSpec.get': LookerJsonValue;
	'artifact.delete': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'artifact.list': Array<LookerArtifact>;
	'artifact.namespaces.list': Array<LookerArtifactNamespace>;
	'artifact.purge.deleteAll': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'artifact.search': Array<LookerArtifact>;
	'artifact.usage.get': LookerArtifactUsage;
	'artifact.value.get': string;
	'artifacts.update': Array<LookerArtifact>;
	'boardItems.create': LookerBoardItem;
	'boardItems.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'boardItems.get': LookerBoardItem;
	'boardItems.list': Array<LookerBoardItem>;
	'boardItems.update': LookerBoardItem;
	'boardSections.create': LookerBoardSection;
	'boardSections.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'boardSections.get': LookerBoardSection;
	'boardSections.list': Array<LookerBoardSection>;
	'boardSections.update': LookerBoardSection;
	'boards.create': LookerBoard;
	'boards.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'boards.get': LookerBoard;
	'boards.list': Array<LookerBoard>;
	'boards.search': Array<LookerBoard>;
	'boards.update': LookerBoard;
	'cloudStorage.get': LookerBackupConfiguration;
	'cloudStorage.update': LookerBackupConfiguration;
	'colorCollections.active.get': LookerActiveColorCollections;
	'colorCollections.create': LookerColorCollection;
	'colorCollections.custom.list': Array<LookerColorCollection>;
	'colorCollections.default.get': LookerColorCollection;
	'colorCollections.default.update': LookerColorCollection;
	'colorCollections.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'colorCollections.get': LookerColorCollection;
	'colorCollections.list': Array<LookerColorCollection>;
	'colorCollections.standard.list': Array<LookerColorCollection>;
	'colorCollections.update': LookerColorCollection;
	'connections.columns.list': Array<LookerSchemaColumns>;
	'connections.connectionOverride.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'connections.costEstimate.create': LookerCostEstimate;
	'connections.create': LookerDBConnection;
	'connections.databases.list': Array<string>;
	'connections.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'connections.features.get': LookerConnectionFeatures;
	'connections.get': LookerDBConnection;
	'connections.list': Array<LookerDBConnection>;
	'connections.schemas.list': Array<LookerSchema>;
	'connections.searchColumns.list': Array<LookerColumnSearch>;
	'connections.tables.list': Array<LookerSchemaTables>;
	'connections.test.updateTestConnection': Array<LookerDBConnectionTestResult>;
	'connections.test.updateTestConnectionConfig': Array<LookerDBConnectionTestResult>;
	'connections.update': LookerDBConnection;
	'content.search': Array<LookerContentSearch>;
	'contentFavorite.create': LookerContentFavorite;
	'contentFavorite.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'contentFavorite.get': LookerContentFavorite;
	'contentFavorite.search': Array<LookerContentFavorite>;
	'contentMetadata.get': LookerContentMeta;
	'contentMetadata.list': Array<LookerContentMeta>;
	'contentMetadata.update': LookerContentMeta;
	'contentMetadataAccess.create': LookerContentMetaGroupUser;
	'contentMetadataAccess.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'contentMetadataAccess.list': Array<LookerContentMetaGroupUser>;
	'contentMetadataAccess.update': LookerContentMetaGroupUser;
	'contentSummary.list': Array<LookerContentSummary>;
	'contentThumbnail.get': FileOutput;
	'contentValidation.get': LookerContentValidation;
	'contentView.search': Array<LookerContentView>;
	'conversationalAnalytics.chat.create':
		| Array<LookerChatMessage>
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.create': LookerConversation;
	'conversations.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.get': LookerConversation;
	'conversations.messages.create': Array<LookerConversationMessage>;
	'conversations.messages.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'conversations.messages.get': LookerConversationMessage;
	'conversations.messages.list': Array<LookerConversationMessage>;
	'conversations.messages.update': LookerConversationMessage;
	'conversations.messagesResponses.list': Array<LookerConversationMessage>;
	'conversations.search': Array<LookerConversation>;
	'conversations.update': LookerConversation;
	'credentialsEmail.search': Array<LookerCredentialsEmailSearch>;
	'customWelcomeEmailTest.update': LookerWelcomeEmailTest;
	'dashboardElements.create': LookerDashboardElement;
	'dashboardElements.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'dashboardElements.get': LookerDashboardElement;
	'dashboardElements.search': Array<LookerDashboardElement>;
	'dashboardElements.update': LookerDashboardElement;
	'dashboardFilterState.bookmark.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'dashboardFilterState.create': LookerDashboard | string;
	'dashboardFilterState.get': string;
	'dashboardFilters.create': LookerDashboardFilter;
	'dashboardFilters.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'dashboardFilters.get': LookerDashboardFilter;
	'dashboardFilters.update': LookerDashboardFilter;
	'dashboardLayoutComponents.get': LookerDashboardLayoutComponent;
	'dashboardLayoutComponents.update': LookerDashboardLayoutComponent;
	'dashboardLayouts.create': LookerDashboardLayout;
	'dashboardLayouts.dashboardLayoutComponents.list': Array<LookerDashboardLayoutComponent>;
	'dashboardLayouts.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'dashboardLayouts.get': LookerDashboardLayout;
	'dashboardLayouts.update': LookerDashboardLayout;
	'dashboards.aggregateTableLookml.get': LookerDashboardAggregateTableLookml;
	'dashboards.certification.update': LookerDashboard;
	'dashboards.copy': LookerDashboard;
	'dashboards.create': LookerDashboard;
	'dashboards.dashboardElements.list': Array<LookerDashboardElement>;
	'dashboards.dashboardFilters.list': Array<LookerDashboardFilter>;
	'dashboards.dashboardLayouts.list': Array<LookerDashboardLayout>;
	'dashboards.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'dashboards.fromLookml.create': LookerDashboard;
	'dashboards.get': LookerDashboard;
	'dashboards.images.get': FileOutput;
	'dashboards.import': LookerDashboard;
	'dashboards.list': Array<LookerDashboardBase>;
	'dashboards.lookml.get': LookerDashboardLookml;
	'dashboards.lookml.import': LookerDashboard;
	'dashboards.lookml.search': Array<LookerDashboard>;
	'dashboards.lookmlCertification.update': LookerDashboard;
	'dashboards.move': LookerDashboard;
	'dashboards.search': Array<LookerDashboard>;
	'dashboards.sync.update': Array<number>;
	'dashboards.update': LookerDashboard;
	'dataActions.create': LookerDataActionResponse;
	'dataActions.form.create': LookerDataActionForm;
	'datagroups.get': LookerDatagroup;
	'datagroups.list': Array<LookerDatagroup>;
	'datagroups.update': LookerDatagroup;
	'derivedTable.graphModel.get': LookerDependencyGraph;
	'derivedTable.graphView.get': LookerDependencyGraph;
	'derivedTable.start.get': LookerMaterializePDT;
	'derivedTable.status.get': LookerMaterializePDT;
	'derivedTable.stop.get': LookerMaterializePDT;
	'dialectInfo.list': Array<LookerDialectInfo>;
	'digestEmailSend.create': LookerDigestEmailSend;
	'digestEmailsEnabled.get': LookerDigestEmails;
	'digestEmailsEnabled.update': LookerDigestEmails;
	'embed.cookielessSession.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'embed.cookielessSessionAcquire.create': LookerEmbedCookielessSessionAcquireResponse;
	'embed.cookielessSessionGenerateTokens.update': LookerEmbedCookielessSessionGenerateTokensResponse;
	'embed.sso.validate': LookerEmbedUrlResponse;
	'embed.ssoUrl.create': LookerEmbedUrlResponse;
	'embed.tokenUrlMe.create': LookerEmbedUrlResponse;
	'embedConfig.secrets.create': LookerEmbedSecret;
	'embedConfig.secrets.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'externalOauthApplications.create': LookerExternalOauthApplication;
	'externalOauthApplications.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'externalOauthApplications.list': Array<LookerExternalOauthApplication>;
	'externalOauthApplications.update': LookerExternalOauthApplication;
	'externalOauthApplications.userState.create': LookerCreateOAuthApplicationUserStateResponse;
	'fetchAndParseSamlIdpMetadata.create': LookerSamlMetadataParseResult;
	'folders.ancestors.list': Array<LookerFolder>;
	'folders.children.list': Array<LookerFolder>;
	'folders.children.search': Array<LookerFolder>;
	'folders.create': LookerFolder;
	'folders.dashboards.list': Array<LookerDashboard>;
	'folders.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'folders.get': LookerFolder;
	'folders.list': Array<LookerFolderBase>;
	'folders.looks.list': Array<LookerLookWithQuery>;
	'folders.parent.get': LookerFolder;
	'folders.search': Array<LookerFolder>;
	'folders.update': LookerFolder;
	'goldenQueries.create': LookerGoldenQuery;
	'goldenQueries.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'goldenQueries.update': LookerGoldenQuery;
	'groups.attributeValues.delete': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'groups.attributeValues.update': LookerUserAttributeGroupValue;
	'groups.create': LookerGroup;
	'groups.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'groups.get': LookerGroup;
	'groups.groups.create': LookerGroup;
	'groups.groups.delete': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'groups.groups.list': Array<LookerGroup>;
	'groups.list': Array<LookerGroup>;
	'groups.search': Array<LookerGroup>;
	'groups.searchWithHierarchy.search': Array<LookerGroupHierarchy>;
	'groups.searchWithRoles.search': Array<LookerGroupSearch>;
	'groups.update': LookerGroup;
	'groups.users.create': LookerUser;
	'groups.users.delete': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'groups.users.list': Array<LookerUser>;
	'integrationHubs.acceptLegalAgreement.create': LookerIntegrationHub;
	'integrationHubs.create': LookerIntegrationHub;
	'integrationHubs.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'integrationHubs.get': LookerIntegrationHub;
	'integrationHubs.health.get': LookerIntegrationHubHealthResult;
	'integrationHubs.list': Array<LookerIntegrationHub>;
	'integrationHubs.update': LookerIntegrationHub;
	'integrations.form.create': LookerDataActionForm;
	'integrations.get': LookerIntegration;
	'integrations.list': Array<LookerIntegration>;
	'integrations.test.create': LookerIntegrationTestResult;
	'integrations.update': LookerIntegration;
	'internal.kdaAnalyze.run': LookerKdaResponsePayload;
	'internalHelpResources.update': LookerInternalHelpResources;
	'internalHelpResourcesContent.get': LookerInternalHelpResourcesContent;
	'internalHelpResourcesContent.update': LookerInternalHelpResourcesContent;
	'internalHelpResourcesEnabled.get': LookerInternalHelpResources;
	'ldapConfig.get': LookerLDAPConfig;
	'ldapConfig.testAuth.update': LookerLDAPConfigTestResult;
	'ldapConfig.testConnection.update': LookerLDAPConfigTestResult;
	'ldapConfig.testUserAuth.update': LookerLDAPConfigTestResult;
	'ldapConfig.testUserInfo.update': LookerLDAPConfigTestResult;
	'ldapConfig.update': LookerLDAPConfig;
	'legacyFeatures.get': LookerLegacyFeature;
	'legacyFeatures.list': Array<LookerLegacyFeature>;
	'legacyFeatures.update': LookerLegacyFeature;
	'locales.list': Array<LookerLocale>;
	'login.create': LookerAccessToken;
	'lookmlModels.create': LookerLookmlModel;
	'lookmlModels.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'lookmlModels.explores.get': LookerLookmlModelExplore;
	'lookmlModels.get': LookerLookmlModel;
	'lookmlModels.list': Array<LookerLookmlModel>;
	'lookmlModels.update': LookerLookmlModel;
	'looks.certification.update': LookerLook;
	'looks.copy': LookerLookWithQuery | LookerLook;
	'looks.create': LookerLookWithQuery;
	'looks.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'looks.get': LookerLookWithQuery;
	'looks.list': Array<LookerLook>;
	'looks.move': LookerLookWithQuery | LookerLook;
	'looks.run':
		| Array<Record<string, LookerJsonValue>>
		| Record<string, LookerJsonValue>;
	'looks.search': Array<LookerLook>;
	'looks.update': LookerLookWithQuery;
	'mergeQueries.create': LookerMergeQuery;
	'mergeQueries.get': LookerMergeQuery;
	'mobile.device.create': LookerMobileToken;
	'mobile.device.delete': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'mobile.device.update': LookerMobileToken;
	'mobile.settings.get': LookerMobileSettings;
	'modelSets.create': LookerModelSet;
	'modelSets.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'modelSets.get': LookerModelSet;
	'modelSets.list': Array<LookerModelSet>;
	'modelSets.search': Array<LookerModelSet>;
	'modelSets.update': LookerModelSet;
	'models.get': LookerModel;
	'models.viewsFieldsSuggestions.get': LookerModelFieldSuggestions;
	'oauthClientApps.create': LookerOauthClientApp;
	'oauthClientApps.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'oauthClientApps.get': LookerOauthClientApp;
	'oauthClientApps.list': Array<LookerOauthClientApp>;
	'oauthClientApps.tokens.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'oauthClientApps.update': LookerOauthClientApp;
	'oauthClientApps.users.create':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'oauthClientApps.users.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'oidcConfig.get': LookerOIDCConfig;
	'oidcConfig.update': LookerOIDCConfig;
	'oidcTestConfigs.create': LookerOIDCConfig;
	'oidcTestConfigs.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'oidcTestConfigs.get': LookerOIDCConfig;
	'parseSamlIdpMetadata.create': LookerSamlMetadataParseResult;
	'passwordConfig.forcePasswordResetAtNextLoginForAllUsers.update': string;
	'passwordConfig.get': LookerPasswordConfig;
	'passwordConfig.update': LookerPasswordConfig;
	'permissionSets.create': LookerPermissionSet;
	'permissionSets.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'permissionSets.get': LookerPermissionSet;
	'permissionSets.list': Array<LookerPermissionSet>;
	'permissionSets.search': Array<LookerPermissionSet>;
	'permissionSets.update': LookerPermissionSet;
	'permissions.list': Array<LookerPermission>;
	'primaryHomepageSections.list': Array<LookerHomepageSection>;
	'projects.asyncDeployRefToProduction.create': LookerAsyncDeployResponse;
	'projects.continuousIntegrationRuns.cancel':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.continuousIntegrationRuns.create':
		| LookerCIRun
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.continuousIntegrationRuns.get': LookerCIRun;
	'projects.continuousIntegrationRuns.search': Array<LookerCIRun>;
	'projects.continuousIntegrationRunsDuplicate.create': LookerCIRun;
	'projects.continuousIntegrationSuites.create': LookerProjectCISuite;
	'projects.continuousIntegrationSuites.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.continuousIntegrationSuites.get': LookerProjectCISuite;
	'projects.continuousIntegrationSuites.list': Array<LookerProjectCISuite>;
	'projects.continuousIntegrationSuites.update': LookerProjectCISuite;
	'projects.create': LookerProject;
	'projects.credential.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.credential.update': LookerRepositoryCredential;
	'projects.credentials.list': Array<LookerRepositoryCredential>;
	'projects.currentWorkspace.get': LookerProjectWorkspace;
	'projects.deployRefToProduction.deploy':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.deployStatus.get': LookerDeployStatusResponse;
	'projects.deployToProduction.deploy':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.files.list': Array<LookerProjectFile>;
	'projects.filesFile.get': LookerProjectFile;
	'projects.get': LookerProject;
	'projects.getValidation':
		| LookerProjectValidationCache
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.gitBranch.create': LookerGitBranch;
	'projects.gitBranch.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.gitBranch.getFindGitBranch': LookerGitBranch;
	'projects.gitBranch.getGitBranch': LookerGitBranch;
	'projects.gitBranch.update': LookerGitBranch;
	'projects.gitBranches.list': Array<LookerGitBranch>;
	'projects.gitConnectionTests.list': Array<LookerGitConnectionTest>;
	'projects.gitConnectionTests.run': LookerGitConnectionTestResult;
	'projects.gitDeployKey.create': {
		/** The response body as text. */
		text: string;
		/** The content type Looker answered with. */
		contentType: string | null;
	};
	'projects.gitDeployKey.get': {
		/** The response body as text. */
		text: string;
		/** The content type Looker answered with. */
		contentType: string | null;
	};
	'projects.list': Array<LookerProject>;
	'projects.lookmlTests.list': Array<LookerLookmlTest>;
	'projects.lookmlTests.run': Array<LookerLookmlTestResult>;
	'projects.manifest.get': LookerManifest;
	'projects.manifestLockAll.create':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.pullFromProduction.create': string;
	'projects.pullFromRemote.create': string;
	'projects.resetToProduction.reset':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.resetToRemote.reset':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.tag.create':
		| LookerProject
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'projects.update': LookerProject;
	'projects.validate': LookerProjectValidation;
	'publicEgressIpAddresses.get': LookerEgressIpAddresses;
	'queries.create': LookerQuery;
	'queries.get': LookerQuery;
	'queries.modelsViews.run':
		| Array<Record<string, LookerJsonValue>>
		| Record<string, LookerJsonValue>;
	'queries.runInlineQuery':
		| Array<Record<string, LookerJsonValue>>
		| Record<string, LookerJsonValue>;
	'queries.runQuery':
		| Array<Record<string, LookerJsonValue>>
		| Record<string, LookerJsonValue>;
	'queries.slug.get': LookerQuery;
	'queryTasks.create': LookerQueryTask;
	'queryTasks.get': LookerQueryTask;
	'queryTasks.multiResults.get': { [key: string]: LookerJsonValue };
	'queryTasks.results.get': string;
	'renderTasks.dashboardElements.create': LookerRenderTask;
	'renderTasks.dashboards.create': LookerRenderTask;
	'renderTasks.get': LookerRenderTask;
	'renderTasks.looks.create': LookerRenderTask;
	'renderTasks.queries.create': LookerRenderTask;
	'renderTasks.results.get': FileOutput;
	'reports.search': Array<LookerReport>;
	'roles.create': LookerRole;
	'roles.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'roles.get': LookerRole;
	'roles.groups.list': Array<LookerGroup>;
	'roles.groups.update': Array<LookerGroup>;
	'roles.list': Array<LookerRole>;
	'roles.search': Array<LookerRole>;
	'roles.searchWithUserCount.search': Array<LookerRoleSearch>;
	'roles.update': LookerRole;
	'roles.users.list': Array<LookerUser>;
	'roles.users.update': Array<LookerUser>;
	'runningQueries.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'runningQueries.list': Array<LookerRunningQueries>;
	'samlConfig.get': LookerSamlConfig;
	'samlConfig.update': LookerSamlConfig;
	'samlTestConfigs.create': LookerSamlConfig;
	'samlTestConfigs.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'samlTestConfigs.get': LookerSamlConfig;
	'scheduledPlans.create': LookerScheduledPlan;
	'scheduledPlans.dashboard.get': Array<LookerScheduledPlan>;
	'scheduledPlans.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'scheduledPlans.get': LookerScheduledPlan;
	'scheduledPlans.list': Array<LookerScheduledPlan>;
	'scheduledPlans.look.get': Array<LookerScheduledPlan>;
	'scheduledPlans.lookmlDashboard.get': Array<LookerScheduledPlan>;
	'scheduledPlans.runOnce.createScheduledPlanRunOnce': LookerScheduledPlan;
	'scheduledPlans.runOnce.createScheduledPlanRunOnceById': LookerScheduledPlan;
	'scheduledPlans.search': Array<LookerScheduledPlan>;
	'scheduledPlans.space.get': Array<LookerScheduledPlan>;
	'scheduledPlans.update': LookerScheduledPlan;
	'selfServiceModels.allowedConnections.list': Array<string>;
	'selfServiceModels.certification.update': LookerCertification;
	'selfServiceModels.lookml.get': string;
	'selfServiceModels.upload.create': LookerUploadedModel;
	'session.get': LookerApiSession;
	'session.update': LookerApiSession;
	'sessionConfig.get': LookerSessionConfig;
	'sessionConfig.update': LookerSessionConfig;
	'setting.get': LookerSetting;
	'setting.update': LookerSetting;
	'smtpSettings.create': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'smtpStatus.get': LookerSmtpStatus;
	'sqlInterfaceQueries.create': LookerSqlInterfaceQuery;
	'sqlInterfaceQueries.metadata.get': LookerSqlInterfaceQueryMetadata;
	'sqlInterfaceQueries.run':
		| Array<Record<string, LookerJsonValue>>
		| Record<string, LookerJsonValue>;
	'sqlQueries.create': LookerSqlQuery;
	'sqlQueries.get': LookerSqlQuery;
	'sqlQueries.run':
		| Array<Record<string, LookerJsonValue>>
		| Record<string, LookerJsonValue>;
	'sshPublicKey.get': LookerSshPublicKey;
	'sshServer.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'sshServer.get': LookerSshServer;
	'sshServer.test.get': LookerSshServer;
	'sshServer.update': LookerSshServer;
	'sshServers.create': LookerSshServer;
	'sshServers.list': Array<LookerSshServer>;
	'sshTunnel.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'sshTunnel.get': LookerSshTunnel;
	'sshTunnel.test.get': LookerSshTunnel;
	'sshTunnel.update': LookerSshTunnel;
	'sshTunnels.create': LookerSshTunnel;
	'sshTunnels.list': Array<LookerSshTunnel>;
	'supportAccess.allowlist.create': Array<LookerSupportAccessAllowlistEntry>;
	'supportAccess.allowlist.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'supportAccess.allowlist.list': Array<LookerSupportAccessAllowlistEntry>;
	'supportAccess.disable.update': LookerSupportAccessStatus;
	'supportAccess.enable.update': LookerSupportAccessStatus;
	'supportAccess.status.get': LookerSupportAccessStatus;
	'themes.active.list': Array<LookerTheme>;
	'themes.create': LookerTheme;
	'themes.defaultTheme.get': LookerTheme;
	'themes.defaultTheme.update': LookerTheme;
	'themes.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'themes.get': LookerTheme;
	'themes.list': Array<LookerTheme>;
	'themes.search': Array<LookerTheme>;
	'themes.themeOrDefault.get': LookerTheme;
	'themes.update': LookerTheme;
	'themes.validate':
		| (LookerValidationError | string)
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'timezones.list': Array<LookerTimezone>;
	'userAttributes.create': LookerUserAttribute;
	'userAttributes.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'userAttributes.get': LookerUserAttribute;
	'userAttributes.groupValues.create': Array<LookerUserAttributeGroupValue>;
	'userAttributes.groupValues.list': Array<LookerUserAttributeGroupValue>;
	'userAttributes.list': Array<LookerUserAttribute>;
	'userAttributes.update': LookerUserAttribute;
	'userDbConnections.delete': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'userDbConnections.list': Array<LookerUserDbConnection>;
	'userDbConnections.update': LookerUserDbConnection;
	'userLoginLockout.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'userLoginLockouts.list': Array<LookerUserLoginLockout>;
	'userLoginLockouts.search': Array<LookerUserLoginLockout>;
	'users.attributeValues.delete': {
		/** Looker accepted the call; it answered with no body. */
		success: true;
	};
	'users.attributeValues.list': Array<LookerUserAttributeWithValue>;
	'users.attributeValues.update': LookerUserAttributeWithValue;
	'users.create': LookerUser;
	'users.credential.get': LookerUser;
	'users.credentialsApi3.create': LookerCreateCredentialsApi3;
	'users.credentialsApi3.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.credentialsApi3.get': LookerCredentialsApi3;
	'users.credentialsApi3.list': Array<LookerCredentialsApi3>;
	'users.credentialsApi3.update': LookerCredentialsApi3;
	'users.credentialsEmail.create': LookerCredentialsEmail;
	'users.credentialsEmail.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.credentialsEmail.get': LookerCredentialsEmail;
	'users.credentialsEmail.update': LookerCredentialsEmail;
	'users.credentialsEmailPasswordReset.create': LookerCredentialsEmail;
	'users.credentialsEmailSendPasswordReset.create': LookerCredentialsEmail;
	'users.credentialsEmbed.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.credentialsEmbed.get': LookerCredentialsEmbed;
	'users.credentialsEmbed.list': Array<LookerCredentialsEmbed>;
	'users.credentialsGoogle.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.credentialsGoogle.get': LookerCredentialsGoogle;
	'users.credentialsLdap.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.credentialsLdap.get': LookerCredentialsLDAP;
	'users.credentialsLookerOpenid.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.credentialsLookerOpenid.get': LookerCredentialsLookerOpenid;
	'users.credentialsOidc.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.credentialsOidc.get': LookerCredentialsOIDC;
	'users.credentialsSaml.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.credentialsSaml.get': LookerCredentialsSaml;
	'users.credentialsTotp.create': LookerCredentialsTotp;
	'users.credentialsTotp.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.credentialsTotp.get': LookerCredentialsTotp;
	'users.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.embedUser.create': LookerUserPublic;
	'users.get': LookerUser;
	'users.list': Array<LookerUser>;
	'users.me': LookerUser;
	'users.roles.list': Array<LookerRole>;
	'users.roles.update': Array<LookerRole>;
	'users.search': Array<LookerUser>;
	'users.searchNames.search': Array<LookerUser>;
	'users.serviceAccounts.create': LookerServiceAccount;
	'users.serviceAccounts.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.serviceAccounts.update': LookerServiceAccount;
	'users.sessions.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'users.sessions.get': LookerSession;
	'users.sessions.list': Array<LookerSession>;
	'users.update': LookerUser;
	'users.updateEmails.create': LookerUser;
	'versions.get': LookerApiVersion;
	'workforceConfig.get': LookerWorkforceConfig;
	'workforceConfig.update': LookerWorkforceConfig;
	'workforceTestConfigs.create': LookerWorkforceConfig;
	'workforceTestConfigs.delete':
		| string
		| {
				/** Looker accepted the call; it answered with no body. */ success: true;
		  };
	'workforceTestConfigs.get': LookerWorkforceConfig;
	'workspaces.get': LookerWorkspace;
	'workspaces.list': Array<LookerWorkspace>;
};
