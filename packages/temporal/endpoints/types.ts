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
const recordId = z.union([z.string().min(1), z.number()]);
// Vendors send an empty ID where there is none.
const anyId = z.union([z.string(), z.number()]);
const dateTime = z.iso.datetime({ offset: true });
// A spec is read, edited and sent back whole, so the parts of it accept fields Temporal adds later.
const v1ApiKeySpecRecord = z.looseObject({
	description: z.string().nullish(),
	disabled: z.boolean().nullish(),
	displayName: z.string().nullish(),
	expiryTime: z.string().nullish(),
	ownerId: anyId.nullish(),
	ownerType: z.string().nullish(),
});
const v1ApiKeyRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	createdTime: z.string().nullish(),
	id: anyId.nullish(),
	lastModifiedTime: z.string().nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1ApiKeySpecRecord.nullish(),
	state: z.string().nullish(),
});
const v1AccountAccessRecord = z.looseObject({
	customRoles: z.array(z.string().nullable()).nullish(),
	role: z.string().nullish(),
});
const v1NamespaceAccessRecord = z.looseObject({
	permission: z.string().nullish(),
});
const v1ProjectAccessRecord = z.looseObject({
	customRoles: z.array(z.string().nullable()).nullish(),
	role: z.string().nullish(),
});
const v1AccessRecord = z.looseObject({
	accountAccess: v1AccountAccessRecord.nullish(),
	namespaceAccesses: z.record(z.string(), v1NamespaceAccessRecord).nullish(),
	projectAccesses: z.record(z.string(), v1ProjectAccessRecord).nullish(),
});
const v1NamespaceScopedAccessRecord = z.looseObject({
	access: v1NamespaceAccessRecord.nullish(),
	namespace: z.string().nullish(),
});
const v1ProjectScopedAccessRecord = z.looseObject({
	access: v1ProjectAccessRecord.nullish(),
	namespaceAccesses: z.record(z.string(), v1NamespaceAccessRecord).nullish(),
	projectId: anyId.nullish(),
});
const v1ServiceAccountSpecRecord = z.looseObject({
	access: v1AccessRecord.nullish(),
	description: z.string().nullish(),
	name: z.string().nullish(),
	namespaceScopedAccess: v1NamespaceScopedAccessRecord.nullish(),
	projectScopedAccess: v1ProjectScopedAccessRecord.nullish(),
});
const v1ServiceAccountRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	createdTime: z.string().nullish(),
	id: anyId.nullish(),
	lastModifiedTime: z.string().nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1ServiceAccountSpecRecord.nullish(),
	state: z.string().nullish(),
});
const v1UserGroupMembershipRecord = z.looseObject({
	displayName: z.string().nullish(),
	groupId: anyId.nullish(),
});
const v1InvitationRecord = z.looseObject({
	createdTime: z.string().nullish(),
	expiredTime: z.string().nullish(),
});
const v1UserSpecRecord = z.looseObject({
	access: v1AccessRecord.nullish(),
	email: z.string().nullish(),
});
const v1UserRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	createdTime: z.string().nullish(),
	groupMemberships: z.array(v1UserGroupMembershipRecord).nullish(),
	id: anyId.nullish(),
	invitation: v1InvitationRecord.nullish(),
	lastModifiedTime: z.string().nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1UserSpecRecord.nullish(),
	state: z.string().nullish(),
});
const v1MetricsRecord = z.looseObject({ uri: z.string().nullish() });
const v1AuthenticationSettingsRecord = z.looseObject({
	restrictSessionLifetimes: z.boolean().nullish(),
});
const v1MetricsSpecRecord = z.looseObject({
	acceptedClientCa: z.string().nullish(),
});
const v1AccountSpecRecord = z.looseObject({
	authenticationSettings: v1AuthenticationSettingsRecord.nullish(),
	metrics: v1MetricsSpecRecord.nullish(),
});
const v1AccountRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	id: anyId.nullish(),
	metrics: v1MetricsRecord.nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1AccountSpecRecord.nullish(),
	state: z.string().nullish(),
});
const v1AuthenticationSettingsInput = z.looseObject({
	restrictSessionLifetimes: z
		.boolean()
		.optional()
		.describe(
			'Restricts Cloud web UI session lifetimes for users in this account.',
		),
});
const v1MetricsSpecInput = z.looseObject({
	acceptedClientCa: z
		.string()
		.optional()
		.describe(
			'The ca cert(s) in PEM format that clients connecting to the metrics endpoint can use for authentication. This must only be one value, but the CA can have a chain.',
		),
});
const changedCloudAccountInput = z.looseObject({
	authenticationSettings: v1AuthenticationSettingsInput
		.nullable()
		.describe(
			'How people sign in and how long they stay signed in. Send null when account.get shows none.',
		),
	metrics: v1MetricsSpecInput
		.nullable()
		.describe(
			'The metrics endpoint. Without it, the endpoint is turned off. Send null when account.get shows none.',
		),
});
const protobufAnyRecord = z.looseObject({ '@type': z.string().nullish() });
const v1AsyncOperationRecord = z.looseObject({
	checkDuration: z.string().nullish(),
	failureReason: z.string().nullish(),
	finishedTime: z.string().nullish(),
	id: anyId.nullish(),
	operationInput: protobufAnyRecord.nullish(),
	operationType: z.string().nullish(),
	startedTime: z.string().nullish(),
	state: z.string().nullish(),
});
const v1PrincipalRecord = z.looseObject({
	apiKeyId: anyId.nullish(),
	id: anyId.nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
// Open JSON in rawDetails: the API leaves the shape to the customer or does not document it.
const v1LogRecordRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	emitTime: z.string().nullish(),
	logId: anyId.nullish(),
	operation: z.string().nullish(),
	principal: v1PrincipalRecord.nullish(),
	rawDetails: z.record(z.string(), z.json()).nullish(),
	status: z.string().nullish(),
	version: z.union([z.number(), z.string()]).nullish(),
	xForwardedFor: z.string().nullish(),
});
const v1KinesisSpecRecord = z.looseObject({
	destinationUri: z.string().nullish(),
	region: z.string().nullish(),
	roleName: z.string().nullish(),
});
const v1PubSubSpecRecord = z.looseObject({
	gcpProjectId: anyId.nullish(),
	serviceAccountId: anyId.nullish(),
	topicName: z.string().nullish(),
});
const v1AuditLogSinkSpecRecord = z.looseObject({
	enabled: z.boolean().nullish(),
	kinesisSink: v1KinesisSpecRecord.nullish(),
	name: z.string().nullish(),
	pubSubSink: v1PubSubSpecRecord.nullish(),
});
const v1AuditLogSinkRecord = z.looseObject({
	errorMessage: z.string().nullish(),
	health: z.string().nullish(),
	lastSucceededTime: z.string().nullish(),
	name: z.string().nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1AuditLogSinkSpecRecord.nullish(),
	state: z.string().nullish(),
});
const v1KinesisSpecInput = z.looseObject({
	destinationUri: z
		.string()
		.optional()
		.describe('Destination Kinesis endpoint arn for temporal to send data to.'),
	region: z.string().optional().describe("The sink's region."),
	roleName: z.string().optional(),
});
const v1PubSubSpecInput = z.looseObject({
	gcpProjectId: identifier.optional(),
	serviceAccountId: identifier.optional(),
	topicName: z.string().optional(),
});
const v1AuditLogSinkSpecInput = z.looseObject({
	enabled: z
		.boolean()
		.optional()
		.describe('Enabled indicates whether the sink is enabled or not.'),
	kinesisSink: v1KinesisSpecInput.optional(),
	name: z.string().optional(),
	pubSubSink: v1PubSubSpecInput.optional(),
});
const changedCloudAuditLogSinksNameInput = z.looseObject({
	enabled: z
		.boolean()
		.describe(
			'Whether it sends. Give the value from the read, and false when the read does not show it.',
		),
	kinesisSink: v1KinesisSpecInput.optional(),
	pubSubSink: v1PubSubSpecInput.optional(),
});
const v1CapacitySpecProvisionedRecord = z.looseObject({
	value: z.union([z.number(), z.string()]).nullish(),
});
// Open JSON in onDemand: the API leaves the shape to the customer or does not document it.
const v1CapacitySpecRecord = z.looseObject({
	onDemand: z.record(z.string(), z.json()).nullish(),
	provisioned: v1CapacitySpecProvisionedRecord.nullish(),
});
const capacityRequestRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	endTime: z.string().nullish(),
	spec: v1CapacitySpecRecord.nullish(),
	startTime: z.string().nullish(),
	state: z.string().nullish(),
});
const v1CapacityProvisionedRecord = z.looseObject({
	currentValue: z.union([z.number(), z.string()]).nullish(),
});
// Open JSON in onDemand: the API leaves the shape to the customer or does not document it.
const v1CapacityRecord = z.looseObject({
	latestRequest: capacityRequestRecord.nullish(),
	onDemand: z.record(z.string(), z.json()).nullish(),
	provisioned: v1CapacityProvisionedRecord.nullish(),
});
const v1PrivateConnectivityRuleRecord = z.looseObject({
	azurePeResourceId: anyId.nullish(),
	connectionId: anyId.nullish(),
	gcpProjectId: anyId.nullish(),
	region: z.string().nullish(),
});
const v1PublicConnectivityRuleRecord = z.looseObject({
	enableStableIps: z.boolean().nullish(),
});
const v1ConnectivityRuleSpecRecord = z.looseObject({
	privateRule: v1PrivateConnectivityRuleRecord.nullish(),
	publicRule: v1PublicConnectivityRuleRecord.nullish(),
});
const v1ConnectivityRuleRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	createdTime: z.string().nullish(),
	id: anyId.nullish(),
	projectId: anyId.nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1ConnectivityRuleSpecRecord.nullish(),
	state: z.string().nullish(),
});
const v1EndpointsRecord = z.looseObject({
	grpcAddress: z.string().nullish(),
	mtlsGrpcAddress: z.string().nullish(),
	webAddress: z.string().nullish(),
});
const v1LimitsRecord = z.looseObject({
	actionsPerSecondLimit: z.union([z.number(), z.string()]).nullish(),
});
const v1AWSPrivateLinkInfoRecord = z.looseObject({
	allowedPrincipalArns: z.array(z.string().nullable()).nullish(),
	vpcEndpointServiceNames: z.array(z.string().nullable()).nullish(),
});
const v1PrivateConnectivityRecord = z.looseObject({
	awsPrivateLink: v1AWSPrivateLinkInfoRecord.nullish(),
	region: z.string().nullish(),
});
const v1NamespaceRegionStatusRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	state: z.string().nullish(),
});
const v1ReplicaRecord = z.looseObject({
	id: anyId.nullish(),
	isPrimary: z.boolean().nullish(),
	region: z.string().nullish(),
	state: z.string().nullish(),
});
const v1ApiKeyAuthSpecRecord = z.looseObject({
	enabled: z.boolean().nullish(),
});
const customErrorMessageErrorMessageRecord = z.looseObject({
	link: z.string().nullish(),
	message: z.string().nullish(),
});
const codecServerSpecCustomErrorMessageRecord = z.looseObject({
	default: customErrorMessageErrorMessageRecord.nullish(),
});
const v1CodecServerSpecRecord = z.looseObject({
	customErrorMessage: codecServerSpecCustomErrorMessageRecord.nullish(),
	endpoint: z.string().nullish(),
	includeCrossOriginCredentials: z.boolean().nullish(),
	passAccessToken: z.boolean().nullish(),
});
const v1EncryptionValidationSpecRecord = z.looseObject({
	inspectFailure: z.boolean().nullish(),
	inspectHeader: z.boolean().nullish(),
	metadataKey: z.string().nullish(),
	metadataValues: z.array(z.string().nullable()).nullish(),
	mode: z.string().nullish(),
});
const v1FairnessSpecRecord = z.looseObject({
	taskQueueFairnessEnabled: z.boolean().nullish(),
});
const v1HighAvailabilitySpecRecord = z.looseObject({
	disableManagedFailover: z.boolean().nullish(),
	disablePassivePollerForwarding: z.boolean().nullish(),
});
const cloudnamespacev1LifecycleSpecRecord = z.looseObject({
	enableDeleteProtection: z.boolean().nullish(),
});
const v1CertificateFilterSpecRecord = z.looseObject({
	commonName: z.string().nullish(),
	organization: z.string().nullish(),
	organizationalUnit: z.string().nullish(),
	subjectAlternativeName: z.string().nullish(),
});
const v1MtlsAuthSpecRecord = z.looseObject({
	acceptedClientCa: z.string().nullish(),
	certificateFilters: z.array(v1CertificateFilterSpecRecord).nullish(),
	enabled: z.boolean().nullish(),
});
const v1ReplicaSpecRecord = z.looseObject({ region: z.string().nullish() });
const v1NamespaceSpecRecord = z.looseObject({
	apiKeyAuth: v1ApiKeyAuthSpecRecord.nullish(),
	capacitySpec: v1CapacitySpecRecord.nullish(),
	codecServer: v1CodecServerSpecRecord.nullish(),
	connectivityRuleIds: z.array(z.string().nullable()).nullish(),
	description: z.string().nullish(),
	encryptionValidation: v1EncryptionValidationSpecRecord.nullish(),
	fairness: v1FairnessSpecRecord.nullish(),
	highAvailability: v1HighAvailabilitySpecRecord.nullish(),
	lifecycle: cloudnamespacev1LifecycleSpecRecord.nullish(),
	mtlsAuth: v1MtlsAuthSpecRecord.nullish(),
	name: z.string().nullish(),
	regions: z.array(z.string().nullable()).nullish(),
	replicas: z.array(v1ReplicaSpecRecord).nullish(),
	retentionDays: z.union([z.number(), z.string()]).nullish(),
	searchAttributes: z.record(z.string(), z.string()).nullish(),
});
const v1NamespaceRecord = z.looseObject({
	activeRegion: z.string().nullish(),
	asyncOperationId: anyId.nullish(),
	capacity: v1CapacityRecord.nullish(),
	connectivityRules: z.array(v1ConnectivityRuleRecord).nullish(),
	createdTime: z.string().nullish(),
	endpoints: v1EndpointsRecord.nullish(),
	lastModifiedTime: z.string().nullish(),
	limits: v1LimitsRecord.nullish(),
	namespace: z.string().nullish(),
	privateConnectivities: z.array(v1PrivateConnectivityRecord).nullish(),
	projectId: anyId.nullish(),
	regionStatus: z.record(z.string(), v1NamespaceRegionStatusRecord).nullish(),
	replicas: z.array(v1ReplicaRecord).nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1NamespaceSpecRecord.nullish(),
	state: z.string().nullish(),
	tags: z.record(z.string(), z.string()).nullish(),
});
const v1ApiKeyAuthSpecInput = z.looseObject({
	enabled: z
		.boolean()
		.optional()
		.describe(
			'Flag to enable API key auth (default: disabled). Note: disabling API key auth will cause existing API key connections to fail.',
		),
});
const v1CapacitySpecProvisionedInput = z.looseObject({
	value: z
		.number()
		.optional()
		.describe(
			'The units of provisioned capacity in TRU (Temporal Resource Units). Each TRU unit assigned to the namespace will entitle it with additional APS limits as specified in the documentation.',
		),
});
// Open JSON in onDemand: the API leaves the shape to the customer or does not document it.
const v1CapacitySpecInput = z.looseObject({
	onDemand: z.record(z.string(), z.json()).optional(),
	provisioned: v1CapacitySpecProvisionedInput.optional(),
});
const customErrorMessageErrorMessageInput = z.looseObject({
	link: z
		.string()
		.optional()
		.describe('A link that is displayed along side the configured message.'),
	message: z.string().optional().describe('A message to display.'),
});
const codecServerSpecCustomErrorMessageInput = z.looseObject({
	default: customErrorMessageErrorMessageInput.optional(),
});
const v1CodecServerSpecInput = z.looseObject({
	customErrorMessage: codecServerSpecCustomErrorMessageInput.optional(),
	endpoint: z.string().optional().describe('The codec server endpoint.'),
	includeCrossOriginCredentials: z
		.boolean()
		.optional()
		.describe('Whether to include cross-origin credentials.'),
	passAccessToken: z
		.boolean()
		.optional()
		.describe('Whether to pass the user access token with your endpoint.'),
});
const v1EncryptionValidationSpecInput = z.looseObject({
	inspectFailure: z
		.boolean()
		.optional()
		.describe(
			'Whether to inspect the message and stack_trace fields for Failure messages.',
		),
	inspectHeader: z
		.boolean()
		.optional()
		.describe(
			'Whether workflow headers should be inspected for encryption validation.',
		),
	metadataKey: z
		.string()
		.optional()
		.describe(
			'(Optional) The payload metadata key used to identify encrypted payloads. Default value is "encoding" if omitted.',
		),
	metadataValues: z
		.array(z.string())
		.optional()
		.describe(
			'(Optional) The payload metadata values used to identify encrypted payloads. Default value is ["binary/encrypted"] if omitted.',
		),
	mode: z
		.enum([
			'ENCRYPTION_VALIDATION_MODE_UNSPECIFIED',
			'ENCRYPTION_VALIDATION_MODE_DISABLED',
			'ENCRYPTION_VALIDATION_MODE_WARN',
			'ENCRYPTION_VALIDATION_MODE_DENY',
		])
		.optional()
		.describe(
			'- ENCRYPTION_VALIDATION_MODE_DISABLED: Disables encryption validation. - ENCRYPTION_VALIDATION_MODE_WARN: Allows requests with unencrypted payloads, but emits warning metrics when validation fails. - ENCRYPTION_VALIDATION_MODE_DENY: Rejects requests with unencrypted payloads when validation fails.',
		),
});
const v1FairnessSpecInput = z.looseObject({
	taskQueueFairnessEnabled: z
		.boolean()
		.optional()
		.describe(
			'Flag to enable task queue fairness for the namespace (default: disabled).',
		),
});
const v1HighAvailabilitySpecInput = z.looseObject({
	disableManagedFailover: z
		.boolean()
		.optional()
		.describe('Flag to disable managed failover for the namespace.'),
	disablePassivePollerForwarding: z.boolean().optional(),
});
const cloudnamespacev1LifecycleSpecInput = z.looseObject({
	enableDeleteProtection: z
		.boolean()
		.optional()
		.describe('Flag to enable delete protection for the namespace.'),
});
const v1CertificateFilterSpecInput = z.looseObject({
	commonName: z
		.string()
		.optional()
		.describe(
			'The common_name in the certificate. Optional, default is empty.',
		),
	organization: z
		.string()
		.optional()
		.describe(
			'The organization in the certificate. Optional, default is empty.',
		),
	organizationalUnit: z
		.string()
		.optional()
		.describe(
			'The organizational_unit in the certificate. Optional, default is empty.',
		),
	subjectAlternativeName: z
		.string()
		.optional()
		.describe(
			'The subject_alternative_name in the certificate. Optional, default is empty.',
		),
});
const v1MtlsAuthSpecInput = z.looseObject({
	acceptedClientCa: z.string().optional(),
	certificateFilters: z
		.array(v1CertificateFilterSpecInput)
		.optional()
		.describe(
			'Certificate filters which, if specified, only allow connections from client certificates whose distinguished name properties match at least one of the filters. This allows limiting access to specific end-entity certificates. Optional, default is empty.',
		),
	enabled: z.boolean().optional(),
});
const v1ReplicaSpecInput = z.looseObject({
	region: z
		.string()
		.optional()
		.describe(
			'The id of the region where the replica should be placed. The GetRegions API can be used to get the list of valid region ids. All the replicas must adhere to the region\'s max_in_region_replicas limit and connectable_region_ids. Required. Immutable. Example: "aws-us-west-2".',
		),
});
const v1NamespaceSpecInput = z.looseObject({
	apiKeyAuth: v1ApiKeyAuthSpecInput.optional(),
	capacitySpec: v1CapacitySpecInput.optional(),
	codecServer: v1CodecServerSpecInput.optional(),
	connectivityRuleIds: z.array(z.string()).optional(),
	description: z.string().optional(),
	encryptionValidation: v1EncryptionValidationSpecInput.optional(),
	fairness: v1FairnessSpecInput.optional(),
	highAvailability: v1HighAvailabilitySpecInput.optional(),
	lifecycle: cloudnamespacev1LifecycleSpecInput.optional(),
	mtlsAuth: v1MtlsAuthSpecInput.optional(),
	name: z
		.string()
		.optional()
		.describe(
			"The name to use for the namespace. This will create a namespace that's available at '<name>.<account>.tmprl.cloud:7233'. The name is immutable. Once set, it cannot be changed.",
		),
	regions: z.array(z.string()).optional(),
	replicas: z.array(v1ReplicaSpecInput).optional(),
	retentionDays: z
		.number()
		.int()
		.optional()
		.describe(
			'The number of days the workflows data will be retained for. Changes to the retention period may impact your storage costs. Any changes to the retention period will be applied to all new running workflows.',
		),
	searchAttributes: z
		.record(
			z.string(),
			z.enum([
				'SEARCH_ATTRIBUTE_TYPE_UNSPECIFIED',
				'SEARCH_ATTRIBUTE_TYPE_TEXT',
				'SEARCH_ATTRIBUTE_TYPE_KEYWORD',
				'SEARCH_ATTRIBUTE_TYPE_INT',
				'SEARCH_ATTRIBUTE_TYPE_DOUBLE',
				'SEARCH_ATTRIBUTE_TYPE_BOOL',
				'SEARCH_ATTRIBUTE_TYPE_DATETIME',
				'SEARCH_ATTRIBUTE_TYPE_KEYWORD_LIST',
			]),
		)
		.optional(),
});
const changedCloudNamespacesNamespaceInput = z.looseObject({
	apiKeyAuth: v1ApiKeyAuthSpecInput
		.nullable()
		.describe(
			'Sign-in with API keys. Without it, API keys stop working. Send null when namespaces.get shows none.',
		),
	capacitySpec: v1CapacitySpecInput
		.nullable()
		.describe(
			'On-demand or provisioned capacity, which changes the bill. Send null when namespaces.get shows none.',
		),
	codecServer: v1CodecServerSpecInput
		.optional()
		.describe('The server that decodes payloads in the UI.'),
	connectivityRuleIds: z
		.array(z.string())
		.nullable()
		.describe(
			'The rules that limit from where the namespace can be reached. Without them, none apply. Send null when namespaces.get shows none.',
		),
	description: z.string().optional(),
	encryptionValidation: v1EncryptionValidationSpecInput
		.optional()
		.describe(
			'Without it, the check that payloads are encrypted is turned off.',
		),
	fairness: v1FairnessSpecInput
		.optional()
		.describe('Without it, fairness is turned off.'),
	highAvailability: v1HighAvailabilitySpecInput
		.optional()
		.describe('Failover settings and the preferred region.'),
	lifecycle: cloudnamespacev1LifecycleSpecInput
		.nullable()
		.describe('Delete protection. Send null when namespaces.get shows none.'),
	mtlsAuth: v1MtlsAuthSpecInput
		.nullable()
		.describe(
			'Sign-in with certificates. Without it, certificates stop working. Send null when namespaces.get shows none.',
		),
	name: z
		.string()
		.describe(
			"The name to use for the namespace. This will create a namespace that's available at '<name>.<account>.tmprl.cloud:7233'. The name is immutable. Once set, it cannot be changed.",
		),
	regions: z.array(z.string()).optional(),
	replicas: z
		.array(v1ReplicaSpecInput)
		.optional()
		.describe('The regions the namespace runs in. At least one.'),
	retentionDays: z
		.number()
		.int()
		.describe(
			'The number of days the workflows data will be retained for. Changes to the retention period may impact your storage costs. Any changes to the retention period will be applied to all new running workflows.',
		),
	searchAttributes: z
		.record(
			z.string(),
			z.enum([
				'SEARCH_ATTRIBUTE_TYPE_UNSPECIFIED',
				'SEARCH_ATTRIBUTE_TYPE_TEXT',
				'SEARCH_ATTRIBUTE_TYPE_KEYWORD',
				'SEARCH_ATTRIBUTE_TYPE_INT',
				'SEARCH_ATTRIBUTE_TYPE_DOUBLE',
				'SEARCH_ATTRIBUTE_TYPE_BOOL',
				'SEARCH_ATTRIBUTE_TYPE_DATETIME',
				'SEARCH_ATTRIBUTE_TYPE_KEYWORD_LIST',
			]),
		)
		.optional()
		.describe(
			'Custom search attributes with their types. One that exists cannot be deleted.',
		),
});
const namespaceCapacityInfoCapacityModeOptionsOnDemandRecord = z.looseObject({
	apsLimit: z.union([z.number(), z.string()]).nullish(),
});
const namespaceCapacityInfoCapacityModeOptionsProvisionedRecord = z.looseObject(
	{
		maxAvailableTruValue: z.union([z.number(), z.string()]).nullish(),
		validTruValues: z
			.array(z.union([z.number(), z.string()]).nullable())
			.nullish(),
	},
);
const namespaceCapacityInfoCapacityModeOptionsRecord = z.looseObject({
	onDemand: namespaceCapacityInfoCapacityModeOptionsOnDemandRecord.nullish(),
	provisioned:
		namespaceCapacityInfoCapacityModeOptionsProvisionedRecord.nullish(),
});
const namespaceCapacityInfoStatsSummaryRecord = z.looseObject({
	mean: z.union([z.number(), z.string()]).nullish(),
	p90: z.union([z.number(), z.string()]).nullish(),
	p99: z.union([z.number(), z.string()]).nullish(),
});
const namespaceCapacityInfoStatsRecord = z.looseObject({
	aps: namespaceCapacityInfoStatsSummaryRecord.nullish(),
});
const v1NamespaceCapacityInfoRecord = z.looseObject({
	currentCapacity: v1CapacityRecord.nullish(),
	hasLegacyLimits: z.boolean().nullish(),
	modeOptions: namespaceCapacityInfoCapacityModeOptionsRecord.nullish(),
	namespace: z.string().nullish(),
	stats: namespaceCapacityInfoStatsRecord.nullish(),
});
const v1ConnectivityRuleIDsInput = z.looseObject({
	connectivityRuleIds: z
		.array(z.string())
		.optional()
		.describe('One or more rule ids to attach in the destination project.'),
});
const v1UserNamespaceAssignmentRecord = z.looseObject({
	email: z.string().nullish(),
	id: anyId.nullish(),
	inheritedAccess: z.boolean().nullish(),
	namespaceAccess: v1NamespaceAccessRecord.nullish(),
	resourceVersion: z.string().nullish(),
});
const v1ServiceAccountNamespaceAssignmentRecord = z.looseObject({
	id: anyId.nullish(),
	inheritedAccess: z.boolean().nullish(),
	name: z.string().nullish(),
	namespaceAccess: v1NamespaceAccessRecord.nullish(),
	resourceVersion: z.string().nullish(),
});
const v1UserGroupNamespaceAssignmentRecord = z.looseObject({
	displayName: z.string().nullish(),
	id: anyId.nullish(),
	inheritedAccess: z.boolean().nullish(),
	namespaceAccess: v1NamespaceAccessRecord.nullish(),
	resourceVersion: z.string().nullish(),
});
const v1NamespaceDefaultCallerRateLimitRecord = z.looseObject({
	rps: z.union([z.number(), z.string()]).nullish(),
});
const v1NamespaceCallerRateLimitRecord = z.looseObject({
	namespaceId: anyId.nullish(),
	rps: z.union([z.number(), z.string()]).nullish(),
});
const v1CallerRateLimitSpecRecord = z.looseObject({
	namespaceDefault: v1NamespaceDefaultCallerRateLimitRecord.nullish(),
	namespaceLimit: v1NamespaceCallerRateLimitRecord.nullish(),
});
const v1CallerRateLimitRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	createdTime: z.string().nullish(),
	id: anyId.nullish(),
	lastModifiedTime: z.string().nullish(),
	namespace: z.string().nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1CallerRateLimitSpecRecord.nullish(),
	state: z.string().nullish(),
});
const v1NamespaceDefaultCallerRateLimitInput = z.looseObject({
	rps: z.number().min(0).describe('Requests per second. 0 blocks the caller.'),
});
const v1NamespaceCallerRateLimitInput = z.looseObject({
	namespaceId: identifier.describe(
		'The calling namespace to match exactly. Required. Immutable.',
	),
	rps: z.number().min(0).describe('Requests per second. 0 blocks the caller.'),
});
const v1CallerRateLimitSpecInput = z.looseObject({
	namespaceDefault: v1NamespaceDefaultCallerRateLimitInput
		.optional()
		.describe('The default limit for calling namespaces.'),
	namespaceLimit: v1NamespaceCallerRateLimitInput
		.optional()
		.describe('The limit for a specific calling namespace.'),
});
const changedCloudNamespacesNamespaceCallerRatelimitsCallerratelimitidInput =
	z.looseObject({
		namespaceDefault: v1NamespaceDefaultCallerRateLimitInput
			.optional()
			.describe('The default limit for calling namespaces.'),
		namespaceLimit: v1NamespaceCallerRateLimitInput
			.optional()
			.describe('The limit for a specific calling namespace.'),
	});
const v1AzureBlobSpecRecord = z.looseObject({
	containerName: z.string().nullish(),
	region: z.string().nullish(),
	resourceGroup: z.string().nullish(),
	storageAccount: z.string().nullish(),
	subscriptionId: anyId.nullish(),
	tenantId: anyId.nullish(),
});
const exportSinkSpecSinkFilterRecord = z.looseObject({
	disableStandaloneActivityExport: z.boolean().nullish(),
});
const v1GCSSpecRecord = z.looseObject({
	bucketName: z.string().nullish(),
	gcpProjectId: anyId.nullish(),
	region: z.string().nullish(),
	saId: anyId.nullish(),
});
const v1S3SpecRecord = z.looseObject({
	awsAccountId: anyId.nullish(),
	bucketName: z.string().nullish(),
	kmsArn: z.string().nullish(),
	region: z.string().nullish(),
	roleName: z.string().nullish(),
});
const v1ExportSinkSpecRecord = z.looseObject({
	azureBlob: v1AzureBlobSpecRecord.nullish(),
	enabled: z.boolean().nullish(),
	filter: exportSinkSpecSinkFilterRecord.nullish(),
	gcs: v1GCSSpecRecord.nullish(),
	name: z.string().nullish(),
	s3: v1S3SpecRecord.nullish(),
});
const v1ExportSinkRecord = z.looseObject({
	errorMessage: z.string().nullish(),
	health: z.string().nullish(),
	lastHealthCheckTime: z.string().nullish(),
	latestDataExportTime: z.string().nullish(),
	name: z.string().nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1ExportSinkSpecRecord.nullish(),
	state: z.string().nullish(),
});
const v1AzureBlobSpecInput = z.looseObject({
	containerName: z
		.string()
		.optional()
		.describe(
			'The name of the destination Azure Blob container where Temporal will send data.',
		),
	region: z
		.string()
		.optional()
		.describe('The region where the Azure storage account is located.'),
	resourceGroup: z
		.string()
		.optional()
		.describe('The Azure resource group that contains the storage account.'),
	storageAccount: z
		.string()
		.optional()
		.describe(
			'The name of the destination Azure storage account where Temporal will send data.',
		),
	subscriptionId: identifier
		.optional()
		.describe('The Azure subscription ID that contains the storage account.'),
	tenantId: identifier
		.optional()
		.describe(
			"The customer's Azure tenant ID where the storage account exists and where Temporal's app registration is consented/granted access.",
		),
});
const exportSinkSpecSinkFilterInput = z.looseObject({
	disableStandaloneActivityExport: z
		.boolean()
		.optional()
		.describe('Whether to disable export of standalone activity events.'),
});
const v1GCSSpecInput = z.looseObject({
	bucketName: z
		.string()
		.optional()
		.describe(
			'The name of the destination GCS bucket where Temporal will send data.',
		),
	gcpProjectId: identifier
		.optional()
		.describe(
			'The GCP project ID associated with the GCS bucket and service account.',
		),
	region: z.string().optional(),
	saId: identifier
		.optional()
		.describe(
			"The customer service account ID that Temporal Cloud impersonates for writing records to the customer's GCS bucket.",
		),
});
const v1S3SpecInput = z.looseObject({
	awsAccountId: identifier
		.optional()
		.describe(
			'The AWS account ID associated with the S3 bucket and the assumed role.',
		),
	bucketName: z
		.string()
		.optional()
		.describe(
			'The name of the destination S3 bucket where Temporal will send data.',
		),
	kmsArn: z
		.string()
		.optional()
		.describe('The AWS Key Management Service (KMS) ARN used for encryption.'),
	region: z
		.string()
		.optional()
		.describe('The region where the S3 bucket is located.'),
	roleName: z
		.string()
		.optional()
		.describe(
			"The IAM role that Temporal Cloud assumes for writing records to the customer's S3 bucket.",
		),
});
const v1ExportSinkSpecInput = z.looseObject({
	azureBlob: v1AzureBlobSpecInput.optional(),
	enabled: z
		.boolean()
		.optional()
		.describe('A flag indicating whether the export sink is enabled or not.'),
	filter: exportSinkSpecSinkFilterInput.optional(),
	gcs: v1GCSSpecInput.optional(),
	name: z
		.string()
		.optional()
		.describe(
			"The unique name of the export sink, it can't be changed once set.",
		),
	s3: v1S3SpecInput.optional(),
});
const changedCloudNamespacesNamespaceExportSinksNameInput = z.looseObject({
	azureBlob: v1AzureBlobSpecInput.optional(),
	enabled: z
		.boolean()
		.describe(
			'Whether it sends. Give the value from the read, and false when the read does not show it.',
		),
	filter: exportSinkSpecSinkFilterInput.optional(),
	gcs: v1GCSSpecInput.optional(),
	s3: v1S3SpecInput.optional(),
});
const v1PrivateConnectivityRuleInput = z.looseObject({
	azurePeResourceId: identifier.optional(),
	connectionId: identifier
		.optional()
		.describe(
			'Connection id provided by user to enforce the private connectivity. For AWS: VPC endpoint ID (e.g. "vpce-0123456789abcdef0"). For GCP: PSC connection ID (numeric string). For Azure: not set by the customer; populated internally with the PPv2 LinkID returned by the infra plane during Private Endpoint connection approval.',
		),
	gcpProjectId: identifier
		.optional()
		.describe(
			'For GCP private connectivity service, GCP needs both GCP project id and the Private Service Connect Connection IDs. AWS only needs the connection_id.',
		),
	region: z.string().optional(),
});
const v1PublicConnectivityRuleInput = z.looseObject({
	enableStableIps: z.boolean().optional(),
});
const v1ConnectivityRuleSpecInput = z.looseObject({
	privateRule: v1PrivateConnectivityRuleInput
		.optional()
		.describe(
			'A private connectivity rule allows connections from a specific private vpc only.',
		),
	publicRule: v1PublicConnectivityRuleInput
		.optional()
		.describe(
			'A public connectivity rule allows access to the namespace via the public internet.',
		),
});
const v1PayloadRecord = z.looseObject({
	data: z.string().nullish(),
	metadata: z.record(z.string(), z.string()).nullish(),
});
const v1AllowedCloudNamespacePolicySpecRecord = z.looseObject({
	namespaceId: anyId.nullish(),
});
const v1EndpointPolicySpecRecord = z.looseObject({
	allowedCloudNamespacePolicySpec:
		v1AllowedCloudNamespacePolicySpecRecord.nullish(),
});
const v1WorkerTargetSpecRecord = z.looseObject({
	namespaceId: anyId.nullish(),
	taskQueue: z.string().nullish(),
});
const v1EndpointTargetSpecRecord = z.looseObject({
	workerTargetSpec: v1WorkerTargetSpecRecord.nullish(),
});
const v1EndpointSpecRecord = z.looseObject({
	description: v1PayloadRecord.nullish(),
	name: z.string().nullish(),
	policySpecs: z.array(v1EndpointPolicySpecRecord).nullish(),
	targetSpec: v1EndpointTargetSpecRecord.nullish(),
});
const v1EndpointRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	createdTime: z.string().nullish(),
	id: anyId.nullish(),
	lastModifiedTime: z.string().nullish(),
	projectId: anyId.nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1EndpointSpecRecord.nullish(),
	state: z.string().nullish(),
});
const v1PayloadInput = z.looseObject({
	data: z.string().optional(),
	metadata: z.record(z.string(), z.string()).optional(),
});
const v1AllowedCloudNamespacePolicySpecInput = z.looseObject({
	namespaceId: identifier
		.optional()
		.describe(
			'The namespace that is allowed to call into this endpoint. Calling namespace must be in same account as the endpoint.',
		),
});
const v1EndpointPolicySpecInput = z.looseObject({
	allowedCloudNamespacePolicySpec:
		v1AllowedCloudNamespacePolicySpecInput.optional(),
});
const v1WorkerTargetSpecInput = z.looseObject({
	namespaceId: identifier
		.optional()
		.describe(
			'The target cloud namespace to route requests to. Namespace must be in same account as the endpoint. This field is mutable.',
		),
	taskQueue: z
		.string()
		.optional()
		.describe(
			'The task queue on the cloud namespace to route requests to. This field is mutable.',
		),
});
const v1EndpointTargetSpecInput = z.looseObject({
	workerTargetSpec: v1WorkerTargetSpecInput.optional(),
});
const v1EndpointSpecInput = z.looseObject({
	description: v1PayloadInput
		.optional()
		.describe(
			'Represents some binary (byte array) data (ex: activity input parameters or workflow result) with metadata which describes this binary data (format, encoding, encryption, etc). Serialization of the data may be user-defined.',
		),
	name: z
		.string()
		.optional()
		.describe(
			'The name of the endpoint. Must be unique within an account. The name must match `^[a-zA-Z][a-zA-Z0-9\\-]*[a-zA-Z0-9]$`. This field is mutable.',
		),
	policySpecs: z
		.array(v1EndpointPolicySpecInput)
		.optional()
		.describe(
			"The set of policies (e.g. authorization) for the endpoint. Each request's caller must match with at least one of the specs to be accepted by the endpoint. This field is mutable.",
		),
	targetSpec: v1EndpointTargetSpecInput.optional(),
});
const changedCloudNexusEndpointsEndpointidInput = z.looseObject({
	description: v1PayloadInput
		.optional()
		.describe(
			'Represents some binary (byte array) data (ex: activity input parameters or workflow result) with metadata which describes this binary data (format, encoding, encryption, etc). Serialization of the data may be user-defined.',
		),
	name: z
		.string()
		.describe(
			'The name of the endpoint. Must be unique within an account. The name must match `^[a-zA-Z][a-zA-Z0-9\\-]*[a-zA-Z0-9]$`. This field is mutable.',
		),
	policySpecs: z
		.array(v1EndpointPolicySpecInput)
		.describe(
			"The set of policies (e.g. authorization) for the endpoint. Each request's caller must match with at least one of the specs to be accepted by the endpoint. This field is mutable.",
		),
	targetSpec: v1EndpointTargetSpecInput,
});
const v1AccountAccessInput = z.looseObject({
	customRoles: z.array(z.string()).optional(),
	role: z
		.enum([
			'ROLE_UNSPECIFIED',
			'ROLE_OWNER',
			'ROLE_ADMIN',
			'ROLE_DEVELOPER',
			'ROLE_FINANCE_ADMIN',
			'ROLE_READ',
			'ROLE_METRICS_READ',
		])
		.optional()
		.describe(
			'- ROLE_OWNER: Gives full access to the account, including users, namespaces, and billing. - ROLE_ADMIN: Gives full access to the account, including users and namespaces. - ROLE_DEVELOPER: Gives access to create namespaces on the account. - ROLE_FINANCE_ADMIN: Gives read only access and write access for billing. - ROLE_READ: Gives read only access to the account. - ROLE_METRICS_READ: Gives read only access to the account metrics.',
		),
});
const v1NamespaceAccessInput = z.looseObject({
	permission: z
		.enum([
			'PERMISSION_UNSPECIFIED',
			'PERMISSION_ADMIN',
			'PERMISSION_WRITE',
			'PERMISSION_READ',
		])
		.optional()
		.describe(
			'- PERMISSION_ADMIN: Gives full access to the namespace, including assigning namespace access to other users. - PERMISSION_WRITE: Gives write access to the namespace configuration and workflows within the namespace. - PERMISSION_READ: Gives read only access to the namespace configuration and workflows within the namespace.',
		),
});
const v1ProjectAccessInput = z.looseObject({
	customRoles: z.array(z.string()).optional(),
	role: z
		.enum([
			'PROJECT_ROLE_UNSPECIFIED',
			'PROJECT_ROLE_ADMIN',
			'PROJECT_ROLE_WRITE',
			'PROJECT_ROLE_READ',
			'PROJECT_ROLE_LIST',
			'PROJECT_ROLE_CONTRIBUTE',
			'PROJECT_ROLE_MEMBER',
			'PROJECT_ROLE_DEVELOPER',
		])
		.optional()
		.describe(
			'- PROJECT_ROLE_ADMIN: Full access to the project, including managing project membership. - PROJECT_ROLE_WRITE: Write access to project resources. - PROJECT_ROLE_READ: Read-only access to project resources. - PROJECT_ROLE_LIST: Access to list resources within the project. - PROJECT_ROLE_CONTRIBUTE: Access to contribute to workflows within the project. - PROJECT_ROLE_MEMBER: Basic membership; grants read-only access to the project.',
		),
});
const v1AccessInput = z.looseObject({
	accountAccess: v1AccountAccessInput.optional(),
	namespaceAccesses: z.record(z.string(), v1NamespaceAccessInput).optional(),
	projectAccesses: z.record(z.string(), v1ProjectAccessInput).optional(),
});
const v1UserSpecInput = z.looseObject({
	access: v1AccessInput.optional(),
	email: z.string().optional(),
});
const changedCloudUsersUseridInput = z.looseObject({
	access: v1AccessInput,
	email: z.string(),
});
const v1GoogleGroupSpecRecord = z.looseObject({
	emailAddress: z.string().nullish(),
});
const v1SCIMGroupSpecRecord = z.looseObject({ idpId: anyId.nullish() });
// Open JSON in cloudGroup: the API leaves the shape to the customer or does not document it.
const v1UserGroupSpecRecord = z.looseObject({
	access: v1AccessRecord.nullish(),
	cloudGroup: z.record(z.string(), z.json()).nullish(),
	displayName: z.string().nullish(),
	googleGroup: v1GoogleGroupSpecRecord.nullish(),
	scimGroup: v1SCIMGroupSpecRecord.nullish(),
});
const v1UserGroupRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	createdTime: z.string().nullish(),
	id: anyId.nullish(),
	lastModifiedTime: z.string().nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1UserGroupSpecRecord.nullish(),
	state: z.string().nullish(),
});
const v1UserGroupMemberIdRecord = z.looseObject({ userId: anyId.nullish() });
const v1UserGroupMemberRecord = z.looseObject({
	createdTime: z.string().nullish(),
	memberId: v1UserGroupMemberIdRecord.nullish(),
});
const v1GoogleGroupSpecInput = z.looseObject({
	emailAddress: z
		.string()
		.optional()
		.describe(
			'The email address of the Google group. The email address is immutable. Once set during creation, it cannot be changed.',
		),
});
const v1SCIMGroupSpecInput = z.looseObject({
	idpId: identifier
		.optional()
		.describe('The id used in the upstream identity provider.'),
});
// Open JSON in cloudGroup: the API leaves the shape to the customer or does not document it.
const v1UserGroupSpecInput = z.looseObject({
	access: v1AccessInput.optional(),
	cloudGroup: z.record(z.string(), z.json()).optional(),
	displayName: z.string().optional().describe('The display name of the group.'),
	googleGroup: v1GoogleGroupSpecInput.optional(),
	scimGroup: v1SCIMGroupSpecInput.optional(),
});
// Open JSON in cloudGroup: the API leaves the shape to the customer or does not document it.
const changedCloudUserGroupsGroupidInput = z.looseObject({
	access: v1AccessInput,
	cloudGroup: z.record(z.string(), z.json()).optional(),
	displayName: z.string().describe('The display name of the group.'),
	googleGroup: v1GoogleGroupSpecInput.optional(),
	scimGroup: v1SCIMGroupSpecInput.optional(),
});
const v1UserGroupMemberIdInput = z.looseObject({
	userId: identifier.optional(),
});
const v1NamespaceScopedAccessInput = z.looseObject({
	access: v1NamespaceAccessInput.optional(),
	namespace: z
		.string()
		.optional()
		.describe('The namespace the service account is assigned to - immutable.'),
});
const v1ProjectScopedAccessInput = z.looseObject({
	access: v1ProjectAccessInput.optional(),
	namespaceAccesses: z
		.record(z.string(), v1NamespaceAccessInput)
		.optional()
		.describe(
			'The map of namespace accesses - mutable. The key is the namespace name and the value is the access to the namespace.',
		),
	projectId: identifier
		.optional()
		.describe(
			'The ID of the project the service account is assigned to - immutable.',
		),
});
const v1ServiceAccountSpecInput = z.looseObject({
	access: v1AccessInput.optional(),
	description: z
		.string()
		.optional()
		.describe(
			'The description associated with the service account - optional. The description is mutable.',
		),
	name: z
		.string()
		.optional()
		.describe(
			'The name associated with the service account. The name is mutable, but must be unique across all your active service accounts.',
		),
	namespaceScopedAccess: v1NamespaceScopedAccessInput.optional(),
	projectScopedAccess: v1ProjectScopedAccessInput.optional(),
});
const changedCloudServiceAccountsServiceaccountidInput = z.looseObject({
	access: v1AccessInput.optional(),
	description: z
		.string()
		.optional()
		.describe(
			'The description associated with the service account - optional. The description is mutable.',
		),
	name: z
		.string()
		.describe(
			'The name associated with the service account. The name is mutable, but must be unique across all your active service accounts.',
		),
	namespaceScopedAccess: v1NamespaceScopedAccessInput.optional(),
	projectScopedAccess: v1ProjectScopedAccessInput.optional(),
});
const v1ApiKeySpecInput = z.looseObject({
	description: z
		.string()
		.optional()
		.describe('The description of the API key.'),
	disabled: z.boolean().optional().describe('True if the API key is disabled.'),
	displayName: z
		.string()
		.optional()
		.describe('The display name of the API key.'),
	expiryTime: dateTime.optional().describe('The expiry time of the API key.'),
	ownerId: identifier
		.optional()
		.describe(
			'The id of the owner to create the API key for. The owner id is immutable. Once set during creation, it cannot be changed. The owner id is the id of the user when the owner type is user. The owner id is the id of the service account when the owner type is service account.',
		),
	ownerType: z
		.enum([
			'OWNER_TYPE_UNSPECIFIED',
			'OWNER_TYPE_USER',
			'OWNER_TYPE_SERVICE_ACCOUNT',
		])
		.optional()
		.describe(
			'- OWNER_TYPE_USER: The owner is a user. - OWNER_TYPE_SERVICE_ACCOUNT: The owner is a service account.',
		),
});
const changedCloudApiKeysKeyidInput = z.looseObject({
	description: z
		.string()
		.optional()
		.describe('The description of the API key.'),
	disabled: z
		.boolean()
		.describe(
			'true turns the key off. Send false to keep it on. Send true for a key that is off, or it could work again. A read that does not show it means false.',
		),
	displayName: z.string().describe('The display name of the API key.'),
	expiryTime: dateTime.optional().describe('The expiry time of the API key.'),
	ownerId: identifier
		.optional()
		.describe(
			'The id of the owner to create the API key for. The owner id is immutable. Once set during creation, it cannot be changed. The owner id is the id of the user when the owner type is user. The owner id is the id of the service account when the owner type is service account.',
		),
	ownerType: z
		.enum([
			'OWNER_TYPE_UNSPECIFIED',
			'OWNER_TYPE_USER',
			'OWNER_TYPE_SERVICE_ACCOUNT',
		])
		.optional()
		.describe(
			'- OWNER_TYPE_USER: The owner is a user. - OWNER_TYPE_SERVICE_ACCOUNT: The owner is a service account.',
		),
});
const customRoleSpecResourcesRecord = z.looseObject({
	allowAll: z.boolean().nullish(),
	resourceIds: z.array(z.string().nullable()).nullish(),
	resourceType: z.string().nullish(),
});
const v1CustomRoleSpecPermissionRecord = z.looseObject({
	actions: z.array(z.string().nullable()).nullish(),
	resources: customRoleSpecResourcesRecord.nullish(),
});
const v1CustomRoleSpecRecord = z.looseObject({
	description: z.string().nullish(),
	name: z.string().nullish(),
	permissions: z.array(v1CustomRoleSpecPermissionRecord).nullish(),
	projectId: anyId.nullish(),
});
const v1CustomRoleRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	createdTime: z.string().nullish(),
	id: anyId.nullish(),
	lastModifiedTime: z.string().nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1CustomRoleSpecRecord.nullish(),
	state: z.string().nullish(),
});
const customRoleSpecResourcesInput = z.looseObject({
	allowAll: z
		.boolean()
		.optional()
		.describe(
			'Whether the permission applies to all resources of the given type.',
		),
	resourceIds: z
		.array(z.string())
		.optional()
		.describe(
			'The resource IDs the permission applies to. Can be empty if allow_all is true.',
		),
	resourceType: z
		.string()
		.optional()
		.describe('The resource type the permission applies to.'),
});
const v1CustomRoleSpecPermissionInput = z.looseObject({
	actions: z
		.array(z.string())
		.optional()
		.describe('The actions allowed by the permission.'),
	resources: customRoleSpecResourcesInput.optional(),
});
const v1CustomRoleSpecInput = z.looseObject({
	description: z
		.string()
		.optional()
		.describe('The description of the custom role.'),
	name: z.string().optional().describe('The name of the custom role.'),
	permissions: z
		.array(v1CustomRoleSpecPermissionInput)
		.optional()
		.describe('The permissions assigned to the custom role.'),
	projectId: identifier.optional(),
});
const changedCloudCustomRolesRoleidInput = z.looseObject({
	description: z
		.string()
		.optional()
		.describe('The description of the custom role.'),
	name: z.string().describe('The name of the custom role.'),
	permissions: z
		.array(v1CustomRoleSpecPermissionInput)
		.describe('The permissions assigned to the custom role.'),
	projectId: identifier.optional(),
});
const cloudprojectv1LifecycleSpecRecord = z.looseObject({
	enableDeleteProtection: z.boolean().nullish(),
});
const v1ProjectSpecRecord = z.looseObject({
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	lifecycle: cloudprojectv1LifecycleSpecRecord.nullish(),
});
const v1ProjectRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	createdTime: z.string().nullish(),
	id: anyId.nullish(),
	lastModifiedTime: z.string().nullish(),
	resourceVersion: z.string().nullish(),
	spec: v1ProjectSpecRecord.nullish(),
	state: z.string().nullish(),
});
const cloudprojectv1LifecycleSpecInput = z.looseObject({
	enableDeleteProtection: z
		.boolean()
		.optional()
		.describe('If true, the project cannot be deleted.'),
});
const v1ProjectSpecInput = z.looseObject({
	description: z.string().optional().describe('A description of the project.'),
	displayName: z
		.string()
		.optional()
		.describe('The display name of the project.'),
	lifecycle: cloudprojectv1LifecycleSpecInput.optional(),
});
const changedCloudProjectsProjectidInput = z.looseObject({
	description: z.string().optional().describe('A description of the project.'),
	displayName: z.string().describe('The display name of the project.'),
	lifecycle: cloudprojectv1LifecycleSpecInput
		.nullable()
		.describe('Delete protection. Send null when projects.get shows none.'),
});
const v1UserProjectAssignmentRecord = z.looseObject({
	email: z.string().nullish(),
	id: anyId.nullish(),
	inheritedAccess: z.boolean().nullish(),
	projectAccess: v1ProjectAccessRecord.nullish(),
	resourceVersion: z.string().nullish(),
});
const v1ServiceAccountProjectAssignmentRecord = z.looseObject({
	id: anyId.nullish(),
	inheritedAccess: z.boolean().nullish(),
	name: z.string().nullish(),
	projectAccess: v1ProjectAccessRecord.nullish(),
	resourceVersion: z.string().nullish(),
});
const v1UserGroupProjectAssignmentRecord = z.looseObject({
	displayName: z.string().nullish(),
	id: anyId.nullish(),
	inheritedAccess: z.boolean().nullish(),
	projectAccess: v1ProjectAccessRecord.nullish(),
	resourceVersion: z.string().nullish(),
});
const v1RegionRecord = z.looseObject({
	cloudProvider: z.string().nullish(),
	cloudProviderRegion: z.string().nullish(),
	id: anyId.nullish(),
	location: z.string().nullish(),
});
const v1BillingReportSpecInput = z.looseObject({
	description: z
		.string()
		.optional()
		.describe(
			'The description for the billing report. Optional, default is empty.',
		),
	downloadUrlExpirationDuration: z
		.string()
		.optional()
		.describe(
			'The duration after which the download url will expire. Optional, default is 5 minutes and maximum is 1 hour.',
		),
	endTimeExclusive: dateTime
		.optional()
		.describe('The end time of the billing report (in UTC).'),
	granularity: z
		.enum([
			'BILLING_REPORT_GRANULARITY_UNSPECIFIED',
			'BILLING_REPORT_GRANULARITY_HOURLY',
			'BILLING_REPORT_GRANULARITY_DAILY',
			'BILLING_REPORT_GRANULARITY_MONTHLY',
		])
		.optional(),
	startTimeInclusive: dateTime
		.optional()
		.describe('The start time of the billing report (in UTC).'),
});
const billingReportDownloadRecord = z.looseObject({
	fileFormat: z.string().nullish(),
	fileSizeBytes: z.string().nullish(),
	url: z.string().nullish(),
	urlExpirationTime: z.string().nullish(),
});
const v1BillingReportSpecRecord = z.looseObject({
	description: z.string().nullish(),
	downloadUrlExpirationDuration: z.string().nullish(),
	endTimeExclusive: z.string().nullish(),
	granularity: z.string().nullish(),
	startTimeInclusive: z.string().nullish(),
});
const v1BillingReportRecord = z.looseObject({
	asyncOperationId: anyId.nullish(),
	downloadInfo: z.array(billingReportDownloadRecord).nullish(),
	generatedTime: z.string().nullish(),
	id: anyId.nullish(),
	requestedTime: z.string().nullish(),
	spec: v1BillingReportSpecRecord.nullish(),
	state: z.string().nullish(),
});
export const temporalEndpointInputSchemas = {
	'account.getIdentity': z.strictObject({}),
	'account.get': z.strictObject({}),
	'account.update': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The id to use for this async operation. Optional, if not provided a random id will be generated.',
				),
			resourceVersion: z
				.string()
				.describe(
					'The version of the account for which this update is intended for. The latest version can be found in the GetAccount operation response.',
				),
			spec: changedCloudAccountInput.describe(
				'All of it, as the read shows it, with your edits. It replaces the old one.',
			),
		}),
	}),
	'account.listAuditLogs': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
		startTimeInclusive: dateTime
			.optional()
			.describe('Filter for UTC time >= (defaults to 30 days ago) - optional.'),
		endTimeExclusive: dateTime
			.optional()
			.describe('Filter for UTC time < (defaults to current time) - optional.'),
	}),
	'auditSinks.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve. Cannot exceed 1000. Defaults to 100 if not specified.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'auditSinks.get': z.strictObject({
		name: segment.describe('The name of the sink to retrieve.'),
	}),
	'auditSinks.create': z.strictObject({
		body: z
			.strictObject({
				asyncOperationId: identifier
					.optional()
					.describe('Optional. The ID to use for this async operation.'),
				spec: v1AuditLogSinkSpecInput,
			})
			.refine(
				(body) => Boolean(body.spec.kinesisSink || body.spec.pubSubSink),
				'Give the destination: kinesisSink or pubSubSink.',
			),
	}),
	'auditSinks.update': z.strictObject({
		name: segment.describe('Name of the sink e.g. "audit_log_01"'),
		body: z
			.strictObject({
				asyncOperationId: identifier
					.optional()
					.describe('The ID to use for this async operation - optional.'),
				resourceVersion: z
					.string()
					.describe(
						'The version of the audit log sink to update. The latest version can be retrieved using the GetAuditLogSink call.',
					),
				spec: changedCloudAuditLogSinksNameInput.describe(
					'All of it, as the read shows it, with your edits. It replaces the old one.',
				),
			})
			.refine(
				(body) => Boolean(body.spec.kinesisSink || body.spec.pubSubSink),
				'Give the destination: kinesisSink or pubSubSink.',
			),
	}),
	'auditSinks.remove': z.strictObject({
		name: segment.describe('The name of the sink to delete.'),
		resourceVersion: z
			.string()
			.describe(
				'The version of the sink to delete. The latest version can be retrieved using the GetAccountAuditLogSink call.',
			),
		asyncOperationId: identifier
			.optional()
			.describe('The ID to use for this async operation - optional.'),
	}),
	'auditSinks.validate': z.strictObject({
		body: z.strictObject({ spec: v1AuditLogSinkSpecInput }),
	}),
	'namespaces.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve. Cannot exceed 1000. Optional, defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response. Optional, defaults to empty.',
			),
		name: z
			.string()
			.optional()
			.describe(
				'Filter namespaces by their name. Optional, defaults to empty.',
			),
		projectId: identifier
			.optional()
			.describe('Filter namespaces by project id - optional.'),
	}),
	'namespaces.get': z.strictObject({
		namespace: segment.describe('The namespace to get.'),
	}),
	'namespaces.create': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The id to use for this async operation. Optional, if not provided a random id will be generated.',
				),
			projectId: identifier
				.optional()
				.describe(
					"The id of the project to create the namespace in - optional. If not set, the namespace will be created in the account's default project.",
				),
			spec: v1NamespaceSpecInput,
			tags: z
				.record(z.string(), z.string())
				.optional()
				.describe(
					'The tags to add to the namespace. Note: This field can be set by global admins or account owners only.',
				),
		}),
	}),
	'namespaces.update': z.strictObject({
		namespace: segment.describe('The namespace to update.'),
		body: z
			.strictObject({
				asyncOperationId: identifier
					.optional()
					.describe(
						'The id to use for this async operation. Optional, if not provided a random id will be generated.',
					),
				resourceVersion: z
					.string()
					.describe(
						'The version of the namespace for which this update is intended for. The latest version can be found in the namespace status.',
					),
				spec: changedCloudNamespacesNamespaceInput.describe(
					'All of it, as the read shows it, with your edits. It replaces the old one.',
				),
			})
			.refine(
				(body) => Boolean(body.spec.mtlsAuth || body.spec.apiKeyAuth),
				'Without mtlsAuth and apiKeyAuth, nothing can sign in to the namespace. Send the whole spec from namespaces.get.',
			),
	}),
	'namespaces.remove': z.strictObject({
		namespace: segment.describe('The namespace to delete.'),
		resourceVersion: z
			.string()
			.describe(
				'The version of the namespace for which this delete is intended for. The latest version can be found in the namespace status.',
			),
		asyncOperationId: identifier
			.optional()
			.describe(
				'The id to use for this async operation. Optional, if not provided a random id will be generated.',
			),
	}),
	'namespaces.getCapacity': z.strictObject({
		namespace: segment.describe('The namespace identifier. Required.'),
	}),
	'namespaces.updateTags': z.strictObject({
		namespace: segment.describe('The namespace to set tags for.'),
		body: z
			.strictObject({
				asyncOperationId: identifier
					.optional()
					.describe('The id to use for this async operation - optional.'),
				tagsToRemove: z
					.array(z.string())
					.optional()
					.describe(
						"A list of tag keys to remove. If a tag key doesn't exist, it is silently ignored. At least one of tags_to_upsert or tags_to_remove must be specified.",
					),
				tagsToUpsert: z
					.record(z.string(), z.string())
					.optional()
					.describe(
						"A list of tags to add or update. If a key of an existing tag is added, the tag's value is updated. At least one of tags_to_upsert or tags_to_remove must be specified.",
					),
			})
			.refine(
				(body) => Object.values(body).some((value) => value !== undefined),
				'Give at least one field to change.',
			),
	}),
	'namespaces.renameSearchAttribute': z.strictObject({
		namespace: segment.describe(
			'The namespace to rename the custom search attribute for.',
		),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The id to use for this async operation. Optional, if not provided a random id will be generated.',
				),
			existingCustomSearchAttributeName: z
				.string()
				.describe(
					'The existing name of the custom search attribute to be renamed.',
				),
			newCustomSearchAttributeName: z
				.string()
				.describe('The new name of the custom search attribute.'),
			resourceVersion: z
				.string()
				.describe(
					'The version of the namespace for which this update is intended for. The latest version can be found in the namespace status.',
				),
		}),
	}),
	'namespaces.addRegion': z.strictObject({
		namespace: segment.describe('The namespace to add the region to.'),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe('The id to use for this async operation - optional.'),
			region: z
				.string()
				.describe(
					'The id of the standby region to add to the namespace. The GetRegions API can be used to get the list of valid region ids. Example: "aws-us-west-2".',
				),
			resourceVersion: z
				.string()
				.describe(
					'The version of the namespace for which this add region operation is intended for. The latest version can be found in the GetNamespace operation response.',
				),
		}),
	}),
	'namespaces.removeRegion': z.strictObject({
		namespace: segment.describe('The namespace to delete a region.'),
		region: segment.describe(
			'The id of the standby region to be deleted. The GetRegions API can be used to get the list of valid region ids. Example: "aws-us-west-2".',
		),
		resourceVersion: z
			.string()
			.describe(
				'The version of the namespace for which this delete region operation is intended for. The latest version can be found in the GetNamespace operation response.',
			),
		asyncOperationId: identifier
			.optional()
			.describe('The id to use for this async operation - optional.'),
	}),
	'namespaces.failover': z.strictObject({
		namespace: segment.describe('The namespace to failover.'),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe('The id to use for this async operation - optional.'),
			region: z
				.string()
				.describe(
					'The id of the region to failover to. Must be a region that the namespace is currently available in.',
				),
		}),
	}),
	// Open JSON in unrestricted: the API leaves the shape to the customer or does not document it.
	'namespaces.move': z.strictObject({
		namespace: segment.describe('The namespace to move.'),
		body: z
			.strictObject({
				asyncOperationId: identifier
					.optional()
					.describe(
						'The id to use for this async operation. Optional, if not provided a random id will be generated.',
					),
				destinationProjectId: identifier.describe(
					'The project to move the namespace to.',
				),
				expectedSourceProjectId: identifier
					.optional()
					.describe(
						'The project the caller expects the namespace to currently belong to.',
					),
				resourceVersion: z
					.string()
					.describe(
						'The version of the namespace for which this move is intended for. The latest version can be found in the GetNamespace operation response.',
					),
				ruleIds: v1ConnectivityRuleIDsInput
					.optional()
					.describe(
						'The connectivity rules the namespace has after the move. Leave out both this and unrestricted only when it has no rules today.',
					),
				unrestricted: z
					.record(z.string(), z.json())
					.optional()
					.describe(
						'{} removes all connectivity rules: the namespace can then be reached from anywhere its sign-in allows.',
					),
			})
			.refine(
				(body) => !(body.ruleIds && body.unrestricted),
				'Give ruleIds or unrestricted, not both.',
			)
			.refine(
				(body) =>
					!body.ruleIds || Boolean(body.ruleIds.connectivityRuleIds?.length),
				'Give the rules in ruleIds.connectivityRuleIds. To remove them all, send unrestricted.',
			),
	}),
	'namespaces.listUsers': z.strictObject({
		namespace: segment.describe('The namespace to get users for.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'namespaces.listServiceAccounts': z.strictObject({
		namespace: segment.describe('The namespace to get service accounts for.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'namespaces.listGroups': z.strictObject({
		namespace: segment.describe('The namespace to get user groups for.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'namespaces.setUserAccess': z.strictObject({
		namespace: segment.describe('The namespace to set permissions for'),
		userId: segment.describe('The id of the user to set permissions for'),
		body: z.strictObject({
			access: z.strictObject({
				permission: z
					.enum(['PERMISSION_ADMIN', 'PERMISSION_WRITE', 'PERMISSION_READ'])
					.describe(
						'- PERMISSION_ADMIN: Gives full access to the namespace, including assigning namespace access to other users. - PERMISSION_WRITE: Gives write access to the namespace configuration and workflows within the namespace. - PERMISSION_READ: Gives read only access to the namespace configuration and workflows within the namespace.',
					),
			}),
			asyncOperationId: identifier.optional(),
			resourceVersion: z.string(),
		}),
	}),
	'namespaces.setServiceAccountAccess': z.strictObject({
		namespace: segment.describe('The namespace to set permissions for.'),
		serviceAccountId: segment.describe(
			'The ID of the service account to update.',
		),
		body: z.strictObject({
			access: z.strictObject({
				permission: z
					.enum(['PERMISSION_ADMIN', 'PERMISSION_WRITE', 'PERMISSION_READ'])
					.describe(
						'- PERMISSION_ADMIN: Gives full access to the namespace, including assigning namespace access to other users. - PERMISSION_WRITE: Gives write access to the namespace configuration and workflows within the namespace. - PERMISSION_READ: Gives read only access to the namespace configuration and workflows within the namespace.',
					),
			}),
			asyncOperationId: identifier
				.optional()
				.describe('The ID to use for this async operation - optional.'),
			resourceVersion: z
				.string()
				.describe(
					'The version of the service account for which this update is intended for. The latest version can be found in the GetServiceAccount response.',
				),
		}),
	}),
	'namespaces.setGroupAccess': z.strictObject({
		namespace: segment.describe('The namespace to set permissions for.'),
		groupId: segment.describe('The id of the group to set permissions for.'),
		body: z.strictObject({
			access: z
				.strictObject({
					permission: z
						.enum(['PERMISSION_ADMIN', 'PERMISSION_WRITE', 'PERMISSION_READ'])
						.describe(
							'- PERMISSION_ADMIN: Gives full access to the namespace, including assigning namespace access to other users. - PERMISSION_WRITE: Gives write access to the namespace configuration and workflows within the namespace. - PERMISSION_READ: Gives read only access to the namespace configuration and workflows within the namespace.',
						),
				})
				.nullable()
				.describe('null takes the access to this namespace away.'),
			asyncOperationId: identifier
				.optional()
				.describe('The id to use for this async operation - optional.'),
			resourceVersion: z
				.string()
				.describe(
					'The version of the group for which this update is intended for. The latest version can be found in the GetGroup operation response.',
				),
		}),
	}),
	'rateLimits.list': z.strictObject({
		namespace: segment.describe(
			'The target namespace for the caller rate limits. Required.',
		),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The size of the page to retrieve. Optional, defaults to 100. Cannot exceed 1000.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'Optional. The page token when continuing from another response.',
			),
		'callerFilter.callerType': z
			.string()
			.optional()
			.describe(
				'The type of caller to filter on. Required when caller_filter is set. Accepted values are "namespace".',
			),
		'callerFilter.default': z
			.boolean()
			.optional()
			.describe('Optional, list the default rate limit for the type.'),
		'callerFilter.caller': z
			.string()
			.optional()
			.describe('Optional, list the rate limit for a specific caller.'),
	}),
	'rateLimits.get': z.strictObject({
		namespace: segment.describe(
			'The target namespace for the caller rate limit. Required.',
		),
		callerRateLimitId: segment.describe(
			'The id of the caller rate limit. Required.',
		),
	}),
	'rateLimits.create': z.strictObject({
		namespace: segment.describe(
			'The target namespace for this caller rate limit. Required.',
		),
		body: z
			.strictObject({
				asyncOperationId: identifier
					.optional()
					.describe(
						'The id to use for this async operation. Optional, if not provided a random id will be generated.',
					),
				spec: v1CallerRateLimitSpecInput.describe(
					'The specification for a caller rate limit.',
				),
			})
			.refine(
				(body) =>
					Boolean(body.spec.namespaceDefault) !==
					Boolean(body.spec.namespaceLimit),
				'Give namespaceLimit for one caller, or namespaceDefault for all others.',
			),
	}),
	'rateLimits.update': z.strictObject({
		namespace: segment.describe(
			'The target namespace for the caller rate limit. Required.',
		),
		callerRateLimitId: segment.describe(
			'The id of the caller rate limit. Required.',
		),
		body: z
			.strictObject({
				asyncOperationId: identifier
					.optional()
					.describe(
						'The id to use for this async operation. Optional, if not provided a random id will be generated.',
					),
				resourceVersion: z
					.string()
					.describe(
						'The version of the caller rate limit spec being updated. The latest version can be found in the GetCallerRateLimit operation response. Required.',
					),
				spec: changedCloudNamespacesNamespaceCallerRatelimitsCallerratelimitidInput.describe(
					'All of it, as the read shows it, with your edits. It replaces the old one.',
				),
			})
			.refine(
				(body) =>
					Boolean(body.spec.namespaceDefault) !==
					Boolean(body.spec.namespaceLimit),
				'Give namespaceLimit for one caller, or namespaceDefault for all others.',
			),
	}),
	'rateLimits.remove': z.strictObject({
		namespace: segment.describe(
			'The target namespace for the caller rate limit. Required.',
		),
		callerRateLimitId: segment.describe(
			'The id of the caller rate limit. Required.',
		),
		resourceVersion: z
			.string()
			.describe(
				'The version of the caller rate limit spec being deleted. The latest version can be found in the GetCallerRateLimit operation response. Required.',
			),
		asyncOperationId: identifier
			.optional()
			.describe(
				'The id to use for this async operation. Optional, if not provided a random id will be generated.',
			),
	}),
	'exportSinks.list': z.strictObject({
		namespace: segment.describe('The namespace to which the sinks belong.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve. Cannot exceed 1000. Defaults to 100 if not specified.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'exportSinks.get': z.strictObject({
		namespace: segment.describe('The namespace to which the sink belongs.'),
		name: segment.describe('The name of the sink to retrieve.'),
	}),
	'exportSinks.create': z.strictObject({
		namespace: segment.describe(
			'The namespace under which the sink is configured.',
		),
		body: z
			.strictObject({
				asyncOperationId: identifier
					.optional()
					.describe('Optional. The ID to use for this async operation.'),
				spec: v1ExportSinkSpecInput,
			})
			.refine(
				(body) => Boolean(body.spec.s3 || body.spec.gcs || body.spec.azureBlob),
				'Give the destination: s3 or gcs or azureBlob.',
			),
	}),
	'exportSinks.update': z.strictObject({
		namespace: segment.describe('The namespace to which the sink belongs.'),
		name: segment.describe(
			"The unique name of the export sink, it can't be changed once set.",
		),
		body: z
			.strictObject({
				asyncOperationId: identifier
					.optional()
					.describe('The ID to use for this async operation - optional.'),
				resourceVersion: z
					.string()
					.describe(
						'The version of the sink to update. The latest version can be retrieved using the GetNamespaceExportSink call.',
					),
				spec: changedCloudNamespacesNamespaceExportSinksNameInput.describe(
					'All of it, as the read shows it, with your edits. It replaces the old one.',
				),
			})
			.refine(
				(body) => Boolean(body.spec.s3 || body.spec.gcs || body.spec.azureBlob),
				'Give the destination: s3 or gcs or azureBlob.',
			),
	}),
	'exportSinks.remove': z.strictObject({
		namespace: segment.describe('The namespace to which the sink belongs.'),
		name: segment.describe('The name of the sink to delete.'),
		resourceVersion: z
			.string()
			.describe(
				'The version of the sink to delete. The latest version can be retrieved using the GetNamespaceExportSink call.',
			),
		asyncOperationId: identifier
			.optional()
			.describe('The ID to use for this async operation - optional.'),
	}),
	'exportSinks.validate': z.strictObject({
		namespace: segment.describe('The namespace to which the sink belongs.'),
		body: z.strictObject({ spec: v1ExportSinkSpecInput }),
	}),
	'connectivityRules.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve. Optional, defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response. Optional, defaults to empty.',
			),
		namespace: z
			.string()
			.optional()
			.describe('Filter connectivity rule by the namespace id.'),
		projectId: identifier
			.optional()
			.describe('Filter connectivity rules by project id - optional.'),
	}),
	'connectivityRules.get': z.strictObject({
		connectivityRuleId: segment.describe(
			'The id of the connectivity rule to get.',
		),
	}),
	'connectivityRules.create': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The id to use for this async operation. Optional, if not provided a random id will be generated.',
				),
			projectId: identifier
				.optional()
				.describe(
					"The ID of the project this connectivity rule belongs to - optional. If not set, the connectivity rule will be created in the account's default project.",
				),
			spec: v1ConnectivityRuleSpecInput.describe(
				'The connectivity rule specification passed in on create/update operations.',
			),
		}),
	}),
	'connectivityRules.remove': z.strictObject({
		connectivityRuleId: segment.describe(
			'The ID of the connectivity rule that need be deleted, required.',
		),
		resourceVersion: z
			.string()
			.describe(
				'The resource version which should be the same from the the db, required The latest version can be found in the GetConnectivityRule operation response',
			),
		asyncOperationId: identifier
			.optional()
			.describe(
				'The id to use for this async operation. Optional, if not provided a random id will be generated.',
			),
	}),
	'nexusEndpoints.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
		targetNamespaceId: identifier
			.optional()
			.describe('optional, treated as an AND if specified'),
		targetTaskQueue: z
			.string()
			.optional()
			.describe('optional, treated as an AND if specified'),
		name: z
			.string()
			.optional()
			.describe(
				'Filter endpoints by their name - optional, treated as an AND if specified. Specifying this will result in zero or one results.',
			),
		projectId: identifier
			.optional()
			.describe('Filter endpoints by their project id - optional.'),
	}),
	'nexusEndpoints.get': z.strictObject({
		endpointId: segment.describe('The id of the nexus endpoint to get.'),
	}),
	'nexusEndpoints.create': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe('The id to use for this async operation - optional.'),
			projectId: identifier
				.optional()
				.describe(
					"The id of the project to associate this endpoint with - optional. If not set, the endpoint will be created in the account's default project.",
				),
			spec: v1EndpointSpecInput,
		}),
	}),
	'nexusEndpoints.update': z.strictObject({
		endpointId: segment.describe('The id of the nexus endpoint to update.'),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe('The id to use for this async operation - optional.'),
			resourceVersion: z
				.string()
				.describe(
					'The version of the nexus endpoint for which this update is intended for. The latest version can be found in the GetNexusEndpoint operation response.',
				),
			spec: changedCloudNexusEndpointsEndpointidInput.describe(
				'All of it, as the read shows it, with your edits. It replaces the old one.',
			),
		}),
	}),
	'nexusEndpoints.remove': z.strictObject({
		endpointId: segment.describe('The id of the nexus endpoint to delete.'),
		resourceVersion: z
			.string()
			.describe(
				'The version of the endpoint for which this delete is intended for. The latest version can be found in the GetNexusEndpoint operation response.',
			),
		asyncOperationId: identifier
			.optional()
			.describe('The id to use for this async operation - optional.'),
	}),
	'nexusEndpoints.move': z.strictObject({
		endpointId: segment.describe('The id of the nexus endpoint to move.'),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe('The id to use for this async operation - optional.'),
			destinationProjectId: identifier.describe(
				'The id of the project to move the endpoint to.',
			),
			expectedSourceProjectId: identifier
				.optional()
				.describe(
					'The id of the project the caller expects the endpoint to currently belong to.',
				),
			resourceVersion: z
				.string()
				.describe(
					'The version of the endpoint for which this move is intended for. The latest version can be found in the GetNexusEndpoint operation response.',
				),
		}),
	}),
	'users.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
		email: z
			.string()
			.optional()
			.describe('Filter users by email address - optional.'),
		namespace: z
			.string()
			.optional()
			.describe(
				'Filter users by the namespace they have access to - optional.',
			),
		includeGroupMemberships: z
			.boolean()
			.optional()
			.describe(
				"Whether to include each user's group memberships in the response - optional. Defaults to false.",
			),
	}),
	'users.get': z.strictObject({
		userId: segment.describe('The id of the user to get'),
		includeGroupMemberships: z
			.boolean()
			.optional()
			.describe(
				"Whether to include the user's group memberships in the response - optional. Defaults to false.",
			),
	}),
	'users.create': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier.optional(),
			spec: v1UserSpecInput,
		}),
	}),
	'users.update': z.strictObject({
		userId: segment.describe('The id of the user to update'),
		body: z.strictObject({
			asyncOperationId: identifier.optional(),
			resourceVersion: z.string(),
			spec: changedCloudUsersUseridInput.describe(
				'All of it, as the read shows it, with your edits. It replaces the old one.',
			),
		}),
	}),
	'users.remove': z.strictObject({
		userId: segment.describe('The id of the user to delete'),
		resourceVersion: z
			.string()
			.describe(
				'The version of the user for which this delete is intended for The latest version can be found in the GetUser operation response',
			),
		asyncOperationId: identifier
			.optional()
			.describe('The id to use for this async operation - optional'),
	}),
	'groups.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
		namespace: z
			.string()
			.optional()
			.describe(
				'Filter groups by the namespace they have access to - optional.',
			),
		displayName: z
			.string()
			.optional()
			.describe('Filter groups by the display name - optional.'),
		'googleGroup.emailAddress': z
			.string()
			.optional()
			.describe('Filter groups by the google group email - optional.'),
		'scimGroup.idpId': identifier
			.optional()
			.describe('Filter groups by the SCIM IDP id - optional.'),
	}),
	'groups.get': z.strictObject({
		groupId: segment.describe('The id of the group to get.'),
	}),
	'groups.listMembers': z.strictObject({
		groupId: segment.describe('The group id to list members of.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'groups.create': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The id to use for this async operation. Optional, if not provided a random id will be generated.',
				),
			spec: v1UserGroupSpecInput,
		}),
	}),
	'groups.update': z.strictObject({
		groupId: segment.describe('The id of the group to update.'),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The id to use for this async operation. Optional, if not provided a random id will be generated.',
				),
			resourceVersion: z
				.string()
				.describe(
					'The version of the group for which this update is intended for. The latest version can be found in the GetGroup operation response.',
				),
			spec: changedCloudUserGroupsGroupidInput.describe(
				'All of it, as the read shows it, with your edits. It replaces the old one.',
			),
		}),
	}),
	'groups.remove': z.strictObject({
		groupId: segment.describe('The id of the group to delete.'),
		resourceVersion: z
			.string()
			.describe(
				'The version of the group for which this delete is intended for. The latest version can be found in the GetGroup operation response.',
			),
		asyncOperationId: identifier
			.optional()
			.describe(
				'The id to use for this async operation. Optional, if not provided a random id will be generated.',
			),
	}),
	'groups.addMember': z.strictObject({
		groupId: segment.describe('The id of the group to add the member for.'),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The id to use for this async operation. Optional, if not provided a random id will be generated.',
				),
			memberId: v1UserGroupMemberIdInput,
		}),
	}),
	'groups.removeMember': z.strictObject({
		groupId: segment.describe('The id of the group to add the member for.'),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The id to use for this async operation. Optional, if not provided a random id will be generated.',
				),
			memberId: v1UserGroupMemberIdInput,
		}),
	}),
	'serviceAccounts.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'serviceAccounts.get': z.strictObject({
		serviceAccountId: segment.describe(
			'ID of the service account to retrieve.',
		),
	}),
	'serviceAccounts.create': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe('The ID to use for this async operation - optional.'),
			spec: v1ServiceAccountSpecInput,
		}),
	}),
	'serviceAccounts.update': z.strictObject({
		serviceAccountId: segment.describe(
			'The ID of the service account to update.',
		),
		body: z
			.strictObject({
				asyncOperationId: identifier
					.optional()
					.describe('The ID to use for this async operation - optional.'),
				resourceVersion: z
					.string()
					.describe(
						'The version of the service account for which this update is intended for. The latest version can be found in the GetServiceAccount response.',
					),
				spec: changedCloudServiceAccountsServiceaccountidInput.describe(
					'All of it, as the read shows it, with your edits. It replaces the old one.',
				),
			})
			.refine(
				(body) =>
					Boolean(
						body.spec.access ||
							body.spec.namespaceScopedAccess ||
							body.spec.projectScopedAccess,
					),
				'Without access, the service account loses everything. Send the whole spec from serviceAccounts.get.',
			),
	}),
	'serviceAccounts.remove': z.strictObject({
		serviceAccountId: segment.describe(
			'The ID of the service account to delete;',
		),
		resourceVersion: z
			.string()
			.describe(
				'The version of the service account for which this update is intended for. The latest version can be found in the GetServiceAccount response.',
			),
		asyncOperationId: identifier
			.optional()
			.describe('The ID to use for this async operation - optional.'),
	}),
	'apiKeys.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
		ownerId: identifier
			.optional()
			.describe('Filter api keys by owner id - optional.'),
		ownerType: z
			.enum([
				'OWNER_TYPE_UNSPECIFIED',
				'OWNER_TYPE_USER',
				'OWNER_TYPE_SERVICE_ACCOUNT',
			])
			.optional()
			.describe(
				'Filter api keys by owner type - optional. - OWNER_TYPE_USER: The owner is a user. - OWNER_TYPE_SERVICE_ACCOUNT: The owner is a service account.',
			),
	}),
	'apiKeys.get': z.strictObject({
		keyId: segment.describe('The id of the api key to get.'),
	}),
	'apiKeys.create': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe('The id to use for this async operation - optional.'),
			spec: v1ApiKeySpecInput,
		}),
	}),
	'apiKeys.update': z.strictObject({
		keyId: segment.describe('The id of the api key to update.'),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe('The id to use for this async operation - optional.'),
			resourceVersion: z
				.string()
				.describe(
					'The version of the api key for which this update is intended for. The latest version can be found in the GetApiKey operation response.',
				),
			spec: changedCloudApiKeysKeyidInput.describe(
				'All of it, as the read shows it, with your edits. It replaces the old one.',
			),
		}),
	}),
	'apiKeys.remove': z.strictObject({
		keyId: segment.describe('The id of the api key to delete.'),
		resourceVersion: z
			.string()
			.describe(
				'The version of the api key for which this delete is intended for. The latest version can be found in the GetApiKey operation response.',
			),
		asyncOperationId: identifier
			.optional()
			.describe('The id to use for this async operation - optional.'),
	}),
	'customRoles.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe('The page token if this is continuing from another response.'),
		projectId: identifier
			.optional()
			.describe(
				'Filter to only the custom roles scoped to this project - optional. If unset, only account-scoped custom roles are returned.',
			),
	}),
	'customRoles.get': z.strictObject({
		roleId: segment.describe('The ID of the custom role to retrieve.'),
	}),
	'customRoles.create': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The ID to use for this async operation. Optional, if not provided a random ID will be generated.',
				),
			spec: v1CustomRoleSpecInput,
		}),
	}),
	'customRoles.update': z.strictObject({
		roleId: segment.describe('The ID of the custom role to update.'),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The ID to use for this async operation. Optional, if not provided a random ID will be generated.',
				),
			resourceVersion: z
				.string()
				.describe(
					'The version of the custom role for which this update is intended. The latest version can be found in the GetCustomRole operation response.',
				),
			spec: changedCloudCustomRolesRoleidInput.describe(
				'All of it, as the read shows it, with your edits. It replaces the old one.',
			),
		}),
	}),
	'customRoles.remove': z.strictObject({
		roleId: segment.describe('The ID of the custom role to delete.'),
		resourceVersion: z
			.string()
			.describe(
				'The version of the custom role for which this delete is intended. The latest version can be found in the GetCustomRole operation response.',
			),
		asyncOperationId: identifier
			.optional()
			.describe(
				'The ID to use for this async operation. Optional, if not provided a random ID will be generated.',
			),
	}),
	'projects.list': z.strictObject({
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
		projectIds: z
			.array(z.string())
			.optional()
			.describe('Filter by project IDs - optional.'),
	}),
	'projects.get': z.strictObject({
		projectId: segment.describe('The id of the project to get'),
	}),
	'projects.create': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The id to use for this async operation. Optional, if not provided a random id will be generated.',
				),
			spec: v1ProjectSpecInput,
		}),
	}),
	'projects.update': z.strictObject({
		projectId: segment.describe('The id of the project to update.'),
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe(
					'The id to use for this async operation. Optional, if not provided a random id will be generated.',
				),
			resourceVersion: z
				.string()
				.describe(
					'The version of the project for which this update is intended for. The latest version can be found in the GetProject operation response.',
				),
			spec: changedCloudProjectsProjectidInput.describe(
				'All of it, as the read shows it, with your edits. It replaces the old one.',
			),
		}),
	}),
	'projects.remove': z.strictObject({
		projectId: segment.describe('The id of the project to delete.'),
		resourceVersion: z
			.string()
			.describe(
				'The version of the project for which this delete is intended for. The latest version can be found in the GetProject operation response.',
			),
		asyncOperationId: identifier
			.optional()
			.describe(
				'The id to use for this async operation. Optional, if not provided a random id will be generated.',
			),
	}),
	'projects.listUsers': z.strictObject({
		projectId: segment.describe('The id of the project to get users for.'),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'projects.listServiceAccountAccess': z.strictObject({
		projectId: segment.describe(
			'The id of the project to get service accounts for.',
		),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'projects.listServiceAccounts': z.strictObject({
		projectId: segment.describe(
			'The project to list project scoped service accounts for.',
		),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'projects.listGroups': z.strictObject({
		projectId: segment.describe(
			'The id of the project to get user groups for.',
		),
		pageSize: z
			.number()
			.int()
			.optional()
			.describe(
				'The requested size of the page to retrieve - optional. Cannot exceed 1000. Defaults to 100.',
			),
		pageToken: z
			.string()
			.optional()
			.describe(
				'The page token if this is continuing from another response - optional.',
			),
	}),
	'projects.setUserAccess': z.strictObject({
		projectId: segment.describe('The project to set permissions for.'),
		userId: segment.describe('The id of the user to set permissions for.'),
		body: z
			.strictObject({
				access: z
					.strictObject({
						customRoles: z.array(z.string()).optional(),
						role: z
							.enum([
								'PROJECT_ROLE_ADMIN',
								'PROJECT_ROLE_WRITE',
								'PROJECT_ROLE_READ',
								'PROJECT_ROLE_LIST',
								'PROJECT_ROLE_CONTRIBUTE',
								'PROJECT_ROLE_MEMBER',
								'PROJECT_ROLE_DEVELOPER',
							])
							.optional()
							.describe(
								'- PROJECT_ROLE_ADMIN: Full access to the project, including managing project membership. - PROJECT_ROLE_WRITE: Write access to project resources. - PROJECT_ROLE_READ: Read-only access to project resources. - PROJECT_ROLE_LIST: Access to list resources within the project. - PROJECT_ROLE_CONTRIBUTE: Access to contribute to workflows within the project. - PROJECT_ROLE_MEMBER: Basic membership; grants read-only access to the project.',
							),
					})
					.nullable()
					.describe('null takes the access to this project away.'),
				asyncOperationId: identifier
					.optional()
					.describe('The id to use for this async operation - optional.'),
				resourceVersion: z
					.string()
					.describe(
						'The version of the user for which this update is intended for. The latest version can be found in the GetUser operation response.',
					),
			})
			.refine(
				(body) =>
					body.access === null ||
					Boolean(body.access.role || body.access.customRoles?.length),
				'Give a role or customRoles. To take the access away, send access null.',
			),
	}),
	'projects.setServiceAccountAccess': z.strictObject({
		projectId: segment.describe('The project to set permissions for.'),
		serviceAccountId: segment.describe(
			'The id of the service account to set permissions for.',
		),
		body: z
			.strictObject({
				access: z
					.strictObject({
						customRoles: z.array(z.string()).optional(),
						role: z
							.enum([
								'PROJECT_ROLE_ADMIN',
								'PROJECT_ROLE_WRITE',
								'PROJECT_ROLE_READ',
								'PROJECT_ROLE_LIST',
								'PROJECT_ROLE_CONTRIBUTE',
								'PROJECT_ROLE_MEMBER',
								'PROJECT_ROLE_DEVELOPER',
							])
							.optional()
							.describe(
								'- PROJECT_ROLE_ADMIN: Full access to the project, including managing project membership. - PROJECT_ROLE_WRITE: Write access to project resources. - PROJECT_ROLE_READ: Read-only access to project resources. - PROJECT_ROLE_LIST: Access to list resources within the project. - PROJECT_ROLE_CONTRIBUTE: Access to contribute to workflows within the project. - PROJECT_ROLE_MEMBER: Basic membership; grants read-only access to the project.',
							),
					})
					.nullable()
					.describe('null takes the access to this project away.'),
				asyncOperationId: identifier
					.optional()
					.describe('The id to use for this async operation - optional.'),
				resourceVersion: z
					.string()
					.describe(
						'The version of the service account for which this update is intended for. The latest version can be found in the GetServiceAccount operation response.',
					),
			})
			.refine(
				(body) =>
					body.access === null ||
					Boolean(body.access.role || body.access.customRoles?.length),
				'Give a role or customRoles. To take the access away, send access null.',
			),
	}),
	'projects.setGroupAccess': z.strictObject({
		projectId: segment.describe('The project to set permissions for.'),
		groupId: segment.describe('The id of the group to set permissions for.'),
		body: z
			.strictObject({
				access: z
					.strictObject({
						customRoles: z.array(z.string()).optional(),
						role: z
							.enum([
								'PROJECT_ROLE_ADMIN',
								'PROJECT_ROLE_WRITE',
								'PROJECT_ROLE_READ',
								'PROJECT_ROLE_LIST',
								'PROJECT_ROLE_CONTRIBUTE',
								'PROJECT_ROLE_MEMBER',
								'PROJECT_ROLE_DEVELOPER',
							])
							.optional()
							.describe(
								'- PROJECT_ROLE_ADMIN: Full access to the project, including managing project membership. - PROJECT_ROLE_WRITE: Write access to project resources. - PROJECT_ROLE_READ: Read-only access to project resources. - PROJECT_ROLE_LIST: Access to list resources within the project. - PROJECT_ROLE_CONTRIBUTE: Access to contribute to workflows within the project. - PROJECT_ROLE_MEMBER: Basic membership; grants read-only access to the project.',
							),
					})
					.nullable()
					.describe('null takes the access to this project away.'),
				asyncOperationId: identifier
					.optional()
					.describe('The id to use for this async operation - optional.'),
				resourceVersion: z
					.string()
					.describe(
						'The version of the group for which this update is intended for. The latest version can be found in the GetGroup operation response.',
					),
			})
			.refine(
				(body) =>
					body.access === null ||
					Boolean(body.access.role || body.access.customRoles?.length),
				'Give a role or customRoles. To take the access away, send access null.',
			),
	}),
	'regions.list': z.strictObject({}),
	'regions.get': z.strictObject({
		region: segment.describe('The id of the region to get.'),
	}),
	'operations.get': z.strictObject({
		asyncOperationId: segment.describe('The id of the async operation to get'),
	}),
	'billingReports.create': z.strictObject({
		body: z.strictObject({
			asyncOperationId: identifier
				.optional()
				.describe('Optional, if not provided a random id will be generated.'),
			spec: v1BillingReportSpecInput,
		}),
	}),
	'billingReports.get': z.strictObject({
		billingReportId: segment.describe(
			'The id of the billing report to retrieve.',
		),
	}),
};
export const temporalEndpointOutputSchemas = {
	'account.getIdentity': z.union([
		z.looseObject({ user: v1UserRecord.extend({ id: recordId }) }),
		z.looseObject({
			serviceAccount: v1ServiceAccountRecord.extend({ id: recordId }),
		}),
	]),
	'account.get': z.looseObject({ account: v1AccountRecord.nullish() }),
	'account.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'account.listAuditLogs': z.looseObject({
		logs: z.array(v1LogRecordRecord),
		nextPageToken: z.string().nullish(),
	}),
	'auditSinks.list': z.looseObject({
		nextPageToken: z.string().nullish(),
		sinks: z.array(v1AuditLogSinkRecord),
	}),
	'auditSinks.get': z.looseObject({ sink: v1AuditLogSinkRecord.nullish() }),
	'auditSinks.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'auditSinks.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'auditSinks.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'auditSinks.validate': z.record(z.string(), z.json()),
	'namespaces.list': z.looseObject({
		namespaces: z.array(v1NamespaceRecord),
		nextPageToken: z.string().nullish(),
	}),
	'namespaces.get': z.looseObject({ namespace: v1NamespaceRecord.nullish() }),
	'namespaces.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		namespace: z.string().nullish(),
	}),
	'namespaces.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'namespaces.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'namespaces.getCapacity': z.looseObject({
		capacityInfo: v1NamespaceCapacityInfoRecord.nullish(),
	}),
	'namespaces.updateTags': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'namespaces.renameSearchAttribute': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'namespaces.addRegion': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'namespaces.removeRegion': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'namespaces.failover': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'namespaces.move': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'namespaces.listUsers': z.looseObject({
		nextPageToken: z.string().nullish(),
		users: z.array(v1UserNamespaceAssignmentRecord),
	}),
	'namespaces.listServiceAccounts': z.looseObject({
		nextPageToken: z.string().nullish(),
		serviceAccounts: z.array(v1ServiceAccountNamespaceAssignmentRecord),
	}),
	'namespaces.listGroups': z.looseObject({
		groups: z.array(v1UserGroupNamespaceAssignmentRecord),
		nextPageToken: z.string().nullish(),
	}),
	'namespaces.setUserAccess': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'namespaces.setServiceAccountAccess': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'namespaces.setGroupAccess': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'rateLimits.list': z.looseObject({
		callerRateLimits: z.array(v1CallerRateLimitRecord),
		nextPageToken: z.string().nullish(),
	}),
	'rateLimits.get': z.looseObject({
		callerRateLimit: v1CallerRateLimitRecord.nullish(),
	}),
	'rateLimits.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		callerRateLimitId: anyId.nullish(),
		namespace: z.string().nullish(),
	}),
	'rateLimits.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'rateLimits.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'exportSinks.list': z.looseObject({
		nextPageToken: z.string().nullish(),
		sinks: z.array(v1ExportSinkRecord),
	}),
	'exportSinks.get': z.looseObject({ sink: v1ExportSinkRecord.nullish() }),
	'exportSinks.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'exportSinks.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'exportSinks.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	// Open JSON: the API leaves the shape to the customer or does not document it.
	'exportSinks.validate': z.record(z.string(), z.json()),
	'connectivityRules.list': z.looseObject({
		connectivityRules: z.array(v1ConnectivityRuleRecord),
		nextPageToken: z.string().nullish(),
	}),
	'connectivityRules.get': z.looseObject({
		connectivityRule: v1ConnectivityRuleRecord.nullish(),
	}),
	'connectivityRules.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		connectivityRuleId: anyId.nullish(),
	}),
	'connectivityRules.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'nexusEndpoints.list': z.looseObject({
		endpoints: z.array(v1EndpointRecord),
		nextPageToken: z.string().nullish(),
	}),
	'nexusEndpoints.get': z.looseObject({ endpoint: v1EndpointRecord.nullish() }),
	'nexusEndpoints.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		endpointId: anyId.nullish(),
	}),
	'nexusEndpoints.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'nexusEndpoints.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'nexusEndpoints.move': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'users.list': z.looseObject({
		nextPageToken: z.string().nullish(),
		users: z.array(v1UserRecord),
	}),
	'users.get': z.looseObject({ user: v1UserRecord.nullish() }),
	'users.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		userId: anyId.nullish(),
	}),
	'users.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'users.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'groups.list': z.looseObject({
		groups: z.array(v1UserGroupRecord),
		nextPageToken: z.string().nullish(),
	}),
	'groups.get': z.looseObject({ group: v1UserGroupRecord.nullish() }),
	'groups.listMembers': z.looseObject({
		members: z.array(v1UserGroupMemberRecord),
		nextPageToken: z.string().nullish(),
	}),
	'groups.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		groupId: anyId.nullish(),
	}),
	'groups.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'groups.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'groups.addMember': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'groups.removeMember': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'serviceAccounts.list': z.looseObject({
		nextPageToken: z.string().nullish(),
		serviceAccount: z.array(v1ServiceAccountRecord),
	}),
	'serviceAccounts.get': z.looseObject({
		serviceAccount: v1ServiceAccountRecord.nullish(),
	}),
	'serviceAccounts.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		serviceAccountId: anyId.nullish(),
	}),
	'serviceAccounts.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'serviceAccounts.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'apiKeys.list': z.looseObject({
		apiKeys: z.array(v1ApiKeyRecord),
		nextPageToken: z.string().nullish(),
	}),
	'apiKeys.get': z.looseObject({ apiKey: v1ApiKeyRecord.nullish() }),
	'apiKeys.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		keyId: anyId.nullish(),
		token: z.string().nullish(),
	}),
	'apiKeys.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'apiKeys.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'customRoles.list': z.looseObject({
		customRoles: z.array(v1CustomRoleRecord),
		nextPageToken: z.string().nullish(),
	}),
	'customRoles.get': z.looseObject({
		customRole: v1CustomRoleRecord.nullish(),
	}),
	'customRoles.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		roleId: anyId.nullish(),
	}),
	'customRoles.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'customRoles.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'projects.list': z.looseObject({
		nextPageToken: z.string().nullish(),
		projects: z.array(v1ProjectRecord),
	}),
	'projects.get': z.looseObject({ project: v1ProjectRecord.nullish() }),
	'projects.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		projectId: anyId.nullish(),
	}),
	'projects.update': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'projects.remove': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'projects.listUsers': z.looseObject({
		nextPageToken: z.string().nullish(),
		users: z.array(v1UserProjectAssignmentRecord),
	}),
	'projects.listServiceAccountAccess': z.looseObject({
		nextPageToken: z.string().nullish(),
		serviceAccounts: z.array(v1ServiceAccountProjectAssignmentRecord),
	}),
	'projects.listServiceAccounts': z.looseObject({
		nextPageToken: z.string().nullish(),
		serviceAccounts: z.array(v1ServiceAccountRecord),
	}),
	'projects.listGroups': z.looseObject({
		groups: z.array(v1UserGroupProjectAssignmentRecord),
		nextPageToken: z.string().nullish(),
	}),
	'projects.setUserAccess': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'projects.setServiceAccountAccess': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'projects.setGroupAccess': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'regions.list': z.looseObject({ regions: z.array(v1RegionRecord) }),
	'regions.get': z.looseObject({ region: v1RegionRecord.nullish() }),
	'operations.get': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
	}),
	'billingReports.create': z.looseObject({
		asyncOperation: v1AsyncOperationRecord.nullish(),
		billingReportId: anyId.nullish(),
	}),
	'billingReports.get': z.looseObject({
		billingReport: v1BillingReportRecord.nullish(),
	}),
};
