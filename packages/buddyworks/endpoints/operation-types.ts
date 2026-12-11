// Generated from Buddyworks's OpenAPI spec (https://buddy.works/openapi.json,
// fetched 2026-12-11); buddyworks-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type BuddyworksJsonValue =
	| null
	| boolean
	| number
	| string
	| BuddyworksJsonValue[]
	| { [key: string]: BuddyworksJsonValue | undefined };

export const BUDDYWORKS_OPERATION_IDS = [
	'actionRuns.get',
	'actions.get',
	'actions.list',
	'branches.get',
	'branches.list',
	'commits.compare',
	'commits.get',
	'commits.list',
	'pipelines.create',
	'pipelines.delete',
	'pipelines.get',
	'pipelines.list',
	'pipelines.update',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'pullRequests.get',
	'pullRequests.list',
	'pullRequests.listCommits',
	'pullRequests.listFiles',
	'runs.get',
	'runs.list',
	'runs.start',
	'runs.update',
	'tags.get',
	'tags.list',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'workspaces.get',
	'workspaces.list',
] as const;

export type BuddyworksOperationId = (typeof BUDDYWORKS_OPERATION_IDS)[number];

/** The environment variables of the sandbox */
export type BuddyworksAddVariableInObjectRequestInput = {
	/** The name of the variable */
	key: string;
	/** The value of the variable. Masked to bare `!encrypted` without manage rights; returned decrypted only for a variable of an environment with `allow_decrypted_values` enabled, read with the `MASKED_VARIABLE_VALUE_DECRYPTED` scope; sending the value back unchanged leaves the stored one intact */
	value?: string;
	/** If set to `true` the variable value can be set by Buddy actions */
	settable?: boolean;
	/** Available only if `type=VAR`. Requires `settable=true`. If set to `true` the variable value can be set by Buddy actions only for execution time */
	run_only_settable?: boolean;
	/** If set to `true` the variable value will be encrypted and hidden. Unsetting it without a new `value` clears the value */
	encrypted?: boolean;
	/** Initial path for the variable */
	init_path?: string;
	/** Default value for the variable */
	defaults?: string;
	/** Specifies where to copy the file on each run. Required if `file_place` is `CONTAINER`, and must start with `/` or `~` */
	file_path?: string;
	/** File permission set on copy to a container on each run. Required if `file_place` is `CONTAINER` */
	file_chmod?: string;
	/** Required if `type` is `FILE`, `SSH_KEY`, `SSH_PUBLIC_KEY`, `IOS_KEYCHAIN`, or `IOS_PROVISION_PROFILES`, unless the variable is sandbox-scoped. If it's `NONE`, the variable can be used as a parameter in an action. For `CONTAINER`, the given key is additionally copied to an action container on… */
	file_place?: 'NONE' | 'CONTAINER';
	/** Password for certificates. Masked like `value` */
	password?: string;
	/** Passphrase for encrypted SSH keys. Masked like `value` */
	passphrase?: string;
	/** Key identifier for iOS certificates, provisioning profiles, or GPG keys */
	key_identifier?: string;
	/** Set to `true` to disable the variable. Disabled variables are not injected anywhere */
	disabled?: boolean;
	/** Default access level for pipelines when no rule in `allowedPipelines` matches. Default: `USE_ONLY`. Only valid for workspace- and project-scoped variables. */
	pipelines_access_level?:
		| 'DENIED'
		| 'READ_ONLY'
		| 'USE_ONLY'
		| 'BLIND'
		| 'RUN_ONLY'
		| 'READ_WRITE'
		| 'MANAGE'
		| 'DEFAULT'
		| 'ALLOWED'
		| 'STAGE'
		| 'COMMIT';
	/** Default access level for sandboxes when no rule in `allowedSandboxes` matches. Default: `DENIED`. Only valid for workspace- and project-scoped variables. */
	sandboxes_access_level?:
		| 'DENIED'
		| 'READ_ONLY'
		| 'USE_ONLY'
		| 'BLIND'
		| 'RUN_ONLY'
		| 'READ_WRITE'
		| 'MANAGE'
		| 'DEFAULT'
		| 'ALLOWED'
		| 'STAGE'
		| 'COMMIT';
	/** Rules that allow or deny access to this variable from specific pipelines or actions. Send an empty array to clear all rules. */
	allowed_pipelines?: Array<BuddyworksAllowedPipelineViewInput>;
	/** Rules that allow or deny access to this variable from specific sandboxes. Send an empty array to clear all rules. */
	allowed_sandboxes?: Array<BuddyworksAllowedSandboxViewInput>;
	/** Rules that allow or deny access to this variable from all sandboxes of specific environments. A rule for a specific sandbox takes precedence over an environment rule. Send an empty array to clear all rules. */
	allowed_environments?: Array<BuddyworksAllowedEnvironmentViewInput>;
	/** Note for this resource */
	note?: string;
	/** YAML note for AI agents operating on this resource */
	agent_note?: string;
	/** The type of the added variable. Defaults to `VAR` when not set */
	type?:
		| 'VAR'
		| 'FILE'
		| 'SSH_KEY'
		| 'IOS_KEYCHAIN'
		| 'IOS_PROVISION_PROFILES'
		| 'SSH_PUBLIC_KEY'
		| 'GPG_KEY'
		| 'P12';
};

/** List of environments whose sandboxes are allowed to use this target. A rule for a specific sandbox takes precedence over an environment rule. */
export type BuddyworksAllowedEnvironmentViewInput = {
	/** The project name that contains the environment. Only environments of the repository's project reach it; an entry without a project never matches. */
	project?: string;
	/** Environment identifier */
	environment: string;
	/** Access level for sandboxes in the allowed environment: `DENIED`, `READ_ONLY`, `READ_WRITE` */
	access_level?:
		| 'DENIED'
		| 'READ_ONLY'
		| 'USE_ONLY'
		| 'BLIND'
		| 'RUN_ONLY'
		| 'READ_WRITE'
		| 'MANAGE'
		| 'DEFAULT'
		| 'ALLOWED'
		| 'STAGE'
		| 'COMMIT';
};

/** List of specific pipelines allowed to use this target */
export type BuddyworksAllowedPipelineViewInput = {
	/** Project name */
	project: string;
	/** Pipeline identifier */
	pipeline: string;
	/** Access level for the allowed pipeline. Project repository targets: `DENIED`, `READ_ONLY`, `READ_WRITE`. Other targets: `DENIED`, `USE_ONLY` */
	access_level?:
		| 'DENIED'
		| 'READ_ONLY'
		| 'USE_ONLY'
		| 'BLIND'
		| 'RUN_ONLY'
		| 'READ_WRITE'
		| 'MANAGE'
		| 'DEFAULT'
		| 'ALLOWED'
		| 'STAGE'
		| 'COMMIT';
};

/** List of specific sandboxes allowed to use this target */
export type BuddyworksAllowedSandboxViewInput = {
	/** Project name */
	project: string;
	/** Sandbox identifier */
	sandbox: string;
	/** Access level for the allowed sandbox: `DENIED`, `READ_ONLY`, `READ_WRITE` */
	access_level?:
		| 'DENIED'
		| 'READ_ONLY'
		| 'USE_ONLY'
		| 'BLIND'
		| 'RUN_ONLY'
		| 'READ_WRITE'
		| 'MANAGE'
		| 'DEFAULT'
		| 'ALLOWED'
		| 'STAGE'
		| 'COMMIT';
};

/** The object containing the name field with the name of the branch to be executed when a pipeline has multiple refs or one of the refs is a wildcard */
export type BuddyworksBranchRequestInput = {
	/** The name of the branch to be executed */
	name?: string;
};

export type BuddyworksClickUpCustomFieldFilterInput = {
	/** The name of the ClickUp custom field to match */
	name?: string;
	/** The list of accepted values of the custom field; matches when at least one value matches; empty means any value */
	values?: Array<string>;
};

export type BuddyworksGroupPermissionViewInput = {
	/** The ID of the group */
	id?: number;
	/** The access level for the group */
	access_level?:
		| 'DENIED'
		| 'READ_ONLY'
		| 'USE_ONLY'
		| 'BLIND'
		| 'RUN_ONLY'
		| 'READ_WRITE'
		| 'MANAGE'
		| 'DEFAULT'
		| 'ALLOWED'
		| 'STAGE'
		| 'COMMIT';
};

export type BuddyworksPassPayloadFileRequestInput = {
	/** The identifier of the uploaded file returned by the upload endpoint */
	uuid?: string;
	/** The target path in the pipeline filesystem where the file is placed; when empty the file is placed under its original name, keeping the path provided during the upload */
	path?: string;
};

export type BuddyworksPassVariableRequestInput = {
	/** The name of the variable */
	key?: string;
	/** The value of the variable. Masked to bare `!encrypted` without manage rights; returned decrypted only for a variable of an environment with `allow_decrypted_values` enabled, read with the `MASKED_VARIABLE_VALUE_DECRYPTED` scope; sending the value back unchanged leaves the stored one intact */
	value?: string;
	/** If set to `true` the variable value will be encrypted and hidden. Unsetting it without a new `value` clears the value */
	encrypted?: boolean;
};

/** Access permissions configuration */
export type BuddyworksPermissionsViewInput = {
	/** Access level for other workspace members */
	others?:
		| 'DENIED'
		| 'READ_ONLY'
		| 'USE_ONLY'
		| 'BLIND'
		| 'RUN_ONLY'
		| 'READ_WRITE'
		| 'MANAGE'
		| 'DEFAULT'
		| 'ALLOWED'
		| 'STAGE'
		| 'COMMIT';
	/** List of specific users with their access levels */
	users?: Array<BuddyworksUserPermissionViewInput>;
	/** List of user groups with their access levels */
	groups?: Array<BuddyworksGroupPermissionViewInput>;
};

export type BuddyworksPipelineArtifactContextViewInput = {
	/** A human-readable ID of artifact */
	identifier?: string;
	/** The scope of the artifact */
	scope?: 'WORKSPACE' | 'PROJECT' | 'ENVIRONMENT' | 'ANY';
};

export type BuddyworksPipelineEnvironmentContextViewInput = {
	/** A human-readable ID of the environment. Alphanumeric characters, underscores, and hyphens (hyphens cannot appear at the start or end). */
	identifier?: string;
	/** The list of tags associated with the environment */
	tags?: Array<string>;
	/** The scope of the environment */
	scope?: 'PROJECT' | 'WORKSPACE' | 'ANY';
};

/** The list of events that trigger the pipeline run */
export type BuddyworksPipelineEventViewInput = {
	/** The type of event that triggers the pipeline */
	type?:
		| 'PUSH'
		| 'CREATE_REF'
		| 'DELETE_REF'
		| 'PULL_REQUEST'
		| 'SCHEDULE'
		| 'PUBLISH_ARTIFACT_VERSION'
		| 'DELETE_ARTIFACT_VERSION'
		| 'WEBHOOK'
		| 'EMAIL'
		| 'CREATE_ARTIFACT_VERSION'
		| 'ENVIRONMENT_CREATE'
		| 'ENVIRONMENT_DELETE'
		| 'SANDBOX_CREATED'
		| 'SANDBOX_DELETED'
		| 'SANDBOX_TIMED_OUT'
		| 'SENTRY'
		| 'CLICKUP'
		| 'UT_SESSION_ENDED';
	/** The list of refs (branches/tags) that trigger the pipeline for push/ref events */
	refs?: Array<string>;
	/** The list of pull request events that trigger the pipeline. The accepted values depend on the repository provider, each provider uses its own native event types. For Buddy-hosted repositories the supported (and validated) types are: `OPENED`, `REOPENED`, `SYNCHRONIZED`, `CLOSED`, `MERGED`,… */
	events?: Array<string>;
	/** The list of branches for pull request events; for type `UT_SESSION_ENDED` it filters by the session branch (wildcards supported), empty means all branches */
	branches?: Array<string>;
	/** The list of artifacts that trigger the pipeline */
	artifacts?: Array<BuddyworksPipelineArtifactContextViewInput>;
	/** The list of environments that trigger the pipeline */
	environments?: Array<BuddyworksPipelineEnvironmentContextViewInput>;
	/** The start date for scheduled events (type `SCHEDULE`) */
	start_date?: string;
	/** The delay in minutes between scheduled runs (type `SCHEDULE`) */
	delay?: number;
	/** The cron expression for scheduled (type `SCHEDULE`) events e.g., '0 9 * * 1-5' for weekdays at 9 AM */
	cron?: string;
	/** The timezone for scheduled events (type `SCHEDULE`) e.g., 'UTC', 'Europe/Warsaw' */
	timezone?: string;
	/** Whether TOTP (Time-based One-Time Password) is enabled for webhook events (type `WEBHOOK`) */
	totp?: boolean;
	/** The email subject prefix for email trigger events (type `EMAIL`) */
	prefix?: string;
	/** The list of allowed email addresses that can trigger the pipeline via email (type `EMAIL`) */
	whitelist?: Array<string>;
	/** The list of sandbox targets that trigger the pipeline for sandbox events (type `SANDBOX_CREATED`, `SANDBOX_DELETED`, `SANDBOX_TIMED_OUT`) */
	targets?: Array<BuddyworksTargetViewInput>;
	/** The identifier of the Sentry integration whose webhooks trigger the pipeline (type `SENTRY`) */
	integration?: string;
	/** The list of Sentry project slugs that trigger the pipeline; empty means all projects (type `SENTRY`) */
	projects?: Array<string>;
	/** The list of Sentry issue levels that trigger the pipeline e.g., `error`, `fatal`; empty means all levels (type `SENTRY`) */
	levels?: Array<string>;
	/** The list of Sentry issue substatuses that trigger the pipeline e.g., `new`, `regressed`; empty means all substatuses (type `SENTRY`) */
	substatuses?: Array<string>;
	/** The minimum number of events in the Sentry issue required to trigger the pipeline (type `SENTRY`) */
	count?: number;
	/** The minimum number of users affected by the Sentry issue required to trigger the pipeline (type `SENTRY`) */
	user_count?: number;
	/** The number of minutes to skip subsequent runs for the same Sentry issue after a triggered run (type `SENTRY`) */
	snooze_minutes?: number;
	/** The list of ClickUp folder names that trigger the pipeline; empty means all folders (type `CLICKUP`) */
	folders?: Array<string>;
	/** The list of ClickUp list names that trigger the pipeline; empty means all lists (type `CLICKUP`) */
	lists?: Array<string>;
	/** The list of ClickUp task priorities that trigger the pipeline e.g., `urgent`, `high`; empty means all priorities (type `CLICKUP`) */
	priorities?: Array<string>;
	/** The list of ClickUp task tags that trigger the pipeline; matches when at least one tag is present; empty means all tags (type `CLICKUP`) */
	tags?: Array<string>;
	/** The list of assignee email addresses that trigger the pipeline; matches when at least one assignee has a listed email; empty means all assignees (type `CLICKUP`) */
	assignees?: Array<string>;
	/** The list of creator email addresses that trigger the pipeline; matches when the task creator has a listed email; empty means all creators (type `CLICKUP`) */
	creators?: Array<string>;
	/** The list of custom field filters; each entry has a `name` and a list of `values` (matches when a value matches); entries are combined with AND (type `CLICKUP`) */
	custom_fields?: Array<BuddyworksClickUpCustomFieldFilterInput>;
	/** Whether to include subtasks; `true` (default) matches parent tasks and subtasks, `false` matches only top-level tasks (type `CLICKUP`) */
	include_subtasks?: boolean;
	/** The list of unit test suite identifiers (wildcards supported, e.g. `integration-*`) that trigger the pipeline; empty means all suites (type `UT_SESSION_ENDED`) */
	suites?: Array<string>;
	/** The list of statuses that trigger the pipeline (type `SENTRY`, `UT_SESSION_ENDED`) */
	statuses?: Array<string>;
};

/** The parameters passed to the remote pipeline definition */
export type BuddyworksPipelinePropertyViewInput = {
	/** The key of the pipeline property */
	key?: string;
	/** The value of the pipeline property */
	value?: string;
};

/** The Git integration used to synchronize the project. Set either `identifier` or `hash_id` */
export type BuddyworksProjectIntegrationRequestViewInput = {
	/** A human-readable ID of the integration */
	identifier?: string;
	/** The unique hash ID of the integration */
	hash_id?: string;
};

/** The object containing the name field with the name of the pull request to be executed when a pipeline has multiple refs or one of the refs is a wildcard */
export type BuddyworksPullRequestRequestInput = {
	/** The name of the pull request to be executed */
	name?: string;
};

/** The starting commit revision for this execution */
export type BuddyworksRevisionRequestInput = {
	/** The full SHA hash of the commit */
	revision?: string;
};

/** The object containing the name field with the name of the tag to be executed when a pipeline has multiple refs or one of the refs is a wildcard */
export type BuddyworksTagRequestInput = {
	/** The name of the tag to be executed */
	name?: string;
};

export type BuddyworksTargetViewInput = {
	/** The ID of the target */
	id?: string;
	/** A human-readable ID. Alphanumeric characters, underscores, and hyphens (hyphens cannot appear at the start or end). */
	identifier?: string;
	/** The name of the target */
	name?: string;
	/** Indicates if this target is disabled (default: `false`) */
	disabled?: boolean;
	/** The type of the target */
	type?:
		| 'SSH'
		| 'FTP'
		| 'GIT'
		| 'MATCH'
		| 'EC2'
		| 'DIGITAL_OCEAN'
		| 'VULTR'
		| 'UPCLOUD'
		| 'GKE'
		| 'EKS'
		| 'AKS'
		| 'DOKS'
		| 'K8S_CLUSTER'
		| 'MYSQL'
		| 'POSTGRESQL'
		| 'PROJECT_REPO'
		| 'MONGO'
		| 'MSSQL'
		| 'RDS_MSSQL'
		| 'CLICKHOUSE'
		| 'RDS_MYSQL'
		| 'RDS_POSTGRESQL'
		| 'SANDBOX';
};

export type BuddyworksTriggerConditionOperandViewInput = {
	/** The type of trigger condition */
	trigger_condition?:
		| 'ALWAYS'
		| 'ON_CHANGE'
		| 'ON_CHANGE_AT_PATH'
		| 'VAR_IS'
		| 'VAR_IS_NOT'
		| 'VAR_CONTAINS'
		| 'VAR_NOT_CONTAINS'
		| 'DATETIME'
		| 'SUCCESS_PIPELINE'
		| 'DAY'
		| 'HOUR'
		| 'OR'
		| 'VAR_LESS_THAN'
		| 'VAR_LESS_THAN_OR_EQUAL'
		| 'VAR_GREATER_THAN'
		| 'VAR_GREATER_THAN_OR_EQUAL'
		| 'ACTION_STATUS_IS'
		| 'ACTION_STATUS_IS_NOT'
		| 'TRIGGERING_USER_IS'
		| 'TRIGGERING_USER_IS_NOT'
		| 'TRIGGERING_USER_IS_IN_GROUP'
		| 'TRIGGERING_USER_IS_NOT_IN_GROUP'
		| 'ON_PAYLOAD'
		| 'ON_PAYLOAD_AT_PATH';
	/** The value to compare the trigger variable against */
	trigger_variable_value?: string;
	/** The name of the variable to check in the trigger condition - an environment variable or a run variable (BUDDY_RUN_*), e.g. BUDDY_RUN_PR_DRAFT */
	trigger_variable_key?: string;
	/** The timezone for datetime trigger conditions (e.g., 'UTC', 'Europe/Warsaw') */
	timezone?: string;
	/** The hours when the datetime trigger should activate (0-23) */
	trigger_hours?: Array<number>;
	/** The days when the datetime trigger should activate (1-7, where 1 is Monday) */
	trigger_days?: Array<number>;
	/** The project name for cross-project pipeline triggers */
	trigger_project_name?: string;
	/** The pipeline name for cross-pipeline triggers */
	trigger_pipeline_name?: string;
	/** The username or email of the user who can trigger the pipeline */
	trigger_user?: string;
	/** The name of the group that can trigger the pipeline */
	trigger_group?: string;
	/** The file paths that must change to trigger the pipeline */
	trigger_condition_paths?: Array<string>;
	/** The action status to check for action status triggers */
	trigger_status?: 'SUCCESSFUL' | 'FAILED' | 'SKIPPED' | 'SUPPRESSED';
	/** The name of the action to check status for */
	trigger_action_name?: string;
};

export type BuddyworksTriggerConditionViewInput = {
	/** The type of trigger condition */
	trigger_condition?:
		| 'ALWAYS'
		| 'ON_CHANGE'
		| 'ON_CHANGE_AT_PATH'
		| 'VAR_IS'
		| 'VAR_IS_NOT'
		| 'VAR_CONTAINS'
		| 'VAR_NOT_CONTAINS'
		| 'DATETIME'
		| 'SUCCESS_PIPELINE'
		| 'DAY'
		| 'HOUR'
		| 'OR'
		| 'VAR_LESS_THAN'
		| 'VAR_LESS_THAN_OR_EQUAL'
		| 'VAR_GREATER_THAN'
		| 'VAR_GREATER_THAN_OR_EQUAL'
		| 'ACTION_STATUS_IS'
		| 'ACTION_STATUS_IS_NOT'
		| 'TRIGGERING_USER_IS'
		| 'TRIGGERING_USER_IS_NOT'
		| 'TRIGGERING_USER_IS_IN_GROUP'
		| 'TRIGGERING_USER_IS_NOT_IN_GROUP'
		| 'ON_PAYLOAD'
		| 'ON_PAYLOAD_AT_PATH';
	/** The value to compare the trigger variable against */
	trigger_variable_value?: string;
	/** The name of the variable to check in the trigger condition - an environment variable or a run variable (BUDDY_RUN_*), e.g. BUDDY_RUN_PR_DRAFT */
	trigger_variable_key?: string;
	/** The timezone for datetime trigger conditions (e.g., 'UTC', 'Europe/Warsaw') */
	timezone?: string;
	/** The hours when the datetime trigger should activate (0-23) */
	trigger_hours?: Array<number>;
	/** The days when the datetime trigger should activate (1-7, where 1 is Monday) */
	trigger_days?: Array<number>;
	/** The project name for cross-project pipeline triggers */
	trigger_project_name?: string;
	/** The pipeline name for cross-pipeline triggers */
	trigger_pipeline_name?: string;
	/** The username or email of the user who can trigger the pipeline */
	trigger_user?: string;
	/** The name of the group that can trigger the pipeline */
	trigger_group?: string;
	/** The file paths that must change to trigger the pipeline */
	trigger_condition_paths?: Array<string>;
	/** The action status to check for action status triggers */
	trigger_status?: 'SUCCESSFUL' | 'FAILED' | 'SKIPPED' | 'SUPPRESSED';
	/** The name of the action to check status for */
	trigger_action_name?: string;
	/** The list of nested trigger conditions for OR/AND operators */
	trigger_operands?: Array<BuddyworksTriggerConditionOperandViewInput>;
};

export type BuddyworksUserPermissionViewInput = {
	/** The ID of the user */
	id?: number;
	/** The access level for the user */
	access_level?:
		| 'DENIED'
		| 'READ_ONLY'
		| 'USE_ONLY'
		| 'BLIND'
		| 'RUN_ONLY'
		| 'READ_WRITE'
		| 'MANAGE'
		| 'DEFAULT'
		| 'ALLOWED'
		| 'STAGE'
		| 'COMMIT';
};

/** YAML pipeline definition configuration */
export type BuddyworksYamlDefinitionViewInput = {
	/** The file path to the YAML definition */
	path?: string;
	/** The git ref (branch/tag) where the YAML definition is located */
	branch?: string;
	/** The project name where the YAML definition is located */
	project?: string;
};

export type BuddyworksActionExecutionView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The unique ID of the action execution */
	action_execution_id?: string | null;
	/** The date and time when the action execution started */
	start_date?: string | null;
	/** The date and time when the action execution finished */
	finish_date?: string | null;
	/** The error message if the action execution failed */
	error_message?: string | null;
	/** The current status of the action execution */
	status?: string | null;
	/** The progress of the action execution in percentages (0-100) */
	progress?: number | null;
	action?: BuddyworksShortActionResponse | null;
	/** The ID of the user who terminated the action execution */
	terminator_id?: number | null;
	/** The date and time when the action execution was terminated */
	termination_date?: string | null;
	/** The ID of the user who approved the action execution */
	approver_id?: number | null;
	/** The date and time when the action execution was approved */
	approval_date?: string | null;
	/** The date and time when the action execution was queued to run. Kept when the action resumes after approval, so it marks the start of waiting for a free slot or for approval */
	init_date?: string | null;
	/** The variables passed to this action execution */
	passed_variables?: Array<BuddyworksSimpleVariableView> | null;
	/** The variables exported by this action execution */
	outputted_variables?: Array<BuddyworksSimpleVariableView> | null;
	/** The output from visual tests if any were run */
	visual_tests_output?: Array<BuddyworksVisualTestsOutputView> | null;
	terraform_plan?: BuddyworksTerraformPlanOutputView | null;
	/** The sandbox project ID associated with this action execution */
	sandbox_project_id?: number | null;
	/** The sandbox ID associated with this action execution */
	sandbox_id?: string | null;
	/** The target identifier where the action was executed */
	target?: string | null;
	loop_details?: BuddyworksLoopDetailsView | null;
	/** The console output log of the action execution */
	log?: Array<string> | null;
	/** The URL to download the full log file */
	log_url?: string | null;
};

export type BuddyworksActionResponse = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The ID of the action */
	id?: number | null;
	/** The name of the action */
	name?: string | null;
	/** The type of the action */
	type?: string | null;
	/** The git revision of the last successful run of the action */
	current_revision?: string | null;
	/** Specifies when the action should be executed. ON_SUCCESS actions run after every successful run, also one ended by an EARLY_EXIT action */
	trigger_time?: string | null;
	/** Defines whether the action should run in parallel with the next one */
	run_next?: string | null;
	/** Defines whether the action should be executed on each failure. Restricted to and required if the `trigger_time` is `ON_FAILURE` */
	run_only_on_first_failure?: boolean | null;
	/** When set to `true` the action is disabled. By default it is set to `false` */
	disabled?: boolean | null;
	/** The timeout in seconds */
	timeout?: number | null;
	/** If set to `true` the execution will proceed, mark action as a warning and jump to the next action. Doesn't apply to deployment actions */
	ignore_errors?: boolean | null;
	/** Number of retries if the action fails */
	retry_count?: number | null;
	/** Delay time between auto retries in seconds */
	retry_interval?: number | null;
	/** The status of the last run of the action */
	last_execution_status?: string | null;
};

export type BuddyworksActionsView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	actions?: Array<BuddyworksShortActionResponse> | null;
};

export type BuddyworksBranchView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The name of the branch */
	name?: string | null;
	commit?: BuddyworksShortCommitView | null;
	/** The description of the branch */
	description?: string | null;
	/** Indicates whether this branch is default branch in the repository */
	default?: boolean | null;
};

export type BuddyworksBranchesView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	branches?: Array<BuddyworksShortBranchView> | null;
};

export type BuddyworksClickUpCustomFieldFilter = {
	/** The name of the ClickUp custom field to match */
	name?: string | null;
	/** The list of accepted values of the custom field; matches when at least one value matches; empty means any value */
	values?: Array<string> | null;
};

export type BuddyworksCommitComparisonView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	base_commit?: BuddyworksShortCommitView | null;
	/** Number of commits ahead of the base */
	ahead?: number | null;
	/** Number of commits behind the base */
	behind?: number | null;
	/** List of commits in the comparison range */
	commits?: Array<BuddyworksShortCommitView> | null;
};

export type BuddyworksCommitIdView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The full SHA hash of the commit */
	revision?: string | null;
};

/** Statistics about the changes in this commit */
export type BuddyworksCommitStatsView = {
	/** The number of lines added in the commit */
	additions?: number | null;
	/** The number of lines deleted in the commit */
	deletions?: number | null;
	/** The total number of lines changed (additions + deletions) */
	total?: number | null;
};

export type BuddyworksCommitView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The full SHA hash of the commit */
	revision?: string | null;
	/** The date when the commit was authored */
	author_date?: string | null;
	/** The date when the commit was committed */
	commit_date?: string | null;
	/** The short SHA hash of the commit (first 7 characters) */
	short_revision?: string | null;
	/** The commit message */
	message?: string | null;
	committer?: BuddyworksMemberView | null;
	author?: BuddyworksMemberView | null;
	stats?: BuddyworksCommitStatsView | null;
	/** The list of files changed in this commit */
	files?: Array<BuddyworksFileEntryView> | null;
	/** API endpoint to GET the repository contents at this commit */
	content_url?: string | null;
	/** The parent commits of this commit */
	parents?: Array<BuddyworksCommitIdView> | null;
};

export type BuddyworksCommitsView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	commits?: Array<BuddyworksShortCommitView> | null;
};

export type BuddyworksEnvironmentVariableView = {
	/** The ID of the variable */
	id?: number | null;
	/** The name of the variable */
	key?: string | null;
	/** The value of the variable. Masked to bare `!encrypted` without manage rights; returned decrypted only for a variable of an environment with `allow_decrypted_values` enabled, read with the `MASKED_VARIABLE_VALUE_DECRYPTED` scope; sending the value back unchanged leaves the stored one intact */
	value?: string | null;
	/** The type of the added variable. Defaults to `VAR` when not set */
	type?: string | null;
	/** If set to `true` the variable value will be encrypted and hidden. Unsetting it without a new `value` clears the value */
	encrypted?: boolean | null;
	/** If set to `true` the variable value can be set by Buddy actions */
	settable?: boolean | null;
	/** Available only if `type=VAR`. Requires `settable=true`. If set to `true` the variable value can be set by Buddy actions only for execution time */
	run_only_settable?: boolean | null;
	/** Initial path for the variable */
	init_path?: string | null;
	/** Default value for the variable */
	defaults?: string | null;
	/** Specifies where to copy the file on each run. Required if `file_place` is `CONTAINER`, and must start with `/` or `~` */
	file_path?: string | null;
	/** File permission set on copy to a container on each run. Required if `file_place` is `CONTAINER` */
	file_chmod?: string | null;
	/** Required if `type` is `FILE`, `SSH_KEY`, `SSH_PUBLIC_KEY`, `IOS_KEYCHAIN`, or `IOS_PROVISION_PROFILES`, unless the variable is sandbox-scoped. If it's `NONE`, the variable can be used as a parameter in an action. For `CONTAINER`, the given key is additionally copied to an action container on… */
	file_place?: string | null;
	/** Whether the file is binary */
	binary?: boolean | null;
	/** Public value for SSH key type variables */
	public_value?: string | null;
	/** Fingerprint of SSH key */
	key_fingerprint?: string | null;
	/** Checksum of the variable value */
	checksum?: string | null;
	/** Password for certificates. Masked like `value` */
	password?: string | null;
	/** Passphrase for encrypted SSH keys. Masked like `value` */
	passphrase?: string | null;
	/** Key identifier for iOS certificates, provisioning profiles, or GPG keys */
	key_identifier?: string | null;
	/** Set to `true` to disable the variable. Disabled variables are not injected anywhere */
	disabled?: boolean | null;
	/** Note for this resource */
	note?: string | null;
	/** YAML note for AI agents operating on this resource */
	agent_note?: string | null;
};

/** The loop details of the execution, if the pipeline was executed in a loop */
export type BuddyworksExecutionLoopDetailsView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The status of the execution loop resolution */
	status?: string | null;
	/** The resolved execution loop variables as key-value pairs */
	resolved_variables?: Array<BuddyworksSimpleVariableView> | null;
	/** The error message if the execution loop resolution failed */
	error_message?: string | null;
};

export type BuddyworksExecutionView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The unique ID of the execution */
	id?: number | null;
	/** The date and time when the execution started */
	start_date?: string | null;
	/** The date and time when the execution finished */
	finish_date?: string | null;
	/** The mode that triggered the execution */
	triggered_on?: string | null;
	/** The priority of the execution. Default is NORMAL */
	priority?: string | null;
	/** The date when the execution should be run. Should be set in the format: 2026-11-18T12:38:16.000Z */
	delay_until?: string | null;
	/** Deploy from scratch */
	refresh?: boolean | null;
	/** Clear cache before running the pipeline */
	clear_cache?: boolean | null;
	/** The current status of the execution */
	status?: string | null;
	/** The comment or description provided for this execution */
	comment?: string | null;
	branch?: BuddyworksBranchView | null;
	tag?: BuddyworksTagView | null;
	pull_request?: BuddyworksPullRequestView | null;
	from_revision?: BuddyworksShortCommitView | null;
	to_revision?: BuddyworksShortCommitView | null;
	creator?: BuddyworksMemberView | null;
	environment?: BuddyworksShortEnvironmentView | null;
	artifact_version?: BuddyworksShortArtifactVersionView | null;
	loop_details?: BuddyworksExecutionLoopDetailsView | null;
	pipeline?: BuddyworksShortPipelineView | null;
	/** The list of action executions within this pipeline execution */
	action_executions?: Array<BuddyworksShortActionExecutionView> | null;
	/** Indicates whether the logs for this execution have been removed */
	logs_removed?: boolean | null;
	/** The list of pipeline executions */
	executions?: Array<BuddyworksExecutionView> | null;
	/** The list of files uploaded for this run and placed in the pipeline filesystem before execution */
	payload_files?: Array<BuddyworksPayloadFileView> | null;
	artifact?: BuddyworksShortArtifactView | null;
};

export type BuddyworksExecutionsView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The current page number */
	page?: number | null;
	/** The number of elements per page */
	page_size?: number | null;
	/** The total number of pages */
	total_page_count?: number | null;
	/** The number of elements on the current page */
	element_count?: number | null;
	/** The total number of elements across all pages */
	total_element_count?: number | null;
	executions?: Array<BuddyworksShortExecutionView> | null;
};

export type BuddyworksFileEntryView = {
	/** The name of the file that was changed */
	file_name?: string | null;
	/** The status of the file change */
	status?: string | null;
	/** The number of lines added in this file */
	additions?: number | null;
	/** The number of lines deleted in this file */
	deletions?: number | null;
	/** The total number of lines changed in this file (additions + deletions) */
	total?: number | null;
	/** The git patch/diff for this file */
	patch?: string | null;
};

/** Git metadata for a GIT artifact version */
export type BuddyworksGitVersionMetadataView = {
	/** The type of git reference the version points to */
	ref_type?: string | null;
	/** The short name of the git reference (branch or tag name) */
	short_name?: string | null;
	/** Whether this reference is the default ref of the repository */
	default_ref?: boolean | null;
	/** The full hash of the commit the version points to */
	commit_hash?: string | null;
	/** The abbreviated hash of the commit the version points to */
	short_commit_hash?: string | null;
	/** The name of the committer */
	committer_name?: string | null;
	/** The email of the committer */
	committer_email?: string | null;
	/** The commit timestamp */
	commit_date?: string | null;
	/** The name of the commit author */
	author_name?: string | null;
	/** The email of the commit author */
	author_email?: string | null;
	/** The authoring timestamp */
	author_date?: string | null;
};

export type BuddyworksGroupPermissionView = {
	/** The ID of the group */
	id?: number | null;
	/** The access level for the group */
	access_level?: string | null;
};

/** Integration reference */
export type BuddyworksIntegrationIdView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** A human-readable ID of the integration */
	identifier?: string | null;
	/** The unique hash ID of the integration */
	hash_id?: string | null;
	/** The name of the integration */
	name?: string | null;
	/** The type of integration */
	type?: string | null;
	/** The authentication method used by the integration. Required when the type has several authentication methods, optional when it has one. `DEFAULT` is deprecated: it is still accepted and mapped to `ACCESS_KEYS` (AMAZON), `SERVICE_ACCOUNT_JSON` (GOOGLE_SERVICE_ACCOUNT) or `SERVICE_PRINCIPAL`… */
	auth_type?: string | null;
	/** The host URL for custom integrations */
	host_url?: string | null;
	/** The webhook URL for receiving notifications */
	webhook_address?: string | null;
	/** The ATOP service URL */
	atop_url?: string | null;
	/** The application ID for Azure Cloud integrations */
	app_id?: string | null;
	/** The Google Cloud project ID */
	google_project?: string | null;
	/** The JWT audience for token validation */
	audience?: string | null;
};

/** The loop details of the action execution, if the action was executed in a loop */
export type BuddyworksLoopDetailsView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The status of the loop resolution */
	status?: string | null;
	/** The resolved loop variables as key-value pairs */
	resolved_variables?: Array<BuddyworksSimpleVariableView> | null;
	/** The error message if the loop resolution failed */
	error_message?: string | null;
};

/** User/member reference */
export type BuddyworksMemberView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The ID of the user */
	id?: number | null;
	/** The name of the user */
	name?: string | null;
	/** The unique username of the user */
	username?: string | null;
	/** The avatar URL of the user */
	avatar_url?: string | null;
	/** The email address of the user */
	email?: string | null;
	/** Whether the user has admin privileges */
	admin?: boolean | null;
	/** Whether the user is workspace owner */
	workspace_owner?: boolean | null;
};

export type BuddyworksPayloadFileView = {
	/** The identifier of the uploaded file returned by the upload endpoint */
	uuid?: string | null;
	/** The original name of the uploaded file; when the upload provides a relative path in the file name, the whole path is preserved */
	name?: string | null;
	/** The target path in the pipeline filesystem where the file is placed; when empty the file is placed under its original name, keeping the path provided during the upload */
	path?: string | null;
};

/** Access permissions configuration */
export type BuddyworksPermissionsView = {
	/** Access level for other workspace members */
	others?: string | null;
	/** List of specific users with their access levels */
	users?: Array<BuddyworksUserPermissionView> | null;
	/** List of user groups with their access levels */
	groups?: Array<BuddyworksGroupPermissionView> | null;
};

export type BuddyworksPipelineArtifactContextView = {
	/** A human-readable ID of artifact */
	identifier?: string | null;
	/** The scope of the artifact */
	scope?: string | null;
};

export type BuddyworksPipelineEnvironmentContextView = {
	/** A human-readable ID of the environment. Alphanumeric characters, underscores, and hyphens (hyphens cannot appear at the start or end). */
	identifier?: string | null;
	/** The list of tags associated with the environment */
	tags?: Array<string> | null;
	/** The scope of the environment */
	scope?: string | null;
};

/** The list of events that trigger the pipeline run */
export type BuddyworksPipelineEventView = {
	/** The type of event that triggers the pipeline */
	type?: string | null;
	/** The list of refs (branches/tags) that trigger the pipeline for push/ref events */
	refs?: Array<string> | null;
	/** The list of pull request events that trigger the pipeline. The accepted values depend on the repository provider, each provider uses its own native event types. For Buddy-hosted repositories the supported (and validated) types are: `OPENED`, `REOPENED`, `SYNCHRONIZED`, `CLOSED`, `MERGED`,… */
	events?: Array<string> | null;
	/** The list of branches for pull request events; for type `UT_SESSION_ENDED` it filters by the session branch (wildcards supported), empty means all branches */
	branches?: Array<string> | null;
	/** The list of artifacts that trigger the pipeline */
	artifacts?: Array<BuddyworksPipelineArtifactContextView> | null;
	/** The list of environments that trigger the pipeline */
	environments?: Array<BuddyworksPipelineEnvironmentContextView> | null;
	/** The start date for scheduled events (type `SCHEDULE`) */
	start_date?: string | null;
	/** The delay in minutes between scheduled runs (type `SCHEDULE`) */
	delay?: number | null;
	/** The cron expression for scheduled (type `SCHEDULE`) events e.g., '0 9 * * 1-5' for weekdays at 9 AM */
	cron?: string | null;
	/** The timezone for scheduled events (type `SCHEDULE`) e.g., 'UTC', 'Europe/Warsaw' */
	timezone?: string | null;
	/** Whether TOTP (Time-based One-Time Password) is enabled for webhook events (type `WEBHOOK`) */
	totp?: boolean | null;
	/** The email subject prefix for email trigger events (type `EMAIL`) */
	prefix?: string | null;
	/** The list of allowed email addresses that can trigger the pipeline via email (type `EMAIL`) */
	whitelist?: Array<string> | null;
	/** The list of sandbox targets that trigger the pipeline for sandbox events (type `SANDBOX_CREATED`, `SANDBOX_DELETED`, `SANDBOX_TIMED_OUT`) */
	targets?: Array<BuddyworksTargetView> | null;
	/** The identifier of the Sentry integration whose webhooks trigger the pipeline (type `SENTRY`) */
	integration?: string | null;
	/** The list of Sentry project slugs that trigger the pipeline; empty means all projects (type `SENTRY`) */
	projects?: Array<string> | null;
	/** The list of Sentry issue levels that trigger the pipeline e.g., `error`, `fatal`; empty means all levels (type `SENTRY`) */
	levels?: Array<string> | null;
	/** The list of Sentry issue substatuses that trigger the pipeline e.g., `new`, `regressed`; empty means all substatuses (type `SENTRY`) */
	substatuses?: Array<string> | null;
	/** The minimum number of events in the Sentry issue required to trigger the pipeline (type `SENTRY`) */
	count?: number | null;
	/** The minimum number of users affected by the Sentry issue required to trigger the pipeline (type `SENTRY`) */
	user_count?: number | null;
	/** The number of minutes to skip subsequent runs for the same Sentry issue after a triggered run (type `SENTRY`) */
	snooze_minutes?: number | null;
	/** The list of ClickUp folder names that trigger the pipeline; empty means all folders (type `CLICKUP`) */
	folders?: Array<string> | null;
	/** The list of ClickUp list names that trigger the pipeline; empty means all lists (type `CLICKUP`) */
	lists?: Array<string> | null;
	/** The list of ClickUp task priorities that trigger the pipeline e.g., `urgent`, `high`; empty means all priorities (type `CLICKUP`) */
	priorities?: Array<string> | null;
	/** The list of ClickUp task tags that trigger the pipeline; matches when at least one tag is present; empty means all tags (type `CLICKUP`) */
	tags?: Array<string> | null;
	/** The list of assignee email addresses that trigger the pipeline; matches when at least one assignee has a listed email; empty means all assignees (type `CLICKUP`) */
	assignees?: Array<string> | null;
	/** The list of creator email addresses that trigger the pipeline; matches when the task creator has a listed email; empty means all creators (type `CLICKUP`) */
	creators?: Array<string> | null;
	/** The list of custom field filters; each entry has a `name` and a list of `values` (matches when a value matches); entries are combined with AND (type `CLICKUP`) */
	custom_fields?: Array<BuddyworksClickUpCustomFieldFilter> | null;
	/** Whether to include subtasks; `true` (default) matches parent tasks and subtasks, `false` matches only top-level tasks (type `CLICKUP`) */
	include_subtasks?: boolean | null;
	/** The list of unit test suite identifiers (wildcards supported, e.g. `integration-*`) that trigger the pipeline; empty means all suites (type `UT_SESSION_ENDED`) */
	suites?: Array<string> | null;
	/** The list of statuses that trigger the pipeline (type `SENTRY`, `UT_SESSION_ENDED`) */
	statuses?: Array<string> | null;
};

/** The parameters passed to the remote pipeline definition */
export type BuddyworksPipelinePropertyView = {
	/** The key of the pipeline property */
	key?: string | null;
	/** The value of the pipeline property */
	value?: string | null;
};

export type BuddyworksPipelineResponse = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The unique ID of the pipeline */
	id?: number | null;
	/** A human-readable ID of pipeline */
	identifier?: string | null;
	/** The name of the pipeline */
	name?: string | null;
	/** The source of the pipeline definition */
	definition_source?: string | null;
	/** The git configuration reference type */
	git_config_ref?: string | null;
	/** Pipeline git context refs. If unset and events is empty, the pipeline counts as codeless */
	refs?: Array<string> | null;
	/** The list of events that trigger the pipeline run */
	events?: Array<BuddyworksPipelineEventView> | null;
	/** Names of the variables to loop over (`REGION`, not `$REGION` and not a value). The pipeline runs once for each item of the value, and once for each combination of items when several variables are listed. The variable value is split into items by new lines, or by commas when it has no new lines… */
	loop?: Array<string> | null;
	/** The priority of the pipeline */
	priority?: string | null;
	/** Indicates if the pipeline is disabled */
	disabled?: boolean | null;
	/** The reason why the pipeline is disabled */
	disabled_reason?: string | null;
	/** The status of the last run */
	last_execution_status?: string | null;
	/** The git revision of the last run */
	last_execution_revision?: string | null;
	/** The URL to the target site after deployment */
	target_site_url?: string | null;
	/** The template for commit status messages */
	execution_message_template?: string | null;
	/** The creation date of the pipeline */
	create_date?: string | null;
	/** Defines whether to upload everything from scratch on every run */
	always_from_scratch?: boolean | null;
	/** If set to true, the status of a given pipeline will not impact the project status on the dashboard */
	ignore_fail_on_project_status?: boolean | null;
	/** Which queued runs to skip when a new run starts: NEVER, ALWAYS, SAME_REF, SAME_ENVIRONMENT or SAME_ARTIFACT */
	skip_queued_runs?: string | null;
	/** Which in-progress runs to cancel when a new run starts: NEVER, ALWAYS, SAME_REF, SAME_ENVIRONMENT or SAME_ARTIFACT */
	cancel_inprogress_runs?: string | null;
	/** Defines whether to automatically clear cache before running the pipeline */
	auto_clear_cache?: boolean | null;
	/** Indicates if the pipeline is paused */
	paused?: boolean | null;
	/** Defines how many repeated failures are required to pause the pipeline */
	pause_on_repeated_failures?: number | null;
	/** If set to true, all refs will be fetched from the repository */
	fetch_all_refs?: boolean | null;
	/** If set to true, LFS files will be fetched from the external repository during pipeline runs */
	fetch_lfs?: boolean | null;
	/** If set to true, the pipeline will fail on environment preparation warnings */
	fail_on_prepare_env_warning?: boolean | null;
	/** Defines whether the pipeline can be run concurrently */
	concurrent_pipeline_runs?: boolean | null;
	/** Defines the depth of the git clone operation for shallow clones */
	clone_depth?: number | null;
	/** If set to true, the pipeline run result does not mark the commit: no status in Buddy or in the Git provider, no pull request check, and the pipeline cannot be a ruleset required check */
	do_not_create_commit_status?: boolean | null;
	/** Indicates that pipeline definition was probably removed on particular Git ref and pipeline won't be run on events */
	stale?: boolean | null;
	/** Indicates if the pipeline is waiting for the first push to the repository */
	waiting_for_push?: boolean | null;
	/** The resource configuration for the pipeline run */
	resources?: string | null;
	/** The path to the remote pipeline definition file */
	remote_path?: string | null;
	/** The ref of the remote pipeline definition */
	remote_ref?: string | null;
	/** The project name of the remote pipeline definition */
	remote_project_name?: string | null;
	/** The parameters passed to the remote pipeline definition */
	remote_parameters?: Array<BuddyworksPipelinePropertyView> | null;
	git_config?: BuddyworksYamlDefinitionView | null;
	/** The list of tags associated with the pipeline for organization */
	tags?: Array<string> | null;
	/** The base for git changeset calculation. Determines which changes trigger the pipeline */
	git_changeset_base?: string | null;
	/** The base for filesystem changeset calculation. Determines which file changes trigger the pipeline */
	filesystem_changeset_base?: string | null;
	/** The CPU architecture for the pipeline run */
	cpu?: string | null;
	/** If set to true, a description is required when executing the pipeline manually */
	description_required?: boolean | null;
	/** The folder name where the pipeline is organized */
	folder?: string | null;
	/** Note for this resource */
	note?: string | null;
	/** YAML note for AI agents operating on this resource */
	agent_note?: string | null;
	project?: BuddyworksShortProjectView | null;
	creator?: BuddyworksMemberView | null;
	/** Defines the cache scope */
	cache_scope?: string | null;
	/** The list of trigger conditions to meet so that the pipeline can be triggered */
	trigger_conditions?: Array<BuddyworksTriggerConditionView> | null;
	/** The list of environment variables defined for the pipeline */
	variables?: Array<BuddyworksEnvironmentVariableView> | null;
	/** The list of environments attached to the pipeline */
	environments?: Array<BuddyworksPipelineEnvironmentContextView> | null;
	/** The list of artifact contexts configured for the pipeline */
	artifacts?: Array<BuddyworksPipelineArtifactContextView> | null;
	permissions?: BuddyworksPermissionsView | null;
	/** If set to true, variables are managed by YAML configuration */
	manage_variables_by_yaml?: boolean | null;
	/** If set to true, permissions are managed by YAML configuration */
	manage_permissions_by_yaml?: boolean | null;
	/** The list of actions configured in the pipeline */
	actions?: Array<BuddyworksShortActionResponse> | null;
};

export type BuddyworksPipelinesView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	pipelines?: Array<BuddyworksShortPipelineView> | null;
};

export type BuddyworksPipelinesYamlView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** Base64 encoded string containing pipelines exported to YAML format */
	yaml?: string | null;
};

export type BuddyworksProjectView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The human-readable ID of the project */
	name?: string | null;
	/** The Name of the project */
	display_name?: string | null;
	/** The status of the project */
	status?: string | null;
	/** Indicates if this is a public project */
	access?: string | null;
	/** The creation date of the project */
	create_date?: string | null;
	/** Repo slug of the Bitbucket, GitHub or GitLab project the project is synchronized with; null for Buddy and custom repository projects */
	external_project_id?: string | null;
	/** ID of the project in GitLab. If unset, it is resolved from `external_project_id`. If set, it must point to the same GitLab project as `external_project_id` */
	git_lab_project_id?: number | null;
	/** SSH or HTTPS url of the git repository. Required when adding the project integrated with custom git repository */
	custom_repo_url?: string | null;
	/** Username used to authorize access to the git repository. Optional for HTTPS: leave empty and pass an access token in `custom_repo_pass` */
	custom_repo_user?: string | null;
	/** Password or access token used to authorize access to the git repository. Required when adding the project integrated with custom git repository and the provided `custom_repo_url` is the HTTPS url */
	custom_repo_pass?: string | null;
	/** The ID of the private SSH key used to authorize access to the git repository. Used when adding the project integrated with private git server by SSH url. If unset, the workspace SSH key is used */
	custom_repo_ssh_key_id?: number | null;
	created_by?: BuddyworksMemberView | null;
	/** The HTTP repository URL */
	http_repository?: string | null;
	/** The SSH repository URL */
	ssh_repository?: string | null;
	/** The default branch name */
	default_branch?: string | null;
	integration?: BuddyworksIntegrationIdView | null;
	/** Defines whether the submodules are fetched during the runs in this project */
	fetch_submodules?: boolean | null;
	/** Name of the key that will be used to authorize while fetching the submodules. Required when `fetch_submodules` is set to `true` */
	fetch_submodules_env_key?: string | null;
	/** Enables/disables pull requests in the project. Available only for projects synchronized with GitHub, GitHub Enterprise, GitLab or GitLab Enterprise repository */
	allow_pull_requests?: boolean | null;
	/** If set to true, the default branch will be updated from GitHub/GitLab/Bitbucket. */
	update_default_branch_from_external?: boolean | null;
	/** If set to true, the project is created without any repository attached. */
	without_repository?: boolean | null;
};

export type BuddyworksProjectsView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	projects?: Array<BuddyworksShortProjectView> | null;
};

export type BuddyworksPullRequestFilesView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The list of files changed in the pull request */
	files?: Array<BuddyworksFileEntryView> | null;
};

export type BuddyworksPullRequestView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The pull request reference name (e.g., 'pull/5') */
	name?: string | null;
	/** The pull request number */
	number?: number | null;
	/** The HTML URL to the pull request on GitHub */
	github_html_url?: string | null;
	/** The state of the pull request (OPEN, CLOSED, MERGED) */
	state?: string | null;
	/** The title of the pull request */
	title?: string | null;
	/** The description of the pull request */
	description?: string | null;
	/** The name of the base branch (the branch the changes are merged into) */
	base?: string | null;
	/** The name of the head branch (the branch containing the changes) */
	head?: string | null;
	/** The revision of the last commit on the head branch */
	head_sha?: string | null;
	/** Indicates whether the pull request is a draft */
	draft?: boolean | null;
	/** Indicates whether the head branch can be merged into the base branch without conflicts (MERGEABLE, CONFLICTING, UNKNOWN) */
	mergeable?: string | null;
	/** The number of commits on the head branch that are not on the base branch; empty when unknown */
	ahead?: number | null;
	/** The number of commits on the base branch that are not on the head branch; empty when unknown */
	behind?: number | null;
	/** The date when the pull request was created */
	create_date?: string | null;
	/** The date when the pull request was last updated */
	last_update_date?: string | null;
	/** The date when the pull request was merged */
	merged_date?: string | null;
	/** The date when the pull request was closed */
	closed_date?: string | null;
	/** The labels assigned to the pull request */
	labels?: Array<string> | null;
	/** The logins of the users assigned to the pull request */
	assignees?: Array<string> | null;
	/** The logins of the users requested to review the pull request */
	reviewers?: Array<string> | null;
	/** The provider of the pull request: BUDDY for pull requests in repositories hosted in Buddy, otherwise the integrated Git provider */
	origin?: string | null;
};

export type BuddyworksPullRequestsView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	pull_requests?: Array<BuddyworksPullRequestView> | null;
};

export type BuddyworksShortActionExecutionView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The unique ID of the action execution */
	action_execution_id?: string | null;
	/** The date and time when the action execution started */
	start_date?: string | null;
	/** The date and time when the action execution finished */
	finish_date?: string | null;
	/** The error message if the action execution failed */
	error_message?: string | null;
	/** The current status of the action execution */
	status?: string | null;
	/** The progress of the action execution in percentages (0-100) */
	progress?: number | null;
	action?: BuddyworksShortActionResponse | null;
	/** The ID of the user who terminated the action execution */
	terminator_id?: number | null;
	/** The date and time when the action execution was terminated */
	termination_date?: string | null;
	/** The ID of the user who approved the action execution */
	approver_id?: number | null;
	/** The date and time when the action execution was approved */
	approval_date?: string | null;
	/** The date and time when the action execution was queued to run. Kept when the action resumes after approval, so it marks the start of waiting for a free slot or for approval */
	init_date?: string | null;
	/** The variables passed to this action execution */
	passed_variables?: Array<BuddyworksSimpleVariableView> | null;
	/** The variables exported by this action execution */
	outputted_variables?: Array<BuddyworksSimpleVariableView> | null;
	/** The output from visual tests if any were run */
	visual_tests_output?: Array<BuddyworksVisualTestsOutputView> | null;
	terraform_plan?: BuddyworksTerraformPlanOutputView | null;
	/** The sandbox project ID associated with this action execution */
	sandbox_project_id?: number | null;
	/** The sandbox ID associated with this action execution */
	sandbox_id?: string | null;
	/** The target identifier where the action was executed */
	target?: string | null;
	loop_details?: BuddyworksLoopDetailsView | null;
};

export type BuddyworksShortActionResponse = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The ID of the action */
	id?: number | null;
	/** The name of the action */
	name?: string | null;
	/** The type of the action */
	type?: string | null;
	/** The git revision of the last successful run of the action */
	current_revision?: string | null;
	/** Specifies when the action should be executed. ON_SUCCESS actions run after every successful run, also one ended by an EARLY_EXIT action */
	trigger_time?: string | null;
	/** Defines whether the action should run in parallel with the next one */
	run_next?: string | null;
	/** Defines whether the action should be executed on each failure. Restricted to and required if the `trigger_time` is `ON_FAILURE` */
	run_only_on_first_failure?: boolean | null;
	/** When set to `true` the action is disabled. By default it is set to `false` */
	disabled?: boolean | null;
	/** The timeout in seconds */
	timeout?: number | null;
	/** If set to `true` the execution will proceed, mark action as a warning and jump to the next action. Doesn't apply to deployment actions */
	ignore_errors?: boolean | null;
	/** Number of retries if the action fails */
	retry_count?: number | null;
	/** Delay time between auto retries in seconds */
	retry_interval?: number | null;
	/** The status of the last run of the action */
	last_execution_status?: string | null;
};

/** Short representation of a artifact version for list views */
export type BuddyworksShortArtifactVersionView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The unique ID of the version (used in API endpoints) */
	id?: string | null;
	/** The version identifier (e.g., latest, v1.2.0, stable). For GIT artifacts it must be a full git ref: refs/heads/<branch> (e.g., refs/heads/main) or refs/tags/<tag> (e.g., refs/tags/v1.2.0). */
	version?: string | null;
	/** Size of the version content in bytes */
	size?: number | null;
	/** Version creation timestamp */
	created_date?: string | null;
	/** Whether the GitHub release synced into this version is a draft. Present only for GH_RELEASE artifacts */
	draft?: boolean | null;
	/** Whether the GitHub release synced into this version is a pre-release. Present only for GH_RELEASE artifacts */
	prerelease?: boolean | null;
	git_metadata?: BuddyworksGitVersionMetadataView | null;
	/** Status of the version. READY when its content is available, COPYING while the content of the version given in 'from' is being copied into it, COPY_FAILED when that copy failed */
	status?: string | null;
	/** Direct URL to access the artifact version content. For CONTAINER artifacts, this is the registry URL (e.g., container.registry.sh/ttests/ubuntu:latest). For FILES artifacts, this is the HTTP server URL where the content is served (e.g., https://latest-my-artifact.bucket-1.registry.sh/). For… */
	version_url?: string | null;
};

/** Short representation of a artifact object */
export type BuddyworksShortArtifactView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The unique ID of the artifact */
	id?: string | null;
	/** The type of artifact */
	type?: string | null;
	/** The subtype of the artifact. GH_RELEASE artifacts have their versions synced from GitHub releases. Only GH_RELEASE can be set on create */
	subtype?: string | null;
	/** The display name of the artifact */
	name?: string | null;
	/** The human-readable identifier of the artifact */
	identifier?: string | null;
	/** The scope level of the artifact */
	scope?: string | null;
	/** Total size of all artifact versions in bytes */
	size?: number | null;
};

export type BuddyworksShortBranchView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The name of the branch */
	name?: string | null;
	/** Indicates whether this branch is default branch in the repository */
	default?: boolean | null;
};

export type BuddyworksShortCommitView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The full SHA hash of the commit */
	revision?: string | null;
	/** The date when the commit was authored */
	author_date?: string | null;
	/** The date when the commit was committed */
	commit_date?: string | null;
	/** The short SHA hash of the commit (first 7 characters) */
	short_revision?: string | null;
	/** The commit message */
	message?: string | null;
	committer?: BuddyworksMemberView | null;
	author?: BuddyworksMemberView | null;
};

export type BuddyworksShortEnvironmentView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The ID of the environment */
	id?: string | null;
	/** The name of the environment */
	name?: string | null;
	/** A human-readable ID of the environment. Alphanumeric characters, underscores, and hyphens (hyphens cannot appear at the start or end). */
	identifier?: string | null;
	/** The list of tags associated with the environment */
	tags?: Array<string> | null;
	/** The scope of the environment */
	scope?: string | null;
};

export type BuddyworksShortExecutionView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The unique ID of the execution */
	id?: number | null;
	/** The date and time when the execution started */
	start_date?: string | null;
	/** The date and time when the execution finished */
	finish_date?: string | null;
	/** The mode that triggered the execution */
	triggered_on?: string | null;
	/** The priority of the execution. Default is NORMAL */
	priority?: string | null;
	/** The date when the execution should be run. Should be set in the format: 2026-11-18T12:38:16.000Z */
	delay_until?: string | null;
	/** Deploy from scratch */
	refresh?: boolean | null;
	/** Clear cache before running the pipeline */
	clear_cache?: boolean | null;
	/** The current status of the execution */
	status?: string | null;
	/** The comment or description provided for this execution */
	comment?: string | null;
	branch?: BuddyworksBranchView | null;
	tag?: BuddyworksTagView | null;
	pull_request?: BuddyworksPullRequestView | null;
	from_revision?: BuddyworksShortCommitView | null;
	to_revision?: BuddyworksShortCommitView | null;
	creator?: BuddyworksMemberView | null;
	environment?: BuddyworksShortEnvironmentView | null;
	artifact_version?: BuddyworksShortArtifactVersionView | null;
	loop_details?: BuddyworksExecutionLoopDetailsView | null;
	artifact?: BuddyworksShortArtifactView | null;
};

/** Short representation of a pipeline */
export type BuddyworksShortPipelineView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The unique ID of the pipeline */
	id?: number | null;
	/** A human-readable ID of pipeline */
	identifier?: string | null;
	/** The name of the pipeline */
	name?: string | null;
	/** The source of the pipeline definition */
	definition_source?: string | null;
	/** The git configuration reference type */
	git_config_ref?: string | null;
	/** Pipeline git context refs. If unset and events is empty, the pipeline counts as codeless */
	refs?: Array<string> | null;
	/** The list of events that trigger the pipeline run */
	events?: Array<BuddyworksPipelineEventView> | null;
	/** Names of the variables to loop over (`REGION`, not `$REGION` and not a value). The pipeline runs once for each item of the value, and once for each combination of items when several variables are listed. The variable value is split into items by new lines, or by commas when it has no new lines… */
	loop?: Array<string> | null;
	/** The priority of the pipeline */
	priority?: string | null;
	/** Indicates if the pipeline is disabled */
	disabled?: boolean | null;
	/** The reason why the pipeline is disabled */
	disabled_reason?: string | null;
	/** The status of the last run */
	last_execution_status?: string | null;
	/** The git revision of the last run */
	last_execution_revision?: string | null;
	/** The URL to the target site after deployment */
	target_site_url?: string | null;
	/** The template for commit status messages */
	execution_message_template?: string | null;
	/** The creation date of the pipeline */
	create_date?: string | null;
	/** Defines whether to upload everything from scratch on every run */
	always_from_scratch?: boolean | null;
	/** If set to true, the status of a given pipeline will not impact the project status on the dashboard */
	ignore_fail_on_project_status?: boolean | null;
	/** Which queued runs to skip when a new run starts: NEVER, ALWAYS, SAME_REF, SAME_ENVIRONMENT or SAME_ARTIFACT */
	skip_queued_runs?: string | null;
	/** Which in-progress runs to cancel when a new run starts: NEVER, ALWAYS, SAME_REF, SAME_ENVIRONMENT or SAME_ARTIFACT */
	cancel_inprogress_runs?: string | null;
	/** Defines whether to automatically clear cache before running the pipeline */
	auto_clear_cache?: boolean | null;
	/** Indicates if the pipeline is paused */
	paused?: boolean | null;
	/** Defines how many repeated failures are required to pause the pipeline */
	pause_on_repeated_failures?: number | null;
	/** If set to true, all refs will be fetched from the repository */
	fetch_all_refs?: boolean | null;
	/** If set to true, LFS files will be fetched from the external repository during pipeline runs */
	fetch_lfs?: boolean | null;
	/** If set to true, the pipeline will fail on environment preparation warnings */
	fail_on_prepare_env_warning?: boolean | null;
	/** Defines whether the pipeline can be run concurrently */
	concurrent_pipeline_runs?: boolean | null;
	/** Defines the depth of the git clone operation for shallow clones */
	clone_depth?: number | null;
	/** If set to true, the pipeline run result does not mark the commit: no status in Buddy or in the Git provider, no pull request check, and the pipeline cannot be a ruleset required check */
	do_not_create_commit_status?: boolean | null;
	/** Indicates that pipeline definition was probably removed on particular Git ref and pipeline won't be run on events */
	stale?: boolean | null;
	/** Indicates if the pipeline is waiting for the first push to the repository */
	waiting_for_push?: boolean | null;
	/** The resource configuration for the pipeline run */
	resources?: string | null;
	/** The path to the remote pipeline definition file */
	remote_path?: string | null;
	/** The ref of the remote pipeline definition */
	remote_ref?: string | null;
	/** The project name of the remote pipeline definition */
	remote_project_name?: string | null;
	/** The parameters passed to the remote pipeline definition */
	remote_parameters?: Array<BuddyworksPipelinePropertyView> | null;
	git_config?: BuddyworksYamlDefinitionView | null;
	/** The list of tags associated with the pipeline for organization */
	tags?: Array<string> | null;
	/** The base for git changeset calculation. Determines which changes trigger the pipeline */
	git_changeset_base?: string | null;
	/** The base for filesystem changeset calculation. Determines which file changes trigger the pipeline */
	filesystem_changeset_base?: string | null;
	/** The CPU architecture for the pipeline run */
	cpu?: string | null;
	/** If set to true, a description is required when executing the pipeline manually */
	description_required?: boolean | null;
	/** The folder name where the pipeline is organized */
	folder?: string | null;
	/** Note for this resource */
	note?: string | null;
	/** YAML note for AI agents operating on this resource */
	agent_note?: string | null;
};

/** Short representation of a project */
export type BuddyworksShortProjectView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The human-readable ID of the project */
	name?: string | null;
	/** The Name of the project */
	display_name?: string | null;
	/** The status of the project */
	status?: string | null;
	/** Indicates if this is a public project */
	access?: string | null;
	/** The creation date of the project */
	create_date?: string | null;
};

export type BuddyworksShortTagView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The name of the tag */
	name?: string | null;
};

export type BuddyworksShortWebhookView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The ID of the webhook */
	id?: number | null;
	/** The URL to which the payload will be sent */
	target_url?: string | null;
	/** The name of the webhook */
	name?: string | null;
};

export type BuddyworksShortWorkspaceView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The ID of the workspace */
	id?: number | null;
	/** The name of the workspace */
	name?: string | null;
	/** The human-readable ID of the workspace. Alphanumeric characters, underscores, and hyphens (hyphens cannot appear at the start or end). */
	domain?: string | null;
};

export type BuddyworksSimpleVariableView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The name of the variable */
	key?: string | null;
	/** The value of the variable. Masked to bare `!encrypted` without manage rights; returned decrypted only for a variable of an environment with `allow_decrypted_values` enabled, read with the `MASKED_VARIABLE_VALUE_DECRYPTED` scope; sending the value back unchanged leaves the stored one intact */
	value?: string | null;
	/** If set to `true` the variable value will be encrypted and hidden. Unsetting it without a new `value` clears the value */
	encrypted?: boolean | null;
};

export type BuddyworksTagView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The name of the tag */
	name?: string | null;
	commit?: BuddyworksShortCommitView | null;
	/** The tag message (for annotated tags) */
	message?: string | null;
};

export type BuddyworksTagsView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	tags?: Array<BuddyworksShortTagView> | null;
};

export type BuddyworksTargetView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The ID of the target */
	id?: string | null;
	/** A human-readable ID. Alphanumeric characters, underscores, and hyphens (hyphens cannot appear at the start or end). */
	identifier?: string | null;
	/** The name of the target */
	name?: string | null;
	/** Indicates if this target is disabled (default: `false`) */
	disabled?: boolean | null;
	/** The type of the target */
	type?: string | null;
};

/** The monthly cost estimation of the plan. Empty when cost estimation is disabled or failed */
export type BuddyworksTerraformPlanCostView = {
	/** The monthly cost after the change, as a decimal number */
	monthly?: string | null;
	/** The monthly cost before the change, as a decimal number */
	past_monthly?: string | null;
	/** The change of the monthly cost, as a decimal number, negative when the cost drops */
	diff_monthly?: string | null;
	/** The change of the monthly cost in percent of the cost before the change. Empty when the cost before the change is 0 */
	diff_percent?: string | null;
	/** The currency of the costs, e.g. USD */
	currency?: string | null;
	/** The number of resources Infracost does not support and left out of the estimation, so a cost of 0 is not a guaranteed value */
	unpriced_count?: number | null;
};

export type BuddyworksTerraformPlanOutputView = {
	/** The number of resources to be created by the plan, replacements included */
	added?: number | null;
	/** The number of resources to be updated in place by the plan */
	changed?: number | null;
	/** The number of resources to be destroyed by the plan, replacements included */
	destroyed?: number | null;
	/** The list of resources affected by the plan */
	resources?: Array<BuddyworksTerraformPlanResourceView> | null;
	cost?: BuddyworksTerraformPlanCostView | null;
};

export type BuddyworksTerraformPlanResourceView = {
	/** The Terraform address of the resource, e.g. aws_s3_bucket.assets */
	address?: string | null;
	/** The Terraform type of the resource, e.g. aws_s3_bucket */
	resource_type?: string | null;
	/** The change planned for the resource: CREATE, UPDATE, DELETE, DESTROY_CREATE (destroyed before being recreated) or CREATE_DESTROY (created before the old one is destroyed) */
	change_type?: string | null;
	/** The attributes of the resource before the change, as a JSON string. Sensitive values are masked, null for a created resource */
	before?: string | null;
	/** The attributes of the resource after the change, as a JSON string. Sensitive values are masked, values resolved only during apply are marked as (known after apply), null for a destroyed resource */
	after?: string | null;
	/** The result of applying the change: APPLIED or FAILED. Empty until the plan is applied by a Terraform Apply action */
	apply_status?: string | null;
	/** The errors Terraform reported for this resource during apply, with secrets masked. Empty when no error was reported for the resource */
	error_message?: string | null;
	/** The monthly cost of the resource after the change. Empty when cost estimation is disabled or the resource is not priced */
	monthly_cost?: string | null;
	/** The monthly cost of the resource before the change. Empty when cost estimation is disabled or the resource is not priced */
	past_monthly_cost?: string | null;
};

export type BuddyworksTriggerConditionOperandView = {
	/** The type of trigger condition */
	trigger_condition?: string | null;
	/** The value to compare the trigger variable against */
	trigger_variable_value?: string | null;
	/** The name of the variable to check in the trigger condition - an environment variable or a run variable (BUDDY_RUN_*), e.g. BUDDY_RUN_PR_DRAFT */
	trigger_variable_key?: string | null;
	/** The timezone for datetime trigger conditions (e.g., 'UTC', 'Europe/Warsaw') */
	timezone?: string | null;
	/** The hours when the datetime trigger should activate (0-23) */
	trigger_hours?: Array<number> | null;
	/** The days when the datetime trigger should activate (1-7, where 1 is Monday) */
	trigger_days?: Array<number> | null;
	/** The project name for cross-project pipeline triggers */
	trigger_project_name?: string | null;
	/** The pipeline name for cross-pipeline triggers */
	trigger_pipeline_name?: string | null;
	/** The username or email of the user who can trigger the pipeline */
	trigger_user?: string | null;
	/** The name of the group that can trigger the pipeline */
	trigger_group?: string | null;
	/** The file paths that must change to trigger the pipeline */
	trigger_condition_paths?: Array<string> | null;
	/** The action status to check for action status triggers */
	trigger_status?: string | null;
	/** The name of the action to check status for */
	trigger_action_name?: string | null;
};

export type BuddyworksTriggerConditionView = {
	/** The type of trigger condition */
	trigger_condition?: string | null;
	/** The value to compare the trigger variable against */
	trigger_variable_value?: string | null;
	/** The name of the variable to check in the trigger condition - an environment variable or a run variable (BUDDY_RUN_*), e.g. BUDDY_RUN_PR_DRAFT */
	trigger_variable_key?: string | null;
	/** The timezone for datetime trigger conditions (e.g., 'UTC', 'Europe/Warsaw') */
	timezone?: string | null;
	/** The hours when the datetime trigger should activate (0-23) */
	trigger_hours?: Array<number> | null;
	/** The days when the datetime trigger should activate (1-7, where 1 is Monday) */
	trigger_days?: Array<number> | null;
	/** The project name for cross-project pipeline triggers */
	trigger_project_name?: string | null;
	/** The pipeline name for cross-pipeline triggers */
	trigger_pipeline_name?: string | null;
	/** The username or email of the user who can trigger the pipeline */
	trigger_user?: string | null;
	/** The name of the group that can trigger the pipeline */
	trigger_group?: string | null;
	/** The file paths that must change to trigger the pipeline */
	trigger_condition_paths?: Array<string> | null;
	/** The action status to check for action status triggers */
	trigger_status?: string | null;
	/** The name of the action to check status for */
	trigger_action_name?: string | null;
	/** The list of nested trigger conditions for OR/AND operators */
	trigger_operands?: Array<BuddyworksTriggerConditionOperandView> | null;
};

export type BuddyworksUserPermissionView = {
	/** The ID of the user */
	id?: number | null;
	/** The access level for the user */
	access_level?: string | null;
};

export type BuddyworksVisualTestsOutputView = {
	/** The URL to the visual tests results */
	url?: string | null;
	/** The status of the visual tests execution */
	status?: string | null;
	/** The error message if the visual tests failed */
	error?: string | null;
};

export type BuddyworksWebhookRequestView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The timestamp when the webhook request was made */
	post_date?: string | null;
	/** The HTTP response code of the webhook request */
	response_status?: number | null;
	/** The request body sent to the webhook */
	body?: string | null;
};

export type BuddyworksWebhookView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The ID of the webhook */
	id?: number | null;
	/** The URL to which the payload will be sent */
	target_url?: string | null;
	/** The name of the webhook */
	name?: string | null;
	/** The value sent in the payload required by the webservice to validate the request */
	secret_key?: string | null;
	/** The array of project name IDs from which webhooks will be executed */
	projects?: Array<string> | null;
	/** Set of events that trigger the webhook */
	events?: Array<string> | null;
	/** Collection of recent webhook requests */
	requests?: Array<BuddyworksWebhookRequestView> | null;
};

export type BuddyworksWebhooksView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	webhooks?: Array<BuddyworksShortWebhookView> | null;
};

export type BuddyworksWorkspaceView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	/** The ID of the workspace */
	id?: number | null;
	/** The name of the workspace */
	name?: string | null;
	/** The human-readable ID of the workspace. Alphanumeric characters, underscores, and hyphens (hyphens cannot appear at the start or end). */
	domain?: string | null;
	/** The ID of the workspace owner */
	owner_id?: number | null;
	/** Whether the workspace is frozen */
	frozen?: boolean | null;
	/** The date and time when the workspace was created */
	create_date?: string | null;
	/** Default pipeline resource allocation for the workspace */
	default_pipeline_resource?: string | null;
	/** Whether Single Sign-On (SSO) is enabled for the workspace */
	sso_enabled?: boolean | null;
	/** Whether public pipelines are disabled in the workspace */
	public_pipelines_disabled?: boolean | null;
};

export type BuddyworksWorkspacesView = {
	/** API endpoint to GET this object */
	url?: string | null;
	/** Web URL to view this object in Buddy.works */
	html_url?: string | null;
	workspaces?: Array<BuddyworksShortWorkspaceView> | null;
};

/** YAML pipeline definition configuration */
export type BuddyworksYamlDefinitionView = {
	/** The file path to the YAML definition */
	path?: string | null;
	/** The git ref (branch/tag) where the YAML definition is located */
	branch?: string | null;
	/** The project name where the YAML definition is located */
	project?: string | null;
};

export type BuddyworksOperationInputs = {
	'actionRuns.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the pipeline */
		pipeline_id: number;
		/** The ID of the execution */
		execution_id: number;
		/** The ID of the action execution */
		id: string;
	};
	'actions.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the pipeline */
		pipeline_id: number;
		/** The ID of the action */
		id: number;
	};
	'actions.list': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the pipeline */
		pipeline_id: number;
		/** Filter actions by trigger time */
		trigger_time?:
			| 'ON_EVERY_EXECUTION'
			| 'ON_SUCCESS'
			| 'ON_FAILURE'
			| 'ON_BACK_TO_SUCCESS'
			| 'ON_WARNING'
			| 'ON_WAIT_FOR_APPROVE'
			| 'ON_TERMINATE';
	};
	'branches.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The name of the branch */
		name: string;
	};
	'branches.list': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
	};
	'commits.compare': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The revision before the first one from the returned list */
		base: string;
		/** The last revision in the returned list */
		head: string;
	};
	'commits.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The git revision (commit SHA, branch name, or tag name) */
		revision: string;
	};
	'commits.list': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The number of the successive pages (results are split into pages of per_page elements each). */
		page?: number;
		/** Specifies the number of returned elements on the page. The default value is 20. */
		per_page?: number;
		/** Filter commits by file path */
		path?: string;
		/** Filter commits by branch name */
		branch?: string;
		/** Filter commits by author name or email */
		author?: string;
		/** Filter commits since date (ISO 8601 format) */
		since?: string;
		/** Filter commits until date (ISO 8601 format) */
		until?: string;
		/** SHA or branch/tag to start listing commits from. Default: the repository’s default branch (usually master) */
		revision?: string;
	};
	'pipelines.create': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the source pipeline to clone from */
		source_pipeline_id?: number;
		/** The name of the pipeline */
		name?: string;
		identifier?: string;
		/** Pipeline git context refs. If unset and events is empty, the pipeline counts as codeless */
		refs?: Array<string>;
		/** The list of events that trigger the pipeline run */
		events?: Array<BuddyworksPipelineEventViewInput>;
		/** The folder name where the pipeline is organized */
		folder?: string;
		/** The priority of the pipeline */
		priority?: 'LOW' | 'NORMAL' | 'HIGH';
		/** Indicates if the pipeline is disabled */
		disabled?: boolean;
		/** The reason why the pipeline is disabled */
		disabled_reason?: string;
		/** The URL to the target site after deployment */
		target_site_url?: string;
		/** The template for commit status messages */
		execution_message_template?: string;
		/** Defines whether to upload everything from scratch on every run */
		always_from_scratch?: boolean;
		/** If set to true, the status of a given pipeline will not impact the project status on the dashboard */
		ignore_fail_on_project_status?: boolean;
		/** Which queued runs to skip when a new run starts: NEVER, ALWAYS, SAME_REF, SAME_ENVIRONMENT or SAME_ARTIFACT */
		skip_queued_runs?:
			| 'NEVER'
			| 'ALWAYS'
			| 'SAME_REF'
			| 'SAME_ENVIRONMENT'
			| 'SAME_ARTIFACT';
		/** Which in-progress runs to cancel when a new run starts: NEVER, ALWAYS, SAME_REF, SAME_ENVIRONMENT or SAME_ARTIFACT */
		cancel_inprogress_runs?:
			| 'NEVER'
			| 'ALWAYS'
			| 'SAME_REF'
			| 'SAME_ENVIRONMENT'
			| 'SAME_ARTIFACT';
		/** Defines the cache scope */
		cache_scope?: 'PIPELINE' | 'PROJECT' | 'WORKSPACE';
		/** Defines whether to automatically clear cache before running the pipeline */
		auto_clear_cache?: boolean;
		/** Defines how many repeated failures are required to pause the pipeline */
		pause_on_repeated_failures?: number;
		/** If set to true, all refs will be fetched from the repository */
		fetch_all_refs?: boolean;
		/** If set to true, LFS files will be fetched from the external repository during pipeline runs */
		fetch_lfs?: boolean;
		/** If set to true, the pipeline will fail on environment preparation warnings */
		fail_on_prepare_env_warning?: boolean;
		/** Defines whether the pipeline can be run concurrently */
		concurrent_pipeline_runs?: boolean;
		/** Defines the depth of the git clone operation for shallow clones */
		clone_depth?: number;
		/** If set to true, the pipeline run result does not mark the commit: no status in Buddy or in the Git provider, no pull request check, and the pipeline cannot be a ruleset required check */
		do_not_create_commit_status?: boolean;
		/** The list of trigger conditions to meet so that the pipeline can be triggered */
		trigger_conditions?: Array<BuddyworksTriggerConditionViewInput>;
		/** The list of environment variables defined for the pipeline */
		variables?: Array<BuddyworksAddVariableInObjectRequestInput>;
		/** The resource configuration for the pipeline run */
		resources?:
			| 'DEFAULT'
			| 'NANO'
			| 'SMALL'
			| 'MEDIUM'
			| 'LARGE'
			| 'XLARGE'
			| 'CUSTOM'
			| 'X2LARGE';
		/** The base for git changeset calculation. Determines which changes trigger the pipeline */
		git_changeset_base?:
			| 'LATEST_RUN'
			| 'LATEST_RUN_MATCHING_REF'
			| 'PULL_REQUEST';
		/** The base for filesystem changeset calculation. Determines which file changes trigger the pipeline */
		filesystem_changeset_base?: 'DATE_MODIFIED' | 'CONTENTS';
		/** The list of tags associated with the pipeline for organization */
		tags?: Array<string>;
		/** The CPU architecture for the pipeline run */
		cpu?: 'X64' | 'ARM' | 'X86';
		/** If set to true, a description is required when executing the pipeline manually */
		description_required?: boolean;
		/** If set to true, variables are managed by YAML configuration */
		manage_variables_by_yaml?: boolean;
		/** If set to true, permissions are managed by YAML configuration */
		manage_permissions_by_yaml?: boolean;
		/** The list of environments attached to the pipeline */
		environments?: Array<BuddyworksPipelineEnvironmentContextViewInput>;
		/** The list of artifact contexts configured for the pipeline */
		artifacts?: Array<BuddyworksPipelineArtifactContextViewInput>;
		permissions?: BuddyworksPermissionsViewInput;
		/** Indicates if the pipeline is paused */
		paused?: boolean;
		/** The source of the pipeline definition */
		definition_source?: 'LOCAL' | 'REMOTE';
		/** The git configuration reference type */
		git_config_ref?: 'NONE' | 'DYNAMIC' | 'FIXED';
		/** The path to the remote pipeline definition file */
		remote_path?: string;
		/** The ref of the remote pipeline definition */
		remote_ref?: string;
		/** The project name of the remote pipeline definition */
		remote_project_name?: string;
		/** The parameters passed to the remote pipeline definition */
		remote_parameters?: Array<BuddyworksPipelinePropertyViewInput>;
		git_config?: BuddyworksYamlDefinitionViewInput;
		/** Names of the variables to loop over (`REGION`, not `$REGION` and not a value). The pipeline runs once for each item of the value, and once for each combination of items when several variables are listed. The variable value is split into items by new lines, or by commas when it has no new lines… */
		loop?: Array<string>;
		/** Note for this resource */
		note?: string;
		/** YAML note for AI agents operating on this resource */
		agent_note?: string;
	};
	'pipelines.delete': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the pipeline */
		id: number;
	};
	'pipelines.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the pipeline */
		id: number;
	};
	'pipelines.list': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The number of the successive pages (results are split into pages of per_page elements each). */
		page?: number;
		/** Specifies the number of returned elements on the page. The default value is 20. */
		per_page?: number;
		/** Specifies the column to sort results by. Can be one of `name` or `id` */
		sort_by?: string;
		/** Specifies the direction of the ordering. Can be one of `ASC` or `DESC` */
		sort_direction?: string;
	};
	'pipelines.update': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the pipeline */
		id: number;
		/** The name of the pipeline */
		name?: string;
		/** A human-readable ID. Alphanumeric characters, underscores, and hyphens (hyphens cannot appear at the start or end). */
		identifier?: string;
		/** Pipeline git context refs. If unset and events is empty, the pipeline counts as codeless */
		refs?: Array<string>;
		/** The list of events that trigger the pipeline run */
		events?: Array<BuddyworksPipelineEventViewInput>;
		/** The folder name where the pipeline is organized */
		folder?: string;
		/** The priority of the pipeline */
		priority?: 'LOW' | 'NORMAL' | 'HIGH';
		/** Indicates if the pipeline is disabled */
		disabled?: boolean;
		/** The reason why the pipeline is disabled */
		disabled_reason?: string;
		/** The URL to the target site after deployment */
		target_site_url?: string;
		/** The template for commit status messages */
		execution_message_template?: string;
		/** Defines whether to upload everything from scratch on every run */
		always_from_scratch?: boolean;
		/** If set to true, the status of a given pipeline will not impact the project status on the dashboard */
		ignore_fail_on_project_status?: boolean;
		/** Which queued runs to skip when a new run starts: NEVER, ALWAYS, SAME_REF, SAME_ENVIRONMENT or SAME_ARTIFACT */
		skip_queued_runs?:
			| 'NEVER'
			| 'ALWAYS'
			| 'SAME_REF'
			| 'SAME_ENVIRONMENT'
			| 'SAME_ARTIFACT';
		/** Which in-progress runs to cancel when a new run starts: NEVER, ALWAYS, SAME_REF, SAME_ENVIRONMENT or SAME_ARTIFACT */
		cancel_inprogress_runs?:
			| 'NEVER'
			| 'ALWAYS'
			| 'SAME_REF'
			| 'SAME_ENVIRONMENT'
			| 'SAME_ARTIFACT';
		/** Defines the cache scope */
		cache_scope?: 'PIPELINE' | 'PROJECT' | 'WORKSPACE';
		/** Defines whether to automatically clear cache before running the pipeline */
		auto_clear_cache?: boolean;
		/** Defines how many repeated failures are required to pause the pipeline */
		pause_on_repeated_failures?: number;
		/** If set to true, all refs will be fetched from the repository */
		fetch_all_refs?: boolean;
		/** If set to true, LFS files will be fetched from the external repository during pipeline runs */
		fetch_lfs?: boolean;
		/** If set to true, the pipeline will fail on environment preparation warnings */
		fail_on_prepare_env_warning?: boolean;
		/** Defines whether the pipeline can be run concurrently */
		concurrent_pipeline_runs?: boolean;
		/** Defines the depth of the git clone operation for shallow clones */
		clone_depth?: number;
		/** If set to true, the pipeline run result does not mark the commit: no status in Buddy or in the Git provider, no pull request check, and the pipeline cannot be a ruleset required check */
		do_not_create_commit_status?: boolean;
		/** The list of trigger conditions to meet so that the pipeline can be triggered */
		trigger_conditions?: Array<BuddyworksTriggerConditionViewInput>;
		/** The list of environment variables defined for the pipeline */
		variables?: Array<BuddyworksAddVariableInObjectRequestInput>;
		/** The resource configuration for the pipeline run */
		resources?:
			| 'DEFAULT'
			| 'NANO'
			| 'SMALL'
			| 'MEDIUM'
			| 'LARGE'
			| 'XLARGE'
			| 'CUSTOM'
			| 'X2LARGE';
		/** The base for git changeset calculation. Determines which changes trigger the pipeline */
		git_changeset_base?:
			| 'LATEST_RUN'
			| 'LATEST_RUN_MATCHING_REF'
			| 'PULL_REQUEST';
		/** The base for filesystem changeset calculation. Determines which file changes trigger the pipeline */
		filesystem_changeset_base?: 'DATE_MODIFIED' | 'CONTENTS';
		/** The list of tags associated with the pipeline for organization */
		tags?: Array<string>;
		/** The CPU architecture for the pipeline run */
		cpu?: 'X64' | 'ARM' | 'X86';
		/** If set to true, a description is required when executing the pipeline manually */
		description_required?: boolean;
		/** If set to true, variables are managed by YAML configuration */
		manage_variables_by_yaml?: boolean;
		/** If set to true, permissions are managed by YAML configuration */
		manage_permissions_by_yaml?: boolean;
		/** The list of environments attached to the pipeline */
		environments?: Array<BuddyworksPipelineEnvironmentContextViewInput>;
		/** The list of artifact contexts configured for the pipeline */
		artifacts?: Array<BuddyworksPipelineArtifactContextViewInput>;
		permissions?: BuddyworksPermissionsViewInput;
		/** Indicates if the pipeline is paused */
		paused?: boolean;
		/** The source of the pipeline definition */
		definition_source?: 'LOCAL' | 'REMOTE';
		/** The git configuration reference type */
		git_config_ref?: 'NONE' | 'DYNAMIC' | 'FIXED';
		/** The path to the remote pipeline definition file */
		remote_path?: string;
		/** The ref of the remote pipeline definition */
		remote_ref?: string;
		/** The project name of the remote pipeline definition */
		remote_project_name?: string;
		/** The parameters passed to the remote pipeline definition */
		remote_parameters?: Array<BuddyworksPipelinePropertyViewInput>;
		git_config?: BuddyworksYamlDefinitionViewInput;
		/** Names of the variables to loop over (`REGION`, not `$REGION` and not a value). The pipeline runs once for each item of the value, and once for each combination of items when several variables are listed. The variable value is split into items by new lines, or by commas when it has no new lines… */
		loop?: Array<string>;
		/** Note for this resource */
		note?: string;
		/** YAML note for AI agents operating on this resource */
		agent_note?: string;
		/** Set to true to clear all action caches for this pipeline */
		clear_cache?: boolean;
	};
	'projects.create': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		name?: string;
		/** The Name of the project */
		display_name: string;
		/** Indicates if this is a public project */
		access?: 'PRIVATE' | 'PUBLIC';
		/** Defines whether the submodules are fetched during the runs in this project */
		fetch_submodules?: boolean;
		/** Name of the key that will be used to authorize while fetching the submodules. Required when `fetch_submodules` is set to `true` */
		fetch_submodules_env_key?: string;
		/** Enables/disables pull requests in the project. Available only for projects synchronized with GitHub, GitHub Enterprise, GitLab or GitLab Enterprise repository */
		allow_pull_requests?: boolean;
		/** If set to true, the project is created without any repository attached. */
		without_repository?: boolean;
		/** Repo slug of the Bitbucket, GitHub or GitLab project. Required when adding the integrated project */
		external_project_id?: string;
		/** ID of the project in GitLab. If unset, it is resolved from `external_project_id`. If set, it must point to the same GitLab project as `external_project_id` */
		git_lab_project_id?: number;
		integration?: BuddyworksProjectIntegrationRequestViewInput;
		/** If set to true, the default branch will be updated from GitHub/GitLab/Bitbucket. */
		update_default_branch_from_external?: boolean;
		/** SSH or HTTPS url of the git repository. Required when adding the project integrated with custom git repository */
		custom_repo_url?: string;
		/** Username used to authorize access to the git repository. Optional for HTTPS: leave empty and pass an access token in `custom_repo_pass` */
		custom_repo_user?: string;
		/** Password or access token used to authorize access to the git repository. Required when adding the project integrated with custom git repository and the provided `custom_repo_url` is the HTTPS url */
		custom_repo_pass?: string;
		/** The ID of the private SSH key used to authorize access to the git repository. Used when adding the project integrated with private git server by SSH url. If unset, the workspace SSH key is used */
		custom_repo_ssh_key_id?: number;
	};
	'projects.delete': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
	};
	'projects.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
	};
	'projects.list': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The number of the successive pages (results are split into pages of per_page elements each). */
		page?: number;
		/** Specifies the number of returned elements on the page. The default value is 20. */
		per_page?: number;
		/** Filters projects by the specified status. Can be one of `ACTIVE` or `CLOSED` */
		status?: string;
		/** Specifies ordering. Can be one of `name` or `create_date` */
		sort_by?: string;
		/** Specifies the direction of the ordering. Can be one of `ASC` or `DESC` */
		sort_direction?: string;
		/** Filter projects by membership. If set to true, administrators get only the projects to which they belong in the workspace. */
		membership?: string;
	};
	'projects.update': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The human-readable ID of the project */
		name?: string;
		/** The Name of the project */
		display_name?: string;
		/** The status of the project */
		status?: 'ACTIVE' | 'CLOSED';
		/** Indicates if this is a public project */
		access?: 'PRIVATE' | 'PUBLIC';
		/** Defines whether the submodules are fetched during the runs in this project */
		fetch_submodules?: boolean;
		/** Name of the key that will be used to authorize while fetching the submodules. Required when `fetch_submodules` is set to `true` */
		fetch_submodules_env_key?: string;
		/** Enables/disables pull requests in the project. Available only for projects synchronized with GitHub, GitHub Enterprise, GitLab or GitLab Enterprise repository */
		allow_pull_requests?: boolean;
		/** If set to true, the default branch will be updated from GitHub/GitLab/Bitbucket. */
		update_default_branch_from_external?: boolean;
	};
	'pullRequests.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The pull request number */
		number: number;
	};
	'pullRequests.list': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
	};
	'pullRequests.listCommits': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The pull request number */
		number: number;
	};
	'pullRequests.listFiles': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The pull request number */
		number: number;
	};
	'runs.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the pipeline */
		pipeline_id: number;
		/** The ID of the execution */
		id: number;
	};
	'runs.list': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the pipeline */
		pipeline_id: number;
		/** The number of the successive pages (results are split into pages of per_page elements each). */
		page?: number;
		/** Specifies the number of returned elements on the page. The default value is 20. */
		per_page?: number;
	};
	'runs.start': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the pipeline */
		pipeline_id: number;
		/** The list of variables to set as parameters for the pipeline */
		variables?: Array<BuddyworksPassVariableRequestInput>;
		to_revision?: BuddyworksRevisionRequestInput;
		from_revision?: BuddyworksRevisionRequestInput;
		branch?: BuddyworksBranchRequestInput;
		tag?: BuddyworksTagRequestInput;
		pull_request?: BuddyworksPullRequestRequestInput;
		/** The comment or description provided for this execution */
		comment?: string;
		/** Deploy from scratch */
		refresh?: boolean;
		/** Clear cache before running the pipeline */
		clear_cache?: boolean;
		/** The priority of the execution. Default is NORMAL */
		priority?: 'LOW' | 'NORMAL' | 'HIGH';
		/** The date when the execution should be run. Should be set in the format: 2026-11-18T12:38:16.000Z */
		delay_until?: string;
		/** The environment in which the pipeline execution runs */
		environment?: string;
		/** The artifact version to run in format 'artifact_name:version' */
		artifact_version?: string;
		/** Send the actions' IDs list to be run in this execution. If not sent, it will be run in accordance with the pipeline's definition */
		actions_to_run?: Array<number>;
		/** The list of file identifiers (returned by the upload endpoint) and their target paths in the pipeline filesystem */
		payload_files?: Array<BuddyworksPassPayloadFileRequestInput>;
	};
	'runs.update': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The ID of the pipeline */
		pipeline_id: number;
		/** The ID of the execution */
		id: number;
		/** The list of variables to set as parameters for the pipeline */
		variables?: Array<BuddyworksPassVariableRequestInput>;
		/** The operation to perform on the execution */
		operation:
			| 'CANCEL'
			| 'RETRY'
			| 'APPLY'
			| 'APPLY_VARIABLES'
			| 'SET_VARIABLES'
			| 'RUN_DELAYED'
			| 'APPROVE_VT';
		/** How a RETRY operation treats the failed actions: FROM_FAILED (default) runs them again, SKIP_FAILED marks them as skipped and continues with the next actions */
		retry_mode?: 'FROM_FAILED' | 'SKIP_FAILED';
		/** The action execution ID (or action ID) to approve */
		approve_action_id?: string;
	};
	'tags.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
		/** The name of the tag */
		name: string;
	};
	'tags.list': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The human-readable ID of the project */
		project_name: string;
	};
	'webhooks.delete': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The ID of the webhook */
		id: number;
	};
	'webhooks.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
		/** The ID of the webhook */
		id: number;
	};
	'webhooks.list': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
	};
	'workspaces.get': {
		/** The human-readable ID of the workspace */
		workspace_domain: string;
	};
	'workspaces.list': Record<string, never>;
};

export type BuddyworksOperationOutputs = {
	'actionRuns.get': BuddyworksActionExecutionView;
	'actions.get': BuddyworksActionResponse;
	'actions.list': BuddyworksActionsView;
	'branches.get': BuddyworksBranchView;
	'branches.list': BuddyworksBranchesView;
	'commits.compare': BuddyworksCommitComparisonView;
	'commits.get': BuddyworksCommitView;
	'commits.list': BuddyworksCommitsView;
	'pipelines.create': BuddyworksPipelineResponse;
	'pipelines.delete': {
		/** Buddyworks accepted the call; it answered with no body. */
		success: true;
	};
	'pipelines.get': BuddyworksPipelineResponse;
	'pipelines.list': BuddyworksPipelinesView | BuddyworksPipelinesYamlView;
	'pipelines.update': BuddyworksPipelineResponse;
	'projects.create': BuddyworksProjectView;
	'projects.delete': {
		/** Buddyworks accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': BuddyworksProjectView;
	'projects.list': BuddyworksProjectsView;
	'projects.update': BuddyworksProjectView;
	'pullRequests.get': BuddyworksPullRequestView;
	'pullRequests.list': BuddyworksPullRequestsView;
	'pullRequests.listCommits': BuddyworksCommitsView;
	'pullRequests.listFiles': BuddyworksPullRequestFilesView;
	'runs.get': BuddyworksExecutionView;
	'runs.list': BuddyworksExecutionsView;
	'runs.start': BuddyworksExecutionView;
	'runs.update': BuddyworksExecutionView;
	'tags.get': BuddyworksTagView;
	'tags.list': BuddyworksTagsView;
	'webhooks.delete': {
		/** Buddyworks accepted the call; it answered with no body. */
		success: true;
	};
	'webhooks.get': BuddyworksWebhookView;
	'webhooks.list': BuddyworksWebhooksView;
	'workspaces.get': BuddyworksWorkspaceView;
	'workspaces.list': BuddyworksWorkspacesView;
};
