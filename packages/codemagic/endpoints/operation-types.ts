// Generated from Codemagic's OpenAPI spec plus 7 legacy routes from its docs pages (https://codemagic.io/api/v3/schema/openapi.json,
// fetched 2026-12-08); codemagic-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every field optional and nullable and keep unknown fields, matching how
// the zod output schemas parse. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type CodemagicJsonValue =
	| null
	| boolean
	| number
	| string
	| CodemagicJsonValue[]
	| { [key: string]: CodemagicJsonValue | undefined };

export const CODEMAGIC_OPERATION_IDS = [
	'analytics.getBuildDurationPercentiles',
	'analytics.getBuilds',
	'analytics.getBuildsByStatus',
	'analytics.getBuildsByStatusOverTime',
	'analytics.getQueuedTimePercentiles',
	'analytics.getSummary',
	'apps.add',
	'apps.addPrivate',
	'apps.get',
	'apps.list',
	'apps.listForTeam',
	'apps.listWorkflows',
	'artifacts.createPublicUrl',
	'artifacts.download',
	'auditLog.deleteConnector',
	'auditLog.download',
	'auditLog.getConnector',
	'auditLog.updateConnector',
	'billing.cards.list',
	'billing.customer.get',
	'billing.customer.setDefaultPaymentMethod',
	'billing.invoices.list',
	'billing.previewInvoice',
	'billing.subscriptions.applyPromotionCode',
	'billing.subscriptions.cancel',
	'billing.subscriptions.create',
	'billing.subscriptions.get',
	'billing.subscriptions.getInvoicePreview',
	'billing.subscriptions.list',
	'billing.subscriptions.listInvoices',
	'billing.subscriptions.setDefaultPaymentMethod',
	'billing.updateFeatures',
	'buildSchedules.create',
	'buildSchedules.delete',
	'buildSchedules.list',
	'buildSchedules.update',
	'builds.cancel',
	'builds.get',
	'builds.getRemoteAccess',
	'builds.list',
	'builds.listActions',
	'builds.start',
	'caches.delete',
	'caches.deleteAll',
	'caches.list',
	'codePush.accessKeys.create',
	'codePush.accessKeys.delete',
	'codePush.accessKeys.list',
	'codePush.deploymentKeys.list',
	'codePush.deployments.getUsage',
	'codePush.getAccount',
	'codePush.getUsage',
	'codePush.projects.list',
	'codePush.releases.list',
	'dashboards.get',
	'dashboards.listBuilds',
	'dashboards.rename',
	'externalRecipients.add',
	'externalRecipients.list',
	'externalRecipients.remove',
	'invitations.create',
	'invitations.getByCode',
	'invitations.list',
	'invitations.revoke',
	'members.list',
	'members.remove',
	'members.update',
	'meta.get',
	'meta.getShorebird',
	'previews.get',
	'previews.getShared',
	'previews.list',
	'previews.share',
	'previews.start',
	'previews.stop',
	'teams.get',
	'teams.getAllowedEmailDomains',
	'teams.list',
	'teams.listRoles',
	'teams.transferOwnership',
	'teams.updateAllowedEmailDomains',
	'testerGroups.contacts.delete',
	'testerGroups.contacts.import',
	'testerGroups.contacts.list',
	'testerGroups.create',
	'testerGroups.delete',
	'testerGroups.get',
	'testerGroups.list',
	'testerGroups.update',
	'user.get',
	'user.getPreferences',
	'user.getTeamPermissions',
	'user.listNotifications',
	'user.revokeApiKey',
	'user.updatePreferences',
	'user.updateProfile',
	'variableGroups.createForApp',
	'variableGroups.createForTeam',
	'variableGroups.delete',
	'variableGroups.get',
	'variableGroups.listForApp',
	'variableGroups.listForTeam',
	'variableGroups.update',
	'variables.delete',
	'variables.get',
	'variables.import',
	'variables.list',
	'variables.update',
] as const;

export type CodemagicOperationId = (typeof CODEMAGIC_OPERATION_IDS)[number];

export type CodemagicAdvancedSecurityUpdateInput = {
	/** Whether access is restricted to the selected applications. */
	enabled: boolean;
	/** IDs of applications that can access the group's variables. Must contain at least one application when advanced security is enabled, and must be empty when it is disabled. */
	selected_apps: Array<string>;
};

export type CodemagicAppRoleGrantCreateInput = {
	app_id: string;
	role: CodemagicAssignableAppRoleInput;
	scope: 'app';
};

/** An app role a member or an invitee can hold. */
export type CodemagicAssignableAppRoleInput = 'app_developer' | 'app_viewer';

/** A team role that can be granted to a member or an invitee. Ownership can't be granted. */
export type CodemagicAssignableTeamRoleInput = 'admin' | 'member';

/** How often a subscription is billed. */
export type CodemagicBillingIntervalInput = 'monthly' | 'annual';

export type CodemagicBuildEnvironmentInput = {
	/** Environment variables for the build, keyed by variable name. */
	variables?: { [key: string]: string } | null;
	/** Variable groups to make available to the build. */
	groups?: Array<string> | null;
	/** Software versions to install for the build, keyed by software. */
	software_versions?: { [key: string]: string } | null;
};

/** The build machine a build runs on, overriding the instance type the workflow declares. */
export type CodemagicBuildInstanceTypeInput =
	| 'mac_mini_m2'
	| 'mac_mini_m4'
	| 'mac_studio_m4_max'
	| 'linux_x2'
	| 'linux_x4'
	| 'windows_x2';

/** Build statuses that build listings can be filtered by. */
export type CodemagicBuildStatusFilterInput =
	| 'queued'
	| 'waiting'
	| 'building'
	| 'finished'
	| 'failed'
	| 'canceled'
	| 'timeout'
	| 'skipped';

export type CodemagicEnvironmentVariableCreateInput = {
	name: string;
	value: string;
};

/** Whether access comes from a team role (`team`) or app grants (`app`). */
export type CodemagicGrantScopeInput = 'team' | 'app';

/** A role an invitation can grant, to filter invitations by. */
export type CodemagicInvitationRoleFilterInput =
	| 'admin'
	| 'member'
	| 'app_developer'
	| 'app_viewer';

export type CodemagicInvoicePreviewLineItemCreateInput = {
	product_id: string;
	/** Required for metered products, not allowed for fixed-rate products. */
	quantity?: number | null;
};

/** The name of the usage metric to retrieve. */
export type CodemagicOtaDeploymentUsageMetricInput =
	| 'download_count'
	| 'deployment_succeeded_count'
	| 'deployment_failed_count';

/** Kind of payment method. */
export type CodemagicPaymentMethodTypeInput = 'card';

export type CodemagicPinnedAppsUpdateInput = {
	team_id: string;
	app_ids: Array<string>;
};

/** The product line a subscription belongs to. */
export type CodemagicProductCategoryInput = 'cicd' | 'codepush';

/** A product that can be added to a subscription. */
export type CodemagicProductSlugInput = 'cicd' | 'codepush';

/** A role that can be held in a team. A personal account is held only as `owner`. */
export type CodemagicRoleNameInput =
	| 'owner'
	| 'admin'
	| 'member'
	| 'app_developer'
	| 'app_viewer';

export type CodemagicSubscriptionCardCreateInput = {
	/** ID of the saved payment method to charge, at the payment provider. */
	provider_id: string;
};

/** Pricing models a subscription can be created with. */
export type CodemagicSubscriptionCreatePricingModelInput =
	| 'flat_rate'
	| 'usage_based';

export type CodemagicSubscriptionItemCreateInput = {
	product_slug: CodemagicProductSlugInput;
};

export type CodemagicTeamRoleGrantCreateInput = {
	role: CodemagicAssignableTeamRoleInput;
	scope: 'team';
};

/** The web app's color theme. `system` follows the operating system. */
export type CodemagicThemeInput = 'light' | 'dark' | 'system';

/** Day of the week. */
export type CodemagicWeekdayInput =
	| 'monday'
	| 'tuesday'
	| 'wednesday'
	| 'thursday'
	| 'friday'
	| 'saturday'
	| 'sunday';

/** Where configuration is defined: in `codemagic.yaml` (`file`) or in the Workflow Editor (`ui`). */
export type CodemagicWorkflowSourceInput = 'file' | 'ui';

export type CodemagicAdvancedSecurity = {
	/** Whether access is restricted to the selected applications. */
	enabled?: boolean | null;
	/** IDs of applications that can access the group's variables. Empty if advanced security is disabled */
	selected_apps?: Array<string> | null;
};

export type CodemagicAllowedEmailDomains = {
	/** Domains matched exactly: `example.com` does not cover `mail.example.com`. Empty when emails may go to any address. */
	domains?: Array<string> | null;
};

export type CodemagicAllowedEmailDomainsNoPagination = {
	data?: CodemagicAllowedEmailDomains | null;
};

export type CodemagicAnalyticsMeta = {
	/** Start of the period. */
	period_from?: string | null;
	/** End of the period. */
	period_to?: string | null;
	/** Bucket size of the series: `1d` for days, `1w` for weeks. */
	interval?: string | null;
};

export type CodemagicAnalyticsPeriodMeta = {
	/** Start of the period. */
	period_from?: string | null;
	/** End of the period. */
	period_to?: string | null;
};

export type CodemagicAppGrant = {
	app_id?: string | null;
	role?: CodemagicAssignableAppRole | null;
};

/** A permission that applies to an app. Granted by a team role, it applies to every app of the team. */
export type CodemagicAppPermission = string;

export type CodemagicAppPreview = {
	id?: string | null;
	/** Public key for embedding the preview stream. */
	streaming_public_key?: string | null;
	platform?: CodemagicDevicePlatform | null;
	app?: CodemagicApplicationRef | null;
	build?: CodemagicPreviewBuild | null;
	artifact?: CodemagicPreviewArtifact | null;
	created_at?: string | null;
	/** When the preview stops and can no longer be streamed. */
	expires_at?: string | null;
	deleted_at?: string | null;
};

export type CodemagicAppPreviewClassicPagination = {
	data?: Array<CodemagicAppPreview> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicAppPreviewNoPagination = {
	data?: CodemagicAppPreview | null;
};

export type CodemagicAppRoleGrant = {
	app_id?: string | null;
	role?: CodemagicAssignableAppRole | null;
	scope?: string | null;
};

/** Progress of App Store Connect processing for the build's uploaded binaries. */
export type CodemagicAppStoreConnectTaskStatus = string;

export type CodemagicApplication = {
	id?: string | null;
	name?: string | null;
	/** ID of the team that owns the application. */
	team_id?: string | null;
	repository?: CodemagicRepository | null;
	settings_source?: CodemagicWorkflowSource | null;
	/** URL of the application icon, if there is one. */
	icon_url?: string | null;
	/** The application's project type, such as `flutter-app`, if set. */
	project_type?: string | null;
	/** ID of the application's latest build, if any. */
	last_build_id?: string | null;
	/** Whether the application is archived. */
	archived?: boolean | null;
};

export type CodemagicApplicationClassicPagination = {
	data?: Array<CodemagicApplication> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicApplicationNoPagination = {
	data?: CodemagicApplication | null;
};

export type CodemagicApplicationRef = {
	id?: string | null;
	name?: string | null;
	/** URL of the application icon, if there is one. */
	icon_url?: string | null;
};

export type CodemagicApplicationSummary = {
	id?: string | null;
	name?: string | null;
	/** URL of the application icon, if there is one. */
	icon_url?: string | null;
	/** ID of the application's latest build, if any. */
	last_build_id?: string | null;
	/** Whether the application is archived. */
	archived?: boolean | null;
};

export type CodemagicApplicationSummaryClassicPagination = {
	data?: Array<CodemagicApplicationSummary> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicArtifact = {
	/** File name of the artifact. */
	name?: string | null;
	/** Size of the artifact in bytes. */
	size_in_bytes?: number | null;
	type?: CodemagicArtifactType | null;
	/** Version code of the app in the artifact, if known. */
	version_code?: string | null;
	/** Version name of the app in the artifact, if known. */
	version_name?: string | null;
	/** What artifacts.download and artifacts.createPublicUrl take for this artifact. Absent when Codemagic's download URL does not have the /artifacts/<group>/<id>/<file> form. */
	download?: {
		artifact_group?: string | null;
		artifact_id?: string | null;
		file_name?: string | null;
	} | null;
};

/** The kind of file a build artifact is. */
export type CodemagicArtifactType = string;

/** An app role a member or an invitee can hold. */
export type CodemagicAssignableAppRole = string;

/** A team role that can be granted to a member or an invitee. Ownership can't be granted. */
export type CodemagicAssignableTeamRole = string;

export type CodemagicAuditLogConnector = {
	enabled?: boolean | null;
	/** Name of the S3 bucket. */
	aws_bucket_name?: string | null;
	/** AWS access key ID used to write to the bucket. */
	aws_access_key_id?: string | null;
	/** Result of the latest export. */
	last_sync_result?: string | null;
};

export type CodemagicAuditLogConnectorNoPagination = {
	data?: CodemagicAuditLogConnector | null;
};

export type CodemagicBuild = {
	id?: string | null;
	/** ID of the application the build belongs to. */
	app_id?: string | null;
	workflow?: CodemagicWorkflow | null;
	/** Machine type the build ran on, if known. */
	instance_type?: string | null;
	status?: CodemagicBuildStatus | null;
	/** Sequential number of the build within its workflow. */
	index?: number | null;
	/** Files the build produced. */
	artifacts?: Array<CodemagicArtifact> | null;
	/** Labels attached to the build. */
	labels?: Array<string> | null;
	release_notes?: Array<CodemagicReleaseNote> | null;
	created_at?: string | null;
	config?: CodemagicBuildConfig | null;
	/** Whether remote access to the build machine is enabled. */
	remote_access_enabled?: boolean | null;
	/** Priority of the build in the build queue. */
	priority?: number | null;
	/** The commit the build ran on, if known. */
	commit?: CodemagicCommit | null;
	/** Git branch the build ran from, if any. */
	branch?: string | null;
	/** Git tag the build ran from, if any. */
	tag?: string | null;
	/** The pull request the build ran for, if any. */
	pull_request?: CodemagicPullRequest | null;
	/** Status of publishing the build to App Store Connect, if it was published there. */
	app_store_connect_status?: CodemagicAppStoreConnectTaskStatus | null;
	/** Values of the workflow inputs the build was started with. */
	build_inputs?: { [key: string]: string | boolean | number } | null;
	/** When the build started running, if it has. */
	started_at?: string | null;
	/** When the build finished, if it has. */
	finished_at?: string | null;
};

export type CodemagicBuildAction = {
	id?: string | null;
	name?: string | null;
	type?: CodemagicBuildActionType | null;
	has_test_results?: boolean | null;
	/** The script the step ran, if any. */
	script?: string | null;
	status?: CodemagicBuildActionStatus | null;
	started_at?: string | null;
	finished_at?: string | null;
};

export type CodemagicBuildActionClassicPagination = {
	data?: Array<CodemagicBuildAction> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

/** How a build step ended. */
export type CodemagicBuildActionStatus = string;

/** The kind of step a build action is. Custom scripts are `script`. */
export type CodemagicBuildActionType = string;

export type CodemagicBuildAnalytics = {
	series?: Array<CodemagicBuildCountsBucket> | null;
	meta?: CodemagicAnalyticsMeta | null;
};

export type CodemagicBuildAnalyticsNoPagination = {
	data?: CodemagicBuildAnalytics | null;
};

export type CodemagicBuildConfig = {
	/** Flutter build mode, such as `release`, if set. */
	flutter_mode?: string | null;
	/** Shorebird mode, if Shorebird is enabled. */
	shorebird_mode?: string | null;
	flutter_version?: string | null;
	xcode_version?: string | null;
	/** Platforms the build targets. */
	platforms?: Array<string> | null;
};

export type CodemagicBuildCountsBucket = {
	/** Start of the bucket. */
	date?: string | null;
	/** Number of builds created in the bucket. */
	count?: number | null;
};

export type CodemagicBuildNoPagination = {
	data?: CodemagicBuild | null;
};

export type CodemagicBuildSchedule = {
	id?: string | null;
	/** Workflow the schedule builds: a workflow id from the Workflow Editor, or the workflow key in `codemagic.yaml` for file workflows. */
	workflow_id?: string | null;
	workflow_source?: CodemagicWorkflowSource | null;
	/** Branch the scheduled build runs on. */
	branch?: string | null;
	/** Days of the week the build runs on. */
	weekdays?: Array<CodemagicWeekday> | null;
	/** Hour of the day, in UTC, the build starts at. */
	hour?: number | null;
};

export type CodemagicBuildScheduleClassicPagination = {
	data?: Array<CodemagicBuildSchedule> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicBuildScheduleNoPagination = {
	data?: CodemagicBuildSchedule | null;
};

/** The stage a build is at, or how it ended. */
export type CodemagicBuildStatus = string;

export type CodemagicBuildStatusCount = {
	/** Number of builds. */
	count?: number | null;
	/** Share of the builds that finished, failed, were canceled or timed out, from 0 to 100. */
	percentage?: number | null;
};

export type CodemagicBuildSummary = {
	id?: string | null;
	/** ID of the application the build belongs to. */
	app_id?: string | null;
	workflow?: CodemagicWorkflow | null;
	/** Machine type the build ran on, if known. */
	instance_type?: string | null;
	status?: CodemagicBuildStatus | null;
	/** Sequential number of the build within its workflow. */
	index?: number | null;
	/** Files the build produced. */
	artifacts?: Array<CodemagicArtifact> | null;
	/** Labels attached to the build. */
	labels?: Array<string> | null;
	release_notes?: Array<CodemagicReleaseNote> | null;
	created_at?: string | null;
	/** Priority of the build in the build queue. */
	priority?: number | null;
	/** The commit the build ran on, if known. */
	commit?: CodemagicCommit | null;
	/** Git branch the build ran from, if any. */
	branch?: string | null;
	/** Git tag the build ran from, if any. */
	tag?: string | null;
	/** The pull request the build ran for, if any. */
	pull_request?: CodemagicPullRequest | null;
	/** Status of publishing the build to App Store Connect, if it was published there. */
	app_store_connect_status?: CodemagicAppStoreConnectTaskStatus | null;
	/** When the build started running, if it has. */
	started_at?: string | null;
	/** When the build finished, if it has. */
	finished_at?: string | null;
};

export type CodemagicBuildSummaryCursorPagination = {
	data?: Array<CodemagicBuildSummary> | null;
	page_size?: number | null;
	cursor?: CodemagicJsonValue | null;
};

export type CodemagicBuildsByStatus = {
	finished?: CodemagicBuildStatusCount | null;
	failed?: CodemagicBuildStatusCount | null;
	canceled?: CodemagicBuildStatusCount | null;
	timeout?: CodemagicBuildStatusCount | null;
	meta?: CodemagicAnalyticsPeriodMeta | null;
};

export type CodemagicBuildsByStatusBucket = {
	/** Start of the bucket. */
	date?: string | null;
	finished?: CodemagicBuildStatusCount | null;
	failed?: CodemagicBuildStatusCount | null;
	canceled?: CodemagicBuildStatusCount | null;
	timeout?: CodemagicBuildStatusCount | null;
};

export type CodemagicBuildsByStatusNoPagination = {
	data?: CodemagicBuildsByStatus | null;
};

export type CodemagicBuildsByStatusOverTime = {
	series?: Array<CodemagicBuildsByStatusBucket> | null;
	meta?: CodemagicAnalyticsMeta | null;
};

export type CodemagicBuildsByStatusOverTimeNoPagination = {
	data?: CodemagicBuildsByStatusOverTime | null;
};

export type CodemagicCard = {
	/** ID at the payment provider. */
	provider_id?: string | null;
	owner?: CodemagicCardOwner | null;
	card?: CodemagicCardDetails | null;
};

export type CodemagicCardCursorPagination = {
	data?: Array<CodemagicCard> | null;
	page_size?: number | null;
	cursor?: string | null;
};

export type CodemagicCardDetails = {
	brand?: string | null;
	exp_month?: number | null;
	exp_year?: number | null;
	last4?: string | null;
};

export type CodemagicCardOwner = {
	name?: string | null;
};

export type CodemagicCodemagicMeta = {
	/** A list of IP blocks used by build machines to clone the Git repository. Whitelist these IP blocks if your repository is behind a firewall. For more information, see [Firewall configuration for privately hosted… */
	address_prefixes?: Array<string> | null;
	/** A list of IP blocks used by your Android and iOS apps to make network requests. Whitelist these IP blocks if your backend is behind a firewall. For more information, see [Previewing apps in the browser](https://docs.codemagic.io/yaml-testing/app-preview/). */
	simulator_address_prefixes?: Array<string> | null;
};

export type CodemagicCodemagicMetaNoPagination = {
	data?: CodemagicCodemagicMeta | null;
};

export type CodemagicCommit = {
	hash?: string | null;
	/** URL of the commit author's avatar, if known. */
	avatar_url?: string | null;
	author_name?: string | null;
	author_email?: string | null;
	message?: string | null;
	/** Web URL of the commit, if known. */
	url?: string | null;
};

export type CodemagicCustomer = {
	default_payment_method?: CodemagicPaymentMethod | null;
};

export type CodemagicDashboardBuild = {
	id?: string | null;
	app?: CodemagicApplicationRef | null;
	workflow?: CodemagicWorkflow | null;
	status?: CodemagicBuildStatus | null;
	/** Sequential number of the build within its workflow. */
	index?: number | null;
	/** Files the build produced. */
	artifacts?: Array<CodemagicArtifact> | null;
	/** Labels attached to the build. */
	labels?: Array<string> | null;
	release_notes?: Array<CodemagicReleaseNote> | null;
	created_at?: string | null;
	/** The commit the build ran on, if known. */
	commit?: CodemagicCommit | null;
	/** Git branch the build ran from, if any. */
	branch?: string | null;
	/** Git tag the build ran from, if any. */
	tag?: string | null;
	/** The pull request the build ran for, if any. */
	pull_request?: CodemagicPullRequest | null;
	/** When the build started running, if it has. */
	started_at?: string | null;
	/** When the build finished, if it has. */
	finished_at?: string | null;
};

export type CodemagicDashboardBuildCursorPagination = {
	data?: Array<CodemagicDashboardBuild> | null;
	page_size?: number | null;
	cursor?: CodemagicJsonValue | null;
};

/** Kind of a saved payment method. */
export type CodemagicDefaultPaymentMethodType = string;

/** Mobile platform an app preview runs on. */
export type CodemagicDevicePlatform = string;

/** How long a discount applies: to one invoice, for a fixed number of months, or indefinitely. */
export type CodemagicDiscountDuration = string;

export type CodemagicDurationPercentile = {
	/** Percentile, from 1 to 99. */
	percentile?: number | null;
	/** Duration in seconds. */
	duration?: number | null;
};

export type CodemagicDurationPercentiles = {
	percentiles?: Array<CodemagicDurationPercentile> | null;
	meta?: CodemagicAnalyticsPeriodMeta | null;
};

export type CodemagicDurationPercentilesNoPagination = {
	data?: CodemagicDurationPercentiles | null;
};

export type CodemagicEnvironmentVariable = {
	id?: string | null;
	name?: string | null;
	/** `null` for secure variables. */
	value?: string | null;
	/** Whether the value is stored encrypted and hidden from responses. */
	secure?: boolean | null;
};

export type CodemagicEnvironmentVariableClassicPagination = {
	data?: Array<CodemagicEnvironmentVariable> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicEnvironmentVariableNoPagination = {
	data?: CodemagicEnvironmentVariable | null;
};

export type CodemagicExternalRecipient = {
	id?: string | null;
	email?: string | null;
	status?: CodemagicExternalRecipientStatus | null;
	created_at?: string | null;
	confirmed_at?: string | null;
	last_delivery_event?: string | null;
};

export type CodemagicExternalRecipientClassicPagination = {
	data?: Array<CodemagicExternalRecipient> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

/** Email consent state of an external recipient. Everyone except `pending` and `rejected` recipients gets email. */
export type CodemagicExternalRecipientStatus = string;

/** Whether access comes from a team role (`team`) or app grants (`app`). */
export type CodemagicGrantScope = string;

export type CodemagicInvitation = {
	id?: string | null;
	email?: string | null;
	roles?: Array<CodemagicTeamRoleGrant | CodemagicAppRoleGrant> | null;
	status?: CodemagicInvitationStatus | null;
	created_at?: string | null;
	expires_at?: string | null;
};

export type CodemagicInvitationClassicPagination = {
	data?: Array<CodemagicInvitation> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicInvitationNoPagination = {
	data?: CodemagicInvitation | null;
};

/** Whether an invitation is still open, was accepted, or was revoked. */
export type CodemagicInvitationStatus = string;

export type CodemagicInvoice = {
	/** ID at the payment provider. */
	provider_id?: string | null;
	status?: CodemagicInvoiceStatus | null;
	/** Amount in US cents. */
	total?: number | null;
	created_at?: string | null;
	billing_reason?: string | null;
	url?: string | null;
};

export type CodemagicInvoiceCursorPagination = {
	data?: Array<CodemagicInvoice> | null;
	page_size?: number | null;
	cursor?: string | null;
};

export type CodemagicInvoiceDiscount = {
	name?: string | null;
	source?: string | null;
	/** Amount in US cents. */
	amount?: number | null;
	/** Amount that will be taken off the subtotal. */
	amount_off?: number | null;
	/** Three-letter ISO code for the currency of the amount to take off. */
	currency?: string | null;
	/** Percent that will be taken off the subtotal. */
	percent_off?: string | null;
	duration?: CodemagicDiscountDuration | null;
	/** If duration is repeating, the number of months the coupon applies, null otherwise. */
	duration_in_months?: number | null;
};

export type CodemagicInvoiceLineItem = {
	description?: string | null;
	/** Amount in US cents. */
	amount?: number | null;
	/** Decimal value serialized as a string to avoid floating-point precision loss. */
	unit_amount?: string | null;
	quantity?: number | null;
};

export type CodemagicInvoicePreview = {
	currency?: string | null;
	period_start?: string | null;
	period_end?: string | null;
	line_items?: Array<CodemagicInvoiceLineItem> | null;
	/** Amount in US cents. */
	subtotal?: number | null;
	discounts?: Array<CodemagicInvoiceDiscount> | null;
	/** Amount in US cents. */
	total_excluding_tax?: number | null;
	taxes?: Array<CodemagicInvoiceTax> | null;
	/** Amount in US cents. */
	total?: number | null;
};

export type CodemagicInvoicePreviewNoPagination = {
	data?: CodemagicInvoicePreview | null;
};

/** The stage an invoice is at: being prepared, awaiting payment, paid, written off as uncollectible, or voided. */
export type CodemagicInvoiceStatus = string;

export type CodemagicInvoiceTax = {
	description?: string | null;
	/** Decimal value serialized as a string to avoid floating-point precision loss. */
	percentage?: string | null;
	/** Optional decimal value serialized as a string to avoid floating-point precision loss. */
	effective_percentage?: string | null;
	/** Amount in US cents. */
	amount?: number | null;
	/** Amount in US cents. */
	taxable_amount?: number | null;
};

/** The app that was added: the app fields, or the same fields under `application` (POST /apps/new). */
export type CodemagicLegacyAddedApplication = {
	/** The app id. */
	_id?: string | null;
	/** The app's name. */
	appName?: string | null;
	application?: CodemagicLegacyApplication | null;
};

/** An app as the legacy apps routes return it. */
export type CodemagicLegacyApplication = {
	/** The app id (the app_id the v3 routes take). */
	_id?: string | null;
	/** The app's name, taken from the repository name. */
	appName?: string | null;
};

/** A build cache of an app. */
export type CodemagicLegacyCache = {
	/** The cache id. */
	_id?: string | null;
	/** The app the cache belongs to. */
	appId?: string | null;
	/** When a build last used the cache. */
	lastUsed?: string | null;
	/** Size in bytes. */
	size?: number | null;
	/** The workflow the cache belongs to. */
	workflowId?: string | null;
};

/** Caches Codemagic started deleting (asynchronously). */
export type CodemagicLegacyCacheDeletion = {
	/** Ids of the caches being deleted. */
	caches?: Array<string> | null;
	message?: string | null;
};

export type CodemagicNotification = {
	id?: string | null;
	category?: CodemagicNotificationCategory | null;
	body_text?: string | null;
	cta_text?: string | null;
	cta_url?: string | null;
};

/** Kind of user notification. */
export type CodemagicNotificationCategory = string;

export type CodemagicNotificationClassicPagination = {
	data?: Array<CodemagicNotification> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicOtaAccessKey = {
	id?: string | null;
	name?: string | null;
	created_by?: string | null;
	created_at?: string | null;
	expires_at?: string | null;
};

export type CodemagicOtaAccessKeyClassicPagination = {
	data?: Array<CodemagicOtaAccessKey> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicOtaAccessKeyWithToken = {
	id?: string | null;
	name?: string | null;
	created_by?: string | null;
	created_at?: string | null;
	expires_at?: string | null;
	/** The access key's token. Returned only once, on creation. */
	token?: string | null;
};

export type CodemagicOtaAccessKeyWithTokenNoPagination = {
	data?: CodemagicOtaAccessKeyWithToken | null;
};

export type CodemagicOtaAvailability = {
	status?: CodemagicOtaAvailabilityStatus | null;
	/** Team that CodePush is enabled for, if any. */
	team_id?: string | null;
};

export type CodemagicOtaAvailabilityNoPagination = {
	data?: CodemagicOtaAvailability | null;
};

/** Whether CodePush is available to the user's team. */
export type CodemagicOtaAvailabilityStatus = string;

export type CodemagicOtaDeployment = {
	id?: string | null;
	name?: string | null;
};

export type CodemagicOtaDeploymentKey = {
	name?: string | null;
	key?: string | null;
};

export type CodemagicOtaDeploymentKeyClassicPagination = {
	data?: Array<CodemagicOtaDeploymentKey> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicOtaDeploymentRelease = {
	version?: string | null;
	application_version?: string | null;
	released_at?: string | null;
	status?: CodemagicOtaDeploymentReleaseStatus | null;
	summary?: Array<CodemagicOtaUsageTotal> | null;
};

export type CodemagicOtaDeploymentReleaseClassicPagination = {
	data?: Array<CodemagicOtaDeploymentRelease> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

/** Whether a CodePush release is served to devices. */
export type CodemagicOtaDeploymentReleaseStatus = string;

export type CodemagicOtaDeploymentUsage = {
	series?: Array<CodemagicOtaUsageSeries> | null;
	meta?: CodemagicOtaUsagePeriod | null;
};

export type CodemagicOtaDeploymentUsageNoPagination = {
	data?: CodemagicOtaDeploymentUsage | null;
};

export type CodemagicOtaProject = {
	id?: string | null;
	name?: string | null;
	deployment_channels?: Array<CodemagicOtaDeployment> | null;
	last_update?: CodemagicOtaProjectRelease | null;
};

export type CodemagicOtaProjectClassicPagination = {
	data?: Array<CodemagicOtaProject> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicOtaProjectRelease = {
	deployment_channel?: CodemagicOtaDeployment | null;
	version?: string | null;
	application_version?: string | null;
	released_at?: string | null;
	status?: CodemagicOtaDeploymentReleaseStatus | null;
	summary?: Array<CodemagicOtaUsageTotal> | null;
};

export type CodemagicOtaTeamUsage = {
	series?: Array<CodemagicOtaUsageSeries> | null;
	summary?: Array<CodemagicOtaUsageTotal> | null;
	meta?: CodemagicOtaUsagePeriod | null;
};

export type CodemagicOtaTeamUsageNoPagination = {
	data?: CodemagicOtaTeamUsage | null;
};

export type CodemagicOtaUsagePeriod = {
	period_from?: string | null;
	period_to?: string | null;
	interval?: string | null;
};

export type CodemagicOtaUsageSeries = {
	name?: string | null;
	metric?: string | null;
	values?: Array<CodemagicOtaUsageValue> | null;
};

export type CodemagicOtaUsageTotal = {
	metric?: string | null;
	value?: number | null;
};

export type CodemagicOtaUsageValue = {
	timestamp?: string | null;
	value?: number | null;
};

export type CodemagicPaymentMethod = {
	type?: CodemagicDefaultPaymentMethodType | null;
	/** ID at the payment provider. */
	provider_id?: string | null;
};

export type CodemagicPinnedApps = {
	team_id?: string | null;
	app_ids?: Array<string> | null;
};

export type CodemagicPreviewArtifact = {
	/** File name of the artifact. */
	name?: string | null;
	/** Path that identifies the artifact within its build. */
	path?: string | null;
	/** Version code of the app in the artifact, if known. */
	version_code?: string | null;
	/** Version name of the app in the artifact, if known. */
	version_name?: string | null;
};

export type CodemagicPreviewBuild = {
	id?: string | null;
	release_notes?: Array<CodemagicReleaseNote> | null;
	/** Labels attached to the build. */
	labels?: Array<string> | null;
};

/** How a subscription is priced: a fixed fee, metered usage, or a custom agreement. */
export type CodemagicPricingModel = string;

/** The product line a subscription belongs to. */
export type CodemagicProductCategory = string;

export type CodemagicPublicInvitation = {
	team_name?: string | null;
	inviter_display_name?: string | null;
	invitee_email?: string | null;
	roles?: Array<CodemagicTeamRoleGrant | CodemagicAppRoleGrant> | null;
	created_at?: string | null;
	expires_at?: string | null;
};

export type CodemagicPublicInvitationNoPagination = {
	data?: CodemagicPublicInvitation | null;
};

export type CodemagicPullRequest = {
	number?: number | null;
	source_branch?: string | null;
	destination_branch?: string | null;
};

export type CodemagicReleaseNote = {
	language?: string | null;
	text?: string | null;
};

export type CodemagicRemoteAccess = {
	ssh?: CodemagicRemoteAccessSsh | null;
	vnc?: CodemagicRemoteAccessVnc | null;
};

export type CodemagicRemoteAccessNoPagination = {
	data?: CodemagicRemoteAccess | null;
};

export type CodemagicRemoteAccessSsh = {
	/** URL of a script that opens an SSH session to the build machine. */
	script_url?: string | null;
};

export type CodemagicRemoteAccessVnc = {
	password?: string | null;
	port?: number | null;
	host?: string | null;
	username?: string | null;
};

export type CodemagicRepository = {
	/** Web URL of the repository. */
	url?: string | null;
};

/** A role that can be held in a team. A personal account is held only as `owner`. */
export type CodemagicRoleName = string;

export type CodemagicRolePermissions = {
	role?: CodemagicRoleName | null;
	scope?: CodemagicGrantScope | null;
	team?: Array<CodemagicTeamPermission> | null;
	app?: Array<CodemagicAppPermission> | null;
};

export type CodemagicRolePermissionsListNoPagination = {
	data?: Array<CodemagicRolePermissions> | null;
};

export type CodemagicSharedAppPreview = {
	/** ID of the app preview. */
	id?: string | null;
	/** Public ID of the shared preview, used in `GET /shared-previews/{shared_preview_id}`. Anyone with it can open the preview without authentication. */
	shared_preview_id?: string | null;
	/** Public key for embedding the preview stream. */
	streaming_public_key?: string | null;
	/** When the preview stops and can no longer be streamed. */
	expires_at?: string | null;
};

export type CodemagicSharedAppPreviewNoPagination = {
	data?: CodemagicSharedAppPreview | null;
};

export type CodemagicSharedDashboard = {
	/** Public ID of the dashboard. */
	uuid?: string | null;
	name?: string | null;
	/** URL of the team's icon, if it has one. */
	icon_url?: string | null;
};

export type CodemagicSharedDashboardNoPagination = {
	data?: CodemagicSharedDashboard | null;
};

export type CodemagicShorebirdMeta = {
	/** For more information, see [Supported Flutter Versions](https://docs.shorebird.dev/getting-started/flutter-version/). */
	flutter_versions?: Array<string> | null;
	shorebird_version?: string | null;
};

export type CodemagicShorebirdMetaNoPagination = {
	data?: CodemagicShorebirdMeta | null;
};

export type CodemagicStartedAppPreview = {
	id?: string | null;
	/** When the preview stops and can no longer be streamed. */
	expires_at?: string | null;
};

export type CodemagicStartedAppPreviewNoPagination = {
	data?: CodemagicStartedAppPreview | null;
};

export type CodemagicStartedBuild = {
	id?: string | null;
};

export type CodemagicStartedBuildNoPagination = {
	data?: CodemagicStartedBuild | null;
};

export type CodemagicSubscription = {
	id?: string | null;
	pricing_model?: CodemagicPricingModel | null;
	status?: CodemagicSubscriptionStatus | null;
	category?: CodemagicProductCategory | null;
	trial_end_at?: string | null;
};

export type CodemagicSubscriptionDetails = {
	id?: string | null;
	pricing_model?: CodemagicPricingModel | null;
	status?: CodemagicSubscriptionStatus | null;
	category?: CodemagicProductCategory | null;
	trial_end_at?: string | null;
	default_payment_method?: CodemagicPaymentMethod | null;
	/** ID of the subscription at the payment provider. Null for subscriptions not billed through the payment provider. */
	provider_id?: string | null;
	/** The subscription's status on Stripe right now. `status` is the stored one, which a webhook updates, so the two differ until it arrives, e.g. a first payment that has just gone through. Null for subscriptions not billed through Stripe. */
	provider_status?: CodemagicSubscriptionStatus | null;
	created_at?: string | null;
	current_period_start_at?: string | null;
	current_period_end_at?: string | null;
	trial_start_at?: string | null;
	items?: Array<CodemagicSubscriptionItem> | null;
	/** Client secret the frontend passes to Stripe.js to run the 3DS/SCA challenge that authorises the subscription's first payment. Set while the cardholder still has to verify that payment, null otherwise. */
	sca_secret?: string | null;
};

export type CodemagicSubscriptionDetailsNoPagination = {
	data?: CodemagicSubscriptionDetails | null;
};

export type CodemagicSubscriptionItem = {
	/** ID at the payment provider. */
	provider_id?: string | null;
	created_at?: string | null;
};

export type CodemagicSubscriptionListNoPagination = {
	data?: Array<CodemagicSubscription> | null;
};

/** State of a subscription. `disabled` means it was turned off; the rest follow Stripe's subscription statuses. */
export type CodemagicSubscriptionStatus = string;

export type CodemagicTeam = {
	id?: string | null;
	name?: string | null;
	icon_url?: string | null;
	created_at?: string | null;
	/** Whether this team is a personal account rather than a shared team. */
	personal?: boolean | null;
};

export type CodemagicTeamBuildSummary = {
	/** Number of builds. */
	build_count?: number | null;
	/** Total build time in seconds. */
	build_duration?: number | null;
	/** Number of applications that had at least one build. */
	apps_built_count?: number | null;
	meta?: CodemagicAnalyticsPeriodMeta | null;
};

export type CodemagicTeamBuildSummaryNoPagination = {
	data?: CodemagicTeamBuildSummary | null;
};

export type CodemagicTeamClassicPagination = {
	data?: Array<CodemagicTeam> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicTeamCustomer = {
	customer?: CodemagicCustomer | null;
};

export type CodemagicTeamCustomerNoPagination = {
	data?: CodemagicTeamCustomer | null;
};

export type CodemagicTeamMember = {
	id?: string | null;
	role?: CodemagicTeamMemberRole | null;
	/** Team roles held, highest first. Empty for a member with app grants only. */
	team_roles?: Array<CodemagicTeamRole> | null;
	/** Per-application roles held. */
	app_grants?: Array<CodemagicAppGrant> | null;
	email?: string | null;
	name?: string | null;
	avatar_url?: string | null;
	created_at?: string | null;
};

export type CodemagicTeamMemberClassicPagination = {
	data?: Array<CodemagicTeamMember> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

/** Deprecated, use `team_roles` and `app_grants`. Reports `owner` as `admin`. */
export type CodemagicTeamMemberRole = string;

export type CodemagicTeamNoPagination = {
	data?: CodemagicTeam | null;
};

/** A permission held at team level. Team-wide lists it opens, such as apps or builds, still show only the apps the user can access. */
export type CodemagicTeamPermission = string;

/** A team role a member holds. */
export type CodemagicTeamRole = string;

export type CodemagicTeamRoleGrant = {
	role?: CodemagicAssignableTeamRole | null;
	scope?: string | null;
};

/** Whether a tester has confirmed their email address, is yet to, or can't receive email. */
export type CodemagicTesterEmailStatus = string;

export type CodemagicTesterGroup = {
	id?: string | null;
	name?: string | null;
	created_at?: string | null;
};

export type CodemagicTesterGroupClassicPagination = {
	data?: Array<CodemagicTesterGroup> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicTesterGroupContact = {
	id?: string | null;
	created_at?: string | null;
	confirmed_at?: string | null;
	status?: CodemagicTesterEmailStatus | null;
	email?: string | null;
};

export type CodemagicTesterGroupContactClassicPagination = {
	data?: Array<CodemagicTesterGroupContact> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicTesterGroupNoPagination = {
	data?: CodemagicTesterGroup | null;
};

/** The web app's color theme. `system` follows the operating system. */
export type CodemagicTheme = string;

export type CodemagicUpcomingInvoice = {
	/** ID at the payment provider. */
	provider_id?: string | null;
	status?: CodemagicInvoiceStatus | null;
	/** Amount in US cents. */
	total?: number | null;
	created_at?: string | null;
	billing_reason?: string | null;
	url?: string | null;
	line_items?: Array<CodemagicUpcomingInvoiceLineItem> | null;
	currency?: string | null;
	period_start?: string | null;
	period_end?: string | null;
	/** Amount in US cents. */
	subtotal?: number | null;
	/** Amount in US cents. */
	total_excluding_tax?: number | null;
	taxes?: Array<CodemagicInvoiceTax> | null;
	discounts?: Array<CodemagicInvoiceDiscount> | null;
};

export type CodemagicUpcomingInvoiceLineItem = {
	description?: string | null;
	/** Amount in US cents. */
	amount?: number | null;
	quantity?: number | null;
	/** Decimal value serialized as a string to avoid floating-point precision loss. */
	unit_amount?: string | null;
	unit_label?: string | null;
	currency?: string | null;
	interval?: string | null;
};

export type CodemagicUpcomingInvoiceNoPagination = {
	data?: CodemagicUpcomingInvoice | null;
};

export type CodemagicUser = {
	id?: string | null;
	email?: string | null;
	/** The user's full name, if they have set one. */
	name?: string | null;
	avatar_url?: string | null;
};

export type CodemagicUserNoPagination = {
	data?: CodemagicUser | null;
};

export type CodemagicUserPreferences = {
	theme?: CodemagicTheme | null;
	selected_team?: string | null;
	expanded_nav?: boolean | null;
	/** Whether the onboarding flow is shown to the user. */
	eligible_for_onboarding_flow?: boolean | null;
	pinned_apps?: Array<CodemagicPinnedApps> | null;
};

export type CodemagicUserPreferencesNoPagination = {
	data?: CodemagicUserPreferences | null;
};

export type CodemagicUserTeamPermissions = {
	team_id?: string | null;
	user_id?: string | null;
	/** Team-scoped permissions. Empty for app-only members. */
	team?: Array<CodemagicTeamPermission> | null;
	/** App-scoped permissions applied to every app the user can access. */
	default_app_permissions?: Array<CodemagicAppPermission> | null;
	/** Per-app overrides: only apps whose effective permissions differ from `default_app_permissions`. */
	apps?: { [key: string]: Array<CodemagicAppPermission> } | null;
};

export type CodemagicUserTeamPermissionsNoPagination = {
	data?: CodemagicUserTeamPermissions | null;
};

export type CodemagicVariableGroup = {
	id?: string | null;
	name?: string | null;
	/** Advanced security settings. Only set for team variable groups. */
	advanced_security?: CodemagicAdvancedSecurity | null;
};

export type CodemagicVariableGroupClassicPagination = {
	data?: Array<CodemagicVariableGroup> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicVariableGroupNoPagination = {
	data?: CodemagicVariableGroup | null;
};

export type CodemagicVariableGroupSummary = {
	id?: string | null;
	name?: string | null;
};

export type CodemagicVariableGroupSummaryClassicPagination = {
	data?: Array<CodemagicVariableGroupSummary> | null;
	page_size?: number | null;
	current_page?: number | null;
	total_pages?: number | null;
};

export type CodemagicVariableGroupSummaryNoPagination = {
	data?: CodemagicVariableGroupSummary | null;
};

/** Day of the week. */
export type CodemagicWeekday = string;

export type CodemagicWorkflow = {
	/** Workflow ID for workflows defined in the Workflow Editor, or the workflow key in `codemagic.yaml` for file workflows. */
	id?: string | null;
	source?: CodemagicWorkflowSource | null;
	/** Display name of the workflow, if known. */
	name?: string | null;
};

export type CodemagicWorkflowListNoPagination = {
	data?: Array<CodemagicWorkflow> | null;
};

/** Where configuration is defined: in `codemagic.yaml` (`file`) or in the Workflow Editor (`ui`). */
export type CodemagicWorkflowSource = string;

export type CodemagicOperationInputs = {
	'analytics.getBuildDurationPercentiles': {
		/** Datetime in ISO format; default is set to 30 days ago. */
		period_from: string | null;
		/** Datetime in ISO format; default is set to now. */
		period_to: string | null;
		app_id?: string;
		workflow_id?: string | null;
		/** Percentiles to compute; the default is 25, 50 and 75. */
		percentile?: Array<number> | null;
		team_id: string;
	};
	'analytics.getBuilds': {
		/** Datetime in ISO format; default is set to 30 days ago. */
		period_from: string | null;
		/** Datetime in ISO format; default is set to now. */
		period_to: string | null;
		team_id: string;
	};
	'analytics.getBuildsByStatus': {
		/** Datetime in ISO format; default is set to 30 days ago. */
		period_from: string | null;
		/** Datetime in ISO format; default is set to now. */
		period_to: string | null;
		app_id?: string;
		workflow_id?: string | null;
		team_id: string;
	};
	'analytics.getBuildsByStatusOverTime': {
		/** Datetime in ISO format; default is set to 30 days ago. */
		period_from: string | null;
		/** Datetime in ISO format; default is set to now. */
		period_to: string | null;
		app_id?: string;
		workflow_id?: string | null;
		team_id: string;
	};
	'analytics.getQueuedTimePercentiles': {
		/** Datetime in ISO format; default is set to 30 days ago. */
		period_from: string | null;
		/** Datetime in ISO format; default is set to now. */
		period_to: string | null;
		app_id?: string;
		workflow_id?: string | null;
		/** Percentiles to compute; the default is 25, 50 and 75. */
		percentile?: Array<number> | null;
		team_id: string;
	};
	'analytics.getSummary': {
		/** Datetime in ISO format; default is set to 30 days ago. */
		period_from: string | null;
		/** Datetime in ISO format; default is set to now. */
		period_to: string | null;
		team_id: string;
	};
	'apps.add': {
		/** SSH or HTTPS URL for cloning the repository. */
		repositoryUrl: string;
		/** A team to add the app to; you must be an admin of it. Omitted: your personal account. */
		teamId?: string;
	};
	'apps.addPrivate': {
		/** SSH or HTTPS URL for cloning the repository. */
		repositoryUrl: string;
		/** The SSH key Codemagic clones the repository with. */
		sshKey: {
			/** The private key file, base64-encoded. */
			data: string;
			/** The key's passphrase, or null for a key without one. */
			passphrase: string | null;
		};
		/** `flutter-app` for a Flutter app; omitted for any other app. */
		projectType?: 'flutter-app';
		/** A team to add the app to; you must be an admin of it. Omitted: your personal account. */
		teamId?: string;
	};
	'apps.get': {
		app_id: string;
	};
	'apps.list': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
		/** Filter apps by name. The query is split on whitespace and every token must appear (case-insensitively) in the app name. */
		name?: string | null;
	};
	'apps.listForTeam': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
		/** App IDs to filter by. */
		id?: Array<CodemagicJsonValue> | null;
		/** Filter apps by name. The query is split on whitespace and every token must appear (case-insensitively) in the app name. */
		name?: string | null;
		team_id: string;
	};
	'apps.listWorkflows': {
		app_id: string;
	};
	'artifacts.createPublicUrl': {
		/** The first part after /artifacts/ in the artifact URL builds.get returns. */
		artifact_group: string;
		/** The second part after /artifacts/ in the artifact URL. */
		artifact_id: string;
		/** The artifact's file name, the last part of the artifact URL. */
		file_name: string;
		/** When the URL stops working, as a UNIX timestamp in seconds. */
		expiresAt: number;
	};
	'artifacts.download': {
		/** The first part after /artifacts/ in the artifact URL builds.get returns. */
		artifact_group: string;
		/** The second part after /artifacts/ in the artifact URL. */
		artifact_id: string;
		/** The artifact's file name, the last part of the artifact URL. */
		file_name: string;
	};
	'auditLog.deleteConnector': {
		team_id: string;
	};
	'auditLog.download': {
		team_id: string;
	};
	'auditLog.getConnector': {
		team_id: string;
	};
	'auditLog.updateConnector': {
		team_id: string;
		aws_bucket_name: string;
		aws_access_key_id: string;
		aws_secret_key: string;
	};
	'billing.cards.list': {
		/** A unique identifier after which the results should be returned. */
		cursor?: string | null;
		/** The maximum number of results per page. */
		page_size?: number;
		team_id: string;
	};
	'billing.customer.get': {
		team_id: string;
	};
	'billing.customer.setDefaultPaymentMethod': {
		team_id: string;
		type: CodemagicPaymentMethodTypeInput;
		/** ID at the payment provider. */
		provider_id: string;
	};
	'billing.invoices.list': {
		/** A unique identifier after which the results should be returned. */
		cursor?: string | null;
		/** The maximum number of results per page. */
		page_size?: number;
		team_id: string;
	};
	'billing.previewInvoice': {
		team_id: string;
		line_items: Array<CodemagicInvoicePreviewLineItemCreateInput>;
		/** Promotion code to apply to the preview. */
		promotion_code?: string | null;
	};
	'billing.subscriptions.applyPromotionCode': {
		subscription_id: string;
		team_id: string;
		/** The promotion code to apply. */
		code: string;
	};
	'billing.subscriptions.cancel': {
		subscription_id: string;
		team_id: string;
	};
	'billing.subscriptions.create': {
		team_id: string;
		category: CodemagicProductCategoryInput;
		pricing_model: CodemagicSubscriptionCreatePricingModelInput;
		interval: CodemagicBillingIntervalInput;
		items: Array<CodemagicSubscriptionItemCreateInput>;
		card: CodemagicSubscriptionCardCreateInput;
		/** Client key for this payment attempt. Reuse the same key on timeout and 5xx. Mint a new key on 400 and 422 client errors: card or promotion-code decline. On 409, re-read the team's subscriptions before retrying: an earlier attempt with this key may already have created one. */
		idempotency_key?: string | null;
		/** Promotion code to apply to the subscription. */
		code?: string | null;
	};
	'billing.subscriptions.get': {
		subscription_id: string;
		team_id: string;
	};
	'billing.subscriptions.getInvoicePreview': {
		subscription_id: string;
		team_id: string;
	};
	'billing.subscriptions.list': {
		team_id: string;
	};
	'billing.subscriptions.listInvoices': {
		subscription_id: string;
		/** A unique identifier after which the results should be returned. */
		cursor?: string | null;
		/** The maximum number of results per page. */
		page_size?: number;
		team_id: string;
	};
	'billing.subscriptions.setDefaultPaymentMethod': {
		subscription_id: string;
		team_id: string;
		type: CodemagicPaymentMethodTypeInput;
		/** ID at the payment provider. */
		provider_id: string;
	};
	'billing.updateFeatures': {
		team_id: string;
		app_preview?: boolean | null;
	};
	'buildSchedules.create': {
		app_id: string;
		/** Workflow the schedule builds: a workflow id from the Workflow Editor, or the workflow key in `codemagic.yaml` for file workflows. */
		workflow_id: string;
		workflow_source: CodemagicWorkflowSourceInput;
		/** Branch the scheduled build runs on. */
		branch: string;
		/** Days of the week the build runs on. */
		weekdays: Array<CodemagicWeekdayInput>;
		/** Hour of the day, in UTC, the build starts at. */
		hour: number;
	};
	'buildSchedules.delete': {
		app_id: string;
		build_schedule_id: string;
	};
	'buildSchedules.list': {
		app_id: string;
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
	};
	'buildSchedules.update': {
		app_id: string;
		build_schedule_id: string;
		/** Workflow the schedule builds: a workflow id from the Workflow Editor, or the workflow key in `codemagic.yaml` for file workflows. */
		workflow_id: string;
		workflow_source: CodemagicWorkflowSourceInput;
		/** Branch the scheduled build runs on. */
		branch: string;
		/** Days of the week the build runs on. */
		weekdays: Array<CodemagicWeekdayInput>;
		/** Hour of the day, in UTC, the build starts at. */
		hour: number;
	};
	'builds.cancel': {
		build_id: string;
	};
	'builds.get': {
		build_id: string;
	};
	'builds.getRemoteAccess': {
		build_id: string;
	};
	'builds.list': {
		app_id?: string;
		/** `building` matches every build still in progress, from `initializing` to `finishing`, including `queued` and `waiting`. */
		status?: CodemagicBuildStatusFilterInput | null;
		workflow_id?: string | null;
		branch?: string | null;
		tag?: string | null;
		label?: Array<string> | null;
		/** A unique identifier after which the results should be returned. */
		cursor?: CodemagicJsonValue;
		/** The maximum number of results per page. */
		page_size?: number;
		team_id: string;
	};
	'builds.listActions': {
		build_id: string;
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
	};
	'builds.start': {
		app_id: string;
		/** The workflow to build. A 24-character hexadecimal id selects a Workflow Editor workflow, any other value the id of a workflow in the repository's `codemagic.yaml`. */
		workflow_id: string;
		/** The branch to build. Exactly one of `branch` or `tag` is required. */
		branch?: string | null;
		/** The tag to build. Exactly one of `branch` or `tag` is required. */
		tag?: string | null;
		/** Enable remote access to the build machine. Rejected when the team disallows it. */
		ssh_access_enabled?: boolean;
		/** Labels to tag the build with. */
		labels?: Array<string> | null;
		/** The build machine to run the build on. */
		instance_type?: CodemagicBuildInstanceTypeInput | null;
		/** Values for the workflow's inputs, keyed by input name. */
		inputs?: { [key: string]: boolean | number | string } | null;
		/** Environment overrides for the build. */
		environment?: CodemagicBuildEnvironmentInput | null;
		/** Build priority. The team's builds with a higher priority start first. */
		priority?: number;
	};
	'caches.delete': {
		/** The app id. */
		app_id: string;
		/** The cache id (caches.list). */
		cache_id: string;
	};
	'caches.deleteAll': {
		/** The app id. */
		app_id: string;
	};
	'caches.list': {
		/** The app id. */
		app_id: string;
	};
	'codePush.accessKeys.create': {
		team_id: string;
		name: string;
		/** Days until the key expires. */
		ttl_days?: number;
	};
	'codePush.accessKeys.delete': {
		key_id: string;
		team_id: string;
	};
	'codePush.accessKeys.list': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
		team_id: string;
	};
	'codePush.deploymentKeys.list': {
		project_id: string;
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
	};
	'codePush.deployments.getUsage': {
		deployment_id: string;
		/** The name of the usage metric to retrieve. */
		metric: CodemagicOtaDeploymentUsageMetricInput;
		/** Datetime in ISO format; the default is set to the first day of the current month. */
		period_from: string | null;
		/** Datetime in ISO format; default is set to now. */
		period_to: string | null;
	};
	'codePush.getAccount': Record<string, never>;
	'codePush.getUsage': {
		/** Datetime in ISO format; the default is set to the first day of the current month. */
		period_from: string | null;
		/** Datetime in ISO format; default is set to now. */
		period_to: string | null;
		team_id: string;
	};
	'codePush.projects.list': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
		team_id: string;
	};
	'codePush.releases.list': {
		deployment_id: string;
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
	};
	'dashboards.get': {
		uuid: string;
	};
	'dashboards.listBuilds': {
		uuid: string;
		/** A unique identifier after which the results should be returned. */
		cursor?: CodemagicJsonValue;
		/** The maximum number of results per page. */
		page_size?: number;
	};
	'dashboards.rename': {
		dashboard_id: string;
		name: string;
	};
	'externalRecipients.add': {
		team_id: string;
		emails: Array<string>;
	};
	'externalRecipients.list': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
		team_id: string;
	};
	'externalRecipients.remove': {
		recipient_id: string;
		team_id: string;
	};
	'invitations.create': {
		team_id: string;
		email: string;
		roles: Array<
			CodemagicTeamRoleGrantCreateInput | CodemagicAppRoleGrantCreateInput
		>;
	};
	'invitations.getByCode': {
		code: string;
	};
	'invitations.list': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
		/** Roles to filter by. A team role matches invitations whose highest team role it is. An app role matches invitations granting only app roles, at least one of them that role. */
		role?: Array<CodemagicInvitationRoleFilterInput> | null;
		/** `team` selects invitations granting a team role, `app` invitations granting only app roles. */
		scope?: CodemagicGrantScopeInput | null;
		/** Application IDs of the team. Selects team role invitations and those granting a role on any of them. */
		app_id?: Array<CodemagicJsonValue> | null;
		team_id: string;
	};
	'invitations.revoke': {
		invitation_id: string;
		team_id: string;
	};
	'members.list': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
		/** User IDs to filter by. */
		id?: Array<CodemagicJsonValue> | null;
		/** Roles to filter by. A team role matches members whose highest team role it is. An app role matches members holding only app grants, at least one of them with that role. */
		role?: Array<CodemagicRoleNameInput> | null;
		/** `team` selects members holding a team role, `app` members holding only app grants. */
		scope?: CodemagicGrantScopeInput | null;
		/** Application IDs of the team. Selects team role holders and members with a grant on any of them. */
		app_id?: Array<CodemagicJsonValue> | null;
		team_id: string;
	};
	'members.remove': {
		user_id: string;
		team_id: string;
	};
	'members.update': {
		user_id: string;
		team_id: string;
		/** Deprecated, use `roles`. Sets the member's single team role, leaving app grants alone. */
		role?: CodemagicAssignableTeamRoleInput;
		roles?: Array<
			CodemagicTeamRoleGrantCreateInput | CodemagicAppRoleGrantCreateInput
		>;
	};
	'meta.get': Record<string, never>;
	'meta.getShorebird': Record<string, never>;
	'previews.get': {
		preview_id: string;
	};
	'previews.getShared': {
		shared_preview_id: string;
	};
	'previews.list': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
		team_id: string;
	};
	'previews.share': {
		preview_id: string;
	};
	'previews.start': {
		build_id: string;
		/** Path of the build artifact to preview. */
		artifact_path: string;
	};
	'previews.stop': {
		preview_id: string;
	};
	'teams.get': {
		team_id: string;
	};
	'teams.getAllowedEmailDomains': {
		team_id: string;
	};
	'teams.list': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
	};
	'teams.listRoles': {
		team_id: string;
	};
	'teams.transferOwnership': {
		team_id: string;
		/** ID of the user who becomes the owner. Must be a member of the team other than the caller, not an app-only member. */
		user_id: string;
	};
	'teams.updateAllowedEmailDomains': {
		team_id: string;
		/** Domains such as `example.com`, matched exactly. A leading `@` is dropped and duplicates are removed. Send an empty list to allow any address. */
		domains: Array<string>;
	};
	'testerGroups.contacts.delete': {
		tester_group_id: string;
		contact_id: string;
	};
	'testerGroups.contacts.import': {
		tester_group_id: string;
		emails: Array<string>;
	};
	'testerGroups.contacts.list': {
		tester_group_id: string;
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
	};
	'testerGroups.create': {
		app_id: string;
		name: string;
	};
	'testerGroups.delete': {
		tester_group_id: string;
	};
	'testerGroups.get': {
		tester_group_id: string;
	};
	'testerGroups.list': {
		app_id: string;
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
	};
	'testerGroups.update': {
		tester_group_id: string;
		name: string;
	};
	'user.get': Record<string, never>;
	'user.getPreferences': Record<string, never>;
	'user.getTeamPermissions': {
		team_id: string;
	};
	'user.listNotifications': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
	};
	'user.revokeApiKey': Record<string, never>;
	'user.updatePreferences': {
		selected_team?: string;
		theme?: CodemagicThemeInput;
		expanded_nav?: boolean;
		/** Whether the onboarding flow is shown to the user. */
		eligible_for_onboarding_flow?: boolean;
		/** Each listed team's pinned apps are replaced. Apps that are missing or not accessible to the user are ignored. */
		pinned_apps?: Array<CodemagicPinnedAppsUpdateInput>;
	};
	'user.updateProfile': {
		/** The user's full name, without leading or trailing whitespace. */
		name: string;
	};
	'variableGroups.createForApp': {
		app_id: string;
		/** Name of the variable group. */
		name: string;
	};
	'variableGroups.createForTeam': {
		team_id: string;
		/** Name of the variable group. */
		name: string;
		advanced_security: CodemagicAdvancedSecurityUpdateInput;
	};
	'variableGroups.delete': {
		variable_group_id: string;
	};
	'variableGroups.get': {
		variable_group_id: string;
	};
	'variableGroups.listForApp': {
		app_id: string;
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
	};
	'variableGroups.listForTeam': {
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
		team_id: string;
	};
	'variableGroups.update': {
		variable_group_id: string;
		/** Name of the variable group. */
		name?: string | null;
		/** Only for team's variable groups */
		advanced_security?: CodemagicAdvancedSecurityUpdateInput | null;
	};
	'variables.delete': {
		variable_group_id: string;
		variable_id: string;
	};
	'variables.get': {
		variable_group_id: string;
		variable_id: string;
	};
	'variables.import': {
		variable_group_id: string;
		/** Whether to store all the variables encrypted. */
		secure: boolean;
		variables: Array<CodemagicEnvironmentVariableCreateInput>;
	};
	'variables.list': {
		variable_group_id: string;
		/** The maximum number of results per page. */
		page_size?: number;
		/** The page number of the results to fetch. */
		page?: number;
		/** Search query to filter variables. */
		search?: string | null;
	};
	'variables.update': {
		variable_group_id: string;
		variable_id: string;
		name?: string | null;
		value?: string | null;
		secure?: boolean | null;
	};
};

export type CodemagicOperationOutputs = {
	'analytics.getBuildDurationPercentiles': CodemagicDurationPercentilesNoPagination;
	'analytics.getBuilds': CodemagicBuildAnalyticsNoPagination;
	'analytics.getBuildsByStatus': CodemagicBuildsByStatusNoPagination;
	'analytics.getBuildsByStatusOverTime': CodemagicBuildsByStatusOverTimeNoPagination;
	'analytics.getQueuedTimePercentiles': CodemagicDurationPercentilesNoPagination;
	'analytics.getSummary': CodemagicTeamBuildSummaryNoPagination;
	'apps.add': CodemagicLegacyAddedApplication;
	'apps.addPrivate': CodemagicLegacyAddedApplication;
	'apps.get': CodemagicApplicationNoPagination;
	'apps.list': CodemagicApplicationSummaryClassicPagination;
	'apps.listForTeam': CodemagicApplicationClassicPagination;
	'apps.listWorkflows': CodemagicWorkflowListNoPagination;
	'artifacts.createPublicUrl': {
		/** The public download URL. Anyone with it can download the artifact until it expires. */
		url?: string | null;
		/** When the URL expires (ISO 8601). */
		expiresAt?: string | null;
	};
	'artifacts.download': FileOutput;
	'auditLog.deleteConnector': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'auditLog.download': FileOutput;
	'auditLog.getConnector': CodemagicAuditLogConnectorNoPagination;
	'auditLog.updateConnector': CodemagicAuditLogConnectorNoPagination;
	'billing.cards.list': CodemagicCardCursorPagination;
	'billing.customer.get': CodemagicTeamCustomerNoPagination;
	'billing.customer.setDefaultPaymentMethod': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'billing.invoices.list': CodemagicInvoiceCursorPagination;
	'billing.previewInvoice': CodemagicInvoicePreviewNoPagination;
	'billing.subscriptions.applyPromotionCode': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'billing.subscriptions.cancel': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'billing.subscriptions.create': CodemagicSubscriptionDetailsNoPagination;
	'billing.subscriptions.get': CodemagicSubscriptionDetailsNoPagination;
	'billing.subscriptions.getInvoicePreview': CodemagicUpcomingInvoiceNoPagination;
	'billing.subscriptions.list': CodemagicSubscriptionListNoPagination;
	'billing.subscriptions.listInvoices': CodemagicInvoiceCursorPagination;
	'billing.subscriptions.setDefaultPaymentMethod': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'billing.updateFeatures': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'buildSchedules.create': CodemagicBuildScheduleNoPagination;
	'buildSchedules.delete': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'buildSchedules.list': CodemagicBuildScheduleClassicPagination;
	'buildSchedules.update': CodemagicBuildScheduleNoPagination;
	'builds.cancel': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'builds.get': CodemagicBuildNoPagination;
	'builds.getRemoteAccess':
		| (
				| CodemagicRemoteAccessNoPagination
				| Record<string, CodemagicJsonValue>
				| {
						success?: boolean | null;
				  }
		  )
		| {
				/** Codemagic accepted the call; it answered with no body. */ success: true;
		  };
	'builds.list': CodemagicBuildSummaryCursorPagination;
	'builds.listActions': CodemagicBuildActionClassicPagination;
	'builds.start': CodemagicStartedBuildNoPagination;
	'caches.delete': CodemagicLegacyCacheDeletion;
	'caches.deleteAll': CodemagicLegacyCacheDeletion;
	'caches.list': {
		caches?: Array<CodemagicLegacyCache> | null;
	};
	'codePush.accessKeys.create': CodemagicOtaAccessKeyWithTokenNoPagination;
	'codePush.accessKeys.delete': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'codePush.accessKeys.list': CodemagicOtaAccessKeyClassicPagination;
	'codePush.deploymentKeys.list': CodemagicOtaDeploymentKeyClassicPagination;
	'codePush.deployments.getUsage': CodemagicOtaDeploymentUsageNoPagination;
	'codePush.getAccount': CodemagicOtaAvailabilityNoPagination;
	'codePush.getUsage': CodemagicOtaTeamUsageNoPagination;
	'codePush.projects.list': CodemagicOtaProjectClassicPagination;
	'codePush.releases.list': CodemagicOtaDeploymentReleaseClassicPagination;
	'dashboards.get': CodemagicSharedDashboardNoPagination;
	'dashboards.listBuilds': CodemagicDashboardBuildCursorPagination;
	'dashboards.rename': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'externalRecipients.add': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'externalRecipients.list': CodemagicExternalRecipientClassicPagination;
	'externalRecipients.remove': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'invitations.create': CodemagicInvitationNoPagination;
	'invitations.getByCode': CodemagicPublicInvitationNoPagination;
	'invitations.list': CodemagicInvitationClassicPagination;
	'invitations.revoke': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'members.list': CodemagicTeamMemberClassicPagination;
	'members.remove': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'members.update': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'meta.get': CodemagicCodemagicMetaNoPagination;
	'meta.getShorebird': CodemagicShorebirdMetaNoPagination;
	'previews.get': CodemagicAppPreviewNoPagination;
	'previews.getShared': CodemagicSharedAppPreviewNoPagination;
	'previews.list': CodemagicAppPreviewClassicPagination;
	'previews.share': CodemagicSharedAppPreviewNoPagination;
	'previews.start': CodemagicStartedAppPreviewNoPagination;
	'previews.stop': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'teams.get': CodemagicTeamNoPagination;
	'teams.getAllowedEmailDomains': CodemagicAllowedEmailDomainsNoPagination;
	'teams.list': CodemagicTeamClassicPagination;
	'teams.listRoles': CodemagicRolePermissionsListNoPagination;
	'teams.transferOwnership': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'teams.updateAllowedEmailDomains': CodemagicAllowedEmailDomainsNoPagination;
	'testerGroups.contacts.delete': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'testerGroups.contacts.import': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'testerGroups.contacts.list': CodemagicTesterGroupContactClassicPagination;
	'testerGroups.create': CodemagicTesterGroupNoPagination;
	'testerGroups.delete': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'testerGroups.get': CodemagicTesterGroupNoPagination;
	'testerGroups.list': CodemagicTesterGroupClassicPagination;
	'testerGroups.update': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'user.get': CodemagicUserNoPagination;
	'user.getPreferences': CodemagicUserPreferencesNoPagination;
	'user.getTeamPermissions': CodemagicUserTeamPermissionsNoPagination;
	'user.listNotifications': CodemagicNotificationClassicPagination;
	'user.revokeApiKey': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'user.updatePreferences': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'user.updateProfile': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'variableGroups.createForApp': CodemagicVariableGroupSummaryNoPagination;
	'variableGroups.createForTeam': CodemagicVariableGroupSummaryNoPagination;
	'variableGroups.delete': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'variableGroups.get': CodemagicVariableGroupNoPagination;
	'variableGroups.listForApp': CodemagicVariableGroupSummaryClassicPagination;
	'variableGroups.listForTeam': CodemagicVariableGroupClassicPagination;
	'variableGroups.update': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'variables.delete': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'variables.get': CodemagicEnvironmentVariableNoPagination;
	'variables.import': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
	'variables.list': CodemagicEnvironmentVariableClassicPagination;
	'variables.update': {
		/** Codemagic accepted the call; it answered with no body. */
		success: true;
	};
};
