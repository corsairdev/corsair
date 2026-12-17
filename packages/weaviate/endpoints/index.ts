import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { WeaviateContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		WeaviateContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid Weaviate input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected Weaviate response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const segment = z
	.string()
	.min(1)
	.refine((v) => !['.', '..'].includes(v) && !/[\/\\\x00-\x1f]/.test(v));

const requestReplicationReplicateReplicaRequest = z.strictObject({
	sourceNode: z.string(),
	targetNode: z.string(),
	collection: z.string(),
	shard: z.string(),
	type: z.enum(['COPY', 'MOVE']).optional(),
});
const requestReplicationReplicateForceDeleteRequest = z.strictObject({
	id: z.string().optional(),
	collection: z.string().optional(),
	shard: z.string().optional(),
	node: z.string().optional(),
	dryRun: z.boolean().optional(),
});
const responseReplicationReplicateDetailsReplicaStatusError = z.looseObject({
	whenErroredUnixMs: z.int().nullish(),
	message: z.string().nullish(),
});
const responseReplicationReplicateDetailsReplicaStatus = z.looseObject({
	state: z
		.enum([
			'REGISTERED',
			'HYDRATING',
			'FINALIZING',
			'INTEGRATING',
			'DEHYDRATING',
			'READY',
			'CANCELLED',
		])
		.nullish(),
	whenStartedUnixMs: z.int().nullish(),
	errors: z
		.array(responseReplicationReplicateDetailsReplicaStatusError)
		.nullish(),
});
const responseReplicationReplicateDetailsReplicaResponse = z.looseObject({
	id: z.string(),
	shard: z.string(),
	collection: z.string(),
	sourceNode: z.string(),
	targetNode: z.string(),
	type: z.enum(['COPY', 'MOVE']),
	uncancelable: z.boolean().nullish(),
	scheduledForCancel: z.boolean().nullish(),
	scheduledForDelete: z.boolean().nullish(),
	status: responseReplicationReplicateDetailsReplicaStatus,
	statusHistory: z
		.array(responseReplicationReplicateDetailsReplicaStatus)
		.nullish(),
	whenStartedUnixMs: z.int().nullish(),
});
const responseReplicationShardReplicas = z.looseObject({
	shard: z.string().nullish(),
	replicas: z.array(z.string()).nullish(),
});
const responseReplicationShardingState = z.looseObject({
	collection: z.string().nullish(),
	shards: z.array(responseReplicationShardReplicas).nullish(),
});
const requestReplicationScalePlan = z.strictObject({
	planId: z.string(),
	collection: z.string(),
	shardScaleActions: z.record(
		z.string(),
		z.strictObject({
			removeNodes: z.array(z.string()).optional(),
			addNodes: z.record(z.string(), z.string().nullable()).optional(),
		}),
	),
});
const requestReplicationRebalanceRequest = z.strictObject({
	sourceNodes: z.array(z.string()).optional(),
	targetNodes: z.array(z.string()).optional(),
	collections: z.array(z.string()).optional(),
});
const responsePermission = z.looseObject({
	backups: z.looseObject({ collection: z.string().nullish() }).nullish(),
	data: z
		.looseObject({
			collection: z.string().nullish(),
			tenant: z.string().nullish(),
			object: z.string().nullish(),
		})
		.nullish(),
	nodes: z
		.looseObject({
			verbosity: z.enum(['verbose', 'minimal']).nullish(),
			collection: z.string().nullish(),
		})
		.nullish(),
	users: z.looseObject({ users: z.string().nullish() }).nullish(),
	groups: z
		.looseObject({
			group: z.string().nullish(),
			groupType: z.enum(['oidc']).nullish(),
		})
		.nullish(),
	tenants: z
		.looseObject({
			collection: z.string().nullish(),
			tenant: z.string().nullish(),
		})
		.nullish(),
	roles: z
		.looseObject({
			role: z.string().nullish(),
			scope: z.enum(['all', 'match']).nullish(),
		})
		.nullish(),
	collections: z.looseObject({ collection: z.string().nullish() }).nullish(),
	replicate: z
		.looseObject({
			collection: z.string().nullish(),
			shard: z.string().nullish(),
		})
		.nullish(),
	aliases: z
		.looseObject({
			collection: z.string().nullish(),
			alias: z.string().nullish(),
		})
		.nullish(),
	namespaces: z.looseObject({ namespace: z.string().nullish() }).nullish(),
	action: z.enum([
		'manage_backups',
		'read_backups',
		'read_cluster',
		'create_data',
		'read_data',
		'update_data',
		'delete_data',
		'read_nodes',
		'create_roles',
		'read_roles',
		'update_roles',
		'delete_roles',
		'create_collections',
		'read_collections',
		'update_collections',
		'delete_collections',
		'assign_and_revoke_users',
		'create_users',
		'read_users',
		'update_users',
		'delete_users',
		'create_tenants',
		'read_tenants',
		'update_tenants',
		'delete_tenants',
		'create_replicate',
		'read_replicate',
		'update_replicate',
		'delete_replicate',
		'create_aliases',
		'read_aliases',
		'update_aliases',
		'delete_aliases',
		'assign_and_revoke_groups',
		'read_groups',
		'create_mcp',
		'read_mcp',
		'update_mcp',
		'manage_namespaces',
	]),
});
const responseRole = z.looseObject({
	name: z.string(),
	permissions: z.array(responsePermission),
});
const responseDBUserInfo = z.looseObject({
	roles: z.array(z.string()),
	userId: z.string(),
	dbUserType: z.enum(['db_user', 'db_env_user']),
	active: z.boolean(),
	createdAt: z.string().nullable().nullish(),
	apiKeyFirstLetters: z.string().nullable().nullish(),
	lastUsedAt: z.string().nullable().nullish(),
	expiresAt: z.string().nullish(),
	namespace: z.string().nullish(),
});
const requestPermission = z.strictObject({
	backups: z.strictObject({ collection: z.string().optional() }).optional(),
	data: z
		.strictObject({
			collection: z.string().optional(),
			tenant: z.string().optional(),
			object: z.string().optional(),
		})
		.optional(),
	nodes: z
		.strictObject({
			verbosity: z.enum(['verbose', 'minimal']).optional(),
			collection: z.string().optional(),
		})
		.optional(),
	users: z.strictObject({ users: z.string().optional() }).optional(),
	groups: z
		.strictObject({
			group: z.string().optional(),
			groupType: z.enum(['oidc']).optional(),
		})
		.optional(),
	tenants: z
		.strictObject({
			collection: z.string().optional(),
			tenant: z.string().optional(),
		})
		.optional(),
	roles: z
		.strictObject({
			role: z.string().optional(),
			scope: z.enum(['all', 'match']).optional(),
		})
		.optional(),
	collections: z.strictObject({ collection: z.string().optional() }).optional(),
	replicate: z
		.strictObject({
			collection: z.string().optional(),
			shard: z.string().optional(),
		})
		.optional(),
	aliases: z
		.strictObject({
			collection: z.string().optional(),
			alias: z.string().optional(),
		})
		.optional(),
	namespaces: z.strictObject({ namespace: z.string().optional() }).optional(),
	action: z.enum([
		'manage_backups',
		'read_backups',
		'read_cluster',
		'create_data',
		'read_data',
		'update_data',
		'delete_data',
		'read_nodes',
		'create_roles',
		'read_roles',
		'update_roles',
		'delete_roles',
		'create_collections',
		'read_collections',
		'update_collections',
		'delete_collections',
		'assign_and_revoke_users',
		'create_users',
		'read_users',
		'update_users',
		'delete_users',
		'create_tenants',
		'read_tenants',
		'update_tenants',
		'delete_tenants',
		'create_replicate',
		'read_replicate',
		'update_replicate',
		'delete_replicate',
		'create_aliases',
		'read_aliases',
		'update_aliases',
		'delete_aliases',
		'assign_and_revoke_groups',
		'read_groups',
		'create_mcp',
		'read_mcp',
		'update_mcp',
		'manage_namespaces',
	]),
});
const requestRole = z.strictObject({
	name: z.string(),
	permissions: z.array(requestPermission),
});
const responseObject = z.looseObject({
	class: z.string().nullish(),
	vectorWeights: z.record(z.string(), z.json()).nullish(),
	properties: z.record(z.string(), z.json()).nullish(),
	id: z.string().nullish(),
	creationTimeUnix: z.int().nullish(),
	lastUpdateTimeUnix: z.int().nullish(),
	vector: z.array(z.number()).nullish(),
	vectors: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
	tenant: z.string().nullish(),
	additional: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
});
const responseDeprecation = z.looseObject({
	id: z.string().nullish(),
	status: z.string().nullish(),
	apiType: z.string().nullish(),
	msg: z.string().nullish(),
	mitigation: z.string().nullish(),
	sinceVersion: z.string().nullish(),
	plannedRemovalVersion: z.string().nullish(),
	removedIn: z.string().nullish(),
	removedTime: z.string().nullish(),
	sinceTime: z.string().nullish(),
	locations: z.array(z.string()).nullish(),
});
const requestObject = z.strictObject({
	class: z.string().optional(),
	vectorWeights: z.record(z.string(), z.json()).optional(),
	properties: z.record(z.string(), z.json()).optional(),
	id: z.string().optional(),
	creationTimeUnix: z.int().optional(),
	lastUpdateTimeUnix: z.int().optional(),
	vector: z.array(z.number()).optional(),
	vectors: z.record(z.string(), z.record(z.string(), z.json())).optional(),
	tenant: z.string().optional(),
	additional: z.record(z.string(), z.record(z.string(), z.json())).optional(),
});
const requestReferenceMetaClassification = z.strictObject({
	overallCount: z.number().optional(),
	winningCount: z.number().optional(),
	losingCount: z.number().optional(),
	closestOverallDistance: z.number().optional(),
	winningDistance: z.number().optional(),
	meanWinningDistance: z.number().optional(),
	closestWinningDistance: z.number().optional(),
	closestLosingDistance: z.number().optional(),
	losingDistance: z.number().optional(),
	meanLosingDistance: z.number().optional(),
});
const requestSingleRef = z.strictObject({
	class: z.string().optional(),
	schema: z.record(z.string(), z.json()).optional(),
	beacon: z.string(),
	href: z.string().optional(),
	classification: requestReferenceMetaClassification.optional(),
});
const responseErrorResponse = z.looseObject({
	error: z.array(z.looseObject({ message: z.string().nullish() })).nullish(),
});
const responseObjectsGetResponse = z.looseObject({
	class: z.string().nullish(),
	vectorWeights: z.record(z.string(), z.json()).nullish(),
	properties: z.record(z.string(), z.json()).nullish(),
	id: z.string().nullish(),
	creationTimeUnix: z.int().nullish(),
	lastUpdateTimeUnix: z.int().nullish(),
	vector: z.array(z.number()).nullish(),
	vectors: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
	tenant: z.string().nullish(),
	additional: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
	deprecations: z.array(responseDeprecation).nullish(),
	result: z
		.looseObject({
			status: z.enum(['SUCCESS', 'FAILED']).nullish(),
			errors: responseErrorResponse.nullish(),
		})
		.nullish(),
});
const requestWhereFilter = z.strictObject({
	operands: z.json().optional(),
	operator: z.json().optional(),
	path: z.json().optional(),
	valueInt: z.json().optional(),
	valueNumber: z.json().optional(),
	valueBoolean: z.json().optional(),
	valueString: z.json().optional(),
	valueText: z.json().optional(),
	valueDate: z.json().optional(),
	valueIntArray: z.json().optional(),
	valueNumberArray: z.json().optional(),
	valueBooleanArray: z.json().optional(),
	valueStringArray: z.json().optional(),
	valueTextArray: z.json().optional(),
	valueDateArray: z.json().optional(),
	valueGeoRange: z.json().optional(),
});
const requestGeoCoordinates = z.strictObject({
	latitude: z.json().optional(),
	longitude: z.json().optional(),
});
const requestWhereFilterGeoRange = z.strictObject({
	geoCoordinates: requestGeoCoordinates.optional(),
	distance: z.strictObject({ max: z.json().optional() }).optional(),
});
const requestBatchDelete = z.strictObject({
	match: z.strictObject({
		class: z.string().optional(),
		where: requestWhereFilter.optional(),
	}),
	output: z.string().optional(),
	deletionTimeUnixMilli: z.int().optional(),
	dryRun: z.boolean().optional(),
});
const responseWhereFilter = z.looseObject({
	operands: z.json().nullish(),
	operator: z.json().nullish(),
	path: z.json().nullish(),
	valueInt: z.json().nullish(),
	valueNumber: z.json().nullish(),
	valueBoolean: z.json().nullish(),
	valueString: z.json().nullish(),
	valueText: z.json().nullish(),
	valueDate: z.json().nullish(),
	valueIntArray: z.json().nullish(),
	valueNumberArray: z.json().nullish(),
	valueBooleanArray: z.json().nullish(),
	valueStringArray: z.json().nullish(),
	valueTextArray: z.json().nullish(),
	valueDateArray: z.json().nullish(),
	valueGeoRange: z.json().nullish(),
});
const responseGeoCoordinates = z.looseObject({
	latitude: z.json().nullish(),
	longitude: z.json().nullish(),
});
const responseWhereFilterGeoRange = z.looseObject({
	geoCoordinates: responseGeoCoordinates.nullish(),
	distance: z.looseObject({ max: z.json().nullish() }).nullish(),
});
const requestBatchReference = z.strictObject({
	from: z.string().optional(),
	to: z.string().optional(),
	tenant: z.string().optional(),
});
const responseBatchReferenceResponse = z.looseObject({
	from: z.string().nullish(),
	to: z.string().nullish(),
	tenant: z.string().nullish(),
	result: z
		.looseObject({
			status: z.enum(['SUCCESS', 'FAILED']).nullish(),
			errors: responseErrorResponse.nullish(),
		})
		.nullish(),
});
const requestGraphQLQuery = z.strictObject({
	operationName: z.string().optional(),
	query: z.string(),
	variables: z.record(z.string(), z.json()).optional(),
});
const responseGraphQLError = z.looseObject({
	locations: z
		.array(
			z.looseObject({ column: z.int().nullish(), line: z.int().nullish() }),
		)
		.nullish(),
	message: z.string().nullish(),
	path: z.array(z.string()).nullish(),
});
const responseGraphQLResponse = z.looseObject({
	data: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
	errors: z.array(responseGraphQLError).nullish(),
});
const responseMetaLicense = z.looseObject({
	edition: z.string().nullish(),
	documentationHref: z.string().nullish(),
	status: z.string().nullish(),
	licenseId: z.string().nullish(),
	expiresAt: z.string().nullish(),
	lastCheckedAt: z.string().nullish(),
	gracePeriodEndsAt: z.string().nullish(),
	enforcing: z.boolean().nullish(),
	clusterMismatch: z.boolean().nullish(),
});
const requestTextAnalyzerConfig = z.strictObject({
	asciiFold: z.boolean().optional(),
	asciiFoldIgnore: z.array(z.string()).optional(),
	stopwordPreset: z.string().optional(),
});
const requestStopwordConfig = z.strictObject({
	preset: z.string().optional(),
	additions: z.array(z.string()).optional(),
	removals: z.array(z.string()).optional(),
});
const requestTokenizeRequest = z.strictObject({
	text: z.string(),
	tokenization: z.enum([
		'word',
		'lowercase',
		'whitespace',
		'field',
		'trigram',
		'gse',
		'kagome_kr',
		'kagome_ja',
		'gse_ch',
	]),
	analyzerConfig: requestTextAnalyzerConfig.optional(),
	stopwords: requestStopwordConfig.optional(),
	stopwordPresets: z.record(z.string(), z.array(z.string())).optional(),
});
const responseVectorConfig = z.looseObject({
	vectorizer: z.record(z.string(), z.json()).nullish(),
	vectorIndexType: z.string().nullish(),
	vectorIndexConfig: z.record(z.string(), z.json()).nullish(),
});
const responseReplicationAsyncConfig = z.looseObject({
	hashtreeHeight: z.int().nullish(),
	frequency: z.int().nullish(),
	frequencyWhilePropagating: z.int().nullish(),
	loggingFrequency: z.int().nullish(),
	diffBatchSize: z.int().nullish(),
	diffPerNodeTimeout: z.int().nullish(),
	prePropagationTimeout: z.int().nullish(),
	propagationTimeout: z.int().nullish(),
	propagationLimit: z.int().nullish(),
	propagationDelay: z.int().nullish(),
	propagationConcurrency: z.int().nullish(),
	propagationBatchSize: z.int().nullish(),
});
const responseReplicationConfig = z.looseObject({
	factor: z.int().nullish(),
	asyncConfig: responseReplicationAsyncConfig.nullish(),
	deletionStrategy: z
		.enum(['NoAutomatedResolution', 'DeleteOnConflict', 'TimeBasedResolution'])
		.nullish(),
});
const responseBM25Config = z.looseObject({
	k1: z.number().nullish(),
	b: z.number().nullish(),
});
const responseStopwordConfig = z.looseObject({
	preset: z.string().nullish(),
	additions: z.array(z.string()).nullish(),
	removals: z.array(z.string()).nullish(),
});
const responseTokenizerUserDictConfig = z.looseObject({
	tokenizer: z.string().nullish(),
	replacements: z.array(z.json()).nullish(),
});
const responseInvertedIndexConfig = z.looseObject({
	cleanupIntervalSeconds: z.number().nullish(),
	bm25: responseBM25Config.nullish(),
	stopwords: responseStopwordConfig.nullish(),
	indexTimestamps: z.boolean().nullish(),
	indexNullState: z.boolean().nullish(),
	indexPropertyLength: z.boolean().nullish(),
	usingBlockMaxWAND: z.boolean().nullish(),
	tokenizerUserDict: z.array(responseTokenizerUserDictConfig).nullish(),
	stopwordPresets: z.record(z.string(), z.array(z.string())).nullish(),
});
const responseMultiTenancyConfig = z.looseObject({
	enabled: z.boolean().nullish(),
	autoTenantCreation: z.boolean().nullish(),
	autoTenantActivation: z.boolean().nullish(),
});
const responseObjectTtlConfig = z.looseObject({
	enabled: z.boolean().nullish(),
	defaultTtl: z.int().nullish(),
	deleteOn: z.string().nullish(),
	filterExpiredObjects: z.boolean().nullish(),
});
const responseNestedProperty = z.looseObject({
	dataType: z.json().nullish(),
	description: z.json().nullish(),
	name: z.json().nullish(),
	indexFilterable: z.json().nullish(),
	indexSearchable: z.json().nullish(),
	indexRangeFilters: z.json().nullish(),
	tokenization: z.json().nullish(),
	nestedProperties: z.json().nullish(),
	textAnalyzer: z.json().nullish(),
});
const responseTextAnalyzerConfig = z.looseObject({
	asciiFold: z.boolean().nullish(),
	asciiFoldIgnore: z.array(z.json()).nullish(),
	stopwordPreset: z.string().nullish(),
});
const responseProperty = z.looseObject({
	dataType: z.array(z.string()).nullish(),
	description: z.string().nullish(),
	moduleConfig: z.record(z.string(), z.json()).nullish(),
	name: z.string(),
	indexInverted: z.boolean().nullish(),
	bucketGeneration: z.int().nullish(),
	searchableBlockmax: z.boolean().nullish(),
	indexFilterable: z.boolean().nullish(),
	indexSearchable: z.boolean().nullish(),
	indexRangeFilters: z.boolean().nullish(),
	tokenization: z
		.enum([
			'word',
			'lowercase',
			'whitespace',
			'field',
			'trigram',
			'gse',
			'kagome_kr',
			'kagome_ja',
			'gse_ch',
		])
		.nullish(),
	nestedProperties: z.array(responseNestedProperty).nullish(),
	disableDuplicatedReferences: z.boolean().nullish(),
	textAnalyzer: responseTextAnalyzerConfig.nullish(),
});
const responseClass = z.looseObject({
	class: z.string(),
	vectorConfig: z.record(z.string(), responseVectorConfig).nullish(),
	vectorIndexType: z.string().nullish(),
	vectorIndexConfig: z.record(z.string(), z.json()).nullish(),
	shardingConfig: z.record(z.string(), z.json()).nullish(),
	replicationConfig: responseReplicationConfig.nullish(),
	invertedIndexConfig: responseInvertedIndexConfig.nullish(),
	multiTenancyConfig: responseMultiTenancyConfig.nullish(),
	objectTtlConfig: responseObjectTtlConfig.nullish(),
	vectorizer: z.string().nullish(),
	moduleConfig: z.record(z.string(), z.json()).nullish(),
	description: z.string().nullish(),
	properties: z.array(responseProperty).nullish(),
});
const requestVectorConfig = z.strictObject({
	vectorizer: z.record(z.string(), z.json()).optional(),
	vectorIndexType: z.string().optional(),
	vectorIndexConfig: z.record(z.string(), z.json()).optional(),
});
const requestReplicationAsyncConfig = z.strictObject({
	hashtreeHeight: z.int().optional(),
	frequency: z.int().optional(),
	frequencyWhilePropagating: z.int().optional(),
	loggingFrequency: z.int().optional(),
	diffBatchSize: z.int().optional(),
	diffPerNodeTimeout: z.int().optional(),
	prePropagationTimeout: z.int().optional(),
	propagationTimeout: z.int().optional(),
	propagationLimit: z.int().optional(),
	propagationDelay: z.int().optional(),
	propagationConcurrency: z.int().optional(),
	propagationBatchSize: z.int().optional(),
});
const requestReplicationConfig = z.strictObject({
	factor: z.int().optional(),
	asyncConfig: requestReplicationAsyncConfig.optional(),
	deletionStrategy: z
		.enum(['NoAutomatedResolution', 'DeleteOnConflict', 'TimeBasedResolution'])
		.optional(),
});
const requestBM25Config = z.strictObject({
	k1: z.number().optional(),
	b: z.number().optional(),
});
const requestTokenizerUserDictConfig = z.strictObject({
	tokenizer: z.string().optional(),
	replacements: z
		.array(z.strictObject({ source: z.string(), target: z.string() }))
		.optional(),
});
const requestInvertedIndexConfig = z.strictObject({
	cleanupIntervalSeconds: z.number().optional(),
	bm25: requestBM25Config.optional(),
	stopwords: requestStopwordConfig.optional(),
	indexTimestamps: z.boolean().optional(),
	indexNullState: z.boolean().optional(),
	indexPropertyLength: z.boolean().optional(),
	usingBlockMaxWAND: z.boolean().optional(),
	tokenizerUserDict: z.array(requestTokenizerUserDictConfig).optional(),
	stopwordPresets: z.record(z.string(), z.array(z.string())).optional(),
});
const requestMultiTenancyConfig = z.strictObject({
	enabled: z.boolean().optional(),
	autoTenantCreation: z.boolean().optional(),
	autoTenantActivation: z.boolean().optional(),
});
const requestObjectTtlConfig = z.strictObject({
	enabled: z.boolean().optional(),
	defaultTtl: z.int().optional(),
	deleteOn: z.string().optional(),
	filterExpiredObjects: z.boolean().optional(),
});
const requestNestedProperty = z.strictObject({
	dataType: z.json().optional(),
	description: z.json().optional(),
	name: z.json().optional(),
	indexFilterable: z.json().optional(),
	indexSearchable: z.json().optional(),
	indexRangeFilters: z.json().optional(),
	tokenization: z.json().optional(),
	nestedProperties: z.json().optional(),
	textAnalyzer: z.json().optional(),
});
const requestProperty = z.strictObject({
	dataType: z.array(z.string()).optional(),
	description: z.string().optional(),
	moduleConfig: z.record(z.string(), z.json()).optional(),
	name: z.string(),
	indexInverted: z.boolean().optional(),
	bucketGeneration: z.int().optional(),
	searchableBlockmax: z.boolean().optional(),
	indexFilterable: z.boolean().optional(),
	indexSearchable: z.boolean().optional(),
	indexRangeFilters: z.boolean().optional(),
	tokenization: z
		.enum([
			'word',
			'lowercase',
			'whitespace',
			'field',
			'trigram',
			'gse',
			'kagome_kr',
			'kagome_ja',
			'gse_ch',
		])
		.optional(),
	nestedProperties: z.array(requestNestedProperty).optional(),
	disableDuplicatedReferences: z.boolean().optional(),
	textAnalyzer: requestTextAnalyzerConfig.optional(),
});
const requestClass = z.strictObject({
	class: z.string(),
	vectorConfig: z.record(z.string(), requestVectorConfig).optional(),
	vectorIndexType: z.string().optional(),
	vectorIndexConfig: z.record(z.string(), z.json()).optional(),
	shardingConfig: z.record(z.string(), z.json()).optional(),
	replicationConfig: requestReplicationConfig.optional(),
	invertedIndexConfig: requestInvertedIndexConfig.optional(),
	multiTenancyConfig: requestMultiTenancyConfig.optional(),
	objectTtlConfig: requestObjectTtlConfig.optional(),
	vectorizer: z.string().optional(),
	moduleConfig: z.record(z.string(), z.json()).optional(),
	description: z.string().optional(),
	properties: z.array(requestProperty).optional(),
});
const responseIndexStatus = z.looseObject({
	type: z.enum(['filterable', 'searchable', 'rangeFilters']).nullish(),
	status: z
		.enum(['ready', 'indexing', 'pending', 'failed', 'cancelled', 'partial'])
		.nullish(),
	progress: z.number().nullish(),
	migratedTenants: z.int().nullish(),
	totalTenants: z.int().nullish(),
	taskId: z.string().nullish(),
	tokenization: z.string().nullish(),
	targetTokenization: z.string().nullish(),
	algorithm: z.enum(['wand', 'blockmax']).nullish(),
	targetAlgorithm: z.enum(['wand', 'blockmax']).nullish(),
});
const responsePropertyIndexStatus = z.looseObject({
	name: z.string().nullish(),
	dataType: z.string().nullish(),
	description: z.string().nullish(),
	indexes: z.array(responseIndexStatus).nullish(),
});
const requestIndexUpsertRequest = z.strictObject({
	tokenization: z.string().optional(),
	algorithm: z.string().optional(),
});
const responseShardStatusGetResponse = z.looseObject({
	name: z.string().nullish(),
	status: z.string().nullish(),
	per_node_status: z.record(z.string(), z.string()).nullish(),
	vectorQueueSize: z.int().nullish(),
});
const requestTenant = z.strictObject({
	name: z.string(),
	activityStatus: z
		.enum([
			'ACTIVE',
			'INACTIVE',
			'OFFLOADED',
			'OFFLOADING',
			'ONLOADING',
			'HOT',
			'COLD',
			'FROZEN',
			'FREEZING',
			'UNFREEZING',
		])
		.optional(),
});
const responseTenant = z.looseObject({
	name: z.string(),
	activityStatus: z
		.enum([
			'ACTIVE',
			'INACTIVE',
			'OFFLOADED',
			'OFFLOADING',
			'ONLOADING',
			'HOT',
			'COLD',
			'FROZEN',
			'FREEZING',
			'UNFREEZING',
		])
		.nullish(),
});
const responseAlias = z.looseObject({
	alias: z.string().nullish(),
	class: z.string().nullish(),
});
const requestAlias = z.strictObject({
	alias: z.string().optional(),
	class: z.string().optional(),
});
const responseNamespace = z.looseObject({
	name: z.string().nullish(),
	home_nodes: z.array(z.string()).nullish(),
	home_node: z.string().nullish(),
	state: z.enum(['active', 'suspended', 'resuming', 'deleting']).nullish(),
});
const requestNamespaceCreateRequest = z.strictObject({
	home_nodes: z.array(z.string()).optional(),
	home_node: z.string().optional(),
});
const requestNamespaceUpdateRequest = z.strictObject({
	home_nodes: z.array(z.string()).optional(),
	home_node: z.string().optional(),
});
const requestBackupConfig = z.strictObject({
	Endpoint: z.string().optional(),
	Bucket: z.string().optional(),
	Path: z.string().optional(),
	CPUPercentage: z.int().optional(),
	ChunkSize: z.int().optional(),
	CompressionLevel: z
		.enum([
			'DefaultCompression',
			'BestSpeed',
			'BestCompression',
			'ZstdDefaultCompression',
			'ZstdBestSpeed',
			'ZstdBestCompression',
			'NoCompression',
		])
		.optional(),
	dedupeReplicas: z.boolean().optional(),
	dedupeConvergenceTimeoutSeconds: z.int().optional(),
});
const requestBackupCreateRequest = z.strictObject({
	id: z.string().optional(),
	config: requestBackupConfig.optional(),
	include: z.array(z.string()).optional(),
	exclude: z.array(z.string()).optional(),
	includeUsers: z.array(z.string()).optional(),
	includeRoles: z.array(z.string()).optional(),
	incremental_base_backup_id: z.string().optional(),
});
const responseBackupListResponse = z.array(
	z.looseObject({
		id: z.string().nullish(),
		classes: z.array(z.string()).nullish(),
		status: z
			.enum([
				'STARTED',
				'TRANSFERRING',
				'TRANSFERRED',
				'FINALIZING',
				'SUCCESS',
				'FAILED',
				'CANCELLING',
				'CANCELED',
			])
			.nullish(),
		startedAt: z.string().nullish(),
		completedAt: z.string().nullish(),
		size: z.number().nullish(),
		incremental_base_backup_id: z.string().nullish(),
	}),
);
const requestRestoreConfig = z.strictObject({
	Endpoint: z.string().optional(),
	Bucket: z.string().optional(),
	Path: z.string().optional(),
	CPUPercentage: z.int().optional(),
	rolesOptions: z.enum(['noRestore', 'all']).optional(),
	usersOptions: z.enum(['noRestore', 'all']).optional(),
});
const requestBackupRestoreRequest = z.strictObject({
	config: requestRestoreConfig.optional(),
	include: z.array(z.string()).optional(),
	exclude: z.array(z.string()).optional(),
	node_mapping: z.record(z.string(), z.string()).optional(),
	overwriteAlias: z.boolean().optional(),
});
const requestExportCreateRequest = z.strictObject({
	id: z.string(),
	file_format: z.enum(['parquet']),
	include: z.array(z.string()).optional(),
	exclude: z.array(z.string()).optional(),
});
const responseShardProgress = z.looseObject({
	status: z.enum(['TRANSFERRING', 'SUCCESS', 'FAILED', 'SKIPPED']).nullish(),
	objectsExported: z.int().nullish(),
	error: z.string().nullish(),
	skipReason: z.string().nullish(),
});
const responseRaftStatistics = z.looseObject({
	appliedIndex: z.string().nullish(),
	commitIndex: z.string().nullish(),
	fsmPending: z.string().nullish(),
	lastContact: z.string().nullish(),
	lastLogIndex: z.string().nullish(),
	lastLogTerm: z.string().nullish(),
	lastSnapshotIndex: z.string().nullish(),
	lastSnapshotTerm: z.string().nullish(),
	latestConfiguration: z.record(z.string(), z.json()).nullish(),
	latestConfigurationIndex: z.string().nullish(),
	numPeers: z.string().nullish(),
	protocolVersion: z.string().nullish(),
	protocolVersionMax: z.string().nullish(),
	protocolVersionMin: z.string().nullish(),
	snapshotVersionMax: z.string().nullish(),
	snapshotVersionMin: z.string().nullish(),
	state: z.string().nullish(),
	term: z.string().nullish(),
});
const responseStatistics = z.looseObject({
	name: z.string().nullish(),
	status: z.enum(['HEALTHY', 'UNHEALTHY', 'UNAVAILABLE', 'TIMEOUT']).nullish(),
	bootstrapped: z.boolean().nullish(),
	dbLoaded: z.boolean().nullish(),
	initialLastAppliedIndex: z.number().nullish(),
	lastAppliedIndex: z.number().nullish(),
	isVoter: z.boolean().nullish(),
	leaderId: z.record(z.string(), z.json()).nullish(),
	leaderAddress: z.record(z.string(), z.json()).nullish(),
	open: z.boolean().nullish(),
	ready: z.boolean().nullish(),
	candidates: z.record(z.string(), z.json()).nullish(),
	raft: responseRaftStatistics.nullish(),
});
const responseNodeStats = z.looseObject({
	shardCount: z.number().nullish(),
	objectCount: z.number().nullish(),
});
const responseBatchStats = z.looseObject({
	queueLength: z.number().nullish(),
	ratePerSecond: z.number().nullish(),
});
const responseAsyncReplicationStatus = z.looseObject({
	objectsPropagated: z.json().nullish(),
	startDiffTimeUnixMillis: z.json().nullish(),
	targetNode: z.json().nullish(),
});
const responseNodeShardStatus = z.looseObject({
	name: z.string().nullish(),
	class: z.string().nullish(),
	objectCount: z.number().nullish(),
	vectorIndexingStatus: z.string().nullish(),
	compressed: z.boolean().nullish(),
	vectorQueueLength: z.number().nullish(),
	loaded: z.boolean().nullish(),
	asyncReplicationStatus: z.array(responseAsyncReplicationStatus).nullish(),
	numberOfReplicas: z.int().nullable().nullish(),
	replicationFactor: z.int().nullable().nullish(),
});
const responseNodeStatus = z.looseObject({
	name: z.string().nullish(),
	status: z.enum(['HEALTHY', 'UNHEALTHY', 'UNAVAILABLE', 'TIMEOUT']).nullish(),
	version: z.string().nullish(),
	gitHash: z.string().nullish(),
	stats: responseNodeStats.nullish(),
	batchStats: responseBatchStats.nullish(),
	shards: z.array(responseNodeShardStatus).nullish(),
	operationalMode: z
		.enum(['ReadWrite', 'WriteOnly', 'ReadOnly', 'ScaleOut'])
		.nullish(),
});
const responseDistributedTaskUnitSummary = z.looseObject({
	counts: z.record(z.string(), z.int()).nullish(),
});
const responseDistributedTask = z.looseObject({
	id: z.string().nullish(),
	version: z.int().nullish(),
	status: z.string().nullish(),
	startedAt: z.string().nullish(),
	finishedAt: z.string().nullish(),
	finishedNodes: z.array(z.string()).nullish(),
	error: z.string().nullish(),
	payload: z.record(z.string(), z.json()).nullish(),
	unitSummary: responseDistributedTaskUnitSummary.nullish(),
});
const requestClassificationMeta = z.strictObject({
	started: z.string().optional(),
	completed: z.string().optional(),
	count: z.int().optional(),
	countSucceeded: z.int().optional(),
	countFailed: z.int().optional(),
});
const requestClassification = z.strictObject({
	id: z.string().optional(),
	class: z.string().optional(),
	classifyProperties: z.array(z.string()).optional(),
	basedOnProperties: z.array(z.string()).optional(),
	status: z.enum(['running', 'completed', 'failed']).optional(),
	meta: requestClassificationMeta.optional(),
	type: z.string().optional(),
	settings: z.record(z.string(), z.json()).optional(),
	error: z.string().optional(),
	filters: z
		.strictObject({
			sourceWhere: requestWhereFilter.optional(),
			trainingSetWhere: requestWhereFilter.optional(),
			targetWhere: requestWhereFilter.optional(),
		})
		.optional(),
});
const responseClassificationMeta = z.looseObject({
	started: z.string().nullish(),
	completed: z.string().nullish(),
	count: z.int().nullish(),
	countSucceeded: z.int().nullish(),
	countFailed: z.int().nullish(),
});
const requestAggregateRequest = z.strictObject({
	groupBy: z.string().optional(),
	returnMetrics: z.array(z.string()).optional(),
	where: requestWhereFilter.optional(),
	limit: z.int().optional(),
	tenant: z.string().optional(),
	over: z.record(z.string(), z.json()).optional(),
	objectLimit: z.int().optional(),
});
const responseAggregateGroupedBy = z.looseObject({
	path: z.array(z.string()),
	value: z.json(),
});
const responseAggregateGroup = z.looseObject({
	groupedBy: responseAggregateGroupedBy,
	count: z.int(),
});
const requestSearchReferenceSelector = z.strictObject({
	linkOn: z.json(),
	targetCollection: z.json().optional(),
	returnProperties: z.json().optional(),
	returnMetadata: z.json().optional(),
	returnReferences: z.json().optional(),
});
const requestSearchRerank = z.strictObject({
	property: z.string(),
	query: z.string().optional(),
});
const requestSearchVectorIndexParams = z.strictObject({
	ef: z.int().optional(),
	searchProbe: z.int().optional(),
	filterStrategy: z.enum(['sweeping', 'acorn', 'pathseer']).optional(),
});
const requestSearchBm25Request = z.strictObject({
	where: requestWhereFilter.optional(),
	limit: z.int().optional(),
	offset: z.int().optional(),
	autoLimit: z.int().optional(),
	returnProperties: z.array(z.string()).optional(),
	returnReferences: z.array(requestSearchReferenceSelector).optional(),
	returnMetadata: z
		.array(
			z.enum([
				'distance',
				'certainty',
				'score',
				'explainScore',
				'creationTime',
				'lastUpdateTime',
			]),
		)
		.optional(),
	tenant: z.string().optional(),
	consistencyLevel: z.enum(['ONE', 'QUORUM', 'ALL']).optional(),
	singlePrompt: z.string().optional(),
	groupedTask: z.string().optional(),
	groupBy: z.string().optional(),
	numberOfGroups: z.int().optional(),
	objectsPerGroup: z.int().optional(),
	rerank: requestSearchRerank.optional(),
	vectorIndexParams: requestSearchVectorIndexParams.optional(),
	targetVectorIndexParams: z
		.record(z.string(), requestSearchVectorIndexParams)
		.optional(),
	query: z.string(),
	queryProperties: z.array(z.string()).optional(),
});
const responseSearchResultReferenceMetadata = z.looseObject({
	id: z.json().nullish(),
	creationTime: z.json().nullish(),
	lastUpdateTime: z.json().nullish(),
});
const responseSearchResultReference = z.looseObject({
	collection: z.string().nullish(),
	properties: z.record(z.string(), z.json()),
	references: z.record(z.string(), z.json()).nullish(),
	metadata: responseSearchResultReferenceMetadata.nullish(),
});
const responseSearchResultMetadata = z.looseObject({
	distance: z.number().nullish(),
	certainty: z.number().nullish(),
	score: z.number().nullish(),
	explainScore: z.string().nullish(),
	creationTime: z.int().nullish(),
	lastUpdateTime: z.int().nullish(),
});
const responseSearchResultObject = z.looseObject({
	id: z.string(),
	properties: z.record(z.string(), z.record(z.string(), z.json())),
	references: z
		.record(z.string(), z.array(responseSearchResultReference))
		.nullish(),
	metadata: responseSearchResultMetadata.nullish(),
});
const requestSearchTargetCombination = z.strictObject({
	method: z
		.enum(['sum', 'average', 'minimum', 'manualWeights', 'relativeScore'])
		.optional(),
	weights: z.record(z.string(), z.number()).optional(),
});
const requestSearchHybridRequest = z.strictObject({
	where: requestWhereFilter.optional(),
	limit: z.int().optional(),
	offset: z.int().optional(),
	autoLimit: z.int().optional(),
	returnProperties: z.array(z.string()).optional(),
	returnReferences: z.array(requestSearchReferenceSelector).optional(),
	returnMetadata: z
		.array(
			z.enum([
				'distance',
				'certainty',
				'score',
				'explainScore',
				'creationTime',
				'lastUpdateTime',
			]),
		)
		.optional(),
	tenant: z.string().optional(),
	consistencyLevel: z.enum(['ONE', 'QUORUM', 'ALL']).optional(),
	singlePrompt: z.string().optional(),
	groupedTask: z.string().optional(),
	groupBy: z.string().optional(),
	numberOfGroups: z.int().optional(),
	objectsPerGroup: z.int().optional(),
	rerank: requestSearchRerank.optional(),
	vectorIndexParams: requestSearchVectorIndexParams.optional(),
	targetVectorIndexParams: z
		.record(z.string(), requestSearchVectorIndexParams)
		.optional(),
	query: z.string(),
	alpha: z.number().optional(),
	fusionType: z.enum(['ranked', 'relativeScore']).optional(),
	maxVectorDistance: z.number().optional(),
	queryProperties: z.array(z.string()).optional(),
	targetVector: z.string().optional(),
	targetVectors: z.array(z.string()).optional(),
	targetCombination: requestSearchTargetCombination.optional(),
	vector: z.json().optional(),
});
const requestSearchNearObjectRequest = z.strictObject({
	where: requestWhereFilter.optional(),
	limit: z.int().optional(),
	offset: z.int().optional(),
	autoLimit: z.int().optional(),
	returnProperties: z.array(z.string()).optional(),
	returnReferences: z.array(requestSearchReferenceSelector).optional(),
	returnMetadata: z
		.array(
			z.enum([
				'distance',
				'certainty',
				'score',
				'explainScore',
				'creationTime',
				'lastUpdateTime',
			]),
		)
		.optional(),
	tenant: z.string().optional(),
	consistencyLevel: z.enum(['ONE', 'QUORUM', 'ALL']).optional(),
	singlePrompt: z.string().optional(),
	groupedTask: z.string().optional(),
	groupBy: z.string().optional(),
	numberOfGroups: z.int().optional(),
	objectsPerGroup: z.int().optional(),
	rerank: requestSearchRerank.optional(),
	vectorIndexParams: requestSearchVectorIndexParams.optional(),
	targetVectorIndexParams: z
		.record(z.string(), requestSearchVectorIndexParams)
		.optional(),
	id: z.string(),
	certainty: z.number().optional(),
	distance: z.number().optional(),
	targetVector: z.string().optional(),
	targetVectors: z.array(z.string()).optional(),
	targetCombination: requestSearchTargetCombination.optional(),
});
const requestSearchNearTextRequest = z.strictObject({
	where: requestWhereFilter.optional(),
	limit: z.int().optional(),
	offset: z.int().optional(),
	autoLimit: z.int().optional(),
	returnProperties: z.array(z.string()).optional(),
	returnReferences: z.array(requestSearchReferenceSelector).optional(),
	returnMetadata: z
		.array(
			z.enum([
				'distance',
				'certainty',
				'score',
				'explainScore',
				'creationTime',
				'lastUpdateTime',
			]),
		)
		.optional(),
	tenant: z.string().optional(),
	consistencyLevel: z.enum(['ONE', 'QUORUM', 'ALL']).optional(),
	singlePrompt: z.string().optional(),
	groupedTask: z.string().optional(),
	groupBy: z.string().optional(),
	numberOfGroups: z.int().optional(),
	objectsPerGroup: z.int().optional(),
	rerank: requestSearchRerank.optional(),
	vectorIndexParams: requestSearchVectorIndexParams.optional(),
	targetVectorIndexParams: z
		.record(z.string(), requestSearchVectorIndexParams)
		.optional(),
	query: z.array(z.string()),
	certainty: z.number().optional(),
	distance: z.number().optional(),
	targetVector: z.string().optional(),
	targetVectors: z.array(z.string()).optional(),
	targetCombination: requestSearchTargetCombination.optional(),
});
const requestSearchNearVectorRequest = z.strictObject({
	where: requestWhereFilter.optional(),
	limit: z.int().optional(),
	offset: z.int().optional(),
	autoLimit: z.int().optional(),
	returnProperties: z.array(z.string()).optional(),
	returnReferences: z.array(requestSearchReferenceSelector).optional(),
	returnMetadata: z
		.array(
			z.enum([
				'distance',
				'certainty',
				'score',
				'explainScore',
				'creationTime',
				'lastUpdateTime',
			]),
		)
		.optional(),
	tenant: z.string().optional(),
	consistencyLevel: z.enum(['ONE', 'QUORUM', 'ALL']).optional(),
	singlePrompt: z.string().optional(),
	groupedTask: z.string().optional(),
	groupBy: z.string().optional(),
	numberOfGroups: z.int().optional(),
	objectsPerGroup: z.int().optional(),
	rerank: requestSearchRerank.optional(),
	vectorIndexParams: requestSearchVectorIndexParams.optional(),
	targetVectorIndexParams: z
		.record(z.string(), requestSearchVectorIndexParams)
		.optional(),
	vector: z.json().optional(),
	vectorPerTarget: z.record(z.string(), z.json()).optional(),
	certainty: z.number().optional(),
	distance: z.number().optional(),
	targetVector: z.string().optional(),
	targetVectors: z.array(z.string()).optional(),
	targetCombination: requestSearchTargetCombination.optional(),
});
const operations = {
	'meta.get': operation(
		'Get instance metadata',
		'read',
		z.strictObject({}),
		z.looseObject({
			hostname: z.string().nullish(),
			version: z.string(),
			modules: z.record(z.string(), z.json()).nullish(),
			grpcMaxMessageSize: z.int().nullish(),
			license: responseMetaLicense.nullish(),
		}),
		(a) => ({ path: `/v1/meta` }),
	),
	'weaviate.wellknownLiveness': operation(
		'Check application liveness',
		'read',
		z.strictObject({}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({ path: `/v1/.well-known/live`, receipt: 200 }),
	),
	'weaviate.wellknownReadiness': operation(
		'Check application readiness',
		'read',
		z.strictObject({}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({ path: `/v1/.well-known/ready`, receipt: 200 }),
	),
	'replication.replicationDetails': operation(
		'Retrieve a replication operation',
		'read',
		z.strictObject({ id: segment, includeHistory: z.boolean().optional() }),
		z.looseObject({
			id: z.string(),
			shard: z.string(),
			collection: z.string(),
			sourceNode: z.string(),
			targetNode: z.string(),
			type: z.enum(['COPY', 'MOVE']),
			uncancelable: z.boolean().nullish(),
			scheduledForCancel: z.boolean().nullish(),
			scheduledForDelete: z.boolean().nullish(),
			status: responseReplicationReplicateDetailsReplicaStatus,
			statusHistory: z
				.array(responseReplicationReplicateDetailsReplicaStatus)
				.nullish(),
			whenStartedUnixMs: z.int().nullish(),
		}),
		(a) => ({
			path: `/v1/replication/replicate/${encodeURIComponent(a['id'])}`,
			query: { includeHistory: a['includeHistory'] },
		}),
	),
	'replication.listReplication': operation(
		'List replication operations',
		'read',
		z.strictObject({
			targetNode: z.string().optional(),
			collection: z.string().optional(),
			shard: z.string().optional(),
			includeHistory: z.boolean().optional(),
		}),
		z.array(responseReplicationReplicateDetailsReplicaResponse),
		(a) => ({
			path: `/v1/replication/replicate/list`,
			query: {
				targetNode: a['targetNode'],
				collection: a['collection'],
				shard: a['shard'],
				includeHistory: a['includeHistory'],
			},
		}),
	),
	'replication.getCollectionShardingState': operation(
		'Get sharding state',
		'read',
		z.strictObject({
			collection: z.string().optional(),
			shard: z.string().optional(),
		}),
		z
			.looseObject({
				shardingState: responseReplicationShardingState.nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['shardingState'].includes(k))),
		(a) => ({
			path: `/v1/replication/sharding-state`,
			query: { collection: a['collection'], shard: a['shard'] },
		}),
	),
	'replication.getReplicationScalePlan': operation(
		'Get replication scale plan',
		'read',
		z.strictObject({ collection: z.string(), replicationFactor: z.int() }),
		z.looseObject({
			planId: z.string(),
			collection: z.string(),
			shardScaleActions: z.record(
				z.string(),
				z.looseObject({
					removeNodes: z.array(z.string()).nullish(),
					addNodes: z.record(z.string(), z.string().nullable()).nullish(),
				}),
			),
		}),
		(a) => ({
			path: `/v1/replication/scale`,
			query: {
				collection: a['collection'],
				replicationFactor: a['replicationFactor'],
			},
		}),
	),
	'replication.getRebalancePlan': operation(
		'Get the rebalance plan',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				id: z.string().nullish(),
				state: z
					.enum([
						'PLANNING',
						'PROPOSED',
						'EXPIRED',
						'NOT_NEEDED',
						'NO_ACCEPTABLE_PLAN',
						'PLANNING_FAILED',
						'RUNNING',
						'STOPPING',
						'STOPPED',
						'COMPLETED',
						'FAILED',
					])
					.nullish(),
				createdAtUnixMs: z.int().nullish(),
				measuredAtUnixMs: z.int().nullish(),
				reason: z.string().nullish(),
				sourceNodes: z.array(z.string()).nullish(),
				targetNodes: z.array(z.string()).nullish(),
				collections: z.array(z.string()).nullish(),
				nodes: z
					.array(
						z.looseObject({
							node: z.string().nullish(),
							diskTotalBytes: z.int().nullish(),
							diskAvailableBytes: z.int().nullish(),
							diskWarningPercentage: z.int().nullish(),
							memoryLimitBytes: z.int().nullish(),
							replicationWorkers: z.int().nullish(),
							error: z.string().nullish(),
						}),
					)
					.nullish(),
				baseline: z
					.array(
						z.looseObject({
							node: z.string().nullish(),
							diskUtilisation: z.number().nullish(),
							replicaCount: z.int().nullish(),
						}),
					)
					.nullish(),
				goal: z
					.array(
						z.looseObject({
							node: z.string().nullish(),
							diskUtilisation: z.number().nullish(),
							replicaCount: z.int().nullish(),
						}),
					)
					.nullish(),
				moves: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							collection: z.string().nullish(),
							shard: z.string().nullish(),
							sourceNode: z.string().nullish(),
							targetNode: z.string().nullish(),
							estimatedBytes: z.int().nullish(),
						}),
					)
					.nullish(),
				moveCount: z.int().nullish(),
				estimatedBytes: z.int().nullish(),
				planHash: z.string().nullish(),
				approveBeforeUnixMs: z.int().nullish(),
				drafting: z
					.array(
						z.looseObject({
							node: z.string().nullish(),
							status: z.enum(['REPORTED', 'DRAFTING', 'FAILED']).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'id',
						'state',
						'createdAtUnixMs',
						'measuredAtUnixMs',
						'reason',
						'sourceNodes',
						'targetNodes',
						'collections',
						'nodes',
						'baseline',
						'goal',
						'moves',
						'moveCount',
						'estimatedBytes',
						'planHash',
						'approveBeforeUnixMs',
						'drafting',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/replication/rebalance` }),
	),
	'users.getOwnInfo': operation(
		'Get current user info',
		'read',
		z.strictObject({}),
		z.looseObject({
			expiresAt: z.string().nullish(),
			groups: z.array(z.string()).nullish(),
			roles: z.array(responseRole).nullish(),
			username: z.string(),
		}),
		(a) => ({ path: `/v1/users/own-info` }),
	),
	'users.listAllUsers': operation(
		'List all users',
		'read',
		z.strictObject({ includeLastUsedTime: z.boolean().optional() }),
		z.array(responseDBUserInfo),
		(a) => ({
			path: `/v1/users/db`,
			query: { includeLastUsedTime: a['includeLastUsedTime'] },
		}),
	),
	'users.getUserInfo': operation(
		'Get user info',
		'read',
		z.strictObject({
			user_id: segment,
			includeLastUsedTime: z.boolean().optional(),
		}),
		z.looseObject({
			roles: z.array(z.string()),
			userId: z.string(),
			dbUserType: z.enum(['db_user', 'db_env_user']),
			active: z.boolean(),
			createdAt: z.string().nullable().nullish(),
			apiKeyFirstLetters: z.string().nullable().nullish(),
			lastUsedAt: z.string().nullable().nullish(),
			expiresAt: z.string().nullish(),
			namespace: z.string().nullish(),
		}),
		(a) => ({
			path: `/v1/users/db/${encodeURIComponent(a['user_id'])}`,
			query: { includeLastUsedTime: a['includeLastUsedTime'] },
		}),
	),
	'authz.getRoles': operation(
		'Get all roles',
		'read',
		z.strictObject({}),
		z.array(responseRole),
		(a) => ({ path: `/v1/authz/roles` }),
	),
	'authz.getRole': operation(
		'Get a role',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			name: z.string(),
			permissions: z.array(responsePermission),
		}),
		(a) => ({ path: `/v1/authz/roles/${encodeURIComponent(a['id'])}` }),
	),
	'authz.hasPermission': operation(
		'Check whether a role possesses a permission',
		'read',
		z.strictObject({ id: segment, body: requestPermission }),
		z.boolean(),
		(a) => ({
			path: `/v1/authz/roles/${encodeURIComponent(a['id'])}/has-permission`,
			method: 'POST',
			body: a.body,
		}),
	),
	'authz.getUsersForRole': operation(
		'Get users assigned to a role',
		'read',
		z.strictObject({ id: segment }),
		z.array(
			z.looseObject({
				userId: z.string().nullish(),
				userType: z.enum(['db_user', 'db_env_user', 'oidc']),
			}),
		),
		(a) => ({
			path: `/v1/authz/roles/${encodeURIComponent(a['id'])}/user-assignments`,
		}),
	),
	'authz.getGroupsForRole': operation(
		'Get groups that have a specific role assigned',
		'read',
		z.strictObject({ id: segment }),
		z.array(
			z.looseObject({
				groupId: z.string().nullish(),
				groupType: z.enum(['oidc']),
			}),
		),
		(a) => ({
			path: `/v1/authz/roles/${encodeURIComponent(a['id'])}/group-assignments`,
		}),
	),
	'authz.getRolesForUser': operation(
		'Get roles assigned to a user',
		'read',
		z.strictObject({
			id: segment,
			userType: segment,
			includeFullRoles: z.boolean().optional(),
		}),
		z.array(responseRole),
		(a) => ({
			path: `/v1/authz/users/${encodeURIComponent(a['id'])}/roles/${encodeURIComponent(a['userType'])}`,
			query: { includeFullRoles: a['includeFullRoles'] },
		}),
	),
	'authz.getRolesForGroup': operation(
		'Get roles assigned to a specific group',
		'read',
		z.strictObject({
			id: segment,
			groupType: segment,
			includeFullRoles: z.boolean().optional(),
		}),
		z.array(responseRole),
		(a) => ({
			path: `/v1/authz/groups/${encodeURIComponent(a['id'])}/roles/${encodeURIComponent(a['groupType'])}`,
			query: { includeFullRoles: a['includeFullRoles'] },
		}),
	),
	'authz.getGroups': operation(
		'List all groups of a specific type',
		'read',
		z.strictObject({ groupType: segment }),
		z.array(z.string()),
		(a) => ({ path: `/v1/authz/groups/${encodeURIComponent(a['groupType'])}` }),
	),
	'objects.list': operation(
		'List objects',
		'read',
		z.strictObject({
			after: z.string().optional(),
			offset: z.int().optional(),
			limit: z.int().optional(),
			include: z.string().optional(),
			sort: z.string().optional(),
			order: z.string().optional(),
			class: z.string().optional(),
			tenant: z.string().optional(),
		}),
		z.looseObject({
			objects: z.array(responseObject),
			deprecations: z.array(responseDeprecation).nullish(),
			totalResults: z.int().nullish(),
		}),
		(a) => ({
			path: `/v1/objects`,
			query: {
				after: a['after'],
				offset: a['offset'],
				limit: a['limit'],
				include: a['include'],
				sort: a['sort'],
				order: a['order'],
				class: a['class'],
				tenant: a['tenant'],
			},
		}),
	),
	'objects.classGet': operation(
		'Get an object',
		'read',
		z.strictObject({
			className: segment,
			id: segment,
			include: z.string().optional(),
			consistency_level: z.string().optional(),
			node_name: z.string().optional(),
			tenant: z.string().optional(),
		}),
		z
			.looseObject({
				class: z.string().nullish(),
				vectorWeights: z.record(z.string(), z.json()).nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
				id: z.string().nullish(),
				creationTimeUnix: z.int().nullish(),
				lastUpdateTimeUnix: z.int().nullish(),
				vector: z.array(z.number()).nullish(),
				vectors: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
				tenant: z.string().nullish(),
				additional: z
					.record(z.string(), z.record(z.string(), z.json()))
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'class',
						'vectorWeights',
						'properties',
						'id',
						'creationTimeUnix',
						'lastUpdateTimeUnix',
						'vector',
						'vectors',
						'tenant',
						'additional',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/objects/${encodeURIComponent(a['className'])}/${encodeURIComponent(a['id'])}`,
			query: {
				include: a['include'],
				consistency_level: a['consistency_level'],
				node_name: a['node_name'],
				tenant: a['tenant'],
			},
		}),
	),
	'objects.validate': operation(
		'Validate an object',
		'read',
		z.strictObject({
			body: z.strictObject({
				class: z.string(),
				vectorWeights: z.record(z.string(), z.json()).optional(),
				properties: z.record(z.string(), z.json()).optional(),
				id: z.string().optional(),
				creationTimeUnix: z.int().optional(),
				lastUpdateTimeUnix: z.int().optional(),
				vector: z.array(z.number()).optional(),
				vectors: z
					.record(z.string(), z.record(z.string(), z.json()))
					.optional(),
				tenant: z.string().optional(),
				additional: z
					.record(z.string(), z.record(z.string(), z.json()))
					.optional(),
			}),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/objects/validate`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'tokenize.tokenize': operation(
		'Tokenize text',
		'read',
		z.strictObject({ body: requestTokenizeRequest }),
		z
			.looseObject({
				indexed: z.array(z.string()).nullish(),
				query: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['indexed', 'query'].includes(k)),
			),
		(a) => ({ path: `/v1/tokenize`, method: 'POST', body: a.body }),
	),
	'schema.dump': operation(
		'Get all collection definitions',
		'read',
		z.strictObject({}),
		z.looseObject({
			classes: z.array(responseClass),
			maintainer: z.string().nullish(),
			name: z.string().nullish(),
		}),
		(a) => ({ path: `/v1/schema` }),
	),
	'schema.objectsGet': operation(
		'Get a single collection',
		'read',
		z.strictObject({ className: segment }),
		z.looseObject({
			class: z.string(),
			vectorConfig: z.record(z.string(), responseVectorConfig).nullish(),
			vectorIndexType: z.string().nullish(),
			vectorIndexConfig: z.record(z.string(), z.json()).nullish(),
			shardingConfig: z.record(z.string(), z.json()).nullish(),
			replicationConfig: responseReplicationConfig.nullish(),
			invertedIndexConfig: responseInvertedIndexConfig.nullish(),
			multiTenancyConfig: responseMultiTenancyConfig.nullish(),
			objectTtlConfig: responseObjectTtlConfig.nullish(),
			vectorizer: z.string().nullish(),
			moduleConfig: z.record(z.string(), z.json()).nullish(),
			description: z.string().nullish(),
			properties: z.array(responseProperty).nullish(),
		}),
		(a) => ({ path: `/v1/schema/${encodeURIComponent(a['className'])}` }),
	),
	'schema.objectsIndexesGet': operation(
		'Get index status for all properties of a collection',
		'read',
		z.strictObject({ className: segment }),
		z
			.looseObject({
				collection: z.string().nullish(),
				properties: z.array(responsePropertyIndexStatus).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['collection', 'properties'].includes(k)),
			),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/indexes`,
		}),
	),
	'schema.objectsPropertiesTokenize': operation(
		"Tokenize text using a property's configuration",
		'read',
		z.strictObject({
			className: segment,
			propertyName: segment,
			body: z.strictObject({ text: z.string() }),
		}),
		z
			.looseObject({
				indexed: z.array(z.string()).nullish(),
				query: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['indexed', 'query'].includes(k)),
			),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/properties/${encodeURIComponent(a['propertyName'])}/tokenize`,
			method: 'POST',
			body: a.body,
		}),
	),
	'schema.objectsShardsGet': operation(
		'Get the shards status of a collection',
		'read',
		z.strictObject({ className: segment, tenant: z.string().optional() }),
		z.array(responseShardStatusGetResponse),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/shards`,
			query: { tenant: a['tenant'] },
		}),
	),
	'tenants.get': operation(
		'Get the list of tenants',
		'read',
		z.strictObject({ className: segment }),
		z.array(responseTenant),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/tenants`,
		}),
	),
	'tenants.getOne': operation(
		'Get a specific tenant',
		'read',
		z.strictObject({ className: segment, tenantName: segment }),
		z.looseObject({
			name: z.string(),
			activityStatus: z
				.enum([
					'ACTIVE',
					'INACTIVE',
					'OFFLOADED',
					'OFFLOADING',
					'ONLOADING',
					'HOT',
					'COLD',
					'FROZEN',
					'FREEZING',
					'UNFREEZING',
				])
				.nullish(),
		}),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/tenants/${encodeURIComponent(a['tenantName'])}`,
		}),
	),
	'aliases.get': operation(
		'List aliases',
		'read',
		z.strictObject({ class: z.string().optional() }),
		z
			.looseObject({ aliases: z.array(responseAlias).nullish() })
			.refine((v) => Object.keys(v).some((k) => ['aliases'].includes(k))),
		(a) => ({ path: `/v1/aliases`, query: { class: a['class'] } }),
	),
	'aliases.getAlias': operation(
		'Get an alias',
		'read',
		z.strictObject({ aliasName: segment }),
		z
			.looseObject({ alias: z.string().nullish(), class: z.string().nullish() })
			.refine((v) =>
				Object.keys(v).some((k) => ['alias', 'class'].includes(k)),
			),
		(a) => ({ path: `/v1/aliases/${encodeURIComponent(a['aliasName'])}` }),
	),
	'namespaces.listNamespaces': operation(
		'List namespaces',
		'read',
		z.strictObject({}),
		z.array(responseNamespace),
		(a) => ({ path: `/v1/namespaces` }),
	),
	'namespaces.getNamespace': operation(
		'Get a namespace',
		'read',
		z.strictObject({ namespace_id: segment }),
		z
			.looseObject({
				name: z.string().nullish(),
				home_nodes: z.array(z.string()).nullish(),
				home_node: z.string().nullish(),
				state: z
					.enum(['active', 'suspended', 'resuming', 'deleting'])
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['name', 'home_nodes', 'home_node', 'state'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/namespaces/${encodeURIComponent(a['namespace_id'])}`,
		}),
	),
	'backups.list': operation(
		'List all created backups',
		'read',
		z.strictObject({
			backend: segment,
			order: z.enum(['asc', 'desc']).optional(),
		}),
		responseBackupListResponse,
		(a) => ({
			path: `/v1/backups/${encodeURIComponent(a['backend'])}`,
			query: { order: a['order'] },
		}),
	),
	'backups.createStatus': operation(
		'Get backup creation status',
		'read',
		z.strictObject({
			backend: segment,
			id: segment,
			bucket: z.string().optional(),
			path: z.string().optional(),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				backend: z.string().nullish(),
				path: z.string().nullish(),
				error: z.string().nullish(),
				status: z
					.enum([
						'STARTED',
						'TRANSFERRING',
						'TRANSFERRED',
						'FINALIZING',
						'SUCCESS',
						'FAILED',
						'CANCELLING',
						'CANCELED',
					])
					.nullish(),
				startedAt: z.string().nullish(),
				completedAt: z.string().nullish(),
				size: z.number().nullish(),
				incremental_base_backup_id: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'id',
						'backend',
						'path',
						'status',
						'startedAt',
						'completedAt',
						'size',
						'incremental_base_backup_id',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/backups/${encodeURIComponent(a['backend'])}/${encodeURIComponent(a['id'])}`,
			query: { bucket: a['bucket'], path: a['path'] },
		}),
	),
	'backups.restoreStatus': operation(
		'Get backup restoration status',
		'read',
		z.strictObject({
			backend: segment,
			id: segment,
			bucket: z.string().optional(),
			path: z.string().optional(),
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				backend: z.string().nullish(),
				path: z.string().nullish(),
				error: z.string().nullish(),
				status: z
					.enum([
						'STARTED',
						'TRANSFERRING',
						'TRANSFERRED',
						'FINALIZING',
						'SUCCESS',
						'FAILED',
						'CANCELLING',
						'CANCELED',
					])
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['id', 'backend', 'path', 'status'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/backups/${encodeURIComponent(a['backend'])}/${encodeURIComponent(a['id'])}/restore`,
			query: { bucket: a['bucket'], path: a['path'] },
		}),
	),
	'export.status': operation(
		'Get export status',
		'read',
		z.strictObject({ backend: segment, id: segment }),
		z
			.looseObject({
				id: z.string().nullish(),
				backend: z.string().nullish(),
				path: z.string().nullish(),
				status: z
					.enum(['STARTED', 'TRANSFERRING', 'SUCCESS', 'FAILED', 'CANCELED'])
					.nullish(),
				startedAt: z.string().nullish(),
				completedAt: z.string().nullish(),
				tookInMs: z.int().nullish(),
				classes: z.array(z.string()).nullish(),
				shardStatus: z
					.record(z.string(), z.record(z.string(), responseShardProgress))
					.nullish(),
				error: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'id',
						'backend',
						'path',
						'status',
						'startedAt',
						'completedAt',
						'tookInMs',
						'classes',
						'shardStatus',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/export/${encodeURIComponent(a['backend'])}/${encodeURIComponent(a['id'])}`,
		}),
	),
	'cluster.getStatistics': operation(
		'Get cluster statistics',
		'read',
		z.strictObject({}),
		z
			.looseObject({
				statistics: z.array(responseStatistics).nullish(),
				synchronized: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['statistics', 'synchronized'].includes(k)),
			),
		(a) => ({ path: `/v1/cluster/statistics` }),
	),
	'nodes.get': operation(
		'Get node status',
		'read',
		z.strictObject({ output: z.string().optional() }),
		z
			.looseObject({ nodes: z.array(responseNodeStatus).nullish() })
			.refine((v) => Object.keys(v).some((k) => ['nodes'].includes(k))),
		(a) => ({ path: `/v1/nodes`, query: { output: a['output'] } }),
	),
	'nodes.getClass': operation(
		'Get node status by collection',
		'read',
		z.strictObject({
			className: segment,
			shardName: z.string().optional(),
			output: z.string().optional(),
		}),
		z
			.looseObject({ nodes: z.array(responseNodeStatus).nullish() })
			.refine((v) => Object.keys(v).some((k) => ['nodes'].includes(k))),
		(a) => ({
			path: `/v1/nodes/${encodeURIComponent(a['className'])}`,
			query: { shardName: a['shardName'], output: a['output'] },
		}),
	),
	'distributedTasks.get': operation(
		'Lists all distributed tasks in the cluster',
		'read',
		z.strictObject({}),
		z.record(z.string(), z.array(responseDistributedTask)),
		(a) => ({ path: `/v1/tasks` }),
	),
	'classifications.get': operation(
		'Get classification status',
		'read',
		z.strictObject({ id: segment }),
		z
			.looseObject({
				id: z.string().nullish(),
				class: z.string().nullish(),
				classifyProperties: z.array(z.string()).nullish(),
				basedOnProperties: z.array(z.string()).nullish(),
				status: z.enum(['running', 'completed', 'failed']).nullish(),
				meta: responseClassificationMeta.nullish(),
				type: z.string().nullish(),
				settings: z.record(z.string(), z.json()).nullish(),
				error: z.string().nullish(),
				filters: z
					.looseObject({
						sourceWhere: responseWhereFilter.nullish(),
						trainingSetWhere: responseWhereFilter.nullish(),
						targetWhere: responseWhereFilter.nullish(),
					})
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'id',
						'class',
						'classifyProperties',
						'basedOnProperties',
						'status',
						'meta',
						'type',
						'settings',
						'filters',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/classifications/${encodeURIComponent(a['id'])}` }),
	),
	'aggregate.aggregate': operation(
		'Aggregate over a collection',
		'read',
		z.strictObject({ collection: segment, body: requestAggregateRequest }),
		z.looseObject({
			count: z.int().nullish(),
			groups: z.array(responseAggregateGroup).nullish(),
			tookMs: z.int(),
		}),
		(a) => ({
			path: `/v1/aggregate/${encodeURIComponent(a['collection'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'search.bm25': operation(
		'Search a collection with bm25',
		'read',
		z.strictObject({ collection: segment, body: requestSearchBm25Request }),
		z.looseObject({
			results: z.array(responseSearchResultObject),
			tookMs: z.int(),
		}),
		(a) => ({
			path: `/v1/search/${encodeURIComponent(a['collection'])}/bm25`,
			method: 'POST',
			body: a.body,
		}),
	),
	'search.hybrid': operation(
		'Search a collection with hybrid',
		'read',
		z.strictObject({ collection: segment, body: requestSearchHybridRequest }),
		z.looseObject({
			results: z.array(responseSearchResultObject),
			tookMs: z.int(),
		}),
		(a) => ({
			path: `/v1/search/${encodeURIComponent(a['collection'])}/hybrid`,
			method: 'POST',
			body: a.body,
		}),
	),
	'search.nearObject': operation(
		'Search a collection with near-object',
		'read',
		z.strictObject({
			collection: segment,
			body: requestSearchNearObjectRequest,
		}),
		z.looseObject({
			results: z.array(responseSearchResultObject),
			tookMs: z.int(),
		}),
		(a) => ({
			path: `/v1/search/${encodeURIComponent(a['collection'])}/near-object`,
			method: 'POST',
			body: a.body,
		}),
	),
	'search.nearText': operation(
		'Search a collection with near-text',
		'read',
		z.strictObject({ collection: segment, body: requestSearchNearTextRequest }),
		z.looseObject({
			results: z.array(responseSearchResultObject),
			tookMs: z.int(),
		}),
		(a) => ({
			path: `/v1/search/${encodeURIComponent(a['collection'])}/near-text`,
			method: 'POST',
			body: a.body,
		}),
	),
	'search.nearVector': operation(
		'Search a collection with near-vector',
		'read',
		z.strictObject({
			collection: segment,
			body: requestSearchNearVectorRequest,
		}),
		z.looseObject({
			results: z.array(responseSearchResultObject),
			tookMs: z.int(),
		}),
		(a) => ({
			path: `/v1/search/${encodeURIComponent(a['collection'])}/near-vector`,
			method: 'POST',
			body: a.body,
		}),
	),
	'replication.replicate': operation(
		'Initiate a replica movement',
		'destructive',
		z.strictObject({ body: requestReplicationReplicateReplicaRequest }),
		z.looseObject({ id: z.string() }),
		(a) => ({
			path: `/v1/replication/replicate`,
			method: 'POST',
			body: a.body,
		}),
	),
	'replication.deleteAllReplications': operation(
		'Delete all replication operations',
		'destructive',
		z.strictObject({}),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/replication/replicate`,
			method: 'DELETE',
			receipt: 204,
		}),
	),
	'replication.forceDeleteReplications': operation(
		'Force delete replication operations',
		'destructive',
		z.strictObject({ body: requestReplicationReplicateForceDeleteRequest }),
		z
			.looseObject({
				deleted: z.array(z.string()).nullish(),
				dryRun: z.boolean().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['deleted', 'dryRun'].includes(k)),
			),
		(a) => ({
			path: `/v1/replication/replicate/force-delete`,
			method: 'POST',
			body: a.body,
		}),
	),
	'replication.deleteReplication': operation(
		'Delete a replication operation',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/replication/replicate/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			receipt: 204,
		}),
	),
	'replication.cancelReplication': operation(
		'Cancel a replication operation',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/replication/replicate/${encodeURIComponent(a['id'])}/cancel`,
			method: 'POST',
			receipt: 204,
		}),
	),
	'replication.applyReplicationScalePlan': operation(
		'Apply replication scaling plan',
		'destructive',
		z.strictObject({ body: requestReplicationScalePlan }),
		z.looseObject({
			operationIds: z.array(z.string()),
			planId: z.string(),
			collection: z.string(),
		}),
		(a) => ({ path: `/v1/replication/scale`, method: 'POST', body: a.body }),
	),
	'replication.createRebalancePlan': operation(
		'Create a rebalance plan',
		'destructive',
		z.strictObject({ body: requestReplicationRebalanceRequest }),
		z
			.looseObject({ id: z.string().nullish() })
			.refine((v) => Object.keys(v).some((k) => ['id'].includes(k))),
		(a) => ({
			path: `/v1/replication/rebalance`,
			method: 'POST',
			body: a.body,
		}),
	),
	'replication.deleteRebalancePlan': operation(
		'Delete the rebalance plan',
		'destructive',
		z.strictObject({}),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/replication/rebalance`,
			method: 'DELETE',
			receipt: 204,
		}),
	),
	'replication.stopRebalancePlan': operation(
		'Stop the rebalance plan',
		'destructive',
		z.strictObject({}),
		z.strictObject({ httpStatus: z.literal(202) }),
		(a) => ({
			path: `/v1/replication/rebalance/stop`,
			method: 'POST',
			receipt: 202,
		}),
	),
	'users.deleteUser': operation(
		'Delete a user',
		'destructive',
		z.strictObject({ user_id: segment }),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/users/db/${encodeURIComponent(a['user_id'])}`,
			method: 'DELETE',
			receipt: 204,
		}),
	),
	'users.activateUser': operation(
		'Activate a user',
		'write',
		z.strictObject({ user_id: segment }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/users/db/${encodeURIComponent(a['user_id'])}/activate`,
			method: 'POST',
			receipt: 200,
		}),
	),
	'users.deactivateUser': operation(
		'Deactivate a user',
		'destructive',
		z.strictObject({
			user_id: segment,
			body: z.strictObject({ revoke_key: z.boolean().optional() }).optional(),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/users/db/${encodeURIComponent(a['user_id'])}/deactivate`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'users.setUserExpiration': operation(
		"Set a user's expiration",
		'destructive',
		z.strictObject({
			user_id: segment,
			body: z.strictObject({
				expiresAt: z.string().optional(),
				neverExpires: z.boolean().optional(),
			}),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/users/db/${encodeURIComponent(a['user_id'])}/expiration`,
			method: 'PUT',
			body: a.body,
			receipt: 200,
		}),
	),
	'authz.createRole': operation(
		'Create new role',
		'write',
		z.strictObject({ body: requestRole }),
		z.strictObject({ httpStatus: z.literal(201) }),
		(a) => ({
			path: `/v1/authz/roles`,
			method: 'POST',
			body: a.body,
			receipt: 201,
		}),
	),
	'authz.addPermissions': operation(
		'Add permissions to a role',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ permissions: z.array(requestPermission) }),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/authz/roles/${encodeURIComponent(a['id'])}/add-permissions`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'authz.removePermissions': operation(
		'Remove permissions from a role',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({ permissions: z.array(requestPermission) }),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/authz/roles/${encodeURIComponent(a['id'])}/remove-permissions`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'authz.deleteRole': operation(
		'Delete a role',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/authz/roles/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			receipt: 204,
		}),
	),
	'authz.assignRoleToUser': operation(
		'Assign a role to a user',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				roles: z.array(z.string()).optional(),
				userType: z.enum(['db', 'oidc']).optional(),
			}),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/authz/users/${encodeURIComponent(a['id'])}/assign`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'authz.revokeRoleFromUser': operation(
		'Revoke a role from a user',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				roles: z.array(z.string()).optional(),
				userType: z.enum(['db', 'oidc']).optional(),
			}),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/authz/users/${encodeURIComponent(a['id'])}/revoke`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'authz.assignRoleToGroup': operation(
		'Assign a role to a group',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				roles: z.array(z.string()).optional(),
				groupType: z.enum(['oidc']).optional(),
			}),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/authz/groups/${encodeURIComponent(a['id'])}/assign`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'authz.revokeRoleFromGroup': operation(
		'Revoke a role from a group',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				roles: z.array(z.string()).optional(),
				groupType: z.enum(['oidc']).optional(),
			}),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/authz/groups/${encodeURIComponent(a['id'])}/revoke`,
			method: 'POST',
			body: a.body,
			receipt: 200,
		}),
	),
	'objects.classDelete': operation(
		'Delete an object',
		'destructive',
		z.strictObject({
			className: segment,
			id: segment,
			consistency_level: z.string().optional(),
			tenant: z.string().optional(),
		}),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/objects/${encodeURIComponent(a['className'])}/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			query: { consistency_level: a['consistency_level'], tenant: a['tenant'] },
			receipt: 204,
		}),
	),
	'objects.classPut': operation(
		'Replace an object',
		'destructive',
		z.strictObject({
			className: segment,
			id: segment,
			consistency_level: z.string().optional(),
			body: requestObject,
		}),
		z
			.looseObject({
				class: z.string().nullish(),
				vectorWeights: z.record(z.string(), z.json()).nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
				id: z.string().nullish(),
				creationTimeUnix: z.int().nullish(),
				lastUpdateTimeUnix: z.int().nullish(),
				vector: z.array(z.number()).nullish(),
				vectors: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
				tenant: z.string().nullish(),
				additional: z
					.record(z.string(), z.record(z.string(), z.json()))
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'class',
						'vectorWeights',
						'properties',
						'id',
						'creationTimeUnix',
						'lastUpdateTimeUnix',
						'vector',
						'vectors',
						'tenant',
						'additional',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/objects/${encodeURIComponent(a['className'])}/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			query: { consistency_level: a['consistency_level'] },
			body: a.body,
		}),
	),
	'objects.classPatch': operation(
		'Patch an object',
		'write',
		z.strictObject({
			className: segment,
			id: segment,
			consistency_level: z.string().optional(),
			body: requestObject.optional(),
		}),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/objects/${encodeURIComponent(a['className'])}/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			query: { consistency_level: a['consistency_level'] },
			body: a.body,
			receipt: 204,
		}),
	),
	'objects.classReferencesCreate': operation(
		'Add an object reference',
		'write',
		z.strictObject({
			className: segment,
			id: segment,
			propertyName: segment,
			consistency_level: z.string().optional(),
			tenant: z.string().optional(),
			body: requestSingleRef,
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/objects/${encodeURIComponent(a['className'])}/${encodeURIComponent(a['id'])}/references/${encodeURIComponent(a['propertyName'])}`,
			method: 'POST',
			query: { consistency_level: a['consistency_level'], tenant: a['tenant'] },
			body: a.body,
			receipt: 200,
		}),
	),
	'objects.classReferencesPut': operation(
		'Replace object references',
		'destructive',
		z.strictObject({
			className: segment,
			id: segment,
			propertyName: segment,
			consistency_level: z.string().optional(),
			tenant: z.string().optional(),
			body: z.array(requestSingleRef),
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/objects/${encodeURIComponent(a['className'])}/${encodeURIComponent(a['id'])}/references/${encodeURIComponent(a['propertyName'])}`,
			method: 'PUT',
			query: { consistency_level: a['consistency_level'], tenant: a['tenant'] },
			body: a.body,
			receipt: 200,
		}),
	),
	'objects.classReferencesDelete': operation(
		'Delete an object reference',
		'destructive',
		z.strictObject({
			className: segment,
			id: segment,
			propertyName: segment,
			consistency_level: z.string().optional(),
			tenant: z.string().optional(),
			body: requestSingleRef,
		}),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/objects/${encodeURIComponent(a['className'])}/${encodeURIComponent(a['id'])}/references/${encodeURIComponent(a['propertyName'])}`,
			method: 'DELETE',
			query: { consistency_level: a['consistency_level'], tenant: a['tenant'] },
			body: a.body,
			receipt: 204,
		}),
	),
	'batch.objectsCreate': operation(
		'Create objects in batch',
		'destructive',
		z.strictObject({
			consistency_level: z.string().optional(),
			body: z.strictObject({
				fields: z
					.array(z.enum(['ALL', 'class', 'schema', 'id', 'creationTimeUnix']))
					.optional(),
				objects: z.array(requestObject),
			}),
		}),
		z.array(responseObjectsGetResponse),
		(a) => ({
			path: `/v1/batch/objects`,
			method: 'POST',
			query: { consistency_level: a['consistency_level'] },
			body: a.body,
		}),
	),
	'batch.objectsDelete': operation(
		'Delete objects in batch',
		'destructive',
		z.strictObject({
			consistency_level: z.string().optional(),
			tenant: z.string().optional(),
			body: requestBatchDelete,
		}),
		z.looseObject({
			match: z
				.looseObject({
					class: z.string().nullish(),
					where: responseWhereFilter.nullish(),
				})
				.nullish(),
			output: z.string().nullish(),
			deletionTimeUnixMilli: z.int().nullish(),
			dryRun: z.boolean().nullish(),
			results: z.looseObject({
				matches: z.number().nullish(),
				limit: z.number().nullish(),
				successful: z.number().nullish(),
				failed: z.number().nullish(),
				objects: z
					.array(
						z.looseObject({
							id: z.string().nullish(),
							status: z.enum(['SUCCESS', 'DRYRUN', 'FAILED']).nullish(),
							errors: responseErrorResponse.nullish(),
						}),
					)
					.nullish(),
			}),
		}),
		(a) => ({
			path: `/v1/batch/objects`,
			method: 'DELETE',
			query: { consistency_level: a['consistency_level'], tenant: a['tenant'] },
			body: a.body,
		}),
	),
	'batch.referencesCreate': operation(
		'Create cross-references in bulk',
		'destructive',
		z.strictObject({
			consistency_level: z.string().optional(),
			body: z.array(requestBatchReference),
		}),
		z.array(responseBatchReferenceResponse),
		(a) => ({
			path: `/v1/batch/references`,
			method: 'POST',
			query: { consistency_level: a['consistency_level'] },
			body: a.body,
		}),
	),
	'graphql.post': operation(
		'Perform a GraphQL query',
		'destructive',
		z.strictObject({ body: requestGraphQLQuery }),
		z
			.looseObject({
				data: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
				errors: z.array(responseGraphQLError).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['data', 'errors'].includes(k)),
			),
		(a) => ({ path: `/v1/graphql`, method: 'POST', body: a.body }),
	),
	'graphql.batch': operation(
		'Perform batched GraphQL queries',
		'destructive',
		z.strictObject({ body: z.array(requestGraphQLQuery) }),
		z.array(responseGraphQLResponse),
		(a) => ({ path: `/v1/graphql/batch`, method: 'POST', body: a.body }),
	),
	'schema.objectsCreate': operation(
		'Create a new collection',
		'write',
		z.strictObject({ body: requestClass }),
		z.looseObject({
			class: z.string(),
			vectorConfig: z.record(z.string(), responseVectorConfig).nullish(),
			vectorIndexType: z.string().nullish(),
			vectorIndexConfig: z.record(z.string(), z.json()).nullish(),
			shardingConfig: z.record(z.string(), z.json()).nullish(),
			replicationConfig: responseReplicationConfig.nullish(),
			invertedIndexConfig: responseInvertedIndexConfig.nullish(),
			multiTenancyConfig: responseMultiTenancyConfig.nullish(),
			objectTtlConfig: responseObjectTtlConfig.nullish(),
			vectorizer: z.string().nullish(),
			moduleConfig: z.record(z.string(), z.json()).nullish(),
			description: z.string().nullish(),
			properties: z.array(responseProperty).nullish(),
		}),
		(a) => ({ path: `/v1/schema`, method: 'POST', body: a.body }),
	),
	'schema.objectsDelete': operation(
		'Delete a collection (and all associated data)',
		'destructive',
		z.strictObject({ className: segment }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}`,
			method: 'DELETE',
			receipt: 200,
		}),
	),
	'schema.objectsUpdate': operation(
		'Update collection definition',
		'destructive',
		z.strictObject({ className: segment, body: requestClass }),
		z.looseObject({
			class: z.string(),
			vectorConfig: z.record(z.string(), responseVectorConfig).nullish(),
			vectorIndexType: z.string().nullish(),
			vectorIndexConfig: z.record(z.string(), z.json()).nullish(),
			shardingConfig: z.record(z.string(), z.json()).nullish(),
			replicationConfig: responseReplicationConfig.nullish(),
			invertedIndexConfig: responseInvertedIndexConfig.nullish(),
			multiTenancyConfig: responseMultiTenancyConfig.nullish(),
			objectTtlConfig: responseObjectTtlConfig.nullish(),
			vectorizer: z.string().nullish(),
			moduleConfig: z.record(z.string(), z.json()).nullish(),
			description: z.string().nullish(),
			properties: z.array(responseProperty).nullish(),
		}),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'schema.objectsPropertiesAdd': operation(
		'Add a property to a collection',
		'write',
		z.strictObject({ className: segment, body: requestProperty }),
		z.looseObject({
			dataType: z.array(z.string()).nullish(),
			description: z.string().nullish(),
			moduleConfig: z.record(z.string(), z.json()).nullish(),
			name: z.string(),
			indexInverted: z.boolean().nullish(),
			bucketGeneration: z.int().nullish(),
			searchableBlockmax: z.boolean().nullish(),
			indexFilterable: z.boolean().nullish(),
			indexSearchable: z.boolean().nullish(),
			indexRangeFilters: z.boolean().nullish(),
			tokenization: z
				.enum([
					'word',
					'lowercase',
					'whitespace',
					'field',
					'trigram',
					'gse',
					'kagome_kr',
					'kagome_ja',
					'gse_ch',
				])
				.nullish(),
			nestedProperties: z.array(responseNestedProperty).nullish(),
			disableDuplicatedReferences: z.boolean().nullish(),
			textAnalyzer: responseTextAnalyzerConfig.nullish(),
		}),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/properties`,
			method: 'POST',
			body: a.body,
		}),
	),
	'schema.objectsIndexUpsert': operation(
		"Declaratively create or migrate a property's inverted index",
		'destructive',
		z.strictObject({
			className: segment,
			propertyName: segment,
			indexName: segment,
			tenants: z.array(z.string()).optional(),
			body: requestIndexUpsertRequest,
		}),
		z
			.looseObject({
				taskId: z.string().nullish(),
				status: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['taskId', 'status'].includes(k)),
			),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/properties/${encodeURIComponent(a['propertyName'])}/index/${encodeURIComponent(a['indexName'])}`,
			method: 'PUT',
			query: { tenants: a['tenants'] },
			body: a.body,
		}),
	),
	'schema.objectsPropertiesDelete': operation(
		"Delete a property's inverted index",
		'destructive',
		z.strictObject({
			className: segment,
			propertyName: segment,
			indexName: segment,
		}),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/properties/${encodeURIComponent(a['propertyName'])}/index/${encodeURIComponent(a['indexName'])}`,
			method: 'DELETE',
			receipt: 200,
		}),
	),
	'schema.objectsIndexRebuild': operation(
		"Rebuild a property's inverted index with unchanged configuration",
		'destructive',
		z.strictObject({
			className: segment,
			propertyName: segment,
			indexName: segment,
			tenants: z.array(z.string()).optional(),
		}),
		z
			.looseObject({
				taskId: z.string().nullish(),
				status: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['taskId', 'status'].includes(k)),
			),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/properties/${encodeURIComponent(a['propertyName'])}/index/${encodeURIComponent(a['indexName'])}/rebuild`,
			method: 'POST',
			query: { tenants: a['tenants'] },
		}),
	),
	'schema.objectsIndexCancel': operation(
		"Cancel the in-flight reindex task on a property's inverted index",
		'destructive',
		z.strictObject({
			className: segment,
			propertyName: segment,
			indexName: segment,
		}),
		z
			.looseObject({
				taskId: z.string().nullish(),
				status: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['taskId', 'status'].includes(k)),
			),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/properties/${encodeURIComponent(a['propertyName'])}/index/${encodeURIComponent(a['indexName'])}/cancel`,
			method: 'POST',
		}),
	),
	'schema.objectsVectorsDelete': operation(
		"Delete a collection's vector index.",
		'destructive',
		z.strictObject({ className: segment, vectorIndexName: segment }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/vectors/${encodeURIComponent(a['vectorIndexName'])}/index`,
			method: 'DELETE',
			receipt: 200,
		}),
	),
	'schema.objectsShardsUpdate': operation(
		'Update a shard status',
		'destructive',
		z.strictObject({
			className: segment,
			shardName: segment,
			body: z.strictObject({ status: z.string().optional() }),
		}),
		z
			.looseObject({ status: z.string().nullish() })
			.refine((v) => Object.keys(v).some((k) => ['status'].includes(k))),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/shards/${encodeURIComponent(a['shardName'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'tenants.create': operation(
		'Create a new tenant',
		'write',
		z.strictObject({ className: segment, body: z.array(requestTenant) }),
		z.array(responseTenant),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/tenants`,
			method: 'POST',
			body: a.body,
		}),
	),
	'tenants.update': operation(
		'Update a tenant',
		'destructive',
		z.strictObject({ className: segment, body: z.array(requestTenant) }),
		z.array(responseTenant),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/tenants`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'tenants.delete': operation(
		'Delete tenants',
		'destructive',
		z.strictObject({ className: segment, body: z.array(z.string()) }),
		z.strictObject({ httpStatus: z.literal(200) }),
		(a) => ({
			path: `/v1/schema/${encodeURIComponent(a['className'])}/tenants`,
			method: 'DELETE',
			body: a.body,
			receipt: 200,
		}),
	),
	'aliases.create': operation(
		'Create a new alias',
		'write',
		z.strictObject({ body: requestAlias }),
		z
			.looseObject({ alias: z.string().nullish(), class: z.string().nullish() })
			.refine((v) =>
				Object.keys(v).some((k) => ['alias', 'class'].includes(k)),
			),
		(a) => ({ path: `/v1/aliases`, method: 'POST', body: a.body }),
	),
	'aliases.update': operation(
		'Update an alias',
		'destructive',
		z.strictObject({
			aliasName: segment,
			body: z.strictObject({ class: z.string().optional() }),
		}),
		z
			.looseObject({ alias: z.string().nullish(), class: z.string().nullish() })
			.refine((v) =>
				Object.keys(v).some((k) => ['alias', 'class'].includes(k)),
			),
		(a) => ({
			path: `/v1/aliases/${encodeURIComponent(a['aliasName'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'aliases.delete': operation(
		'Delete an alias',
		'destructive',
		z.strictObject({ aliasName: segment }),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/aliases/${encodeURIComponent(a['aliasName'])}`,
			method: 'DELETE',
			receipt: 204,
		}),
	),
	'namespaces.createNamespace': operation(
		'Create a new namespace',
		'write',
		z.strictObject({
			namespace_id: segment,
			body: requestNamespaceCreateRequest,
		}),
		z
			.looseObject({
				name: z.string().nullish(),
				home_nodes: z.array(z.string()).nullish(),
				home_node: z.string().nullish(),
				state: z
					.enum(['active', 'suspended', 'resuming', 'deleting'])
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['name', 'home_nodes', 'home_node', 'state'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/namespaces/${encodeURIComponent(a['namespace_id'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'namespaces.updateNamespace': operation(
		'Update a namespace',
		'destructive',
		z.strictObject({
			namespace_id: segment,
			body: requestNamespaceUpdateRequest,
		}),
		z
			.looseObject({
				name: z.string().nullish(),
				home_nodes: z.array(z.string()).nullish(),
				home_node: z.string().nullish(),
				state: z
					.enum(['active', 'suspended', 'resuming', 'deleting'])
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['name', 'home_nodes', 'home_node', 'state'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/namespaces/${encodeURIComponent(a['namespace_id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'namespaces.deleteNamespace': operation(
		'Delete a namespace',
		'destructive',
		z.strictObject({ namespace_id: segment }),
		z.strictObject({ httpStatus: z.literal(202) }),
		(a) => ({
			path: `/v1/namespaces/${encodeURIComponent(a['namespace_id'])}`,
			method: 'DELETE',
			receipt: 202,
		}),
	),
	'namespaces.suspendNamespace': operation(
		'Suspend a namespace',
		'destructive',
		z.strictObject({ namespace_id: segment }),
		z.strictObject({ httpStatus: z.literal(202) }),
		(a) => ({
			path: `/v1/namespaces/${encodeURIComponent(a['namespace_id'])}/suspend`,
			method: 'POST',
			receipt: 202,
		}),
	),
	'namespaces.resumeNamespace': operation(
		'Resume a namespace',
		'write',
		z.strictObject({ namespace_id: segment }),
		z.strictObject({ httpStatus: z.literal(202) }),
		(a) => ({
			path: `/v1/namespaces/${encodeURIComponent(a['namespace_id'])}/resume`,
			method: 'POST',
			receipt: 202,
		}),
	),
	'backups.create': operation(
		'Create a backup',
		'destructive',
		z.strictObject({ backend: segment, body: requestBackupCreateRequest }),
		z
			.looseObject({
				id: z.string().nullish(),
				classes: z.array(z.string()).nullish(),
				backend: z.string().nullish(),
				bucket: z.string().nullish(),
				path: z.string().nullish(),
				error: z.string().nullish(),
				status: z
					.enum([
						'STARTED',
						'TRANSFERRING',
						'TRANSFERRED',
						'FINALIZING',
						'SUCCESS',
						'FAILED',
						'CANCELLING',
						'CANCELED',
					])
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['id', 'classes', 'backend', 'bucket', 'path', 'status'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/backups/${encodeURIComponent(a['backend'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'backups.cancel': operation(
		'Cancel a backup',
		'destructive',
		z.strictObject({
			backend: segment,
			id: segment,
			bucket: z.string().optional(),
			path: z.string().optional(),
		}),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/backups/${encodeURIComponent(a['backend'])}/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			query: { bucket: a['bucket'], path: a['path'] },
			receipt: 204,
		}),
	),
	'backups.restore': operation(
		'Restore from a backup',
		'destructive',
		z.strictObject({
			backend: segment,
			id: segment,
			body: requestBackupRestoreRequest,
		}),
		z
			.looseObject({
				id: z.string().nullish(),
				classes: z.array(z.string()).nullish(),
				backend: z.string().nullish(),
				path: z.string().nullish(),
				error: z.string().nullish(),
				status: z
					.enum([
						'STARTED',
						'TRANSFERRING',
						'TRANSFERRED',
						'FINALIZING',
						'SUCCESS',
						'FAILED',
						'CANCELLING',
						'CANCELED',
					])
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['id', 'classes', 'backend', 'path', 'status'].includes(k),
				),
			),
		(a) => ({
			path: `/v1/backups/${encodeURIComponent(a['backend'])}/${encodeURIComponent(a['id'])}/restore`,
			method: 'POST',
			body: a.body,
		}),
	),
	'backups.restoreCancel': operation(
		'Cancel a backup restoration',
		'destructive',
		z.strictObject({
			backend: segment,
			id: segment,
			bucket: z.string().optional(),
			path: z.string().optional(),
		}),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/backups/${encodeURIComponent(a['backend'])}/${encodeURIComponent(a['id'])}/restore`,
			method: 'DELETE',
			query: { bucket: a['bucket'], path: a['path'] },
			receipt: 204,
		}),
	),
	'export.create': operation(
		'Start a new export',
		'destructive',
		z.strictObject({ backend: segment, body: requestExportCreateRequest }),
		z
			.looseObject({
				id: z.string().nullish(),
				backend: z.string().nullish(),
				path: z.string().nullish(),
				status: z.enum(['STARTED']).nullish(),
				startedAt: z.string().nullish(),
				classes: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['id', 'backend', 'path', 'status', 'startedAt', 'classes'].includes(
						k,
					),
				),
			),
		(a) => ({
			path: `/v1/export/${encodeURIComponent(a['backend'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'export.cancel': operation(
		'Cancel an export',
		'destructive',
		z.strictObject({ backend: segment, id: segment }),
		z.strictObject({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/v1/export/${encodeURIComponent(a['backend'])}/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
			receipt: 204,
		}),
	),
	'classifications.post': operation(
		'Start a classification',
		'destructive',
		z.strictObject({ body: requestClassification }),
		z
			.looseObject({
				id: z.string().nullish(),
				class: z.string().nullish(),
				classifyProperties: z.array(z.string()).nullish(),
				basedOnProperties: z.array(z.string()).nullish(),
				status: z.enum(['running', 'completed', 'failed']).nullish(),
				meta: responseClassificationMeta.nullish(),
				type: z.string().nullish(),
				settings: z.record(z.string(), z.json()).nullish(),
				error: z.string().nullish(),
				filters: z
					.looseObject({
						sourceWhere: responseWhereFilter.nullish(),
						trainingSetWhere: responseWhereFilter.nullish(),
						targetWhere: responseWhereFilter.nullish(),
					})
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'id',
						'class',
						'classifyProperties',
						'basedOnProperties',
						'status',
						'meta',
						'type',
						'settings',
						'filters',
					].includes(k),
				),
			),
		(a) => ({ path: `/v1/classifications/`, method: 'POST', body: a.body }),
	),
	'objects.create': operation(
		'Create an object',
		'write',
		z.strictObject({
			consistency_level: z.string().optional(),
			body: z.strictObject({
				class: z.string(),
				vectorWeights: z.record(z.string(), z.json()).optional(),
				properties: z.record(z.string(), z.json()).optional(),
				id: z.string().optional(),
				creationTimeUnix: z.int().optional(),
				lastUpdateTimeUnix: z.int().optional(),
				vector: z.array(z.number()).optional(),
				vectors: z
					.record(z.string(), z.record(z.string(), z.json()))
					.optional(),
				tenant: z.string().optional(),
				additional: z
					.record(z.string(), z.record(z.string(), z.json()))
					.optional(),
			}),
		}),
		z
			.looseObject({
				class: z.string().nullish(),
				vectorWeights: z.record(z.string(), z.json()).nullish(),
				properties: z.record(z.string(), z.json()).nullish(),
				id: z.string().nullish(),
				creationTimeUnix: z.int().nullish(),
				lastUpdateTimeUnix: z.int().nullish(),
				vector: z.array(z.number()).nullish(),
				vectors: z.record(z.string(), z.record(z.string(), z.json())).nullish(),
				tenant: z.string().nullish(),
				additional: z
					.record(z.string(), z.record(z.string(), z.json()))
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'class',
						'vectorWeights',
						'properties',
						'id',
						'creationTimeUnix',
						'lastUpdateTimeUnix',
						'vector',
						'vectors',
						'tenant',
						'additional',
					].includes(k),
				),
			),
		(a) => ({
			path: `/v1/objects`,
			method: 'POST',
			query: { consistency_level: a['consistency_level'] },
			body: a.body,
		}),
	),
};
export const weaviateEndpoints = {
	meta: { get: operations['meta.get'].endpoint },
	weaviate: {
		wellknownLiveness: operations['weaviate.wellknownLiveness'].endpoint,
		wellknownReadiness: operations['weaviate.wellknownReadiness'].endpoint,
	},
	replication: {
		replicationDetails: operations['replication.replicationDetails'].endpoint,
		listReplication: operations['replication.listReplication'].endpoint,
		getCollectionShardingState:
			operations['replication.getCollectionShardingState'].endpoint,
		getReplicationScalePlan:
			operations['replication.getReplicationScalePlan'].endpoint,
		getRebalancePlan: operations['replication.getRebalancePlan'].endpoint,
		replicate: operations['replication.replicate'].endpoint,
		deleteAllReplications:
			operations['replication.deleteAllReplications'].endpoint,
		forceDeleteReplications:
			operations['replication.forceDeleteReplications'].endpoint,
		deleteReplication: operations['replication.deleteReplication'].endpoint,
		cancelReplication: operations['replication.cancelReplication'].endpoint,
		applyReplicationScalePlan:
			operations['replication.applyReplicationScalePlan'].endpoint,
		createRebalancePlan: operations['replication.createRebalancePlan'].endpoint,
		deleteRebalancePlan: operations['replication.deleteRebalancePlan'].endpoint,
		stopRebalancePlan: operations['replication.stopRebalancePlan'].endpoint,
	},
	users: {
		getOwnInfo: operations['users.getOwnInfo'].endpoint,
		listAllUsers: operations['users.listAllUsers'].endpoint,
		getUserInfo: operations['users.getUserInfo'].endpoint,
		deleteUser: operations['users.deleteUser'].endpoint,
		activateUser: operations['users.activateUser'].endpoint,
		deactivateUser: operations['users.deactivateUser'].endpoint,
		setUserExpiration: operations['users.setUserExpiration'].endpoint,
	},
	authz: {
		getRoles: operations['authz.getRoles'].endpoint,
		getRole: operations['authz.getRole'].endpoint,
		hasPermission: operations['authz.hasPermission'].endpoint,
		getUsersForRole: operations['authz.getUsersForRole'].endpoint,
		getGroupsForRole: operations['authz.getGroupsForRole'].endpoint,
		getRolesForUser: operations['authz.getRolesForUser'].endpoint,
		getRolesForGroup: operations['authz.getRolesForGroup'].endpoint,
		getGroups: operations['authz.getGroups'].endpoint,
		createRole: operations['authz.createRole'].endpoint,
		addPermissions: operations['authz.addPermissions'].endpoint,
		removePermissions: operations['authz.removePermissions'].endpoint,
		deleteRole: operations['authz.deleteRole'].endpoint,
		assignRoleToUser: operations['authz.assignRoleToUser'].endpoint,
		revokeRoleFromUser: operations['authz.revokeRoleFromUser'].endpoint,
		assignRoleToGroup: operations['authz.assignRoleToGroup'].endpoint,
		revokeRoleFromGroup: operations['authz.revokeRoleFromGroup'].endpoint,
	},
	objects: {
		list: operations['objects.list'].endpoint,
		classGet: operations['objects.classGet'].endpoint,
		validate: operations['objects.validate'].endpoint,
		classDelete: operations['objects.classDelete'].endpoint,
		classPut: operations['objects.classPut'].endpoint,
		classPatch: operations['objects.classPatch'].endpoint,
		classReferencesCreate: operations['objects.classReferencesCreate'].endpoint,
		classReferencesPut: operations['objects.classReferencesPut'].endpoint,
		classReferencesDelete: operations['objects.classReferencesDelete'].endpoint,
		create: operations['objects.create'].endpoint,
	},
	tokenize: { tokenize: operations['tokenize.tokenize'].endpoint },
	schema: {
		dump: operations['schema.dump'].endpoint,
		objectsGet: operations['schema.objectsGet'].endpoint,
		objectsIndexesGet: operations['schema.objectsIndexesGet'].endpoint,
		objectsPropertiesTokenize:
			operations['schema.objectsPropertiesTokenize'].endpoint,
		objectsShardsGet: operations['schema.objectsShardsGet'].endpoint,
		objectsCreate: operations['schema.objectsCreate'].endpoint,
		objectsDelete: operations['schema.objectsDelete'].endpoint,
		objectsUpdate: operations['schema.objectsUpdate'].endpoint,
		objectsPropertiesAdd: operations['schema.objectsPropertiesAdd'].endpoint,
		objectsIndexUpsert: operations['schema.objectsIndexUpsert'].endpoint,
		objectsPropertiesDelete:
			operations['schema.objectsPropertiesDelete'].endpoint,
		objectsIndexRebuild: operations['schema.objectsIndexRebuild'].endpoint,
		objectsIndexCancel: operations['schema.objectsIndexCancel'].endpoint,
		objectsVectorsDelete: operations['schema.objectsVectorsDelete'].endpoint,
		objectsShardsUpdate: operations['schema.objectsShardsUpdate'].endpoint,
	},
	tenants: {
		get: operations['tenants.get'].endpoint,
		getOne: operations['tenants.getOne'].endpoint,
		create: operations['tenants.create'].endpoint,
		update: operations['tenants.update'].endpoint,
		delete: operations['tenants.delete'].endpoint,
	},
	aliases: {
		get: operations['aliases.get'].endpoint,
		getAlias: operations['aliases.getAlias'].endpoint,
		create: operations['aliases.create'].endpoint,
		update: operations['aliases.update'].endpoint,
		delete: operations['aliases.delete'].endpoint,
	},
	namespaces: {
		listNamespaces: operations['namespaces.listNamespaces'].endpoint,
		getNamespace: operations['namespaces.getNamespace'].endpoint,
		createNamespace: operations['namespaces.createNamespace'].endpoint,
		updateNamespace: operations['namespaces.updateNamespace'].endpoint,
		deleteNamespace: operations['namespaces.deleteNamespace'].endpoint,
		suspendNamespace: operations['namespaces.suspendNamespace'].endpoint,
		resumeNamespace: operations['namespaces.resumeNamespace'].endpoint,
	},
	backups: {
		list: operations['backups.list'].endpoint,
		createStatus: operations['backups.createStatus'].endpoint,
		restoreStatus: operations['backups.restoreStatus'].endpoint,
		create: operations['backups.create'].endpoint,
		cancel: operations['backups.cancel'].endpoint,
		restore: operations['backups.restore'].endpoint,
		restoreCancel: operations['backups.restoreCancel'].endpoint,
	},
	export: {
		status: operations['export.status'].endpoint,
		create: operations['export.create'].endpoint,
		cancel: operations['export.cancel'].endpoint,
	},
	cluster: { getStatistics: operations['cluster.getStatistics'].endpoint },
	nodes: {
		get: operations['nodes.get'].endpoint,
		getClass: operations['nodes.getClass'].endpoint,
	},
	distributedTasks: { get: operations['distributedTasks.get'].endpoint },
	classifications: {
		get: operations['classifications.get'].endpoint,
		post: operations['classifications.post'].endpoint,
	},
	aggregate: { aggregate: operations['aggregate.aggregate'].endpoint },
	search: {
		bm25: operations['search.bm25'].endpoint,
		hybrid: operations['search.hybrid'].endpoint,
		nearObject: operations['search.nearObject'].endpoint,
		nearText: operations['search.nearText'].endpoint,
		nearVector: operations['search.nearVector'].endpoint,
	},
	batch: {
		objectsCreate: operations['batch.objectsCreate'].endpoint,
		objectsDelete: operations['batch.objectsDelete'].endpoint,
		referencesCreate: operations['batch.referencesCreate'].endpoint,
	},
	graphql: {
		post: operations['graphql.post'].endpoint,
		batch: operations['graphql.batch'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const weaviateEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const weaviateEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const weaviateEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const weaviateEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
