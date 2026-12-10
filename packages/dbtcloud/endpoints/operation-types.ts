// Generated from dbt Cloud's OpenAPI spec (https://github.com/dbt-labs/dbt-cloud-openapi-spec (openapi-v2.yaml and openapi-v3.yaml, commit f987228c7),
// fetched 2026-12-10); dbtcloud-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

import type { FileOutput } from 'corsair/http';

export type DbtcloudJsonValue =
	| null
	| boolean
	| number
	| string
	| DbtcloudJsonValue[]
	| { [key: string]: DbtcloudJsonValue | undefined };

export const DBTCLOUD_OPERATION_IDS = [
	'accounts.get',
	'accounts.list',
	'accounts.patch',
	'accounts.update',
	'adapters.create',
	'adapters.delete',
	'adapters.get',
	'adapters.getSchema',
	'adapters.update',
	'analyticsCredentials.create',
	'analyticsCredentials.delete',
	'analyticsCredentials.get',
	'analyticsCredentials.list',
	'analyticsCredentials.update',
	'auditLogs.createExport',
	'auditLogs.downloadCsv',
	'auditLogs.getExportDownload',
	'auditLogs.getExportStatus',
	'auditLogs.list',
	'connections.create',
	'connections.delete',
	'connections.get',
	'connections.list',
	'connections.update',
	'credentials.create',
	'credentials.delete',
	'credentials.get',
	'credentials.list',
	'credentials.replace',
	'credentials.update',
	'discovery.query',
	'environmentVariables.create',
	'environmentVariables.createBulk',
	'environmentVariables.delete',
	'environmentVariables.deleteBulk',
	'environmentVariables.listForEnvironments',
	'environmentVariables.listForJob',
	'environmentVariables.listForUser',
	'environmentVariables.update',
	'environmentVariables.updateBulk',
	'environments.clearSaoCache',
	'environments.create',
	'environments.delete',
	'environments.get',
	'environments.list',
	'environments.update',
	'extendedAttributes.create',
	'extendedAttributes.delete',
	'extendedAttributes.get',
	'extendedAttributes.update',
	'favoriteAssets.list',
	'githubApplications.create',
	'githubApplications.delete',
	'githubApplications.get',
	'githubApplications.list',
	'githubApplications.update',
	'groups.assignPermissions',
	'groups.assignUser',
	'groups.create',
	'groups.get',
	'groups.list',
	'groups.update',
	'invites.create',
	'invites.get',
	'invites.list',
	'ipRestrictions.create',
	'ipRestrictions.delete',
	'ipRestrictions.enable',
	'ipRestrictions.get',
	'ipRestrictions.list',
	'ipRestrictions.update',
	'ipRestrictions.validateClientIp',
	'ipRestrictions.validateClientIpWithout',
	'jobs.create',
	'jobs.delete',
	'jobs.get',
	'jobs.getLatestArtifact',
	'jobs.list',
	'jobs.listTimezones',
	'jobs.rerun',
	'jobs.run',
	'jobs.update',
	'licenseMaps.create',
	'licenseMaps.delete',
	'licenseMaps.get',
	'licenseMaps.list',
	'licenseMaps.update',
	'licenses.list',
	'licenses.updatePermissions',
	'lineageIntegrations.create',
	'lineageIntegrations.delete',
	'lineageIntegrations.get',
	'lineageIntegrations.list',
	'lineageIntegrations.listChildCollections',
	'lineageIntegrations.listCollections',
	'lineageIntegrations.update',
	'lineageIntegrations.updateSelections',
	'managedRepositories.create',
	'managedRepositories.download',
	'migration.getEligibility',
	'migrationInventory.commitEnvironmentOverrides',
	'migrationInventory.disableEnvironmentOverrides',
	'migrationInventory.enableEnvironmentOverrides',
	'migrationInventory.getSummary',
	'migrationInventory.listEnvironments',
	'migrationInventory.listJobGroups',
	'notifications.create',
	'notifications.delete',
	'notifications.get',
	'notifications.list',
	'notifications.unsubscribe',
	'notifications.update',
	'oauthConfigurations.create',
	'oauthConfigurations.delete',
	'oauthConfigurations.get',
	'oauthConfigurations.list',
	'oauthConfigurations.update',
	'personalAccessTokens.create',
	'personalAccessTokens.delete',
	'personalAccessTokens.get',
	'personalAccessTokens.list',
	'personalAccessTokens.rotate',
	'privateEndpoints.create',
	'privateEndpoints.delete',
	'privateEndpoints.get',
	'privateEndpoints.list',
	'privateEndpoints.update',
	'profiles.create',
	'profiles.delete',
	'profiles.get',
	'profiles.list',
	'profiles.update',
	'projects.create',
	'projects.delete',
	'projects.get',
	'projects.list',
	'projects.update',
	'repositories.create',
	'repositories.delete',
	'repositories.get',
	'repositories.list',
	'repositories.update',
	'runs.cancel',
	'runs.get',
	'runs.getArtifact',
	'runs.getFailureDetails',
	'runs.getStep',
	'runs.list',
	'runs.listArtifacts',
	'runs.retry',
	'scim.getResourceType',
	'scim.getSchema',
	'scim.getServiceProviderConfig',
	'scim.groups.create',
	'scim.groups.delete',
	'scim.groups.get',
	'scim.groups.list',
	'scim.groups.replace',
	'scim.groups.update',
	'scim.listResourceTypes',
	'scim.listSchemas',
	'scim.users.create',
	'scim.users.delete',
	'scim.users.get',
	'scim.users.list',
	'scim.users.replace',
	'scim.users.update',
	'scimConfig.create',
	'scimConfig.createToken',
	'scimConfig.deleteToken',
	'scimConfig.get',
	'scimConfig.getToken',
	'scimConfig.listTokens',
	'semanticLayerCredentials.list',
	'serviceTokens.create',
	'serviceTokens.delete',
	'serviceTokens.get',
	'serviceTokens.list',
	'serviceTokens.listPermissions',
	'serviceTokens.update',
	'sshTunnels.create',
	'sshTunnels.delete',
	'sshTunnels.get',
	'sshTunnels.list',
	'sshTunnels.update',
	'userCredentials.create',
	'userCredentials.delete',
	'userCredentials.get',
	'userCredentials.list',
	'userCredentials.update',
	'users.get',
	'users.getProfile',
	'users.list',
	'users.updateProfile',
	'webhooks.create',
	'webhooks.delete',
	'webhooks.get',
	'webhooks.list',
	'webhooks.listEventReceipts',
	'webhooks.listEvents',
	'webhooks.test',
	'webhooks.update',
] as const;

export type DbtcloudOperationId = (typeof DBTCLOUD_OPERATION_IDS)[number];

/** * `developer` - DEVELOPER * `read_only` - READ_ONLY * `analyst` - ANALYST * `it` - IT */
export type DbtcloudV2DefaultLicenseTypeEnumInput =
	| 'developer'
	| 'read_only'
	| 'analyst'
	| 'it';

export type DbtcloudV2HumanReadableDateStrategyRequestInput = {
	type: DbtcloudV2HumanReadableDateStrategyTypeEnumInput;
	days?: Array<number>;
	/** Cron syntax schedule for the job string */
	cron?: string;
};

/** * `every_day` - every_day * `days_of_week` - days_of_week * `custom_cron` - custom_cron * `interval_cron` - interval_cron */
export type DbtcloudV2HumanReadableDateStrategyTypeEnumInput =
	| 'every_day'
	| 'days_of_week'
	| 'custom_cron'
	| 'interval_cron';

export type DbtcloudV2HumanReadableScheduleRequestInput = {
	date: DbtcloudV2HumanReadableDateStrategyRequestInput;
	time: DbtcloudV2HumanReadableTimeStrategyRequestInput;
	/** Cron syntax schedule for the job string */
	cron?: string;
	/** IANA timezone name for the cron schedule. Unset means UTC. Once a job has a timezone, every update must include it: leaving it out, null and an empty string are rejected and don't clear it. Send UTC to run the job in UTC. */
	timezone?: string;
};

/** * `every_hour` - every_hour * `at_exact_hours` - at_exact_hours */
export type DbtcloudV2HumanReadableTimeStrategTypeEnumInput =
	| 'every_hour'
	| 'at_exact_hours';

export type DbtcloudV2HumanReadableTimeStrategyRequestInput = {
	type: DbtcloudV2HumanReadableTimeStrategTypeEnumInput;
	hours?: Array<number>;
	interval?: number;
};

export type DbtcloudV2JobDefinitionExecutionRequestInput = {
	timeout_seconds: number;
};

export type DbtcloudV2JobDefinitionSettingsRequestInput = {
	/** The maximum number of models to run in parallel in a single dbt run */
	threads: number;
	/** Informational field that can be consumed in dbt project code with `{{ target.name }}` */
	target_name: string;
};

export type DbtcloudV2JobDefinitionTriggersRequestInput = {
	github_webhook: boolean;
	schedule: boolean;
	git_provider_webhook?: boolean;
	on_merge?: boolean;
	/** (Deprecated) */
	custom_branch_only?: boolean;
};

/** * `ci` - ci * `scheduled` - scheduled * `other` - other * `merge` - merge * `exposure_sync` - exposure_sync * `adaptive` - adaptive * `hybrid` - hybrid */
export type DbtcloudV2JobTypeEnumInput =
	| 'ci'
	| 'scheduled'
	| 'other'
	| 'merge'
	| 'exposure_sync'
	| 'adaptive'
	| 'hybrid';

/** * `1` - EMAIL * `2` - SLACK * `3` - WEBHOOK * `4` - EXTERNAL_EMAIL * `5` - SLACK_V2 */
export type DbtcloudV2TypeFe6EnumInput = 1 | 2 | 3 | 4 | 5;

/** * `apache_spark_v0` - apache_spark_v0 * `databricks_spark_v0` - databricks_spark_v0 * `databricks_v0` - databricks_v0 * `trino_v0` - trino_v0 * `snowflake_v0` - snowflake_v0 * `bigquery_v0` - bigquery_v0 * `bigquery_v1` - bigquery_v1 * `postgres_v0` - postgres_v0 * `redshift_v0` - redshift_v0 *… */
export type DbtcloudV3AdapterVersionEnumInput =
	| 'apache_spark_v0'
	| 'databricks_spark_v0'
	| 'databricks_v0'
	| 'trino_v0'
	| 'snowflake_v0'
	| 'bigquery_v0'
	| 'bigquery_v1'
	| 'postgres_v0'
	| 'redshift_v0'
	| 'salesforce_v0'
	| 'synapse_v0'
	| 'fabric_v0'
	| 'athena_v0'
	| 'teradata_v0'
	| 'clickhouse_v0';

export type DbtcloudV3All597EnumInput = false;

export type DbtcloudV3All61dEnumInput = true;

export type DbtcloudV3ApacheSparkConnectionInput = {
	host: string;
	cluster: string;
	method?: DbtcloudV3ConnectionMethodInput;
	connect_timeout?: number;
	connect_retries?: number;
	organization?: string;
	user?: string;
	auth?: string;
	kerberos_service_name?: string;
	port?: number;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number;
};

export type DbtcloudV3AthenaConnectionInput = {
	region_name: string;
	database: string;
	work_group?: string;
	spark_work_group?: string;
	s3_staging_dir: string;
	s3_data_dir?: string;
	s3_data_naming?: string;
	s3_tmp_table_dir?: string;
	poll_interval?: number;
	num_retries?: number;
	num_boto3_retries?: number;
	num_iceberg_retries?: number;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number;
};

export type DbtcloudV3BigqueryConnectionInput = {
	project_id: string;
	timeout_seconds: number;
	private_key_id: string;
	private_key: string;
	client_email: string;
	client_id: string;
	auth_uri: string;
	token_uri: string;
	auth_provider_x509_cert_url: string;
	client_x509_cert_url: string;
	priority?: DbtcloudV3schemasAdaptersBigqueryV0ConnectionSchemaPriorityInput;
	scopes?: Array<string>;
	location?: string;
	maximum_bytes_billed?: number;
	execution_project?: string;
	impersonate_service_account?: string;
	retries?: number;
	job_retry_deadline_seconds?: number;
	job_creation_timeout_seconds?: number;
	application_id?: string;
	application_secret?: string;
	gcs_bucket?: string;
	dataproc_region?: string;
	dataproc_cluster_name?: string;
	api_endpoint?: string;
};

export type DbtcloudV3BigqueryConnectionV1Input = {
	deployment_env_auth_type?: DbtcloudV3DeploymentEnvironmentAuthTypeInput;
	project_id: string;
	private_key_id?: string;
	private_key?: string;
	client_email?: string;
	client_id?: string;
	auth_uri?: string;
	token_uri?: string;
	auth_provider_x509_cert_url?: string;
	client_x509_cert_url?: string;
	job_execution_timeout_seconds?: number;
	priority?: DbtcloudV3schemasAdaptersBigqueryV1ConnectionSchemaPriorityInput;
	scopes?: Array<string>;
	location?: string;
	maximum_bytes_billed?: number;
	execution_project?: string;
	impersonate_service_account?: string;
	retries?: number;
	job_retry_deadline_seconds?: number;
	job_creation_timeout_seconds?: number;
	application_id?: string;
	application_secret?: string;
	gcs_bucket?: string;
	dataproc_region?: string;
	dataproc_cluster_name?: string;
	api_endpoint?: string;
	/** Deprecated, use credentials.adapter_version */
	adapter_id?: number;
};

export type DbtcloudV3ClickHouseConnectionInput = {
	host: string;
	port?: number;
	database?: string;
	/** Deprecated, use credentials.adapter_version */
	adapter_id?: number;
};

/** An enumeration. */
export type DbtcloudV3ConnectionMethodInput = 'http' | 'thrift';

/** * `postgres` - postgres * `redshift` - redshift * `snowflake` - snowflake * `bigquery` - bigquery * `adapter` - adapter */
export type DbtcloudV3ConnectionTypeEnumInput =
	| 'postgres'
	| 'redshift'
	| 'snowflake'
	| 'bigquery'
	| 'adapter';

export type DbtcloudV3CreateAccountScopedPATBodyTypeEnumInput = 1 | 2;

/** A new variable, keyed by `new_name`, and its value per environment name. */
export type DbtcloudV3CreateEnvironmentVariableValuesBodyInput = {
	/** Name of the variable to create. */
	new_name: string;
	/** The project-wide default value. */
	project?: string;
};

/** Base class for all request payloads. It is expected that each endpoint extends this class to define its own payload format */
export type DbtcloudV3CustomAttributesComponentInput = {
	/** The license type of the user */
	licenseType: DbtcloudV3LicenseTypeInput;
};

/** * `project` - project * `environment` - environment * `job` - job * `user` - user */
export type DbtcloudV3CustomEnvironmentVariableTypeEnumInput =
	| 'project'
	| 'environment'
	| 'job'
	| 'user';

export type DbtcloudV3DatabricksConnectionInput = {
	host: string;
	http_path: string;
	catalog?: string;
	client_id?: string;
	client_secret?: string;
	scopes?: Array<string>;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number;
};

export type DbtcloudV3DatabricksSparkConnectionInput = {
	host: string;
	method?: DbtcloudV3MethodInput;
	port?: number;
	cluster?: string;
	endpoint?: string;
	driver?: string;
	organization?: string;
	user?: string;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number;
};

/** An enumeration. */
export type DbtcloudV3DbtAdapterVersionInput =
	| 'apache_spark_v0'
	| 'databricks_spark_v0'
	| 'databricks_v0'
	| 'trino_v0'
	| 'snowflake_v0'
	| 'bigquery_v0'
	| 'bigquery_v1'
	| 'postgres_v0'
	| 'redshift_v0'
	| 'salesforce_v0'
	| 'synapse_v0'
	| 'fabric_v0'
	| 'athena_v0'
	| 'teradata_v0'
	| 'clickhouse_v0';

/** An enumeration. */
export type DbtcloudV3DeploymentEnvironmentAuthTypeInput =
	| 'service-account-json'
	| 'external-oauth-wif';

/** * `production` - production * `staging` - staging */
export type DbtcloudV3DeploymentTypeEnumInput = 'production' | 'staging';

export type DbtcloudV3EncryptedJSONValueRequestInput = {
	_ciphertext?: string;
};

export type DbtcloudV3EntraExtraDataRequestInput = {
	application_id_uri: string;
};

export type DbtcloudV3FabricConnectionInput = {
	server: string;
	database: string;
	driver?: string;
	port?: number;
	retries?: number;
	login_timeout?: number;
	query_timeout?: number;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number;
};

/** * `azure_active_directory_app` - azure_active_directory_app * `deploy_key` - deploy_key * `deploy_token` - deploy_token * `github_app` - github_app * `git_token` - git_token */
export type DbtcloudV3GitCloneStrategyEnumInput =
	| 'azure_active_directory_app'
	| 'deploy_key'
	| 'deploy_token'
	| 'github_app'
	| 'git_token';

export type DbtcloudV3GroupMemberComponentInput = {
	/** The ID of the member */
	value: string;
	/** The display name of the member */
	display: string;
};

export type DbtcloudV3GroupPermissionListRequestInput =
	Array<DbtcloudV3GroupPermissionRequestInput>;

export type DbtcloudV3GroupPermissionRequestInput = {
	account_id: number;
	group_id: number;
	project_id?: number;
	all_projects: boolean;
	permission_set: DbtcloudV3PermissionSetEnumInput;
	permission_level?: number;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number;
	/** Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI. */
	writable_environment_categories: Array<
		'development' | 'staging' | 'production' | 'other' | 'all'
	>;
};

/** A CIDR range in an IP restriction rule. Include `id` to update an existing range. */
export type DbtcloudV3IPRestrictionCidrBodyInput = {
	id?: number;
	cidr: string;
	enabled?: boolean;
	/** 1 keeps the range, 2 deletes it. */
	state?: number;
	/** Read-only, ignored. */
	ip_restriction_rule_id?: number;
	/** Read-only, ignored. */
	cidr_ipv6?: string;
	/** Read-only, ignored. */
	created_at?: string;
	/** Read-only, ignored. */
	updated_at?: string;
};

/** An enumeration. */
export type DbtcloudV3IPRestrictionTypeInput = 1 | 2;

/** An enumeration. */
export type DbtcloudV3LicenseTypeInput =
	| 'developer'
	| 'read_only'
	| 'analyst'
	| 'it';

/** * `developer` - DEVELOPER * `read_only` - READ_ONLY * `analyst` - ANALYST * `it` - IT */
export type DbtcloudV3LicenseTypeEnumInput =
	| 'developer'
	| 'read_only'
	| 'analyst'
	| 'it';

export type DbtcloudV3LineageIntegrationConfigSchemaInput = Record<
	string,
	DbtcloudJsonValue
>;

/** An enumeration. */
export type DbtcloudV3LineageIntegrationTypeInput = 'tableau' | 'powerbi';

/** An enumeration. */
export type DbtcloudV3MethodInput = 'odbc';

export type DbtcloudV3OptionalApacheSparkConnectionInput = {
	host?: string;
	cluster?: string;
	method?: DbtcloudV3ConnectionMethodInput;
	connect_timeout?: number;
	connect_retries?: number;
	organization?: string;
	user?: string;
	auth?: string;
	kerberos_service_name?: string;
	port?: number;
	adapter_id?: number;
};

export type DbtcloudV3OptionalAthenaConnectionInput = {
	region_name?: string;
	database?: string;
	work_group?: string;
	spark_work_group?: string;
	s3_staging_dir?: string;
	s3_data_dir?: string;
	s3_data_naming?: string;
	s3_tmp_table_dir?: string;
	poll_interval?: number;
	num_retries?: number;
	num_boto3_retries?: number;
	num_iceberg_retries?: number;
	adapter_id?: number;
};

export type DbtcloudV3OptionalBigqueryConnectionInput = {
	project_id?: string;
	timeout_seconds?: number;
	private_key_id?: string;
	private_key?: string;
	client_email?: string;
	client_id?: string;
	auth_uri?: string;
	token_uri?: string;
	auth_provider_x509_cert_url?: string;
	client_x509_cert_url?: string;
	priority?: DbtcloudV3schemasAdaptersBigqueryV0ConnectionSchemaPriorityInput;
	scopes?: Array<string>;
	location?: string;
	maximum_bytes_billed?: number;
	execution_project?: string;
	impersonate_service_account?: string;
	retries?: number;
	job_retry_deadline_seconds?: number;
	job_creation_timeout_seconds?: number;
	application_id?: string;
	application_secret?: string;
	gcs_bucket?: string;
	dataproc_region?: string;
	dataproc_cluster_name?: string;
	api_endpoint?: string;
};

export type DbtcloudV3OptionalBigqueryConnectionV1Input = {
	deployment_env_auth_type?: DbtcloudV3DeploymentEnvironmentAuthTypeInput;
	project_id?: string;
	private_key_id?: string;
	private_key?: string;
	client_email?: string;
	client_id?: string;
	auth_uri?: string;
	token_uri?: string;
	auth_provider_x509_cert_url?: string;
	client_x509_cert_url?: string;
	job_execution_timeout_seconds?: number;
	priority?: DbtcloudV3schemasAdaptersBigqueryV1ConnectionSchemaPriorityInput;
	scopes?: Array<string>;
	location?: string;
	maximum_bytes_billed?: number;
	execution_project?: string;
	impersonate_service_account?: string;
	retries?: number;
	job_retry_deadline_seconds?: number;
	job_creation_timeout_seconds?: number;
	application_id?: string;
	application_secret?: string;
	gcs_bucket?: string;
	dataproc_region?: string;
	dataproc_cluster_name?: string;
	api_endpoint?: string;
	adapter_id?: number;
};

export type DbtcloudV3OptionalClickHouseConnectionInput = {
	host?: string;
	port?: number;
	database?: string;
	adapter_id?: number;
};

export type DbtcloudV3OptionalDatabricksConnectionInput = {
	host?: string;
	http_path?: string;
	catalog?: string;
	client_id?: string;
	client_secret?: string;
	scopes?: Array<string>;
	adapter_id?: number;
};

export type DbtcloudV3OptionalDatabricksSparkConnectionInput = {
	host?: string;
	method?: DbtcloudV3MethodInput;
	port?: number;
	cluster?: string;
	endpoint?: string;
	driver?: string;
	organization?: string;
	user?: string;
	adapter_id?: number;
};

export type DbtcloudV3OptionalFabricConnectionInput = {
	server?: string;
	database?: string;
	driver?: string;
	port?: number;
	retries?: number;
	login_timeout?: number;
	query_timeout?: number;
	adapter_id?: number;
};

export type DbtcloudV3OptionalLineageIntegrationConfigSchemaInput = Record<
	string,
	DbtcloudJsonValue
>;

export type DbtcloudV3OptionalPostgresConnectionInput = {
	hostname?: string;
	dbname?: string;
	port?: number;
	retries?: number;
};

export type DbtcloudV3OptionalRedshiftConnectionInput = {
	hostname?: string;
	dbname?: string;
	port?: number;
	retries?: number;
};

export type DbtcloudV3OptionalSalesforceConnectionInput = {
	login_url?: string;
	database?: string;
	data_transform_run_timeout?: number;
	auth_type?: DbtcloudV3schemasAdaptersSalesforceConnectionSchemaAuthTypeInput;
	adapter_id?: number;
};

export type DbtcloudV3OptionalSnowflakeConnectionInput = {
	account?: string;
	database?: string;
	warehouse?: string;
	client_session_keep_alive?: boolean;
	role?: string;
	allow_sso?: boolean;
	oauth_client_id?: string;
	oauth_client_secret?: string;
};

export type DbtcloudV3OptionalSynapseConnectionInput = {
	host?: string;
	database?: string;
	driver?: string;
	port?: number;
	retries?: number;
	login_timeout?: number;
	query_timeout?: number;
	adapter_id?: number;
};

export type DbtcloudV3OptionalTeradataConnectionInput = {
	port?: string;
	tmode?: string;
	host?: string;
	retries?: number;
	request_timeout?: number;
	adapter_id?: number;
};

export type DbtcloudV3OptionalTrinoConnectionInput = {
	host?: string;
	method?: string;
	port?: number;
	adapter_id?: number;
};

/** An enumeration. */
export type DbtcloudV3PatchOpInput = 'add' | 'remove' | 'replace';

export type DbtcloudV3PatchOperationInput = {
	/** The operation type */
	op: DbtcloudV3PatchOpInput;
	/** The target [sub]attribute of the operation */
	path?: string;
	/** The value used by the operation */
	value?: DbtcloudJsonValue;
};

/** * `account_admin` - ACCOUNT_ADMIN * `account_viewer` - ACCOUNT_VIEWER * `admin` - ADMIN * `analyst` - ANALYST * `analyst_read` - ANALYST_READ * `billing_admin` - BILLING_ADMIN * `cost_insights_admin` - COST_INSIGHTS_ADMIN * `cost_insights_viewer` - COST_INSIGHTS_VIEWER * `cost_management_admin`… */
export type DbtcloudV3PermissionSetEnumInput =
	| 'account_admin'
	| 'account_viewer'
	| 'admin'
	| 'analyst'
	| 'analyst_read'
	| 'billing_admin'
	| 'cost_insights_admin'
	| 'cost_insights_viewer'
	| 'cost_management_admin'
	| 'cost_management_viewer'
	| 'database_admin'
	| 'developer'
	| 'fusion_admin'
	| 'git_admin'
	| 'job_admin'
	| 'job_creator'
	| 'job_runner'
	| 'job_viewer'
	| 'manage_marketplace_apps'
	| 'member'
	| 'metadata_only'
	| 'notification_manager'
	| 'owner'
	| 'project_creator'
	| 'readonly'
	| 'scim_only'
	| 'security_admin'
	| 'semantic_layer_only'
	| 'stakeholder'
	| 'team_admin'
	| 'webhooks_only';

export type DbtcloudV3PostgresConnectionInput = {
	hostname: string;
	dbname: string;
	port?: number;
	retries?: number;
};

/** An enumeration. */
export type DbtcloudV3PredefinedPermissionSetInput =
	| 'account_admin'
	| 'account_viewer'
	| 'admin'
	| 'analyst'
	| 'analyst_read'
	| 'billing_admin'
	| 'cost_insights_admin'
	| 'cost_insights_viewer'
	| 'cost_management_admin'
	| 'cost_management_viewer'
	| 'database_admin'
	| 'developer'
	| 'fusion_admin'
	| 'git_admin'
	| 'job_admin'
	| 'job_creator'
	| 'job_runner'
	| 'job_viewer'
	| 'manage_marketplace_apps'
	| 'member'
	| 'metadata_only'
	| 'notification_manager'
	| 'owner'
	| 'project_creator'
	| 'readonly'
	| 'scim_only'
	| 'security_admin'
	| 'semantic_layer_only'
	| 'stakeholder'
	| 'team_admin'
	| 'webhooks_only';

export type DbtcloudV3RedshiftConnectionInput = {
	hostname: string;
	dbname: string;
	port?: number;
	retries?: number;
};

/** * `password` - PASSWORD * `external_oauth` - OAUTH */
export type DbtcloudV3RedshiftCredentialsAuthTypeEnumInput =
	| 'password'
	| 'external_oauth';

/** * `ado` - ado * `github` - github * `managed` - managed * `gitlab` - gitlab * `manual_config` - manual_config */
export type DbtcloudV3RemoteBackendEnumInput =
	| 'ado'
	| 'github'
	| 'managed'
	| 'gitlab'
	| 'manual_config';

export type DbtcloudV3SalesforceConnectionInput = {
	login_url: string;
	database?: string;
	data_transform_run_timeout?: number;
	auth_type?: DbtcloudV3schemasAdaptersSalesforceConnectionSchemaAuthTypeInput;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number;
};

export type DbtcloudV3ServiceTokenPermissionGrantInput = {
	permission_set: DbtcloudV3PredefinedPermissionSetInput;
	/** The project to which the permissions are scoped. If none, then the permissions apply to all projects. */
	project_id?: number;
	/** Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI. */
	writable_environment_categories?: Array<string>;
};

export type DbtcloudV3SnowflakeConnectionInput = {
	account: string;
	database: string;
	warehouse: string;
	client_session_keep_alive?: boolean;
	role?: string;
	allow_sso?: boolean;
	oauth_client_id?: string;
	oauth_client_secret?: string;
};

/** * `password` - PASSWORD * `keypair` - KEYPAIR * `sso` - SSO * `external_oauth` - EXTERNAL_OAUTH */
export type DbtcloudV3SnowflakeCredentialsAuthTypeEnumInput =
	| 'password'
	| 'keypair'
	| 'sso'
	| 'external_oauth';

export type DbtcloudV3SynapseConnectionInput = {
	host: string;
	database: string;
	driver?: string;
	port?: number;
	retries?: number;
	login_timeout?: number;
	query_timeout?: number;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number;
};

export type DbtcloudV3TargetDbtVersionEnumInput = 'latest';

export type DbtcloudV3TeradataConnectionInput = {
	port?: string;
	tmode?: 'ANSI';
	host: string;
	retries?: number;
	request_timeout?: number;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number;
};

export type DbtcloudV3TrinoConnectionInput = {
	host: string;
	method?: string;
	port?: number;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number;
};

/** * `0` - DEFAULT * `1` - HYBRID */
export type DbtcloudV3Type24eEnumInput = 0 | 1;

/** * `development` - DEVELOPMENT * `deployment` - DEPLOYMENT */
export type DbtcloudV3Type76eEnumInput = 'development' | 'deployment';

/** A variable, keyed by its current `name`, and its new name and values. */
export type DbtcloudV3UpdateEnvironmentVariableValuesBodyInput = {
	/** Current name of the environment variable. */
	name: string;
	/** New name for the environment variable. Requires 'name' to also be set. */
	new_name?: string;
	/** Read-only, ignored. */
	ids?: Array<DbtcloudJsonValue>;
};

/** Base class for all request payloads. It is expected that each endpoint extends this class to define its own payload format */
export type DbtcloudV3UserEmailComponentInput = {
	/** The email address of the user */
	value?: string;
	/** Whether the email address is the primary email address of the user */
	primary?: boolean;
	/** The type of the email address */
	type?: string;
};

/** Base class for all request payloads. It is expected that each endpoint extends this class to define its own payload format */
export type DbtcloudV3UserNameComponentInput = {
	/** The given name of the user */
	givenName?: string;
	/** The family name of the user */
	familyName?: string;
};

/** Base class for all request payloads. It is expected that each endpoint extends this class to define its own payload format */
export type DbtcloudV3UserOperationComponentInput = {
	/** The operation to perform on the user */
	op: DbtcloudV3PatchOpInput;
	/** The value to perform the operation on */
	value: DbtcloudV3UserValueComponentInput | string;
	/** The path to the value to perform the operation on */
	path?: string;
};

/** Base class for all request payloads. It is expected that each endpoint extends this class to define its own payload format */
export type DbtcloudV3UserValueComponentInput = {
	/** The active status of the user */
	active: boolean;
};

export type DbtcloudV3ViewEnumInput = 'all' | 'enabled';

export type DbtcloudV3WatchSelectionItemInput = {
	identifier: string;
	name: string;
	type: DbtcloudV3WatchSelectionTypeInput;
	watching?: boolean;
};

/** An enumeration. */
export type DbtcloudV3WatchSelectionTypeInput = 'folder' | 'dashboard';

/** An enumeration. */
export type DbtcloudV3schemasAdaptersBigqueryV0ConnectionSchemaPriorityInput =
	| 'interactive'
	| 'batch';

/** An enumeration. */
export type DbtcloudV3schemasAdaptersBigqueryV1ConnectionSchemaPriorityInput =
	| 'interactive'
	| 'batch';

/** An enumeration. */
export type DbtcloudV3schemasAdaptersSalesforceConnectionSchemaAuthTypeInput =
	'jwt_bearer';

export type DbtcloudV2Account = {
	/** The name of the account */
	name?: string | null;
	/** The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type. * `developer` - DEVELOPER * `read_only`… */
	default_license_type?: DbtcloudV2DefaultLicenseTypeEnum | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** (Deprecated) */
	docs_job_id?: number | null;
	/** (Deprecated) */
	freshness_job_id?: number | null;
};

export type DbtcloudV2AccountEnveloped = {
	data?: DbtcloudV2AccountResponse | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2AccountResponse = {
	id?: number | null;
	/** The name of the account */
	name?: string | null;
	/** The active plan type for the account * `bc_2027` - BC_2027 * `cancelled` - CANCELLED * `cancelled_2022` - CANCELLED_2022 * `cancelled_2025` - CANCELLED_2025 * `developer` - DEVELOPER * `developer_2022` - DEVELOPER_2022 * `enterprise` - ENTERPRISE * `enterprise_2025` - ENTERPRISE_2025 *… */
	plan?: DbtcloudV2PlanEnum | null;
	/** The total number of run slots the account may use */
	run_slots?: number | null;
	/** The total number of developer seats the account may use */
	developer_seats?: number | null;
	/** The total number of IT seats the account may use */
	it_seats?: number | null;
	/** The total number of explorer seats the account may use */
	explorer_seats?: number | null;
	/** The total number of pre-purchased analyst seats for the account */
	analyst_seats?: number | null;
	/** The total number of Read Only seats the account may use */
	read_only_seats?: number | null;
	/** Whether the account is currently locked */
	locked?: boolean | null;
	/** Why the account is locked */
	lock_reason?: string | null;
	/** Why the account is locked * `trial_expired` - TRIAL_EXPIRED * `cancelled` - CANCELLED * `unpaid` - UNPAID * `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL * `other` - OTHER * `migrated` - MIGRATED * `workshop` - WORKSHOP * `frozen` - FROZEN */
	lock_cause?: DbtcloudV2LockCauseEnum | null;
	unlocked_at?: string | null;
	/** Whether the account is pending cancellation */
	pending_cancel?: boolean | null;
	/** The email address to send billing notifications to */
	billing_email_address?: string | null;
	/** The amount of memory (in MiB) to request for run pods */
	pod_memory_request_mebibytes?: number | null;
	/** The amount of memory (in MiB) to request for develop pods */
	develop_pod_memory_request_mebibytes?: number | null;
	/** The maximum duration that a run may is permitted to execute for before it is terminated */
	run_duration_limit_seconds?: number | null;
	/** The maximum number of runs that may be queued at once */
	queue_limit?: number | null;
	/** The enterprise login URL, if available */
	enterprise_login_slug?: string | null;
	/** Whether this account is on a Business Critical plan */
	business_critical?: boolean | null;
	/** The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type. * `developer` - DEVELOPER * `read_only`… */
	default_license_type?: DbtcloudV2DefaultLicenseTypeEnum | null;
	/** If defined, the URL used to initialize new dbt projects */
	starter_repo_url?: string | null;
	git_auth_level?: string | null;
	/** A globally unique (cross-cell) identifier */
	identifier?: string | null;
	trial_end_date?: string | null;
	static_subdomain?: string | null;
	vanity_subdomain?: string | null;
	run_locked_until?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** (Deprecated) */
	docs_job_id?: number | null;
	/** (Deprecated) */
	freshness_job_id?: number | null;
	/** When copilot will be enabled again for the account */
	copilot_locked_until?: string | null;
	/** True when the account's agent-credit balance is depleted and dbt-owned-key agent calls should be refused. Cleared on successful top-up. */
	agent_credit_locked?: boolean | null;
	/** (Deprecated) */
	account_migration_events?: Array<DbtcloudJsonValue> | null;
	/** The user groups in the account */
	groups?: Array<DbtcloudV2Group> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** * `api` - api * `ci` - ci * `scheduled` - scheduled * `ui` - ui * `rerun` - rerun * `job completion` - job_completion * `merge` - merge * `exposures generated` - exposures_generated * `adaptive` - adaptive * `ingest` - ingest */
export type DbtcloudV2CauseCategoryEnum = string;

export type DbtcloudV2ConnectionEncryptionEnveloped = {
	data?: DbtcloudV2ConnectionEncryptionResponse | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2ConnectionEncryptionListEnveloped = {
	data?: Array<DbtcloudV2ConnectionEncryptionResponse> | null;
	extra?: DbtcloudV2Extra | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2ConnectionEncryptionResponse = {
	id?: number | null;
	/** The account the connection is associated with */
	account_id?: number | null;
	/** The connection to use the SSH tunnel with */
	connection_id?: number | null;
	/** SSH username */
	username?: string | null;
	/** SSH port */
	port?: number | null;
	/** SSH hostname */
	hostname?: string | null;
	/** SSH Public key */
	public_key?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
};

export type DbtcloudV2CustomPagination = {
	/** Number of items in the current page */
	count?: number | null;
	/** Total number of items */
	total_count?: number | null;
};

/** * `developer` - DEVELOPER * `read_only` - READ_ONLY * `analyst` - ANALYST * `it` - IT */
export type DbtcloudV2DefaultLicenseTypeEnum = string;

/** * `production` - production * `staging` - staging */
export type DbtcloudV2DeploymentTypeEnum = string;

export type DbtcloudV2DeprecationWarnings = {
	count?: number | null;
};

export type DbtcloudV2EnvironmentV2 = {
	account_id?: number | null;
	project_id?: number | null;
	name?: string | null;
	connection_id?: number | null;
	credentials_id?: number | null;
	repository_id?: number | null;
	extended_attributes_id?: number | null;
	custom_branch?: string | null;
	use_custom_branch?: boolean | null;
	dbt_project_subdirectory?: string | null;
	dbt_version?: string | null;
	supports_docs?: boolean | null;
	deployment_type?: DbtcloudV2DeploymentTypeEnum | null;
	type?: DbtcloudV2Type76eEnum | null;
	created_by_id?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
};

export type DbtcloudV2Extra = {
	/** Filters applied to the request */
	filters?: Record<string, DbtcloudJsonValue> | null;
	/** Ordering applied to the request */
	order_by?: string | null;
	pagination?: DbtcloudV2CustomPagination | null;
};

export type DbtcloudV2Group = {
	account_id?: number | null;
	name?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	assign_by_default?: boolean | null;
	sso_mapping_groups?: Array<string> | null;
};

export type DbtcloudV2HumanReadableDateStrategy = {
	type?: DbtcloudV2HumanReadableDateStrategyTypeEnum | null;
	days?: Array<number> | null;
	/** Cron syntax schedule for the job string */
	cron?: string | null;
};

/** * `every_day` - every_day * `days_of_week` - days_of_week * `custom_cron` - custom_cron * `interval_cron` - interval_cron */
export type DbtcloudV2HumanReadableDateStrategyTypeEnum = string;

export type DbtcloudV2HumanReadableJobDefinitionEnveloped = {
	data?: DbtcloudV2HumanReadableJobDefinitionResponse | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2HumanReadableJobDefinitionListEnveloped = {
	data?: Array<DbtcloudV2HumanReadableJobDefinitionResponse> | null;
	extra?: DbtcloudV2Extra | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2HumanReadableJobDefinitionResponse = {
	id?: number | null;
	account_id?: number | null;
	project_id?: number | null;
	environment_id?: number | null;
	/** The name of the job */
	name?: string | null;
	/** When set, overrides the dbt_version specified in the Job's Environment */
	dbt_version?: string | null;
	deferring_environment_id?: number | null;
	deferring_job_definition_id?: number | null;
	description?: string | null;
	/** A list of dbt commands to run. Omit it on update to keep the stored commands. */
	execute_steps?: Array<string> | null;
	execution?: DbtcloudV2JobDefinitionExecution | null;
	/** When true, `dbt docs generate` will be run at the end of all runs for this Job */
	generate_docs?: boolean | null;
	is_deferrable?: boolean | null;
	job_type?: DbtcloudV2JobTypeEnum | null;
	lifecycle_webhooks_url?: string | null;
	lifecycle_webhooks?: boolean | null;
	raw_dbt_version?: string | null;
	run_compare_changes?: boolean | null;
	/** dbt syntax flags to be used for compare changes */
	compare_changes_flags?: string | null;
	run_failure_count?: number | null;
	run_generate_sources?: boolean | null;
	run_lint?: boolean | null;
	errors_on_lint_failure?: boolean | null;
	/** List of cost optimization features to enable for this job. <br/><br/> <b>Valid values:</b> <ul> <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li> <li>"efficient_testing" - Aggregate generic tests into a single query and reuse… */
	cost_optimization_features?: Array<string> | null;
	settings?: DbtcloudV2JobDefinitionSettings | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	triggers_on_draft_pr?: boolean | null;
	triggers?: DbtcloudV2JobDefinitionTriggers | null;
	/** Use this to set up job completion triggers which would trigger a run of a job when another run finishes. If you have a child job that you want triggered on the completion of a parent job, then configure the trigger on the child job to be on job completion and select the project, parent job and… */
	job_completion_trigger_condition?: DbtcloudJsonValue | null;
	created_at?: string | null;
	updated_at?: string | null;
	account?: DbtcloudV2Account | null;
	project?: DbtcloudV2Project | null;
	environment?: DbtcloudV2EnvironmentV2 | null;
	fusion_readiness?: DbtcloudJsonValue | null;
	schedule?: DbtcloudV2HumanReadableSchedule | null;
	generate_sources?: boolean | null;
};

export type DbtcloudV2HumanReadableSchedule = {
	date?: DbtcloudV2HumanReadableDateStrategy | null;
	time?: DbtcloudV2HumanReadableTimeStrategy | null;
	/** Cron syntax schedule for the job string */
	cron?: string | null;
	/** IANA timezone name for the cron schedule. Unset means UTC. Once a job has a timezone, every update must include it: leaving it out, null and an empty string are rejected and don't clear it. Send UTC to run the job in UTC. */
	timezone?: string | null;
};

/** * `every_hour` - every_hour * `at_exact_hours` - at_exact_hours */
export type DbtcloudV2HumanReadableTimeStrategTypeEnum = string;

export type DbtcloudV2HumanReadableTimeStrategy = {
	type?: DbtcloudV2HumanReadableTimeStrategTypeEnum | null;
	hours?: Array<number> | null;
	interval?: number | null;
};

export type DbtcloudV2InternalJobDefinition = {
	account_id?: number | null;
	project_id?: number | null;
	environment_id?: number | null;
	/** The name of the job */
	name?: string | null;
	/** When set, overrides the dbt_version specified in the Job's Environment */
	dbt_version?: string | null;
	deferring_environment_id?: number | null;
	deferring_job_definition_id?: number | null;
	description?: string | null;
	/** A list of dbt commands to run. Omit it on update to keep the stored commands. */
	execute_steps?: Array<string> | null;
	execution?: DbtcloudV2JobDefinitionExecution | null;
	/** When true, `dbt docs generate` will be run at the end of all runs for this Job */
	generate_docs?: boolean | null;
	job_type?: DbtcloudV2JobTypeEnum | null;
	lifecycle_webhooks?: boolean | null;
	run_compare_changes?: boolean | null;
	/** dbt syntax flags to be used for compare changes */
	compare_changes_flags?: string | null;
	run_generate_sources?: boolean | null;
	run_lint?: boolean | null;
	errors_on_lint_failure?: boolean | null;
	/** List of cost optimization features to enable for this job. <br/><br/> <b>Valid values:</b> <ul> <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li> <li>"efficient_testing" - Aggregate generic tests into a single query and reuse… */
	cost_optimization_features?: Array<string> | null;
	settings?: DbtcloudV2JobDefinitionSettings | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	triggers_on_draft_pr?: boolean | null;
	triggers?: DbtcloudV2JobDefinitionTriggers | null;
	schedule?: DbtcloudV2JobDefinitionSchedule | null;
};

export type DbtcloudV2InviteEnveloped = {
	data?: DbtcloudV2InviteResponse | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2InviteListEnveloped = {
	data?: Array<DbtcloudV2InviteResponse> | null;
	extra?: DbtcloudV2Extra | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2InviteResponse = {
	id?: number | null;
	account_id?: number | null;
	email_address?: string | null;
	license_type?: DbtcloudV2LicenseTypeEnum | null;
	status?: DbtcloudV2StatusEnum | null;
	type?: DbtcloudV2InviteResponseTypeEnum | null;
	group_ids?: Array<number> | null;
	redeemed_at?: string | null;
	created_at?: string | null;
	account?: DbtcloudV2Account | null;
	groups?: Array<DbtcloudV2Group> | null;
};

/** * `standard` - STANDARD * `scim` - SCIM */
export type DbtcloudV2InviteResponseTypeEnum = string;

export type DbtcloudV2JobDefinitionExecution = {
	timeout_seconds?: number | null;
};

export type DbtcloudV2JobDefinitionSchedule = {
	/** Cron syntax schedule for the job string */
	cron?: string | null;
	date?: DbtcloudV2HumanReadableDateStrategyTypeEnum | null;
	time?: DbtcloudV2HumanReadableTimeStrategTypeEnum | null;
};

export type DbtcloudV2JobDefinitionSettings = {
	/** The maximum number of models to run in parallel in a single dbt run */
	threads?: number | null;
	/** Informational field that can be consumed in dbt project code with `{{ target.name }}` */
	target_name?: string | null;
};

export type DbtcloudV2JobDefinitionTriggers = {
	github_webhook?: boolean | null;
	schedule?: boolean | null;
	git_provider_webhook?: boolean | null;
	on_merge?: boolean | null;
	/** (Deprecated) */
	custom_branch_only?: boolean | null;
};

export type DbtcloudV2JobNotificationSettingsEnveloped = {
	data?: DbtcloudV2JobNotificationSettingsResponse | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2JobNotificationSettingsListEnveloped = {
	data?: Array<DbtcloudV2JobNotificationSettingsResponse> | null;
	extra?: DbtcloudV2Extra | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2JobNotificationSettingsResponse = {
	id?: number | null;
	/** The account the job notification setting is associated with */
	account_id?: number | null;
	/** For internal email notifications, the ID of the user to send notifications to. For all other notifications, the ID of the user who created the configuration. */
	user_id?: number | null;
	/** The destination type. 1: Internal Email 2: Slack 3: Deprecated - do not use 4: External Email * `1` - EMAIL * `2` - SLACK * `3` - WEBHOOK * `4` - EXTERNAL_EMAIL * `5` - SLACK_V2 */
	type?: DbtcloudV2TypeFe6Enum | null;
	/** The external email to send notifications to. Required for External Email types. */
	external_email?: string | null;
	/** The ID of the Slack channel to send notifications to. Required for Slack notification types. */
	slack_channel_id?: string | null;
	/** The name of the Slack channel to send notifications to. Required for Slack notification types. */
	slack_channel_name?: string | null;
	/** List of job IDs to send notifications for when the job is cancelled. */
	on_cancel?: Array<number> | null;
	/** List of job IDs to send notifications for when the job fails. */
	on_failure?: Array<number> | null;
	/** List of job IDs to send notifications for when the job succeeds. */
	on_success?: Array<number> | null;
	/** List of job IDs to send notifications for when the job warns. */
	on_warning?: Array<number> | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** For internal email notifications, the user to send notifications to. For all other notifications, the user who created the configuration. */
	user?: DbtcloudV2User | null;
};

/** * `ci` - ci * `scheduled` - scheduled * `other` - other * `merge` - merge * `exposure_sync` - exposure_sync * `adaptive` - adaptive * `hybrid` - hybrid */
export type DbtcloudV2JobTypeEnum = string;

export type DbtcloudV2LicenseAllocationListEnveloped = {
	data?: Array<DbtcloudV2LicenseAllocationResponse> | null;
	extra?: DbtcloudV2Extra | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2LicenseAllocationResponse = {
	developer?: DbtcloudV2LicenseDetail | null;
	explorer?: DbtcloudV2LicenseDetail | null;
	read_only?: DbtcloudV2LicenseDetail | null;
	it?: DbtcloudV2LicenseDetail | null;
	analyst?: DbtcloudV2LicenseDetail | null;
};

export type DbtcloudV2LicenseDetail = {
	limited?: boolean | null;
	over_limit?: boolean | null;
	total?: number | null;
	in_use?: number | null;
	available?: number | null;
	assigned?: number | null;
	enterprise_plan?: boolean | null;
};

/** * `developer` - DEVELOPER * `read_only` - READ_ONLY * `analyst` - ANALYST * `it` - IT */
export type DbtcloudV2LicenseTypeEnum = string;

export type DbtcloudV2ListOfStringsEnveloped = {
	/** List of artifact paths. Can be used to fetch individual artifacts via the Retrieve Run Artifact endpoint. */
	data?: Array<string> | null;
	status?: DbtcloudV2ResponseStatus | null;
};

/** * `trial_expired` - TRIAL_EXPIRED * `cancelled` - CANCELLED * `unpaid` - UNPAID * `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL * `other` - OTHER * `migrated` - MIGRATED * `workshop` - WORKSHOP * `frozen` - FROZEN */
export type DbtcloudV2LockCauseEnum = string;

/** * `bc_2027` - BC_2027 * `cancelled` - CANCELLED * `cancelled_2022` - CANCELLED_2022 * `cancelled_2025` - CANCELLED_2025 * `developer` - DEVELOPER * `developer_2022` - DEVELOPER_2022 * `enterprise` - ENTERPRISE * `enterprise_2025` - ENTERPRISE_2025 * `enterprise_plus_2025` - ENTERPRISE_PLUS_2025… */
export type DbtcloudV2PlanEnum = string;

export type DbtcloudV2Project = {
	/** The name of the project */
	name?: string | null;
	/** The account the project is associated with */
	account_id?: number | null;
	/** The description of the project */
	description?: string | null;
	/** The active connection */
	connection_id?: number | null;
	/** The active repository */
	repository_id?: number | null;
	/** The active semantic layer configuration */
	semantic_layer_config_id?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** The path in the associated repository where a dbt project can be found */
	dbt_project_subdirectory?: string | null;
	/** The job used for docs generation */
	docs_job_id?: number | null;
	/** The job used for source freshness generation */
	freshness_job_id?: number | null;
	/** The type of the project * `0` - DEFAULT * `1` - HYBRID */
	type?: DbtcloudV2Type24eEnum | null;
};

export type DbtcloudV2ResponseStatus = {
	/** HTTP status code */
	code?: number | null;
	/** Whether the request was successful or not */
	is_success?: boolean | null;
	/** End-user friendly success or error message */
	user_message?: string | null;
	/** Developer friendly success or error message */
	developer_message?: string | null;
};

/** * `RETRY_UNSUPPORTED_CMD` - RETRY_UNSUPPORTED_CMD * `RETRY_UNSUPPORTED_VERSION` - RETRY_UNSUPPORTED_VERSION * `RETRY_NOT_LATEST_RUN` - RETRY_NOT_LATEST_RUN * `RETRY_NOT_FAILED_RUN` - RETRY_NOT_FAILED_RUN * `RETRY_NO_RUN_RESULTS` - RETRY_NO_RUN_RESULTS */
export type DbtcloudV2RetryNotSupportedReasonEnum = string;

export type DbtcloudV2RunAuditActor = {
	id?: string | null;
	type?: string | null;
	name?: string | null;
};

export type DbtcloudV2RunAuditEvent = {
	actor?: DbtcloudV2RunAuditActor | null;
};

export type DbtcloudV2RunAuditResult = {
	trigger?: DbtcloudV2RunAuditEvent | null;
	cancellation?: DbtcloudV2RunAuditEvent | null;
};

export type DbtcloudV2RunFailureDetailsEnveloped = {
	data?: DbtcloudV2RunFailureDetailsResponse | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2RunFailureDetailsResponse = {
	failed_step?: string | null;
	skipped_steps?: Array<string> | null;
};

export type DbtcloudV2RunResponse = {
	id?: number | null;
	trigger_id?: number | null;
	account_id?: number | null;
	environment_id?: number | null;
	project_id?: number | null;
	job_definition_id?: number | null;
	/** A number representing the status of the run. 1: Queued 2: Starting 3: Running 10: Success 20: Error 30: Cancelled */
	status?: number | null;
	dbt_version?: string | null;
	/** The git branch that was checked out for this run. */
	git_branch?: string | null;
	/** The git sha that was checked out for this run. */
	git_sha?: string | null;
	status_message?: string | null;
	owner_thread_id?: string | null;
	executed_by_thread_id?: string | null;
	deferring_run_id?: number | null;
	artifacts_saved?: boolean | null;
	artifact_s3_path?: string | null;
	has_docs_generated?: boolean | null;
	has_sources_generated?: boolean | null;
	notifications_sent?: boolean | null;
	blocked_by?: Array<number> | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** When the run was picked up by a processor node */
	dequeued_at?: string | null;
	/** When the run began execution */
	started_at?: string | null;
	/** When the run completed execution */
	finished_at?: string | null;
	last_checked_at?: string | null;
	last_heartbeat_at?: string | null;
	should_start_at?: string | null;
	trigger?: DbtcloudV2RunTrigger | null;
	job?: DbtcloudV2InternalJobDefinition | null;
	environment?: DbtcloudV2EnvironmentV2 | null;
	run_steps?: Array<DbtcloudV2RunStep> | null;
	deprecation?: DbtcloudV2DeprecationWarnings | null;
	status_humanized?: string | null;
	in_progress?: boolean | null;
	is_complete?: boolean | null;
	is_success?: boolean | null;
	is_error?: boolean | null;
	is_cancelled?: boolean | null;
	duration?: string | null;
	queued_duration?: string | null;
	run_duration?: string | null;
	duration_humanized?: string | null;
	queued_duration_humanized?: string | null;
	run_duration_humanized?: string | null;
	created_at_humanized?: string | null;
	finished_at_humanized?: string | null;
	retrying_run_id?: number | null;
	can_retry?: boolean | null;
	retry_not_supported_reason?: DbtcloudV2RetryNotSupportedReasonEnum | null;
	job_id?: number | null;
	is_running?: boolean | null;
	href?: string | null;
	used_repo_cache?: boolean | null;
	audit?: DbtcloudV2RunAuditResult | null;
};

export type DbtcloudV2RunResponseEnveloped = {
	data?: DbtcloudV2RunResponse | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2RunResponseListEnveloped = {
	data?: Array<DbtcloudV2RunResponse> | null;
	extra?: DbtcloudV2Extra | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2RunStep = {
	run_id?: number | null;
	account_id?: number | null;
	index?: number | null;
	status?: number | null;
	name?: string | null;
	/** High level logs */
	logs?: string | null;
	/** The full debug logs */
	debug_logs?: string | null;
	/** The path to the logs, if available */
	log_path?: string | null;
	/** The path to the debug logs, if available */
	debug_log_path?: string | null;
};

export type DbtcloudV2RunStepCommand = {
	run_step_id?: number | null;
	dbt_command?: string | null;
};

export type DbtcloudV2RunStepEnveloped = {
	data?: DbtcloudV2RunStepResponse | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2RunStepInvocation = {
	run_step_id?: number | null;
	run_id?: number | null;
};

export type DbtcloudV2RunStepResponse = {
	id?: number | null;
	run_id?: number | null;
	account_id?: number | null;
	index?: number | null;
	status?: number | null;
	name?: string | null;
	/** High level logs */
	logs?: string | null;
	/** The full debug logs */
	debug_logs?: string | null;
	/** The path to the logs, if available */
	log_path?: string | null;
	/** The path to the debug logs, if available */
	debug_log_path?: string | null;
	/** A truncated subset of the debug logs */
	truncated_debug_logs?: string | null;
	/** When execution of the step began */
	started_at?: string | null;
	/** When execution of the step completed */
	finished_at?: string | null;
	/** A status color code, in hex format */
	status_color?: string | null;
	status_humanized?: string | null;
	/** How long execution of the step took */
	duration?: string | null;
	/** A human-readable verison of the execution duration */
	duration_humanized?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	run_step_command?: DbtcloudV2RunStepCommand | null;
	run_step_invocation?: DbtcloudV2RunStepInvocation | null;
};

export type DbtcloudV2RunTrigger = {
	cause?: string | null;
	job_definition_id?: number | null;
	git_branch?: string | null;
	git_sha?: string | null;
	azure_pull_request_id?: number | null;
	github_pull_request_id?: number | null;
	gitlab_merge_request_id?: number | null;
	non_native_pull_request_id?: number | null;
	schema_override?: string | null;
	dbt_version_override?: string | null;
	threads_override?: number | null;
	target_name_override?: string | null;
	generate_docs_override?: boolean | null;
	timeout_seconds_override?: number | null;
	steps_override?: Array<string> | null;
	cause_category?: DbtcloudV2CauseCategoryEnum | null;
};

/** * `1` - PENDING * `2` - REDEEMED * `3` - EXPIRED * `4` - PENDING_EMAIL_VERIFICATION * `5` - EMAIL_VERIFIED_SSO */
export type DbtcloudV2StatusEnum = number;

/** * `0` - DEFAULT * `1` - HYBRID */
export type DbtcloudV2Type24eEnum = number;

/** * `development` - DEVELOPMENT * `deployment` - DEPLOYMENT */
export type DbtcloudV2Type76eEnum = string;

/** * `1` - EMAIL * `2` - SLACK * `3` - WEBHOOK * `4` - EXTERNAL_EMAIL * `5` - SLACK_V2 */
export type DbtcloudV2TypeFe6Enum = number;

export type DbtcloudV2User = {
	first_name?: string | null;
	last_name?: string | null;
};

export type DbtcloudV2UserEnveloped = {
	data?: DbtcloudV2UserResponse | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2UserLicense = {
	/** The type of license, e.g. `developer` or `read_only` */
	license_type?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
};

export type DbtcloudV2UserLicenseEnveloped = {
	data?: DbtcloudV2UserLicenseResponse | null;
	status?: DbtcloudV2ResponseStatus | null;
};

export type DbtcloudV2UserLicenseResponse = {
	id?: number | null;
	/** The account the user license is associated with */
	account_id?: number | null;
	/** The user the user license is associated with */
	user_id?: number | null;
	/** The type of license, e.g. `developer` or `read_only` */
	license_type?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	groups?: Array<DbtcloudV2Group> | null;
	scim_managed?: boolean | null;
};

export type DbtcloudV2UserResponse = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	email?: string | null;
	apitoken_last_used?: string | null;
	azure_active_directory_connected?: boolean | null;
	azure_active_directory_token_retrieval_failure?: boolean | null;
	azure_active_directory_username?: string | null;
	email_connected?: boolean | null;
	email_verified?: boolean | null;
	enterprise_connected?: boolean | null;
	enterprise_authentication_method?: string | null;
	github_connected?: boolean | null;
	github_username?: string | null;
	gitlab_connected?: boolean | null;
	gitlab_username?: string | null;
	is_active?: boolean | null;
	is_staff?: boolean | null;
	last_login?: string | null;
	show_existing_user_email_verification?: boolean | null;
	sso_only_user?: boolean | null;
	github_token_retrieval_failure?: boolean | null;
	gitlab_token_retrieval_failure?: boolean | null;
	created_at?: string | null;
	permissions?: Array<DbtcloudV2UserLicense> | null;
	auth_provider_infos?: DbtcloudJsonValue | null;
	licenses?: DbtcloudJsonValue | null;
};

export type DbtcloudV3AccountConnectionDetail = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The account the connection is associated with */
	account_id?: number | null;
	/** The name of the connection */
	name?: string | null;
	/** Identifies the warehouse and version of its adapter */
	adapter_version?: DbtcloudV3DbtAdapterVersion | null;
	private_link_endpoint_id?: string | null;
	is_ssh_tunnel_enabled?: boolean | null;
	/** If OAuth is enabled for this connection, this field is used internally by dbt Cloud */
	oauth_redirect_uri?: string | null;
	oauth_configuration_id?: number | null;
	is_configured_for_native_oauth?: boolean | null;
	platform_metadata_credentials_id?: number | null;
	analytics_credentials_id?: number | null;
	/** The adapter-specific configuration for the connection */
	config?:
		| (
				| DbtcloudV3SnowflakeConnection
				| DbtcloudV3PostgresConnection
				| DbtcloudV3RedshiftConnection
				| DbtcloudV3BigqueryConnection
				| DbtcloudV3BigqueryConnectionV1
				| DbtcloudV3ClickHouseConnection
				| DbtcloudV3DatabricksConnection
				| DbtcloudV3DatabricksSparkConnection
				| DbtcloudV3TrinoConnection
				| DbtcloudV3FabricConnection
				| DbtcloudV3SynapseConnection
				| DbtcloudV3ApacheSparkConnection
				| DbtcloudV3AthenaConnection
				| DbtcloudV3SalesforceConnection
				| DbtcloudV3TeradataConnection
		  )
		| null;
};

export type DbtcloudV3AccountConnectionDetailResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3AccountConnectionDetail | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3AccountConnectionList = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The account the connection is associated with */
	account_id?: number | null;
	/** The name of the connection */
	name?: string | null;
	/** Identifies the warehouse and version of its adapter */
	adapter_version?: DbtcloudV3DbtAdapterVersion | null;
	private_link_endpoint_id?: string | null;
	is_ssh_tunnel_enabled?: boolean | null;
	/** The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created. */
	oauth_configuration_id?: number | null;
	/** The number of environments using this connection */
	environment__count?: number | null;
	platform_metadata_credentials_id?: number | null;
	analytics_credentials_id?: number | null;
	/** This field will always be null in list responses. To retrieve connection configuration details, use the Retrieve Account Connection endpoint instead. */
	config?:
		| (
				| DbtcloudV3SnowflakeConnection
				| DbtcloudV3PostgresConnection
				| DbtcloudV3RedshiftConnection
				| DbtcloudV3BigqueryConnection
				| DbtcloudV3BigqueryConnectionV1
				| DbtcloudV3ClickHouseConnection
				| DbtcloudV3DatabricksConnection
				| DbtcloudV3DatabricksSparkConnection
				| DbtcloudV3TrinoConnection
				| DbtcloudV3FabricConnection
				| DbtcloudV3SynapseConnection
				| DbtcloudV3ApacheSparkConnection
				| DbtcloudV3AthenaConnection
				| DbtcloudV3SalesforceConnection
				| DbtcloudV3TeradataConnection
		  )
		| null;
};

export type DbtcloudV3AccountConnectionListResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3AccountConnectionList | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3AccountListEnveloped = {
	data?: Array<DbtcloudV3AccountResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3AccountResponse = {
	id?: number | null;
	/** The name of the account */
	name?: string | null;
	/** The active plan type for the account * `bc_2027` - BC_2027 * `cancelled` - CANCELLED * `cancelled_2022` - CANCELLED_2022 * `cancelled_2025` - CANCELLED_2025 * `developer` - DEVELOPER * `developer_2022` - DEVELOPER_2022 * `enterprise` - ENTERPRISE * `enterprise_2025` - ENTERPRISE_2025 *… */
	plan?: DbtcloudV3PlanEnum | null;
	/** The total number of run slots the account may use */
	run_slots?: number | null;
	/** The total number of developer seats the account may use */
	developer_seats?: number | null;
	/** The total number of IT seats the account may use */
	it_seats?: number | null;
	/** The total number of explorer seats the account may use */
	explorer_seats?: number | null;
	/** The total number of pre-purchased analyst seats for the account */
	analyst_seats?: number | null;
	/** The total number of Read Only seats the account may use */
	read_only_seats?: number | null;
	/** Whether the account is currently locked */
	locked?: boolean | null;
	/** Why the account is locked */
	lock_reason?: string | null;
	/** Why the account is locked * `trial_expired` - TRIAL_EXPIRED * `cancelled` - CANCELLED * `unpaid` - UNPAID * `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL * `other` - OTHER * `migrated` - MIGRATED * `workshop` - WORKSHOP * `frozen` - FROZEN */
	lock_cause?: DbtcloudV3LockCauseEnum | null;
	unlocked_at?: string | null;
	/** Whether the account is pending cancellation */
	pending_cancel?: boolean | null;
	/** The email address to send billing notifications to */
	billing_email_address?: string | null;
	/** The amount of memory (in MiB) to request for run pods */
	pod_memory_request_mebibytes?: number | null;
	/** The amount of memory (in MiB) to request for develop pods */
	develop_pod_memory_request_mebibytes?: number | null;
	/** The maximum duration that a run may is permitted to execute for before it is terminated */
	run_duration_limit_seconds?: number | null;
	/** The maximum number of runs that may be queued at once */
	queue_limit?: number | null;
	/** The enterprise login URL, if available */
	enterprise_login_slug?: string | null;
	/** Whether this account is on a Business Critical plan */
	business_critical?: boolean | null;
	/** The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type. * `developer` - DEVELOPER * `read_only`… */
	default_license_type?: DbtcloudV3DefaultLicenseTypeEnum | null;
	/** If defined, the URL used to initialize new dbt projects */
	starter_repo_url?: string | null;
	git_auth_level?: string | null;
	/** A globally unique (cross-cell) identifier */
	identifier?: string | null;
	trial_end_date?: string | null;
	static_subdomain?: string | null;
	vanity_subdomain?: string | null;
	run_locked_until?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** (Deprecated) */
	docs_job_id?: number | null;
	/** (Deprecated) */
	freshness_job_id?: number | null;
	/** When copilot will be enabled again for the account */
	copilot_locked_until?: string | null;
	/** True when the account's agent-credit balance is depleted and dbt-owned-key agent calls should be refused. Cleared on successful top-up. */
	agent_credit_locked?: boolean | null;
	/** (Deprecated) */
	account_migration_events?: Array<DbtcloudJsonValue> | null;
	/** The user groups in the account */
	groups?: Array<DbtcloudV3Group> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type DbtcloudV3AccountScopedPATResponse = {
	id?: number | null;
	account_id?: number | null;
	uid?: string | null;
	name?: string | null;
	token?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	token_string?: string | null;
	last_used?: string | null;
	last_identify?: string | null;
	user_id?: number | null;
	user?: DbtcloudV3User | null;
	type?: DbtcloudV3Type34eEnum | null;
	expires_at?: string | null;
	metadata_only?: boolean | null;
	webhooks_only?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	service_token_permissions?: Array<DbtcloudV3ServiceTokenPermission> | null;
};

export type DbtcloudV3AccountScopedPATResponseEnveloped = {
	data?: DbtcloudV3AccountScopedPATResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3AccountUser = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The email address of the user */
	email?: string | null;
	/** The first name of the user */
	first_name?: string | null;
	/** The last name of the user */
	last_name?: string | null;
	/** The full name of the user */
	fullname?: string | null;
	/** Whether the user has verified their email */
	email_verified?: boolean | null;
	/** The license assigned to the user for the account */
	license?: DbtcloudV3AccountUserLicense | null;
	/** A boolean indicating if this user is active */
	is_active?: boolean | null;
	is_staff?: boolean | null;
	/** Whether the user is managed via SCIM */
	scim_managed?: boolean | null;
};

export type DbtcloudV3AccountUserLicense = {
	id?: number | null;
	license_type?: DbtcloudV3LicenseType | null;
};

export type DbtcloudV3Adapter = {
	/** High level information about the adapter */
	metadata?: DbtcloudV3AdapterMetadata | null;
	/** The set of connection-level fields for this adapter */
	connection?: DbtcloudV3Schema | null;
	/** The set of credential-level fields for this adapter */
	credential?: DbtcloudV3Schema | null;
	/** The set of platform metadata credential-level fields for this adapter */
	platform_metadata_credentials?: DbtcloudV3Schema | null;
	/** The set of analytics credentials fields for this adapter */
	analytics_credentials?: DbtcloudV3Schema | null;
	/** The set of semantic layer credential-level fields for this adapter */
	semantic_layer_credentials?: DbtcloudV3Schema | null;
	/** The set of cost insights configuration fields for this adapter */
	cost_insights_config?: DbtcloudV3Schema | null;
};

export type DbtcloudV3AdapterConfigSchema = Record<string, DbtcloudJsonValue>;

export type DbtcloudV3AdapterMetadata = {
	/** Brief human-facing name for the adapter */
	title?: string | null;
	/** Link to the dbt core docs for this adapter */
	docs_link?: string | null;
	image_link?: string | null;
	/** Private link properties of the adapter; None means PrivateLink is unsupported */
	private_link?: DbtcloudV3AdapterPrivateLinkProperties | null;
};

export type DbtcloudV3AdapterPrivateLinkProperties = {
	/** The type of private link endpoint eligible. Typically ["adapter"] * `postgres` - postgres * `redshift` - redshift * `snowflake` - snowflake * `bigquery` - bigquery * `adapter` - adapter */
	endpoint_type?: DbtcloudV3ConnectionTypeEnum | null;
	/** The field in the connection schema that contains the hostname */
	hostname_field?: string | null;
	/** Suffix to be stripped from the private link endpoint to obtain the hostname for the connection */
	strip_suffix?: string | null;
};

export type DbtcloudV3AdapterSchemaResponse = {
	adapter?: DbtcloudV3Adapter | null;
};

export type DbtcloudV3AdapterSchemaResponseEnveloped = {
	data?: DbtcloudV3AdapterSchemaResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

/** * `apache_spark_v0` - apache_spark_v0 * `databricks_spark_v0` - databricks_spark_v0 * `databricks_v0` - databricks_v0 * `trino_v0` - trino_v0 * `snowflake_v0` - snowflake_v0 * `bigquery_v0` - bigquery_v0 * `bigquery_v1` - bigquery_v1 * `postgres_v0` - postgres_v0 * `redshift_v0` - redshift_v0 *… */
export type DbtcloudV3AdapterVersionEnum = string;

export type DbtcloudV3AllEnvironmentOverridesResource = {
	selection?: DbtcloudV3SelectionEnum | null;
	status?: DbtcloudV3StatusEnum | null;
	processed_environment_count?: number | null;
	changed_environment_count?: number | null;
	unchanged_environment_count?: number | null;
	skipped_environment_count?: number | null;
	/** Matching environments still after this request's slice when it committed. */
	remaining_environment_count?: number | null;
	/** request_limit when more environments remain; null when complete. */
	stop_reason?: DbtcloudV3StopReasonEnum | null;
	/** Resume with the identical all-mode selection and action. */
	next_cursor?: string | null;
};

export type DbtcloudV3AnalyticsCredentialsDelete = {
	/** The id of the deleted credentials */
	id?: number | null;
};

export type DbtcloudV3AnalyticsCredentialsDeleteResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3AnalyticsCredentialsDelete | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3AnalyticsCredentialsDetail = {
	/** The ID for the credential */
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The ID of the associated account */
	account_id?: number | null;
	/** The Connection ID */
	connection_id?: number | null;
	/** The adapter version */
	adapter_version?: string | null;
	/** The adapter-specific configuration for the credentials */
	config?: DbtcloudV3AdapterConfigSchema | null;
};

export type DbtcloudV3AnalyticsCredentialsDetailResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3AnalyticsCredentialsDetail | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3AnalyticsCredentialsList = {
	/** The ID for the credential */
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The ID of the associated account */
	account_id?: number | null;
	/** The Connection ID */
	connection_id?: number | null;
	/** The adapter version */
	adapter_version?: string | null;
};

export type DbtcloudV3AnalyticsCredentialsListResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3AnalyticsCredentialsList> | null;
	extra?: DbtcloudV3V3ResponseExtraData | null;
	error_code?: number | null;
};

export type DbtcloudV3ApacheSparkConnection = {
	host?: string | null;
	cluster?: string | null;
	method?: DbtcloudV3ConnectionMethod | null;
	connect_timeout?: number | null;
	connect_retries?: number | null;
	organization?: string | null;
	user?: string | null;
	auth?: string | null;
	kerberos_service_name?: string | null;
	port?: number | null;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number | null;
};

export type DbtcloudV3AthenaConnection = {
	region_name?: string | null;
	database?: string | null;
	work_group?: string | null;
	spark_work_group?: string | null;
	s3_staging_dir?: string | null;
	s3_data_dir?: string | null;
	s3_data_naming?: string | null;
	s3_tmp_table_dir?: string | null;
	poll_interval?: number | null;
	num_retries?: number | null;
	num_boto3_retries?: number | null;
	num_iceberg_retries?: number | null;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number | null;
};

export type DbtcloudV3AuditLogBulkExportDownloadResponse = {
	download_url?: string | null;
};

export type DbtcloudV3AuditLogBulkExportDownloadResponseEnveloped = {
	data?: DbtcloudV3AuditLogBulkExportDownloadResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3AuditLogBulkExportStatusResponse = {
	is_running?: boolean | null;
};

export type DbtcloudV3AuditLogBulkExportStatusResponseEnveloped = {
	data?: DbtcloudV3AuditLogBulkExportStatusResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3AuditLogStartBulkExportResponse = {
	job_id?: string | null;
};

export type DbtcloudV3AuditLogStartBulkExportResponseEnveloped = {
	data?: DbtcloudV3AuditLogStartBulkExportResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3AvailabilityEnum = string;

export type DbtcloudV3BaseConnectionV3 = {
	/** The account the connection is associated with */
	account_id?: number | null;
	/** The project the connection is associated with */
	project_id?: number | null;
	/** The name of the connection */
	name?: string | null;
	type?: DbtcloudV3ConnectionTypeEnum | null;
	adapter_version?: DbtcloudV3AdapterVersionEnum | null;
	created_by_id?: number | null;
	created_by_service_token_id?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	private_link_endpoint_id?: string | null;
	/** The OAuth Configuration associated with this connection. When set,developer credentials leveraging OAuth may be created. */
	oauth_configuration_id?: number | null;
};

export type DbtcloudV3BasisEnum = string;

export type DbtcloudV3BigqueryConnection = {
	project_id?: string | null;
	timeout_seconds?: number | null;
	private_key_id?: string | null;
	private_key?: string | null;
	client_email?: string | null;
	client_id?: string | null;
	auth_uri?: string | null;
	token_uri?: string | null;
	auth_provider_x509_cert_url?: string | null;
	client_x509_cert_url?: string | null;
	priority?: DbtcloudV3schemasAdaptersBigqueryV0ConnectionSchemaPriority | null;
	scopes?: Array<string> | null;
	location?: string | null;
	maximum_bytes_billed?: number | null;
	execution_project?: string | null;
	impersonate_service_account?: string | null;
	retries?: number | null;
	job_retry_deadline_seconds?: number | null;
	job_creation_timeout_seconds?: number | null;
	application_id?: string | null;
	application_secret?: string | null;
	gcs_bucket?: string | null;
	dataproc_region?: string | null;
	dataproc_cluster_name?: string | null;
	api_endpoint?: string | null;
};

export type DbtcloudV3BigqueryConnectionV1 = {
	deployment_env_auth_type?: DbtcloudV3DeploymentEnvironmentAuthType | null;
	project_id?: string | null;
	private_key_id?: string | null;
	private_key?: string | null;
	client_email?: string | null;
	client_id?: string | null;
	auth_uri?: string | null;
	token_uri?: string | null;
	auth_provider_x509_cert_url?: string | null;
	client_x509_cert_url?: string | null;
	job_execution_timeout_seconds?: number | null;
	priority?: DbtcloudV3schemasAdaptersBigqueryV1ConnectionSchemaPriority | null;
	scopes?: Array<string> | null;
	location?: string | null;
	maximum_bytes_billed?: number | null;
	execution_project?: string | null;
	impersonate_service_account?: string | null;
	retries?: number | null;
	job_retry_deadline_seconds?: number | null;
	job_creation_timeout_seconds?: number | null;
	application_id?: string | null;
	application_secret?: string | null;
	gcs_bucket?: string | null;
	dataproc_region?: string | null;
	dataproc_cluster_name?: string | null;
	api_endpoint?: string | null;
	/** Deprecated, use credentials.adapter_version */
	adapter_id?: number | null;
};

export type DbtcloudV3BigqueryCredentials = {
	account_id?: number | null;
	project_id?: number | null;
	type?: DbtcloudV3ConnectionTypeEnum | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	threads?: number | null;
	schema?: string | null;
	target_name?: string | null;
	_refresh_token?: string | null;
	/** The version of the adapter used to create this connection. Can use instead of adapter_id. * `apache_spark_v0` - apache_spark_v0 * `databricks_spark_v0` - databricks_spark_v0 * `databricks_v0` - databricks_v0 * `trino_v0` - trino_v0 * `snowflake_v0` - snowflake_v0 * `bigquery_v0` - bigquery_v0 *… */
	adapter_version?: DbtcloudV3AdapterVersionEnum | null;
};

export type DbtcloudV3BlockedReasonEnum = string;

export type DbtcloudV3BulkPutSuccessResponse = {
	message?: string | null;
	new_var_ids?: Array<number> | null;
	deleted_var_ids?: Array<number> | null;
	/** Map of environment name to failure reason. */
	failures?: DbtcloudJsonValue | null;
};

export type DbtcloudV3BulkPutSuccessResponseEnveloped = {
	data?: DbtcloudV3BulkPutSuccessResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3ClickHouseConnection = {
	host?: string | null;
	port?: number | null;
	database?: string | null;
	/** Deprecated, use credentials.adapter_version */
	adapter_id?: number | null;
};

export type DbtcloudV3CohortEnum = string;

export type DbtcloudV3CommitEnvironmentTrialsResource = {
	results?: Array<DbtcloudV3CommitMigrationTrialResource> | null;
	changed_environment_count?: number | null;
};

export type DbtcloudV3CommitEnvironmentTrialsResponse = {
	status?: DbtcloudV3Status | null;
	data?:
		| (
				| DbtcloudV3CommitEnvironmentTrialsResource
				| DbtcloudV3AllEnvironmentOverridesResource
		  )
		| null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3CommitMigrationTrialResource = {
	environment_id?: number | null;
	trial_change_id?: number | null;
	commit_change_id?: number | null;
	migration_enabled?: DbtcloudV3MigrationEnabledEnum | null;
	migration_target?: null;
	committed_target_dbt_version?: DbtcloudV3CommittedTargetDbtVersionEnum | null;
	committed_at?: string | null;
	environment_version_updated?: boolean | null;
	updated_job_count?: number | null;
};

export type DbtcloudV3CommittedTargetDbtVersionEnum = string;

export type DbtcloudV3ComplianceCountsResource = {
	total?: number | null;
	compliant?: number | null;
	non_compliant?: number | null;
};

export type DbtcloudV3ComplianceSummaryResource = {
	/** Compliance uses effective execution versions after overrides. */
	basis?: DbtcloudV3BasisEnum | null;
	/** Scope of readable resources included in these counts. */
	scope?: DbtcloudV3ScopeEnum | null;
	projects?: DbtcloudV3ComplianceCountsResource | null;
	environments?: DbtcloudV3ComplianceCountsResource | null;
	jobs?: DbtcloudV3ComplianceCountsResource | null;
};

/** An enumeration. */
export type DbtcloudV3ConnectionMethod = string;

/** * `postgres` - postgres * `redshift` - redshift * `snowflake` - snowflake * `bigquery` - bigquery * `adapter` - adapter */
export type DbtcloudV3ConnectionTypeEnum = string;

export type DbtcloudV3CreateAccountScopedPAT = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The account the service token is associated with */
	account_id?: number | null;
	user_id?: number | null;
	type?: DbtcloudV3ServiceTokenType | null;
	/** The unique identifier for the service token */
	uid?: string | null;
	/** The name of the service token */
	name?: string | null;
	/** The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** The hashed token secret */
	token?: string | null;
	/** The full token string used to authenticate clients */
	token_string?: string | null;
	/** When the token stops authenticating. Null means it never expires. */
	expires_at?: string | null;
	/** Deprecated. */
	last_used?: string | null;
	/** Deprecated. */
	last_identify?: string | null;
	/** Deprecated. */
	user?: Record<string, DbtcloudJsonValue> | null;
	/** Deprecated. */
	service_token_permissions?: Array<Record<string, DbtcloudJsonValue>> | null;
	/** Deprecated. */
	semantic_layer_credentials?: Array<Record<string, DbtcloudJsonValue>> | null;
	/** Deprecated. */
	metadata_only?: boolean | null;
	/** Deprecated. */
	webhooks_only?: boolean | null;
};

export type DbtcloudV3CreateSCIMToken = {
	id?: number | null;
	name?: string | null;
	created_at?: string | null;
	last_used?: string | null;
	token_string?: string | null;
};

export type DbtcloudV3CreateServiceToken = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The account the service token is associated with */
	account_id?: number | null;
	/** The unique identifier for the service token */
	uid?: string | null;
	/** The name of the service token */
	name?: string | null;
	/** The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** The permissions to be assigned to the service token */
	permission_grants?: Array<DbtcloudV3ServiceTokenPermissionGrant> | null;
	/** The time the service token was last used */
	last_used?: string | null;
	/** When the token stops authenticating. Null means it never expires. */
	expires_at?: string | null;
	semantic_layer_credentials?: Array<Record<string, DbtcloudJsonValue>> | null;
	/** Deprecated. Use the metadata_only permission set instead. */
	metadata_only?: boolean | null;
	webhooks_only?: boolean | null;
	/** The service principal the token acts as, if any. */
	service_principal_id?: number | null;
	is_expired?: boolean | null;
	/** The hashed token secret */
	token?: string | null;
	/** The full token string used to authenticate clients */
	token_string?: string | null;
	last_identify?: string | null;
	user_id?: number | null;
	user?: Record<string, DbtcloudJsonValue> | null;
	type?: DbtcloudV3ServiceTokenType | null;
	service_token_permissions?: Array<Record<string, DbtcloudJsonValue>> | null;
};

export type DbtcloudV3CreateSubscriptionResponseEnvelope = {
	data?: DbtcloudV3Subscription | null;
	status?: DbtcloudV3WebhookResponseStatus | null;
};

export type DbtcloudV3CredentialsResponse =
	| DbtcloudV3PostgresCredentials
	| DbtcloudV3RedshiftCredentials
	| DbtcloudV3SnowflakeCredentials
	| DbtcloudV3BigqueryCredentials
	| DbtcloudV3DbtAdapterCredentials;

export type DbtcloudV3CredentialsResponseEnveloped = {
	data?: DbtcloudV3CredentialsResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3CredentialsResponseList =
	| DbtcloudV3PostgresCredentials
	| DbtcloudV3RedshiftCredentials
	| DbtcloudV3SnowflakeCredentials
	| DbtcloudV3BigqueryCredentials
	| DbtcloudV3DbtAdapterCredentials;

export type DbtcloudV3CredentialsResponseListEnveloped = {
	data?: Array<DbtcloudV3CredentialsResponseList> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

/** Base class for all request payloads. It is expected that each endpoint extends this class to define its own payload format */
export type DbtcloudV3CustomAttributesComponent = {
	/** The license type of the user */
	licenseType?: DbtcloudV3LicenseType | null;
};

export type DbtcloudV3CustomEnvironmentVariableBulkResponse = {
	status?: string | null;
	status_code?: number | null;
	key_name?: string | null;
	data?: DbtcloudV3ResponseData | null;
};

export type DbtcloudV3CustomEnvironmentVariableBulkResponseListEnveloped = {
	data?: Array<DbtcloudV3CustomEnvironmentVariableBulkResponse> | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3CustomEnvironmentVariableEnveloped = {
	data?: DbtcloudV3CustomEnvironmentVariableResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3CustomEnvironmentVariableResponse = {
	id?: number | null;
	account_id?: number | null;
	project_id?: number | null;
	name?: string | null;
	type?: DbtcloudV3CustomEnvironmentVariableTypeEnum | null;
	user_id?: number | null;
	environment_id?: number | null;
	job_definition_id?: number | null;
	display_value?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	environment?: DbtcloudV3EnvironmentV3 | null;
};

/** * `project` - project * `environment` - environment * `job` - job * `user` - user */
export type DbtcloudV3CustomEnvironmentVariableTypeEnum = string;

export type DbtcloudV3CustomPagination = {
	/** Number of items in the current page */
	count?: number | null;
	/** Total number of items */
	total_count?: number | null;
};

export type DbtcloudV3DatabricksConnection = {
	host?: string | null;
	http_path?: string | null;
	catalog?: string | null;
	client_id?: string | null;
	client_secret?: string | null;
	scopes?: Array<string> | null;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number | null;
};

export type DbtcloudV3DatabricksSparkConnection = {
	host?: string | null;
	method?: DbtcloudV3Method | null;
	port?: number | null;
	cluster?: string | null;
	endpoint?: string | null;
	driver?: string | null;
	organization?: string | null;
	user?: string | null;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number | null;
};

export type DbtcloudV3DbtAdapterCredentials = {
	account_id?: number | null;
	project_id?: number | null;
	type?: DbtcloudV3ConnectionTypeEnum | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	threads?: number | null;
	adapter_id?: number | null;
	target_name?: string | null;
	/** The version of the adapter used to create this connection. Can use instead of adapter_id. Please note that Clickhouse is in private beta; to request access, contact your account representative. * `apache_spark_v0` - apache_spark_v0 * `databricks_spark_v0` - databricks_spark_v0 * `databricks_v0`… */
	adapter_version?: DbtcloudV3AdapterVersionEnum | null;
};

export type DbtcloudV3DbtAdapterEnveloped = {
	data?: DbtcloudV3DbtAdapterResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3DbtAdapterResponse = {
	id?: number | null;
	account_id?: number | null;
	project_id?: number | null;
	created_by_id?: number | null;
	created_by_service_token_id?: number | null;
	adapter_version?: DbtcloudV3AdapterVersionEnum | null;
	metadata_json?: DbtcloudJsonValue | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** An enumeration. */
export type DbtcloudV3DbtAdapterVersion = string;

/** * `developer` - DEVELOPER * `read_only` - READ_ONLY * `analyst` - ANALYST * `it` - IT */
export type DbtcloudV3DefaultLicenseTypeEnum = string;

export type DbtcloudV3DeleteSubscriptionResponseData = {
	id?: string | null;
};

export type DbtcloudV3DeleteSubscriptionResponseEnvelope = {
	data?: DbtcloudV3DeleteSubscriptionResponseData | null;
	status?: DbtcloudV3DeleteSubscriptionResponseStatus | null;
};

export type DbtcloudV3DeleteSubscriptionResponseStatus = {
	code?: number | null;
	is_success?: boolean | null;
};

export type DbtcloudV3DeployKey = {
	account_id?: number | null;
	public_key?: string | null;
	/** (Deprecated) */
	state?: number | null;
};

/** An enumeration. */
export type DbtcloudV3DeploymentEnvironmentAuthType = string;

/** * `production` - production * `staging` - staging */
export type DbtcloudV3DeploymentTypeEnum = string;

export type DbtcloudV3DetailAccountUserResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3AccountUser | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailCreateAccountScopedPATResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3CreateAccountScopedPAT | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailCreateSCIMTokenResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3CreateSCIMToken | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailCreateServiceTokenResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3CreateServiceToken | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailFavoriteAssetResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3FavoriteAsset | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailGithubApplicationResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3GithubApplication | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailGroupSCIMResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3GroupSCIM | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailLineageIntegrationResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3LineageIntegration | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailSCIMConfigResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3SCIMConfig | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailSCIMListResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3SCIMList | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailSCIMResourceTypeResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3SCIMResourceType | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailSCIMTokenResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3SCIMToken | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailServiceTokenResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3ServiceToken | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3DetailUserSCIMResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3UserSCIM | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3EntraExtraData = {
	application_id_uri?: string | null;
};

export type DbtcloudV3EnvVarEnvironmentData = {
	/** Ordered list of environment names (includes 'project' as the first entry). */
	environments?: Array<string> | null;
	/** Dict keyed by variable name. Each value is a dict keyed by environment name (or 'project') mapping to {id, value} pairs. */
	variables?: Record<string, Record<string, DbtcloudV3EnvVarValue>> | null;
};

/** Response envelope for the environment/ environment-variable endpoint. */
export type DbtcloudV3EnvVarEnvironmentResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3EnvVarEnvironmentData | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

/** Response envelope for the job/ environment-variable endpoint. ``data`` is a dict keyed by variable name, where each value is a dict keyed by scope (``project``, ``environment``, ``job``) mapping to ``{id, value}`` pairs. */
export type DbtcloudV3EnvVarJobResponse = {
	status?: DbtcloudV3Status | null;
	data?: Record<string, DbtcloudV3EnvVarJobScopeMap> | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

/** Overrides for a single variable on the job/ endpoint. Each scope is optional because a variable may only be set at some levels. */
export type DbtcloudV3EnvVarJobScopeMap = {
	project?: DbtcloudV3EnvVarValue | null;
	environment?: DbtcloudV3EnvVarValue | null;
	job?: DbtcloudV3EnvVarValue | null;
};

/** Response envelope for the user/ environment-variable endpoint. ``data`` is a dict keyed by variable name, where each value is a dict keyed by scope (``project``, ``environment``, ``user``) mapping to ``{id, value}`` pairs. */
export type DbtcloudV3EnvVarUserResponse = {
	status?: DbtcloudV3Status | null;
	data?: Record<string, DbtcloudV3EnvVarUserScopeMap> | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

/** Overrides for a single variable on the user/ endpoint. Each scope is optional because a variable may only be set at some levels. */
export type DbtcloudV3EnvVarUserScopeMap = {
	project?: DbtcloudV3EnvVarValue | null;
	environment?: DbtcloudV3EnvVarValue | null;
	user?: DbtcloudV3EnvVarValue | null;
};

/** A single environment variable override: its database ID and display value. */
export type DbtcloudV3EnvVarValue = {
	id?: number | null;
	value?: string | null;
};

export type DbtcloudV3EnvironmentOverrideResultResource = {
	/** Current override target; null when disabled. */
	migration_target?: string | null;
	/** Whether an override target is set. */
	migration_enabled?: boolean | null;
	/** ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded. */
	migration_change_id?: number | null;
	/** When the current change was made; null when the environment has never been upgraded. */
	migration_changed_at?: string | null;
	environment_id?: number | null;
	changed?: boolean | null;
};

export type DbtcloudV3EnvironmentOverridesResource = {
	results?: Array<DbtcloudV3EnvironmentOverrideResultResource> | null;
	changed_environment_count?: number | null;
};

export type DbtcloudV3EnvironmentOverridesResponse = {
	status?: DbtcloudV3Status | null;
	data?:
		| (
				| DbtcloudV3EnvironmentOverridesResource
				| DbtcloudV3AllEnvironmentOverridesResource
		  )
		| null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3EnvironmentV3 = {
	/** The account the environment is associated with */
	account_id?: number | null;
	/** The project the environment is associated with */
	project_id?: number | null;
	/** The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null. */
	credentials_id?: number | null;
	/** The id of the associated connection. Must be included when updating an environment or the value will be reset to null. */
	connection_id?: number | null;
	extended_attributes_id?: number | null;
	/** The name of the environment */
	name?: string | null;
	/** The default dbt Version to use for this environment */
	dbt_version?: string | null;
	type?: DbtcloudV3Type76eEnum | null;
	use_custom_branch?: boolean | null;
	custom_branch?: string | null;
	supports_docs?: boolean | null;
	deployment_type?: DbtcloudV3DeploymentTypeEnum | null;
	enable_model_query_history?: boolean | null;
	/** Turning this on for a deployment environment, on an account with dbt State, sets its jobs to inherit dbt State from the environment. Hybrid jobs, jobs that run a dbt version without dbt State, and jobs already using dbt State are unchanged. */
	enable_dbt_state?: boolean | null;
	enable_dbt_state_model_lock?: boolean | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** The id of the primary profile for this environment */
	primary_profile_id?: number | null;
};

export type DbtcloudV3EnvironmentV3Enveloped = {
	data?: DbtcloudV3EnvironmentV3Response | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3EnvironmentV3ListEnveloped = {
	data?: Array<DbtcloudV3EnvironmentV3Response> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3EnvironmentV3Response = {
	id?: number | null;
	/** The account the environment is associated with */
	account_id?: number | null;
	/** The project the environment is associated with */
	project_id?: number | null;
	/** The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null. */
	credentials_id?: number | null;
	/** The id of the associated connection. Must be included when updating an environment or the value will be reset to null. */
	connection_id?: number | null;
	extended_attributes_id?: number | null;
	/** The name of the environment */
	name?: string | null;
	/** The default dbt Version to use for this environment */
	dbt_version?: string | null;
	raw_dbt_version?: string | null;
	type?: DbtcloudV3Type76eEnum | null;
	use_custom_branch?: boolean | null;
	custom_branch?: string | null;
	supports_docs?: boolean | null;
	deployment_type?: DbtcloudV3DeploymentTypeEnum | null;
	is_deferrable?: boolean | null;
	enable_model_query_history?: boolean | null;
	/** Turning this on for a deployment environment, on an account with dbt State, sets its jobs to inherit dbt State from the environment. Hybrid jobs, jobs that run a dbt version without dbt State, and jobs already using dbt State are unchanged. */
	enable_dbt_state?: boolean | null;
	enable_dbt_state_model_lock?: boolean | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	project?: DbtcloudV3Project | null;
	/** The id of the primary profile for this environment */
	primary_profile_id?: number | null;
	credentials?: DbtcloudV3PostgresCredentials | null;
	fusion_readiness?: DbtcloudJsonValue | null;
};

export type DbtcloudV3Event = {
	id?: string | null;
	subscription_id?: string | null;
	account_identifier?: string | null;
	job_id?: string | null;
	trigger_event_type?: string | null;
	payload?: string | null;
	http_status_code?: string | null;
	account_id?: string | null;
};

export type DbtcloudV3ExtendedAttributes = {
	/** The ID of the extended attributes record */
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The ID of the parent account */
	account_id?: number | null;
	/** The ID of the parent project */
	project_id?: number | null;
	/** The key-value pairs stored as extended attributes */
	extended_attributes?: Record<string, DbtcloudJsonValue> | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
};

export type DbtcloudV3ExtendedAttributesResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3ExtendedAttributes | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3Extra = {
	/** Filters applied to the request */
	filters?: Record<string, DbtcloudJsonValue> | null;
	/** Ordering applied to the request */
	order_by?: string | null;
	pagination?: DbtcloudV3CustomPagination | null;
};

export type DbtcloudV3FabricConnection = {
	server?: string | null;
	database?: string | null;
	driver?: string | null;
	port?: number | null;
	retries?: number | null;
	login_timeout?: number | null;
	query_timeout?: number | null;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number | null;
};

export type DbtcloudV3FavoriteAsset = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The project ID the favorited asset is associated with. Can be null for data warehouse assets. */
	project_id?: number | null;
	/** The environment ID the favorited asset is associated with */
	environment_id?: number | null;
	/** The asset ID of the favorited asset */
	asset_id?: string | null;
	/** The name of the favorited asset */
	name?: string | null;
	/** The platform of the favorited asset */
	platform?: string | null;
	/** The resource type of the favorited asset */
	asset_type?: string | null;
};

export type DbtcloudV3FieldGroup = {
	name?: string | null;
	members?: Array<string> | null;
};

export type DbtcloudV3Filters = {
	offset?: number | null;
	limit?: number | null;
};

export type DbtcloudV3GetLineageIntegrationWatchSelectionResponse = {
	/** Number of collections additionally being watched */
	added?: number | null;
	/** Number of collections no longer being watched */
	removed?: number | null;
};

/** * `azure_active_directory_app` - azure_active_directory_app * `deploy_key` - deploy_key * `deploy_token` - deploy_token * `github_app` - github_app * `git_token` - git_token */
export type DbtcloudV3GitCloneStrategyEnum = string;

export type DbtcloudV3GithubApplication = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	account_id?: number | null;
	app_id?: number | null;
	github_base_url?: string | null;
	github_api_url?: string | null;
	install_url?: string | null;
	client_id?: string | null;
	oauth_redirect_uri?: string | null;
	private_link_endpoint_id?: string | null;
};

export type DbtcloudV3Group = {
	account_id?: number | null;
	name?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	assign_by_default?: boolean | null;
	sso_mapping_groups?: Array<string> | null;
};

export type DbtcloudV3GroupEnveloped = {
	data?: DbtcloudV3GroupResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3GroupListEnveloped = {
	data?: Array<DbtcloudV3GroupResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3GroupMemberComponent = {
	/** The ID of the member */
	value?: string | null;
	/** The display name of the member */
	display?: string | null;
};

export type DbtcloudV3GroupPermission = {
	account_id?: number | null;
	group_id?: number | null;
	project_id?: number | null;
	all_projects?: boolean | null;
	permission_set?: DbtcloudV3PermissionSetEnum | null;
	permission_level?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI. */
	writable_environment_categories?: Array<string> | null;
};

export type DbtcloudV3GroupPermissionListEnveloped = {
	data?: Array<DbtcloudV3GroupPermissionResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3GroupPermissionResponse = {
	id?: number | null;
	account_id?: number | null;
	group_id?: number | null;
	project_id?: number | null;
	all_projects?: boolean | null;
	permission_set?: DbtcloudV3PermissionSetEnum | null;
	permission_level?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI. */
	writable_environment_categories?: Array<string> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type DbtcloudV3GroupResponse = {
	id?: number | null;
	account_id?: number | null;
	name?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	assign_by_default?: boolean | null;
	sso_mapping_groups?: Array<string> | null;
	created_at?: string | null;
	updated_at?: string | null;
	group_permissions?: Array<DbtcloudV3GroupPermission> | null;
	member_count?: number | null;
	scim_managed?: boolean | null;
};

export type DbtcloudV3GroupSCIM = {
	/** The ID of the group */
	id?: string | null;
	/** The external ID of the group */
	externalId?: string | null;
	/** The display name of the group */
	displayName?: string | null;
	/** The members of the group */
	members?: Array<DbtcloudV3GroupMemberComponent> | null;
	/** The metadata of the group */
	meta?: DbtcloudV3MetaComponent | null;
	schemas?: Array<DbtcloudJsonValue> | null;
};

/** * `every_day` - every_day * `days_of_week` - days_of_week * `custom_cron` - custom_cron * `interval_cron` - interval_cron */
export type DbtcloudV3HumanReadableDateStrategyTypeEnum = string;

/** * `every_hour` - every_hour * `at_exact_hours` - at_exact_hours */
export type DbtcloudV3HumanReadableTimeStrategTypeEnum = string;

export type DbtcloudV3IPRestrictionCidr = {
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	ip_restriction_rule_id?: number | null;
	enabled?: boolean | null;
	cidr?: string | null;
	cidr_ipv6?: string | null;
};

export type DbtcloudV3IPRestrictionRule = {
	name?: string | null;
	type?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	ip_restriction_rule_set_id?: number | null;
	rule_set_enabled?: boolean | null;
	account_id?: number | null;
	cidrs?: Array<DbtcloudV3IPRestrictionCidr> | null;
	created_by_id?: number | null;
	created_by_service_token_id?: number | null;
	description?: string | null;
};

export type DbtcloudV3IPRestrictionRuleEnveloped = {
	data?: DbtcloudV3IPRestrictionRuleResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3IPRestrictionRuleListEnveloped = {
	data?: Array<DbtcloudV3IPRestrictionRuleResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3IPRestrictionRuleResponse = {
	id?: number | null;
	name?: string | null;
	type?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	ip_restriction_rule_set_id?: number | null;
	rule_set_enabled?: boolean | null;
	account_id?: number | null;
	cidrs?: Array<DbtcloudV3IPRestrictionCidr> | null;
	created_by_id?: number | null;
	created_by_service_token_id?: number | null;
	enabled_for_service_tokens?: boolean | null;
	description?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type DbtcloudV3IPRestrictionRuleSetEnveloped = {
	data?: DbtcloudV3IPRestrictionRuleSetResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3IPRestrictionRuleSetResponse = {
	id?: number | null;
	account_id?: number | null;
	enabled?: boolean | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	enabled_for_service_tokens?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type DbtcloudV3IPRestrictionSetValidate = {
	is_valid_for_admin?: boolean | null;
};

export type DbtcloudV3InventoryEnvironment = {
	/** Current override target; null when disabled. */
	migration_target?: string | null;
	/** Whether an override target is set. */
	migration_enabled?: boolean | null;
	/** ID of the current upgrade or revert. Trial results only count runs attributed to this change. Null when the environment has never been upgraded. */
	migration_change_id?: number | null;
	/** When the current change was made; null when the environment has never been upgraded. */
	migration_changed_at?: string | null;
	can_commit?: boolean | null;
	commit_blocked_reason?: string | null;
	environment_id?: number | null;
	environment_name?: string | null;
	project_id?: number | null;
	project_name?: string | null;
	environment_type?: string | null;
	deployment_type?: string | null;
	configured_dbt_version?: string | null;
	/** Resolved version before applying the migration override. */
	baseline_dbt_version?: string | null;
	/** Resolved version after applying a supported migration override. */
	effective_dbt_version?: string | null;
	is_legacy?: boolean | null;
	job_count?: number | null;
	legacy_job_count?: number | null;
	effective_legacy_job_count?: number | null;
	overridden_job_count?: number | null;
	/** Whether this actor may enable or replace the override. */
	can_enable?: boolean | null;
	/** Whether this actor may disable the override. */
	can_disable?: boolean | null;
	/** insufficient_permissions or no_legacy_workloads; null when enabling is allowed. */
	enable_blocked_reason?: string | null;
	/** insufficient_permissions when the actor cannot disable; null otherwise. */
	disable_blocked_reason?: string | null;
	/** Omitted when include_run_summary is false. */
	can_read_runs?: boolean | null;
	/** Creation time of the most recent readable run across all current inventory jobs. Omitted when include_run_summary is false. */
	last_run_at?: string | null;
	/** Execution version; currently always equal to effective_dbt_version. */
	resolved_execution_version?: string | null;
	/** Currently always null. */
	execution_blocked_reason?: string | null;
	target_capabilities?: Array<DbtcloudV3TargetCapabilityResource> | null;
	/** Outcomes of each baseline legacy job's newest run attributed to the current migration change; null unless include_run_summary is true. */
	migration_run_summary?: DbtcloudV3MigrationRunSummaryResource | null;
};

export type DbtcloudV3InventoryEnvironmentExtraData = {
	filters?: DbtcloudV3V3RequestParams | null;
	order_by?: (string | Array<string>) | null;
	pagination?: DbtcloudV3V3ResponsePagination | null;
	/** Scoped inventory summary when include_summary=true; null otherwise. */
	migration_summary?: DbtcloudV3InventorySummaryResource | null;
};

export type DbtcloudV3InventoryEnvironmentResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3InventoryEnvironment> | null;
	extra?: DbtcloudV3InventoryEnvironmentExtraData | null;
	error_code?: number | null;
};

export type DbtcloudV3InventoryJobGroupPageResource = {
	jobs?: Array<DbtcloudV3InventoryJobResource> | null;
	pagination?: DbtcloudV3InventoryJobPaginationResource | null;
};

export type DbtcloudV3InventoryJobGroups = {
	environment_id?: number | null;
	compliant?: DbtcloudV3InventoryJobGroupPageResource | null;
	legacy?: DbtcloudV3InventoryJobGroupPageResource | null;
};

export type DbtcloudV3InventoryJobGroupsResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3InventoryJobGroups | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3InventoryJobPaginationResource = {
	count?: number | null;
	total_count?: number | null;
	limit?: number | null;
	offset?: number | null;
};

export type DbtcloudV3InventoryJobResource = {
	migration_target?: string | null;
	/** Whether an override target is set. */
	migration_enabled?: boolean | null;
	migration_change_id?: number | null;
	migration_changed_at?: string | null;
	job_id?: number | null;
	job_name?: string | null;
	environment_id?: number | null;
	configured_dbt_version?: string | null;
	baseline_dbt_version?: string | null;
	effective_dbt_version?: string | null;
	version_source?: string | null;
	is_legacy?: boolean | null;
	is_effectively_legacy?: boolean | null;
	is_overridden?: boolean | null;
	is_deactivated?: boolean | null;
	version_group?: DbtcloudV3VersionGroupEnum | null;
	can_read_runs?: boolean | null;
	/** Newest run attributed to the current migration change; null when there is none. */
	latest_run?: DbtcloudV3LatestJobRunResource | null;
	/** Most recently finished run of any kind, including explicit-version runs and runs before the trial. */
	last_run?: DbtcloudV3LastJobRunResource | null;
	resolved_execution_version?: string | null;
	execution_blocked_reason?: string | null;
};

export type DbtcloudV3InventorySummary = {
	account_id?: number | null;
	compliance?: DbtcloudV3ComplianceSummaryResource | null;
	/** Environment count in the selected worklist, before pagination. */
	environment_count?: number | null;
	/** Targets offered for new overrides; currently only latest. */
	supported_targets?: Array<string> | null;
	/** Action preview when include_action_counts=true; null otherwise. */
	actions?: DbtcloudV3OverrideActionPreviewsResource | null;
};

export type DbtcloudV3InventorySummaryResource = {
	account_id?: number | null;
	compliance?: DbtcloudV3ComplianceSummaryResource | null;
	/** Environment count in the selected worklist, before pagination. */
	environment_count?: number | null;
	/** Targets offered for new overrides; currently only latest. */
	supported_targets?: Array<string> | null;
	/** Action preview when include_action_counts=true; null otherwise. */
	actions?: DbtcloudV3OverrideActionPreviewsResource | null;
};

export type DbtcloudV3InventorySummaryResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3InventorySummary | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3InviteUsersResponse = {
	sent?: Array<string> | null;
};

export type DbtcloudV3InviteUsersResponseEnveloped = {
	data?: DbtcloudV3InviteUsersResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3JobDefinitionExecution = {
	timeout_seconds?: number | null;
};

export type DbtcloudV3JobDefinitionSchedule = {
	/** Cron syntax schedule for the job string */
	cron?: string | null;
	date?: DbtcloudV3HumanReadableDateStrategyTypeEnum | null;
	time?: DbtcloudV3HumanReadableTimeStrategTypeEnum | null;
};

export type DbtcloudV3JobDefinitionSettings = {
	/** The maximum number of models to run in parallel in a single dbt run */
	threads?: number | null;
	/** Informational field that can be consumed in dbt project code with `{{ target.name }}` */
	target_name?: string | null;
};

export type DbtcloudV3JobDefinitionTriggers = {
	github_webhook?: boolean | null;
	schedule?: boolean | null;
	git_provider_webhook?: boolean | null;
	on_merge?: boolean | null;
	/** (Deprecated) */
	custom_branch_only?: boolean | null;
};

export type DbtcloudV3JobDefinitionV2 = {
	environment_id?: number | null;
	account_id?: number | null;
	project_id?: number | null;
	/** The name of the job */
	name?: string | null;
	description?: string | null;
	/** When true, `dbt docs generate` will be run at the end of all runs for this Job */
	generate_docs?: boolean | null;
	run_generate_sources?: boolean | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** When set, overrides the dbt_version specified in the Job's Environment */
	dbt_version?: string | null;
	triggers?: DbtcloudV3JobDefinitionTriggers | null;
	settings?: DbtcloudV3JobDefinitionSettings | null;
	execution?: DbtcloudV3JobDefinitionExecution | null;
	schedule?: DbtcloudV3JobDefinitionSchedule | null;
	/** A list of dbt commands to run */
	execute_steps?: Array<string> | null;
	job_type?: DbtcloudV3JobTypeEnum | null;
	triggers_on_draft_pr?: boolean | null;
	run_compare_changes?: boolean | null;
	/** dbt syntax flags to be used for compare changes */
	compare_changes_flags?: string | null;
	run_lint?: boolean | null;
	errors_on_lint_failure?: boolean | null;
	deferring_environment_id?: number | null;
	deferring_job_definition_id?: number | null;
	/** List of cost optimization features to enable for this job. <br/><br/> <b>Valid values:</b> <ul> <li>"state_aware_orchestration" - Enable orchestration that adapts to state changes (Private beta, requires fusion)</li> <li>"efficient_testing" - Aggregate generic tests into a single query and reuse… */
	cost_optimization_features?: Array<string> | null;
};

export type DbtcloudV3JobTimezones = {
	/** Sorted IANA timezone names a job schedule may use, including UTC. */
	timezones?: Array<string> | null;
};

export type DbtcloudV3JobTimezonesResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3JobTimezones | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

/** * `ci` - ci * `scheduled` - scheduled * `other` - other * `merge` - merge * `exposure_sync` - exposure_sync * `adaptive` - adaptive * `hybrid` - hybrid */
export type DbtcloudV3JobTypeEnum = string;

export type DbtcloudV3LastJobRunResource = {
	id?: number | null;
	status?: number | null;
	status_humanized?: string | null;
	status_message?: string | null;
	created_at?: string | null;
	/** Version saved on this run; null when execution has not started or the version is unknown. */
	dbt_version?: string | null;
} | null;

export type DbtcloudV3LatestJobRunResource = {
	id?: number | null;
	status?: number | null;
	status_humanized?: string | null;
	status_message?: string | null;
} | null;

export type DbtcloudV3LicenseMapEnveloped = {
	data?: DbtcloudV3LicenseMapResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3LicenseMapListEnveloped = {
	data?: Array<DbtcloudV3LicenseMapResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3LicenseMapResponse = {
	id?: number | null;
	account_id?: number | null;
	license_type?: DbtcloudV3LicenseTypeEnum | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	sso_license_mapping_groups?: Array<string> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

/** An enumeration. */
export type DbtcloudV3LicenseType = string;

/** * `developer` - DEVELOPER * `read_only` - READ_ONLY * `analyst` - ANALYST * `it` - IT */
export type DbtcloudV3LicenseTypeEnum = string;

export type DbtcloudV3LineageIntegration = {
	/** The integration's ID */
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The account the integration is associated with */
	account_id?: number | null;
	/** The project the integration is associated with */
	project_id?: number | null;
	/** The name of the integration */
	name?: string | null;
};

export type DbtcloudV3LineageIntegrationCollection = {
	/** List of collections */
	collections?: Array<DbtcloudV3WatchSelectionItem> | null;
};

export type DbtcloudV3ListGithubApplicationResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3GithubApplication> | null;
	extra?: DbtcloudV3V3ResponseExtraData | null;
	error_code?: number | null;
};

export type DbtcloudV3ListGroupSCIMResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3GroupSCIM> | null;
	extra?: DbtcloudV3V3ResponseExtraData | null;
	error_code?: number | null;
};

export type DbtcloudV3ListLineageIntegrationCollectionResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3LineageIntegrationCollection> | null;
	extra?: DbtcloudV3V3ResponseExtraData | null;
	error_code?: number | null;
};

export type DbtcloudV3ListLineageIntegrationResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3LineageIntegration> | null;
	extra?: DbtcloudV3V3ResponseExtraData | null;
	error_code?: number | null;
};

export type DbtcloudV3ListSCIMTokenResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3SCIMToken> | null;
	extra?: DbtcloudV3V3ResponseExtraData | null;
	error_code?: number | null;
};

export type DbtcloudV3ListServiceTokenResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3ServiceToken> | null;
	extra?: DbtcloudV3V3ResponseExtraData | null;
	error_code?: number | null;
};

export type DbtcloudV3ListUserSCIMResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3UserSCIM> | null;
	extra?: DbtcloudV3V3ResponseExtraData | null;
	error_code?: number | null;
};

export type DbtcloudV3ListWebhooksReceiptsResponseEnvelope = {
	data?: Array<DbtcloudV3Receipt> | null;
	status?: DbtcloudV3WebhookResponseStatus | null;
};

/** * `trial_expired` - TRIAL_EXPIRED * `cancelled` - CANCELLED * `unpaid` - UNPAID * `provisioned_team_annual` - PROVISIONED_TEAM_ANNUAL * `other` - OTHER * `migrated` - MIGRATED * `workshop` - WORKSHOP * `frozen` - FROZEN */
export type DbtcloudV3LockCauseEnum = string;

export type DbtcloudV3MantleEligibility = {
	project_id?: number | null;
	eligible?: boolean | null;
	blocked_reason?: DbtcloudV3BlockedReasonEnum | null;
	status?: DbtcloudV3MantleStatusResource | null;
};

export type DbtcloudV3MantleEligibilityResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3MantleEligibility> | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3MantleStatusResource = {
	account_id?: number | null;
	project_id?: number | null;
	/** Whether any environment or job resolves to a pre-1.8 dbt Core version */
	is_legacy?: boolean | null;
	/** Oldest legacy version as "major.minor" */
	oldest_legacy_version?: string | null;
	/** Jobs with an effective legacy version, pinned or inherited */
	legacy_job_count?: number | null;
	/** Migration target release track, currently "latest" */
	target_dbt_version?: string | null;
};

/** Base class for all request payloads. It is expected that each endpoint extends this class to define its own payload format */
export type DbtcloudV3MetaComponent = {
	/** The resource type of the metadata */
	resourceType?: string | null;
	/** The location of the resource */
	location?: string | null;
	/** The date and time the resource was created */
	created?: string | null;
	/** The date and time the resource was last modified */
	lastModified?: string | null;
};

/** An enumeration. */
export type DbtcloudV3Method = string;

export type DbtcloudV3MigrationEnabledEnum = boolean;

export type DbtcloudV3MigrationRunCountsResource = {
	succeeded?: number | null;
	failed?: number | null;
	queued?: number | null;
	starting?: number | null;
	running?: number | null;
	cancelled?: number | null;
	unknown?: number | null;
	no_qualifying_run?: number | null;
} | null;

export type DbtcloudV3MigrationRunSummaryResource = {
	cohort?: DbtcloudV3CohortEnum | null;
	job_count?: number | null;
	/** Migration change whose attributed runs are counted; null when there is none. */
	change_id?: number | null;
	/** When that change was made. Display only: runs are selected by change, not by time. */
	window_started_at?: string | null;
	availability?: DbtcloudV3AvailabilityEnum | null;
	/** no_change when the environment has never been upgraded. */
	unavailable_reason?:
		| (DbtcloudV3UnavailableReasonEnum | DbtcloudV3NullEnum)
		| null;
	counts?: DbtcloudV3MigrationRunCountsResource | null;
} | null;

export type DbtcloudV3NullEnum = DbtcloudJsonValue;

export type DbtcloudV3OAuthConfigurationEnveloped = {
	data?: DbtcloudV3OAuthConfigurationResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3OAuthConfigurationListEnveloped = {
	data?: Array<DbtcloudV3OAuthConfigurationResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3OAuthConfigurationResponse = {
	id?: number | null;
	account_id?: number | null;
	type?: string | null;
	name?: string | null;
	extra_data?: DbtcloudV3EntraExtraData | null;
	client_id?: string | null;
	authorize_url?: string | null;
	token_url?: string | null;
	redirect_uri?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type DbtcloudV3OverrideActionCountsResource = {
	eligible_environment_count?: number | null;
	legacy_job_count?: number | null;
	excluded_environment_count?: number | null;
};

export type DbtcloudV3OverrideActionPreviewsResource = {
	enable_latest?: DbtcloudV3OverrideActionCountsResource | null;
	disable?: DbtcloudV3OverrideActionCountsResource | null;
} | null;

export type DbtcloudV3PaginatedWebhooksEvents = {
	data?: Array<DbtcloudV3Event> | null;
	status?: DbtcloudV3WebhookResponseStatus | null;
	extra?: DbtcloudV3PaginationExtra | null;
};

export type DbtcloudV3PaginatedWebhooksSubscriptions = {
	data?: Array<DbtcloudV3Subscription> | null;
	status?: DbtcloudV3WebhookResponseStatus | null;
	extra?: DbtcloudV3PaginationExtra | null;
};

export type DbtcloudV3Pagination = {
	total_count?: number | null;
	count?: number | null;
};

export type DbtcloudV3PaginationExtra = {
	pagination?: DbtcloudV3Pagination | null;
	filters?: DbtcloudV3Filters | null;
};

/** * `account_admin` - ACCOUNT_ADMIN * `account_viewer` - ACCOUNT_VIEWER * `admin` - ADMIN * `analyst` - ANALYST * `analyst_read` - ANALYST_READ * `billing_admin` - BILLING_ADMIN * `cost_insights_admin` - COST_INSIGHTS_ADMIN * `cost_insights_viewer` - COST_INSIGHTS_VIEWER * `cost_management_admin`… */
export type DbtcloudV3PermissionSetEnum = string;

/** * `bc_2027` - BC_2027 * `cancelled` - CANCELLED * `cancelled_2022` - CANCELLED_2022 * `cancelled_2025` - CANCELLED_2025 * `developer` - DEVELOPER * `developer_2022` - DEVELOPER_2022 * `enterprise` - ENTERPRISE * `enterprise_2025` - ENTERPRISE_2025 * `enterprise_plus_2025` - ENTERPRISE_PLUS_2025… */
export type DbtcloudV3PlanEnum = string;

export type DbtcloudV3PostgresConnection = {
	hostname?: string | null;
	dbname?: string | null;
	port?: number | null;
	retries?: number | null;
};

export type DbtcloudV3PostgresCredentials = {
	account_id?: number | null;
	project_id?: number | null;
	type?: DbtcloudV3ConnectionTypeEnum | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	threads?: number | null;
	username?: string | null;
	default_schema?: string | null;
	target_name?: string | null;
	/** The version of the adapter used to create this connection. Can use instead of adapter_id. * `apache_spark_v0` - apache_spark_v0 * `databricks_spark_v0` - databricks_spark_v0 * `databricks_v0` - databricks_v0 * `trino_v0` - trino_v0 * `snowflake_v0` - snowflake_v0 * `bigquery_v0` - bigquery_v0 *… */
	adapter_version?: DbtcloudV3AdapterVersionEnum | null;
};

/** An enumeration. */
export type DbtcloudV3PredefinedPermissionSet = string;

export type DbtcloudV3PrivateEndpointDetail = {
	/** The unique identifier of the Private Endpoint. */
	id?: string | null;
	/** The ID of the account */
	account_id?: number | null;
	/** The soft-deletion state of the private endpoint record */
	state?: number | null;
	/** The name of the Private Endpoint. */
	name?: string | null;
	/** The type of the Private Endpoint. */
	type?: string | null;
	/** The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC. */
	private_link_endpoint?: string | null;
	/** The CIDR range associated with the Private Endpoint. */
	cidr_range?: string | null;
	/** Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse. */
	egress_cidr?: string | null;
	/** The cloud provider's PrivateLink endpoint ID. */
	endpoint_identifier?: string | null;
	/** The current state of the Private Endpoint. */
	endpoint_state?: string | null;
	/** The connectivity status of the Private Endpoint. */
	connectivity_status?: string | null;
	/** The number of active connections using this Private Endpoint. */
	connection_count?: number | null;
	/** The timestamp when the Private Endpoint was created. */
	created_at?: string | null;
	/** The timestamp when the Private Endpoint was last updated. */
	updated_at?: string | null;
	/** The network port associated with the Private Endpoint. */
	port?: number | null;
	/** Current provisioning status of the Private Endpoint, when known. */
	provisioning_status?: string | null;
	/** Customer-facing message describing the current provisioning status, when one is available. */
	provisioning_status_message?: string | null;
};

export type DbtcloudV3PrivateEndpointDetailResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3PrivateEndpointDetail | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3PrivateEndpointList = {
	/** The unique identifier of the Private Endpoint. */
	id?: string | null;
	/** The ID of the account */
	account_id?: number | null;
	/** The soft-deletion state of the private endpoint record */
	state?: number | null;
	/** The name of the Private Endpoint. */
	name?: string | null;
	/** The type of the Private Endpoint. */
	type?: string | null;
	/** The PrivateLink endpoint (DNS entry that lives in the dbt Cloud VPC. */
	private_link_endpoint?: string | null;
	/** The CIDR range associated with the Private Endpoint. */
	cidr_range?: string | null;
	/** Egress CIDR block associated with the Private Endpoint. Used by the customer to allowlist this PLE in their warehouse. */
	egress_cidr?: string | null;
	/** The cloud provider's PrivateLink endpoint ID. */
	endpoint_identifier?: string | null;
	/** The current state of the Private Endpoint. */
	endpoint_state?: string | null;
	/** The connectivity status of the Private Endpoint. */
	connectivity_status?: string | null;
	/** The number of active connections using this Private Endpoint. */
	connection_count?: number | null;
	/** The timestamp when the Private Endpoint was created. */
	created_at?: string | null;
	/** The timestamp when the Private Endpoint was last updated. */
	updated_at?: string | null;
};

export type DbtcloudV3PrivateEndpointListResponse = {
	status?: DbtcloudV3Status | null;
	data?: Array<DbtcloudV3PrivateEndpointList> | null;
	extra?: DbtcloudV3V3ResponseExtraData | null;
	error_code?: number | null;
};

export type DbtcloudV3ProfileDetail = {
	/** The ID of the profile */
	id?: number | null;
	/** The ID of the account */
	account_id?: number | null;
	/** The ID of the project */
	project_id?: number | null;
	/** Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores. */
	key?: string | null;
	/** The ID of the connection. Null for profiles that have not been assigned a connection. */
	connection_id?: number | null;
	/** The ID of the credentials. Null for profiles that have not been assigned credentials. */
	credentials_id?: number | null;
	/** The ID of the extended attributes */
	extended_attributes_id?: number | null;
	/** The primary bindings for the profile */
	primary_bindings?: Array<DbtcloudV3ProfileEnvironmentBinding> | null;
	/** The catalog bindings for the profile (deprecated) */
	catalog_bindings?: Array<DbtcloudV3ProfileEnvironmentBinding> | null;
};

export type DbtcloudV3ProfileDetailResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3ProfileDetail | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3ProfileEnvironmentBinding = {
	/** The ID of the environment binding */
	id?: number | null;
	/** The name of the environment binding */
	name?: string | null;
	/** The type of the environment binding */
	type?: string | null;
	/** The deployment type of the environment binding */
	deployment_type?: string | null;
};

export type DbtcloudV3ProfileList = {
	/** The ID of the profile */
	id?: number | null;
	/** The ID of the account */
	account_id?: number | null;
	/** The ID of the project */
	project_id?: number | null;
	/** Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores. */
	key?: string | null;
	/** The ID of the connection. Null for profiles that have not been assigned a connection. */
	connection_id?: number | null;
	/** The ID of the credentials. Null for profiles that have not been assigned credentials. */
	credentials_id?: number | null;
	/** The ID of the extended attributes */
	extended_attributes_id?: number | null;
	/** The primary bindings for the profile */
	primary_bindings?: Array<DbtcloudV3ProfileEnvironmentBinding> | null;
	/** The catalog bindings for the profile (deprecated) */
	catalog_bindings?: Array<DbtcloudV3ProfileEnvironmentBinding> | null;
};

export type DbtcloudV3ProfileListResponse = {
	status?: DbtcloudV3Status | null;
	data?: DbtcloudV3ProfileList | null;
	extra?: Record<string, DbtcloudJsonValue> | null;
	error_code?: number | null;
};

export type DbtcloudV3Project = {
	/** The name of the project */
	name?: string | null;
	/** The account the project is associated with */
	account_id?: number | null;
	/** The description of the project */
	description?: string | null;
	/** The active connection */
	connection_id?: number | null;
	/** The active repository */
	repository_id?: number | null;
	/** The active semantic layer configuration */
	semantic_layer_config_id?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** The path in the associated repository where a dbt project can be found */
	dbt_project_subdirectory?: string | null;
	/** The job used for docs generation */
	docs_job_id?: number | null;
	/** The job used for source freshness generation */
	freshness_job_id?: number | null;
	/** The type of the project * `0` - DEFAULT * `1` - HYBRID */
	type?: DbtcloudV3Type24eEnum | null;
};

export type DbtcloudV3ProjectEnveloped = {
	data?: DbtcloudV3ProjectResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3ProjectListEnveloped = {
	data?: Array<DbtcloudV3ProjectResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3ProjectResponse = {
	id?: number | null;
	/** The name of the project */
	name?: string | null;
	/** The account the project is associated with */
	account_id?: number | null;
	/** The description of the project */
	description?: string | null;
	/** The active connection */
	connection_id?: number | null;
	/** The active repository */
	repository_id?: number | null;
	/** The active semantic layer configuration */
	semantic_layer_config_id?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** The path in the associated repository where a dbt project can be found */
	dbt_project_subdirectory?: string | null;
	/** The job used for docs generation */
	docs_job_id?: number | null;
	/** The job used for source freshness generation */
	freshness_job_id?: number | null;
	/** The type of the project * `0` - DEFAULT * `1` - HYBRID */
	type?: DbtcloudV3Type24eEnum | null;
	created_at?: string | null;
	updated_at?: string | null;
	connection?: DbtcloudV3BaseConnectionV3 | null;
	environments?: Array<DbtcloudV3EnvironmentV3> | null;
	repository?: DbtcloudV3RepositoryV3 | null;
	group_permissions?: Array<DbtcloudV3GroupPermission> | null;
	docs_job?: DbtcloudV3JobDefinitionV2 | null;
	freshness_job?: DbtcloudV3JobDefinitionV2 | null;
	fusion_readiness?: DbtcloudJsonValue | null;
	/** The default dbt version for new environments in this project. Only populated when the project is fetched directly; null when the project is included as a nested object on another resource. */
	default_version?: string | null;
};

export type DbtcloudV3PublicAuditLogListEnveloped = {
	data?: Array<DbtcloudV3PublicAuditLogResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3PublicAuditLogResponse = {
	id?: string | null;
	account_id?: number | null;
	source?: string | null;
	service?: string | null;
	actor?: DbtcloudJsonValue | null;
	event_type?: string | null;
	event_label?: string | null;
	event_context?: DbtcloudJsonValue | null;
	created_at?: string | null;
};

export type DbtcloudV3Receipt = {
	id?: string | null;
	event_id?: string | null;
	subscription_id?: string | null;
	dispatched_at?: string | null;
	http_status_code?: string | null;
	error_info?: string | null;
	request_body?: string | null;
	request_headers?: string | null;
	response_body?: string | null;
};

export type DbtcloudV3RedshiftConnection = {
	hostname?: string | null;
	dbname?: string | null;
	port?: number | null;
	retries?: number | null;
};

export type DbtcloudV3RedshiftCredentials = {
	account_id?: number | null;
	project_id?: number | null;
	type?: DbtcloudV3ConnectionTypeEnum | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	threads?: number | null;
	auth_type?: DbtcloudV3RedshiftCredentialsAuthTypeEnum | null;
	username?: string | null;
	default_schema?: string | null;
	target_name?: string | null;
	/** The version of the adapter used to create this connection. Can use instead of adapter_id. * `apache_spark_v0` - apache_spark_v0 * `databricks_spark_v0` - databricks_spark_v0 * `databricks_v0` - databricks_v0 * `trino_v0` - trino_v0 * `snowflake_v0` - snowflake_v0 * `bigquery_v0` - bigquery_v0 *… */
	adapter_version?: DbtcloudV3AdapterVersionEnum | null;
};

/** * `password` - PASSWORD * `external_oauth` - OAUTH */
export type DbtcloudV3RedshiftCredentialsAuthTypeEnum = string;

/** * `ado` - ado * `github` - github * `managed` - managed * `gitlab` - gitlab * `manual_config` - manual_config */
export type DbtcloudV3RemoteBackendEnum = string;

export type DbtcloudV3RepositoryGitlab = {
	account_id?: number | null;
	repository_id?: number | null;
	gitlab_project_id?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	project_access_token_id?: number | null;
	expires_at?: string | null;
};

export type DbtcloudV3RepositoryV3 = {
	/** The account the repo is associated with */
	account_id?: number | null;
	/** The project the repo is associated with */
	project_id?: number | null;
	/** (Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'. */
	full_name?: string | null;
	/** The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work. * `ado` - ado * `github` - github * `managed` - managed * `gitlab` - gitlab * `manual_config` - manual_config */
	remote_backend?: DbtcloudV3RemoteBackendEnum | null;
	/** The strategy to use when cloning the repo * `azure_active_directory_app` - azure_active_directory_app * `deploy_key` - deploy_key * `deploy_token` - deploy_token * `github_app` - github_app * `git_token` - git_token */
	git_clone_strategy?: DbtcloudV3GitCloneStrategyEnum | null;
	deploy_key_id?: number | null;
	repository_credentials_id?: number | null;
	github_installation_id?: number | null;
	github_webhook_id?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	private_link_endpoint_id?: string | null;
	git_provider_id?: number | null;
};

export type DbtcloudV3RepositoryV3Enveloped = {
	data?: DbtcloudV3RepositoryV3Response | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3RepositoryV3ListEnveloped = {
	data?: Array<DbtcloudV3RepositoryV3Response> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3RepositoryV3Response = {
	id?: number | null;
	/** The account the repo is associated with */
	account_id?: number | null;
	/** The project the repo is associated with */
	project_id?: number | null;
	/** (Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'. */
	full_name?: string | null;
	/** The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work. * `ado` - ado * `github` - github * `managed` - managed * `gitlab` - gitlab * `manual_config` - manual_config */
	remote_backend?: DbtcloudV3RemoteBackendEnum | null;
	/** The strategy to use when cloning the repo * `azure_active_directory_app` - azure_active_directory_app * `deploy_key` - deploy_key * `deploy_token` - deploy_token * `github_app` - github_app * `git_token` - git_token */
	git_clone_strategy?: DbtcloudV3GitCloneStrategyEnum | null;
	deploy_key_id?: number | null;
	repository_credentials_id?: number | null;
	github_installation_id?: number | null;
	github_webhook_id?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	private_link_endpoint_id?: string | null;
	git_provider_id?: number | null;
	github_repo?: string | null;
	name?: string | null;
	web_url?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	deploy_key?: DbtcloudV3DeployKey | null;
	git_provider?: DbtcloudJsonValue | null;
	gitlab?: DbtcloudV3RepositoryGitlab | null;
	/** Whether the repository is using a private link endpoint */
	is_private_link_enabled?: boolean | null;
};

export type DbtcloudV3ResponseData = {
	message?: string | null;
	new_var_ids?: Array<number> | null;
	/** This field will detail specific failures within a single environment variable you are attempting to create. */
	failures?: DbtcloudJsonValue | null;
};

export type DbtcloudV3ResponseStatus = {
	/** HTTP status code */
	code?: number | null;
	/** Whether the request was successful or not */
	is_success?: boolean | null;
	/** End-user friendly success or error message */
	user_message?: string | null;
	/** Developer friendly success or error message */
	developer_message?: string | null;
};

export type DbtcloudV3SCIMConfig = {
	enabled?: boolean | null;
	manual_updates_allowed?: boolean | null;
	scim_controlled_license_type?: boolean | null;
};

export type DbtcloudV3SCIMList = {
	/** The SCIM schema of the response */
	schemas?: Array<string> | null;
	/** The total number of results */
	totalResults?: number | null;
	/** The start index of the results */
	startIndex?: number | null;
	/** The number of results per page */
	itemsPerPage?: number | null;
	/** The list of resources */
	Resources?: Array<DbtcloudJsonValue> | null;
};

export type DbtcloudV3SCIMResourceType = {
	/** The SCIM schema of the resource type */
	schemas?: Array<string> | null;
	/** The ID of the resource type */
	id?: string | null;
	/** The name of the resource type */
	name?: string | null;
	/** The endpoint to access the resource type */
	endpoint?: string | null;
	/** The description of the resource type */
	description?: string | null;
	/** The schema of the resource type */
	schema?: string | null;
	/** The extension schemas supported by the resource type */
	schemaExtensions?: Array<DbtcloudV3SCIMSchemaExtension> | null;
	/** The metadata of the resource type */
	meta?: DbtcloudV3MetaComponent | null;
};

export type DbtcloudV3SCIMSchemaExtension = {
	/** The URI of an extension schema supported by the resource type */
	schema?: string | null;
	/** Whether the extension schema is required for the resource type */
	required?: boolean | null;
};

export type DbtcloudV3SCIMToken = {
	id?: number | null;
	name?: string | null;
	created_at?: string | null;
	last_used?: string | null;
};

export type DbtcloudV3SalesforceConnection = {
	login_url?: string | null;
	database?: string | null;
	data_transform_run_timeout?: number | null;
	auth_type?: DbtcloudV3schemasAdaptersSalesforceConnectionSchemaAuthType | null;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number | null;
};

export type DbtcloudV3Schema = {
	/** The field order for display in the UI */
	field_order?: Array<string> | null;
	/** Specification of how certain fields should be grouped */
	field_groups?: Array<DbtcloudV3FieldGroup> | null;
};

/** * `semantic_layer_credentials` - semantic_layer_credentials */
export type DbtcloudV3SchemaTypeEnum = string;

export type DbtcloudV3ScopeEnum = string;

export type DbtcloudV3SelectionEnum = string;

export type DbtcloudV3SemanticLayerCredentialsListEnveloped = {
	data?: Array<DbtcloudV3SemanticLayerCredentialsResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3SemanticLayerCredentialsResponse = {
	id?: number | null;
	/** The account the credentials are associated with */
	account_id?: number | null;
	/** The project the credentials are associated with */
	project_id?: number | null;
	/** The adapter version. Should match the associated project's adapter version. * `apache_spark_v0` - apache_spark_v0 * `databricks_spark_v0` - databricks_spark_v0 * `databricks_v0` - databricks_v0 * `trino_v0` - trino_v0 * `snowflake_v0` - snowflake_v0 * `bigquery_v0` - bigquery_v0 * `bigquery_v1`… */
	adapter_version?: DbtcloudV3AdapterVersionEnum | null;
	/** The adapter schema type. Always is 'semantic_layer_credentials' * `semantic_layer_credentials` - semantic_layer_credentials */
	schema_type?: DbtcloudV3SchemaTypeEnum | null;
	/** The user-facing name to identify these credentials. */
	name?: string | null;
	/** Key/val pairs of creds values. When returned via API, encrypted values will be excluded. */
	values?: DbtcloudJsonValue | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	service_tokens?: Array<DbtcloudV3ServiceTokenLite> | null;
};

export type DbtcloudV3ServiceToken = {
	id?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	/** The account the service token is associated with */
	account_id?: number | null;
	/** The unique identifier for the service token */
	uid?: string | null;
	/** The name of the service token */
	name?: string | null;
	/** The liveness state of the service token. A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** The permissions to be assigned to the service token */
	permission_grants?: Array<DbtcloudV3ServiceTokenPermissionGrant> | null;
	/** The time the service token was last used */
	last_used?: string | null;
	/** When the token stops authenticating. Null means it never expires. */
	expires_at?: string | null;
	/** The semantic layer credentials associated with the service token */
	semantic_layer_credentials?: Array<Record<string, DbtcloudJsonValue>> | null;
	/** Deprecated. Use the metadata_only permission set instead. */
	metadata_only?: boolean | null;
	webhooks_only?: boolean | null;
	/** The service principal the token acts as, if any. */
	service_principal_id?: number | null;
	is_expired?: boolean | null;
};

export type DbtcloudV3ServiceTokenListEnveloped = {
	data?: Array<DbtcloudV3ServiceTokenResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3ServiceTokenLite = {
	id?: number | null;
	account_id?: number | null;
	uid?: string | null;
	name?: string | null;
};

export type DbtcloudV3ServiceTokenPermission = {
	account_id?: number | null;
	service_token_id?: number | null;
	project_id?: number | null;
	all_projects?: boolean | null;
	permission_set?: DbtcloudV3PermissionSetEnum | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI. */
	writable_environment_categories?: Array<string> | null;
};

export type DbtcloudV3ServiceTokenPermissionGrant = {
	permission_set?: DbtcloudV3PredefinedPermissionSet | null;
	/** The project to which the permissions are scoped. If none, then the permissions apply to all projects. */
	project_id?: number | null;
	/** Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI. */
	writable_environment_categories?: Array<string> | null;
};

export type DbtcloudV3ServiceTokenPermissionListEnveloped = {
	data?: Array<DbtcloudV3ServiceTokenPermissionResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3ServiceTokenPermissionResponse = {
	id?: number | null;
	account_id?: number | null;
	service_token_id?: number | null;
	project_id?: number | null;
	all_projects?: boolean | null;
	permission_set?: DbtcloudV3PermissionSetEnum | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	/** Environment types the permission set can write to. Allowed values: development, other, staging, production, all. `other` is shown as General in the dbt UI. */
	writable_environment_categories?: Array<string> | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export type DbtcloudV3ServiceTokenResponse = {
	id?: number | null;
	account_id?: number | null;
	uid?: string | null;
	name?: string | null;
	token?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	token_string?: string | null;
	last_used?: string | null;
	last_identify?: string | null;
	user_id?: number | null;
	user?: DbtcloudV3User | null;
	type?: DbtcloudV3Type34eEnum | null;
	expires_at?: string | null;
	metadata_only?: boolean | null;
	webhooks_only?: boolean | null;
	created_at?: string | null;
	updated_at?: string | null;
	service_token_permissions?: Array<DbtcloudV3ServiceTokenPermission> | null;
};

/** An enumeration. */
export type DbtcloudV3ServiceTokenType = number;

export type DbtcloudV3SnowflakeConnection = {
	account?: string | null;
	database?: string | null;
	warehouse?: string | null;
	client_session_keep_alive?: boolean | null;
	role?: string | null;
	allow_sso?: boolean | null;
	oauth_client_id?: string | null;
	oauth_client_secret?: string | null;
};

export type DbtcloudV3SnowflakeCredentials = {
	account_id?: number | null;
	project_id?: number | null;
	type?: DbtcloudV3ConnectionTypeEnum | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	threads?: number | null;
	auth_type?: DbtcloudV3SnowflakeCredentialsAuthTypeEnum | null;
	schema?: string | null;
	user?: string | null;
	target_name?: string | null;
	role?: string | null;
	database?: string | null;
	warehouse?: string | null;
	_refresh_token?: string | null;
	/** The version of the adapter used to create this connection. Can use instead of adapter_id. * `apache_spark_v0` - apache_spark_v0 * `databricks_spark_v0` - databricks_spark_v0 * `databricks_v0` - databricks_v0 * `trino_v0` - trino_v0 * `snowflake_v0` - snowflake_v0 * `bigquery_v0` - bigquery_v0 *… */
	adapter_version?: DbtcloudV3AdapterVersionEnum | null;
};

/** * `password` - PASSWORD * `keypair` - KEYPAIR * `sso` - SSO * `external_oauth` - EXTERNAL_OAUTH */
export type DbtcloudV3SnowflakeCredentialsAuthTypeEnum = string;

export type DbtcloudV3Status = {
	code?: number | null;
	is_success?: boolean | null;
	user_message?: string | null;
	developer_message?: string | null;
};

export type DbtcloudV3StatusEnum = string;

export type DbtcloudV3StopReasonEnum = string;

export type DbtcloudV3Subscription = {
	id?: string | null;
	/** Webhook name */
	name?: string | null;
	/** Webhook description */
	description?: string | null;
	/** Event types that trigger this webhook. Must not be empty. */
	event_types?: Array<DbtcloudJsonValue> | null;
	/** Job IDs that trigger this webhook. Leave empty to trigger for all jobs. */
	job_ids?: Array<number> | null;
	/** Endpoint where events are sent */
	client_url?: string | null;
	/** Whether or not this Webhook is currently active */
	active?: boolean | null;
	/** The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched. */
	http_status_code?: string | null;
	/** Timestamp of when the webhook was last dispatched. */
	dispatched_at?: string | null;
	/** Reason for deactivation */
	deactivate_reason?: string | null;
	account_id?: number | null;
	account_identifier?: string | null;
};

export type DbtcloudV3SubscriptionResponseEnvelope = {
	data?: DbtcloudV3Subscription | null;
	status?: DbtcloudV3WebhookResponseStatus | null;
};

export type DbtcloudV3SynapseConnection = {
	host?: string | null;
	database?: string | null;
	driver?: string | null;
	port?: number | null;
	retries?: number | null;
	login_timeout?: number | null;
	query_timeout?: number | null;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number | null;
};

export type DbtcloudV3TargetCapabilityResource = {
	/** Supported migration target. Currently only latest is offered. */
	target?: string | null;
	display_name?: string | null;
	can_enable?: boolean | null;
	/** Why enabling is blocked: insufficient_permissions or no_legacy_workloads. */
	blocked_reason?: string | null;
};

export type DbtcloudV3TeradataConnection = {
	port?: string | null;
	tmode?: string | null;
	host?: string | null;
	retries?: number | null;
	request_timeout?: number | null;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number | null;
};

export type DbtcloudV3TestSubscriptionResponseData = {
	event_id?: string | null;
};

export type DbtcloudV3TestSubscriptionResponseEnvelope = {
	data?: DbtcloudV3TestSubscriptionResponseData | null;
	status?: DbtcloudV3WebhookResponseStatus | null;
};

export type DbtcloudV3TrinoConnection = {
	host?: string | null;
	method?: string | null;
	port?: number | null;
	/** Deprecated, use connection_details.adapter_version */
	adapter_id?: number | null;
};

/** * `0` - DEFAULT * `1` - HYBRID */
export type DbtcloudV3Type24eEnum = number;

/** * `1` - CLOUD_CLI * `2` - GENERAL * `3` - NATIVE_APP_USER_LINK * `4` - SCIM */
export type DbtcloudV3Type34eEnum = number;

/** * `development` - DEVELOPMENT * `deployment` - DEPLOYMENT */
export type DbtcloudV3Type76eEnum = string;

export type DbtcloudV3UnavailableReasonEnum = string;

export type DbtcloudV3UpdateSubscriptionResponseEnvelope = {
	data?: DbtcloudV3Subscription | null;
	status?: DbtcloudV3WebhookResponseStatus | null;
};

export type DbtcloudV3User = {
	first_name?: string | null;
	last_name?: string | null;
};

export type DbtcloudV3UserCredentialsEnveloped = {
	data?: DbtcloudV3UserCredentialsResponse | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3UserCredentialsListEnveloped = {
	data?: Array<DbtcloudV3UserCredentialsResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

export type DbtcloudV3UserCredentialsResponse = {
	id?: number | null;
	/** The account the user credentials are associated with */
	account_id?: number | null;
	/** The user the user credentials are associated with */
	user_id?: number | null;
	/** The project the user credentials are associated with */
	project_id?: number | null;
	/** The credentials the user is associated with */
	credentials_id?: number | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	credentials?: DbtcloudV3PostgresCredentials | null;
	project?: DbtcloudV3Project | null;
};

/** Base class for all request payloads. It is expected that each endpoint extends this class to define its own payload format */
export type DbtcloudV3UserEmailComponent = {
	/** The email address of the user */
	value?: string | null;
	/** Whether the email address is the primary email address of the user */
	primary?: boolean | null;
	/** The type of the email address */
	type?: string | null;
};

export type DbtcloudV3UserGroupComponent = {
	/** The ID of the group */
	id?: string | null;
	/** The external ID of the group */
	externalId?: string | null;
	/** The display name of the group */
	displayName?: string | null;
	/** The members of the group */
	members?: Array<DbtcloudV3GroupMemberComponent> | null;
	/** The metadata of the group */
	meta?: DbtcloudV3MetaComponent | null;
	schemas?: Array<DbtcloudJsonValue> | null;
	/** The ID of the group */
	value?: string | null;
	/** The display name of the group */
	display?: string | null;
};

export type DbtcloudV3UserLicense = {
	/** The type of license, e.g. `developer` or `read_only` */
	license_type?: string | null;
	/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
	state?: number | null;
};

export type DbtcloudV3UserListEnveloped = {
	data?: Array<DbtcloudV3UserResponse> | null;
	extra?: DbtcloudV3Extra | null;
	status?: DbtcloudV3ResponseStatus | null;
};

/** Base class for all request payloads. It is expected that each endpoint extends this class to define its own payload format */
export type DbtcloudV3UserNameComponent = {
	/** The given name of the user */
	givenName?: string | null;
	/** The family name of the user */
	familyName?: string | null;
};

export type DbtcloudV3UserResponse = {
	id?: number | null;
	first_name?: string | null;
	last_name?: string | null;
	email?: string | null;
	apitoken_last_used?: string | null;
	azure_active_directory_connected?: boolean | null;
	azure_active_directory_token_retrieval_failure?: boolean | null;
	azure_active_directory_username?: string | null;
	email_connected?: boolean | null;
	email_verified?: boolean | null;
	enterprise_connected?: boolean | null;
	enterprise_authentication_method?: string | null;
	github_connected?: boolean | null;
	github_username?: string | null;
	gitlab_connected?: boolean | null;
	gitlab_username?: string | null;
	is_active?: boolean | null;
	is_staff?: boolean | null;
	last_login?: string | null;
	show_existing_user_email_verification?: boolean | null;
	sso_only_user?: boolean | null;
	github_token_retrieval_failure?: boolean | null;
	gitlab_token_retrieval_failure?: boolean | null;
	created_at?: string | null;
	permissions?: Array<DbtcloudV3UserLicense> | null;
	auth_provider_infos?: DbtcloudJsonValue | null;
	licenses?: DbtcloudJsonValue | null;
};

export type DbtcloudV3UserSCIM = {
	/** The unique identifier for the user */
	id?: string | null;
	/** The external ID of the user (user's scim id) */
	externalId?: string | null;
	/** The username for the user which is their email address */
	userName?: string | null;
	/** Whether the user is active */
	active?: boolean | null;
	/** The schemas supported by the SCIM provider */
	schemas?: Array<string> | null;
	/** The user's name components */
	name?: DbtcloudV3UserNameComponent | null;
	/** The user's email addresses */
	emails?: Array<DbtcloudV3UserEmailComponent> | null;
	/** The groups the user belongs to */
	groups?: Array<DbtcloudV3UserGroupComponent> | null;
	/** The metadata for the user */
	meta?: DbtcloudV3MetaComponent | null;
	/** Custom attributes for the user. This is where licenseType will be stored */
	'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User'?: DbtcloudV3CustomAttributesComponent | null;
};

/** Base class for all URL request parameters. It is expected that each endpoint extends this class to define its own parameters format */
export type DbtcloudV3V3RequestParams = Record<string, DbtcloudJsonValue>;

export type DbtcloudV3V3ResponseExtraData = {
	filters?: DbtcloudV3V3RequestParams | null;
	order_by?: (string | Array<string>) | null;
	pagination?: DbtcloudV3V3ResponsePagination | null;
};

export type DbtcloudV3V3ResponsePagination = {
	count?: number | null;
	total_count?: number | null;
};

export type DbtcloudV3VersionGroupEnum = string;

export type DbtcloudV3WatchSelectionItem = {
	identifier?: string | null;
	name?: string | null;
	type?: DbtcloudV3WatchSelectionType | null;
	watching?: boolean | null;
};

/** An enumeration. */
export type DbtcloudV3WatchSelectionType = string;

export type DbtcloudV3WebhookResponseStatus = {
	code?: number | null;
};

/** An enumeration. */
export type DbtcloudV3schemasAdaptersBigqueryV0ConnectionSchemaPriority =
	string;

/** An enumeration. */
export type DbtcloudV3schemasAdaptersBigqueryV1ConnectionSchemaPriority =
	string;

/** An enumeration. */
export type DbtcloudV3schemasAdaptersSalesforceConnectionSchemaAuthType =
	string;

export type DbtcloudOperationInputs = {
	'accounts.get': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'accounts.list': {
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'accounts.patch': {
		account_id: number;
		/** The name of the account */
		name: string;
		/** The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type. * `developer` - DEVELOPER * `read_only`… */
		default_license_type: DbtcloudV2DefaultLicenseTypeEnumInput;
		/** (Deprecated) */
		docs_job_id?: number;
		/** (Deprecated) */
		freshness_job_id?: number;
	};
	'accounts.update': {
		account_id: number;
		/** The name of the account */
		name: string;
		/** The license type assigned to new users provisioned onto this account when no other license type is determined (e.g. no SSO group mapping, SCIM payload, or existing invite). Analyst and IT can only be set when the account's plan includes that license type. * `developer` - DEVELOPER * `read_only`… */
		default_license_type: DbtcloudV2DefaultLicenseTypeEnumInput;
		/** (Deprecated) */
		docs_job_id?: number;
		/** (Deprecated) */
		freshness_job_id?: number;
	};
	'adapters.create': {
		account_id: number;
		project_id: number;
		created_by_id?: number;
		created_by_service_token_id?: number;
		adapter_version: DbtcloudV3AdapterVersionEnumInput;
		metadata_json: DbtcloudJsonValue;
	};
	'adapters.delete': {
		account_id: number;
		id: number;
		project_id: number;
	};
	'adapters.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
	};
	'adapters.getSchema': {
		/** The adapter to fetch the schema for */
		adapter_version:
			| 'apache_spark_v0'
			| 'athena_v0'
			| 'bigquery_v0'
			| 'bigquery_v1'
			| 'clickhouse_v0'
			| 'databricks_spark_v0'
			| 'databricks_v0'
			| 'fabric_v0'
			| 'postgres_v0'
			| 'redshift_v0'
			| 'salesforce_v0'
			| 'snowflake_v0'
			| 'synapse_v0'
			| 'teradata_v0'
			| 'trino_v0';
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'adapters.update': {
		account_id: number;
		id: number;
		project_id: number;
		created_by_id?: number;
		created_by_service_token_id?: number;
		adapter_version: DbtcloudV3AdapterVersionEnumInput;
		metadata_json: DbtcloudJsonValue;
	};
	'analyticsCredentials.create': {
		account_id: number;
		/** The Connection ID */
		connection_id: number;
		/** The adapter-specific configuration for the credentials */
		config?: Record<string, DbtcloudJsonValue>;
	};
	'analyticsCredentials.delete': {
		account_id: number;
		id: number;
	};
	'analyticsCredentials.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'analyticsCredentials.list': {
		account_id: number;
		adapter_version?: string;
		connection_id?: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'analyticsCredentials.update': {
		account_id: number;
		id: number;
		/** The adapter-specific configuration for the credentials */
		config?: Record<string, DbtcloudJsonValue>;
	};
	'auditLogs.createExport': {
		account_id: number;
	};
	'auditLogs.downloadCsv': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'auditLogs.getExportDownload': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		job_identifier: string;
	};
	'auditLogs.getExportStatus': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'auditLogs.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'connections.create': {
		account_id: number;
		/** The maximum number of items to return. */
		limit?: number;
		/** The number of items to skip before starting to collect the result set. */
		offset?: number;
		/** The name of the connection */
		name: string;
		/** Identifies the warehouse and version of its adapter. Please note that Clickhouse is in private beta; to request access, contact your account representative. */
		adapter_version: DbtcloudV3DbtAdapterVersionInput;
		private_link_endpoint_id?: string;
		is_ssh_tunnel_enabled?: boolean;
		oauth_configuration_id?: number;
		/** The adapter-specific configuration for the connection */
		config:
			| DbtcloudV3SnowflakeConnectionInput
			| DbtcloudV3PostgresConnectionInput
			| DbtcloudV3RedshiftConnectionInput
			| DbtcloudV3BigqueryConnectionInput
			| DbtcloudV3BigqueryConnectionV1Input
			| DbtcloudV3ClickHouseConnectionInput
			| DbtcloudV3DatabricksConnectionInput
			| DbtcloudV3DatabricksSparkConnectionInput
			| DbtcloudV3TrinoConnectionInput
			| DbtcloudV3FabricConnectionInput
			| DbtcloudV3SynapseConnectionInput
			| DbtcloudV3ApacheSparkConnectionInput
			| DbtcloudV3AthenaConnectionInput
			| DbtcloudV3SalesforceConnectionInput
			| DbtcloudV3TeradataConnectionInput;
	};
	'connections.delete': {
		account_id: number;
		id: number;
	};
	'connections.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'connections.list': {
		account_id: number;
		/** The adapter to fetch the connections for. Please note that Clickhouse is in private beta; to request access, contact your account representative. */
		adapter_version?:
			| 'apache_spark_v0'
			| 'athena_v0'
			| 'bigquery_v0'
			| 'bigquery_v1'
			| 'clickhouse_v0'
			| 'databricks_spark_v0'
			| 'databricks_v0'
			| 'fabric_v0'
			| 'postgres_v0'
			| 'redshift_v0'
			| 'salesforce_v0'
			| 'snowflake_v0'
			| 'synapse_v0'
			| 'teradata_v0'
			| 'trino_v0';
		/** Connections with analytics credentials */
		has_analytics_credentials?: boolean;
		/** Connections with catalog ingestion enabled */
		has_catalog_ingestion_enabled?: boolean;
		/** Connections with cost insights enabled */
		has_cost_insights_enabled?: boolean;
		/** Connections with cost management enabled */
		has_cost_management_enabled?: boolean;
		/** Connections with platform metadata credentials */
		has_platform_metadata_credentials?: boolean;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		/** The maximum number of items to return. */
		limit?: number;
		/** Connection's name, case-insensitive */
		name__icontains?: string;
		/** The number of items to skip before starting to collect the result set. */
		offset?: number;
		/** Filter by private endpoint ID */
		private_endpoint_id?: string;
	};
	'connections.update': {
		account_id: number;
		id: number;
		/** The name of the connection */
		name?: string;
		private_link_endpoint_id?: string;
		is_ssh_tunnel_enabled?: boolean;
		oauth_configuration_id?: number;
		/** The adapter-specific configuration for the connection */
		config?:
			| DbtcloudV3OptionalSnowflakeConnectionInput
			| DbtcloudV3OptionalPostgresConnectionInput
			| DbtcloudV3OptionalRedshiftConnectionInput
			| DbtcloudV3OptionalBigqueryConnectionInput
			| DbtcloudV3OptionalBigqueryConnectionV1Input
			| DbtcloudV3OptionalClickHouseConnectionInput
			| DbtcloudV3OptionalDatabricksConnectionInput
			| DbtcloudV3OptionalDatabricksSparkConnectionInput
			| DbtcloudV3OptionalTrinoConnectionInput
			| DbtcloudV3OptionalFabricConnectionInput
			| DbtcloudV3OptionalSynapseConnectionInput
			| DbtcloudV3OptionalApacheSparkConnectionInput
			| DbtcloudV3OptionalAthenaConnectionInput
			| DbtcloudV3OptionalSalesforceConnectionInput
			| DbtcloudV3OptionalTeradataConnectionInput;
	};
	'credentials.create': {
		account_id: number;
		project_id: number;
		type: DbtcloudV3ConnectionTypeEnumInput;
		/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
		state: number;
		threads: number;
		username?: string;
		default_schema?: string;
		target_name: string;
		password?: string;
		adapter_version?: DbtcloudV3AdapterVersionEnumInput;
		auth_type?:
			| DbtcloudV3RedshiftCredentialsAuthTypeEnumInput
			| DbtcloudV3SnowflakeCredentialsAuthTypeEnumInput;
		schema?: string;
		user?: string;
		role?: string;
		database?: string;
		warehouse?: string;
		_refresh_token?: string;
		private_key?: string;
		private_key_passphrase?: string;
		adapter_id?: number;
		credential_details?: DbtcloudV3EncryptedJSONValueRequestInput;
	};
	'credentials.delete': {
		account_id: number;
		id: number;
		project_id: number;
	};
	'credentials.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
	};
	'credentials.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
	};
	'credentials.replace': {
		account_id: number;
		id: number;
		project_id: number;
		type: DbtcloudV3ConnectionTypeEnumInput;
		/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
		state: number;
		threads: number;
		username?: string;
		default_schema?: string;
		target_name: string;
		password?: string;
		adapter_version?: DbtcloudV3AdapterVersionEnumInput;
		auth_type?:
			| DbtcloudV3RedshiftCredentialsAuthTypeEnumInput
			| DbtcloudV3SnowflakeCredentialsAuthTypeEnumInput;
		schema?: string;
		user?: string;
		role?: string;
		database?: string;
		warehouse?: string;
		_refresh_token?: string;
		private_key?: string;
		private_key_passphrase?: string;
		adapter_id?: number;
		credential_details?: DbtcloudV3EncryptedJSONValueRequestInput;
	};
	'credentials.update': {
		account_id: number;
		id: number;
		project_id: number;
		type: DbtcloudV3ConnectionTypeEnumInput;
		/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
		state: number;
		threads: number;
		username?: string;
		default_schema?: string;
		target_name: string;
		password?: string;
		adapter_version?: DbtcloudV3AdapterVersionEnumInput;
		auth_type?:
			| DbtcloudV3RedshiftCredentialsAuthTypeEnumInput
			| DbtcloudV3SnowflakeCredentialsAuthTypeEnumInput;
		schema?: string;
		user?: string;
		role?: string;
		database?: string;
		warehouse?: string;
		_refresh_token?: string;
		private_key?: string;
		private_key_passphrase?: string;
		adapter_id?: number;
		credential_details?: DbtcloudV3EncryptedJSONValueRequestInput;
	};
	'discovery.query': {
		/** The GraphQL query (no mutations). */
		query: string;
		/** Values for the variables the query declares. */
		variables?: Record<string, DbtcloudJsonValue>;
	};
	'environmentVariables.create': {
		account_id: number;
		project_id: number;
		name: string;
		type: DbtcloudV3CustomEnvironmentVariableTypeEnumInput;
		user_id?: number;
		environment_id?: number;
		job_definition_id?: number;
		raw_value?: string;
		display_value?: string;
	};
	'environmentVariables.createBulk': {
		account_id: number;
		project_id: number;
		env_var:
			| Array<DbtcloudV3CreateEnvironmentVariableValuesBodyInput>
			| DbtcloudV3CreateEnvironmentVariableValuesBodyInput;
	};
	'environmentVariables.delete': {
		account_id: number;
		id: number;
		project_id: number;
	};
	'environmentVariables.deleteBulk': {
		account_id: number;
		project_id: number;
	};
	'environmentVariables.listForEnvironments': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
	};
	'environmentVariables.listForJob': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		/** The ID of the job definition to retrieve environment variables for */
		job_definition_id: number;
		project_id: number;
	};
	'environmentVariables.listForUser': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
		/** The ID of the user to retrieve environment variables for */
		user_id: number;
	};
	'environmentVariables.update': {
		account_id: number;
		id: number;
		project_id: number;
		name: string;
		type: DbtcloudV3CustomEnvironmentVariableTypeEnumInput;
		user_id?: number;
		environment_id?: number;
		job_definition_id?: number;
		raw_value?: string;
		display_value?: string;
	};
	'environmentVariables.updateBulk': {
		account_id: number;
		project_id: number;
		env_vars: DbtcloudV3UpdateEnvironmentVariableValuesBodyInput;
	};
	'environments.clearSaoCache': {
		account_id: number;
		environment_id: number;
	};
	'environments.create': {
		account_id: number;
		project_id: number;
		/** The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null. */
		credentials_id?: number | null;
		/** The id of the associated connection. Must be included when updating an environment or the value will be reset to null. */
		connection_id?: number | null;
		extended_attributes_id?: number;
		/** The name of the environment */
		name: string;
		/** The default dbt Version to use for this environment */
		dbt_version: string;
		type: DbtcloudV3Type76eEnumInput;
		use_custom_branch: boolean;
		custom_branch?: string;
		supports_docs: boolean;
		deployment_type?: DbtcloudV3DeploymentTypeEnumInput;
		enable_model_query_history?: boolean;
		/** Turning this on for a deployment environment, on an account with dbt State, sets its jobs to inherit dbt State from the environment. Hybrid jobs, jobs that run a dbt version without dbt State, and jobs already using dbt State are unchanged. */
		enable_dbt_state?: boolean;
		enable_dbt_state_model_lock: boolean;
		/** The id of the primary profile for this environment */
		primary_profile_id?: number;
	};
	'environments.delete': {
		account_id: number;
		id: number;
		project_id: number;
	};
	'environments.get': {
		account_id: number;
		id: number;
		/** Related objects to include in the answer: `project`, `connection`, `credentials`, `repository`. */
		include_related?: Array<
			'project' | 'connection' | 'credentials' | 'repository'
		>;
		project_id: number;
	};
	'environments.list': {
		account_id: number;
		credentials_id?: number;
		dbt_version?: string;
		dbt_version__in?: Array<string>;
		deployment_type?: 'production' | 'staging';
		deployment_type__in?: Array<'production' | 'staging'>;
		id__gt?: number;
		/** Related objects to include in the answer: `project`, `connection`, `credentials`, `repository`. */
		include_related?: Array<
			'project' | 'connection' | 'credentials' | 'repository'
		>;
		limit?: number;
		name?: string;
		name__icontains?: string;
		offset?: number;
		/** Field to order results by. Prefix with '-' for descending order. */
		order_by?: string;
		pk?: number;
		pk__in?: Array<number>;
		project_id: number;
		project_id__in?: Array<number>;
		/** Filters by soft deletion state. <ul> <li> <strong>"active"</strong> / <strong>1</strong>: Only active resources </li> <li> <strong>"deleted"</strong> / <strong>2</strong>: Only deleted resources </li> <li> <strong>"all"</strong>: All resources </li> </ul> */
		state?: number | 'active' | 'deleted' | 'all';
		type?: string;
	};
	'environments.update': {
		account_id: number;
		id: number;
		project_id: number;
		/** The id of the associated credentials. Null for development environments. Must be included when updating a deployment environment or the value will be reset to null. */
		credentials_id?: number | null;
		/** The id of the associated connection. Must be included when updating an environment or the value will be reset to null. */
		connection_id?: number | null;
		extended_attributes_id?: number;
		/** The name of the environment */
		name: string;
		/** The default dbt Version to use for this environment */
		dbt_version: string;
		type: DbtcloudV3Type76eEnumInput;
		use_custom_branch: boolean;
		custom_branch?: string;
		supports_docs: boolean;
		deployment_type?: DbtcloudV3DeploymentTypeEnumInput;
		enable_model_query_history?: boolean;
		/** Turning this on for a deployment environment, on an account with dbt State, sets its jobs to inherit dbt State from the environment. Hybrid jobs, jobs that run a dbt version without dbt State, and jobs already using dbt State are unchanged. */
		enable_dbt_state?: boolean;
		enable_dbt_state_model_lock: boolean;
		/** The id of the primary profile for this environment */
		primary_profile_id?: number;
	};
	'extendedAttributes.create': {
		account_id: number;
		project_id: number;
		/** The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form. */
		extended_attributes: Record<string, DbtcloudJsonValue>;
	};
	'extendedAttributes.delete': {
		account_id: number;
		id: number;
		project_id: number;
	};
	'extendedAttributes.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
	};
	'extendedAttributes.update': {
		account_id: number;
		id: number;
		project_id: number;
		/** The key-value pairs to be stored as extended attributes. dbt guarantees to support extended attributes up to 4096 bytes in serialized JSON form. */
		extended_attributes: Record<string, DbtcloudJsonValue>;
	};
	'favoriteAssets.list': {
		account_id: number;
		/** The environment ID the favorited asset is associated with. Can be null for data warehouse assets. */
		environment_id?: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		/** The maximum number of items to return. */
		limit?: number;
		/** The number of items to skip before starting to collect the result set. */
		offset?: number;
		/** The project ID the favorited asset is associated with */
		project_id?: number;
		/** The user ID the favorited asset is associated with */
		user_id?: number;
	};
	'githubApplications.create': {
		account_id: number;
		github_base_url: string;
		app_id: number;
		client_id: string;
		private_key: string;
		client_secret: string;
		install_url?: string;
		private_link_endpoint_id?: string;
	};
	'githubApplications.delete': {
		account_id: number;
		id: number;
	};
	'githubApplications.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'githubApplications.list': {
		account_id: number;
		/** Filter by the GitHub App's ID */
		app_id?: number;
		/** Filter by the GitHub base URL */
		github_base_url?: string;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		/** Filter by the GitHub App install URL */
		install_url?: string;
	};
	'githubApplications.update': {
		account_id: number;
		id: number;
		/** The GitHub App's ID */
		app_id?: number;
		/** The base URL of the GitHub instance */
		github_base_url?: string;
		/** The URL used to install the GitHub App */
		install_url?: string;
		/** The OAuth client ID for the GitHub App */
		client_id?: string;
		/** The OAuth client secret for the GitHub App */
		client_secret?: string;
		/** The private key for the GitHub App */
		private_key?: string;
		/** The PrivateLink endpoint used to reach a GitHub Enterprise Server; null unlinks it */
		private_link_endpoint_id?: string;
	};
	'groups.assignPermissions': {
		account_id: number;
		group_id: number;
		permissions: DbtcloudV3GroupPermissionListRequestInput;
	};
	'groups.assignUser': {
		account_id: number;
		user_id: number;
		desired_group_ids?: Array<number>;
		add_group_ids?: Array<number>;
		remove_group_ids?: Array<number>;
	};
	'groups.create': {
		account_id: number;
		name: string;
		assign_by_default?: boolean;
		sso_mapping_groups?: Array<string>;
		/** Read-only, ignored. */
		id?: number;
		/** Read-only, ignored. */
		created_at?: string;
		/** Read-only, ignored. */
		updated_at?: string;
		/** Read-only, ignored. */
		group_permissions?: Array<Record<string, DbtcloudJsonValue>>;
		/** Read-only, ignored. */
		member_count?: number;
		/** Read-only, ignored. */
		scim_managed?: boolean;
	};
	'groups.get': {
		account_id: number;
		id: number;
		/** Related objects to include in the answer: `group_permissions`. */
		include_related?: Array<'group_permissions'>;
	};
	'groups.list': {
		account_id: number;
		/** Related objects to include in the answer: `group_permissions`. */
		include_related?: Array<'group_permissions'>;
		limit?: number;
		name?: string;
		name__icontains?: string;
		offset?: number;
		/** Field to order results by. Prefix with '-' for descending order. */
		order_by?: string;
		pk?: number;
		pk__in?: Array<number>;
		/** Filters by soft deletion state. <ul> <li> <strong>"active"</strong> / <strong>1</strong>: Only active resources </li> <li> <strong>"deleted"</strong> / <strong>2</strong>: Only deleted resources </li> <li> <strong>"all"</strong>: All resources </li> </ul> */
		state?: number | 'active' | 'deleted' | 'all';
	};
	'groups.update': {
		account_id: number;
		id: number;
		name: string;
		/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
		state: number;
		assign_by_default: boolean;
		sso_mapping_groups?: Array<string>;
	};
	'invites.create': {
		account_id: number;
		id?: number;
		email_addresses: Array<string>;
		license_type: DbtcloudV3LicenseTypeEnumInput;
		group_ids?: Array<number>;
	};
	'invites.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'invites.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'ipRestrictions.create': {
		account_id: number;
		name: string;
		/** 1 allows the ranges, 2 denies them. */
		type: DbtcloudV3IPRestrictionTypeInput;
		description?: string;
		rule_set_enabled?: boolean;
		cidrs?: Array<DbtcloudV3IPRestrictionCidrBodyInput>;
		/** Read-only, ignored. */
		ip_restriction_rule_set_id?: number;
		/** Read-only, ignored. */
		created_by_id?: number;
		/** Read-only, ignored. */
		enabled_for_service_tokens?: boolean;
	};
	'ipRestrictions.delete': {
		account_id: number;
		id: number;
	};
	'ipRestrictions.enable': {
		account_id: number;
		enabled: boolean;
	};
	'ipRestrictions.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'ipRestrictions.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'ipRestrictions.update': {
		account_id: number;
		id: number;
		name: string;
		/** 1 allows the ranges, 2 denies them. */
		type: DbtcloudV3IPRestrictionTypeInput;
		description?: string;
		rule_set_enabled?: boolean;
		cidrs?: Array<DbtcloudV3IPRestrictionCidrBodyInput>;
		/** Read-only, ignored. */
		ip_restriction_rule_set_id?: number;
		/** Read-only, ignored. */
		created_by_id?: number;
		/** Read-only, ignored. */
		enabled_for_service_tokens?: boolean;
	};
	'ipRestrictions.validateClientIp': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'ipRestrictions.validateClientIpWithout': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		rule_id: number;
	};
	'jobs.create': {
		account_id: number;
		project_id: number;
		environment_id: number;
		/** The name of the job */
		name: string;
		/** When set, overrides the dbt_version specified in the Job's Environment */
		dbt_version?: string;
		deferring_environment_id?: number;
		deferring_job_definition_id?: number;
		description?: string;
		/** A list of dbt commands to run. Omit it on update to keep the stored commands. */
		execute_steps?: Array<string>;
		execution: DbtcloudV2JobDefinitionExecutionRequestInput;
		/** When true, `dbt docs generate` will be run at the end of all runs for this Job */
		generate_docs: boolean;
		job_type?: DbtcloudV2JobTypeEnumInput;
		lifecycle_webhooks: boolean;
		run_compare_changes: boolean;
		/** dbt syntax flags to be used for compare changes */
		compare_changes_flags?: string;
		run_generate_sources: boolean;
		run_lint: boolean;
		errors_on_lint_failure: boolean;
		/** Cost optimization features to turn on for this job: `state_aware_orchestration` (Enable orchestration that adapts to state changes (Private beta, requires fusion)); `efficient_testing` (Aggregate generic tests into a single query and reuse redundant tests (Private beta, requires fusion));… */
		cost_optimization_features?: Array<
			| 'state_aware_orchestration'
			| 'efficient_testing'
			| 'dbt_state'
			| 'inherit_environment'
		>;
		settings: DbtcloudV2JobDefinitionSettingsRequestInput;
		triggers_on_draft_pr?: boolean;
		triggers: DbtcloudV2JobDefinitionTriggersRequestInput;
		schedule?: DbtcloudV2HumanReadableScheduleRequestInput;
		generate_sources?: boolean;
	};
	'jobs.delete': {
		account_id: number;
		id: number;
	};
	'jobs.get': {
		account_id: number;
		id: number;
		/** Related objects to include in the answer: `environment`, `custom_environment_variables`, `most_recent_run`, `most_recent_completed_run`, `fusion_readiness`. */
		include_related?: Array<
			| 'environment'
			| 'custom_environment_variables'
			| 'most_recent_run'
			| 'most_recent_completed_run'
			| 'fusion_readiness'
		>;
	};
	'jobs.getLatestArtifact': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		job_id: number;
		remainder: string;
	};
	'jobs.list': {
		account_id: number;
		dbt_version__in?: Array<string>;
		environment_id?: number;
		/** Related objects to include in the answer: `environment`, `custom_environment_variables`, `most_recent_run`, `most_recent_completed_run`, `fusion_readiness`. */
		include_related?: Array<
			| 'environment'
			| 'custom_environment_variables'
			| 'most_recent_run'
			| 'most_recent_completed_run'
			| 'fusion_readiness'
		>;
		/** Filters jobs by fusion readiness. When true, returns conformant or override-ready jobs. When false, returns non-ready jobs. */
		is_fusion_ready?: boolean;
		is_system?: boolean;
		limit?: number;
		name__icontains?: string;
		offset?: number;
		/** Field to order the results by. Use `-` to reverse the order. */
		order_by?: string;
		pk?: number;
		/** Filters to the given job IDs. Send the list as one array literal, for example <code>pk__in=[1,2,3]</code>. Repeated keys (<code>pk__in=1&pk__in=2</code>) are not read. Give at most 100 IDs, and request more in further calls. <code>limit</code> must be at least the number of IDs, and… */
		pk__in?: Array<number>;
		/** Filters the results to a specific Project */
		project_id?: number;
		project_id__in?: Array<number>;
		/** Filters by soft deletion state. <ul> <li> <strong>"active"</strong> / <strong>1</strong>: Only active resources </li> <li> <strong>"deleted"</strong> / <strong>2</strong>: Only deleted resources </li> <li> <strong>"all"</strong>: All resources </li> </ul> */
		state?: number | 'active' | 'deleted' | 'all';
		triggers_schedule?: boolean;
	};
	'jobs.listTimezones': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'jobs.rerun': {
		account_id: number;
		job_id: number;
	};
	'jobs.run': {
		account_id: number;
		job_id: number;
		/** A text description of the reason for running */
		cause: string;
		/** The git sha to checkout before running */
		git_sha?: string;
		/** The git branch to checkout before running */
		git_branch?: string;
		azure_pull_request_id?: number;
		github_pull_request_id?: number;
		gitlab_merge_request_id?: number;
		non_native_pull_request_id?: number;
		/** Overrides the destination schema in the configured target */
		schema_override?: string;
		/** Overrides the release track of dbt for this run. */
		dbt_version_override?:
			| 'fallback'
			| 'extended'
			| 'compatible'
			| 'latest'
			| 'fusion-fallback'
			| 'fusion-extended'
			| 'latest-fusion'
			| 'fusion-stable'
			| 'fusion-nightly';
		/** Overrides the number of threads used */
		threads_override?: number;
		/** Overrides the `target.name` context variable */
		target_name_override?: string;
		/** Overrides whether or not to generate docs */
		generate_docs_override?: boolean;
		/** Overrides the timeout in seconds */
		timeout_seconds_override?: number;
		/** Overrides the list of dbt commands */
		steps_override?: Array<string>;
	};
	'jobs.update': {
		account_id: number;
		id: number;
		project_id: number;
		environment_id: number;
		/** The name of the job */
		name: string;
		/** When set, overrides the dbt_version specified in the Job's Environment */
		dbt_version?: string;
		deferring_environment_id?: number;
		deferring_job_definition_id?: number;
		description?: string;
		/** A list of dbt commands to run. Omit it on update to keep the stored commands. */
		execute_steps?: Array<string>;
		execution: DbtcloudV2JobDefinitionExecutionRequestInput;
		/** When true, `dbt docs generate` will be run at the end of all runs for this Job */
		generate_docs: boolean;
		job_type?: DbtcloudV2JobTypeEnumInput;
		lifecycle_webhooks: boolean;
		run_compare_changes: boolean;
		/** dbt syntax flags to be used for compare changes */
		compare_changes_flags?: string;
		run_generate_sources: boolean;
		run_lint: boolean;
		errors_on_lint_failure: boolean;
		/** Cost optimization features to turn on for this job: `state_aware_orchestration` (Enable orchestration that adapts to state changes (Private beta, requires fusion)); `efficient_testing` (Aggregate generic tests into a single query and reuse redundant tests (Private beta, requires fusion));… */
		cost_optimization_features?: Array<
			| 'state_aware_orchestration'
			| 'efficient_testing'
			| 'dbt_state'
			| 'inherit_environment'
		>;
		settings: DbtcloudV2JobDefinitionSettingsRequestInput;
		triggers_on_draft_pr?: boolean;
		triggers: DbtcloudV2JobDefinitionTriggersRequestInput;
		schedule?: DbtcloudV2HumanReadableScheduleRequestInput;
		generate_sources?: boolean;
	};
	'licenseMaps.create': {
		account_id: number;
		license_type: DbtcloudV3LicenseTypeEnumInput;
		sso_license_mapping_groups?: Array<string>;
	};
	'licenseMaps.delete': {
		account_id: number;
		id: number;
	};
	'licenseMaps.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'licenseMaps.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		limit?: number;
		offset?: number;
		/** Field to order results by. Prefix with '-' for descending order. */
		order_by?: string;
		pk?: number;
		/** Filters by soft deletion state. <ul> <li> <strong>"active"</strong> / <strong>1</strong>: Only active resources </li> <li> <strong>"deleted"</strong> / <strong>2</strong>: Only deleted resources </li> <li> <strong>"all"</strong>: All resources </li> </ul> */
		state?: number | 'active' | 'deleted' | 'all';
	};
	'licenseMaps.update': {
		account_id: number;
		id: number;
		license_type: DbtcloudV3LicenseTypeEnumInput;
		sso_license_mapping_groups?: Array<string>;
	};
	'licenses.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'licenses.updatePermissions': {
		account_id: number;
		id: number;
		/** The type of license, e.g. `developer` or `read_only` */
		license_type: string;
		/** A value of 1 means this entity is active and a value of 2 means this entity is deleted */
		state: number;
	};
	'lineageIntegrations.create': {
		account_id: number;
		project_id: number;
		/** The name of the integration */
		name: DbtcloudV3LineageIntegrationTypeInput;
		/** The integration configuration for this type of integration */
		config?: DbtcloudV3LineageIntegrationConfigSchemaInput;
	};
	'lineageIntegrations.delete': {
		account_id: number;
		id: number;
		project_id: number;
	};
	'lineageIntegrations.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
	};
	'lineageIntegrations.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
	};
	'lineageIntegrations.listChildCollections': {
		account_id: number;
		collection_id: string;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
	};
	'lineageIntegrations.listCollections': {
		account_id: number;
		/** A subfolder in the collection */
		collection_id?: string;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
	};
	'lineageIntegrations.update': {
		account_id: number;
		id: number;
		project_id: number;
		/** The name of the integration */
		name?: DbtcloudV3LineageIntegrationTypeInput;
		/** The integration configuration for this type of integration */
		config?: DbtcloudV3OptionalLineageIntegrationConfigSchemaInput;
	};
	'lineageIntegrations.updateSelections': {
		account_id: number;
		id: number;
		project_id: number;
		/** Collections to start watching */
		to_add?: Array<DbtcloudV3WatchSelectionItemInput>;
		/** Identifiers of collections to stop watching */
		to_remove?: Array<string>;
	};
	'managedRepositories.create': {
		account_id: number;
		project_id: number;
		name: string;
	};
	'managedRepositories.download': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
		repository_id: number;
	};
	'migration.getEligibility': {
		account_id: number;
		/** Comma-separated distinct project IDs. One result per ID, in request order. */
		project_ids: Array<number>;
	};
	'migrationInventory.commitEnvironmentOverrides': {
		account_id: number;
		environment_ids?: Array<number>;
		all?: boolean | DbtcloudV3All597EnumInput | DbtcloudV3All61dEnumInput;
		view?: DbtcloudV3ViewEnumInput;
		project_id?: number;
		excluded_environment_ids?: Array<number>;
		cursor?: string;
	};
	'migrationInventory.disableEnvironmentOverrides': {
		account_id: number;
		environment_ids?: Array<number>;
		all?: boolean | DbtcloudV3All597EnumInput | DbtcloudV3All61dEnumInput;
		view?: DbtcloudV3ViewEnumInput;
		project_id?: number;
		excluded_environment_ids?: Array<number>;
		cursor?: string;
	};
	'migrationInventory.enableEnvironmentOverrides': {
		account_id: number;
		environment_ids?: Array<number>;
		all?: boolean | DbtcloudV3All597EnumInput | DbtcloudV3All61dEnumInput;
		view?: DbtcloudV3ViewEnumInput;
		project_id?: number;
		excluded_environment_ids?: Array<number>;
		cursor?: string;
		/** Explicit migration target; only latest is supported. */
		target_dbt_version: DbtcloudV3TargetDbtVersionEnumInput;
	};
	'migrationInventory.getSummary': {
		account_id: number;
		/** Comma-separated deselections for action counts only. */
		excluded_environment_ids?: Array<number>;
		/** Include advisory counts for applying overrides to all matching environments. */
		include_action_counts?: boolean;
		/** Restrict inventory to a readable project. */
		project_id?: number;
		/** Filter the worklist count; compliance always covers every readable resource in scope. */
		view?: 'all' | 'enabled';
	};
	'migrationInventory.listEnvironments': {
		account_id: number;
		/** Include environment run history and migration outcomes. */
		include_run_summary?: boolean;
		/** Include the same scoped summary as GET /summary/ in extra. */
		include_summary?: boolean;
		limit?: number;
		offset?: number;
		/** Restrict inventory to a readable project. */
		project_id?: number;
		/** Filter the worklist count; compliance always covers every readable resource in scope. */
		view?: 'all' | 'enabled';
	};
	'migrationInventory.listJobGroups': {
		account_id: number;
		compliant_limit?: number;
		compliant_offset?: number;
		environment_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		legacy_limit?: number;
		legacy_offset?: number;
	};
	'notifications.create': {
		account_id: number;
		/** For internal email notifications, the ID of the user to send notifications to. For all other notifications, the ID of the user who created the configuration. */
		user_id: number;
		/** The destination type. 1: Internal Email 2: Slack 3: Deprecated - do not use 4: External Email * `1` - EMAIL * `2` - SLACK * `3` - WEBHOOK * `4` - EXTERNAL_EMAIL * `5` - SLACK_V2 */
		type: DbtcloudV2TypeFe6EnumInput;
		/** The external email to send notifications to. Required for External Email types. */
		external_email?: string;
		/** The ID of the Slack channel to send notifications to. Required for Slack notification types. */
		slack_channel_id?: string;
		/** The name of the Slack channel to send notifications to. Required for Slack notification types. */
		slack_channel_name?: string;
		/** List of job IDs to send notifications for when the job is cancelled. */
		on_cancel: Array<number>;
		/** List of job IDs to send notifications for when the job fails. */
		on_failure: Array<number>;
		/** List of job IDs to send notifications for when the job succeeds. */
		on_success: Array<number>;
		/** List of job IDs to send notifications for when the job warns. */
		on_warning: Array<number>;
	};
	'notifications.delete': {
		account_id: number;
		id: number;
	};
	'notifications.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'notifications.list': {
		account_id: number;
		external_email?: string;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		limit?: number;
		offset?: number;
		/** Field to order results by. Prefix with '-' for descending order. */
		order_by?: string;
		pk?: number;
		slack_channel_id?: string;
		/** Filters by soft deletion state. <ul> <li> <strong>"active"</strong> / <strong>1</strong>: Only active resources </li> <li> <strong>"deleted"</strong> / <strong>2</strong>: Only deleted resources </li> <li> <strong>"all"</strong>: All resources </li> </ul> */
		state?: number | 'active' | 'deleted' | 'all';
		type?: 1 | 2 | 3 | 4 | 5;
		user_id?: number;
	};
	'notifications.unsubscribe': Record<string, never>;
	'notifications.update': {
		account_id: number;
		id: number;
		/** For internal email notifications, the ID of the user to send notifications to. For all other notifications, the ID of the user who created the configuration. */
		user_id: number;
		/** The destination type. 1: Internal Email 2: Slack 3: Deprecated - do not use 4: External Email * `1` - EMAIL * `2` - SLACK * `3` - WEBHOOK * `4` - EXTERNAL_EMAIL * `5` - SLACK_V2 */
		type: DbtcloudV2TypeFe6EnumInput;
		/** The external email to send notifications to. Required for External Email types. */
		external_email?: string;
		/** The ID of the Slack channel to send notifications to. Required for Slack notification types. */
		slack_channel_id?: string;
		/** The name of the Slack channel to send notifications to. Required for Slack notification types. */
		slack_channel_name?: string;
		/** List of job IDs to send notifications for when the job is cancelled. */
		on_cancel: Array<number>;
		/** List of job IDs to send notifications for when the job fails. */
		on_failure: Array<number>;
		/** List of job IDs to send notifications for when the job succeeds. */
		on_success: Array<number>;
		/** List of job IDs to send notifications for when the job warns. */
		on_warning: Array<number>;
	};
	'oauthConfigurations.create': {
		account_id: number;
		type: string;
		name?: string;
		extra_data?: DbtcloudV3EntraExtraDataRequestInput;
		client_id?: string;
		client_secret?: string;
		authorize_url?: string;
		token_url?: string;
		redirect_uri?: string;
	};
	'oauthConfigurations.delete': {
		account_id: number;
		id: number;
	};
	'oauthConfigurations.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'oauthConfigurations.list': {
		account_id: number;
		client_id?: string;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		limit?: number;
		offset?: number;
		/** Field to order results by. Prefix with '-' for descending order. */
		order_by?: string;
		pk?: number;
		/** Filters by soft deletion state. <ul> <li> <strong>"active"</strong> / <strong>1</strong>: Only active resources </li> <li> <strong>"deleted"</strong> / <strong>2</strong>: Only deleted resources </li> <li> <strong>"all"</strong>: All resources </li> </ul> */
		state?: number | 'active' | 'deleted' | 'all';
		type?: string;
	};
	'oauthConfigurations.update': {
		account_id: number;
		id: number;
		type: string;
		name?: string;
		extra_data?: DbtcloudV3EntraExtraDataRequestInput;
		client_id?: string;
		client_secret?: string;
		authorize_url?: string;
		token_url?: string;
		redirect_uri?: string;
	};
	'personalAccessTokens.create': {
		account_id: number;
		user_id: number;
		name: string;
		type?: DbtcloudV3CreateAccountScopedPATBodyTypeEnumInput;
		/** When the token stops authenticating, ISO 8601 with a timezone offset. Omit for no expiry. */
		expires_at?: string;
	};
	'personalAccessTokens.delete': {
		account_id: number;
		id: number;
		user_id: number;
	};
	'personalAccessTokens.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		user_id: number;
	};
	'personalAccessTokens.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		user_id: number;
	};
	'personalAccessTokens.rotate': {
		account_id: number;
		id: number;
		user_id: number;
		expires_at?: string;
	};
	'privateEndpoints.create': {
		account_id: number;
		/** The maximum number of items to return. */
		limit?: number;
		/** The number of items to skip before starting to collect the result set. */
		offset?: number;
	};
	'privateEndpoints.delete': {
		account_id: number;
		pl_endpoint_ksuid: string;
	};
	'privateEndpoints.get': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		pl_endpoint_ksuid: string;
	};
	'privateEndpoints.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		/** The maximum number of Private Endpoints to return. */
		limit?: number;
		/** The number of Private Endpoints to skip before starting to collect the result set. */
		offset?: number;
		/** Search term to filter endpoints by name or private_link_endpoint. */
		search?: string;
		/** The type of the Private Endpoint to filter by. */
		type?: string;
	};
	'privateEndpoints.update': {
		account_id: number;
		pl_endpoint_ksuid: string;
	};
	'profiles.create': {
		account_id: number;
		/** The maximum number of items to return. */
		limit?: number;
		/** The number of items to skip before starting to collect the result set. */
		offset?: number;
		project_id: number;
		/** Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores. */
		key: string;
		/** The ID of the connection */
		connection_id: number;
		/** The ID of the credentials */
		credentials_id: number;
		/** The ID of the extended attributes */
		extended_attributes_id?: number;
	};
	'profiles.delete': {
		account_id: number;
		id: number;
		project_id: number;
	};
	'profiles.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		project_id: number;
	};
	'profiles.list': {
		account_id: number;
		/** The ID of the connection for the profile */
		connection_id?: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		/** Filter profiles whose key contains this value, case-insensitive */
		key?: string;
		/** The maximum number of items to return. */
		limit?: number;
		/** The number of items to skip before starting to collect the result set. */
		offset?: number;
		/** A list of profile IDs to fetch */
		profile_ids?: DbtcloudJsonValue;
		project_id: number;
	};
	'profiles.update': {
		account_id: number;
		id: number;
		project_id: number;
		/** Unique name for the profile. The profile key must be unique per project and can only contain letters, numbers, dashes, and underscores. It must begin with a letter and end with a letter or number. It cannot contain consecutive dashes or underscores. */
		key?: string;
		/** The ID of the connection. Null is only accepted for a profile that has no connection; a profile's connection cannot be removed once set. */
		connection_id?: number;
		/** The ID of the credentials. Null is only accepted for a profile that has no credentials; credentials cannot be removed once set. */
		credentials_id?: number;
		/** The ID of the extended attributes. Set to null to unset. */
		extended_attributes_id?: number | null;
		/** Read-only, ignored. */
		pk?: number;
	};
	'projects.create': {
		account_id: number;
		/** The name of the project */
		name: string;
		/** The description of the project */
		description?: string;
		/** The active connection */
		connection_id?: number;
		/** The active repository */
		repository_id?: number;
		/** The active semantic layer configuration */
		semantic_layer_config_id?: number;
		/** The path in the associated repository where a dbt project can be found */
		dbt_project_subdirectory?: string;
		/** The job used for docs generation */
		docs_job_id?: number;
		/** The job used for source freshness generation */
		freshness_job_id?: number;
		/** The type of the project * `0` - DEFAULT * `1` - HYBRID */
		type: DbtcloudV3Type24eEnumInput;
	};
	'projects.delete': {
		account_id: number;
		id: number;
	};
	'projects.get': {
		account_id: number;
		id: number;
		/** Related objects to include in the answer: `repository`, `connection`, `group_permissions`, `docs_job`, `freshness_job`. */
		include_related?: Array<
			| 'repository'
			| 'connection'
			| 'group_permissions'
			| 'docs_job'
			| 'freshness_job'
		>;
	};
	'projects.list': {
		account_id: number;
		/** Related objects to include in the answer: `repository`, `connection`, `group_permissions`, `docs_job`, `freshness_job`. */
		include_related?: Array<
			| 'repository'
			| 'connection'
			| 'group_permissions'
			| 'docs_job'
			| 'freshness_job'
		>;
		limit?: number;
		name__icontains?: string;
		offset?: number;
		/** Field to order results by. Prefix with '-' for descending order. */
		order_by?: string;
		pk?: number;
		pk__gt?: number;
		pk__in?: Array<number>;
		/** Filters by soft deletion state. <ul> <li> <strong>"active"</strong> / <strong>1</strong>: Only active resources </li> <li> <strong>"deleted"</strong> / <strong>2</strong>: Only deleted resources </li> <li> <strong>"all"</strong>: All resources </li> </ul> */
		state?: number | 'active' | 'deleted' | 'all';
	};
	'projects.update': {
		account_id: number;
		id: number;
		/** The name of the project */
		name: string;
		/** The description of the project */
		description?: string;
		/** The active connection */
		connection_id?: number;
		/** The active repository */
		repository_id?: number;
		/** The active semantic layer configuration */
		semantic_layer_config_id?: number;
		/** The path in the associated repository where a dbt project can be found */
		dbt_project_subdirectory?: string;
		/** The job used for docs generation */
		docs_job_id?: number;
		/** The job used for source freshness generation */
		freshness_job_id?: number;
		/** The type of the project * `0` - DEFAULT * `1` - HYBRID */
		type: DbtcloudV3Type24eEnumInput;
	};
	'repositories.create': {
		account_id: number;
		project_id: number;
		/** (Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'. */
		full_name?: string;
		/** The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work. * `ado` - ado * `github` - github * `managed` - managed * `gitlab` - gitlab * `manual_config` - manual_config */
		remote_backend?: DbtcloudV3RemoteBackendEnumInput;
		/** The strategy to use when cloning the repo * `azure_active_directory_app` - azure_active_directory_app * `deploy_key` - deploy_key * `deploy_token` - deploy_token * `github_app` - github_app * `git_token` - git_token */
		git_clone_strategy?: DbtcloudV3GitCloneStrategyEnumInput;
		deploy_key_id?: number;
		repository_credentials_id?: number;
		github_installation_id?: number;
		github_webhook_id?: number;
		private_link_endpoint_id?: string;
		git_provider_id?: number;
	};
	'repositories.delete': {
		account_id: number;
		id: number;
		project_id: number;
	};
	'repositories.get': {
		account_id: number;
		id: number;
		/** Related objects to include in the answer: `deploy_key`. */
		include_related?: Array<'deploy_key'>;
		project_id: number;
	};
	'repositories.list': {
		account_id: number;
		/** Related objects to include in the answer: `deploy_key`. */
		include_related?: Array<'deploy_key'>;
		limit?: number;
		offset?: number;
		/** Field to order results by. Prefix with '-' for descending order. */
		order_by?: string;
		pk?: number;
		project_id: number;
		project_id__in?: Array<number>;
		remote_url?: string;
		/** Filters by soft deletion state. <ul> <li> <strong>"active"</strong> / <strong>1</strong>: Only active resources </li> <li> <strong>"deleted"</strong> / <strong>2</strong>: Only deleted resources </li> <li> <strong>"all"</strong>: All resources </li> </ul> */
		state?: number | 'active' | 'deleted' | 'all';
	};
	'repositories.update': {
		account_id: number;
		id: number;
		project_id: number;
		/** (Deprecated) The name of the repo. The returned value is computed from the remote URL, for example 'your_org/your_repo_name' for 'git://github.com/your_org/your_repo_name.git'. */
		full_name?: string;
		/** The associated git provider⚠️ If not set to the correct values, CI jobs may not trigger and the branch link from the dbt Cloud IDE may not work. * `ado` - ado * `github` - github * `managed` - managed * `gitlab` - gitlab * `manual_config` - manual_config */
		remote_backend?: DbtcloudV3RemoteBackendEnumInput;
		/** The strategy to use when cloning the repo * `azure_active_directory_app` - azure_active_directory_app * `deploy_key` - deploy_key * `deploy_token` - deploy_token * `github_app` - github_app * `git_token` - git_token */
		git_clone_strategy?: DbtcloudV3GitCloneStrategyEnumInput;
		deploy_key_id?: number;
		repository_credentials_id?: number;
		github_installation_id?: number;
		github_webhook_id?: number;
		private_link_endpoint_id?: string;
		git_provider_id?: number;
	};
	'runs.cancel': {
		account_id: number;
		run_id: number;
	};
	'runs.get': {
		account_id: number;
		id: number;
		/** Related objects to include in the answer: `trigger`, `job`, `environment`, `repository`, `run_steps`, `run_retries`, `used_repo_cache`, `repo_cache_restore`, `audit`, `debug_logs`, `debug_logs`. Without `debug_logs`, debug logs are cut to their last 1,000 lines. */
		include_related?: Array<
			| 'trigger'
			| 'job'
			| 'environment'
			| 'repository'
			| 'run_steps'
			| 'run_retries'
			| 'used_repo_cache'
			| 'repo_cache_restore'
			| 'audit'
			| 'debug_logs'
			| 'debug_logs'
		>;
	};
	'runs.getArtifact': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		remainder: string;
		run_id: number;
		/** The index of the Step in the Run to query for artifacts. The first step in the run has the index `1`. If the `step` parameter is omitted, then this endpoint will return the artifacts compiled for the last step in the run. */
		step?: number;
	};
	'runs.getFailureDetails': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		run_id: number;
	};
	'runs.getStep': {
		account_id: number;
		id: number;
		/** Related objects to include in the answer: `trigger`, `job`, `debug_logs`, `debug_logs`. Without `debug_logs`, debug logs are cut to their last 1,000 lines. */
		include_related?: Array<'trigger' | 'job' | 'debug_logs' | 'debug_logs'>;
	};
	'runs.list': {
		account_id: number;
		/** Filters runs created between two ISO 8601 UTC timestamps, passed as a URL-encoded JSON array string. For example, `["2026-11-01T00:00:00Z","2026-11-02T00:00:00Z"]`. */
		created_at__range?: Array<string>;
		dbt_version?: string;
		dbt_version__in?: Array<string>;
		deferring_run_id?: number;
		environment_id?: number;
		/** Filters runs that finished between two ISO 8601 UTC timestamps, passed as a URL-encoded JSON array string. For example, `["2026-11-01T00:00:00Z","2026-11-02T00:00:00Z"]`. */
		finished_at__range?: Array<string>;
		has_docs_generated?: boolean;
		has_sources_generated?: boolean;
		id__gt?: number;
		/** Related objects to include in the answer: `trigger`, `job`, `audit`, `debug_logs`, `debug_logs`. Without `debug_logs`, debug logs are cut to their last 1,000 lines. */
		include_related?: Array<
			'trigger' | 'job' | 'audit' | 'debug_logs' | 'debug_logs'
		>;
		/** Filters the results to a specific Job */
		job_definition_id?: number;
		/** Pagination limit */
		limit?: number;
		/** Pagination offset */
		offset?: number;
		/** Field to order the results by. Use `-` to reverse the order. Options are `id`, `created_at`, and `finished_at` */
		order_by?: string;
		pk?: number;
		pk__in?: Array<number>;
		/** Filters the results to a specific Project */
		project_id?: number;
		project_id__in?: Array<number>;
		state?: number | 'active' | 'deleted' | 'all';
		/** Filters the results to a specific run status */
		status?: number;
		/** Filters the results to a specific set of run statuses, passed as a URL-encoded JSON array string (for example, `[10, 20]`). `1: Queued`, `2: Starting`, `3: Running`, `10: Success`, `20: Error`, `30: Cancelled` */
		status__in?: Array<number>;
	};
	'runs.listArtifacts': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		run_id: number;
	};
	'runs.retry': {
		account_id: number;
		run_id: number;
	};
	'scim.getResourceType': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		resource_type: string;
	};
	'scim.getSchema': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		schema_uri: string;
	};
	'scim.getServiceProviderConfig': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'scim.groups.create': {
		account_id: number;
		/** The SCIM schema of the request */
		schemas: Array<string>;
		/** The external ID of the group */
		externalId?: string;
		/** The display name of the group */
		displayName: string;
		/** The members of the group */
		members?: Array<DbtcloudV3GroupMemberComponentInput>;
	};
	'scim.groups.delete': {
		account_id: number;
		group_id: string;
	};
	'scim.groups.get': {
		account_id: number;
		group_id: string;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'scim.groups.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'scim.groups.replace': {
		account_id: number;
		group_id: string;
		/** The SCIM schema of the request */
		schemas: Array<string>;
		/** The external ID of the group */
		externalId?: string;
		/** The display name of the group */
		displayName: string;
		/** The members of the group */
		members?: Array<DbtcloudV3GroupMemberComponentInput>;
	};
	'scim.groups.update': {
		account_id: number;
		group_id: string;
		/** The operations to perform */
		Operations: Array<DbtcloudV3PatchOperationInput>;
		schemas?: Array<DbtcloudJsonValue>;
	};
	'scim.listResourceTypes': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'scim.listSchemas': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'scim.users.create': {
		account_id: number;
		/** The user schemas supported by the SCIM provider */
		schemas: Array<string>;
		/** The external ID of the user (user's scim id) */
		externalId?: string;
		/** The username for the user which is their email address */
		userName: string;
		/** Whether the user is active */
		active: boolean;
		/** The user's name components */
		name: DbtcloudV3UserNameComponentInput;
		/** The user's email addresses */
		emails: Array<DbtcloudV3UserEmailComponentInput>;
		/** Custom attributes for the user. This is where licenseType will be stored. When omitted, the account's default license type is used. */
		'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User'?: DbtcloudV3CustomAttributesComponentInput;
	};
	'scim.users.delete': {
		account_id: number;
		user_id: string;
	};
	'scim.users.get': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		user_id: string;
	};
	'scim.users.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'scim.users.replace': {
		account_id: number;
		user_id: string;
		/** The user schemas supported by the SCIM provider */
		schemas: Array<string>;
		/** The external ID of the user (user's scim id) */
		externalId?: string;
		/** The username for the user which is their email address */
		userName: string;
		/** Whether the user is active */
		active: boolean;
		/** The user's name components */
		name: DbtcloudV3UserNameComponentInput;
		/** The user's email addresses */
		emails: Array<DbtcloudV3UserEmailComponentInput>;
		/** Custom attributes for the user. This is where licenseType will be stored */
		'urn:ietf:params:scim:schemas:extension:dbtLabs:2.0:User'?: DbtcloudV3CustomAttributesComponentInput;
	};
	'scim.users.update': {
		account_id: number;
		user_id: string;
		/** The user schemas supported by the SCIM provider */
		schemas: Array<string>;
		/** The operations to perform on the user */
		Operations: Array<DbtcloudV3UserOperationComponentInput>;
	};
	'scimConfig.create': {
		account_id: number;
		enabled: boolean;
		manual_updates_allowed: boolean;
		scim_controlled_license_type?: boolean;
	};
	'scimConfig.createToken': {
		account_id: number;
		name: string;
	};
	'scimConfig.deleteToken': {
		account_id: number;
		id: number;
	};
	'scimConfig.get': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'scimConfig.getToken': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'scimConfig.listTokens': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'semanticLayerCredentials.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		/** Field to order results by. Prefix with '-' for descending order. */
		order_by?: string;
		pk?: number;
		project_id?: number;
		/** Filters by soft deletion state. <ul> <li> <strong>"active"</strong> / <strong>1</strong>: Only active resources </li> <li> <strong>"deleted"</strong> / <strong>2</strong>: Only deleted resources </li> <li> <strong>"all"</strong>: All resources </li> </ul> */
		state?: number | 'active' | 'deleted' | 'all';
	};
	'serviceTokens.create': {
		account_id: number;
		/** The maximum number of items to return. */
		limit?: number;
		/** The number of items to skip before starting to collect the result set. */
		offset?: number;
		/** The name of the service token */
		name: string;
		/** Permissions to assign to the service token */
		permission_grants?: Array<DbtcloudV3ServiceTokenPermissionGrantInput>;
		/** When the token stops authenticating. Omit for no expiry. Must be in the future, no more than 365 days out, with a timezone offset. */
		expires_at?: string;
		/** Issues the token on this service principal, which holds its permissions. Takes no permission grants. */
		service_principal_id?: number;
		/** Deprecated. Use the metadata_only permission set instead. */
		metadata_only?: boolean;
		webhooks_only?: boolean;
	};
	'serviceTokens.delete': {
		account_id: number;
		id: number;
	};
	'serviceTokens.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'serviceTokens.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		/** The maximum number of items to return. */
		limit?: number;
		/** The number of items to skip before starting to collect the result set. */
		offset?: number;
	};
	'serviceTokens.listPermissions': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		service_token_id: number;
	};
	'serviceTokens.update': {
		account_id: number;
		id: number;
		/** The name of the service token */
		name: string;
	};
	'sshTunnels.create': {
		account_id: number;
		/** The connection to use the SSH tunnel with */
		connection_id: number;
		/** SSH username */
		username: string;
		/** SSH port */
		port: number;
		/** SSH hostname */
		hostname: string;
		/** SSH Public key */
		public_key?: string;
		/** SSH private key */
		private_key?: string;
	};
	'sshTunnels.delete': {
		account_id: number;
		id: number;
	};
	'sshTunnels.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'sshTunnels.list': {
		account_id: number;
		connection_id?: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		limit?: number;
		offset?: number;
		/** Field to order results by. Prefix with '-' for descending order. */
		order_by?: string;
		pk?: number;
		/** Filters by soft deletion state. <ul> <li> <strong>"active"</strong> / <strong>1</strong>: Only active resources </li> <li> <strong>"deleted"</strong> / <strong>2</strong>: Only deleted resources </li> <li> <strong>"all"</strong>: All resources </li> </ul> */
		state?: number | 'active' | 'deleted' | 'all';
	};
	'sshTunnels.update': {
		account_id: number;
		id: number;
		/** The connection to use the SSH tunnel with */
		connection_id: number;
		/** SSH username */
		username: string;
		/** SSH port */
		port: number;
		/** SSH hostname */
		hostname: string;
		/** SSH Public key */
		public_key?: string;
		/** SSH private key */
		private_key?: string;
	};
	'userCredentials.create': {
		user_id: number;
		/** The account the user credentials are associated with */
		account_id: number;
		/** The project the user credentials are associated with */
		project_id: number;
		/** The credentials the user is associated with */
		credentials_id: number;
	};
	'userCredentials.delete': {
		id: number;
		user_id: number;
	};
	'userCredentials.get': {
		id: number;
		/** Related objects to include in the answer: `credentials`, `project`. */
		include_related?: Array<'credentials' | 'project'>;
		user_id: number;
	};
	'userCredentials.list': {
		/** Related objects to include in the answer: `credentials`, `project`. */
		include_related?: Array<'credentials' | 'project'>;
		user_id: number;
	};
	'userCredentials.update': {
		id: number;
		user_id: number;
		/** The account the user credentials are associated with */
		account_id: number;
		/** The project the user credentials are associated with */
		project_id: number;
		/** The credentials the user is associated with */
		credentials_id: number;
	};
	'users.get': {
		account_id: number;
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'users.getProfile': {
		id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
	};
	'users.list': {
		account_id: number;
		/** Filter by group id. */
		group_id?: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		/** Filter by license type. */
		license_type?: 'analyst' | 'developer' | 'it' | 'read_only';
		limit?: number;
		offset?: number;
		/** When set to "1" (recommended), group permissions and permission statements are omitted from the response. */
		omit_permissions?: '0' | '1';
		order_by?:
			| '-created_at'
			| '-date_joined'
			| '-email'
			| '-email_verified'
			| '-first_name'
			| '-id'
			| '-last_login'
			| '-last_name'
			| '-license_type'
			| '-pk'
			| '-scim_managed'
			| '-updated_at'
			| '-username'
			| 'created_at'
			| 'date_joined'
			| 'email'
			| 'email_verified'
			| 'first_name'
			| 'id'
			| 'last_login'
			| 'last_name'
			| 'license_type'
			| 'pk'
			| 'scim_managed'
			| 'updated_at'
			| 'username';
		/** Filter by primary key (id). */
		pk?: number;
		/** Filter by primary keys (ids), as serialized JSON, e.g., [1,2,3]. Combined with "pk", only ids in both match. */
		pk__in?: string;
		/** Case insensitive substring search in email, first_name, last_name, or full name. */
		search?: string;
	};
	'users.updateProfile': {
		id: number;
		first_name: string;
		last_name: string;
	};
	'webhooks.create': {
		account_id: number;
		/** The maximum number of items to return. */
		limit?: number;
		/** The number of items to skip before starting to collect the result set. */
		offset?: number;
		id?: string;
		/** Webhook name */
		name: string;
		/** Webhook description */
		description?: string;
		/** Event types that trigger this webhook. Must not be empty. */
		event_types: Array<DbtcloudJsonValue>;
		/** Job IDs that trigger this webhook. Leave empty to trigger for all jobs. */
		job_ids?: Array<number>;
		/** Endpoint where events are sent */
		client_url: string;
		/** Whether or not this Webhook is currently active */
		active: boolean;
		/** The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched. */
		http_status_code?: string;
		/** Timestamp of when the webhook was last dispatched. */
		dispatched_at?: string;
		/** Reason for deactivation */
		deactivate_reason?: string;
		account_identifier?: string;
	};
	'webhooks.delete': {
		account_id: number;
		subscription_id: string;
	};
	'webhooks.get': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		subscription_id: string;
	};
	'webhooks.list': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		/** The maximum number of items to return. */
		limit?: number;
		/** The number of items to skip before starting to collect the result set. */
		offset?: number;
	};
	'webhooks.listEventReceipts': {
		account_id: number;
		event_id: string;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		subscription_id: string;
	};
	'webhooks.listEvents': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		subscription_id: string;
	};
	'webhooks.test': {
		account_id: number;
		/** Comma-separated list of related objects to include in the response. */
		include_related?: string;
		subscription_id: string;
	};
	'webhooks.update': {
		account_id: number;
		subscription_id: string;
		id?: string;
		/** Webhook name */
		name: string;
		/** Webhook description */
		description?: string;
		/** Event types that trigger this webhook. Must not be empty. */
		event_types: Array<DbtcloudJsonValue>;
		/** Job IDs that trigger this webhook. Leave empty to trigger for all jobs. */
		job_ids?: Array<number>;
		/** Endpoint where events are sent */
		client_url: string;
		/** Whether or not this Webhook is currently active */
		active: boolean;
		/** The latest HTTP status code received from the client URL. 0 indicates that the webhook has not been dispatched. */
		http_status_code?: string;
		/** Timestamp of when the webhook was last dispatched. */
		dispatched_at?: string;
		/** Reason for deactivation */
		deactivate_reason?: string;
		account_identifier?: string;
	};
};

export type DbtcloudOperationOutputs = {
	'accounts.get': DbtcloudV2AccountEnveloped;
	'accounts.list': DbtcloudV3AccountListEnveloped;
	'accounts.patch': DbtcloudV2AccountEnveloped;
	'accounts.update': DbtcloudV2AccountEnveloped;
	'adapters.create': DbtcloudV3DbtAdapterEnveloped;
	'adapters.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'adapters.get': DbtcloudV3DbtAdapterEnveloped;
	'adapters.getSchema': DbtcloudV3AdapterSchemaResponseEnveloped;
	'adapters.update': DbtcloudV3DbtAdapterEnveloped;
	'analyticsCredentials.create': DbtcloudV3AnalyticsCredentialsDetailResponse;
	'analyticsCredentials.delete': DbtcloudV3AnalyticsCredentialsDeleteResponse;
	'analyticsCredentials.get': DbtcloudV3AnalyticsCredentialsDetailResponse;
	'analyticsCredentials.list': DbtcloudV3AnalyticsCredentialsListResponse;
	'analyticsCredentials.update': DbtcloudV3AnalyticsCredentialsDetailResponse;
	'auditLogs.createExport': DbtcloudV3AuditLogStartBulkExportResponseEnveloped;
	'auditLogs.downloadCsv': FileOutput;
	'auditLogs.getExportDownload': FileOutput;
	'auditLogs.getExportStatus': DbtcloudV3AuditLogBulkExportStatusResponseEnveloped;
	'auditLogs.list': DbtcloudV3PublicAuditLogListEnveloped;
	'connections.create': DbtcloudV3AccountConnectionDetailResponse;
	'connections.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'connections.get': DbtcloudV3AccountConnectionDetailResponse;
	'connections.list': DbtcloudV3AccountConnectionListResponse;
	'connections.update': DbtcloudV3AccountConnectionDetailResponse;
	'credentials.create': DbtcloudV3CredentialsResponseEnveloped;
	'credentials.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'credentials.get': DbtcloudV3CredentialsResponseEnveloped;
	'credentials.list': DbtcloudV3CredentialsResponseListEnveloped;
	'credentials.replace': DbtcloudV3CredentialsResponseEnveloped;
	'credentials.update': DbtcloudV3CredentialsResponseEnveloped;
	'discovery.query': {
		data?: Record<string, DbtcloudJsonValue> | null;
		errors?: Array<Record<string, DbtcloudJsonValue>> | null;
	};
	'environmentVariables.create': DbtcloudV3CustomEnvironmentVariableEnveloped;
	'environmentVariables.createBulk': DbtcloudV3CustomEnvironmentVariableBulkResponseListEnveloped;
	'environmentVariables.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'environmentVariables.deleteBulk': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'environmentVariables.listForEnvironments': DbtcloudV3EnvVarEnvironmentResponse;
	'environmentVariables.listForJob': DbtcloudV3EnvVarJobResponse;
	'environmentVariables.listForUser': DbtcloudV3EnvVarUserResponse;
	'environmentVariables.update': DbtcloudV3CustomEnvironmentVariableEnveloped;
	'environmentVariables.updateBulk': DbtcloudV3BulkPutSuccessResponseEnveloped;
	'environments.clearSaoCache': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'environments.create': DbtcloudV3EnvironmentV3Enveloped;
	'environments.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'environments.get': DbtcloudV3EnvironmentV3Enveloped;
	'environments.list': DbtcloudV3EnvironmentV3ListEnveloped;
	'environments.update': DbtcloudV3EnvironmentV3Enveloped;
	'extendedAttributes.create': DbtcloudV3ExtendedAttributesResponse;
	'extendedAttributes.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'extendedAttributes.get': DbtcloudV3ExtendedAttributesResponse;
	'extendedAttributes.update': DbtcloudV3ExtendedAttributesResponse;
	'favoriteAssets.list': DbtcloudV3DetailFavoriteAssetResponse;
	'githubApplications.create': DbtcloudV3DetailGithubApplicationResponse;
	'githubApplications.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'githubApplications.get': DbtcloudV3DetailGithubApplicationResponse;
	'githubApplications.list': DbtcloudV3ListGithubApplicationResponse;
	'githubApplications.update': DbtcloudV3DetailGithubApplicationResponse;
	'groups.assignPermissions': DbtcloudV3GroupPermissionListEnveloped;
	'groups.assignUser': DbtcloudV3GroupListEnveloped;
	'groups.create': DbtcloudV3GroupEnveloped;
	'groups.get': DbtcloudV3GroupEnveloped;
	'groups.list': DbtcloudV3GroupListEnveloped;
	'groups.update': DbtcloudV3GroupEnveloped;
	'invites.create': DbtcloudV3InviteUsersResponseEnveloped;
	'invites.get': DbtcloudV2InviteEnveloped;
	'invites.list': DbtcloudV2InviteListEnveloped;
	'ipRestrictions.create': DbtcloudV3IPRestrictionRuleEnveloped;
	'ipRestrictions.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'ipRestrictions.enable': DbtcloudV3IPRestrictionRuleSetEnveloped;
	'ipRestrictions.get': DbtcloudV3IPRestrictionRuleEnveloped;
	'ipRestrictions.list': DbtcloudV3IPRestrictionRuleListEnveloped;
	'ipRestrictions.update': DbtcloudV3IPRestrictionRule;
	'ipRestrictions.validateClientIp': DbtcloudV3IPRestrictionSetValidate;
	'ipRestrictions.validateClientIpWithout': DbtcloudV3IPRestrictionSetValidate;
	'jobs.create': DbtcloudV2HumanReadableJobDefinitionEnveloped;
	'jobs.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'jobs.get': DbtcloudV2HumanReadableJobDefinitionEnveloped;
	'jobs.getLatestArtifact': FileOutput;
	'jobs.list': DbtcloudV2HumanReadableJobDefinitionListEnveloped;
	'jobs.listTimezones': DbtcloudV3JobTimezonesResponse;
	'jobs.rerun': DbtcloudV2RunResponseEnveloped;
	'jobs.run': DbtcloudV2RunResponseEnveloped;
	'jobs.update': DbtcloudV2HumanReadableJobDefinitionEnveloped;
	'licenseMaps.create': DbtcloudV3LicenseMapEnveloped;
	'licenseMaps.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'licenseMaps.get': DbtcloudV3LicenseMapEnveloped;
	'licenseMaps.list': DbtcloudV3LicenseMapListEnveloped;
	'licenseMaps.update': DbtcloudV3LicenseMapEnveloped;
	'licenses.list': DbtcloudV2LicenseAllocationListEnveloped;
	'licenses.updatePermissions': DbtcloudV2UserLicenseEnveloped;
	'lineageIntegrations.create': DbtcloudV3DetailLineageIntegrationResponse;
	'lineageIntegrations.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'lineageIntegrations.get': DbtcloudV3DetailLineageIntegrationResponse;
	'lineageIntegrations.list': DbtcloudV3ListLineageIntegrationResponse;
	'lineageIntegrations.listChildCollections': DbtcloudV3ListLineageIntegrationCollectionResponse;
	'lineageIntegrations.listCollections': DbtcloudV3ListLineageIntegrationCollectionResponse;
	'lineageIntegrations.update': DbtcloudV3DetailLineageIntegrationResponse;
	'lineageIntegrations.updateSelections': DbtcloudV3GetLineageIntegrationWatchSelectionResponse;
	'managedRepositories.create': DbtcloudV3RepositoryV3Enveloped;
	'managedRepositories.download': FileOutput;
	'migration.getEligibility': DbtcloudV3MantleEligibilityResponse;
	'migrationInventory.commitEnvironmentOverrides': DbtcloudV3CommitEnvironmentTrialsResponse;
	'migrationInventory.disableEnvironmentOverrides': DbtcloudV3EnvironmentOverridesResponse;
	'migrationInventory.enableEnvironmentOverrides': DbtcloudV3EnvironmentOverridesResponse;
	'migrationInventory.getSummary': DbtcloudV3InventorySummaryResponse;
	'migrationInventory.listEnvironments': DbtcloudV3InventoryEnvironmentResponse;
	'migrationInventory.listJobGroups': DbtcloudV3InventoryJobGroupsResponse;
	'notifications.create': DbtcloudV2JobNotificationSettingsEnveloped;
	'notifications.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'notifications.get': DbtcloudV2JobNotificationSettingsEnveloped;
	'notifications.list': DbtcloudV2JobNotificationSettingsListEnveloped;
	'notifications.unsubscribe': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'notifications.update': DbtcloudV2JobNotificationSettingsEnveloped;
	'oauthConfigurations.create': DbtcloudV3OAuthConfigurationEnveloped;
	'oauthConfigurations.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'oauthConfigurations.get': DbtcloudV3OAuthConfigurationEnveloped;
	'oauthConfigurations.list': DbtcloudV3OAuthConfigurationListEnveloped;
	'oauthConfigurations.update': DbtcloudV3OAuthConfigurationEnveloped;
	'personalAccessTokens.create': DbtcloudV3DetailCreateAccountScopedPATResponse;
	'personalAccessTokens.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'personalAccessTokens.get': DbtcloudV3AccountScopedPATResponseEnveloped;
	'personalAccessTokens.list': DbtcloudV3ServiceTokenListEnveloped;
	'personalAccessTokens.rotate': DbtcloudV3DetailCreateAccountScopedPATResponse;
	'privateEndpoints.create': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'privateEndpoints.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'privateEndpoints.get': DbtcloudV3PrivateEndpointDetailResponse;
	'privateEndpoints.list': DbtcloudV3PrivateEndpointListResponse;
	'privateEndpoints.update': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'profiles.create': DbtcloudV3ProfileDetailResponse;
	'profiles.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'profiles.get': DbtcloudV3ProfileDetailResponse;
	'profiles.list': DbtcloudV3ProfileListResponse;
	'profiles.update': DbtcloudV3ProfileDetailResponse;
	'projects.create': DbtcloudV3ProjectEnveloped;
	'projects.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'projects.get': DbtcloudV3ProjectEnveloped;
	'projects.list': DbtcloudV3ProjectListEnveloped;
	'projects.update': DbtcloudV3ProjectEnveloped;
	'repositories.create': DbtcloudV3RepositoryV3Enveloped;
	'repositories.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'repositories.get': DbtcloudV3RepositoryV3Enveloped;
	'repositories.list': DbtcloudV3RepositoryV3ListEnveloped;
	'repositories.update': DbtcloudV3RepositoryV3Enveloped;
	'runs.cancel': DbtcloudV2RunResponseEnveloped;
	'runs.get': DbtcloudV2RunResponseEnveloped;
	'runs.getArtifact': FileOutput;
	'runs.getFailureDetails': DbtcloudV2RunFailureDetailsEnveloped;
	'runs.getStep': DbtcloudV2RunStepEnveloped;
	'runs.list': DbtcloudV2RunResponseListEnveloped;
	'runs.listArtifacts': DbtcloudV2ListOfStringsEnveloped;
	'runs.retry': DbtcloudV2RunResponseEnveloped;
	'scim.getResourceType': DbtcloudV3DetailSCIMResourceTypeResponse;
	'scim.getSchema': DbtcloudV3DetailSCIMResourceTypeResponse;
	'scim.getServiceProviderConfig': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'scim.groups.create': DbtcloudV3DetailGroupSCIMResponse;
	'scim.groups.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'scim.groups.get': DbtcloudV3DetailGroupSCIMResponse;
	'scim.groups.list': DbtcloudV3ListGroupSCIMResponse;
	'scim.groups.replace': DbtcloudV3DetailGroupSCIMResponse;
	'scim.groups.update': DbtcloudV3DetailGroupSCIMResponse;
	'scim.listResourceTypes': DbtcloudV3DetailSCIMListResponse;
	'scim.listSchemas': DbtcloudV3DetailSCIMListResponse;
	'scim.users.create': DbtcloudV3DetailUserSCIMResponse;
	'scim.users.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'scim.users.get': DbtcloudV3DetailUserSCIMResponse;
	'scim.users.list': DbtcloudV3ListUserSCIMResponse;
	'scim.users.replace': DbtcloudV3DetailUserSCIMResponse;
	'scim.users.update': DbtcloudV3DetailUserSCIMResponse;
	'scimConfig.create': DbtcloudV3DetailSCIMConfigResponse;
	'scimConfig.createToken': DbtcloudV3DetailCreateSCIMTokenResponse;
	'scimConfig.deleteToken': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'scimConfig.get': DbtcloudV3DetailSCIMConfigResponse;
	'scimConfig.getToken': DbtcloudV3DetailSCIMTokenResponse;
	'scimConfig.listTokens': DbtcloudV3ListSCIMTokenResponse;
	'semanticLayerCredentials.list': DbtcloudV3SemanticLayerCredentialsListEnveloped;
	'serviceTokens.create': DbtcloudV3DetailCreateServiceTokenResponse;
	'serviceTokens.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'serviceTokens.get': DbtcloudV3DetailServiceTokenResponse;
	'serviceTokens.list': DbtcloudV3ListServiceTokenResponse;
	'serviceTokens.listPermissions': DbtcloudV3ServiceTokenPermissionListEnveloped;
	'serviceTokens.update': DbtcloudV3DetailServiceTokenResponse;
	'sshTunnels.create': DbtcloudV2ConnectionEncryptionEnveloped;
	'sshTunnels.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'sshTunnels.get': DbtcloudV2ConnectionEncryptionEnveloped;
	'sshTunnels.list': DbtcloudV2ConnectionEncryptionListEnveloped;
	'sshTunnels.update': DbtcloudV2ConnectionEncryptionEnveloped;
	'userCredentials.create': DbtcloudV3UserCredentialsEnveloped;
	'userCredentials.delete': {
		/** dbt Cloud accepted the call; it answered with no body. */
		success: true;
	};
	'userCredentials.get': DbtcloudV3UserCredentialsListEnveloped;
	'userCredentials.list': DbtcloudV3UserCredentialsListEnveloped;
	'userCredentials.update': DbtcloudV3UserCredentialsEnveloped;
	'users.get': DbtcloudV3DetailAccountUserResponse;
	'users.getProfile': DbtcloudV2UserEnveloped;
	'users.list': DbtcloudV3UserListEnveloped;
	'users.updateProfile': DbtcloudV2UserEnveloped;
	'webhooks.create': DbtcloudV3CreateSubscriptionResponseEnvelope;
	'webhooks.delete': DbtcloudV3DeleteSubscriptionResponseEnvelope;
	'webhooks.get': DbtcloudV3SubscriptionResponseEnvelope;
	'webhooks.list': DbtcloudV3PaginatedWebhooksSubscriptions;
	'webhooks.listEventReceipts': DbtcloudV3ListWebhooksReceiptsResponseEnvelope;
	'webhooks.listEvents': DbtcloudV3PaginatedWebhooksEvents;
	'webhooks.test': DbtcloudV3TestSubscriptionResponseEnvelope;
	'webhooks.update': DbtcloudV3UpdateSubscriptionResponseEnvelope;
};
