// Generated from Neon's OpenAPI v2 (neon.com/api_spec/release/v2.json). Run the Neon generator (corsair-brain kits/plugin-gen/neon) to update.
import type { FileInput } from 'corsair/http';

// `unknown` marks values Neon's spec leaves open (free-form maps such as settings and annotations, and fields with no declared type): the spec gives no narrower type, so none is invented here.
type In_AdvisorCategory = 'SECURITY' | 'PERFORMANCE';
type In_AllowedIps = {
	ips?: Array<string>;
	protected_branches_only?: boolean;
};
type In_AnnotationValueData = { [key: string]: string };
type In_BackupScheduleItem = {
	frequency: string;
	hour?: number;
	day?: number;
	month?: number;
	retention_seconds?: number;
};
type In_BranchCreateRequest = {
	endpoints?: Array<In_BranchCreateRequestEndpointOptions>;
	branch?: {
		parent_id?: string;
		name?: string;
		parent_lsn?: string;
		parent_timestamp?: string;
		protected?: boolean;
		realtime?: In_RealtimeOptions;
		archived?: boolean;
		init_source?: string;
		expires_at?: string;
	};
};
type In_BranchCreateRequestEndpointOptions = {
	type: In_EndpointType;
	settings?: In_EndpointSettingsData;
	autoscaling_limit_min_cu?: In_ComputeUnit;
	autoscaling_limit_max_cu?: In_ComputeUnit;
	provisioner?: In_Provisioner;
	suspend_timeout_seconds?: In_SuspendTimeoutSeconds;
};
type In_ComputeUnit = number;
type In_ConsumptionHistoryGranularity = 'hourly' | 'daily' | 'monthly';
type In_ConsumptionHistoryGroupBy = 'model';
type In_ConsumptionHistoryQueryMetrics = Array<string>;
type In_CredentialScope =
	| 'storage:read'
	| 'storage:write'
	| 'ai_gateway:invoke'
	| 'functions:invoke';
type In_DataAPISettings = {
	db_aggregates_enabled?: boolean;
	db_anon_role?: string;
	db_extra_search_path?: string;
	db_max_rows?: number;
	db_schemas?: Array<string>;
	jwt_role_claim_key?: string;
	jwt_cache_max_lifetime?: number;
	openapi_mode?: string;
	server_cors_allowed_origins?: string;
	server_timing_enabled?: boolean;
};
type In_DefaultEndpointSettings = {
	pg_settings?: In_PgSettingsData;
	autoscaling_limit_min_cu?: In_ComputeUnit;
	autoscaling_limit_max_cu?: In_ComputeUnit;
	suspend_timeout_seconds?: In_SuspendTimeoutSeconds;
};
type In_EndpointSettingsData = {
	pg_settings?: In_PgSettingsData;
	preload_libraries?: In_PreloadLibraries;
};
type In_EndpointType = 'read_only' | 'read_write';
type In_FunctionTriggerSchedule = {
	cron: string;
};
type In_FunctionTriggerStorageObjectCreated = {
	bucket_name: string;
	prefix?: string;
};
type In_MaintenanceWindow = {
	weekdays: Array<number>;
	start_time: string;
	end_time: string;
};
type In_MaskingRule = {
	database_name: string;
	schema_name: string;
	table_name: string;
	column_name: string;
	masking_function?: string;
	masking_value?: string;
};
type In_MemberRole = 'admin' | 'member' | 'editor' | 'viewer' | 'collaborator';
type In_NeonAuthDeleteDomainFromRedirectURIWhitelistItem = {
	domain: string;
};
type In_NeonAuthEmailVerificationMethod = 'link' | 'otp';
type In_NeonAuthOAuthClientType = 'confidential' | 'public';
type In_NeonAuthOAuthProviderMcpUpdate = {
	resource: string;
	dynamic_registration?: boolean;
	client_id_metadata_documents?: boolean;
};
type In_NeonAuthOAuthProviderResource = {
	identifier: string;
};
type In_NeonAuthOauthProviderId =
	| 'google'
	| 'github'
	| 'microsoft'
	| 'vercel'
	| 'apple'
	| 'discord';
type In_NeonAuthSupportedAuthProvider = 'mock' | 'stack' | 'better_auth';
type In_OrganizationInviteCreateRequest = {
	email: string;
	role: In_MemberRole;
};
type In_PgSettingsData = { [key: string]: string };
type In_PgVersion = number;
type In_PreloadLibraries = {
	use_defaults?: boolean;
	enabled_libraries?: Array<string>;
};
type In_ProjectAuditLogLevel = 'base' | 'extended' | 'full';
type In_ProjectBranchLogDuration = string;
type In_ProjectBranchLogSeverity =
	| 'trace'
	| 'debug'
	| 'info'
	| 'warn'
	| 'error'
	| 'fatal';
type In_ProjectBranchLogSource =
	| 'function'
	| 'storage'
	| 'pg_endpoint'
	| 'neon_auth'
	| 'ai_gateway';
type In_ProjectQuota = {
	active_time_seconds?: number;
	compute_time_seconds?: number;
	written_data_bytes?: number;
	data_transfer_bytes?: number;
	logical_size_bytes?: number;
};
type In_ProjectRole = 'viewer' | 'editor' | 'admin';
type In_ProjectSettingsData = {
	postgres_telemetry_enabled?: boolean;
	quota?: In_ProjectQuota;
	allowed_ips?: In_AllowedIps;
	enable_logical_replication?: boolean;
	maintenance_window?: In_MaintenanceWindow;
	block_public_connections?: boolean;
	block_vpc_connections?: boolean;
	audit_log_level?: In_ProjectAuditLogLevel;
	hipaa?: boolean;
	preload_libraries?: In_PreloadLibraries;
};
type In_Provisioner = string;
type In_RealtimeOptions = {
	allowed_origins?: Array<string>;
};
type In_SuspendTimeoutSeconds = number;
type In_TriggerID = string;
type Out_ActiveRegionsResponse = {
	regions?: Array<Out_RegionResponse> | null;
} & { [key: string]: unknown };
type Out_AdvisorCategory = 'SECURITY' | 'PERFORMANCE' | (string & {});
type Out_AdvisorIssue = {
	name?: string | null;
	title?: string | null;
	level?: string | null;
	facing?: 'EXTERNAL' | 'INTERNAL' | (string & {}) | null;
	categories?: Array<Out_AdvisorCategory> | null;
	description?: string | null;
	detail?: string | null;
	remediation?: string | null;
	metadata?: { [key: string]: unknown } | null;
	cache_key?: string | null;
} & { [key: string]: unknown };
type Out_AllowedIps = {
	ips?: Array<string> | null;
	protected_branches_only?: boolean | null;
} & { [key: string]: unknown };
type Out_AnnotationData = {
	object?: Out_AnnotationObjectData | null;
	value?: Out_AnnotationValueData | null;
	created_at?: string | null;
	updated_at?: string | null;
} & { [key: string]: unknown };
type Out_AnnotationObjectData = {
	type?: string | null;
	id?: string | null;
} & { [key: string]: unknown };
type Out_AnnotationResponse = {
	annotation?: Out_AnnotationData | null;
} & { [key: string]: unknown };
type Out_AnnotationValueData = { [key: string]: string };
type Out_AnnotationsMapResponse = {
	annotations?: { [key: string]: Out_AnnotationData } | null;
} & { [key: string]: unknown };
type Out_AnonymizationRunMetadata = {
	started_at?: string | null;
	completed_at?: string | null;
	triggered_by?: string | null;
	triggered_by_username?: string | null;
	masked_columns?: number | null;
} & { [key: string]: unknown };
type Out_AnonymizedBranchStatusResponse = {
	project_id?: string | null;
	branch_id?: string | null;
	state?: string | null;
	status_message?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	failed_at?: string | null;
	last_run?: Out_AnonymizationRunMetadata | null;
} & { [key: string]: unknown };
type Out_ApiKeyCreateResponse = {
	id?: number | null;
	key?: string | null;
	name?: string | null;
	created_at?: string | null;
	created_by?: string | null;
} & { [key: string]: unknown };
type Out_ApiKeyCreatorData = {
	id?: string | null;
	name?: string | null;
	image?: string | null;
} & { [key: string]: unknown };
type Out_ApiKeyRevokeResponse = {
	id?: number | null;
	name?: string | null;
	created_at?: string | null;
	created_by?: string | null;
	last_used_at?: string | null | null;
	last_used_from_addr?: string | null;
	revoked?: boolean | null;
} & { [key: string]: unknown };
type Out_ApiKeysListResponseItem = {
	id?: number | null;
	name?: string | null;
	created_at?: string | null;
	created_by?: Out_ApiKeyCreatorData | null;
	last_used_at?: string | null | null;
	last_used_from_addr?: string | null;
} & { [key: string]: unknown };
type Out_ApplicationType =
	| 'vercel'
	| 'github'
	| 'datadog'
	| 'opentelemetry'
	| (string & {});
type Out_AuthDetailsResponse = {
	account_id?: string | null;
	auth_method?:
		| 'keycloak'
		| 'session_cookie'
		| 'api_key_user'
		| 'api_key_org'
		| 'oauth'
		| (string & {})
		| null;
	auth_data?: string | null;
} & { [key: string]: unknown };
type Out_AvailablePreloadLibraries = {
	libraries?: Array<Out_AvailablePreloadLibrary> | null;
} & { [key: string]: unknown };
type Out_AvailablePreloadLibrary = {
	library_name?: string | null;
	description?: string | null;
	is_default?: boolean | null;
	is_experimental?: boolean | null;
	version?: string | null;
} & { [key: string]: unknown };
type Out_BackupSchedule = {
	schedule?: Array<Out_BackupScheduleItem> | null;
} & { [key: string]: unknown };
type Out_BackupScheduleItem = {
	frequency?: string | null;
	hour?: number | null;
	day?: number | null;
	month?: number | null;
	retention_seconds?: number | null;
} & { [key: string]: unknown };
type Out_BillingAccount = {
	state?: Out_BillingAccountState | null;
	payment_source?: Out_PaymentSource | null;
	subscription_type?: Out_BillingSubscriptionType | null;
	payment_method?: Out_BillingPaymentMethod | null;
	quota_reset_at_last?: string | null;
	name?: string | null;
	email?: string | null;
	address_city?: string | null;
	address_country?: string | null;
	address_country_name?: string | null;
	address_line1?: string | null;
	address_line2?: string | null;
	address_postal_code?: string | null;
	address_state?: string | null;
	orb_portal_url?: string | null;
	tax_id?: string | null;
	tax_id_type?: string | null;
	plan_details?: Out_PlanDetails | null;
	spending_limit_cents?: number | null | null;
} & { [key: string]: unknown };
type Out_BillingAccountState =
	| 'UNKNOWN'
	| 'active'
	| 'suspended'
	| 'deactivated'
	| 'deleted'
	| (string & {});
type Out_BillingPaymentMethod =
	| 'UNKNOWN'
	| 'none'
	| 'stripe'
	| 'direct_payment'
	| 'aws_mp'
	| 'azure_mp'
	| 'vercel_mp'
	| 'staff'
	| 'trial'
	| 'sponsorship'
	| 'shared_payment_token'
	| (string & {});
type Out_BillingSubscriptionType =
	| 'UNKNOWN'
	| 'direct_sales'
	| 'direct_sales_v3'
	| 'aws_marketplace'
	| 'free_v2'
	| 'free_v3'
	| 'build'
	| 'launch'
	| 'launch_v3'
	| 'scale'
	| 'scale_v3'
	| 'business'
	| 'vercel_pg_legacy'
	| (string & {});
type Out_Branch = {
	id?: string | null;
	project_id?: string | null;
	parent_id?: string | null;
	parent_lsn?: string | null;
	parent_timestamp?: string | null;
	name?: string | null;
	current_state?: Out_BranchState | null;
	pending_state?: Out_BranchState | null;
	state_changed_at?: string | null;
	logical_size?: number | null;
	creation_source?: string | null;
	default?: boolean | null;
	protected?: boolean | null;
	compute_time_seconds?: number | null;
	active_time_seconds?: number | null;
	written_data_bytes?: number | null;
	data_transfer_bytes?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	ttl_interval_seconds?: number | null;
	expires_at?: string | null;
	last_reset_at?: string | null;
	created_by?:
		| ({
				name?: string | null;
				image?: string | null;
		  } & { [key: string]: unknown })
		| null;
	init_source?: string | null;
	restore_status?: Out_BranchRestoreStatus | null;
	restored_from?: string | null;
	restored_as?: string | null;
	restricted_actions?: Array<Out_BranchRestrictedAction> | null;
	recovery?: Out_BranchRecoveryInfo | null;
} & { [key: string]: unknown };
type Out_BranchAiGateway = {
	enabled?: boolean | null;
	base_url?: string | null;
} & { [key: string]: unknown };
type Out_BranchOperations = Out_BranchResponse & Out_OperationsResponse;
type Out_BranchRecoveryInfo = {
	deleted_at?: string | null;
	recoverable_until?: string | null;
	deletion_method?: 'user' | 'ttl' | (string & {}) | null;
} & { [key: string]: unknown };
type Out_BranchResponse = {
	branch?: Out_Branch | null;
} & { [key: string]: unknown };
type Out_BranchRestoreStatus = string;
type Out_BranchRestrictedAction = {
	name?: string | null;
	reason?: string | null;
} & { [key: string]: unknown };
type Out_BranchSchemaCompareResponse = {
	diff?: string | null;
} & { [key: string]: unknown };
type Out_BranchSchemaJSON = {
	tables?: Array<
		{
			schema?: string | null;
			name?: string | null;
			columns?: Array<
				{
					name?: string | null;
					type?: string | null;
					nullable?: boolean | null;
					generated?: boolean | null;
				} & { [key: string]: unknown }
			> | null;
			constraints?: Array<
				{
					type?: string | null;
					columns?: Array<string> | null;
					name?: string | null;
					referenced_table?:
						| ({
								schema?: string | null;
								table?: string | null;
								columns?: Array<string> | null;
						  } & { [key: string]: unknown })
						| null;
				} & { [key: string]: unknown }
			> | null;
		} & { [key: string]: unknown }
	> | null;
} & { [key: string]: unknown };
type Out_BranchSchemaResponse = {
	sql?: string | null;
	json?: Out_BranchSchemaJSON | null;
} & { [key: string]: unknown };
type Out_BranchState = string;
type Out_BranchStorage = {
	enabled?: boolean | null;
	s3_endpoint?: string | null;
	region?: string | null;
	force_path_style?: boolean | null;
} & { [key: string]: unknown };
type Out_BranchesCountResponse = {
	count?: number | null;
} & { [key: string]: unknown };
type Out_BranchesResponse = {
	branches?: Array<Out_Branch> | null;
} & { [key: string]: unknown };
type Out_Bucket = {
	name?: string | null;
	access_level?: Out_BucketAccessLevel | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_BucketAccessLevel = 'private' | 'public_read' | (string & {});
type Out_BucketObject = {
	key?: string | null;
	size?: number | null;
	last_modified?: string | null;
	etag?: string | null;
} & { [key: string]: unknown };
type Out_BucketObjectsDeletePrefixResponse = {
	deleted?: number | null;
} & { [key: string]: unknown };
type Out_BucketObjectsListResponse = {
	folders?: Array<string> | null;
	objects?: Array<Out_BucketObject> | null;
	prefix?: string | null;
	next_cursor?: string | null;
	is_truncated?: boolean | null;
} & { [key: string]: unknown };
type Out_BucketResponse = {
	bucket?: Out_Bucket | null;
} & { [key: string]: unknown };
type Out_BucketsListResponse = {
	buckets?: Array<Out_Bucket> | null;
} & { [key: string]: unknown };
type Out_ComputeUnit = number;
type Out_ConnectionDetails = {
	connection_uri?: string | null;
	connection_parameters?: Out_ConnectionParameters | null;
} & { [key: string]: unknown };
type Out_ConnectionParameters = {
	database?: string | null;
	password?: string | null;
	role?: string | null;
	host?: string | null;
	pooler_host?: string | null;
} & { [key: string]: unknown };
type Out_ConnectionURIResponse = {
	uri?: string | null;
} & { [key: string]: unknown };
type Out_ConnectionURIsOptionalResponse = {
	connection_uris?: Array<Out_ConnectionDetails> | null;
} & { [key: string]: unknown };
type Out_ConnectionURIsResponse = {
	connection_uris?: Array<Out_ConnectionDetails> | null;
} & { [key: string]: unknown };
type Out_ConsumptionHistoryDegradedSources = Array<
	'ai_gateway' | (string & {})
>;
type Out_ConsumptionHistoryPerBranchV2 = {
	project_id?: string | null;
	branch_id?: string | null;
	periods?: Array<Out_ConsumptionHistoryPerPeriodV2> | null;
} & { [key: string]: unknown };
type Out_ConsumptionHistoryPerBranchV2Response = {
	branches?: Array<Out_ConsumptionHistoryPerBranchV2> | null;
	degraded_sources?: Out_ConsumptionHistoryDegradedSources | null;
} & { [key: string]: unknown };
type Out_ConsumptionHistoryPerPeriod = {
	period_id?: string | null;
	period_plan?: string | null;
	period_start?: string | null;
	period_end?: string | null;
	consumption?: Array<Out_ConsumptionHistoryPerTimeframe> | null;
} & { [key: string]: unknown };
type Out_ConsumptionHistoryPerPeriodV2 = {
	period_id?: string | null;
	period_plan?: string | null;
	period_start?: string | null;
	period_end?: string | null;
	consumption?: Array<Out_ConsumptionHistoryPerTimeframeV2> | null;
} & { [key: string]: unknown };
type Out_ConsumptionHistoryPerProject = {
	project_id?: string | null;
	periods?: Array<Out_ConsumptionHistoryPerPeriod> | null;
} & { [key: string]: unknown };
type Out_ConsumptionHistoryPerProjectResponse = {
	projects?: Array<Out_ConsumptionHistoryPerProject> | null;
} & { [key: string]: unknown };
type Out_ConsumptionHistoryPerProjectV2 = {
	project_id?: string | null;
	periods?: Array<Out_ConsumptionHistoryPerPeriodV2> | null;
} & { [key: string]: unknown };
type Out_ConsumptionHistoryPerProjectV2Response = {
	projects?: Array<Out_ConsumptionHistoryPerProjectV2> | null;
	degraded_sources?: Out_ConsumptionHistoryDegradedSources | null;
} & { [key: string]: unknown };
type Out_ConsumptionHistoryPerTimeframe = {
	timeframe_start?: string | null;
	timeframe_end?: string | null;
	active_time_seconds?: number | null;
	compute_time_seconds?: number | null;
	written_data_bytes?: number | null;
	logical_size_bytes?: number | null;
	logical_size_bytes_hour?: number | null;
} & { [key: string]: unknown };
type Out_ConsumptionHistoryPerTimeframeV2 = {
	timeframe_start?: string | null;
	timeframe_end?: string | null;
	metrics?: Array<Out_ConsumptionMetricValue> | null;
} & { [key: string]: unknown };
type Out_ConsumptionMetricValue = {
	metric_name?: string | null;
	value?: number | null;
	model?: string | null;
} & { [key: string]: unknown };
type Out_CreateCredentialResponse = {
	token_id?: string | null;
	token_id_short?: string | null;
	name?: string | null;
	api_token?: string | null;
	s3_secret_access_key?: string | null;
	scopes?: Array<Out_GrantedCredentialScope> | null;
	branch_id?: string | null;
	created_at?: string | null;
	expires_at?: string | null;
} & { [key: string]: unknown };
type Out_CredentialMeta = {
	token_id?: string | null;
	token_id_short?: string | null;
	name?: string | null;
	scopes?: Array<Out_GrantedCredentialScope> | null;
	branch_id?: string | null;
	principal_type?: string | null;
	function_id?: string | null;
	created_at?: string | null;
	last_used_at?: string | null;
	revoked_at?: string | null;
	expires_at?: string | null;
} & { [key: string]: unknown };
type Out_CredentialSecret = {
	token_id?: string | null;
	api_token?: string | null;
	s3_secret_access_key?: string | null;
} & { [key: string]: unknown };
type Out_CurrentUserAuthAccount = {
	email?: string | null;
	image?: string | null;
	name?: string | null;
	provider?: Out_IdentityProviderId | null;
} & { [key: string]: unknown };
type Out_CurrentUserInfoResponse = {
	active_seconds_limit?: number | null;
	billing_account?: Out_BillingAccount | null;
	auth_accounts?: Array<Out_CurrentUserAuthAccount> | null;
	email?: string | null;
	id?: string | null;
	image?: string | null;
	name?: string | null;
	last_name?: string | null;
	projects_limit?: number | null;
	branches_limit?: number | null;
	max_autoscaling_limit?: number | null;
	compute_seconds_limit?: number | null;
	plan?: string | null;
} & { [key: string]: unknown };
type Out_CursorPagination = {
	next?: string | null;
	sort_by?: string | null;
	sort_order?: string | null;
} & { [key: string]: unknown };
type Out_CursorPaginationResponse = {
	pagination?: Out_CursorPagination | null;
} & { [key: string]: unknown };
type Out_CustomDomain = {
	domain?: string | null;
	entity_type?: string | null;
	entity_id?: string | null;
	cname_target?: string | null;
	status?: string | null;
	dns_status?: string | null;
	binding_status?: string | null;
	status_reason?: string | null;
} & { [key: string]: unknown };
type Out_CustomDomainsListResponse = {
	custom_domains?: Array<Out_CustomDomain> | null;
} & { [key: string]: unknown };
type Out_DataAPICreateResponse = {
	url?: string | null;
} & { [key: string]: unknown };
type Out_DataAPIReponse = {
	url?: string | null;
	status?: string | null;
	settings?: Out_DataAPISettings | null | null;
	available_schemas?: Array<string> | null | null;
	observed_at?: string | null;
	auth_provider?: 'neon_auth' | 'external' | (string & {}) | null;
	jwks_url?: string | null;
	provider_name?: string | null;
	jwt_audience?: string | null;
} & { [key: string]: unknown };
type Out_DataAPISettings = {
	db_aggregates_enabled?: boolean | null;
	db_anon_role?: string | null;
	db_extra_search_path?: string | null;
	db_max_rows?: number | null;
	db_schemas?: Array<string> | null;
	jwt_role_claim_key?: string | null;
	jwt_cache_max_lifetime?: number | null;
	openapi_mode?: string | null;
	server_cors_allowed_origins?: string | null;
	server_timing_enabled?: boolean | null;
} & { [key: string]: unknown };
type Out_Database = {
	id?: number | null;
	branch_id?: string | null;
	name?: string | null;
	owner_name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & { [key: string]: unknown };
type Out_DatabaseOperations = Out_DatabaseResponse & Out_OperationsResponse;
type Out_DatabaseResponse = {
	database?: Out_Database | null;
} & { [key: string]: unknown };
type Out_DatabasesResponse = {
	databases?: Array<Out_Database> | null;
} & { [key: string]: unknown };
type Out_DefaultEndpointSettings = {
	pg_settings?: Out_PgSettingsData | null;
	autoscaling_limit_min_cu?: Out_ComputeUnit | null;
	autoscaling_limit_max_cu?: Out_ComputeUnit | null;
	suspend_timeout_seconds?: Out_SuspendTimeoutSeconds | null;
} & { [key: string]: unknown };
type Out_EmptyResponse = { [key: string]: unknown };
type Out_Endpoint = {
	host?: string | null;
	id?: string | null;
	name?: string | null;
	project_id?: string | null;
	branch_id?: string | null;
	autoscaling_limit_min_cu?: Out_ComputeUnit | null;
	autoscaling_limit_max_cu?: Out_ComputeUnit | null;
	region_id?: string | null;
	type?: Out_EndpointType | null;
	current_state?: Out_EndpointState | null;
	pending_state?: Out_EndpointState | null;
	settings?: Out_EndpointSettingsData | null;
	disabled?: boolean | null;
	passwordless_access?: boolean | null;
	last_active?: string | null;
	creation_source?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	started_at?: string | null;
	suspended_at?: string | null;
	proxy_host?: string | null;
	suspend_timeout_seconds?: Out_SuspendTimeoutSeconds | null;
	provisioner?: Out_Provisioner | null;
	compute_release_version?: string | null;
} & { [key: string]: unknown };
type Out_EndpointOperations = Out_EndpointResponse & Out_OperationsResponse;
type Out_EndpointResponse = {
	endpoint?: Out_Endpoint | null;
} & { [key: string]: unknown };
type Out_EndpointSettingsData = {
	pg_settings?: Out_PgSettingsData | null;
	preload_libraries?: Out_PreloadLibraries | null;
} & { [key: string]: unknown };
type Out_EndpointState = 'init' | 'active' | 'idle' | (string & {});
type Out_EndpointType = 'read_only' | 'read_write' | (string & {});
type Out_EndpointsOptionalResponse = {
	endpoints?: Array<Out_Endpoint> | null;
} & { [key: string]: unknown };
type Out_EndpointsResponse = {
	endpoints?: Array<Out_Endpoint> | null;
} & { [key: string]: unknown };
type Out_FunctionTriggerSchedule = {
	cron?: string | null;
} & { [key: string]: unknown };
type Out_FunctionTriggerStorageObjectCreated = {
	bucket_name?: string | null;
	prefix?: string | null;
} & { [key: string]: unknown };
type Out_GrantedCredentialScope =
	| 'storage:read'
	| 'storage:write'
	| 'ai_gateway:invoke'
	| 'telemetry:write'
	| 'functions:invoke'
	| (string & {});
type Out_IdentityProviderId =
	| 'github'
	| 'google'
	| 'hasura'
	| 'microsoft'
	| 'microsoftv2'
	| 'chatgpt'
	| 'vercelmp'
	| 'keycloak'
	| (string & {});
type Out_Invitation = {
	id?: string | null;
	email?: string | null;
	org_id?: string | null;
	invited_by?: string | null;
	invited_at?: string | null;
	role?: Out_MemberRole | null;
} & { [key: string]: unknown };
type Out_JWKS = {
	id?: string | null;
	project_id?: string | null;
	branch_id?: string | null;
	jwks_url?: string | null;
	provider_name?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	jwt_audience?: string | null;
	role_names?: Array<string> | null;
} & { [key: string]: unknown };
type Out_JWKSCreationOperation = Out_JWKSResponse & Out_OperationsResponse;
type Out_JWKSResponse = {
	jwks?: Out_JWKS | null;
} & { [key: string]: unknown };
type Out_ListCredentialsResponse = {
	credentials?: Array<Out_CredentialMeta> | null;
} & { [key: string]: unknown };
type Out_ListNeonAuthOAuthClientsResponse = {
	clients?: Array<Out_NeonAuthOAuthClient> | null;
} & { [key: string]: unknown };
type Out_ListNeonAuthOauthProvidersResponse = {
	providers?: Array<Out_NeonAuthOauthProvider> | null;
} & { [key: string]: unknown };
type Out_MaintenanceWindow = {
	weekdays?: Array<number> | null;
	start_time?: string | null;
	end_time?: string | null;
} & { [key: string]: unknown };
type Out_MaskingRule = {
	database_name?: string | null;
	schema_name?: string | null;
	table_name?: string | null;
	column_name?: string | null;
	masking_function?: string | null;
	masking_value?: string | null;
} & { [key: string]: unknown };
type Out_MaskingRulesResponse = {
	masking_rules?: Array<Out_MaskingRule> | null;
} & { [key: string]: unknown };
type Out_Member = {
	id?: string | null;
	user_id?: string | null;
	org_id?: string | null;
	role?: Out_MemberRole | null;
	joined_at?: string | null;
} & { [key: string]: unknown };
type Out_MemberRole =
	| 'admin'
	| 'member'
	| 'editor'
	| 'viewer'
	| 'collaborator'
	| (string & {});
type Out_MemberUserInfo = {
	email?: string | null;
	has_mfa?: boolean | null;
	deactivated_at?: string | null;
} & { [key: string]: unknown };
type Out_MemberWithUser = {
	member?: Out_Member | null;
	user?: Out_MemberUserInfo | null;
} & { [key: string]: unknown };
type Out_NeonAuthAllowLocalhostResponse = {
	allow_localhost?: boolean | null;
} & { [key: string]: unknown };
type Out_NeonAuthCreateIntegrationResponse = {
	auth_provider?: Out_NeonAuthSupportedAuthProvider | null;
	auth_provider_project_id?: string | null;
	pub_client_key?: string | null;
	secret_server_key?: string | null;
	jwks_url?: string | null;
	schema_name?: string | null;
	table_name?: string | null;
	base_url?: string | null;
} & { [key: string]: unknown };
type Out_NeonAuthCreateNewUserResponse = {
	id?: string | null;
} & { [key: string]: unknown };
type Out_NeonAuthEmailAndPasswordConfig = {
	enabled?: boolean | null;
	email_verification_method?: Out_NeonAuthEmailVerificationMethod | null;
	require_email_verification?: boolean | null;
	auto_sign_in_after_verification?: boolean | null;
	send_verification_email_on_sign_up?: boolean | null;
	send_verification_email_on_sign_in?: boolean | null;
	disable_sign_up?: boolean | null;
	revoke_sessions_on_password_reset?: boolean | null;
} & { [key: string]: unknown };
type Out_NeonAuthEmailServerConfigResponse =
	| Out_StandardEmailServerResponse
	| Out_SharedEmailServer;
type Out_NeonAuthEmailVerificationMethod = 'link' | 'otp' | (string & {});
type Out_NeonAuthIntegration = {
	auth_provider?: Out_NeonAuthSupportedAuthProvider | null;
	auth_provider_project_id?: string | null;
	branch_id?: string | null;
	db_name?: string | null;
	created_at?: string | null;
	owned_by?: Out_NeonAuthProviderProjectOwnedBy | null;
	transfer_status?: Out_NeonAuthProviderProjectTransferStatus | null;
	jwks_url?: string | null;
	base_url?: string | null;
	name?: string | null;
} & { [key: string]: unknown };
type Out_NeonAuthLogsExportConfig = {
	enabled?: boolean | null;
} & { [key: string]: unknown };
type Out_NeonAuthMagicLinkConfig = {
	enabled?: boolean | null;
	expires_in?: number | null;
	disable_sign_up?: boolean | null;
} & { [key: string]: unknown };
type Out_NeonAuthOAuthClient = {
	client_id?: string | null;
	name?: string | null;
	type?: Out_NeonAuthOAuthClientType | null;
	redirect_uris?: Array<string> | null;
	resources?: Array<string> | null;
	skip_consent?: boolean | null;
	disabled?: boolean | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_NeonAuthOAuthClientCreated = Out_NeonAuthOAuthClient &
	({
		client_secret?: string | null;
	} & { [key: string]: unknown });
type Out_NeonAuthOAuthClientSecret = {
	client_id?: string | null;
	client_secret?: string | null;
} & { [key: string]: unknown };
type Out_NeonAuthOAuthClientType = 'confidential' | 'public' | (string & {});
type Out_NeonAuthOAuthProviderConfig = {
	enabled?: boolean | null;
	login_page?: string | null;
	consent_page?: string | null;
	mcp?: Out_NeonAuthOAuthProviderMcp | null;
	resources?: Array<Out_NeonAuthOAuthProviderResource> | null;
} & { [key: string]: unknown };
type Out_NeonAuthOAuthProviderMcp = {
	resource?: string | null;
	dynamic_registration?: boolean | null;
	client_id_metadata_documents?: boolean | null;
} & { [key: string]: unknown };
type Out_NeonAuthOAuthProviderResource = {
	identifier?: string | null;
} & { [key: string]: unknown };
type Out_NeonAuthOauthProvider = {
	id?: Out_NeonAuthOauthProviderId | null;
	type?: Out_NeonAuthOauthProviderType | null;
	client_id?: string | null;
	client_secret?: string | null;
	microsoft_tenant_id?: string | null;
	apple_team_id?: string | null;
	apple_key_id?: string | null;
} & { [key: string]: unknown };
type Out_NeonAuthOauthProviderId =
	| 'google'
	| 'github'
	| 'microsoft'
	| 'vercel'
	| 'apple'
	| 'discord'
	| (string & {});
type Out_NeonAuthOauthProviderType = 'standard' | 'shared' | (string & {});
type Out_NeonAuthOrganizationConfig = {
	enabled?: boolean | null;
	organization_limit?: number | null;
	membership_limit?: number | null;
	creator_role?: 'admin' | 'owner' | (string & {}) | null;
	send_invitation_email?: boolean | null;
} & { [key: string]: unknown };
type Out_NeonAuthPhoneNumberConfig = {
	enabled?: boolean | null;
	otp_expires_in?: number | null;
} & { [key: string]: unknown };
type Out_NeonAuthPluginConfigs = {
	organization?: Out_NeonAuthOrganizationConfig | null;
	magic_link?: Out_NeonAuthMagicLinkConfig | null;
	phone_number?: Out_NeonAuthPhoneNumberConfig | null;
	oauth_provider?: Out_NeonAuthOAuthProviderConfig | null;
	email_provider?: Out_NeonAuthEmailServerConfigResponse | null;
	email_and_password?: Out_NeonAuthEmailAndPasswordConfig | null;
	oauth_providers?: Array<Out_NeonAuthOauthProvider> | null;
	allow_localhost?: boolean | null;
	logs_export?: Out_NeonAuthLogsExportConfig | null;
} & { [key: string]: unknown };
type Out_NeonAuthProviderProjectOwnedBy = 'user' | 'neon' | (string & {});
type Out_NeonAuthProviderProjectTransferStatus =
	| 'initiated'
	| 'finished'
	| (string & {});
type Out_NeonAuthRedirectURIWhitelistDomain = {
	domain?: string | null;
	auth_provider?: Out_NeonAuthSupportedAuthProvider | null;
} & { [key: string]: unknown };
type Out_NeonAuthRedirectURIWhitelistResponse = {
	domains?: Array<Out_NeonAuthRedirectURIWhitelistDomain> | null;
} & { [key: string]: unknown };
type Out_NeonAuthSupportedAuthProvider =
	| 'mock'
	| 'stack'
	| 'better_auth'
	| (string & {});
type Out_NeonAuthTransferAuthProviderProjectResponse = {
	url?: string | null;
} & { [key: string]: unknown };
type Out_NeonAuthWebhookConfig = {
	enabled?: boolean | null;
	webhook_url?: string | null;
	enabled_events?: Array<
		| 'user.before_create'
		| 'user.created'
		| 'send.otp'
		| 'send.magic_link'
		| 'organization.invitation.created'
		| 'organization.invitation.accepted'
		| 'phone_number.verified'
		| (string & {})
	> | null;
	timeout_seconds?: number | null;
} & { [key: string]: unknown };
type Out_NeonFunction = {
	id?: string | null;
	slug?: string | null;
	name?: string | null;
	invocation_url?: string | null;
	current_deployment?: Out_NeonFunctionDeployment | null;
	active_deployment?: Out_NeonFunctionDeployment | null;
	created_at?: string | null;
} & { [key: string]: unknown };
type Out_NeonFunctionDeployment = {
	id?: number | null;
	status?:
		| 'pending'
		| 'building'
		| 'completed'
		| 'failed'
		| (string & {})
		| null;
	memory_mib?: number | null;
	concurrency?: number | null;
	runtime?: string | null;
	created_at?: string | null;
	environment?: Array<string> | null;
	secrets?: Array<string> | null;
	config?: { [key: string]: string } | null;
	error?: string | null;
} & { [key: string]: unknown };
type Out_NeonFunctionDeploymentResponse = {
	deployment?: Out_NeonFunctionDeployment | null;
} & { [key: string]: unknown };
type Out_NeonFunctionResponse = {
	function?: Out_NeonFunction | null;
} & { [key: string]: unknown };
type Out_NeonFunctionsListResponse = {
	functions?: Array<Out_NeonFunction> | null;
} & { [key: string]: unknown };
type Out_Operation = {
	id?: string | null;
	project_id?: string | null;
	branch_id?: string | null;
	endpoint_id?: string | null;
	action?: Out_OperationAction | null;
	status?: Out_OperationStatus | null;
	error?: string | null;
	failures_count?: number | null;
	retry_at?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	total_duration_ms?: number | null;
} & { [key: string]: unknown };
type Out_OperationAction =
	| 'create_compute'
	| 'create_timeline'
	| 'start_compute'
	| 'suspend_compute'
	| 'apply_config'
	| 'check_availability'
	| 'delete_timeline'
	| 'create_branch'
	| 'import_data'
	| 'tenant_ignore'
	| 'tenant_attach'
	| 'tenant_detach'
	| 'tenant_detach_safekeepers'
	| 'tenant_attach_safekeepers'
	| 'tenant_reattach'
	| 'replace_safekeeper'
	| 'disable_maintenance'
	| 'apply_storage_config'
	| 'prepare_secondary_pageserver'
	| 'switch_pageserver'
	| 'detach_parent_branch'
	| 'timeline_archive'
	| 'timeline_unarchive'
	| 'start_reserved_compute'
	| 'sync_dbs_and_roles_from_compute'
	| 'apply_schema_from_branch'
	| 'timeline_mark_invisible'
	| 'timeline_update_protected_config'
	| 'prewarm_replica'
	| 'promote_replica'
	| 'set_storage_non_dirty'
	| 'swap_binding_id'
	| 'finalize_migration'
	| 'mark_migration_prepared'
	| 'update_catalog'
	| 'epc_sync'
	| 'epc_endpoint_intent'
	| (string & {});
type Out_OperationResponse = {
	operation?: Out_Operation | null;
} & { [key: string]: unknown };
type Out_OperationStatus =
	| 'scheduling'
	| 'running'
	| 'finished'
	| 'failed'
	| 'error'
	| 'cancelling'
	| 'cancelled'
	| 'skipped'
	| (string & {});
type Out_OperationsResponse = {
	operations?: Array<Out_Operation> | null;
} & { [key: string]: unknown };
type Out_OrgApiKeyCreateResponse = Out_ApiKeyCreateResponse &
	({
		project_id?: string | null;
	} & { [key: string]: unknown });
type Out_OrgApiKeyRevokeResponse = Out_ApiKeyRevokeResponse &
	({
		project_id?: string | null;
	} & { [key: string]: unknown });
type Out_OrgApiKeysListResponseItem = Out_ApiKeysListResponseItem &
	({
		project_id?: string | null;
	} & { [key: string]: unknown });
type Out_Organization = {
	id?: string | null;
	name?: string | null;
	handle?: string | null;
	plan?: string | null;
	created_at?: string | null;
	managed_by?: string | null;
	updated_at?: string | null;
	allow_hipaa_projects?: boolean | null;
	require_mfa?: boolean | null;
	sso_enforcement_grace_until?: string | null | null;
} & { [key: string]: unknown };
type Out_OrganizationInvitationsResponse = {
	invitations?: Array<Out_Invitation> | null;
} & { [key: string]: unknown };
type Out_OrganizationMembersResponse = {
	members?: Array<Out_MemberWithUser> | null;
} & { [key: string]: unknown };
type Out_OrganizationsResponse = {
	organizations?: Array<Out_Organization> | null;
} & { [key: string]: unknown };
type Out_Pagination = {
	cursor?: string | null;
} & { [key: string]: unknown };
type Out_PaginationResponse = {
	pagination?: Out_Pagination | null;
} & { [key: string]: unknown };
type Out_PaymentSource = {
	type?: string | null;
	card?: Out_PaymentSourceBankCard | null;
} & { [key: string]: unknown };
type Out_PaymentSourceBankCard = {
	last4?: string | null;
	brand?:
		| 'amex'
		| 'diners'
		| 'discover'
		| 'jcb'
		| 'mastercard'
		| 'unionpay'
		| 'unknown'
		| 'visa'
		| (string & {})
		| null;
	exp_month?: number | null;
	exp_year?: number | null;
} & { [key: string]: unknown };
type Out_PgSettingsData = { [key: string]: string };
type Out_PgVersion = number;
type Out_PlanDetails = {
	name?: string | null;
	version?: Out_PlanVersion | null;
} & { [key: string]: unknown };
type Out_PlanVersion = {
	major?: number | null;
	minor?: number | null;
} & { [key: string]: unknown };
type Out_PreloadLibraries = {
	use_defaults?: boolean | null;
	enabled_libraries?: Array<string> | null;
} & { [key: string]: unknown };
type Out_PresignResponse = {
	url?: string | null;
	method?: string | null;
	headers?: { [key: string]: string } | null;
	expires_at?: string | null;
} & { [key: string]: unknown };
type Out_Project = {
	data_transfer_bytes?: number | null;
	written_data_bytes?: number | null;
	compute_time_seconds?: number | null;
	active_time_seconds?: number | null;
	id?: string | null;
	platform_id?: string | null;
	region_id?: string | null;
	name?: string | null;
	provisioner?: Out_Provisioner | null;
	default_endpoint_settings?: Out_DefaultEndpointSettings | null;
	settings?: Out_ProjectSettingsData | null;
	pg_version?: Out_PgVersion | null;
	proxy_host?: string | null;
	branch_logical_size_limit?: number | null;
	branch_logical_size_limit_bytes?: number | null;
	store_passwords?: boolean | null;
	maintenance_starts_at?: string | null;
	creation_source?: string | null;
	history_retention_seconds?: number | null;
	created_at?: string | null;
	updated_at?: string | null;
	consumption_period_start?: string | null;
	consumption_period_end?: string | null;
	owner_id?: string | null;
	owner?: Out_ProjectOwnerData | null;
	compute_last_active_at?: string | null;
	org_id?: string | null;
	maintenance_scheduled_for?: string | null;
	hipaa_enabled_at?: string | null;
	effective_project_permission?: Out_ProjectPermissionLevel | null | null;
} & { [key: string]: unknown };
type Out_ProjectAuditLogLevel = 'base' | 'extended' | 'full' | (string & {});
type Out_ProjectBranchLogFieldValuesResponse = {
	values?: Array<string> | null;
	is_truncated?: boolean | null;
} & { [key: string]: unknown };
type Out_ProjectBranchLogFieldsResponse = {
	fields?: Array<string> | null;
} & { [key: string]: unknown };
type Out_ProjectBranchLogRecord = {
	timestamp?: string | null;
	message?: string | null;
	source?: Out_ProjectBranchLogSource | null;
	entity_id?: string | null;
	service_name?: string | null;
	scope_name?: string | null;
	severity_number?: number | null;
	severity_text?: string | null;
	trace_id?: string | null;
	span_id?: string | null;
	attributes?: { [key: string]: unknown } | null;
} & { [key: string]: unknown };
type Out_ProjectBranchLogSource =
	| 'function'
	| 'storage'
	| 'pg_endpoint'
	| 'neon_auth'
	| 'ai_gateway'
	| (string & {});
type Out_ProjectBranchLogsQueryResponse = {
	logs?: Array<Out_ProjectBranchLogRecord> | null;
	next_cursor?: string | null;
	is_truncated?: boolean | null;
} & { [key: string]: unknown };
type Out_ProjectJWKSResponse = {
	jwks?: Array<Out_JWKS> | null;
} & { [key: string]: unknown };
type Out_ProjectListItem = {
	id?: string | null;
	platform_id?: string | null;
	region_id?: string | null;
	name?: string | null;
	provisioner?: Out_Provisioner | null;
	default_endpoint_settings?: Out_DefaultEndpointSettings | null;
	settings?: Out_ProjectSettingsData | null;
	pg_version?: Out_PgVersion | null;
	proxy_host?: string | null;
	branch_logical_size_limit?: number | null;
	branch_logical_size_limit_bytes?: number | null;
	store_passwords?: boolean | null;
	active_time?: number | null;
	maintenance_starts_at?: string | null;
	creation_source?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	owner_id?: string | null;
	compute_last_active_at?: string | null;
	org_id?: string | null;
	org_name?: string | null;
	history_retention_seconds?: number | null;
	hipaa_enabled_at?: string | null;
	deleted_at?: string | null;
	recoverable_until?: string | null;
	effective_project_permission?: Out_ProjectPermissionLevel | null | null;
} & { [key: string]: unknown };
type Out_ProjectMember = {
	member_id?: string | null;
	user_id?: string | null;
	email?: string | null;
	name?: string | null;
	org_role?: Out_ProjectMemberOrgRole | null;
	project_role?: Out_ProjectRole | null;
	org_default_project_permission?: Out_ProjectPermissionLevel | null;
	explicit_project_permission?: Out_ProjectPermissionLevel | null;
	effective_project_permission?: Out_ProjectPermissionLevel | null;
	grant_source?: Out_ProjectMemberGrantSource | null;
} & { [key: string]: unknown };
type Out_ProjectMemberGrantSource =
	| 'explicit'
	| 'org_role_default'
	| 'org_admin_override'
	| 'unassigned'
	| (string & {});
type Out_ProjectMemberOrgRole =
	| 'admin'
	| 'member'
	| 'editor'
	| 'viewer'
	| 'collaborator'
	| (string & {});
type Out_ProjectMemberRoleResponse = {
	project_id?: string | null;
	member_id?: string | null;
	user_id?: string | null;
	email?: string | null;
	name?: string | null;
	org_role?: Out_ProjectMemberOrgRole | null;
	project_role?: Out_ProjectRole | null;
	org_default_project_permission?: Out_ProjectPermissionLevel | null;
	explicit_project_permission?: Out_ProjectPermissionLevel | null;
	effective_project_permission?: Out_ProjectPermissionLevel | null;
	credential_rotation_recommended?: boolean | null;
	org_api_key_rotation_recommended?: boolean | null;
} & { [key: string]: unknown };
type Out_ProjectMembers = {
	project_members?: Array<Out_ProjectMember> | null;
	pagination?: Out_CursorPagination | null;
} & { [key: string]: unknown };
type Out_ProjectOwnerData = {
	email?: string | null;
	name?: string | null;
	branches_limit?: number | null;
	subscription_type?: Out_BillingSubscriptionType | null;
} & { [key: string]: unknown };
type Out_ProjectPermission = {
	id?: string | null;
	granted_to_email?: string | null;
	granted_at?: string | null;
	revoked_at?: string | null;
} & { [key: string]: unknown };
type Out_ProjectPermissionLevel = 'VIEWER' | 'EDITOR' | 'ADMIN' | (string & {});
type Out_ProjectPermissions = {
	project_permissions?: Array<Out_ProjectPermission> | null;
} & { [key: string]: unknown };
type Out_ProjectQuota = {
	active_time_seconds?: number | null;
	compute_time_seconds?: number | null;
	written_data_bytes?: number | null;
	data_transfer_bytes?: number | null;
	logical_size_bytes?: number | null;
} & { [key: string]: unknown };
type Out_ProjectRecoverResponse = Out_ProjectResponse & Out_BranchesResponse;
type Out_ProjectResponse = {
	project?: Out_Project | null;
} & { [key: string]: unknown };
type Out_ProjectRole = 'viewer' | 'editor' | 'admin' | (string & {});
type Out_ProjectSettingsData = {
	postgres_telemetry_enabled?: boolean | null;
	quota?: Out_ProjectQuota | null;
	allowed_ips?: Out_AllowedIps | null;
	enable_logical_replication?: boolean | null;
	maintenance_window?: Out_MaintenanceWindow | null;
	block_public_connections?: boolean | null;
	block_vpc_connections?: boolean | null;
	audit_log_level?: Out_ProjectAuditLogLevel | null;
	hipaa?: boolean | null;
	preload_libraries?: Out_PreloadLibraries | null;
} & { [key: string]: unknown };
type Out_ProjectTransferRequestResponse = {
	id?: string | null;
	project_id?: string | null;
	created_at?: string | null;
	expires_at?: string | null;
} & { [key: string]: unknown };
type Out_ProjectsApplicationsMapResponse = {
	applications?: { [key: string]: Array<Out_ApplicationType> } | null;
} & { [key: string]: unknown };
type Out_ProjectsCountResponse = {
	count?: number | null;
} & { [key: string]: unknown };
type Out_ProjectsIntegrationsMapResponse = {
	integrations?: { [key: string]: Array<Out_ApplicationType> } | null;
} & { [key: string]: unknown };
type Out_ProjectsResponse = {
	projects?: Array<Out_ProjectListItem> | null;
	unavailable_project_ids?: Array<string> | null;
} & { [key: string]: unknown };
type Out_Provisioner = string;
type Out_Realtime = {
	enabled?: boolean | null;
	pending?: boolean | null;
	invocation_url?: string | null;
	revision?: number | null;
	allowed_origins?: Array<string> | null;
} & { [key: string]: unknown };
type Out_RealtimeSecret = {
	secret?: string | null;
	pending?: boolean | null;
} & { [key: string]: unknown };
type Out_RegionResponse = {
	region_id?: string | null;
	name?: string | null;
	default?: boolean | null;
	geo_lat?: string | null;
	geo_long?: string | null;
} & { [key: string]: unknown };
type Out_RegionVPCEndpointServicesResponse = {
	region_id?: string | null;
	vpc_endpoint_service_names?: Array<string> | null;
} & { [key: string]: unknown };
type Out_Role = {
	branch_id?: string | null;
	name?: string | null;
	password?: string | null;
	protected?: boolean | null;
	authentication_method?: string | null;
	created_at?: string | null;
	updated_at?: string | null;
} & { [key: string]: unknown };
type Out_RoleOperations = Out_RoleResponse & Out_OperationsResponse;
type Out_RolePasswordResponse = {
	password?: string | null;
} & { [key: string]: unknown };
type Out_RoleResponse = {
	role?: Out_Role | null;
} & { [key: string]: unknown };
type Out_RolesResponse = {
	roles?: Array<Out_Role> | null;
} & { [key: string]: unknown };
type Out_RotateCredentialResponse = {
	token_id?: string | null;
	token_id_short?: string | null;
	name?: string | null;
	api_token?: string | null;
	s3_secret_access_key?: string | null;
	scopes?: Array<Out_GrantedCredentialScope> | null;
	branch_id?: string | null;
	principal_type?: 'user' | (string & {}) | null;
	created_at?: string | null;
	expires_at?: string | null;
} & { [key: string]: unknown };
type Out_ScheduleTrigger = {
	type?: 'schedule' | (string & {}) | null;
	trigger_id?: Out_TriggerID | null;
	function_slug?: string | null;
	name?: string | null;
	function_path?: string | null;
	schedule?: Out_FunctionTriggerSchedule | null;
	enabled?: boolean | null;
	version?: number | null;
	next_run_at?: string | null | null;
	inherited?: boolean | null;
} & { [key: string]: unknown };
type Out_SendNeonAuthTestEmailResponse = {
	success?: boolean | null;
	error_message?: string | null;
} & { [key: string]: unknown };
type Out_SharedEmailServer = {
	sender_email?: string | null;
	sender_name?: string | null;
} & { [key: string]: unknown };
type Out_Snapshot = {
	id?: string | null;
	name?: string | null;
	lsn?: string | null;
	timestamp?: string | null;
	source_branch_id?: string | null;
	created_at?: string | null;
	expires_at?: string | null;
	manual?: boolean | null;
	full_size?: number | null;
	diff_size?: number | null;
} & { [key: string]: unknown };
type Out_SpendingLimitEnforcementStatus =
	| 'off'
	| 'pending'
	| 'applied'
	| (string & {});
type Out_SpendingLimitResponse = {
	spending_limit_cents?: number | null | null;
	spending_limit_enabled?: boolean | null;
	current_usage_cents?: number | null | null;
	usage_observed_at?: string | null | null;
	invoice_period_id?: string | null;
	status?: Out_SpendingLimitStatus | null;
	enforcement_status?: Out_SpendingLimitEnforcementStatus | null;
	period_ends_at?: string | null;
	monitoring_delay?: string | null;
	warning?: string | null;
} & { [key: string]: unknown };
type Out_SpendingLimitStatus =
	| 'off'
	| 'pending'
	| 'active'
	| 'approaching'
	| 'reached'
	| (string & {});
type Out_StandardEmailServerResponse = {
	host?: string | null;
	port?: number | null;
	username?: string | null;
	password?: string | null;
	sender_email?: string | null;
	sender_name?: string | null;
} & { [key: string]: unknown };
type Out_StorageObjectCreatedTrigger = {
	type?: 'storage_object_created' | (string & {}) | null;
	trigger_id?: Out_TriggerID | null;
	function_slug?: string | null;
	name?: string | null;
	function_path?: string | null;
	storage_object_created?: Out_FunctionTriggerStorageObjectCreated | null;
	enabled?: boolean | null;
	version?: number | null;
	inherited?: boolean | null;
} & { [key: string]: unknown };
type Out_SuspendTimeoutSeconds = number;
type Out_Trigger = Out_ScheduleTrigger | Out_StorageObjectCreatedTrigger;
type Out_TriggerID = string;
type Out_TriggerResponse = {
	trigger?: Out_Trigger | null;
} & { [key: string]: unknown };
type Out_TriggersListResponse = {
	triggers?: Array<Out_Trigger> | null;
} & { [key: string]: unknown };
type Out_UpdateNeonAuthUserRoleResponse = {
	id?: string | null;
} & { [key: string]: unknown };
type Out_VPCEndpoint = {
	vpc_endpoint_id?: string | null;
	label?: string | null;
} & { [key: string]: unknown };
type Out_VPCEndpointDetails = {
	vpc_endpoint_id?: string | null;
	label?: string | null;
	state?: string | null;
	num_restricted_projects?: number | null;
	example_restricted_projects?: Array<string> | null;
} & { [key: string]: unknown };
type Out_VPCEndpointWithRegion = Out_VPCEndpoint &
	({
		region_id?: string | null;
	} & { [key: string]: unknown });
type Out_VPCEndpointsResponse = {
	endpoints?: Array<Out_VPCEndpoint> | null;
} & { [key: string]: unknown };
type Out_VPCEndpointsWithRegionResponse = {
	endpoints?: Array<Out_VPCEndpointWithRegion> | null;
} & { [key: string]: unknown };
export type NeonOperationInputs = {
	'aiGateway.getProjectBranchAiGateway': {
		project_id: string;
		branch_id: string;
	};
	'apiKeys.createApiKey': {
		key_name: string;
	};
	'apiKeys.listApiKeys': { [key: string]: unknown };
	'apiKeys.revokeApiKey': {
		key_id: number;
	};
	'auth.addBranchNeonAuthOauthProvider': {
		project_id: string;
		branch_id: string;
		id: In_NeonAuthOauthProviderId;
		client_id?: string;
		client_secret?: string;
		microsoft_tenant_id?: string;
		apple_team_id?: string;
		apple_key_id?: string;
	};
	'auth.addBranchNeonAuthTrustedDomain': {
		project_id: string;
		branch_id: string;
		domain: string;
		auth_provider: In_NeonAuthSupportedAuthProvider;
	};
	'auth.createBranchNeonAuthNewUser': {
		project_id: string;
		branch_id: string;
		email: string;
		name?: string;
	};
	'auth.createNeonAuth': {
		project_id: string;
		branch_id: string;
		auth_provider: In_NeonAuthSupportedAuthProvider;
		database_name?: string;
	};
	'auth.createNeonAuthOAuthClient': {
		project_id: string;
		branch_id: string;
		name: string;
		redirect_uris: Array<string>;
		type: In_NeonAuthOAuthClientType;
		resources: Array<string>;
		skip_consent?: boolean;
	};
	'auth.createNeonAuthProviderSDKKeys': {
		project_id: string;
		auth_provider: In_NeonAuthSupportedAuthProvider;
	};
	'auth.deleteBranchNeonAuthOauthProvider': {
		project_id: string;
		branch_id: string;
		oauth_provider_id: In_NeonAuthOauthProviderId;
	};
	'auth.deleteBranchNeonAuthTrustedDomain': {
		project_id: string;
		branch_id: string;
		auth_provider: In_NeonAuthSupportedAuthProvider;
		domains: Array<In_NeonAuthDeleteDomainFromRedirectURIWhitelistItem>;
	};
	'auth.deleteBranchNeonAuthUser': {
		project_id: string;
		branch_id: string;
		auth_user_id: string;
	};
	'auth.deleteNeonAuthDomainFromRedirectURIWhitelist': {
		project_id: string;
		auth_provider: In_NeonAuthSupportedAuthProvider;
		domains: Array<In_NeonAuthDeleteDomainFromRedirectURIWhitelistItem>;
	};
	'auth.deleteNeonAuthOAuthClient': {
		project_id: string;
		branch_id: string;
		client_id: string;
	};
	'auth.disableNeonAuth': {
		project_id: string;
		branch_id: string;
		delete_data?: boolean;
	};
	'auth.getAuthDetails': { [key: string]: unknown };
	'auth.getNeonAuth': {
		project_id: string;
		branch_id: string;
	};
	'auth.getNeonAuthAllowLocalhost': {
		project_id: string;
		branch_id: string;
	};
	'auth.getNeonAuthEmailAndPasswordConfig': {
		project_id: string;
		branch_id: string;
	};
	'auth.getNeonAuthEmailProvider': {
		project_id: string;
		branch_id: string;
	};
	'auth.getNeonAuthOAuthClient': {
		project_id: string;
		branch_id: string;
		client_id: string;
	};
	'auth.getNeonAuthOAuthProviderPlugin': {
		project_id: string;
		branch_id: string;
	};
	'auth.getNeonAuthPhoneNumberPlugin': {
		project_id: string;
		branch_id: string;
	};
	'auth.getNeonAuthPluginConfigs': {
		project_id: string;
		branch_id: string;
	};
	'auth.getNeonAuthWebhookConfig': {
		project_id: string;
		branch_id: string;
	};
	'auth.listBranchNeonAuthOauthProviders': {
		project_id: string;
		branch_id: string;
	};
	'auth.listBranchNeonAuthTrustedDomains': {
		project_id: string;
		branch_id: string;
	};
	'auth.listNeonAuthOAuthClients': {
		project_id: string;
		branch_id: string;
	};
	'auth.listNeonAuthOauthProviders': {
		project_id: string;
	};
	'auth.rotateNeonAuthOAuthClientSecret': {
		project_id: string;
		branch_id: string;
		client_id: string;
	};
	'auth.sendNeonAuthEmailProviderTest': {
		project_id: string;
		branch_id: string;
		recipient_email: string;
	};
	'auth.sendNeonAuthTestEmail': {
		project_id: string;
		branch_id: string;
		host: string;
		port: number;
		username: string;
		password: string;
		sender_email: string;
		sender_name: string;
		recipient_email: string;
	};
	'auth.transferNeonAuthProviderProject': {
		project_id: string;
		auth_provider: In_NeonAuthSupportedAuthProvider;
	};
	'auth.updateBranchNeonAuthOauthProvider': {
		project_id: string;
		branch_id: string;
		oauth_provider_id: In_NeonAuthOauthProviderId;
		client_id?: string;
		client_secret?: string;
		microsoft_tenant_id?: string;
		apple_team_id?: string;
		apple_key_id?: string;
	};
	'auth.updateNeonAuthAllowLocalhost': {
		project_id: string;
		branch_id: string;
		allow_localhost: boolean;
	};
	'auth.updateNeonAuthEmailAndPasswordConfig': {
		project_id: string;
		branch_id: string;
		enabled?: boolean;
		email_verification_method?: In_NeonAuthEmailVerificationMethod;
		require_email_verification?: boolean;
		auto_sign_in_after_verification?: boolean;
		send_verification_email_on_sign_up?: boolean;
		send_verification_email_on_sign_in?: boolean;
		disable_sign_up?: boolean;
		revoke_sessions_on_password_reset?: boolean;
	};
	'auth.updateNeonAuthEmailProvider': {
		project_id: string;
		branch_id: string;
		host?: string;
		port?: number;
		username?: string;
		password?: string;
		sender_email?: string | string;
		sender_name?: string;
	};
	'auth.updateNeonAuthMagicLinkPlugin': {
		project_id: string;
		branch_id: string;
		enabled?: boolean;
		expires_in?: number;
		disable_sign_up?: boolean;
	};
	'auth.updateNeonAuthOAuthClient': {
		project_id: string;
		branch_id: string;
		client_id: string;
		name?: string;
		redirect_uris?: Array<string>;
		skip_consent?: boolean;
		disabled?: boolean;
		resources?: Array<string>;
	};
	'auth.updateNeonAuthOAuthProviderPlugin': {
		project_id: string;
		branch_id: string;
		enabled?: boolean;
		login_page?: string;
		consent_page?: string;
		mcp?: In_NeonAuthOAuthProviderMcpUpdate;
		resources?: Array<In_NeonAuthOAuthProviderResource>;
	};
	'auth.updateNeonAuthOauthProvider': {
		project_id: string;
		oauth_provider_id: In_NeonAuthOauthProviderId;
		client_id?: string;
		client_secret?: string;
		microsoft_tenant_id?: string;
		apple_team_id?: string;
		apple_key_id?: string;
	};
	'auth.updateNeonAuthOrganizationPlugin': {
		project_id: string;
		branch_id: string;
		enabled?: boolean;
		organization_limit?: number;
		membership_limit?: number;
		creator_role?: 'admin' | 'owner';
		send_invitation_email?: boolean;
	};
	'auth.updateNeonAuthPhoneNumberPlugin': {
		project_id: string;
		branch_id: string;
		enabled?: boolean;
		otp_expires_in?: number;
	};
	'auth.updateNeonAuthUserRole': {
		project_id: string;
		branch_id: string;
		auth_user_id: string;
		roles: Array<string>;
	};
	'auth.updateNeonAuthWebhookConfig': {
		project_id: string;
		branch_id: string;
		enabled: boolean;
		webhook_url?: string;
		enabled_events?: Array<
			| 'user.before_create'
			| 'user.created'
			| 'send.otp'
			| 'send.magic_link'
			| 'organization.invitation.created'
			| 'organization.invitation.accepted'
			| 'phone_number.verified'
		>;
		timeout_seconds?: number;
	};
	'branches.countProjectBranches': {
		project_id: string;
		search?: string;
	};
	'branches.createProjectBranch': {
		project_id: string;
		endpoints?: Array<In_BranchCreateRequestEndpointOptions>;
		branch?: {
			parent_id?: string;
			name?: string;
			parent_lsn?: string;
			parent_timestamp?: string;
			protected?: boolean;
			realtime?: In_RealtimeOptions;
			archived?: boolean;
			init_source?: string;
			expires_at?: string;
		};
		annotation_value?: In_AnnotationValueData;
	};
	'branches.createProjectBranchAnonymized': {
		project_id: string;
		annotation_value?: In_AnnotationValueData;
		branch_create?: In_BranchCreateRequest;
		masking_rules?: Array<In_MaskingRule>;
		start_anonymization?: boolean;
	};
	'branches.deleteProjectBranch': {
		project_id: string;
		branch_id: string;
	};
	'branches.finalizeRestoreBranch': {
		project_id: string;
		branch_id: string;
		name?: string;
	};
	'branches.getAnonymizedBranchStatus': {
		project_id: string;
		branch_id: string;
	};
	'branches.getMaskingRules': {
		project_id: string;
		branch_id: string;
	};
	'branches.getProjectBranch': {
		project_id: string;
		branch_id: string;
	};
	'branches.getProjectBranchSchema': {
		project_id: string;
		branch_id: string;
		db_name: string;
		lsn?: string;
		timestamp?: string;
		format?: string;
	};
	'branches.getProjectBranchSchemaComparison': {
		project_id: string;
		branch_id: string;
		base_branch_id?: string;
		db_name: string;
		lsn?: string;
		timestamp?: string;
		base_lsn?: string;
		base_timestamp?: string;
	};
	'branches.listProjectBranchEndpoints': {
		project_id: string;
		branch_id: string;
	};
	'branches.listProjectBranches': {
		project_id: string;
		search?: string;
		sort_by?: 'name' | 'created_at' | 'updated_at';
		cursor?: string;
		sort_order?: 'asc' | 'desc';
		limit?: number;
		include_deleted?: boolean;
	};
	'branches.restoreProjectBranch': {
		project_id: string;
		branch_id: string;
		source_branch_id: string;
		source_lsn?: string;
		source_timestamp?: string;
		preserve_under_name?: string;
	};
	'branches.setDefaultProjectBranch': {
		project_id: string;
		branch_id: string;
	};
	'branches.startAnonymization': {
		project_id: string;
		branch_id: string;
	};
	'branches.updateMaskingRules': {
		project_id: string;
		branch_id: string;
		masking_rules: Array<In_MaskingRule>;
	};
	'branches.updateProjectBranch': {
		project_id: string;
		branch_id: string;
		branch: {
			name?: string;
			protected?: boolean;
			expires_at?: string | null;
		};
	};
	'computeEndpoints.createProjectEndpoint': {
		project_id: string;
		endpoint: {
			branch_id: string;
			region_id?: string;
			type: In_EndpointType;
			settings?: In_EndpointSettingsData;
			autoscaling_limit_min_cu?: In_ComputeUnit;
			autoscaling_limit_max_cu?: In_ComputeUnit;
			provisioner?: In_Provisioner;
			disabled?: boolean;
			passwordless_access?: boolean;
			suspend_timeout_seconds?: In_SuspendTimeoutSeconds;
			name?: string;
		};
	};
	'computeEndpoints.deleteProjectEndpoint': {
		project_id: string;
		endpoint_id: string;
	};
	'computeEndpoints.getProjectEndpoint': {
		project_id: string;
		endpoint_id: string;
	};
	'computeEndpoints.listProjectEndpoints': {
		project_id: string;
	};
	'computeEndpoints.restartProjectEndpoint': {
		project_id: string;
		endpoint_id: string;
	};
	'computeEndpoints.startProjectEndpoint': {
		project_id: string;
		endpoint_id: string;
	};
	'computeEndpoints.suspendProjectEndpoint': {
		project_id: string;
		endpoint_id: string;
	};
	'computeEndpoints.updateProjectEndpoint': {
		project_id: string;
		endpoint_id: string;
		endpoint: {
			autoscaling_limit_min_cu?: In_ComputeUnit;
			autoscaling_limit_max_cu?: In_ComputeUnit;
			provisioner?: In_Provisioner;
			settings?: In_EndpointSettingsData;
			disabled?: boolean;
			passwordless_access?: boolean;
			suspend_timeout_seconds?: In_SuspendTimeoutSeconds;
			name?: string;
		};
	};
	'consumption.getConsumptionHistoryPerBranchV2': {
		cursor?: string;
		limit?: number;
		project_ids: Array<string>;
		branch_ids?: Array<string>;
		from: string;
		to: string;
		granularity: In_ConsumptionHistoryGranularity;
		org_id: string;
		metrics: In_ConsumptionHistoryQueryMetrics;
		group_by?: In_ConsumptionHistoryGroupBy;
	};
	'consumption.getConsumptionHistoryPerProject': {
		cursor?: string;
		limit?: number;
		project_ids?: Array<string>;
		from: string;
		to: string;
		granularity: In_ConsumptionHistoryGranularity;
		org_id?: string;
		include_v1_metrics?: boolean;
		metrics?: In_ConsumptionHistoryQueryMetrics;
	};
	'consumption.getConsumptionHistoryPerProjectV2': {
		cursor?: string;
		limit?: number;
		project_ids?: Array<string>;
		from: string;
		to: string;
		granularity: In_ConsumptionHistoryGranularity;
		org_id: string;
		metrics: In_ConsumptionHistoryQueryMetrics;
		group_by?: In_ConsumptionHistoryGroupBy;
	};
	'credentials.createCredential': {
		project_id: string;
		branch_id: string;
		name?: string;
		scopes: Array<In_CredentialScope>;
		principal_type: 'user';
		expires_at?: string;
	};
	'credentials.listCredentials': {
		project_id: string;
		branch_id: string;
	};
	'credentials.revealCredential': {
		project_id: string;
		branch_id: string;
		token_id: string;
	};
	'credentials.revokeCredential': {
		project_id: string;
		branch_id: string;
		token_id: string;
	};
	'credentials.rotateCredential': {
		project_id: string;
		branch_id: string;
		token_id: string;
	};
	'customDomains.deleteProjectBranchCustomDomain': {
		project_id: string;
		branch_id: string;
		domain: string;
	};
	'customDomains.listProjectBranchCustomDomains': {
		project_id: string;
		branch_id: string;
		cursor?: string;
		limit?: number;
	};
	'customDomains.registerProjectBranchCustomDomain': {
		project_id: string;
		branch_id: string;
		domain: string;
		entity_type: string;
		entity_id: string;
	};
	'dataApi.createProjectBranchDataAPI': {
		project_id: string;
		branch_id: string;
		database_name: string;
		auth_provider?: 'neon_auth' | 'external';
		jwks_url?: string;
		provider_name?: string;
		jwt_audience?: string;
		add_default_grants?: boolean;
		skip_auth_schema?: boolean;
		settings?: In_DataAPISettings;
	};
	'dataApi.deleteProjectBranchDataAPI': {
		project_id: string;
		branch_id: string;
		database_name: string;
	};
	'dataApi.getProjectBranchDataAPI': {
		project_id: string;
		branch_id: string;
		database_name: string;
	};
	'dataApi.updateProjectBranchDataAPI': {
		project_id: string;
		branch_id: string;
		database_name: string;
		settings?: In_DataAPISettings;
	};
	'databases.createProjectBranchDatabase': {
		project_id: string;
		branch_id: string;
		database: {
			name: string;
			owner_name: string;
		};
	};
	'databases.deleteProjectBranchDatabase': {
		project_id: string;
		branch_id: string;
		database_name: string;
	};
	'databases.getProjectBranchDatabase': {
		project_id: string;
		branch_id: string;
		database_name: string;
	};
	'databases.listProjectBranchDatabases': {
		project_id: string;
		branch_id: string;
	};
	'databases.updateProjectBranchDatabase': {
		project_id: string;
		branch_id: string;
		database_name: string;
		database: {
			name?: string;
			owner_name?: string;
		};
	};
	'functions.createProjectBranchFunctionDeployment': {
		project_id: string;
		branch_id: string;
		slug: string;
		zip?: FileInput;
		runtime?: 'nodejs24' | 'python314';
		environment?: string;
		config?: string;
		concurrency?: number;
	};
	'functions.deleteProjectBranchFunction': {
		project_id: string;
		branch_id: string;
		slug: string;
	};
	'functions.getProjectBranchFunction': {
		project_id: string;
		branch_id: string;
		slug: string;
	};
	'functions.listProjectBranchFunctions': {
		project_id: string;
		branch_id: string;
		cursor?: string;
		limit?: number;
	};
	'functions.updateProjectBranchFunction': {
		project_id: string;
		branch_id: string;
		slug: string;
		name: string | null;
	};
	'logs.listProjectBranchLogFieldValues': {
		project_id: string;
		branch_id: string;
		field_name: string;
		since?: In_ProjectBranchLogDuration;
		start_time?: string;
		end_time?: string;
		source?: In_ProjectBranchLogSource;
		limit?: number;
	};
	'logs.listProjectBranchLogFields': {
		project_id: string;
		branch_id: string;
	};
	'logs.queryProjectBranchLogs': {
		project_id: string;
		branch_id: string;
		since?: In_ProjectBranchLogDuration;
		start_time?: string;
		end_time?: string;
		limit?: number;
		cursor?: string;
		sort_order?: 'asc' | 'desc';
		source?: In_ProjectBranchLogSource;
		service_name?: string;
		scope_name?: string;
		minimum_severity?: In_ProjectBranchLogSeverity;
		severity_text?: string;
		body_contains?: string;
		trace_id?: string;
		logql?: string;
	};
	'logs.updateNeonAuthLogsExport': {
		project_id: string;
		branch_id: string;
		enabled: boolean;
	};
	'organizations.createOrgApiKey': {
		org_id: string;
		key_name: string;
		project_id?: string;
	};
	'organizations.createOrganizationInvitations': {
		org_id: string;
		invitations: Array<In_OrganizationInviteCreateRequest>;
	};
	'organizations.deleteOrganizationSpendingLimit': {
		org_id: string;
	};
	'organizations.disableOrganizationSpendingLimit': {
		org_id: string;
	};
	'organizations.getOrganization': {
		org_id: string;
	};
	'organizations.getOrganizationInvitations': {
		org_id: string;
	};
	'organizations.getOrganizationMember': {
		org_id: string;
		member_id: string;
	};
	'organizations.getOrganizationMembers': {
		org_id: string;
		sort_by?: 'email' | 'role' | 'joined_at';
		cursor?: string;
		sort_order?: 'asc' | 'desc';
		limit?: number;
	};
	'organizations.getOrganizationSpendingLimit': {
		org_id: string;
	};
	'organizations.listOrgApiKeys': {
		org_id: string;
	};
	'organizations.removeOrganizationMember': {
		org_id: string;
		member_id: string;
	};
	'organizations.revokeOrgApiKey': {
		org_id: string;
		key_id: number;
	};
	'organizations.setOrganizationSpendingLimit': {
		org_id: string;
		spending_limit_cents: number;
		spending_limit_enabled?: boolean;
	};
	'organizations.transferProjectsFromOrgToOrg': {
		source_org_id: string;
		destination_org_id: string;
		project_ids: Array<string>;
	};
	'organizations.transferProjectsFromUserToOrg': {
		destination_org_id: string;
		project_ids: Array<string>;
	};
	'organizations.updateOrganizationMember': {
		org_id: string;
		member_id: string;
		role: In_MemberRole;
	};
	'projects.acceptProjectTransferRequest': {
		project_id: string;
		request_id: string;
		org_id?: string;
	};
	'projects.addProjectJWKS': {
		project_id: string;
		jwks_url: string;
		provider_name: string;
		branch_id?: string;
		jwt_audience?: string;
		skip_role_creation?: boolean;
	};
	'projects.countProjects': {
		org_id?: string;
	};
	'projects.createProject': {
		project: {
			settings?: In_ProjectSettingsData;
			name?: string;
			realtime?: In_RealtimeOptions;
			branch?: {
				name?: string;
				role_name?: string;
				database_name?: string;
				annotations?: In_AnnotationValueData;
			};
			autoscaling_limit_min_cu?: In_ComputeUnit;
			autoscaling_limit_max_cu?: In_ComputeUnit;
			provisioner?: In_Provisioner;
			region_id?: string;
			default_endpoint_settings?: In_DefaultEndpointSettings;
			pg_version?: In_PgVersion;
			store_passwords?: boolean;
			history_retention_seconds?: number;
			org_id?: string;
		};
	};
	'projects.createProjectTransferRequest': {
		project_id: string;
		ttl_seconds?: number;
	};
	'projects.deleteProject': {
		project_id: string;
	};
	'projects.deleteProjectJWKS': {
		project_id: string;
		jwks_id: string;
	};
	'projects.getAvailablePreloadLibraries': {
		project_id: string;
	};
	'projects.getConnectionURI': {
		project_id: string;
		branch_id?: string;
		endpoint_id?: string;
		database_name: string;
		role_name: string;
		pooled?: boolean;
	};
	'projects.getProject': {
		project_id: string;
	};
	'projects.getProjectAdvisorSecurityIssues': {
		project_id: string;
		branch_id?: string;
		database_name?: string;
		category?: In_AdvisorCategory;
		min_severity?: 'INFO' | 'WARN' | 'ERROR';
	};
	'projects.getProjectJWKS': {
		project_id: string;
	};
	'projects.getProjectOperation': {
		project_id: string;
		operation_id: string;
	};
	'projects.grantPermissionToProject': {
		project_id: string;
		email: string;
	};
	'projects.listProjectMembers': {
		project_id: string;
		cursor?: string;
		limit?: number;
	};
	'projects.listProjectOperations': {
		cursor?: string;
		limit?: number;
		project_id: string;
	};
	'projects.listProjectPermissions': {
		project_id: string;
	};
	'projects.listProjects': {
		cursor?: string;
		limit?: number;
		search?: string;
		org_id?: string;
		timeout?: number;
		recoverable?: boolean;
	};
	'projects.listSharedProjects': {
		cursor?: string;
		limit?: number;
		search?: string;
		timeout?: number;
	};
	'projects.recoverProject': {
		project_id: string;
	};
	'projects.removeProjectMemberRole': {
		project_id: string;
		member_id: string;
		confirm_self_lockout?: boolean;
	};
	'projects.revokePermissionFromProject': {
		project_id: string;
		permission_id: string;
	};
	'projects.setProjectMemberRole': {
		project_id: string;
		member_id: string;
		confirm_self_demotion?: boolean;
		role: In_ProjectRole;
	};
	'projects.updateProject': {
		project_id: string;
		project: {
			settings?: In_ProjectSettingsData;
			name?: string;
			default_endpoint_settings?: In_DefaultEndpointSettings;
			history_retention_seconds?: number;
		};
	};
	'realtime.disableProjectBranchRealtime': {
		project_id: string;
		branch_id: string;
	};
	'realtime.enableProjectBranchRealtime': {
		project_id: string;
		branch_id: string;
		allowed_origins?: Array<string>;
	};
	'realtime.getProjectBranchRealtime': {
		project_id: string;
		branch_id: string;
	};
	'realtime.getProjectBranchRealtimeSecret': {
		project_id: string;
		branch_id: string;
	};
	'realtime.rotateProjectBranchRealtimeSecret': {
		project_id: string;
		branch_id: string;
	};
	'regions.getActiveRegions': {
		org_id?: string;
	};
	'roles.createProjectBranchRole': {
		project_id: string;
		branch_id: string;
		role: {
			name: string;
			no_login?: boolean;
		};
	};
	'roles.deleteProjectBranchRole': {
		project_id: string;
		branch_id: string;
		role_name: string;
	};
	'roles.getProjectBranchRole': {
		project_id: string;
		branch_id: string;
		role_name: string;
	};
	'roles.getProjectBranchRolePassword': {
		project_id: string;
		branch_id: string;
		role_name: string;
	};
	'roles.listProjectBranchRoles': {
		project_id: string;
		branch_id: string;
	};
	'roles.resetProjectBranchRolePassword': {
		project_id: string;
		branch_id: string;
		role_name: string;
	};
	'roles.updateProjectBranchRole': {
		project_id: string;
		branch_id: string;
		role_name: string;
		idempotency_key?: string;
		role: {
			type?: 'password' | 'oidc';
		};
	};
	'snapshots.createSnapshot': {
		project_id: string;
		branch_id: string;
		lsn?: string;
		timestamp?: string;
		name?: string;
		expires_at?: string;
	};
	'snapshots.deleteSnapshot': {
		project_id: string;
		snapshot_id: string;
	};
	'snapshots.getSnapshotSchedule': {
		project_id: string;
		branch_id: string;
	};
	'snapshots.listSnapshots': {
		project_id: string;
	};
	'snapshots.restoreSnapshot': {
		project_id: string;
		snapshot_id: string;
		name?: string;
		body_name?: string;
		target_branch_id?: string;
		finalize_restore?: boolean;
	};
	'snapshots.setSnapshotSchedule': {
		project_id: string;
		branch_id: string;
		schedule: Array<In_BackupScheduleItem>;
	};
	'snapshots.updateSnapshot': {
		project_id: string;
		snapshot_id: string;
		snapshot: {
			name?: string;
			expires_at?: string | null;
		};
	};
	'storage.createProjectBranchBucket': {
		project_id: string;
		branch_id: string;
		name: string;
		access_level?: 'private' | 'public_read';
	};
	'storage.deleteProjectBranchBucket': {
		project_id: string;
		branch_id: string;
		bucket_name: string;
	};
	'storage.deleteProjectBranchBucketObject': {
		project_id: string;
		branch_id: string;
		bucket_name: string;
		object_key: string;
	};
	'storage.deleteProjectBranchBucketObjectsByPrefix': {
		project_id: string;
		branch_id: string;
		bucket_name: string;
		prefix: string;
	};
	'storage.getProjectBranchBucketObject': {
		project_id: string;
		branch_id: string;
		bucket_name: string;
		object_key: string;
	};
	'storage.getProjectBranchStorage': {
		project_id: string;
		branch_id: string;
	};
	'storage.listProjectBranchBucketObjects': {
		project_id: string;
		branch_id: string;
		bucket_name: string;
		prefix?: string;
		delimiter?: string;
		cursor?: string;
		limit?: number;
	};
	'storage.listProjectBranchBuckets': {
		project_id: string;
		branch_id: string;
	};
	'storage.presignProjectBranchBucketObject': {
		project_id: string;
		branch_id: string;
		bucket_name: string;
		object_key: string;
		operation: 'upload' | 'download';
		content_type?: string;
		expires_in_seconds?: number;
	};
	'triggers.createProjectBranchTrigger': {
		project_id: string;
		branch_id: string;
		type: 'schedule' | 'storage_object_created';
		function_slug: string;
		name: string;
		function_path?: string;
		schedule?: In_FunctionTriggerSchedule;
		enabled?: boolean | boolean;
		storage_object_created?: In_FunctionTriggerStorageObjectCreated;
	};
	'triggers.deleteProjectBranchTrigger': {
		project_id: string;
		branch_id: string;
		trigger_id: In_TriggerID;
	};
	'triggers.getProjectBranchTrigger': {
		project_id: string;
		branch_id: string;
		trigger_id: In_TriggerID;
	};
	'triggers.listProjectBranchTriggers': {
		project_id: string;
		branch_id: string;
	};
	'triggers.updateProjectBranchTrigger': {
		project_id: string;
		branch_id: string;
		trigger_id: In_TriggerID;
		type: 'schedule' | 'storage_object_created';
		function_slug?: string;
		name?: string;
		function_path?: string;
		schedule?: In_FunctionTriggerSchedule;
		enabled?: boolean | boolean;
		storage_object_created?: In_FunctionTriggerStorageObjectCreated;
	};
	'users.getCurrentUserInfo': { [key: string]: unknown };
	'users.getCurrentUserOrganizations': { [key: string]: unknown };
	'vpc.assignOrganizationVPCEndpoint': {
		org_id: string;
		region_id: string;
		vpc_endpoint_id: string;
		label: string;
	};
	'vpc.assignProjectVPCEndpoint': {
		project_id: string;
		vpc_endpoint_id: string;
		label: string;
	};
	'vpc.deleteOrganizationVPCEndpoint': {
		org_id: string;
		region_id: string;
		vpc_endpoint_id: string;
	};
	'vpc.deleteProjectVPCEndpoint': {
		project_id: string;
		vpc_endpoint_id: string;
	};
	'vpc.getOrganizationVPCEndpointDetails': {
		org_id: string;
		region_id: string;
		vpc_endpoint_id: string;
	};
	'vpc.getRegionVPCEndpointServices': {
		region_id: string;
		org_id?: string;
	};
	'vpc.listOrganizationVPCEndpoints': {
		org_id: string;
		region_id: string;
	};
	'vpc.listOrganizationVPCEndpointsAllRegions': {
		org_id: string;
	};
	'vpc.listProjectVPCEndpoints': {
		project_id: string;
	};
};
export type NeonOperationOutputs = {
	'aiGateway.getProjectBranchAiGateway': Out_BranchAiGateway;
	'apiKeys.createApiKey': Out_ApiKeyCreateResponse;
	'apiKeys.listApiKeys': Array<Out_ApiKeysListResponseItem>;
	'apiKeys.revokeApiKey': Out_ApiKeyRevokeResponse;
	'auth.addBranchNeonAuthOauthProvider': Out_NeonAuthOauthProvider;
	'auth.addBranchNeonAuthTrustedDomain': { [key: string]: unknown };
	'auth.createBranchNeonAuthNewUser': Out_NeonAuthCreateNewUserResponse;
	'auth.createNeonAuth': Out_NeonAuthCreateIntegrationResponse;
	'auth.createNeonAuthOAuthClient': Out_NeonAuthOAuthClientCreated;
	'auth.createNeonAuthProviderSDKKeys': Out_NeonAuthCreateIntegrationResponse;
	'auth.deleteBranchNeonAuthOauthProvider': { [key: string]: unknown };
	'auth.deleteBranchNeonAuthTrustedDomain': { [key: string]: unknown };
	'auth.deleteBranchNeonAuthUser': { [key: string]: unknown };
	'auth.deleteNeonAuthDomainFromRedirectURIWhitelist': {
		[key: string]: unknown;
	};
	'auth.deleteNeonAuthOAuthClient': { [key: string]: unknown };
	'auth.disableNeonAuth': { [key: string]: unknown };
	'auth.getAuthDetails': Out_AuthDetailsResponse;
	'auth.getNeonAuth': Out_NeonAuthIntegration;
	'auth.getNeonAuthAllowLocalhost': Out_NeonAuthAllowLocalhostResponse;
	'auth.getNeonAuthEmailAndPasswordConfig': Out_NeonAuthEmailAndPasswordConfig;
	'auth.getNeonAuthEmailProvider': Out_NeonAuthEmailServerConfigResponse;
	'auth.getNeonAuthOAuthClient': Out_NeonAuthOAuthClient;
	'auth.getNeonAuthOAuthProviderPlugin': Out_NeonAuthOAuthProviderConfig;
	'auth.getNeonAuthPhoneNumberPlugin': Out_NeonAuthPhoneNumberConfig;
	'auth.getNeonAuthPluginConfigs': Out_NeonAuthPluginConfigs;
	'auth.getNeonAuthWebhookConfig': Out_NeonAuthWebhookConfig;
	'auth.listBranchNeonAuthOauthProviders': Out_ListNeonAuthOauthProvidersResponse;
	'auth.listBranchNeonAuthTrustedDomains': Out_NeonAuthRedirectURIWhitelistResponse;
	'auth.listNeonAuthOAuthClients': Out_ListNeonAuthOAuthClientsResponse;
	'auth.listNeonAuthOauthProviders': Out_ListNeonAuthOauthProvidersResponse;
	'auth.rotateNeonAuthOAuthClientSecret': Out_NeonAuthOAuthClientSecret;
	'auth.sendNeonAuthEmailProviderTest': Out_SendNeonAuthTestEmailResponse;
	'auth.sendNeonAuthTestEmail': Out_SendNeonAuthTestEmailResponse;
	'auth.transferNeonAuthProviderProject': Out_NeonAuthTransferAuthProviderProjectResponse;
	'auth.updateBranchNeonAuthOauthProvider': Out_NeonAuthOauthProvider;
	'auth.updateNeonAuthAllowLocalhost': Out_NeonAuthAllowLocalhostResponse;
	'auth.updateNeonAuthEmailAndPasswordConfig': Out_NeonAuthEmailAndPasswordConfig;
	'auth.updateNeonAuthEmailProvider': Out_NeonAuthEmailServerConfigResponse;
	'auth.updateNeonAuthMagicLinkPlugin': Out_NeonAuthMagicLinkConfig;
	'auth.updateNeonAuthOAuthClient': Out_NeonAuthOAuthClient;
	'auth.updateNeonAuthOAuthProviderPlugin': Out_NeonAuthOAuthProviderConfig;
	'auth.updateNeonAuthOauthProvider': Out_NeonAuthOauthProvider;
	'auth.updateNeonAuthOrganizationPlugin': Out_NeonAuthOrganizationConfig;
	'auth.updateNeonAuthPhoneNumberPlugin': Out_NeonAuthPhoneNumberConfig;
	'auth.updateNeonAuthUserRole': Out_UpdateNeonAuthUserRoleResponse;
	'auth.updateNeonAuthWebhookConfig': Out_NeonAuthWebhookConfig;
	'branches.countProjectBranches': Out_BranchesCountResponse;
	'branches.createProjectBranch': Out_BranchResponse &
		Out_EndpointsResponse &
		Out_OperationsResponse &
		Out_RolesResponse &
		Out_DatabasesResponse &
		Out_ConnectionURIsOptionalResponse;
	'branches.createProjectBranchAnonymized': Out_BranchResponse &
		Out_EndpointsResponse &
		Out_OperationsResponse &
		Out_RolesResponse &
		Out_DatabasesResponse &
		Out_ConnectionURIsOptionalResponse;
	'branches.deleteProjectBranch':
		| Out_BranchOperations
		| { [key: string]: unknown };
	'branches.finalizeRestoreBranch': Out_OperationsResponse;
	'branches.getAnonymizedBranchStatus': Out_AnonymizedBranchStatusResponse;
	'branches.getMaskingRules': Out_MaskingRulesResponse;
	'branches.getProjectBranch': Out_BranchResponse & Out_AnnotationResponse;
	'branches.getProjectBranchSchema': Out_BranchSchemaResponse;
	'branches.getProjectBranchSchemaComparison': Out_BranchSchemaCompareResponse;
	'branches.listProjectBranchEndpoints': Out_EndpointsResponse;
	'branches.listProjectBranches': Out_BranchesResponse &
		Out_AnnotationsMapResponse &
		Out_CursorPaginationResponse;
	'branches.restoreProjectBranch': Out_BranchOperations;
	'branches.setDefaultProjectBranch': Out_BranchOperations;
	'branches.startAnonymization': Out_AnonymizedBranchStatusResponse;
	'branches.updateMaskingRules': Out_MaskingRulesResponse;
	'branches.updateProjectBranch': Out_BranchOperations;
	'computeEndpoints.createProjectEndpoint': Out_EndpointOperations;
	'computeEndpoints.deleteProjectEndpoint':
		| Out_EndpointOperations
		| { [key: string]: unknown };
	'computeEndpoints.getProjectEndpoint': Out_EndpointResponse;
	'computeEndpoints.listProjectEndpoints': Out_EndpointsResponse;
	'computeEndpoints.restartProjectEndpoint': Out_EndpointOperations;
	'computeEndpoints.startProjectEndpoint': Out_EndpointOperations;
	'computeEndpoints.suspendProjectEndpoint': Out_EndpointOperations;
	'computeEndpoints.updateProjectEndpoint': Out_EndpointOperations;
	'consumption.getConsumptionHistoryPerBranchV2': Out_ConsumptionHistoryPerBranchV2Response &
		Out_PaginationResponse;
	'consumption.getConsumptionHistoryPerProject': Out_ConsumptionHistoryPerProjectResponse &
		Out_PaginationResponse;
	'consumption.getConsumptionHistoryPerProjectV2': Out_ConsumptionHistoryPerProjectV2Response &
		Out_PaginationResponse;
	'credentials.createCredential': Out_CreateCredentialResponse;
	'credentials.listCredentials': Out_ListCredentialsResponse;
	'credentials.revealCredential': Out_CredentialSecret;
	'credentials.revokeCredential': { [key: string]: unknown };
	'credentials.rotateCredential': Out_RotateCredentialResponse;
	'customDomains.deleteProjectBranchCustomDomain': { [key: string]: unknown };
	'customDomains.listProjectBranchCustomDomains': Out_CustomDomainsListResponse &
		Out_CursorPaginationResponse;
	'customDomains.registerProjectBranchCustomDomain': Out_CustomDomain;
	'dataApi.createProjectBranchDataAPI': Out_DataAPICreateResponse;
	'dataApi.deleteProjectBranchDataAPI': Out_EmptyResponse;
	'dataApi.getProjectBranchDataAPI': Out_DataAPIReponse;
	'dataApi.updateProjectBranchDataAPI': Out_EmptyResponse;
	'databases.createProjectBranchDatabase': Out_DatabaseOperations;
	'databases.deleteProjectBranchDatabase':
		| Out_DatabaseOperations
		| { [key: string]: unknown };
	'databases.getProjectBranchDatabase': Out_DatabaseResponse;
	'databases.listProjectBranchDatabases': Out_DatabasesResponse;
	'databases.updateProjectBranchDatabase': Out_DatabaseOperations;
	'functions.createProjectBranchFunctionDeployment': Out_NeonFunctionDeploymentResponse;
	'functions.deleteProjectBranchFunction': { [key: string]: unknown };
	'functions.getProjectBranchFunction': Out_NeonFunctionResponse;
	'functions.listProjectBranchFunctions': Out_NeonFunctionsListResponse &
		Out_CursorPaginationResponse;
	'functions.updateProjectBranchFunction': Out_NeonFunctionResponse;
	'logs.listProjectBranchLogFieldValues': Out_ProjectBranchLogFieldValuesResponse;
	'logs.listProjectBranchLogFields': Out_ProjectBranchLogFieldsResponse;
	'logs.queryProjectBranchLogs': Out_ProjectBranchLogsQueryResponse;
	'logs.updateNeonAuthLogsExport': Out_NeonAuthLogsExportConfig;
	'organizations.createOrgApiKey': Out_OrgApiKeyCreateResponse;
	'organizations.createOrganizationInvitations': Out_OrganizationInvitationsResponse;
	'organizations.deleteOrganizationSpendingLimit': Out_EmptyResponse;
	'organizations.disableOrganizationSpendingLimit': Out_SpendingLimitResponse;
	'organizations.getOrganization': Out_Organization;
	'organizations.getOrganizationInvitations': Out_OrganizationInvitationsResponse;
	'organizations.getOrganizationMember': Out_Member;
	'organizations.getOrganizationMembers': Out_OrganizationMembersResponse &
		Out_CursorPaginationResponse;
	'organizations.getOrganizationSpendingLimit': Out_SpendingLimitResponse;
	'organizations.listOrgApiKeys': Array<Out_OrgApiKeysListResponseItem>;
	'organizations.removeOrganizationMember': Out_EmptyResponse;
	'organizations.revokeOrgApiKey': Out_OrgApiKeyRevokeResponse;
	'organizations.setOrganizationSpendingLimit': Out_SpendingLimitResponse;
	'organizations.transferProjectsFromOrgToOrg': Out_EmptyResponse;
	'organizations.transferProjectsFromUserToOrg': Out_EmptyResponse;
	'organizations.updateOrganizationMember': Out_Member;
	'projects.acceptProjectTransferRequest': { [key: string]: unknown };
	'projects.addProjectJWKS': Out_JWKSCreationOperation;
	'projects.countProjects': Out_ProjectsCountResponse;
	'projects.createProject': Out_ProjectResponse &
		Out_ConnectionURIsResponse &
		Out_RolesResponse &
		Out_DatabasesResponse &
		Out_OperationsResponse &
		Out_BranchResponse &
		Out_EndpointsResponse;
	'projects.createProjectTransferRequest': Out_ProjectTransferRequestResponse;
	'projects.deleteProject': Out_ProjectResponse;
	'projects.deleteProjectJWKS': Out_JWKS;
	'projects.getAvailablePreloadLibraries': Out_AvailablePreloadLibraries;
	'projects.getConnectionURI': Out_ConnectionURIResponse;
	'projects.getProject': Out_ProjectResponse;
	'projects.getProjectAdvisorSecurityIssues': {
		issues?: Array<Out_AdvisorIssue> | null;
	} & { [key: string]: unknown };
	'projects.getProjectJWKS': Out_ProjectJWKSResponse;
	'projects.getProjectOperation': Out_OperationResponse;
	'projects.grantPermissionToProject': Out_ProjectPermission;
	'projects.listProjectMembers': Out_ProjectMembers;
	'projects.listProjectOperations': Out_OperationsResponse &
		Out_PaginationResponse;
	'projects.listProjectPermissions': Out_ProjectPermissions;
	'projects.listProjects': Out_ProjectsResponse &
		Out_PaginationResponse &
		Out_ProjectsApplicationsMapResponse &
		Out_ProjectsIntegrationsMapResponse;
	'projects.listSharedProjects': Out_ProjectsResponse & Out_PaginationResponse;
	'projects.recoverProject': Out_ProjectRecoverResponse;
	'projects.removeProjectMemberRole': Out_ProjectMemberRoleResponse;
	'projects.revokePermissionFromProject': Out_ProjectPermission;
	'projects.setProjectMemberRole': Out_ProjectMemberRoleResponse;
	'projects.updateProject': Out_ProjectResponse &
		Out_OperationsResponse &
		({
			failed_restart_endpoint_ids?: Array<string> | null;
		} & { [key: string]: unknown });
	'realtime.disableProjectBranchRealtime': { [key: string]: unknown };
	'realtime.enableProjectBranchRealtime': { [key: string]: unknown };
	'realtime.getProjectBranchRealtime': Out_Realtime;
	'realtime.getProjectBranchRealtimeSecret': Out_RealtimeSecret;
	'realtime.rotateProjectBranchRealtimeSecret': { [key: string]: unknown };
	'regions.getActiveRegions': Out_ActiveRegionsResponse;
	'roles.createProjectBranchRole': Out_RoleOperations;
	'roles.deleteProjectBranchRole':
		| Out_RoleOperations
		| { [key: string]: unknown };
	'roles.getProjectBranchRole': Out_RoleResponse;
	'roles.getProjectBranchRolePassword': Out_RolePasswordResponse;
	'roles.listProjectBranchRoles': Out_RolesResponse;
	'roles.resetProjectBranchRolePassword': Out_RoleOperations;
	'roles.updateProjectBranchRole': Out_RoleOperations;
	'snapshots.createSnapshot': {
		snapshot?: Out_Snapshot | null;
		operations?: Array<Out_Operation> | null;
	} & { [key: string]: unknown };
	'snapshots.deleteSnapshot': Out_OperationsResponse;
	'snapshots.getSnapshotSchedule': Out_BackupSchedule;
	'snapshots.listSnapshots': {
		snapshots?: Array<Out_Snapshot> | null;
	} & { [key: string]: unknown };
	'snapshots.restoreSnapshot': Out_BranchResponse &
		Out_EndpointsOptionalResponse &
		Out_OperationsResponse;
	'snapshots.setSnapshotSchedule': Out_EmptyResponse;
	'snapshots.updateSnapshot': {
		snapshot?: Out_Snapshot | null;
	} & { [key: string]: unknown };
	'storage.createProjectBranchBucket': Out_BucketResponse;
	'storage.deleteProjectBranchBucket': { [key: string]: unknown };
	'storage.deleteProjectBranchBucketObject': { [key: string]: unknown };
	'storage.deleteProjectBranchBucketObjectsByPrefix': Out_BucketObjectsDeletePrefixResponse;
	'storage.getProjectBranchBucketObject': string;
	'storage.getProjectBranchStorage': Out_BranchStorage;
	'storage.listProjectBranchBucketObjects': Out_BucketObjectsListResponse;
	'storage.listProjectBranchBuckets': Out_BucketsListResponse;
	'storage.presignProjectBranchBucketObject': Out_PresignResponse;
	'triggers.createProjectBranchTrigger': Out_TriggerResponse;
	'triggers.deleteProjectBranchTrigger': { [key: string]: unknown };
	'triggers.getProjectBranchTrigger': Out_TriggerResponse;
	'triggers.listProjectBranchTriggers': Out_TriggersListResponse;
	'triggers.updateProjectBranchTrigger': Out_TriggerResponse;
	'users.getCurrentUserInfo': Out_CurrentUserInfoResponse;
	'users.getCurrentUserOrganizations': Out_OrganizationsResponse;
	'vpc.assignOrganizationVPCEndpoint': { [key: string]: unknown };
	'vpc.assignProjectVPCEndpoint': { [key: string]: unknown };
	'vpc.deleteOrganizationVPCEndpoint': { [key: string]: unknown };
	'vpc.deleteProjectVPCEndpoint': { [key: string]: unknown };
	'vpc.getOrganizationVPCEndpointDetails': Out_VPCEndpointDetails;
	'vpc.getRegionVPCEndpointServices': Out_RegionVPCEndpointServicesResponse;
	'vpc.listOrganizationVPCEndpoints': Out_VPCEndpointsResponse;
	'vpc.listOrganizationVPCEndpointsAllRegions': Out_VPCEndpointsWithRegionResponse;
	'vpc.listProjectVPCEndpoints': Out_VPCEndpointsResponse;
};
export type NeonOperationId = keyof NeonOperationInputs;
