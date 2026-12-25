import { z } from 'zod';

// Some custom fields and future response attributes have no fixed shape in the API.
// JavaScript rounds whole numbers above 2^53, and a rounded ID is the ID of something else. Those have to come as text.
const identifier = z.union([z.string().min(1), z.number().int()]);
// An ID is one part of the address. It is checked here and encoded once, so nothing in it can lead to another address.
const safePart = (value: string | number) =>
	!/^\.{1,2}$|[/\\%?#]|[^\S ]|^ | $|[\x00-\x1f\x7f]/.test(String(value));
const segment = identifier.refine(
	(value) => safePart(value) && !String(value).includes(' '),
);
// This one can hold a slash, which goes out encoded.
const pathKey = z
	.string()
	.min(1)
	.refine((value) => value.split('/').every(safePart));
const recordId = z.union([z.string().min(1), z.number()]);
// Vendors send an empty ID where there is none.
const anyId = z.union([z.string(), z.number()]);
const dateTime = z.iso.datetime({ offset: true });

const awsRecord = z.looseObject({ user_arn: z.string().nullish() });
const azureRecord = z.looseObject({
	app_registration_client_id: anyId.nullish(),
	app_registration_name: z.string().nullish(),
});
const gcpRecord = z.looseObject({
	service_account_email: z.string().nullish(),
});
const cockroachCloudServicePrincipalsRecord = z.looseObject({
	aws: awsRecord.nullish(),
	azure: azureRecord.nullish(),
	gcp: gcpRecord.nullish(),
});
const auditLogMetadataRecord = z.looseObject({
	ip_address: z.string().nullish(),
});
const auditLogEntryRecord = z.looseObject({
	action: z.string().nullish(),
	cluster_id: anyId.nullish(),
	cluster_name: z.string().nullish(),
	created_at: z.string().nullish(),
	error: z.string().nullish(),
	id: anyId.nullish(),
	metadata: auditLogMetadataRecord.nullish(),
	payload: z.string().nullish(),
	service_account_name: z.string().nullish(),
	session_id: anyId.nullish(),
	source: z.string().nullish(),
	system_actor_name: z.string().nullish(),
	trace_id: anyId.nullish(),
	user_email: z.string().nullish(),
});
const dedicatedHardwareConfigRecord = z.looseObject({
	disk_iops: z.union([z.number(), z.string()]).nullish(),
	machine_type: z.string().nullish(),
	memory_gib: z.union([z.number(), z.string()]).nullish(),
	num_virtual_cpus: z.union([z.number(), z.string()]).nullish(),
	storage_gib: z.union([z.number(), z.string()]).nullish(),
});
const hostWarmPoolRecord = z.looseObject({
	count_per_region: z.union([z.number(), z.string()]).nullish(),
	region_targets: z
		.record(z.string(), z.union([z.number(), z.string()]))
		.nullish(),
});
const hostClusterConfigRecord = z.looseObject({
	disk_iops: z.union([z.number(), z.string()]).nullish(),
	machine_type: z.string().nullish(),
	memory_gib: z.union([z.number(), z.string()]).nullish(),
	num_virtual_cpus: z.union([z.number(), z.string()]).nullish(),
	storage_gib: z.union([z.number(), z.string()]).nullish(),
	warm_pool: hostWarmPoolRecord.nullish(),
});
const usageLimitsRecord = z.looseObject({
	provisioned_virtual_cpus: z.string().nullish(),
	request_unit_limit: z.string().nullish(),
	storage_mib_limit: z.string().nullish(),
});
const serverlessClusterConfigRecord = z.looseObject({
	routing_id: anyId.nullish(),
	upgrade_type: z.string().nullish(),
	usage_limits: usageLimitsRecord.nullish(),
});
const virtualClusterConfigRecord = z.looseObject({
	routing_id: anyId.nullish(),
	virtual_cpu_burst_limit: z.union([z.number(), z.string()]).nullish(),
	workspace_id: anyId.nullish(),
});
const clusterConfigRecord = z.looseObject({
	dedicated: dedicatedHardwareConfigRecord.nullish(),
	host: hostClusterConfigRecord.nullish(),
	serverless: serverlessClusterConfigRecord.nullish(),
	virtual: virtualClusterConfigRecord.nullish(),
});
const awsCustomerCloudAccountRecord = z.looseObject({
	arn: z.string().nullish(),
});
const azureCustomerCloudAccountRecord = z.looseObject({
	subscription_id: anyId.nullish(),
	tenant_id: anyId.nullish(),
});
const gcpCustomerCloudAccountRecord = z.looseObject({
	service_account_email: z.string().nullish(),
});
const customerCloudAccountRecord = z.looseObject({
	aws: awsCustomerCloudAccountRecord.nullish(),
	azure: azureCustomerCloudAccountRecord.nullish(),
	gcp: gcpCustomerCloudAccountRecord.nullish(),
});
const regionRecord = z.looseObject({
	disk_iops: z.union([z.number(), z.string()]).nullish(),
	internal_dns: z.string().nullish(),
	machine_type: z.string().nullish(),
	name: z.string().nullish(),
	node_count: z.union([z.number(), z.string()]).nullish(),
	num_virtual_cpus: z.union([z.number(), z.string()]).nullish(),
	primary: z.boolean().nullish(),
	private_endpoint_dns: z.string().nullish(),
	s3_vpc_endpoint_id: anyId.nullish(),
	sql_dns: z.string().nullish(),
	ui_dns: z.string().nullish(),
});
const clusterRecord = z.looseObject({
	account_id: anyId.nullish(),
	azure_cluster_identity_client_id: anyId.nullish(),
	cidr_range: z.string().nullish(),
	cloud_provider: z.string().nullish(),
	cockroach_version: z.string().nullish(),
	config: clusterConfigRecord.nullish(),
	created_at: z.string().nullish(),
	creator_id: anyId.nullish(),
	customer_cloud_account: customerCloudAccountRecord.nullish(),
	delete_protection: z.string().nullish(),
	deleted_at: z.string().nullish(),
	edition: z.string().nullish(),
	egress_private_endpoint_principal: z.string().nullish(),
	egress_traffic_policy: z.string().nullish(),
	id: anyId.nullish(),
	labels: z.record(z.string(), z.string()).nullish(),
	name: z.string().nullish(),
	network_visibility: z.string().nullish(),
	operation_status: z.string().nullish(),
	parent_id: anyId.nullish(),
	plan: z.string().nullish(),
	regions: z.array(regionRecord).nullish(),
	sql_dns: z.string().nullish(),
	state: z.string().nullish(),
	updated_at: z.string().nullish(),
	upgrade_status: z.string().nullish(),
});
const keysetPaginationResponseRecord = z.looseObject({
	next_page: z.string().nullish(),
	previous_page: z.string().nullish(),
});
const nodeRecord = z.looseObject({
	name: z.string().nullish(),
	region_name: z.string().nullish(),
	status: z.string().nullish(),
});
const connectionStringParametersRecord = z.looseObject({
	Database: z.string().nullish(),
	Host: z.string().nullish(),
	Port: z.string().nullish(),
	Username: z.string().nullish(),
});
const cloudProviderRegionRecord = z.looseObject({
	distance: z.union([z.number(), z.string()]).nullish(),
	location: z.string().nullish(),
	name: z.string().nullish(),
	provider: z.string().nullish(),
	serverless: z.boolean().nullish(),
});
const clusterMajorVersionRecord = z.looseObject({
	allowed_upgrades: z.array(z.string().nullable()).nullish(),
	release_type: z.string().nullish(),
	support_end: z.string().nullish(),
	support_status: z.string().nullish(),
	version: z.string().nullish(),
});
const awsCustomerCloudAccountInput = z.strictObject({
	arn: z
		.string()
		.describe(
			"The ARN string of the role that CockroachDB Cloud will assume to perform actions in the customer-owned AWS account. The ARN contains the account ID so CockroachDB Cloud doesn't require it to be passed separately.",
		),
});
const azureCustomerCloudAccountInput = z.strictObject({
	subscription_id: identifier.describe(
		'The ID of the subscription in the customer-owned Azure tenant in which clusters will be created.',
	),
	tenant_id: identifier.describe(
		'The ID of the customer-owned tenant in which the subscription exists.',
	),
});
const gcpCustomerCloudAccountInput = z.strictObject({
	service_account_email: z
		.string()
		.describe(
			"The customer-owned GCP service account email. This is the principal that will be impersonated by CockroachDB Cloud to perform actions in the customer-owned GCP project. The service account email contains the project ID, so CockroachDB Cloud doesn't require it to be passed separately.",
		),
});
const customerCloudAccountInput = z.strictObject({
	aws: awsCustomerCloudAccountInput.optional(),
	azure: azureCustomerCloudAccountInput.optional(),
	gcp: gcpCustomerCloudAccountInput.optional(),
});
const dedicatedMachineTypeSpecificationInput = z.strictObject({
	machine_type: z
		.string()
		.optional()
		.describe(
			'machine_type is the machine type identifier within the given cloud provider, ex. m5.xlarge, n2-standard-4.',
		),
	num_virtual_cpus: z
		.number()
		.int()
		.optional()
		.describe(
			'num_virtual_cpus may be used to automatically select a machine type according to the desired number of vCPUs.',
		),
});
const dedicatedHardwareCreateSpecificationInput = z.strictObject({
	disk_iops: z
		.number()
		.int()
		.optional()
		.describe(
			'disk_iops is the number of disk I/O operations per second that are permitted on each node in an AWS cluster. Set to zero or omit this field to use the cloud provider-specific default based on machine type and storage size. The value returned in the response may differ from the requested value. For GCP and Azure clusters, this value is ignored and the cloud provider default is used.',
		),
	machine_spec: dedicatedMachineTypeSpecificationInput.optional(),
	storage_gib: z
		.number()
		.int()
		.describe(
			'storage_gib is the number of storage GiB per node in the cluster. Zero indicates default to the lowest storage GiB available given machine specs.',
		),
});
const dedicatedClusterCreateSpecificationInput = z.strictObject({
	cidr_range: z
		.string()
		.optional()
		.describe(
			'cidr_range is the IPv4 range in CIDR format that will be used by the cluster. This is supported only on GCP, and must have a subnet mask no larger than /19. Defaults to "172.28.0.0/14".',
		),
	cockroach_version: z
		.string()
		.optional()
		.describe(
			'The CockroachDB major version for the cluster. i.e. v24.1. The latest version is used if omitted. The version passed must be one of the [currently supported versions](https://docs.cockroachlabs.com/docs/releases/release-support-policy#supported-versions).',
		),
	hardware: dedicatedHardwareCreateSpecificationInput.describe(
		'Exactly one of machine_spec or DedicatedClusterCreateSpecification.region_machine_specs must be provided. For the standard (non-limited-access) cluster creation flow, machine_spec is effectively required; it may only be omitted by callers using the limited-access region_machine_specs field.',
	),
	network_visibility: z
		.enum(['PUBLIC', 'PRIVATE'])
		.optional()
		.describe(
			'Whether networking is public or private. - PUBLIC: PUBLIC means public IP addresses are assigned and reachable from the internet. - PRIVATE: PRIVATE means no public IP addresses are assigned, and access is only over private connectivity.',
		),
	region_machine_specs: z
		.record(z.string(), dedicatedMachineTypeSpecificationInput)
		.optional()
		.describe(
			'Limited Access: region_machine_specs configures a machine type per region, producing a cluster whose regions may use different machine types. Keys are region codes (matching region_nodes) and values select a machine type by machine_type or num_virtual_cpus.',
		),
	region_nodes: z
		.record(z.string(), z.number().int())
		.describe(
			'Region keys should match the cloud provider\'s zone code. For example, for Oregon, set region_name to "us-west2" for GCP and "us-west-2" for AWS. Values represent the node count.',
		),
	restrict_egress_traffic: z
		.boolean()
		.optional()
		.describe(
			'Preview: restrict_egress_traffic if set, results in an egress traffic policy of default-deny at creation time.',
		),
	supports_cluster_virtualization: z
		.boolean()
		.optional()
		.describe('Limited Access'),
});
const hostClusterCreateSpecificationInput = z.strictObject({
	cidr_range: z
		.string()
		.optional()
		.describe(
			'cidr_range is the IPv4 range in CIDR format that will be used by the cluster. This is supported only on GCP, and must have a subnet mask no larger than /19. Defaults to "172.28.0.0/14".',
		),
	cockroach_version: z
		.string()
		.optional()
		.describe(
			'The CockroachDB major version for the cluster. i.e. v24.1. The latest version is used if omitted. The version passed must be one of the [currently supported versions](https://docs.cockroachlabs.com/docs/releases/release-support-policy#supported-versions).',
		),
	hardware: dedicatedHardwareCreateSpecificationInput.describe(
		'Exactly one of machine_spec or DedicatedClusterCreateSpecification.region_machine_specs must be provided. For the standard (non-limited-access) cluster creation flow, machine_spec is effectively required; it may only be omitted by callers using the limited-access region_machine_specs field.',
	),
	network_visibility: z
		.enum(['PUBLIC', 'PRIVATE'])
		.optional()
		.describe(
			'Whether networking is public or private. - PUBLIC: PUBLIC means public IP addresses are assigned and reachable from the internet. - PRIVATE: PRIVATE means no public IP addresses are assigned, and access is only over private connectivity.',
		),
	region_machine_specs: z
		.record(z.string(), dedicatedMachineTypeSpecificationInput)
		.optional()
		.describe(
			'Limited Access: region_machine_specs configures a machine type per region, producing a cluster whose regions may use different machine types. Keys are region codes (matching region_nodes) and values select a machine type by machine_type or num_virtual_cpus.',
		),
	region_nodes: z
		.record(z.string(), z.number().int())
		.describe(
			'Region keys should match the cloud provider\'s zone code. For example, for Oregon, set region_name to "us-west2" for GCP and "us-west-2" for AWS. Values represent the node count.',
		),
	restrict_egress_traffic: z
		.boolean()
		.optional()
		.describe(
			'Preview: restrict_egress_traffic if set, results in an egress traffic policy of default-deny at creation time.',
		),
	warm_sql_pods: z
		.number()
		.int()
		.optional()
		.describe(
			"Limited Access: warm_sql_pods sets how many warm SQL pods each region of the host keeps. A warm SQL pod is started ahead of need, so a virtual cluster that wakes up can use it instead of waiting for a new pod to start. Each warm SQL pod reserves about 1 GB of memory on the host's nodes in its region.",
		),
});
const clusterSecuritySettingsUpdateInput = z.strictObject({
	tls_policy: z
		.enum(['DEFAULT', 'TLS_1_3_ONLY'])
		.describe(
			'- DEFAULT: DEFAULT applies no TLS restriction beyond CockroachDB defaults. - TLS_1_3_ONLY: TLS_1_3_ONLY refuses SQL, RPC and HTTP connections that do not use TLS 1.3. Requires a CockroachDB version that supports it; setting it on, or changing the cluster to, an unsupported version is rejected.',
		),
});
const usageLimitsInput = z.strictObject({
	provisioned_virtual_cpus: z
		.string()
		.optional()
		.describe(
			'provisioned_virtual_cpus is the maximum number of vCPUs that the cluster can use. Once this limit is reached, operation latency may increase due to throttling. It is an error for this to be zero.',
		),
	request_unit_limit: z
		.string()
		.optional()
		.describe(
			'request_unit_limit is the maximum number of request units that the cluster can consume during the month. If this limit is exceeded, then the cluster is disabled until the limit is increased, or until the beginning of the next month when more free request units are granted. It is an error for this to be zero.',
		),
	storage_mib_limit: z
		.string()
		.optional()
		.describe(
			'storage_mib_limit is the maximum number of Mebibytes of storage that the cluster can have at any time during the month. If this limit is exceeded, then the cluster is throttled; only one SQL connection is allowed at a time, with the expectation that it is used to delete data to reduce storage usage. It is an error for this to be zero.',
		),
});
const serverlessClusterCreateSpecificationInput = z.strictObject({
	primary_region: z
		.string()
		.optional()
		.describe(
			'Preview: Specify which region should be made the primary region. This is only applicable to multi-region Serverless clusters. This field is required if you create the cluster in more than one region.',
		),
	regions: z
		.array(z.string())
		.describe(
			'Region values should match the cloud provider\'s zone code. For example, for Oregon, set region_name to "us-west2" for GCP and "us-west-2" for AWS.',
		),
	upgrade_type: z.enum(['MANUAL', 'AUTOMATIC']).optional(),
	usage_limits: usageLimitsInput.optional(),
	with_empty_ip_allowlist: z
		.boolean()
		.default(true)
		.describe(
			'true starts with nobody let in. false lets every address on the internet connect.',
		),
});
const createClusterSpecificationInput = z.strictObject({
	customer_cloud_account: customerCloudAccountInput.optional(),
	dedicated: dedicatedClusterCreateSpecificationInput.optional(),
	delete_protection: z.enum(['ENABLED', 'DISABLED']).optional(),
	edition: z
		.enum(['STANDARD', 'MISSION_CRITICAL'])
		.optional()
		.describe(
			"A Continuum edition, which determines the capabilities a cluster's license grants. Editions are available only to clusters in Cockroach Continuum organizations, and a request that sets an edition from a non-Continuum organization is rejected. Editions and plans are mutually exclusive, so a cluster reports one or the other, never both.",
		),
	host: hostClusterCreateSpecificationInput
		.optional()
		.describe(
			'HostClusterCreateSpecification creates a cluster that holds virtual clusters.',
		),
	labels: z
		.record(z.string(), z.string())
		.optional()
		.describe(
			'labels are key-value pairs used to organize and categorize resources.',
		),
	parent_id: anyId
		.optional()
		.describe(
			'Preview: The parent ID is a folder ID. An empty string or "root" will create a cluster at the root level.',
		),
	plan: z
		.enum(['BASIC', 'STANDARD', 'ADVANCED'])
		.optional()
		.describe(
			'- BASIC: The Basic plan includes essential operational features, is available in select regions, and offers on-demand capacity, making it ideal for small teams with unpredictable workloads.',
		),
	security_settings: clusterSecuritySettingsUpdateInput
		.optional()
		.describe(
			'ClusterSecuritySettingsUpdate holds the security settings to apply. On update every field is optional, and an omitted field keeps its current value. At creation, tls_policy is required when security_settings is set.',
		),
	serverless: serverlessClusterCreateSpecificationInput.optional(),
});
const cMEKKeySpecificationInput = z.strictObject({
	auth_principal: z.string().optional(),
	type: z
		.enum(['AWS_KMS', 'GCP_CLOUD_KMS', 'NULL_KMS', 'AZURE_KEY_VAULT'])
		.optional(),
	uri: z.string().optional(),
});
const cMEKRegionSpecificationInput = z.strictObject({
	key_spec: cMEKKeySpecificationInput
		.optional()
		.describe(
			'CMEKKeySpecification contains all the details necessary to use a customer-provided encryption key. This involves the type/location of the key and the principal to authenticate as when accessing it.',
		),
	region: z.string().optional(),
});
const dedicatedHardwareUpdateSpecificationInput = z.strictObject({
	disk_iops: z
		.number()
		.int()
		.optional()
		.describe(
			'disk_iops is the number of disk I/O operations per second that are permitted on each node in an AWS cluster. Set to zero or omit this field to use the cloud provider-specific default based on machine type and storage size. The value returned in the response may differ from the requested value. For GCP and Azure clusters, this value is ignored and the cloud provider default is used.',
		),
	machine_spec: dedicatedMachineTypeSpecificationInput.optional(),
	storage_gib: z
		.number()
		.int()
		.optional()
		.describe(
			'storage_gib is the number of storage GiB per node in the cluster.',
		),
});
const dedicatedClusterUpdateSpecificationInput = z.strictObject({
	cmek_region_specs: z
		.array(cMEKRegionSpecificationInput)
		.optional()
		.describe(
			'This field should contain the CMEK specs for newly added regions. If a CMEK spec is provided for an existing region, the request is invalid and will fail.',
		),
	hardware: dedicatedHardwareUpdateSpecificationInput.optional(),
	region_machine_specs: z
		.record(z.string(), dedicatedMachineTypeSpecificationInput)
		.optional()
		.describe(
			'Limited Access: region_machine_specs updates machine types per region. Only regions named in this map are affected; unnamed regions retain their current machine type. Use this to add a new region with a distinct machine type or to resize an existing region independently of others. Mutually exclusive with hardware.machine_spec.',
		),
	region_nodes: z
		.record(z.string(), z.number().int())
		.optional()
		.describe(
			'Region keys should match the cloud provider\'s zone code. For example, for Oregon, set region_name to "us-west2" for GCP and "us-west-2" for AWS. Values represent the node count.',
		),
});
const hostClusterUpdateSpecificationInput = z.strictObject({
	cmek_region_specs: z
		.array(cMEKRegionSpecificationInput)
		.optional()
		.describe(
			'This field should contain the CMEK specs for newly added regions. If a CMEK spec is provided for an existing region, the request is invalid and will fail.',
		),
	hardware: dedicatedHardwareUpdateSpecificationInput.optional(),
	region_machine_specs: z
		.record(z.string(), dedicatedMachineTypeSpecificationInput)
		.optional()
		.describe(
			'Limited Access: region_machine_specs updates machine types per region. Only regions named in this map are affected; unnamed regions retain their current machine type. Use this to add a new region with a distinct machine type or to resize an existing region independently of others. Mutually exclusive with hardware.machine_spec.',
		),
	region_nodes: z
		.record(z.string(), z.number().int())
		.optional()
		.describe(
			'Region keys should match the cloud provider\'s zone code. For example, for Oregon, set region_name to "us-west2" for GCP and "us-west-2" for AWS. Values represent the node count.',
		),
	warm_sql_pods: z
		.number()
		.int()
		.optional()
		.describe(
			"Limited Access: warm_sql_pods sets how many warm SQL pods each region of the host keeps. A warm SQL pod is started ahead of need, so a virtual cluster that wakes up can use it instead of waiting for a new pod to start. Each warm SQL pod reserves about 1 GB of memory on the host's nodes in its region.",
		),
});
const serverlessClusterUpdateSpecificationInput = z.strictObject({
	primary_region: z
		.string()
		.optional()
		.describe(
			'Specify which region should be made the primary region. This is only applicable to multi-region Serverless clusters. This field is required if the regions field contains more than one region.',
		),
	regions: z
		.array(z.string())
		.optional()
		.describe(
			'Region values should match the cloud provider\'s zone code. For example, for Oregon, set region_name to "us-west2" for GCP and "us-west-2" for AWS. If this field is provided, the cluster\'s regions will be changed to match this list. Regions cannot currently be removed.',
		),
	upgrade_type: z.enum(['MANUAL', 'AUTOMATIC']).optional(),
	usage_limits: usageLimitsInput.optional(),
});
const databaseRecord = z.looseObject({
	name: z.string().nullish(),
	table_count: z.string().nullish(),
});
const sQLUserRecord = z.looseObject({ name: z.string().nullish() });
const backupSummaryRecord = z.looseObject({
	as_of_time: z.string().nullish(),
	id: anyId.nullish(),
});
const restoreItemRecord = z.looseObject({
	database: z.string().nullish(),
	schema: z.string().nullish(),
	table: z.string().nullish(),
});
const restoreOptsRecord = z.looseObject({
	into_db: z.string().nullish(),
	new_db_name: z.string().nullish(),
	online_restore: z.boolean().nullish(),
	schema_only: z.boolean().nullish(),
	skip_localities_check: z.boolean().nullish(),
	skip_missing_foreign_keys: z.boolean().nullish(),
	skip_missing_sequences: z.boolean().nullish(),
	skip_missing_views: z.boolean().nullish(),
});
const restoreRecord = z.looseObject({
	backup_end_time: z.string().nullish(),
	backup_id: anyId.nullish(),
	client_error_code: z.union([z.number(), z.string()]).nullish(),
	client_error_message: z.string().nullish(),
	completed_at: z.string().nullish(),
	completion_percent: z.union([z.number(), z.string()]).nullish(),
	crdb_job_id: anyId.nullish(),
	created_at: z.string().nullish(),
	destination_cluster_name: z.string().nullish(),
	id: anyId.nullish(),
	objects: z.array(restoreItemRecord).nullish(),
	pause_reason: z.string().nullish(),
	restore_opts: restoreOptsRecord.nullish(),
	source_cluster_name: z.string().nullish(),
	status: z.string().nullish(),
	type: z.string().nullish(),
});
const restoreItemInput = z.strictObject({
	database: z.string(),
	schema: z.string().optional(),
	table: z.string().optional(),
});
const restoreOptsInput = z.strictObject({
	into_db: z
		.string()
		.optional()
		.describe(
			'Specifies the target database to restore the table into during a table restore job. If not set, the table will be restored into the database it belonged to in the source backup.',
		),
	new_db_name: z
		.string()
		.optional()
		.describe(
			'Specifies the name of the database to create during a database restore job. If not set, the name defaults to the original database name from the source cluster.',
		),
	online_restore: z
		.boolean()
		.optional()
		.describe(
			"Preview: If set, the restored data becomes available as soon as the backup files are linked into the cluster, and the data is downloaded in the background. Supported only when restoring into an Advanced cluster on CockroachDB v26.4 or later. CockroachDB runs a standard restore instead when it cannot link the backup's files, as with some encrypted backups. While the data downloads, the restore reports DOWNLOADING, or PAUSED if the download pauses, and it reports SUCCESS only once the download finishes.",
		),
	schema_only: z
		.boolean()
		.optional()
		.describe(
			'If set, only the schema will be restored and no user data will be included.',
		),
	skip_localities_check: z
		.boolean()
		.optional()
		.describe(
			'Allows the restore job to continue in the event that there are mismatched localities between the backup and target cluster. Useful when restoring multi-region tables to a cluster missing some localities.',
		),
	skip_missing_foreign_keys: z
		.boolean()
		.optional()
		.describe(
			'Allows a table to be restored even if it has foreign key constraints referencing rows that no longer exist in the target cluster.',
		),
	skip_missing_sequences: z.boolean().optional(),
	skip_missing_views: z
		.boolean()
		.optional()
		.describe(
			'Allows the job to skip restoring views that cannot be restored because their dependencies are not included in the current restore job.',
		),
});
const blackoutWindowRecord = z.looseObject({
	cluster_id: anyId.nullish(),
	end_time: z.string().nullish(),
	id: anyId.nullish(),
	start_time: z.string().nullish(),
});
const regionalDisruptorSpecificationRecord = z.looseObject({
	azs: z.array(z.string().nullable()).nullish(),
	is_whole_region: z.boolean().nullish(),
	pods: z.array(z.string().nullable()).nullish(),
	region_code: z.string().nullish(),
});
const regionalDisruptorSpecificationInput = z.strictObject({
	azs: z.array(z.string()).optional(),
	is_whole_region: z
		.boolean()
		.describe(
			'is_whole_region denotes whether the whole region should be disrupted. If a specific pod or az is passed, this value should be false.',
		),
	pods: z
		.array(z.string())
		.optional()
		.describe(
			'pods represents each individual CRDB pod name that should be disrupted. Pod names can be found using the [ListClusterNodes api](https://docs.cockroachlabs.com/docs/api/cloud/v1#get-/api/v1/clusters/-cluster_id-/nodes).',
		),
	region_code: z
		.string()
		.describe(
			'region_code is the cloud provider specific region code of the region. (i.e us-east1 for gcp, us-east-1 for aws, eastus for azure). Region names for each node the cluster can be found using the [ListClusterNodes api](https://docs.cockroachlabs.com/docs/api/cloud/v1#get-/api/v1/clusters/-cluster_id-/nodes).',
		),
});
const allowlistEntryRecord = z.looseObject({
	cidr_ip: z.string().nullish(),
	cidr_mask: z.union([z.number(), z.string()]).nullish(),
	name: z.string().nullish(),
	sql: z.boolean().nullish(),
	ui: z.boolean().nullish(),
});
const egressRuleRecord = z.looseObject({
	cluster_id: anyId.nullish(),
	created_at: z.string().nullish(),
	crl_managed: z.boolean().nullish(),
	description: z.string().nullish(),
	destination: z.string().nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	paths: z.array(z.string().nullable()).nullish(),
	ports: z.array(z.union([z.number(), z.string()]).nullable()).nullish(),
	state: z.string().nullish(),
	type: z.string().nullish(),
});
const aWSPrivateLinkServiceDetailRecord = z.looseObject({
	availability_zone_ids: z.array(z.string().nullable()).nullish(),
	service_id: anyId.nullish(),
	service_name: z.string().nullish(),
});
const privateEndpointServiceRecord = z.looseObject({
	availability_zone_ids: z.array(z.string().nullable()).nullish(),
	aws: aWSPrivateLinkServiceDetailRecord.nullish(),
	cloud_provider: z.string().nullish(),
	endpoint_service_id: anyId.nullish(),
	name: z.string().nullish(),
	region_name: z.string().nullish(),
	status: z.string().nullish(),
});
const privateEndpointConnectionRecord = z.looseObject({
	cloud_provider: z.string().nullish(),
	endpoint_id: anyId.nullish(),
	endpoint_service_id: anyId.nullish(),
	external_owner_id: anyId.nullish(),
	region_name: z.string().nullish(),
	service_name: z.string().nullish(),
	status: z.string().nullish(),
});
const awsEndpointConnectionRecord = z.looseObject({
	cloud_provider: z.string().nullish(),
	endpoint_id: anyId.nullish(),
	external_owner_id: anyId.nullish(),
	region_name: z.string().nullish(),
	service_id: anyId.nullish(),
	status: z.string().nullish(),
});
const privateEndpointTrustedOwnerRecord = z.looseObject({
	cluster_id: anyId.nullish(),
	created_at: z.string().nullish(),
	external_owner_id: anyId.nullish(),
	id: anyId.nullish(),
	type: z.string().nullish(),
});
const egressPrivateEndpointRecord = z.looseObject({
	domain_names: z.array(z.string().nullable()).nullish(),
	domain_names_state: z.string().nullish(),
	endpoint_address: z.string().nullish(),
	endpoint_connection_id: anyId.nullish(),
	id: anyId.nullish(),
	region: z.string().nullish(),
	state: z.string().nullish(),
	target_service_identifier: z.string().nullish(),
	target_service_type: z.string().nullish(),
});
const cMEKKeySpecificationRecord = z.looseObject({
	auth_principal: z.string().nullish(),
	type: z.string().nullish(),
	uri: z.string().nullish(),
});
const cMEKKeyInfoRecord = z.looseObject({
	created_at: z.string().nullish(),
	spec: cMEKKeySpecificationRecord.nullish(),
	status: z.string().nullish(),
	updated_at: z.string().nullish(),
	user_message: z.string().nullish(),
});
const cMEKRegionInfoRecord = z.looseObject({
	key_infos: z.array(cMEKKeyInfoRecord).nullish(),
	region: z.string().nullish(),
	status: z.string().nullish(),
});
const logExportGroupRecord = z.looseObject({
	channels: z.array(z.string().nullable()).nullish(),
	enable_sending_queue: z.boolean().nullish(),
	log_name: z.string().nullish(),
	min_level: z.string().nullish(),
	redact: z.boolean().nullish(),
});
const logExportClusterSpecificationRecord = z.looseObject({
	auth_principal: z.string().nullish(),
	aws_external_id: anyId.nullish(),
	azure_client_id: anyId.nullish(),
	azure_client_secret: z.string().nullish(),
	azure_dce_endpoint: z.string().nullish(),
	azure_dcr_immutable_id: anyId.nullish(),
	azure_dcr_resource_id: anyId.nullish(),
	azure_shared_key: z.string().nullish(),
	azure_tenant_id: anyId.nullish(),
	azure_workspace_resource_id: anyId.nullish(),
	groups: z.array(logExportGroupRecord).nullish(),
	log_name: z.string().nullish(),
	omitted_channels: z.array(z.string().nullable()).nullish(),
	otlp_endpoint: z.string().nullish(),
	otlp_header_names: z.array(z.string().nullable()).nullish(),
	redact: z.boolean().nullish(),
	region: z.string().nullish(),
	type: z.string().nullish(),
});
const logExportGroupInput = z.strictObject({
	channels: z
		.array(z.string())
		.describe(
			'channels is a list of CRDB log channels to include in this group.',
		),
	enable_sending_queue: z
		.boolean()
		.optional()
		.describe(
			'enable_sending_queue enables the sending queue for logs in this group. Only one group can have enable_sending_queue enabled.',
		),
	log_name: z
		.string()
		.describe(
			'log_name is the name of the group, reflected in the log sink. For AZURE_LOG_ANALYTICS_V2, it must start with a letter and contain only letters, digits, and underscores.',
		),
	min_level: z
		.enum(['UNSPECIFIED', 'WARNING', 'ERROR', 'FATAL'])
		.optional()
		.describe(
			'- UNSPECIFIED: The unspecified log level includes all logs. - WARNING: The WARNING severity is used for situations which may require special handling, where normal operation is expected to resume automatically. - ERROR: The ERROR severity is used for situations that require special handling, where normal operation could not proceed as expected. Other operations can continue mostly unaffected.',
		),
	redact: z
		.boolean()
		.optional()
		.describe(
			'redact is a boolean that governs whether this log group should aggregate redacted logs. Redaction settings will inherit from the cluster log export defaults if unset.',
		),
});
const otlpMetricExportCloudWatchInfoRecord = z.looseObject({
	external_id: anyId.nullish(),
	role_arn: z.string().nullish(),
	target_region: z.string().nullish(),
});
const otlpMetricExportCloudWatchInput = z.strictObject({
	external_id: identifier
		.optional()
		.describe(
			"external_id to include when assuming the IAM role specified by role_arn. Optional. A specific value may be required by the role's trust policy.",
		),
	role_arn: z
		.string()
		.describe(
			'role_arn is the IAM role assumed to send metrics via SigV4. It requires the cloudwatch:PutMetricData permission.',
		),
	target_region: z
		.string()
		.optional()
		.describe(
			'target_region specifies the AWS region that metrics are exported to. It must support CloudWatch OTLP ingestion and PromQL. If empty, metrics export to each deployment region.',
		),
});
const pathSegmentRecord = z.looseObject({
	id: anyId.nullish(),
	name: z.string().nullish(),
});
const folderResourceRecord = z.looseObject({
	labels: z.record(z.string(), z.string()).nullish(),
	name: z.string().nullish(),
	organization_id: anyId.nullish(),
	parent_id: anyId.nullish(),
	path: z.array(pathSegmentRecord).nullish(),
	resource_id: anyId.nullish(),
	resource_type: z.string().nullish(),
});
const currencyAmountRecord = z.looseObject({
	amount: z.union([z.number(), z.string()]).nullish(),
	currency: z.string().nullish(),
});
const invoiceAdjustmentRecord = z.looseObject({
	amount: currencyAmountRecord.nullish(),
	name: z.string().nullish(),
});
const lineItemRecord = z.looseObject({
	description: z.string().nullish(),
	quantity: z.union([z.number(), z.string()]).nullish(),
	quantity_unit: z.string().nullish(),
	total: currencyAmountRecord.nullish(),
	unit_cost: z.union([z.number(), z.string()]).nullish(),
});
const invoiceItemRecord = z.looseObject({
	cluster: clusterRecord.nullish(),
	line_items: z.array(lineItemRecord).nullish(),
	totals: z.array(currencyAmountRecord).nullish(),
});
const invoiceRecord = z.looseObject({
	adjustments: z.array(invoiceAdjustmentRecord).nullish(),
	balances: z.array(currencyAmountRecord).nullish(),
	folder_resources: z.array(folderResourceRecord).nullish(),
	invoice_id: anyId.nullish(),
	invoice_items: z.array(invoiceItemRecord).nullish(),
	period_end: z.string().nullish(),
	period_start: z.string().nullish(),
	status: z.string().nullish(),
	totals: z.array(currencyAmountRecord).nullish(),
});
const dailyUsageClusterRecord = z.looseObject({
	cloud_provider: z.string().nullish(),
	edition: z.string().nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	plan_type: z.string().nullish(),
});
const dailyUsageLineItemRecord = z.looseObject({
	description: z.string().nullish(),
	locality: z.string().nullish(),
	quantity: z.union([z.number(), z.string()]).nullish(),
	quantity_unit: z.string().nullish(),
	total: currencyAmountRecord.nullish(),
	unit_category: z.string().nullish(),
	unit_cost: z.union([z.number(), z.string()]).nullish(),
});
const invoiceDailyUsageItemRecord = z.looseObject({
	charge_category: z.string().nullish(),
	cluster: dailyUsageClusterRecord.nullish(),
	line_item: dailyUsageLineItemRecord.nullish(),
	usage_date: z.string().nullish(),
});
const resourceRecord = z.looseObject({
	id: anyId.nullish(),
	type: z.string().nullish(),
});
const builtInRoleRecord = z.looseObject({
	name: z.string().nullish(),
	resource: resourceRecord.nullish(),
});
const userRoleGrantsRecord = z.looseObject({
	roles: z.array(builtInRoleRecord).nullish(),
	user_id: anyId.nullish(),
});
const builtInFromGroupsRecord = z.looseObject({
	group_names: z.array(z.string().nullable()).nullish(),
	role: builtInRoleRecord.nullish(),
});
const userGroupRoleGrantRecord = z.looseObject({
	group_roles: z.array(builtInFromGroupsRecord).nullish(),
	user_id: anyId.nullish(),
});
const resourceInput = z
	.strictObject({
		id: anyId
			.optional()
			.describe(
				'The cluster or folder. Leave it out or empty only for a role on the whole organization. An empty string is fine there.',
			),
		type: z
			.enum(['ORGANIZATION', 'CLUSTER', 'FOLDER'])
			.describe(
				'- ORGANIZATION: An organization. - CLUSTER: A cluster resource. - FOLDER: Preview: A folder resource.',
			),
	})
	.refine(
		(resource) => resource.type === 'ORGANIZATION' || Boolean(resource.id),
		{
			message:
				'Give the id of the cluster or folder. Only a role on the whole organization goes without.',
		},
	);
const builtInRoleInput = z.strictObject({
	name: z
		.enum([
			'BILLING_COORDINATOR',
			'ORG_ADMIN',
			'ORG_MEMBER',
			'CLUSTER_ADMIN',
			'CLUSTER_OPERATOR_WRITER',
			'CLUSTER_DEVELOPER',
			'CLUSTER_CREATOR',
			'FOLDER_ADMIN',
			'FOLDER_MOVER',
			'METRICS_VIEWER',
			'CLUSTER_MONITOR',
			'BILLING_VIEWER',
			'AUDITOR',
			'CLUSTER_DATA_ACCESSOR',
		])
		.describe(
			'- FOLDER_ADMIN: Preview: A folder admin role. - FOLDER_MOVER: Preview: A folder mover role. - AUDITOR: Limited Access: An auditor role with org-wide, read-only visibility into configuration, identity, authorization, audit logs, and cluster metadata. - CLUSTER_DATA_ACCESSOR: Limited Access: A cluster data accessor role with SQL and data access to clusters (databases, SQL shell, DB Console) without cluster-management privileges.',
		),
	resource: resourceInput,
});
const personUserInfoRecord = z.looseObject({
	email: z.string().nullish(),
	id: anyId.nullish(),
});
const serviceAccountRecord = z.looseObject({
	created_at: z.string().nullish(),
	creator_name: z.string().nullish(),
	description: z.string().nullish(),
	group_roles: z.array(builtInFromGroupsRecord).nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	roles: z.array(builtInRoleRecord).nullish(),
});
const serviceAccountCredentialRecord = z.looseObject({
	algorithm: z.string().nullish(),
	client_id: anyId.nullish(),
	created_at: z.string().nullish(),
	credential_type: z.string().nullish(),
	description: z.string().nullish(),
	disabled_at: z.string().nullish(),
	expires_at: z.string().nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	service_account_id: anyId.nullish(),
});
const serviceAccountIPAllowlistEntryRecord = z.looseObject({
	cidr_ip: z.string().nullish(),
	cidr_mask: z.union([z.number(), z.string()]).nullish(),
	created_at: z.string().nullish(),
	name: z.string().nullish(),
	updated_at: z.string().nullish(),
});
const apiKeyRecord = z.looseObject({
	created_at: z.string().nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	service_account_id: anyId.nullish(),
});
const jWTIssuerIdentityMapEntryRecord = z.looseObject({
	cc_identity: z.string().nullish(),
	token_identity: z.string().nullish(),
});
const jWTIssuerRecord = z.looseObject({
	audience: z.string().nullish(),
	claim: z.string().nullish(),
	id: anyId.nullish(),
	identity_map: z.array(jWTIssuerIdentityMapEntryRecord).nullish(),
	issuer_url: z.string().nullish(),
	jwks: z.string().nullish(),
});
const jWTIssuerIdentityMapEntryInput = z.strictObject({
	cc_identity: z
		.string()
		.describe(
			'Specifies how to map the fetched token identity to an identity in CockroachDB Cloud. In case of a regular expression for token_identity, this must contain a \\1 placeholder for the matched content. Note that you will need to escape the backslash in the string as in the example usage (\\\\\\\\1). The mapped identity must match with either a user email address or a service account ID.',
		),
	token_identity: z
		.string()
		.describe(
			'Specifies how to fetch external identity from the token claim. A regular expression must start with a forward slash. The regular expression must be in RE2 compatible syntax. For further details, please see https://github.com/google/re2/wiki/Syntax.',
		),
});
const physicalReplicationStreamRecord = z.looseObject({
	activated_at: z.string().nullish(),
	canceled_at: z.string().nullish(),
	created_at: z.string().nullish(),
	failover_at: z.string().nullish(),
	id: anyId.nullish(),
	primary_cluster_id: anyId.nullish(),
	replicated_time: z.string().nullish(),
	replication_lag_seconds: z.union([z.number(), z.string()]).nullish(),
	retained_time: z.string().nullish(),
	standby_cluster_id: anyId.nullish(),
	status: z.string().nullish(),
});
const virtualClusterWorkspaceRecord = z.looseObject({
	cloud_provider: z.string().nullish(),
	created_at: z.string().nullish(),
	default_virtual_cpu_burst_limit: z.union([z.number(), z.string()]).nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	regions: z.array(z.string().nullable()).nullish(),
	updated_at: z.string().nullish(),
});
export const cockroachdbEndpointInputSchemas = {
	'organization.get': z.strictObject({}),
	'organization.listAuditLogs': z.strictObject({
		starting_from: dateTime
			.optional()
			.describe(
				'starting_from is the (exclusive) timestamp from which log entries will be returned in the response based on their created_at time, respecting the sort order specified in pagination. If unset, the default will be the current time if results are returned in descending order and the beginning of time if results are in ascending order.',
			),
		sort_order: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'sort_order is the direction of pagination, with starting_from as the start point. If unset, the default is ascending order. - ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
		limit: z
			.number()
			.int()
			.optional()
			.describe(
				'limit is the number of entries requested in the response. Note that the response may still contain slightly more results, since the response will always contain every entry at a particular timestamp.',
			),
	}),
	'clusters.list': z.strictObject({
		show_inactive: z
			.boolean()
			.optional()
			.describe(
				'If `true`, show clusters that have been deleted or failed to initialize. Note that inactive clusters will only be included if the requesting user has organization-scoped cluster read permissions.',
			),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
		sortBy: z
			.enum(['NAME', 'CREATED_AT', 'DELETED_AT'])
			.optional()
			.describe(
				'- NAME: Sort by cluster name. This is the default unless otherwise specified. - CREATED_AT: Sort by cluster created_at. - DELETED_AT: Sort by cluster deleted_at. Active clusters will be sorted by created_at.',
			),
	}),
	'clusters.get': z.strictObject({ cluster_id: segment }),
	'clusters.listNodes': z.strictObject({
		cluster_id: segment,
		region_name: z
			.string()
			.optional()
			.describe('Optional filter to limit response to a single region.'),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'clusters.getConnectionString': z.strictObject({
		cluster_id: segment,
		database: z.string().optional(),
		sql_user: z.string().optional(),
		os: z
			.enum(['MAC', 'LINUX', 'WINDOWS'])
			.optional()
			.describe(
				'os indicates the target operating system, used with formatting the default SSL certificate path. Required only for dedicated clusters.',
			),
	}),
	'clusters.listRegions': z.strictObject({
		provider: z
			.enum(['GCP', 'AWS', 'AZURE'])
			.optional()
			.describe(
				'Optional CloudProvider for filtering. - GCP: The Google Cloud Platform cloud provider. - AWS: The Amazon Web Services cloud provider. - AZURE: The Azure cloud provider.',
			),
		serverless: z
			.boolean()
			.optional()
			.describe(
				'Optional filter to only show regions available for serverless clusters.',
			),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'clusters.listVersions': z.strictObject({
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'clusters.create': z.strictObject({
		body: z
			.strictObject({
				name: z
					.string()
					.describe(
						'Name must be 6-20 characters in length and can include numbers, lowercase letters, and dashes (but no leading or trailing dashes).',
					),
				provider: z
					.enum(['GCP', 'AWS', 'AZURE'])
					.describe(
						'- GCP: The Google Cloud Platform cloud provider. - AWS: The Amazon Web Services cloud provider. - AZURE: The Azure cloud provider.',
					),
				spec: createClusterSpecificationInput,
			})
			.refine(
				(body) => Boolean(body.spec.plan || body.spec.edition),
				'Give spec.plan: BASIC, STANDARD or ADVANCED. It decides the bill.',
			),
	}),
	'clusters.update': z.strictObject({
		cluster_id: segment,
		body: z
			.strictObject({
				cockroach_version: z
					.string()
					.optional()
					.describe(
						"The desired CockroachDB major version for the cluster. It can be used to orchestrate version changes. Setting the version to a later version will initiate an upgrade to that version. After an upgrade is initiated but before it's finalized, setting the version back to the previous version will initiate a rollback.",
					),
				dedicated: dedicatedClusterUpdateSpecificationInput.optional(),
				delete_protection: z.enum(['ENABLED', 'DISABLED']).optional(),
				host: hostClusterUpdateSpecificationInput
					.optional()
					.describe(
						'HostClusterUpdateSpecification updates a cluster that holds virtual clusters.',
					),
				parent_id: anyId
					.optional()
					.describe(
						'Preview: The parent ID is a folder ID. An empty string or "root" represents the root level.',
					),
				plan: z
					.enum(['BASIC', 'STANDARD', 'ADVANCED'])
					.optional()
					.describe(
						'- BASIC: The Basic plan includes essential operational features, is available in select regions, and offers on-demand capacity, making it ideal for small teams with unpredictable workloads.',
					),
				serverless: serverlessClusterUpdateSpecificationInput.optional(),
				upgrade_status: z
					.enum([
						'FINALIZED',
						'MAJOR_UPGRADE_RUNNING',
						'UPGRADE_AVAILABLE',
						'PENDING_FINALIZATION',
						'ROLLBACK_RUNNING',
					])
					.optional()
					.describe(
						'- FINALIZED: The cluster is running the latest available CockroachDB version, and all upgrades have been finalized. - MAJOR_UPGRADE_RUNNING: An major version upgrade is currently in progress. - UPGRADE_AVAILABLE: An upgrade is available. If preview builds are enabled for the parent organization, this could indicate that a preview upgrade is available.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'clusters.updateLabels': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			labels: z
				.record(z.string(), z.string())
				.describe(
					'labels are key-value pairs used to organize and categorize resources. If the labels field is included in the request, any existing labels on the cluster that are not included are removed, and any new labels specified are added. If the labels field is omitted from the request entirely, all existing labels remain unchanged.',
				),
		}),
	}),
	'clusters.remove': z.strictObject({ cluster_id: segment }),
	'clusters.getVersionDeferral': z.strictObject({ cluster_id: segment }),
	'clusters.setVersionDeferral': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			deferral_policy: z
				.enum([
					'NOT_DEFERRED',
					'DEFERRAL_60_DAYS',
					'FIXED_DEFERRAL',
					'DEFERRAL_30_DAYS',
					'DEFERRAL_90_DAYS',
				])
				.describe(
					'- NOT_DEFERRED: automatic patch version upgrades are applied immediately after release. - DEFERRAL_60_DAYS: automatic patch version upgrades are applied in a maintenance window at least 60 days after the patch version release date. - FIXED_DEFERRAL: Deprecated: FIXED_DEFERRAL is equivalent to DEFERRAL_60_DAYS. It will be removed in a future version.',
				),
			deferred_until: dateTime
				.optional()
				.describe(
					'Deprecated: This field is ignored and will be removed in a future version.',
				),
		}),
	}),
	'clusters.getSecuritySettings': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id is the ID of the cluster whose security settings are returned.',
		),
	}),
	'clusters.updateSecuritySettings': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id is the ID of the cluster whose security settings are updated.',
		),
		body: z.strictObject({
			tls_policy: z
				.enum(['DEFAULT', 'TLS_1_3_ONLY'])
				.describe(
					'- DEFAULT: DEFAULT applies no TLS restriction beyond CockroachDB defaults. - TLS_1_3_ONLY: TLS_1_3_ONLY refuses SQL, RPC and HTTP connections that do not use TLS 1.3. Requires a CockroachDB version that supports it; setting it on, or changing the cluster to, an unsupported version is rejected.',
				),
		}),
	}),
	'databases.list': z.strictObject({
		cluster_id: segment,
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'databases.create': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({ name: z.string() }),
	}),
	'databases.rename': z.strictObject({
		cluster_id: segment,
		name: pathKey,
		body: z.strictObject({ name: z.string(), new_name: z.string() }),
	}),
	'databases.remove': z.strictObject({ cluster_id: segment, name: pathKey }),
	'sqlUsers.list': z.strictObject({
		cluster_id: segment,
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'sqlUsers.create': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({ name: z.string(), password: z.string() }),
	}),
	'sqlUsers.setPassword': z.strictObject({
		cluster_id: segment,
		name: pathKey,
		body: z.strictObject({ password: z.string() }),
	}),
	'sqlUsers.remove': z.strictObject({ cluster_id: segment, name: pathKey }),
	'backups.list': z.strictObject({
		cluster_id: segment.describe(
			'The cluster associated with the backups being retrieved.',
		),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
		start_time: dateTime
			.optional()
			.describe(
				'The beginning of the time range (inclusive) used to search for backups.',
			),
		end_time: dateTime
			.optional()
			.describe(
				'The end of the time range (exclusive) used to search for backups.',
			),
	}),
	'backups.getConfig': z.strictObject({
		cluster_id: segment.describe(
			'The UUID of the cluster that this backup configuration belongs to.',
		),
	}),
	'backups.updateConfig': z.strictObject({
		cluster_id: segment.describe(
			'The UUID of the cluster that this backup configuration belongs to.',
		),
		body: z.strictObject({
			enabled: z.boolean().describe('Indicates whether backups are enabled.'),
			frequency_minutes: z
				.number()
				.int()
				.optional()
				.describe(
					'How frequently in minutes that backups are taken, which will determine the [RPO](https://docs.cockroachlabs.com/docs/stable/disaster-recovery-overview) of the cluster. Valid values are [5, 10, 15, 30, 60, 240, 1440].',
				),
			retention_days: z
				.number()
				.int()
				.optional()
				.describe(
					'The number of days to retain backups for. Can only be set once, further changes require opening a support ticket. Valid values are [2, 7, 30, 90, 365].',
				),
		}),
	}),
	'restores.list': z.strictObject({
		cluster_id: segment.describe(
			'The ID of the cluster where the restores ran or are currently running.',
		),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
		start_time: dateTime
			.optional()
			.describe(
				'The beginning of the time range (inclusive) used to search for restores.',
			),
		end_time: dateTime
			.optional()
			.describe(
				'The end of the time range (exclusive) used to search for restores.',
			),
	}),
	'restores.get': z.strictObject({
		cluster_id: segment.describe(
			'The ID of the cluster where the restore ran or is currently running.',
		),
		restore_id: segment.describe('The ID of the restore.'),
	}),
	'restores.create': z.strictObject({
		destination_cluster_id: segment.describe(
			'The ID of the cluster where the backup will be restored.',
		),
		body: z
			.strictObject({
				backup_id: identifier
					.optional()
					.describe(
						'The ID of the backup from which data will be restored. If backup_id is not set, the restore will use the latest available backup from source_cluster_id.',
					),
				objects: z
					.array(restoreItemInput)
					.min(1)
					.optional()
					.describe(
						'The list of objects to restore. Required when type is DATABASE or TABLE.',
					),
				restore_opts: restoreOptsInput.optional(),
				source_cluster_id: identifier
					.optional()
					.describe(
						'The ID of the cluster containing the backup to be restored.',
					),
				type: z.enum(['CLUSTER', 'DATABASE', 'TABLE']),
			})
			.refine(
				(body) => body.type === 'CLUSTER' || Boolean(body.objects?.length),
				'DATABASE and TABLE need objects: what to restore.',
			),
	}),
	'maintenance.getWindow': z.strictObject({ cluster_id: segment }),
	'maintenance.setWindow': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			offset_duration: z
				.string()
				.describe(
					'OffsetDuration is the duration from the start of a week (Monday 00:00 UTC) that this maintenance window will start after. Must be less than 1 week.',
				),
			window_duration: z
				.string()
				.describe(
					'WindowDuration is the duration of the maintenance window. Must be at least 6 hours and less than 1 week.',
				),
		}),
	}),
	'maintenance.removeWindow': z.strictObject({ cluster_id: segment }),
	'maintenance.listBlackouts': z.strictObject({
		cluster_id: segment,
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'maintenance.getBlackout': z.strictObject({
		cluster_id: segment,
		blackout_window_id: segment,
	}),
	'maintenance.createBlackout': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			end_time: dateTime.describe(
				'The end time of the blackout window (UTC). Can be up to 14 days after the start time. Must not be more than three months after the current time.',
			),
			start_time: dateTime.describe(
				'The start time of the blackout window (UTC). Must be scheduled at least 7 days in advance.',
			),
		}),
	}),
	'maintenance.updateBlackout': z.strictObject({
		cluster_id: segment,
		blackout_window_id: segment,
		body: z
			.strictObject({
				end_time: dateTime
					.optional()
					.describe(
						'Optional new UTC end time for the blackout window. Can be up to 14 days after the start time. Must not be more than three months after the current time.',
					),
				start_time: dateTime
					.optional()
					.describe(
						'Optional new UTC start time for the blackout window. Must be scheduled at least 7 days in advance.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'maintenance.removeBlackout': z.strictObject({
		cluster_id: segment,
		blackout_window_id: segment,
	}),
	'disruptions.get': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id is the cluster we are requesting disruption information for.',
		),
	}),
	'disruptions.set': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id specifies the cluster for this request.',
		),
		body: z
			.strictObject({
				regional_disruptor_specifications: z
					.array(regionalDisruptorSpecificationInput)
					.optional()
					.describe(
						'regional_disruptor_specifications specify how regions are to be disrupted. Any Cluster region that is not specified here will not be disrupted. A cluster region that was previously disrupted but is not listed here will be removed from disruption. To stop all disruptions, set this to an empty list or omit it from the request.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Say which failures to simulate, or send an empty regional_disruptor_specifications to end the test.',
			),
	}),
	'allowlist.list': z.strictObject({
		cluster_id: segment,
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'allowlist.add': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			cidr_ip: z.string(),
			cidr_mask: z.number().int(),
			name: z.string().optional(),
			sql: z.boolean(),
			ui: z.boolean(),
		}),
	}),
	'allowlist.update': z.strictObject({
		cluster_id: segment,
		cidr_ip: segment,
		cidr_mask: segment,
		body: z.strictObject({
			name: z.string().optional(),
			sql: z.boolean(),
			ui: z.boolean(),
		}),
	}),
	'allowlist.remove': z.strictObject({
		cluster_id: segment,
		cidr_ip: segment,
		cidr_mask: segment,
	}),
	'egressRules.list': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id identifies the CockroachDB cluster owning the set of returned egress rules.',
		),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'egressRules.get': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id uniquely identifies the cluster owning the egress rule.',
		),
		rule_id: segment.describe(
			'rule_id is the UUID of an existing egress rule.',
		),
	}),
	'egressRules.create': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id identifies the cluster to which this egress rule applies.',
		),
		body: z.strictObject({
			description: z
				.string()
				.describe(
					'description is text that serves to document the rules purpose.',
				),
			destination: z
				.string()
				.describe(
					'destination is the endpoint (or subnetwork if CIDR) to which traffic is allowed.',
				),
			idempotency_key: z
				.string()
				.optional()
				.describe(
					'idempotency_key uniquely identifies this request. If not set, it will be set by the server.',
				),
			name: z.string().describe('name is the name of the egress rule.'),
			paths: z
				.array(z.string())
				.optional()
				.describe(
					'Deprecated: This field is ignored and will be removed in the next version. paths are the allowed URL paths. If empty, all paths are allowed. Only valid if Type="FQDN".',
				),
			ports: z
				.array(z.number().int())
				.optional()
				.describe(
					'ports are the allowed ports for TCP protocol. If Empty, all ports are allowed.',
				),
			type: z
				.string()
				.describe(
					'type classifies the Destination field. Valid types include: "FQDN", "CIDR".',
				),
		}),
	}),
	'egressRules.update': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id uniquely identifies the cluster owning the egress rule.',
		),
		rule_id: segment.describe(
			'rule_id is the UUID of an existing egress rule. This field is required.',
		),
		body: z.strictObject({
			description: z
				.string()
				.optional()
				.describe(
					'description is text that serves to document the rules purpose.',
				),
			destination: z
				.string()
				.describe(
					'destination is a CIDR range or fully-qualified domain name to which outgoing traffic should be allowed. This field is required.',
				),
			idempotency_key: z
				.string()
				.optional()
				.describe(
					'idempotency_key uniquely identifies this request. If not set, it will be set by the server.',
				),
			ports: z
				.array(z.number().int())
				.describe(
					'The ports the rule allows. An empty list allows all ports, so send the ones to keep.',
				),
			type: z
				.string()
				.describe(
					'type is the destination type of this rule. Example values are FQDN or CIDR. This field is required.',
				),
		}),
	}),
	'egressRules.remove': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id uniquely identifies the cluster owning the egress rule.',
		),
		rule_id: segment.describe(
			'rule_id is the UUID of an existing egress rule. This field is required.',
		),
		idempotency_key: z
			.string()
			.optional()
			.describe(
				'idempotency_key uniquely identifies this request. If not set, it will be set by the server.',
			),
	}),
	'egressRules.setPolicy': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id identifies the cluster whose egress policy will be updated.',
		),
		body: z.strictObject({
			allow_all: z
				.boolean()
				.describe(
					'allow_all, if true results in unrestricted egress traffic. If false, egress traffic is set to default-deny and is managed via the Egress Rule Management API.',
				),
			idempotency_key: z
				.string()
				.optional()
				.describe(
					'idempotency_key uniquely identifies this request. If not set, it will be set by the server.',
				),
		}),
	}),
	'privateEndpoints.listServices': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID for the cluster.'),
	}),
	'privateEndpoints.createServices': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID for the cluster.'),
	}),
	'privateEndpoints.listConnections': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID for the cluster.'),
	}),
	'privateEndpoints.addConnection': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id is the id of the cluster to which the private endpoint connection will be added.',
		),
		body: z.strictObject({
			endpoint_id: identifier.describe(
				"endpoint_id is the id of the private endpoint associated with a cluster's private endpoint service. The private endpoint is customer-created and its id is generated by the cloud provider at endpoint creation time.",
			),
		}),
	}),
	'privateEndpoints.removeConnection': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id is the id of the cluster from which the private endpoint connection will be removed.',
		),
		endpoint_id: pathKey.describe(
			"endpoint_id is the id of the private endpoint associated with a cluster's private endpoint service.",
		),
	}),
	'privateEndpoints.listAwsConnections': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID for the cluster.'),
	}),
	'privateEndpoints.setAwsConnection': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID for the cluster.'),
		endpoint_id: segment.describe(
			"endpoint_id is the ID for the VPC endpoint on the customer's side.",
		),
		body: z.strictObject({
			status: z
				.enum(['AVAILABLE', 'REJECTED'])
				.describe(
					'- AVAILABLE: accept/verify the connection on the service side. - REJECTED: reject the connection on the service side.',
				),
		}),
	}),
	'privateEndpoints.listTrustedOwners': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID for the cluster.'),
	}),
	'privateEndpoints.getTrustedOwner': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID for the cluster.'),
		owner_id: segment.describe(
			'owner_id corresponds to the UUID of the private endpoint trusted owner entry.',
		),
	}),
	'privateEndpoints.addTrustedOwner': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID for the cluster.'),
		body: z.strictObject({
			external_owner_id: identifier.describe(
				'external_owner_id is the identifier of the owner within the cloud provider for private endpoint connections. A wildcard character ("*") can be used to denote all owners.',
			),
			type: z
				.enum(['AWS_ACCOUNT_ID'])
				.describe(
					'- AWS_ACCOUNT_ID: AWS_ACCOUNT_ID represents the 12-digit AWS account number.',
				),
		}),
	}),
	'privateEndpoints.removeTrustedOwner': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID for the cluster.'),
		owner_id: segment.describe(
			'owner_id corresponds to the UUID of the private endpoint trusted owner entry.',
		),
	}),
	'egressEndpoints.list': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id identifies the CockroachDB Cloud cluster whose egress private endpoints to list.',
		),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'egressEndpoints.get': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id identifies the CockroachDB Cloud cluster owning the egress private endpoint.',
		),
		id: segment.describe(
			'id is the UUID value of the egress private endpoint in CockroachDB Cloud.',
		),
	}),
	'egressEndpoints.create': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id identifies the cluster to which this egress private endpoint applies.',
		),
		body: z.strictObject({
			region: z
				.string()
				.describe(
					'region represents the region that the endpoint will be created in.',
				),
			target_service_identifier: z
				.string()
				.describe(
					'target_service_identifier represents the identifier of the target service. User-visible in CRL and CSP consoles as the "thing" the user is telling us to connect to, i.e. Service Name for AWS, Service Attachment for GCP, or ARN for AWS MSK.',
				),
			target_service_type: z.enum([
				'PRIVATE_SERVICE',
				'MSK_SASL_SCRAM',
				'MSK_SASL_IAM',
				'MSK_TLS',
			]),
		}),
	}),
	'egressEndpoints.update': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id identifies the CockroachDB Cloud cluster owning the egress private endpoint.',
		),
		id: segment.describe(
			'id is the UUID value of the egress private endpoint in CockroachDB Cloud.',
		),
		body: z.strictObject({
			domain_names: z
				.array(z.string())
				.describe(
					'domain_names are the domain names to associate with the egress private endpoint.',
				),
		}),
	}),
	'egressEndpoints.remove': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id identifies the CockroachDB Cloud cluster owning the egress private endpoint.',
		),
		id: segment.describe(
			'id is the UUID value of the egress private endpoint in CockroachDB Cloud.',
		),
	}),
	'encryption.get': z.strictObject({ cluster_id: segment }),
	'encryption.enable': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			region_specs: z.array(cMEKRegionSpecificationInput),
		}),
	}),
	'encryption.update': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			region_specs: z.array(cMEKRegionSpecificationInput),
		}),
	}),
	'encryption.revoke': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			action: z
				.enum(['REVOKE'])
				.describe(
					'CMEKCustomerAction enumerates the actions a customer can take on a cluster that has been enabled for CMEK.',
				),
		}),
	}),
	'clientCertificates.get': z.strictObject({ cluster_id: segment }),
	'clientCertificates.set': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({ x509_pem_cert: z.string() }),
	}),
	'clientCertificates.update': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id is the ID of the cluster whose client CA cert is being updated.',
		),
		body: z
			.strictObject({
				update_mode: z
					.enum(['REPLACE', 'APPEND'])
					.optional()
					.describe(
						'- REPLACE: REPLACE overwrites all existing certs with the provided cert. This matches the behavior of the SetClientCACert (POST) endpoint. This is the default when update_mode is omitted. - APPEND: APPEND adds the provided cert to the existing cert bundle. This mode enables no-downtime certificate rotation: append the new cert, roll it out across clients, then REPLACE with only the new cert to drop the old one.',
					),
				x509_pem_cert: z
					.string()
					.optional()
					.describe(
						'x509_pem_cert is the PEM-encoded X.509 CA certificate to apply.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'clientCertificates.remove': z.strictObject({ cluster_id: segment }),
	'logExport.get': z.strictObject({ cluster_id: segment }),
	'logExport.enable': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			auth_principal: z
				.string()
				.optional()
				.describe(
					'auth_principal is used in different contexts based on integration. CloudWatch: AWS Role ARN that identifies a role that the cluster account can assume to write to CloudWatch GCP Cloud Logging: GCP Project ID that the cluster service account has permissions to write to for cloud logging. Azure Log Analytics (AZURE_LOG_ANALYTICS): CustomerID or WorkspaceID.',
				),
			aws_external_id: identifier
				.optional()
				.describe(
					"aws_external_id to include when assuming the IAM role specified by role_arn. Optional. A specific value may be required by the role's trust policy. Only supported for Advanced clusters on AWS. If provided for a Standard cluster, the request is rejected.",
				),
			azure_client_id: identifier
				.optional()
				.describe(
					'Azure client ID for the app registration used by the Logs Ingestion API. Required when type is AZURE_LOG_ANALYTICS_V2.',
				),
			azure_client_secret: z
				.string()
				.optional()
				.describe(
					'Azure client secret for the app registration used by the Logs Ingestion API. Required when type is AZURE_LOG_ANALYTICS_V2.',
				),
			azure_dce_endpoint: z
				.string()
				.optional()
				.describe(
					'Logs ingestion endpoint of the Azure Data Collection Endpoint (DCE). For example, https://{dce-name}.{region}.ingest.monitor.azure.com. Required when type is AZURE_LOG_ANALYTICS_V2.',
				),
			azure_dcr_immutable_id: identifier
				.optional()
				.describe(
					'Immutable ID of the Azure Data Collection Rule (DCR), for example dcr-... Required when type is AZURE_LOG_ANALYTICS_V2.',
				),
			azure_dcr_resource_id: identifier
				.optional()
				.describe(
					'Full ARM resource ID of the Azure Data Collection Rule (DCR). Cockroach Cloud reads and updates this DCR to add streams for each configured log group. For example, /subscriptions/{subscription-id}/resourceGroups/{resource-group}/providers/Microsoft.Insights/dataCollectionRules/{dcr-name}. Required when type is AZURE_LOG_ANALYTICS_V2.',
				),
			azure_shared_key: z
				.string()
				.optional()
				.describe(
					'The primary or the secondary connected sources client authentication key. This is used to export logs to Azure Log Analytics via the legacy HTTP Data Collector API. Deprecated: use azure_client_secret instead.',
				),
			azure_tenant_id: identifier
				.optional()
				.describe(
					'Azure tenant ID for the app registration used by the Logs Ingestion API. Required when type is AZURE_LOG_ANALYTICS_V2.',
				),
			azure_workspace_resource_id: identifier
				.optional()
				.describe(
					'Full ARM resource ID of the Log Analytics workspace. Cockroach Cloud creates or updates the required custom tables for each configured log group. For example, /subscriptions/{subscription-id}/resourceGroups/{resource-group}/providers/Microsoft.OperationalInsights/workspaces/{workspace-name}. Required when type is AZURE_LOG_ANALYTICS_V2.',
				),
			groups: z
				.array(logExportGroupInput)
				.optional()
				.describe(
					'groups is a collection of log group configurations that allows the customer to define collections of CRDB log channels that are aggregated separately at the target sink.',
				),
			log_name: z
				.string()
				.describe(
					"log_name is an identifier for the logs in the customer's log sink. For AZURE_LOG_ANALYTICS_V2, it must start with a letter and contain only letters, digits, and underscores.",
				),
			omitted_channels: z
				.array(z.string())
				.optional()
				.describe(
					'omitted_channels is a list of channels that the user does not want to export logs for.',
				),
			otlp_endpoint: z
				.string()
				.optional()
				.describe(
					'otlp_endpoint is the OTLP/HTTP URL for the OTLP_HTTP sink type. Customers may provide either a base endpoint or a full /v1/logs endpoint. Required when type is OTLP_HTTP.',
				),
			otlp_headers: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'otlp_headers are auth headers (name->value) for the OTLP_HTTP sink, e.g. {"authorization": "Bearer ..."}. Write-only: values are stored securely and never returned. For existing OTLP_HTTP configurations, omitting this field or sending an empty map preserves the stored headers; sending a non-empty map replaces them.',
				),
			redact: z
				.boolean()
				.optional()
				.describe(
					'redact allows the customer to set a default redaction policy for logs before they are exported to the target sink. If a group config omits a redact flag and this one is set to `true`, then that group will receive redacted logs.',
				),
			region: z
				.string()
				.optional()
				.describe(
					'region allows the customer to override the destination region for all logs for a cluster.',
				),
			type: z
				.enum([
					'AWS_CLOUDWATCH',
					'GCP_CLOUD_LOGGING',
					'AZURE_LOG_ANALYTICS',
					'AZURE_LOG_ANALYTICS_V2',
					'OTLP_HTTP',
				])
				.describe(
					"LogExportType identifies the destination used for exported logs. Cloud-native destinations use their provider's logging service, while OTLP_HTTP sends logs to a customer-configured OTLP/HTTP endpoint. - AZURE_LOG_ANALYTICS: AZURE_LOG_ANALYTICS is the legacy Azure export path via the HTTP Data Collector API (retiring 2026-09-14). Deprecated: use AZURE_LOG_ANALYTICS_V2 instead. - AZURE_LOG_ANALYTICS_V2: AZURE_LOG_ANALYTICS_V2 exports to Azure Monitor via the Logs Ingestion API and DCR-based ingestion, replacing the deprecated AZURE_LOG_ANALYTICS path that uses the HTTP Data Collector API (retiring 2026-09-14).",
				),
		}),
	}),
	'logExport.disable': z.strictObject({ cluster_id: segment }),
	'metricExport.getCloudWatch': z.strictObject({ cluster_id: segment }),
	'metricExport.enableCloudWatch': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			external_id: identifier
				.optional()
				.describe(
					"external_id to include when assuming the IAM role specified by role_arn. Optional. A specific value may be required by the role's trust policy. Only supported for Advanced clusters. If provided for a Standard cluster, the request is rejected.",
				),
			log_group_name: z
				.string()
				.optional()
				.describe('log_group_name is the customized log group name.'),
			role_arn: z
				.string()
				.describe(
					'role_arn is the IAM role used to upload metric segments to the target AWS account.',
				),
			target_region: z
				.string()
				.optional()
				.describe(
					'target_region specifies the specific AWS region that the metrics will be exported to.',
				),
		}),
	}),
	'metricExport.disableCloudWatch': z.strictObject({ cluster_id: segment }),
	'metricExport.getDatadog': z.strictObject({ cluster_id: segment }),
	'metricExport.enableDatadog': z.strictObject({
		cluster_id: segment,
		body: z.strictObject({
			api_key: z.string().describe('api_key is a Datadog API key.'),
			site: z.enum(['US1', 'US3', 'US5', 'US1_GOV', 'EU1']),
		}),
	}),
	'metricExport.disableDatadog': z.strictObject({ cluster_id: segment }),
	'metricExport.getOtlp': z.strictObject({ cluster_id: segment }),
	'metricExport.enableOtlp': z.strictObject({
		cluster_id: segment.describe(
			'cluster_id is the ID of the cluster to enable OTLP metric export for.',
		),
		body: z.strictObject({
			cloudwatch: otlpMetricExportCloudWatchInput
				.optional()
				.describe(
					'OtlpMetricExportCloudWatch configures the CloudWatch OTLP metrics profile.',
				),
		}),
	}),
	'metricExport.disableOtlp': z.strictObject({ cluster_id: segment }),
	'metricExport.getPrometheus': z.strictObject({ cluster_id: segment }),
	'metricExport.enablePrometheus': z.strictObject({ cluster_id: segment }),
	'metricExport.disablePrometheus': z.strictObject({ cluster_id: segment }),
	'runtimeScanning.get': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID of the cluster.'),
	}),
	'runtimeScanning.enable': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID of the cluster.'),
		body: z.strictObject({
			type: z
				.enum(['WIZ'])
				.describe(
					'The agent. To turn scanning off, use runtimeScanning.disable.',
				),
		}),
	}),
	'runtimeScanning.disable': z.strictObject({
		cluster_id: segment.describe('cluster_id is the ID of the cluster.'),
	}),
	'migrationAssistant.get': z.strictObject({
		cluster_id: segment.describe(
			'The ID of the cluster whose assistant to fetch.',
		),
	}),
	'migrationAssistant.create': z.strictObject({
		cluster_id: segment.describe(
			'The ID of the cluster to deploy the assistant on.',
		),
		body: z.strictObject({
			region: z
				.string()
				.optional()
				.describe(
					"The cluster region to deploy into. Optional; empty selects a default region (the cluster's first region ordered by locality, which is not necessarily its original primary region). Must be one of the cluster's existing regions. The chosen region is reported as the assistant's deployed_region.",
				),
		}),
	}),
	'migrationAssistant.remove': z.strictObject({
		cluster_id: segment.describe(
			'The ID of the cluster whose assistant to delete.',
		),
	}),
	'migrationAssistant.getSourceCertificate': z.strictObject({
		cluster_id: segment.describe(
			'The ID of the cluster whose source-database CA certificate to fetch.',
		),
	}),
	'migrationAssistant.setSourceCertificate': z.strictObject({
		cluster_id: segment.describe(
			'The ID of the cluster whose source-database CA certificate to update.',
		),
		body: z.strictObject({
			x509_pem_cert: z
				.string()
				.describe('The PEM-encoded X.509 CA certificate bundle to apply.'),
		}),
	}),
	'migrationAssistant.removeSourceCertificate': z.strictObject({
		cluster_id: segment.describe(
			'The ID of the cluster whose source-database CA certificate to delete.',
		),
	}),
	'folders.list': z.strictObject({
		path: z
			.string()
			.optional()
			.describe(
				'Optional filter to limit the response to include only results that match the given absolute path to that folder. Preceding and ending "/" are optional. For example /folder1/folder2, /folder1/folder2/, folder1/folder2, and folder1/folder2/ are all equivalent. If no matching folder is found, an empty list is returned.',
			),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'folders.get': z.strictObject({ folder_id: segment }),
	'folders.listContents': z.strictObject({
		folder_id: segment,
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'folders.create': z.strictObject({
		body: z.strictObject({
			labels: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'labels are key-value pairs used to organize and categorize resources.',
				),
			name: z.string(),
			parent_id: anyId
				.optional()
				.describe(
					'The parent ID is a folder ID. An empty string or "root" will create a folder at the root level.',
				),
		}),
	}),
	'folders.update': z.strictObject({
		folder_id: segment,
		body: z
			.strictObject({
				labels: z
					.record(z.string(), z.string())
					.optional()
					.describe(
						'labels are key-value pairs used to organize and categorize resources. If the labels field is included in the request: Any existing labels on the folder that are not included will be removed, and any new labels specified will be added. If the labels field is omitted from the request entirely, all existing labels will remain unchanged.',
					),
				name: z.string().optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'folders.move': z.strictObject({
		folder_id: segment,
		body: z.strictObject({
			parent_id: anyId.describe(
				'The folder to move into. An empty string or "root" moves it to the top level.',
			),
		}),
	}),
	'folders.remove': z.strictObject({ folder_id: segment }),
	'invoices.list': z.strictObject({
		status: z
			.enum(['FINALIZED', 'DRAFT'])
			.optional()
			.describe(
				'Filters the response to only include invoices with the specified status. This will be sent as a query parameter on the GET request. If not specified, both Finalized and Draft invoices will be included.',
			),
		start_time: dateTime
			.optional()
			.describe(
				'start_time filters the response to invoices whose billing period started at or after this time (inclusive). Must be in RFC3339 format (e.g., 2024-01-01T00:00:00Z). Defaults to organization creation time if omitted.',
			),
		end_time: dateTime
			.optional()
			.describe(
				'end_time filters the response to invoices whose billing period ended at or before this time (exclusive). Must be in RFC3339 format (e.g., 2024-12-31T23:59:59Z). Defaults to current time if omitted.',
			),
	}),
	'invoices.get': z.strictObject({
		invoice_id: segment.describe(
			"invoice_id is the unique ID representing the invoice. invoice_id is used to retrieve a specific billing period's invoice.",
		),
	}),
	'invoices.listDailyUsage': z.strictObject({
		invoice_id: segment.describe(
			'invoice_id is the unique ID of the invoice (billing period) whose daily usage is returned.',
		),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'roles.list': z.strictObject({
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'roles.get': z.strictObject({
		user_id: segment.describe(
			'user_id is the ID of the user, service account, or group whose roles are being retrieved.',
		),
	}),
	'roles.replace': z.strictObject({
		user_id: segment.describe(
			'user_id is the ID of the user, service account, or group.',
		),
		body: z.strictObject({
			roles: z
				.array(builtInRoleInput)
				.describe(
					'roles is the complete set of roles for the user, service account, or group.',
				),
		}),
	}),
	'roles.add': z
		.strictObject({
			user_id: segment.describe(
				'user_id is the ID of the user, service account, or group to add the role to.',
			),
			resource_type: z
				.enum(['ORGANIZATION', 'CLUSTER', 'FOLDER'])
				.describe('resource_type is the type of resource the role applies to.'),
			resource_id: z
				.union([z.literal(''), segment])
				.describe(
					'The cluster or folder. An empty string only for a role on the whole organization, with resource_type ORGANIZATION.',
				),
			role_name: z
				.enum([
					'BILLING_COORDINATOR',
					'ORG_ADMIN',
					'ORG_MEMBER',
					'CLUSTER_ADMIN',
					'CLUSTER_OPERATOR_WRITER',
					'CLUSTER_DEVELOPER',
					'CLUSTER_CREATOR',
					'FOLDER_ADMIN',
					'FOLDER_MOVER',
					'METRICS_VIEWER',
					'CLUSTER_MONITOR',
					'BILLING_VIEWER',
					'AUDITOR',
					'CLUSTER_DATA_ACCESSOR',
				])
				.describe('role_name is the role to grant.'),
		})
		.refine(
			(args) =>
				args.resource_id !== '' || args.resource_type === 'ORGANIZATION',
			'Give resource_id. An empty one is only for a role on the whole organization.',
		),
	'roles.remove': z
		.strictObject({
			user_id: segment.describe(
				'user_id is the ID of the user, service account, or group to remove the role from.',
			),
			resource_type: z
				.enum(['ORGANIZATION', 'CLUSTER', 'FOLDER'])
				.describe('resource_type is the type of resource the role applies to.'),
			resource_id: z
				.union([z.literal(''), segment])
				.describe(
					'The cluster or folder. An empty string only for a role on the whole organization, with resource_type ORGANIZATION.',
				),
			role_name: z
				.enum([
					'BILLING_COORDINATOR',
					'ORG_ADMIN',
					'ORG_MEMBER',
					'CLUSTER_ADMIN',
					'CLUSTER_OPERATOR_WRITER',
					'CLUSTER_DEVELOPER',
					'CLUSTER_CREATOR',
					'FOLDER_ADMIN',
					'FOLDER_MOVER',
					'METRICS_VIEWER',
					'CLUSTER_MONITOR',
					'BILLING_VIEWER',
					'AUDITOR',
					'CLUSTER_DATA_ACCESSOR',
				])
				.describe('role_name is the role to revoke.'),
		})
		.refine(
			(args) =>
				args.resource_id !== '' || args.resource_type === 'ORGANIZATION',
			'Give resource_id. An empty one is only for a role on the whole organization.',
		),
	'roles.findPerson': z.strictObject({
		email: z.string().describe('an email address is required.'),
	}),
	'serviceAccounts.list': z.strictObject({
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
		service_account_name: z
			.string()
			.optional()
			.describe('Optional case-insensitive filter for service account name.'),
		roles: z
			.array(
				z.enum([
					'BILLING_COORDINATOR',
					'ORG_ADMIN',
					'ORG_MEMBER',
					'CLUSTER_ADMIN',
					'CLUSTER_OPERATOR_WRITER',
					'CLUSTER_DEVELOPER',
					'CLUSTER_CREATOR',
					'FOLDER_ADMIN',
					'FOLDER_MOVER',
					'METRICS_VIEWER',
					'CLUSTER_MONITOR',
					'BILLING_VIEWER',
					'AUDITOR',
					'CLUSTER_DATA_ACCESSOR',
				]),
			)
			.optional()
			.describe(
				'If specified, only service accounts holding at least one of these roles (either directly or via a group) are returned. - FOLDER_ADMIN: Preview: A folder admin role. - FOLDER_MOVER: Preview: A folder mover role. - AUDITOR: Limited Access: An auditor role with org-wide, read-only visibility into configuration, identity, authorization, audit logs, and cluster metadata. - CLUSTER_DATA_ACCESSOR: Limited Access: A cluster data accessor role with SQL and data access to clusters (databases, SQL shell, DB Console) without cluster-management privileges.',
			),
	}),
	'serviceAccounts.get': z.strictObject({
		id: segment.describe('The ID of the service account.'),
	}),
	'serviceAccounts.create': z.strictObject({
		body: z.strictObject({
			description: z.string().describe('description of the service account.'),
			name: z.string().describe('name of the service account.'),
			roles: z
				.array(builtInRoleInput)
				.describe('roles that are assigned to the service account.'),
		}),
	}),
	'serviceAccounts.update': z.strictObject({
		id: segment.describe('The ID of the service account.'),
		body: z
			.strictObject({
				description: z
					.string()
					.optional()
					.describe('description of the service account.'),
				name: z.string().optional().describe('name of the service account.'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'serviceAccounts.remove': z.strictObject({
		id: segment.describe('the ID of the service account.'),
	}),
	'serviceAccounts.listCredentials': z.strictObject({
		service_account_id: segment.describe(
			'The ID of the service account whose credentials to list.',
		),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
		status_filter: z
			.enum(['ACTIVE', 'DISABLED'])
			.optional()
			.describe(
				'Optional filter by credential status. Defaults to returning all credentials, active and disabled. - ACTIVE: Only active (not disabled) credentials. - DISABLED: Only disabled credentials.',
			),
	}),
	'serviceAccounts.createCredential': z.strictObject({
		service_account_id: segment.describe(
			'The ID of the service account to create the credential for.',
		),
		body: z.strictObject({
			algorithm: z
				.enum(['RS256', 'PS256', 'ES256', 'ES384'])
				.describe(
					'- RS256: RS256 (RSASSA-PKCS1-v1_5 using SHA-256). - PS256: PS256 (RSASSA-PSS using SHA-256). - ES256: ES256 (ECDSA using P-256 and SHA-256). - ES384: ES384 (ECDSA using P-384 and SHA-384).',
				),
			description: z
				.string()
				.optional()
				.describe('An optional longer description.'),
			expires_at: dateTime.describe(
				'Required. When the credential expires; must be in the future. There is no maximum lifetime.',
			),
			name: z.string().describe('A human-readable name for the credential.'),
			public_key: z
				.string()
				.describe(
					'The PEM-encoded public key used to verify signed JWT assertions.',
				),
		}),
	}),
	'serviceAccounts.removeCredential': z.strictObject({
		service_account_id: segment.describe(
			'The ID of the service account the credential belongs to.',
		),
		credential_id: segment.describe('The ID of the credential to delete.'),
	}),
	'serviceAccounts.listAllowlist': z.strictObject({
		service_account_id: segment.describe(
			'service_account_id identifies the service account whose IP allowlist is being listed.',
		),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'serviceAccounts.addAllowlistEntry': z.strictObject({
		service_account_id: segment.describe(
			'service_account_id identifies the service account to add the entry to.',
		),
		body: z.strictObject({
			cidr_ip: z
				.string()
				.describe(
					'cidr_ip is the IP address component of the CIDR block (IPv4 or IPv6).',
				),
			cidr_mask: z
				.number()
				.int()
				.describe(
					'cidr_mask is the prefix length of the CIDR block (0-32 for IPv4, 0-128 for IPv6).',
				),
			name: z
				.string()
				.optional()
				.describe('name is an optional human-readable label for this entry.'),
		}),
	}),
	'serviceAccounts.updateAllowlistEntry': z.strictObject({
		service_account_id: segment.describe(
			'service_account_id identifies the service account that owns the entry.',
		),
		cidr_ip: segment.describe(
			'cidr_ip is the IP address component of the CIDR block to update (IPv4 or IPv6).',
		),
		cidr_mask: segment.describe(
			'cidr_mask is the prefix length of the CIDR block to update.',
		),
		body: z
			.strictObject({
				name: z
					.string()
					.optional()
					.describe(
						'name is an optional human-readable label for this entry. Omit it to leave the stored label unchanged; send an empty string to clear it.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'serviceAccounts.removeAllowlistEntry': z.strictObject({
		service_account_id: segment.describe(
			'service_account_id identifies the service account that owns the entry.',
		),
		cidr_ip: segment.describe(
			'cidr_ip is the IP address component of the CIDR block to delete (IPv4 or IPv6).',
		),
		cidr_mask: segment.describe(
			'cidr_mask is the prefix length of the CIDR block to delete.',
		),
	}),
	'apiKeys.list': z.strictObject({
		service_account_id: identifier
			.optional()
			.describe(
				'Optional filter to limit the response to include only api keys for a specific service account.',
			),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'apiKeys.get': z.strictObject({
		id: segment.describe('the ID of the api key.'),
	}),
	'apiKeys.create': z.strictObject({
		body: z.strictObject({
			name: z.string().describe('The name of the api key.'),
			service_account_id: identifier.describe(
				'The ID of the service account to create the api key for.',
			),
		}),
	}),
	'apiKeys.rename': z.strictObject({
		id: segment.describe('The ID of the api key.'),
		body: z.strictObject({
			name: z
				.string()
				.min(1)
				.describe('The new name of the api key. Required; must not be empty.'),
		}),
	}),
	'apiKeys.remove': z.strictObject({
		id: segment.describe('The ID of the api key.'),
	}),
	'jwtIssuers.list': z.strictObject({
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'jwtIssuers.get': z.strictObject({
		id: segment.describe('The unique identifier of the JWT Issuer resource'),
	}),
	'jwtIssuers.create': z.strictObject({
		body: z.strictObject({
			audience: z.string(),
			claim: z.string().optional(),
			identity_map: z
				.array(jWTIssuerIdentityMapEntryInput)
				.optional()
				.describe(
					'Which token identities stand for which person (by email) or service account (by ID). They can do what that person or account can. A broad pattern lets many identities in.',
				),
			issuer_url: z.string(),
			jwks: z.string().optional(),
		}),
	}),
	'jwtIssuers.update': z.strictObject({
		id: segment.describe('The unique identifier of the JWT Issuer resource'),
		body: z
			.strictObject({
				audience: z.string().optional(),
				claim: z.string().optional(),
				identity_map: z
					.array(jWTIssuerIdentityMapEntryInput)
					.optional()
					.describe(
						'Which token identities stand for which person (by email) or service account (by ID). They can do what that person or account can. A broad pattern lets many identities in.',
					),
				issuer_url: z.string().optional(),
				jwks: z.string().optional(),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'jwtIssuers.remove': z.strictObject({
		id: segment.describe('The unique identifier of the JWT Issuer resource'),
	}),
	'replication.list': z.strictObject({
		primary_cluster_id: identifier
			.optional()
			.describe(
				'primary_cluster_id, if set, will cause only replication streams with this cluster as the primary to be returned.',
			),
		standby_cluster_id: identifier
			.optional()
			.describe(
				'standby_cluster_id, if set, will cause only replication streams with this cluster as the standby to be returned.',
			),
		cluster_id: identifier
			.optional()
			.describe(
				'cluster_id, if set, will cause replication streams with this cluster as the primary or the standby to be returned.',
			),
		show_completed: z
			.boolean()
			.optional()
			.describe(
				'show_completed specifies whether or not replication streams in the completed state are shown.',
			),
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'replication.get': z.strictObject({
		id: segment.describe('id is the ID of the replication stream to get.'),
	}),
	'replication.create': z.strictObject({
		body: z.strictObject({
			primary_cluster_id: identifier.describe(
				'primary_cluster_id is the ID of the cluster that is being replicated.',
			),
			standby_cluster_id: identifier.describe(
				'standby_cluster_id is the ID of the cluster that data is being replicated to.',
			),
		}),
	}),
	'replication.update': z.strictObject({
		id: segment.describe('id is the ID of the replication stream to update.'),
		body: z.strictObject({
			failover_at: dateTime
				.optional()
				.describe(
					"failover_at is the crdb system time at which failover occurs. If the user sets the status to 'FAILING_OVER' but omits failover_at, the failover time will default to the latest consistent replicated time. Otherwise, the user can pick a time up to one hour in the future to schedule a failover, or a time in the past to restore the cluster to a recent state. failover_at is not required when updating the status to 'CANCELED'.",
				),
			status: z
				.enum(['FAILING_OVER', 'CANCELED'])
				.describe(
					'FAILING_OVER makes the standby the live cluster. CANCELED ends the replication.',
				),
		}),
	}),
	'workspaces.list': z.strictObject({
		page: z.string().optional(),
		limit: z.number().int().optional(),
		asOfTime: dateTime.optional(),
		sortOrder: z
			.enum(['ASC', 'DESC'])
			.optional()
			.describe(
				'- ASC: Sort in ascending order. This is the default unless otherwise specified. - DESC: Sort in descending order.',
			),
	}),
	'workspaces.get': z.strictObject({
		workspace_id: segment.describe('The unique identifier of the workspace.'),
	}),
	'workspaces.update': z.strictObject({
		workspace_id: segment.describe('The unique identifier of the workspace.'),
		body: z
			.strictObject({
				default_virtual_cpu_burst_limit: z
					.number()
					.int()
					.optional()
					.describe(
						'Omitted leaves the current default. Applies only to virtual clusters created after this change.',
					),
				name: z
					.string()
					.optional()
					.describe('Omitted leaves the current name.'),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'workspaces.createCluster': z.strictObject({
		workspace_id: segment.describe(
			'The unique identifier of the workspace to create the cluster in.',
		),
		body: z.strictObject({
			delete_protection: z.enum(['ENABLED', 'DISABLED']).optional(),
			labels: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'labels are key-value pairs used to organize and categorize resources.',
				),
			name: z.string().describe('The name of the cluster.'),
			parent_id: anyId
				.optional()
				.describe(
					'The parent ID is a folder ID. An empty string or "root" will create a cluster at the root level.',
				),
			primary_region: z
				.string()
				.optional()
				.describe(
					'Specify which region should be made the primary region. This field is required if the cluster spans more than one region, and must be one of the regions the cluster spans.',
				),
			regions: z
				.array(z.string())
				.optional()
				.describe(
					'regions is the subset of the workspace\'s regions to create this cluster in. Omit to use every region in the workspace. Gives an error if a region is specified that is not in the workspace. Values are the cloud provider\'s region codes, for example "us-east-1".',
				),
			virtual_cpu_burst_limit: z
				.number()
				.int()
				.optional()
				.describe(
					"Sets a custom value for the maximum vCPUs this cluster may use at once. Omit to inherit the workspace's default. Setting a custom vCPU burst limit requires edit permission on the workspace.",
				),
		}),
	}),
	'workspaces.updateCluster': z.strictObject({
		workspace_id: segment.describe(
			'The unique identifier of the workspace the cluster belongs to.',
		),
		cluster_id: segment.describe('The unique identifier of the cluster.'),
		body: z
			.strictObject({
				delete_protection: z.enum(['ENABLED', 'DISABLED']).optional(),
				labels: z
					.record(z.string(), z.string())
					.optional()
					.describe(
						'labels are key-value pairs used to organize and categorize resources. If the labels field is included in the request, any existing labels on the cluster that are not included are removed, and any new labels specified are added. If the labels field is omitted from the request entirely, all existing labels remain unchanged.',
					),
				parent_id: anyId
					.optional()
					.describe(
						'The parent ID is a folder ID. An empty string or "root" moves the cluster to the root level. Omit to leave the cluster where it is.',
					),
				primary_region: z
					.string()
					.optional()
					.describe(
						'Specify which region should be made the primary region. It must be one the cluster will span, either from the regions above or, when those are omitted, from the regions the cluster already has. When omitted, the current primary region is kept if it is still listed.',
					),
				regions: z
					.array(z.string())
					.optional()
					.describe(
						'The regions the cluster should span, as cloud provider region codes, for example "us-east-1". Get the workspace to see which are available. Omit to leave the current regions alone.',
					),
				virtual_cpu_burst_limit: z
					.number()
					.int()
					.optional()
					.describe(
						'Sets a custom value for the maximum vCPUs this cluster may use at once. Setting a custom vCPU burst limit requires edit permission on the host cluster backing the workspace. Omit to leave the current limit alone.',
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
};
export const cockroachdbEndpointOutputSchemas = {
	'organization.get': z.looseObject({
		cockroach_cloud_service_principals:
			cockroachCloudServicePrincipalsRecord.nullish(),
		created_at: z.string().nullish(),
		id: recordId,
		label: z.string().nullish(),
		name: z.string().nullish(),
	}),
	'organization.listAuditLogs': z.looseObject({
		entries: z.array(auditLogEntryRecord).nullish(),
		next_starting_from: z.string().nullish(),
	}),
	'clusters.list': z.looseObject({
		clusters: z.array(clusterRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'clusters.get': z.looseObject({
		account_id: anyId.nullish(),
		azure_cluster_identity_client_id: anyId.nullish(),
		cidr_range: z.string().nullish(),
		cloud_provider: z.string().nullish(),
		cockroach_version: z.string().nullish(),
		config: clusterConfigRecord.nullish(),
		created_at: z.string().nullish(),
		creator_id: anyId.nullish(),
		customer_cloud_account: customerCloudAccountRecord.nullish(),
		delete_protection: z.string().nullish(),
		deleted_at: z.string().nullish(),
		edition: z.string().nullish(),
		egress_private_endpoint_principal: z.string().nullish(),
		egress_traffic_policy: z.string().nullish(),
		id: recordId,
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		network_visibility: z.string().nullish(),
		operation_status: z.string().nullish(),
		parent_id: anyId.nullish(),
		plan: z.string().nullish(),
		regions: z.array(regionRecord).nullish(),
		sql_dns: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		upgrade_status: z.string().nullish(),
	}),
	'clusters.listNodes': z.looseObject({
		nodes: z.array(nodeRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'clusters.getConnectionString': z.looseObject({
		connection_string: z.string().nullish(),
		params: connectionStringParametersRecord.nullish(),
	}),
	'clusters.listRegions': z.looseObject({
		pagination: keysetPaginationResponseRecord.nullish(),
		regions: z.array(cloudProviderRegionRecord),
	}),
	'clusters.listVersions': z.looseObject({
		pagination: keysetPaginationResponseRecord.nullish(),
		versions: z.array(clusterMajorVersionRecord),
	}),
	'clusters.create': z.looseObject({
		account_id: anyId.nullish(),
		azure_cluster_identity_client_id: anyId.nullish(),
		cidr_range: z.string().nullish(),
		cloud_provider: z.string().nullish(),
		cockroach_version: z.string().nullish(),
		config: clusterConfigRecord.nullish(),
		created_at: z.string().nullish(),
		creator_id: anyId.nullish(),
		customer_cloud_account: customerCloudAccountRecord.nullish(),
		delete_protection: z.string().nullish(),
		deleted_at: z.string().nullish(),
		edition: z.string().nullish(),
		egress_private_endpoint_principal: z.string().nullish(),
		egress_traffic_policy: z.string().nullish(),
		id: recordId,
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		network_visibility: z.string().nullish(),
		operation_status: z.string().nullish(),
		parent_id: anyId.nullish(),
		plan: z.string().nullish(),
		regions: z.array(regionRecord).nullish(),
		sql_dns: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		upgrade_status: z.string().nullish(),
	}),
	'clusters.update': z.looseObject({
		account_id: anyId.nullish(),
		azure_cluster_identity_client_id: anyId.nullish(),
		cidr_range: z.string().nullish(),
		cloud_provider: z.string().nullish(),
		cockroach_version: z.string().nullish(),
		config: clusterConfigRecord.nullish(),
		created_at: z.string().nullish(),
		creator_id: anyId.nullish(),
		customer_cloud_account: customerCloudAccountRecord.nullish(),
		delete_protection: z.string().nullish(),
		deleted_at: z.string().nullish(),
		edition: z.string().nullish(),
		egress_private_endpoint_principal: z.string().nullish(),
		egress_traffic_policy: z.string().nullish(),
		id: recordId,
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		network_visibility: z.string().nullish(),
		operation_status: z.string().nullish(),
		parent_id: anyId.nullish(),
		plan: z.string().nullish(),
		regions: z.array(regionRecord).nullish(),
		sql_dns: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		upgrade_status: z.string().nullish(),
	}),
	'clusters.updateLabels': z.looseObject({
		account_id: anyId.nullish(),
		azure_cluster_identity_client_id: anyId.nullish(),
		cidr_range: z.string().nullish(),
		cloud_provider: z.string().nullish(),
		cockroach_version: z.string().nullish(),
		config: clusterConfigRecord.nullish(),
		created_at: z.string().nullish(),
		creator_id: anyId.nullish(),
		customer_cloud_account: customerCloudAccountRecord.nullish(),
		delete_protection: z.string().nullish(),
		deleted_at: z.string().nullish(),
		edition: z.string().nullish(),
		egress_private_endpoint_principal: z.string().nullish(),
		egress_traffic_policy: z.string().nullish(),
		id: recordId,
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		network_visibility: z.string().nullish(),
		operation_status: z.string().nullish(),
		parent_id: anyId.nullish(),
		plan: z.string().nullish(),
		regions: z.array(regionRecord).nullish(),
		sql_dns: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		upgrade_status: z.string().nullish(),
	}),
	'clusters.remove': z.looseObject({
		account_id: anyId.nullish(),
		azure_cluster_identity_client_id: anyId.nullish(),
		cidr_range: z.string().nullish(),
		cloud_provider: z.string().nullish(),
		cockroach_version: z.string().nullish(),
		config: clusterConfigRecord.nullish(),
		created_at: z.string().nullish(),
		creator_id: anyId.nullish(),
		customer_cloud_account: customerCloudAccountRecord.nullish(),
		delete_protection: z.string().nullish(),
		deleted_at: z.string().nullish(),
		edition: z.string().nullish(),
		egress_private_endpoint_principal: z.string().nullish(),
		egress_traffic_policy: z.string().nullish(),
		id: recordId,
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		network_visibility: z.string().nullish(),
		operation_status: z.string().nullish(),
		parent_id: anyId.nullish(),
		plan: z.string().nullish(),
		regions: z.array(regionRecord).nullish(),
		sql_dns: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		upgrade_status: z.string().nullish(),
	}),
	'clusters.getVersionDeferral': z.looseObject({
		deferral_policy: z.string().nullish(),
		deferred_until: z.string().nullish(),
	}),
	'clusters.setVersionDeferral': z.looseObject({
		deferral_policy: z.string().nullish(),
		deferred_until: z.string().nullish(),
	}),
	'clusters.getSecuritySettings': z.looseObject({
		tls_policy: z.string().nullish(),
	}),
	'clusters.updateSecuritySettings': z.looseObject({
		tls_policy: z.string().nullish(),
	}),
	'databases.list': z.looseObject({
		databases: z.array(databaseRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'databases.create': z.looseObject({
		name: z.string().nullish(),
		table_count: z.string().nullish(),
	}),
	'databases.rename': z.looseObject({
		name: z.string().nullish(),
		table_count: z.string().nullish(),
	}),
	'databases.remove': z.looseObject({
		name: z.string().nullish(),
		table_count: z.string().nullish(),
	}),
	'sqlUsers.list': z.looseObject({
		pagination: keysetPaginationResponseRecord.nullish(),
		users: z.array(sQLUserRecord),
	}),
	'sqlUsers.create': z.looseObject({ name: z.string().nullish() }),
	'sqlUsers.setPassword': z.looseObject({ name: z.string().nullish() }),
	'sqlUsers.remove': z.looseObject({ name: z.string().nullish() }),
	'backups.list': z.looseObject({
		backups: z.array(backupSummaryRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'backups.getConfig': z.looseObject({
		enabled: z.boolean().nullish(),
		frequency_minutes: z.union([z.number(), z.string()]).nullish(),
		retention_days: z.union([z.number(), z.string()]).nullish(),
	}),
	'backups.updateConfig': z.looseObject({
		enabled: z.boolean().nullish(),
		frequency_minutes: z.union([z.number(), z.string()]).nullish(),
		retention_days: z.union([z.number(), z.string()]).nullish(),
	}),
	'restores.list': z.looseObject({
		pagination: keysetPaginationResponseRecord.nullish(),
		restores: z.array(restoreRecord),
	}),
	'restores.get': z.looseObject({
		backup_end_time: z.string().nullish(),
		backup_id: anyId.nullish(),
		client_error_code: z.union([z.number(), z.string()]).nullish(),
		client_error_message: z.string().nullish(),
		completed_at: z.string().nullish(),
		completion_percent: z.union([z.number(), z.string()]).nullish(),
		crdb_job_id: anyId.nullish(),
		created_at: z.string().nullish(),
		destination_cluster_name: z.string().nullish(),
		id: recordId,
		objects: z.array(restoreItemRecord).nullish(),
		pause_reason: z.string().nullish(),
		restore_opts: restoreOptsRecord.nullish(),
		source_cluster_name: z.string().nullish(),
		status: z.string().nullish(),
		type: z.string().nullish(),
	}),
	'restores.create': z.looseObject({
		backup_end_time: z.string().nullish(),
		backup_id: anyId.nullish(),
		client_error_code: z.union([z.number(), z.string()]).nullish(),
		client_error_message: z.string().nullish(),
		completed_at: z.string().nullish(),
		completion_percent: z.union([z.number(), z.string()]).nullish(),
		crdb_job_id: anyId.nullish(),
		created_at: z.string().nullish(),
		destination_cluster_name: z.string().nullish(),
		id: recordId,
		objects: z.array(restoreItemRecord).nullish(),
		pause_reason: z.string().nullish(),
		restore_opts: restoreOptsRecord.nullish(),
		source_cluster_name: z.string().nullish(),
		status: z.string().nullish(),
		type: z.string().nullish(),
	}),
	'maintenance.getWindow': z.looseObject({
		offset_duration: z.string().nullish(),
		window_duration: z.string().nullish(),
	}),
	'maintenance.setWindow': z.looseObject({
		offset_duration: z.string().nullish(),
		window_duration: z.string().nullish(),
	}),
	'maintenance.removeWindow': z.looseObject({
		offset_duration: z.string().nullish(),
		window_duration: z.string().nullish(),
	}),
	'maintenance.listBlackouts': z.looseObject({
		blackout_windows: z.array(blackoutWindowRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'maintenance.getBlackout': z.looseObject({
		cluster_id: anyId.nullish(),
		end_time: z.string().nullish(),
		id: recordId,
		start_time: z.string().nullish(),
	}),
	'maintenance.createBlackout': z.looseObject({
		cluster_id: anyId.nullish(),
		end_time: z.string().nullish(),
		id: recordId,
		start_time: z.string().nullish(),
	}),
	'maintenance.updateBlackout': z.looseObject({
		cluster_id: anyId.nullish(),
		end_time: z.string().nullish(),
		id: recordId,
		start_time: z.string().nullish(),
	}),
	'maintenance.removeBlackout': z.looseObject({
		cluster_id: anyId.nullish(),
		end_time: z.string().nullish(),
		id: recordId,
		start_time: z.string().nullish(),
	}),
	'disruptions.get': z.looseObject({
		regional_disruptor_specifications: z.array(
			regionalDisruptorSpecificationRecord,
		),
	}),
	'disruptions.set': z.looseObject({
		regional_disruptor_specifications: z
			.array(regionalDisruptorSpecificationRecord)
			.nullish(),
	}),
	'allowlist.list': z.looseObject({
		allowlist: z.array(allowlistEntryRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
		propagating: z.boolean().nullish(),
	}),
	'allowlist.add': z.looseObject({
		cidr_ip: z.string().nullish(),
		cidr_mask: z.union([z.number(), z.string()]).nullish(),
		name: z.string().nullish(),
		sql: z.boolean().nullish(),
		ui: z.boolean().nullish(),
	}),
	'allowlist.update': z.looseObject({
		cidr_ip: z.string().nullish(),
		cidr_mask: z.union([z.number(), z.string()]).nullish(),
		name: z.string().nullish(),
		sql: z.boolean().nullish(),
		ui: z.boolean().nullish(),
	}),
	'allowlist.remove': z.looseObject({
		cidr_ip: z.string().nullish(),
		cidr_mask: z.union([z.number(), z.string()]).nullish(),
		name: z.string().nullish(),
		sql: z.boolean().nullish(),
		ui: z.boolean().nullish(),
	}),
	'egressRules.list': z.looseObject({
		pagination: keysetPaginationResponseRecord.nullish(),
		rules: z.array(egressRuleRecord),
	}),
	'egressRules.get': z.looseObject({ rule: egressRuleRecord.nullish() }),
	'egressRules.create': z.looseObject({ Rule: egressRuleRecord.nullish() }),
	'egressRules.update': z.looseObject({ Rule: egressRuleRecord.nullish() }),
	'egressRules.remove': z.looseObject({ Rule: egressRuleRecord.nullish() }),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'egressRules.setPolicy': z.record(z.string(), z.json()),
	'privateEndpoints.listServices': z.looseObject({
		services: z.array(privateEndpointServiceRecord),
	}),
	'privateEndpoints.createServices': z.looseObject({
		services: z.array(privateEndpointServiceRecord).nullish(),
	}),
	'privateEndpoints.listConnections': z.looseObject({
		connections: z.array(privateEndpointConnectionRecord),
	}),
	'privateEndpoints.addConnection': z.looseObject({
		cloud_provider: z.string().nullish(),
		endpoint_id: anyId.nullish(),
		endpoint_service_id: anyId.nullish(),
		external_owner_id: anyId.nullish(),
		region_name: z.string().nullish(),
		service_name: z.string().nullish(),
		status: z.string().nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'privateEndpoints.removeConnection': z.record(z.string(), z.json()),
	'privateEndpoints.listAwsConnections': z.looseObject({
		connections: z.array(awsEndpointConnectionRecord),
	}),
	'privateEndpoints.setAwsConnection': z.looseObject({
		cloud_provider: z.string().nullish(),
		endpoint_id: anyId.nullish(),
		external_owner_id: anyId.nullish(),
		region_name: z.string().nullish(),
		service_id: anyId.nullish(),
		status: z.string().nullish(),
	}),
	'privateEndpoints.listTrustedOwners': z.looseObject({
		trusted_owners: z.array(privateEndpointTrustedOwnerRecord),
	}),
	'privateEndpoints.getTrustedOwner': z.looseObject({
		trusted_owner: privateEndpointTrustedOwnerRecord.nullish(),
	}),
	'privateEndpoints.addTrustedOwner': z.looseObject({
		trusted_owner: privateEndpointTrustedOwnerRecord.nullish(),
	}),
	'privateEndpoints.removeTrustedOwner': z.looseObject({
		trusted_owner: privateEndpointTrustedOwnerRecord.nullish(),
	}),
	'egressEndpoints.list': z.looseObject({
		egress_private_endpoints: z.array(egressPrivateEndpointRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'egressEndpoints.get': z.looseObject({
		domain_names: z.array(z.string().nullable()).nullish(),
		domain_names_state: z.string().nullish(),
		endpoint_address: z.string().nullish(),
		endpoint_connection_id: anyId.nullish(),
		id: recordId,
		region: z.string().nullish(),
		state: z.string().nullish(),
		target_service_identifier: z.string().nullish(),
		target_service_type: z.string().nullish(),
	}),
	'egressEndpoints.create': z.looseObject({
		domain_names: z.array(z.string().nullable()).nullish(),
		domain_names_state: z.string().nullish(),
		endpoint_address: z.string().nullish(),
		endpoint_connection_id: anyId.nullish(),
		id: recordId,
		region: z.string().nullish(),
		state: z.string().nullish(),
		target_service_identifier: z.string().nullish(),
		target_service_type: z.string().nullish(),
	}),
	'egressEndpoints.update': z.looseObject({
		domain_names: z.array(z.string().nullable()).nullish(),
		domain_names_state: z.string().nullish(),
		endpoint_address: z.string().nullish(),
		endpoint_connection_id: anyId.nullish(),
		id: recordId,
		region: z.string().nullish(),
		state: z.string().nullish(),
		target_service_identifier: z.string().nullish(),
		target_service_type: z.string().nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'egressEndpoints.remove': z.record(z.string(), z.json()),
	'encryption.get': z.looseObject({
		region_infos: z.array(cMEKRegionInfoRecord).nullish(),
		status: z.string().nullish(),
	}),
	'encryption.enable': z.looseObject({
		region_infos: z.array(cMEKRegionInfoRecord).nullish(),
		status: z.string().nullish(),
	}),
	'encryption.update': z.looseObject({
		region_infos: z.array(cMEKRegionInfoRecord).nullish(),
		status: z.string().nullish(),
	}),
	'encryption.revoke': z.looseObject({
		region_infos: z.array(cMEKRegionInfoRecord).nullish(),
		status: z.string().nullish(),
	}),
	'clientCertificates.get': z.looseObject({
		status: z.string().nullish(),
		x509_pem_cert: z.string().nullish(),
	}),
	'clientCertificates.set': z.looseObject({
		status: z.string().nullish(),
		x509_pem_cert: z.string().nullish(),
	}),
	'clientCertificates.update': z.looseObject({
		status: z.string().nullish(),
		x509_pem_cert: z.string().nullish(),
	}),
	'clientCertificates.remove': z.looseObject({
		status: z.string().nullish(),
		x509_pem_cert: z.string().nullish(),
	}),
	'logExport.get': z.looseObject({
		cluster_id: anyId.nullish(),
		created_at: z.string().nullish(),
		delivery_status: z.string().nullish(),
		delivery_status_message: z.string().nullish(),
		spec: logExportClusterSpecificationRecord.nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		user_message: z.string().nullish(),
	}),
	'logExport.enable': z.looseObject({
		cluster_id: anyId.nullish(),
		created_at: z.string().nullish(),
		delivery_status: z.string().nullish(),
		delivery_status_message: z.string().nullish(),
		spec: logExportClusterSpecificationRecord.nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		user_message: z.string().nullish(),
	}),
	'logExport.disable': z.looseObject({
		cluster_id: anyId.nullish(),
		created_at: z.string().nullish(),
		delivery_status: z.string().nullish(),
		delivery_status_message: z.string().nullish(),
		spec: logExportClusterSpecificationRecord.nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		user_message: z.string().nullish(),
	}),
	'metricExport.getCloudWatch': z.looseObject({
		cluster_id: anyId.nullish(),
		external_id: anyId.nullish(),
		log_group_name: z.string().nullish(),
		role_arn: z.string().nullish(),
		status: z.string().nullish(),
		target_region: z.string().nullish(),
		user_message: z.string().nullish(),
	}),
	'metricExport.enableCloudWatch': z.looseObject({
		cluster_id: anyId.nullish(),
		external_id: anyId.nullish(),
		log_group_name: z.string().nullish(),
		role_arn: z.string().nullish(),
		status: z.string().nullish(),
		target_region: z.string().nullish(),
		user_message: z.string().nullish(),
	}),
	'metricExport.disableCloudWatch': z.looseObject({
		cluster_id: anyId.nullish(),
		status: z.string().nullish(),
	}),
	'metricExport.getDatadog': z.looseObject({
		api_key: z.string().nullish(),
		cluster_id: anyId.nullish(),
		site: z.string().nullish(),
		status: z.string().nullish(),
		user_message: z.string().nullish(),
	}),
	'metricExport.enableDatadog': z.looseObject({
		api_key: z.string().nullish(),
		cluster_id: anyId.nullish(),
		site: z.string().nullish(),
		status: z.string().nullish(),
		user_message: z.string().nullish(),
	}),
	'metricExport.disableDatadog': z.looseObject({
		cluster_id: anyId.nullish(),
		status: z.string().nullish(),
	}),
	'metricExport.getOtlp': z.looseObject({
		cloudwatch: otlpMetricExportCloudWatchInfoRecord.nullish(),
		cluster_id: anyId.nullish(),
		status: z.string().nullish(),
		user_message: z.string().nullish(),
	}),
	'metricExport.enableOtlp': z.looseObject({
		cloudwatch: otlpMetricExportCloudWatchInfoRecord.nullish(),
		cluster_id: anyId.nullish(),
		status: z.string().nullish(),
		user_message: z.string().nullish(),
	}),
	'metricExport.disableOtlp': z.looseObject({
		cluster_id: anyId.nullish(),
		status: z.string().nullish(),
	}),
	'metricExport.getPrometheus': z.looseObject({
		cluster_id: anyId.nullish(),
		status: z.string().nullish(),
		targets: z.record(z.string(), z.string()).nullish(),
		user_message: z.string().nullish(),
	}),
	'metricExport.enablePrometheus': z.looseObject({
		cluster_id: anyId.nullish(),
		status: z.string().nullish(),
		targets: z.record(z.string(), z.string()).nullish(),
		user_message: z.string().nullish(),
	}),
	'metricExport.disablePrometheus': z.looseObject({
		cluster_id: anyId.nullish(),
		status: z.string().nullish(),
	}),
	'runtimeScanning.get': z.looseObject({ type: z.string().nullish() }),
	'runtimeScanning.enable': z.looseObject({ type: z.string().nullish() }),
	'runtimeScanning.disable': z.looseObject({ type: z.string().nullish() }),
	'migrationAssistant.get': z.looseObject({
		bucket_grantee: z.string().nullish(),
		cluster_id: anyId.nullish(),
		created_at: z.string().nullish(),
		deployed_region: z.string().nullish(),
		health: z.string().nullish(),
		id: recordId,
		last_error: z.string().nullish(),
		password: z.string().nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		url: z.string().nullish(),
		username: z.string().nullish(),
	}),
	'migrationAssistant.create': z.looseObject({
		bucket_grantee: z.string().nullish(),
		cluster_id: anyId.nullish(),
		created_at: z.string().nullish(),
		deployed_region: z.string().nullish(),
		health: z.string().nullish(),
		id: recordId,
		last_error: z.string().nullish(),
		password: z.string().nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		url: z.string().nullish(),
		username: z.string().nullish(),
	}),
	'migrationAssistant.remove': z.looseObject({
		bucket_grantee: z.string().nullish(),
		cluster_id: anyId.nullish(),
		created_at: z.string().nullish(),
		deployed_region: z.string().nullish(),
		health: z.string().nullish(),
		id: recordId,
		last_error: z.string().nullish(),
		password: z.string().nullish(),
		status: z.string().nullish(),
		updated_at: z.string().nullish(),
		url: z.string().nullish(),
		username: z.string().nullish(),
	}),
	'migrationAssistant.getSourceCertificate': z.looseObject({
		x509_pem_cert: z.string().nullish(),
	}),
	'migrationAssistant.setSourceCertificate': z.looseObject({
		x509_pem_cert: z.string().nullish(),
	}),
	'migrationAssistant.removeSourceCertificate': z.looseObject({
		x509_pem_cert: z.string().nullish(),
	}),
	'folders.list': z.looseObject({
		folders: z.array(folderResourceRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'folders.get': z.looseObject({
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		organization_id: anyId.nullish(),
		parent_id: anyId.nullish(),
		path: z.array(pathSegmentRecord).nullish(),
		resource_id: anyId.nullish(),
		resource_type: z.string().nullish(),
	}),
	'folders.listContents': z.looseObject({
		pagination: keysetPaginationResponseRecord.nullish(),
		resources: z.array(folderResourceRecord),
	}),
	'folders.create': z.looseObject({
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		organization_id: anyId.nullish(),
		parent_id: anyId.nullish(),
		path: z.array(pathSegmentRecord).nullish(),
		resource_id: anyId.nullish(),
		resource_type: z.string().nullish(),
	}),
	'folders.update': z.looseObject({
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		organization_id: anyId.nullish(),
		parent_id: anyId.nullish(),
		path: z.array(pathSegmentRecord).nullish(),
		resource_id: anyId.nullish(),
		resource_type: z.string().nullish(),
	}),
	'folders.move': z.looseObject({
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		organization_id: anyId.nullish(),
		parent_id: anyId.nullish(),
		path: z.array(pathSegmentRecord).nullish(),
		resource_id: anyId.nullish(),
		resource_type: z.string().nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'folders.remove': z.record(z.string(), z.json()),
	'invoices.list': z.looseObject({ invoices: z.array(invoiceRecord) }),
	'invoices.get': z.looseObject({
		adjustments: z.array(invoiceAdjustmentRecord).nullish(),
		balances: z.array(currencyAmountRecord).nullish(),
		folder_resources: z.array(folderResourceRecord).nullish(),
		invoice_id: anyId.nullish(),
		invoice_items: z.array(invoiceItemRecord).nullish(),
		period_end: z.string().nullish(),
		period_start: z.string().nullish(),
		status: z.string().nullish(),
		totals: z.array(currencyAmountRecord).nullish(),
	}),
	'invoices.listDailyUsage': z.looseObject({
		pagination: keysetPaginationResponseRecord.nullish(),
		usage_items: z.array(invoiceDailyUsageItemRecord),
	}),
	'roles.list': z.looseObject({
		grants: z.array(userRoleGrantsRecord).nullish(),
		pagination: keysetPaginationResponseRecord.nullish(),
		user_group_grants: z.array(userGroupRoleGrantRecord).nullish(),
	}),
	'roles.get': z.looseObject({
		group_roles: z.array(builtInFromGroupsRecord).nullish(),
		roles: z.array(builtInRoleRecord).nullish(),
	}),
	'roles.replace': z.looseObject({
		group_roles: z.array(builtInFromGroupsRecord).nullish(),
		roles: z.array(builtInRoleRecord).nullish(),
	}),
	'roles.add': z.looseObject({
		group_roles: z.array(builtInFromGroupsRecord).nullish(),
		roles: z.array(builtInRoleRecord).nullish(),
	}),
	'roles.remove': z.looseObject({
		group_roles: z.array(builtInFromGroupsRecord).nullish(),
		roles: z.array(builtInRoleRecord).nullish(),
	}),
	'roles.findPerson': z.looseObject({ user: personUserInfoRecord.nullish() }),
	'serviceAccounts.list': z.looseObject({
		pagination: keysetPaginationResponseRecord.nullish(),
		service_accounts: z.array(serviceAccountRecord),
	}),
	'serviceAccounts.get': z.looseObject({
		created_at: z.string().nullish(),
		creator_name: z.string().nullish(),
		description: z.string().nullish(),
		group_roles: z.array(builtInFromGroupsRecord).nullish(),
		id: recordId,
		name: z.string().nullish(),
		roles: z.array(builtInRoleRecord).nullish(),
	}),
	'serviceAccounts.create': z.looseObject({
		created_at: z.string().nullish(),
		creator_name: z.string().nullish(),
		description: z.string().nullish(),
		group_roles: z.array(builtInFromGroupsRecord).nullish(),
		id: recordId,
		name: z.string().nullish(),
		roles: z.array(builtInRoleRecord).nullish(),
	}),
	'serviceAccounts.update': z.looseObject({
		created_at: z.string().nullish(),
		creator_name: z.string().nullish(),
		description: z.string().nullish(),
		group_roles: z.array(builtInFromGroupsRecord).nullish(),
		id: recordId,
		name: z.string().nullish(),
		roles: z.array(builtInRoleRecord).nullish(),
	}),
	'serviceAccounts.remove': z.looseObject({
		created_at: z.string().nullish(),
		creator_name: z.string().nullish(),
		description: z.string().nullish(),
		group_roles: z.array(builtInFromGroupsRecord).nullish(),
		id: recordId,
		name: z.string().nullish(),
		roles: z.array(builtInRoleRecord).nullish(),
	}),
	'serviceAccounts.listCredentials': z.looseObject({
		credentials: z.array(serviceAccountCredentialRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'serviceAccounts.createCredential': z.looseObject({
		algorithm: z.string().nullish(),
		client_id: anyId.nullish(),
		created_at: z.string().nullish(),
		credential_type: z.string().nullish(),
		description: z.string().nullish(),
		disabled_at: z.string().nullish(),
		expires_at: z.string().nullish(),
		id: recordId,
		name: z.string().nullish(),
		service_account_id: anyId.nullish(),
	}),
	'serviceAccounts.removeCredential': z.looseObject({
		algorithm: z.string().nullish(),
		client_id: anyId.nullish(),
		created_at: z.string().nullish(),
		credential_type: z.string().nullish(),
		description: z.string().nullish(),
		disabled_at: z.string().nullish(),
		expires_at: z.string().nullish(),
		id: recordId,
		name: z.string().nullish(),
		service_account_id: anyId.nullish(),
	}),
	'serviceAccounts.listAllowlist': z.looseObject({
		entries: z.array(serviceAccountIPAllowlistEntryRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'serviceAccounts.addAllowlistEntry': z.looseObject({
		cidr_ip: z.string().nullish(),
		cidr_mask: z.union([z.number(), z.string()]).nullish(),
		created_at: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'serviceAccounts.updateAllowlistEntry': z.looseObject({
		cidr_ip: z.string().nullish(),
		cidr_mask: z.union([z.number(), z.string()]).nullish(),
		created_at: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'serviceAccounts.removeAllowlistEntry': z.looseObject({
		cidr_ip: z.string().nullish(),
		cidr_mask: z.union([z.number(), z.string()]).nullish(),
		created_at: z.string().nullish(),
		name: z.string().nullish(),
		updated_at: z.string().nullish(),
	}),
	'apiKeys.list': z.looseObject({
		api_keys: z.array(apiKeyRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'apiKeys.get': z.looseObject({
		created_at: z.string().nullish(),
		id: recordId,
		name: z.string().nullish(),
		service_account_id: anyId.nullish(),
	}),
	'apiKeys.create': z
		.looseObject({
			api_key: apiKeyRecord.nullish(),
			secret: z.string().nullish(),
		})
		.refine((reply) => Boolean(reply.secret), {
			message: 'No secret in the reply',
		}),
	'apiKeys.rename': z.looseObject({
		created_at: z.string().nullish(),
		id: recordId,
		name: z.string().nullish(),
		service_account_id: anyId.nullish(),
	}),
	'apiKeys.remove': z.looseObject({
		created_at: z.string().nullish(),
		id: recordId,
		name: z.string().nullish(),
		service_account_id: anyId.nullish(),
	}),
	'jwtIssuers.list': z.looseObject({
		jwt_issuers: z.array(jWTIssuerRecord),
		pagination: keysetPaginationResponseRecord.nullish(),
	}),
	'jwtIssuers.get': z.looseObject({
		audience: z.string().nullish(),
		claim: z.string().nullish(),
		id: recordId,
		identity_map: z.array(jWTIssuerIdentityMapEntryRecord).nullish(),
		issuer_url: z.string().nullish(),
		jwks: z.string().nullish(),
	}),
	'jwtIssuers.create': z.looseObject({
		audience: z.string().nullish(),
		claim: z.string().nullish(),
		id: recordId,
		identity_map: z.array(jWTIssuerIdentityMapEntryRecord).nullish(),
		issuer_url: z.string().nullish(),
		jwks: z.string().nullish(),
	}),
	'jwtIssuers.update': z.looseObject({
		audience: z.string().nullish(),
		claim: z.string().nullish(),
		id: recordId,
		identity_map: z.array(jWTIssuerIdentityMapEntryRecord).nullish(),
		issuer_url: z.string().nullish(),
		jwks: z.string().nullish(),
	}),
	'jwtIssuers.remove': z.looseObject({
		audience: z.string().nullish(),
		claim: z.string().nullish(),
		id: recordId,
		identity_map: z.array(jWTIssuerIdentityMapEntryRecord).nullish(),
		issuer_url: z.string().nullish(),
		jwks: z.string().nullish(),
	}),
	'replication.list': z.looseObject({
		pagination: keysetPaginationResponseRecord.nullish(),
		physical_replication_streams: z.array(physicalReplicationStreamRecord),
	}),
	'replication.get': z.looseObject({
		activated_at: z.string().nullish(),
		canceled_at: z.string().nullish(),
		created_at: z.string().nullish(),
		failover_at: z.string().nullish(),
		id: recordId,
		primary_cluster_id: anyId.nullish(),
		replicated_time: z.string().nullish(),
		replication_lag_seconds: z.union([z.number(), z.string()]).nullish(),
		retained_time: z.string().nullish(),
		standby_cluster_id: anyId.nullish(),
		status: z.string().nullish(),
	}),
	'replication.create': z.looseObject({
		activated_at: z.string().nullish(),
		canceled_at: z.string().nullish(),
		created_at: z.string().nullish(),
		failover_at: z.string().nullish(),
		id: recordId,
		primary_cluster_id: anyId.nullish(),
		replicated_time: z.string().nullish(),
		replication_lag_seconds: z.union([z.number(), z.string()]).nullish(),
		retained_time: z.string().nullish(),
		standby_cluster_id: anyId.nullish(),
		status: z.string().nullish(),
	}),
	'replication.update': z.looseObject({
		activated_at: z.string().nullish(),
		canceled_at: z.string().nullish(),
		created_at: z.string().nullish(),
		failover_at: z.string().nullish(),
		id: recordId,
		primary_cluster_id: anyId.nullish(),
		replicated_time: z.string().nullish(),
		replication_lag_seconds: z.union([z.number(), z.string()]).nullish(),
		retained_time: z.string().nullish(),
		standby_cluster_id: anyId.nullish(),
		status: z.string().nullish(),
	}),
	'workspaces.list': z.looseObject({
		pagination: keysetPaginationResponseRecord.nullish(),
		workspaces: z.array(virtualClusterWorkspaceRecord),
	}),
	'workspaces.get': z.looseObject({
		cloud_provider: z.string().nullish(),
		created_at: z.string().nullish(),
		default_virtual_cpu_burst_limit: z
			.union([z.number(), z.string()])
			.nullish(),
		id: recordId,
		name: z.string().nullish(),
		regions: z.array(z.string().nullable()).nullish(),
		updated_at: z.string().nullish(),
	}),
	'workspaces.update': z.looseObject({
		cloud_provider: z.string().nullish(),
		created_at: z.string().nullish(),
		default_virtual_cpu_burst_limit: z
			.union([z.number(), z.string()])
			.nullish(),
		id: recordId,
		name: z.string().nullish(),
		regions: z.array(z.string().nullable()).nullish(),
		updated_at: z.string().nullish(),
	}),
	'workspaces.createCluster': z.looseObject({
		account_id: anyId.nullish(),
		azure_cluster_identity_client_id: anyId.nullish(),
		cidr_range: z.string().nullish(),
		cloud_provider: z.string().nullish(),
		cockroach_version: z.string().nullish(),
		config: clusterConfigRecord.nullish(),
		created_at: z.string().nullish(),
		creator_id: anyId.nullish(),
		customer_cloud_account: customerCloudAccountRecord.nullish(),
		delete_protection: z.string().nullish(),
		deleted_at: z.string().nullish(),
		edition: z.string().nullish(),
		egress_private_endpoint_principal: z.string().nullish(),
		egress_traffic_policy: z.string().nullish(),
		id: recordId,
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		network_visibility: z.string().nullish(),
		operation_status: z.string().nullish(),
		parent_id: anyId.nullish(),
		plan: z.string().nullish(),
		regions: z.array(regionRecord).nullish(),
		sql_dns: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		upgrade_status: z.string().nullish(),
	}),
	'workspaces.updateCluster': z.looseObject({
		account_id: anyId.nullish(),
		azure_cluster_identity_client_id: anyId.nullish(),
		cidr_range: z.string().nullish(),
		cloud_provider: z.string().nullish(),
		cockroach_version: z.string().nullish(),
		config: clusterConfigRecord.nullish(),
		created_at: z.string().nullish(),
		creator_id: anyId.nullish(),
		customer_cloud_account: customerCloudAccountRecord.nullish(),
		delete_protection: z.string().nullish(),
		deleted_at: z.string().nullish(),
		edition: z.string().nullish(),
		egress_private_endpoint_principal: z.string().nullish(),
		egress_traffic_policy: z.string().nullish(),
		id: recordId,
		labels: z.record(z.string(), z.string()).nullish(),
		name: z.string().nullish(),
		network_visibility: z.string().nullish(),
		operation_status: z.string().nullish(),
		parent_id: anyId.nullish(),
		plan: z.string().nullish(),
		regions: z.array(regionRecord).nullish(),
		sql_dns: z.string().nullish(),
		state: z.string().nullish(),
		updated_at: z.string().nullish(),
		upgrade_status: z.string().nullish(),
	}),
};
