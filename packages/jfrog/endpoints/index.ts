import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { JFrogContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		JFrogContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				'Invalid JFrog input at ' +
					String(issue?.path[0] ?? 'root') +
					' (' +
					issue?.code +
					')',
			);
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected JFrog response. ' +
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

const nestedPath = z
	.string()
	.refine((value) =>
		value.split('/').every((p) => segment.safeParse(p).success),
	);
const responsePlatformServiceInstance = z
	.object({
		service_id: z.string().nullish(),
		name: z.string().nullish(),
		type: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) => ['service_id', 'name', 'type'].includes(k)),
	);
const responseCopyOrMoveMessage = z.object({
	level: z.enum(['INFO', 'WARNING', 'ERROR']).nullish(),
	message: z.string().nullish(),
});
const responseCopyOrMoveResult = z
	.object({ messages: z.array(responseCopyOrMoveMessage).nullish() })
	.refine((v) => Object.keys(v).some((k) => ['messages'].includes(k)));
const requestPackageTypeLocal = z.enum([
	'alpine',
	'cargo',
	'composer',
	'bower',
	'chef',
	'cocoapods',
	'conan',
	'conda',
	'cran',
	'debian',
	'docker',
	'helm',
	'helmoci',
	'huggingfaceml',
	'gems',
	'gitlfs',
	'go',
	'gradle',
	'ivy',
	'maven',
	'npm',
	'nuget',
	'oci',
	'opkg',
	'pub',
	'puppet',
	'pypi',
	'rpm',
	'sbt',
	'swift',
	'terraform',
	'terraformbackend',
	'vagrant',
	'ansible',
	'generic',
]);
const requestChecksumPolicyType = z.enum([
	'client-checksums',
	'server-generated-checksums',
]);
const requestLocalRepositoryConfiguration = z.strictObject({
	key: z.string(),
	rclass: z.enum(['local']),
	projectKey: z.string().optional(),
	environments: z.array(z.string()).optional(),
	packageType: requestPackageTypeLocal.optional(),
	description: z.string().optional(),
	notes: z.string().optional(),
	includesPattern: z.string().optional(),
	excludesPattern: z.string().optional(),
	repoLayoutRef: z.string().optional(),
	debianTrivialLayout: z.boolean().optional(),
	checksumPolicyType: requestChecksumPolicyType.optional(),
	handleReleases: z.boolean().optional(),
	handleSnapshots: z.boolean().optional(),
	maxUniqueSnapshots: z.int().optional(),
	maxUniqueTags: z.int().optional(),
	snapshotVersionBehavior: z
		.enum(['unique', 'non-unique', 'deployer'])
		.optional(),
	suppressPomConsistencyChecks: z.boolean().optional(),
	blackedOut: z.boolean().optional(),
	xrayIndex: z.boolean().optional(),
	propertySets: z.array(z.string()).optional(),
	archiveBrowsingEnabled: z.boolean().optional(),
	calculateYumMetadata: z.boolean().optional(),
	yumRootDepth: z.int().optional(),
	dockerApiVersion: z.enum(['V2']).optional(),
	terraformType: z.enum(['MODULE', 'PROVIDER']).optional(),
	enableFileListsIndexing: z.string().optional(),
	optionalIndexCompressionFormats: z.array(z.string()).optional(),
	downloadRedirect: z.string().optional(),
	cdnRedirect: z.string().optional(),
	blockPushingSchema1: z.string().optional(),
	primaryKeyPairRef: z.string().optional(),
	secondaryKeyPairRef: z.string().optional(),
	forceNugetAuthentication: z.boolean().optional(),
	forceP2Authentication: z.boolean().optional(),
	forceConanAuthentication: z.boolean().optional(),
	encryptStates: z.boolean().optional(),
	priorityResolution: z.string().optional(),
	contentSynchronisation: z.record(z.string(), z.json()).optional(),
});
const requestPackageTypeRemote = z.enum([
	'alpine',
	'cargo',
	'composer',
	'bower',
	'chef',
	'cocoapods',
	'conan',
	'conda',
	'cran',
	'debian',
	'docker',
	'helm',
	'helmoci',
	'huggingfaceml',
	'gems',
	'gitlfs',
	'go',
	'gradle',
	'ivy',
	'maven',
	'npm',
	'nuget',
	'oci',
	'opkg',
	'pub',
	'puppet',
	'pypi',
	'rpm',
	'sbt',
	'swift',
	'terraform',
	'ansible',
	'generic',
]);
const requestRemoteRepoChecksumPolicyType = z.enum([
	'generate-if-absent',
	'fail',
	'ignore-and-generate',
	'pass-thru',
]);
const requestRemoteRepositoryConfiguration = z.strictObject({
	key: z.string(),
	rclass: z.enum(['remote']),
	url: z.string().optional(),
	projectScopedReadUpstream: z.boolean().optional(),
	upstreamRepoKey: z.string().optional(),
	upstreamProjectKey: z.string().optional(),
	projectKey: z.string().optional(),
	environments: z.array(z.string()).optional(),
	packageType: requestPackageTypeRemote.optional(),
	username: z.string().optional(),
	password: z.string().optional(),
	proxy: z.string().optional(),
	disableProxy: z.boolean().optional(),
	description: z.string().optional(),
	notes: z.string().optional(),
	includesPattern: z.string().optional(),
	excludesPattern: z.string().optional(),
	repoLayoutRef: z.string().optional(),
	remoteRepoLayoutRef: z.string().optional(),
	remoteRepoChecksumPolicyType: requestRemoteRepoChecksumPolicyType.optional(),
	handleReleases: z.boolean().optional(),
	handleSnapshots: z.boolean().optional(),
	maxUniqueSnapshots: z.int().optional(),
	suppressPomConsistencyChecks: z.boolean().optional(),
	hardFail: z.boolean().optional(),
	offline: z.boolean().optional(),
	blackedOut: z.boolean().optional(),
	storeArtifactsLocally: z.boolean().optional(),
	socketTimeoutMillis: z.int().optional(),
	localAddress: z.string().optional(),
	retrievalCachePeriodSecs: z.int().optional(),
	missedRetrievalCachePeriodSecs: z.int().optional(),
	unusedArtifactsCleanupPeriodHours: z.int().optional(),
	assumedOfflinePeriodSecs: z.int().optional(),
	fetchJarsEagerly: z.boolean().optional(),
	fetchSourcesEagerly: z.boolean().optional(),
	shareConfiguration: z.boolean().optional(),
	synchronizeProperties: z.boolean().optional(),
	blockMismatchingMimeTypes: z.boolean().optional(),
	xrayIndex: z.boolean().optional(),
	propertySets: z.array(z.string()).optional(),
	allowAnyHostAuth: z.boolean().optional(),
	enableCookieManagement: z.boolean().optional(),
	enableTokenAuthentication: z.boolean().optional(),
	contentSynchronisation: z.record(z.string(), z.json()).optional(),
});
const requestPackageTypeVirtual = z.enum([
	'alpine',
	'composer',
	'bower',
	'chef',
	'conan',
	'conda',
	'cran',
	'debian',
	'docker',
	'helm',
	'helmoci',
	'huggingfaceml',
	'gems',
	'gitlfs',
	'go',
	'gradle',
	'ivy',
	'maven',
	'npm',
	'nuget',
	'oci',
	'pub',
	'puppet',
	'pypi',
	'rpm',
	'sbt',
	'swift',
	'terraform',
	'ansible',
	'generic',
]);
const requestPomRepositoryReferencesCleanupPolicy = z.enum([
	'discard_active_reference',
	'discard_any_reference',
	'nothing',
]);
const requestVirtualRepositoryConfiguration = z.strictObject({
	key: z.string(),
	rclass: z.enum(['virtual']),
	projectKey: z.string().optional(),
	environments: z.array(z.string()).optional(),
	packageType: requestPackageTypeVirtual.optional(),
	repositories: z.array(z.string()),
	description: z.string().optional(),
	notes: z.string().optional(),
	includesPattern: z.string().optional(),
	excludesPattern: z.string().optional(),
	repoLayoutRef: z.string().optional(),
	debianTrivialLayout: z.boolean().optional(),
	debianDefaultArchitectures: z.string().optional(),
	artifactoryRequestsCanRetrieveRemoteArtifacts: z.boolean().optional(),
	keyPair: z.string().optional(),
	pomRepositoryReferencesCleanupPolicy:
		requestPomRepositoryReferencesCleanupPolicy.optional(),
	defaultDeploymentRepo: z.string().optional(),
	optionalIndexCompressionFormats: z.array(z.string()).optional(),
	forceMavenAuthentication: z.boolean().optional(),
	externalDependenciesEnabled: z.boolean().optional(),
	externalDependenciesPatterns: z.array(z.string()).optional(),
	externalDependenciesRemoteRepo: z.string().optional(),
	primaryKeyPairRef: z.string().optional(),
	secondaryKeyPairRef: z.string().optional(),
});
const requestPackageTypeFederated = z.enum([
	'alpine',
	'maven',
	'gradle',
	'ivy',
	'sbt',
	'helm',
	'helmoci',
	'huggingfaceml',
	'cargo',
	'cocoapods',
	'opkg',
	'rpm',
	'nuget',
	'cran',
	'gems',
	'npm',
	'bower',
	'debian',
	'composer',
	'oci',
	'pypi',
	'docker',
	'vagrant',
	'gitlfs',
	'go',
	'ansible',
	'conan',
	'conda',
	'chef',
	'puppet',
	'generic',
]);
const requestFederatedRepositoryConfiguration = z.strictObject({
	key: z.string(),
	rclass: z.enum(['federated']),
	projectKey: z.string().optional(),
	environments: z.array(z.string()).optional(),
	packageType: requestPackageTypeFederated.optional(),
	members: z
		.array(
			z.strictObject({
				url: z.string().optional(),
				enabled: z.string().optional(),
			}),
		)
		.optional(),
	description: z.string().optional(),
	proxy: z.string().optional(),
	disableProxy: z.boolean().optional(),
	notes: z.string().optional(),
	includesPattern: z.string().optional(),
	excludesPattern: z.string().optional(),
	repoLayoutRef: z.string().optional(),
	debianTrivialLayout: z.boolean().optional(),
	checksumPolicyType: requestChecksumPolicyType.optional(),
	handleReleases: z.boolean().optional(),
	handleSnapshots: z.boolean().optional(),
	maxUniqueSnapshots: z.int().optional(),
	maxUniqueTags: z.int().optional(),
	snapshotVersionBehavior: z
		.enum(['unique', 'non-unique', 'deployer'])
		.optional(),
	suppressPomConsistencyChecks: z.boolean().optional(),
	blackedOut: z.boolean().optional(),
	xrayIndex: z.boolean().optional(),
	propertySets: z.array(z.string()).optional(),
	archiveBrowsingEnabled: z.boolean().optional(),
	calculateYumMetadata: z.boolean().optional(),
	yumRootDepth: z.int().optional(),
	dockerApiVersion: z.enum(['V2']).optional(),
	enableFileListsIndexing: z.string().optional(),
	optionalIndexCompressionFormats: z.array(z.string()).optional(),
	downloadRedirect: z.string().optional(),
	cdnRedirect: z.string().optional(),
	blockPushingSchema1: z.string().optional(),
	primaryKeyPairRef: z.string().optional(),
	secondaryKeyPairRef: z.string().optional(),
	priorityResolution: z.boolean().optional(),
});
const requestRepositoryConfiguration = z.union([
	requestLocalRepositoryConfiguration,
	requestRemoteRepositoryConfiguration,
	requestVirtualRepositoryConfiguration,
	requestFederatedRepositoryConfiguration,
]);
const requestReleaseNotes = z.strictObject({
	content: z.string(),
	syntax: z.enum(['markdown', 'asciidoc', 'plain_text']).optional(),
});
const requestReleaseBundleMapping = z.strictObject({
	input: z.string(),
	output: z.string(),
});
const requestReleaseBundleAddedProperty = z.strictObject({
	key: z.string(),
	values: z.array(z.json()).optional(),
});
const requestReleaseBundleQuery = z.strictObject({
	aql: z.string(),
	query_name: z.string().optional(),
	mappings: z.array(requestReleaseBundleMapping).optional(),
	added_props: z.array(requestReleaseBundleAddedProperty).optional(),
	exclude_props_patterns: z.array(z.string()).optional(),
});
const requestReleaseBundleSpec = z.strictObject({
	queries: z.array(requestReleaseBundleQuery),
	project_key: z.string().optional(),
});
const requestReleaseBundleCreation = z.strictObject({
	name: z.string(),
	version: z.string(),
	dry_run: z.boolean().optional(),
	sign_immediately: z.boolean().optional(),
	signing_key_alias: z.string().optional(),
	storing_repository: z.string().optional(),
	description: z.string().optional(),
	release_notes: requestReleaseNotes.optional(),
	spec: requestReleaseBundleSpec,
});
const responseReleaseNotes = z.object({
	content: z.string(),
	syntax: z.enum(['markdown', 'asciidoc', 'plain_text']).nullish(),
});
const responseReleaseBundleAddedProperty = z.object({
	key: z.string(),
	values: z.array(z.json()).nullish(),
});
const responseReleaseBundleQuery = z.object({
	aql: z.string(),
	query_name: z.string().nullish(),
	mappings: z
		.array(z.object({ input: z.string(), output: z.string() }))
		.nullish(),
	added_props: z.array(responseReleaseBundleAddedProperty).nullish(),
	exclude_props_patterns: z.array(z.string()).nullish(),
});
const responseReleaseBundleSpec = z.object({
	queries: z.array(responseReleaseBundleQuery),
	project_key: z.string().nullish(),
});
const responseReleaseBundleV1Version = z
	.object({
		name: z.string().nullish(),
		version: z.string().nullish(),
		storing_repository: z.string().nullish(),
		description: z.string().nullish(),
		release_notes: responseReleaseNotes.nullish(),
		created: z.string().nullish(),
		created_by: z.string().nullish(),
		state: z
			.enum(['OPEN', 'SIGNED', 'STORED', 'READY_FOR_DISTRIBUTION'])
			.nullish(),
		state_details: z.string().nullish(),
		archived: z.boolean().nullish(),
		artifacts_size: z.int().nullish(),
		xray_triggering_status: z
			.enum(['TRIGGERED', 'NOT_TRIGGERED', 'PENDING_TRIGGERING'])
			.nullish(),
		spec: responseReleaseBundleSpec.nullish(),
		artifacts: z
			.array(
				z.object({
					checksum: z.string().nullish(),
					source_artifactory_id: z.string().nullish(),
					sourceRepoPath: z.string().nullish(),
					targetRepoPath: z.string().nullish(),
					props: z.array(responseReleaseBundleAddedProperty).nullish(),
				}),
			)
			.nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'name',
				'version',
				'storing_repository',
				'description',
				'release_notes',
				'created',
				'created_by',
				'state',
				'state_details',
				'archived',
				'artifacts_size',
				'xray_triggering_status',
				'spec',
				'artifacts',
			].includes(k),
		),
	);
const requestDeleteDirectoryTrashPropertyRequest = z.strictObject({
	batchSize: z.int().optional(),
	pauseBetweenBatchesMs: z.int().optional(),
	batchesCount: z.int().optional(),
});
const responseDeleteDirectoryTrashPropertyResponse = z
	.object({ info: z.string().nullish() })
	.refine((v) => Object.keys(v).some((k) => ['info'].includes(k)));
const requestDistributionRule = z.strictObject({
	site_name: z.string().optional(),
	city_name: z.string().optional(),
	country_codes: z.array(z.string()).optional(),
	priority: z.enum(['low', 'medium', 'high']).optional(),
});
const requestDeleteReleaseBundleRequest = z.strictObject({
	dry_run: z.boolean().optional(),
	distribution_rules: z.array(requestDistributionRule).optional(),
	on_success: z.enum(['keep', 'delete']).optional(),
});
const responseDistributionResponse = z
	.object({
		id: z.int().nullish(),
		sites: z.array(responsePlatformServiceInstance).nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['id', 'sites'].includes(k)));
const responseRemoveRepositorySuccessReport = z.object({
	repoKey: z.string(),
	statusMsg: z.string(),
	deletedArtifactsCount: z.int(),
	success: z.boolean(),
});
const responseRemoveRepositoryFailureReport = z.object({
	repoKey: z.string(),
	statusMsg: z.string(),
	deletedArtifactsCount: z.int(),
	deleteArtifactsFailureCount: z.int(),
	errors: z.array(z.object({ status: z.int(), message: z.string() })),
	success: z.boolean(),
});
const responseRepoBulkRemovalReport = z.object({
	statusMessage: z.string(),
	reports: z.array(
		z.union([
			responseRemoveRepositorySuccessReport.extend({
				success: z.literal(true),
			}),
			responseRemoveRepositoryFailureReport.extend({
				success: z.literal(false),
			}),
		]),
	),
});
const requestDistributeByLastDaysRequest = z.strictObject({
	date: z.string(),
	lastNumberOfDays: z.int(),
	edgeName: z.string(),
	autoCreateMissingRepositories: z.boolean().optional(),
	priority: z.enum(['low', 'medium', 'high']).optional(),
});
const responseDistributeByLastDaysResponse = z
	.object({
		totalTriggered: z.int().nullish(),
		triggered: z.array(z.string()).nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) => ['totalTriggered', 'triggered'].includes(k)),
	);
const requestDynamicDistributionRequest = z.strictObject({
	distribution_rules: z.array(requestDistributionRule),
	spec: z
		.strictObject({
			queries: z.array(z.json()).optional(),
			project_key: z.string().optional(),
		})
		.optional(),
});
const responseDynamicDistributionResponse = z.object({
	id: z.int().nullish(),
	sites: z.array(responsePlatformServiceInstance).nullish(),
	name: z.string(),
	version: z.string(),
});
const requestDistributionRequest = z.strictObject({
	dry_run: z.boolean().optional(),
	distribution_rules: z.array(requestDistributionRule).optional(),
	auto_create_missing_repositories: z.boolean().optional(),
});
const requestRBv2DistributionRequest = z.strictObject({
	dry_run: z.boolean().optional(),
	distribution_rules: z.array(requestDistributionRule).optional(),
	auto_create_missing_repositories: z.boolean().optional(),
	modifications: z.record(z.string(), z.json()).optional(),
	insecure_tls: z.boolean().optional(),
	include_evidence: z.boolean().optional(),
	priority: z.enum(['low', 'medium', 'high']).optional(),
});
const responseMessageStatusResponse = z
	.object({
		message: z.string().nullish(),
		status_code: z.int().nullish(),
		detail: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			['message', 'status_code', 'detail'].includes(k),
		),
	);
const responseDestinationPermission = z
	.object({
		id: z.string().nullish(),
		name: z.string().nullish(),
		resourceType: z.enum(['DESTINATION']).nullish(),
		distribution_destinations: z
			.array(
				z.object({
					siteName: z.string().nullish(),
					cityName: z.string().nullish(),
					countryCodes: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
		principals: z
			.object({
				users: z
					.record(z.string(), z.array(z.enum(['distribute', 'delete'])))
					.nullish(),
				groups: z
					.record(z.string(), z.array(z.enum(['distribute', 'delete'])))
					.nullish(),
			})
			.nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'id',
				'name',
				'resourceType',
				'distribution_destinations',
				'principals',
			].includes(k),
		),
	);
const responseBackgroundTask = z.object({
	id: z.string().nullish(),
	type: z.string().nullish(),
	state: z.enum(['scheduled', 'running', 'stopped', 'cancelled']).nullish(),
	description: z.string().nullish(),
	nodeId: z.string().nullish(),
	started: z.string().nullish(),
});
const responseBackgroundTasks = z
	.object({ tasks: z.array(responseBackgroundTask).nullish() })
	.refine((v) => Object.keys(v).some((k) => ['tasks'].includes(k)));
const responseChecksumReplicationStatus = z
	.object({
		checkBinaryExistenceAllowed: z.boolean().nullish(),
		trustUntil: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			['checkBinaryExistenceAllowed', 'trustUntil'].includes(k),
		),
	);
const responseConnectableReposResponse = z
	.object({
		repos: z.array(z.object({ repoKey: z.string().nullish() })).nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['repos'].includes(k)));
const responseEdgeNodesInfo = z
	.object({ edge_nodes: z.array(responsePlatformServiceInstance).nullish() })
	.refine((v) => Object.keys(v).some((k) => ['edge_nodes'].includes(k)));
const responseDistributionProgress = z
	.object({
		distribution_id: z.int().nullish(),
		status: z.string().nullish(),
		distributed_by: z.string().nullish(),
		started: z.string().nullish(),
		type: z.string().nullish(),
		priority: z.enum(['low', 'medium', 'high']).nullish(),
		edge_nodes: z
			.array(
				z.object({
					name: z.string().nullish(),
					service_id: z.string().nullish(),
					status: z.string().nullish(),
					priority: z.enum(['low', 'medium', 'high']).nullish(),
				}),
			)
			.nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'distribution_id',
				'status',
				'distributed_by',
				'started',
				'type',
				'priority',
				'edge_nodes',
			].includes(k),
		),
	);
const responseSystemInfo = z
	.object({
		version: z.string().nullish(),
		serviceId: z.string().nullish(),
		status: z.enum(['STABLE', 'UNSTABLE']).nullish(),
		message: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			['version', 'serviceId', 'status', 'message'].includes(k),
		),
	);
const responseProjectScopedConsumersResponse = z
	.object({
		consumers: z
			.array(
				z.object({
					repoKey: z.string().nullish(),
					projectKey: z.string().nullish(),
					projectName: z.string().nullish(),
					created: z.int().nullish(),
					stages: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['consumers'].includes(k)));
const responsePudTiming = z
	.object({
		startedAtMillis: z.int().nullish(),
		startedAt: z.string().nullish(),
		durationMillis: z.int().nullish(),
		duration: z.string().nullish(),
		lastUpdatedMillis: z.int().nullish(),
		lastUpdated: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'startedAtMillis',
				'startedAt',
				'durationMillis',
				'duration',
				'lastUpdatedMillis',
				'lastUpdated',
			].includes(k),
		),
	);
const responsePudReport = z
	.object({
		totalBinariesProcessed: z.int().nullish(),
		totalBinariesCleaned: z.int().nullish(),
		totalBytesCleaned: z.int().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'totalBinariesProcessed',
				'totalBinariesCleaned',
				'totalBytesCleaned',
			].includes(k),
		),
	);
const responsePudDirectoryInfo = z
	.object({
		name: z.string().nullish(),
		status: z.enum(['running', 'stopped', 'finished', 'error']).nullish(),
		binariesProcessed: z.int().nullish(),
		binariesCleaned: z.int().nullish(),
		bytesCleaned: z.int().nullish(),
		timing: responsePudTiming.nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'name',
				'status',
				'binariesProcessed',
				'binariesCleaned',
				'bytesCleaned',
				'timing',
			].includes(k),
		),
	);
const responsePudProcessStatus = z
	.object({
		status: z.enum(['running', 'stopped', 'finished', 'error']).nullish(),
		dryRun: z.boolean().nullish(),
		timing: responsePudTiming.nullish(),
		progress: z.string().nullish(),
		report: responsePudReport.nullish(),
		lastHandledDirectory: responsePudDirectoryInfo.nullish(),
		error: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'status',
				'dryRun',
				'timing',
				'progress',
				'report',
				'lastHandledDirectory',
			].includes(k),
		),
	);
const responseDistributionTrackerSimple = z
	.object({
		distribution_id: z.int().nullish(),
		status: z.string().nullish(),
		distributed_by: z.string().nullish(),
		started: z.string().nullish(),
		type: z.string().nullish(),
		priority: z.enum(['low', 'medium', 'high']).nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'distribution_id',
				'status',
				'distributed_by',
				'started',
				'type',
				'priority',
			].includes(k),
		),
	);
const responseReplicationTarget = z.object({
	url: z.string().nullish(),
	repoKey: z.string().nullish(),
	status: z
		.enum([
			'unknown',
			'never_run',
			'incomplete',
			'error',
			'warn',
			'ok',
			'inconsistent',
			'partial_failure',
		])
		.nullish(),
	lastCompleted: z.string().nullish(),
});
const responseReplicationRepositoryStatus = z.object({
	status: z
		.enum([
			'unknown',
			'never_run',
			'incomplete',
			'error',
			'warn',
			'ok',
			'inconsistent',
			'partial_failure',
		])
		.nullish(),
	lastCompleted: z.string().nullish(),
});
const responseReplicationStatus = z
	.object({
		status: z
			.enum([
				'unknown',
				'never_run',
				'incomplete',
				'error',
				'warn',
				'ok',
				'inconsistent',
				'partial_failure',
			])
			.nullish(),
		lastCompleted: z.string().nullish(),
		targets: z.array(responseReplicationTarget).nullish(),
		repositories: z
			.record(z.string(), responseReplicationRepositoryStatus)
			.nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			['status', 'lastCompleted', 'targets', 'repositories'].includes(k),
		),
	);
const responseRubyGemVersion = z
	.object({
		authors: z.string().nullish(),
		built_at: z.string().nullish(),
		created_at: z.string().nullish(),
		description: z.string().nullish(),
		downloads_count: z.int().nullish(),
		metadata: z.record(z.string(), z.json()).nullish(),
		number: z.string().nullish(),
		summary: z.string().nullish(),
		platform: z.string().nullish(),
		ruby_version: z.string().nullish(),
		prerelease: z.boolean().nullish(),
		licenses: z.array(z.string()).nullish(),
		requirements: z.array(z.string()).nullish(),
		sha: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'authors',
				'built_at',
				'created_at',
				'description',
				'downloads_count',
				'metadata',
				'number',
				'summary',
				'platform',
				'ruby_version',
				'prerelease',
				'licenses',
				'requirements',
				'sha',
			].includes(k),
		),
	);
const responseFileListItem = z.object({
	uri: z.string().nullish(),
	size: z.string().nullish(),
	lastModified: z.string().nullish(),
	folder: z.boolean().nullish(),
	sha1: z.string().nullish(),
	mdTimestamps: z.record(z.string(), z.string()).nullish(),
});
const responseFileList = z
	.object({
		uri: z.string().nullish(),
		created: z.string().nullish(),
		files: z.array(responseFileListItem).nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) => ['uri', 'created', 'files'].includes(k)),
	);
const responseFileStatistics = z
	.object({
		uri: z.string().nullish(),
		lastDownloaded: z.int().nullish(),
		downloadCount: z.int().nullish(),
		lastDownloadedBy: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			['uri', 'lastDownloaded', 'downloadCount', 'lastDownloadedBy'].includes(
				k,
			),
		),
	);
const responseItemLastModified = z
	.object({ uri: z.string().nullish(), lastModified: z.string().nullish() })
	.refine((v) =>
		Object.keys(v).some((k) => ['uri', 'lastModified'].includes(k)),
	);
const responseItemProperties = z
	.object({
		uri: z.string().nullish(),
		properties: z.record(z.string(), z.array(z.string())).nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['uri', 'properties'].includes(k)));
const responseItemPermissions = z
	.object({
		uri: z.string().nullish(),
		principals: z
			.object({
				users: z.record(z.string(), z.array(z.string())).nullish(),
				groups: z.record(z.string(), z.array(z.string())).nullish(),
			})
			.nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['uri', 'principals'].includes(k)));
const responseFolderChild = z.object({
	uri: z.string().nullish(),
	folder: z.boolean().nullish(),
});
const responseFolderInfo = z
	.object({
		uri: z.string().nullish(),
		repo: z.string().nullish(),
		path: z.string().nullish(),
		created: z.string().nullish(),
		createdBy: z.string().nullish(),
		lastModified: z.string().nullish(),
		modifiedBy: z.string().nullish(),
		lastUpdated: z.string().nullish(),
		children: z.array(responseFolderChild).nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'uri',
				'repo',
				'path',
				'created',
				'createdBy',
				'lastModified',
				'modifiedBy',
				'lastUpdated',
				'children',
			].includes(k),
		),
	);
const responseChecksums = z.object({
	md5: z.string().nullish(),
	sha1: z.string().nullish(),
	sha256: z.string().nullish(),
});
const responseFileInfo = z
	.object({
		uri: z.string().nullish(),
		downloadUri: z.string().nullish(),
		repo: z.string().nullish(),
		path: z.string().nullish(),
		remoteUrl: z.string().nullish(),
		created: z.string().nullish(),
		createdBy: z.string().nullish(),
		lastModified: z.string().nullish(),
		modifiedBy: z.string().nullish(),
		lastUpdated: z.string().nullish(),
		size: z.string().nullish(),
		mimeType: z.string().nullish(),
		checksums: responseChecksums.nullish(),
		originalChecksums: responseChecksums.nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'uri',
				'downloadUri',
				'repo',
				'path',
				'remoteUrl',
				'created',
				'createdBy',
				'lastModified',
				'modifiedBy',
				'lastUpdated',
				'size',
				'mimeType',
				'checksums',
				'originalChecksums',
			].includes(k),
		),
	);
const responseBinariesSummary = z
	.object({
		binariesCount: z.string().nullish(),
		binariesSize: z.string().nullish(),
		artifactsSize: z.string().nullish(),
		optimization: z.string().nullish(),
		itemsCount: z.string().nullish(),
		artifactsCount: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'binariesCount',
				'binariesSize',
				'artifactsSize',
				'optimization',
				'itemsCount',
				'artifactsCount',
			].includes(k),
		),
	);
const responseFileStoreSummary = z
	.object({
		storageType: z.string().nullish(),
		storageDirectory: z.string().nullish(),
		totalSpace: z.string().nullish(),
		usedSpace: z.string().nullish(),
		freeSpace: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'storageType',
				'storageDirectory',
				'totalSpace',
				'usedSpace',
				'freeSpace',
			].includes(k),
		),
	);
const responseRepositorySummary = z.object({
	repoKey: z.string().nullish(),
	repoType: z.string().nullish(),
	foldersCount: z.int().nullish(),
	filesCount: z.int().nullish(),
	usedSpace: z.string().nullish(),
	itemsCount: z.int().nullish(),
	packageType: z.string().nullish(),
	percentage: z.string().nullish(),
});
const responseStorageSummaryInfo = z
	.object({
		binariesSummary: responseBinariesSummary.nullish(),
		fileStoreSummary: responseFileStoreSummary.nullish(),
		repositoriesSummaryList: z.array(responseRepositorySummary).nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'binariesSummary',
				'fileStoreSummary',
				'repositoriesSummaryList',
			].includes(k),
		),
	);
const responseStuckDistribution = z
	.object({
		bundleName: z.string().nullish(),
		bundleVersion: z.string().nullish(),
		releaseBundlesSchema: z.enum(['RBV1', 'RBV2', 'RBV2_ATW']).nullish(),
		distributionFriendlyId: z.int().nullish(),
		status: z
			.enum([
				'STORING_IN_PROGRESS',
				'XRAY_SCAN_IN_PROGRESS',
				'QUEUED',
				'IN_PROGRESS',
				'VALIDATE',
				'CLOSE_IN_PROGRESS',
				'ABORT_IN_PROGRESS',
			])
			.nullish(),
		distributionTrackerId: z.int().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'bundleName',
				'bundleVersion',
				'releaseBundlesSchema',
				'distributionFriendlyId',
				'status',
				'distributionTrackerId',
			].includes(k),
		),
	);
const requestRBv2RemoteDeleteRequest = z.strictObject({
	dry_run: z.boolean().optional(),
	distribution_rules: z.array(requestDistributionRule).optional(),
	auto_create_missing_repositories: z.boolean().optional(),
	priority: z.enum(['low', 'medium', 'high']).optional(),
});
const responseAqlRange = z
	.object({
		start_pos: z.int().nullish(),
		end_pos: z.int().nullish(),
		total: z.int().nullish(),
		limit: z.int().nullish(),
		notification: z.string().nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			['start_pos', 'end_pos', 'total', 'limit', 'notification'].includes(k),
		),
	);
const responseArchiveSearchResult = z
	.object({
		results: z
			.array(
				z.object({
					entry: z.string().nullish(),
					archiveUris: z.array(z.string()).nullish(),
				}),
			)
			.nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const responseUriSearchResult = z
	.object({
		results: z.array(z.object({ uri: z.string().nullish() })).nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const responseBadChecksumSearchResult = z
	.object({
		results: z
			.array(
				z.object({
					uri: z.string().nullish(),
					serverMd5: z.string().nullish(),
					clientMd5: z.string().nullish(),
				}),
			)
			.nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const requestBuildArtifactsRequest = z.strictObject({
	buildName: z.string(),
	buildNumber: z.string(),
	buildStatus: z.string().optional(),
	repos: z.array(z.string()).optional(),
	mappings: z
		.array(z.strictObject({ input: z.string().optional() }))
		.optional(),
});
const responseBuildArtifactsSearchResult = z
	.object({
		results: z.array(z.object({ downloadUri: z.string().nullish() })).nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const responseCreationSearchResult = z
	.object({
		results: z
			.array(
				z.object({ uri: z.string().nullish(), created: z.string().nullish() }),
			)
			.nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const responseDatesSearchResult = z
	.object({
		results: z
			.array(
				z.object({
					uri: z.string().nullish(),
					created: z.string().nullish(),
					lastModified: z.string().nullish(),
					lastDownloaded: z.string().nullish(),
				}),
			)
			.nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const responseBuildDependencySearchResult = z
	.object({
		results: z.array(z.object({ uri: z.string().nullish() })).nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const responseGavcSearchResult = z
	.object({
		results: z
			.array(
				z.object({
					uri: z.string().nullish(),
					downloadUri: z.string().nullish(),
					ext: z.string().nullish(),
					version: z.string().nullish(),
					classifier: z.string().nullish(),
				}),
			)
			.nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const responseLatestVersionByPropertiesResult = z
	.object({
		version: z.string().nullish(),
		artifacts: z.array(z.object({ uri: z.string().nullish() })).nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) => ['version', 'artifacts'].includes(k)),
	);
const responseLicenseSearchResult = z
	.object({
		results: z
			.array(
				z.object({
					uri: z.string().nullish(),
					license: z.string().nullish(),
					found: z.string().nullish(),
					status: z
						.enum(['approved', 'unapproved', 'neutral', 'unknown'])
						.nullish(),
				}),
			)
			.nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const responsePatternSearchResult = z
	.object({
		repositoryUri: z.string().nullish(),
		sourcePattern: z.string().nullish(),
		files: z.array(z.string()).nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			['repositoryUri', 'sourcePattern', 'files'].includes(k),
		),
	);
const responseUsageSearchResult = z
	.object({
		results: z
			.array(
				z.object({
					uri: z.string().nullish(),
					lastDownloaded: z.string().nullish(),
				}),
			)
			.nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const responseVersionSearchResult = z
	.object({
		results: z
			.array(
				z.object({
					version: z.string().nullish(),
					integration: z.boolean().nullish(),
				}),
			)
			.nullish(),
	})
	.refine((v) => Object.keys(v).some((k) => ['results'].includes(k)));
const requestDestinationPermission = z.strictObject({
	id: z.string(),
	name: z.string().optional(),
	resourceType: z.enum(['DESTINATION']).optional(),
	distribution_destinations: z
		.array(
			z.strictObject({
				siteName: z.string().optional(),
				cityName: z.string().optional(),
				countryCodes: z.array(z.string()).optional(),
			}),
		)
		.optional(),
	principals: z
		.strictObject({
			users: z
				.record(z.string(), z.array(z.enum(['distribute', 'delete'])))
				.optional(),
			groups: z
				.record(z.string(), z.array(z.enum(['distribute', 'delete'])))
				.optional(),
		})
		.optional(),
});
const requestStartPudProcessRequest = z.strictObject({
	dryRun: z.boolean().optional(),
	startFromDirectory: z.string().optional(),
	startFromBinary: z.int().optional(),
	binaryOlderThanDays: z.int().optional(),
});
const responsePudProcessResponse = z
	.object({ info: z.string().nullish() })
	.refine((v) => Object.keys(v).some((k) => ['info'].includes(k)));
const requestUpdatePropertiesRequest = z.strictObject({
	props: z
		.record(z.string(), z.union([z.string(), z.array(z.string()), z.null()]))
		.optional(),
});
const requestReleaseBundleUpdate = z.strictObject({
	dry_run: z.boolean().optional(),
	sign_immediately: z.boolean().optional(),
	signing_key_alias: z.string().optional(),
	storing_repository: z.string().optional(),
	description: z.string().optional(),
	release_notes: requestReleaseNotes.optional(),
	spec: requestReleaseBundleSpec,
});
const requestDistributionPriorityUpdateRequest = z.strictObject({
	priority: z.enum(['low', 'medium', 'high']).optional(),
	distribution_rules: z.array(requestDistributionRule).optional(),
});
const responseEdgePriorityUpdate = z.object({
	edge_node_name: z.string().nullish(),
	status: z.string().nullish(),
	previous_priority: z.enum(['low', 'medium', 'high']).nullish(),
	effective_priority: z.enum(['low', 'medium', 'high']).nullish(),
	result: z.enum(['applied', 'recorded', 'skipped', 'unchanged']).nullish(),
});
const responseDistributionPriorityUpdateResponse = z
	.object({
		distribution_tracker_id: z.int().nullish(),
		distribution_tracker_friendly_id: z.int().nullish(),
		release_bundle_name: z.string().nullish(),
		release_bundle_version: z.string().nullish(),
		priority: z.enum(['low', 'medium', 'high']).nullish(),
		edges: z.array(responseEdgePriorityUpdate).nullish(),
	})
	.refine((v) =>
		Object.keys(v).some((k) =>
			[
				'distribution_tracker_id',
				'distribution_tracker_friendly_id',
				'release_bundle_name',
				'release_bundle_version',
				'priority',
				'edges',
			].includes(k),
		),
	);
const signedBundle = z.object({
	text: z.string().regex(/^[a-zA-Z0-9_-]+\.[a-zA-Z0-9_-]*\.[a-zA-Z0-9_-]+$/),
});
const operations = {
	'repositories.getRepositoriesByTypeAndProject': operation(
		'Get Repositories by Type and Project',
		'read',
		z.strictObject({
			type: z
				.enum(['local', 'remote', 'virtual', 'federated', 'distribution'])
				.optional(),
			packageType: z
				.enum([
					'bower',
					'cargo',
					'chef',
					'cocoapods',
					'composer',
					'conan',
					'cran',
					'debian',
					'docker',
					'gems',
					'gitlfs',
					'go',
					'gradle',
					'helm',
					'ivy',
					'maven',
					'nuget',
					'opkg',
					'p2',
					'pub',
					'puppet',
					'pypi',
					'rpm',
					'sbt',
					'swift',
					'terraform',
					'vagrant',
					'yum',
					'generic',
				])
				.optional(),
			project: z.string().optional(),
			offset: z.int().optional(),
			limit: z.int().optional(),
		}),
		z.array(
			z
				.object({
					key: z.string().nullish(),
					type: z.string().nullish(),
					description: z.string().nullish(),
					url: z.string().nullish(),
					packageType: z.string().nullish(),
					upstreamRepoKey: z.string().nullable().nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) =>
						[
							'key',
							'type',
							'description',
							'url',
							'packageType',
							'upstreamRepoKey',
						].includes(k),
					),
				),
		),
		(a) => ({
			path: `/artifactory/api/repositories`,
			query: {
				type: a['type'],
				packageType: a['packageType'],
				project: a['project'],
				offset: a['offset'],
				limit: a['limit'],
			},
		}),
	),
	'repositories.checkIfRepositoryExists': operation(
		'Check If Repository Exists',
		'read',
		z.strictObject({
			type: z
				.array(
					z.enum(['local', 'remote', 'virtual', 'federated', 'releaseBundle']),
				)
				.optional(),
			projectKey: z.string().optional(),
		}),
		z
			.object({
				exists: z.boolean().nullish(),
				matchingRepoTypes: z.array(z.string()).nullish(),
				projectKey: z.string().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					['exists', 'matchingRepoTypes', 'projectKey'].includes(k),
				),
			),
		(a) => ({
			path: `/artifactory/api/repositories/existence`,
			query: { type: a['type'], projectKey: a['projectKey'] },
		}),
	),
	'system.distributionPing': operation(
		'Distribution Ping',
		'read',
		z.strictObject({}),
		responseMessageStatusResponse,
		(a) => ({ path: `/distribution/api/v1/system/ping` }),
	),
	'searches.findParentManifestLists': operation(
		'Find Parent Manifest Lists',
		'read',
		z.strictObject({
			'repo-key': segment,
			body: z.strictObject({ dockerRepository: z.string(), tag: z.string() }),
		}),
		z
			.object({
				parentManifestLists: z
					.array(
						z.object({
							dockerRepository: z.string().nullish(),
							digest: z.string().nullish(),
							tags: z.array(z.string()).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['parentManifestLists'].includes(k)),
			),
		(a) => ({
			path: `/artifactory/api/docker/${encodeURIComponent(a['repo-key'])}/v2/parentManifests`,
			method: 'POST',
			body: a.body,
		}),
	),
	'releaseBundlesV1.getAllBundles': operation(
		'Get All Bundles',
		'read',
		z.strictObject({ start_pos: z.int().optional() }),
		z.array(
			z
				.object({
					name: z.string().nullish(),
					version: z.string().nullish(),
					status: z.string().nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) => ['name', 'version', 'status'].includes(k)),
				),
		),
		(a) => ({
			path: `/distribution/api/v1/release_bundle`,
			query: { start_pos: a['start_pos'] },
		}),
	),
	'distribution.getAllBundles': operation(
		'Get All Bundles',
		'read',
		z.strictObject({ type: z.enum(['target', 'source']).optional() }),
		z
			.object({
				bundles: z
					.record(
						z.string(),
						z.array(
							z.object({
								version: z.string().nullish(),
								created: z.string().nullish(),
								status: z.string().nullish(),
							}),
						),
					)
					.nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['bundles'].includes(k))),
		(a) => ({
			path: `/artifactory/api/release/bundles`,
			query: { type: a['type'] },
		}),
	),
	'releaseBundlesV1.getAllBundleVersions': operation(
		'Get All Bundle Versions',
		'read',
		z.strictObject({ bundleName: segment }),
		z
			.object({
				versions: z
					.array(
						z.object({
							version: z.string().nullish(),
							created: z.string().nullish(),
							status: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['versions'].includes(k))),
		(a) => ({
			path: `/artifactory/api/release/bundles/${encodeURIComponent(a['bundleName'])}`,
		}),
	),
	'permissions.getAllDistributionPermissions': operation(
		'Get All Permissions',
		'read',
		z.strictObject({}),
		z.array(responseDestinationPermission),
		(a) => ({ path: `/distribution/api/v1/security/permissions` }),
	),
	'metrics.getArtifactoryApplicationMetrics': operation(
		'Get Artifactory Application Metrics',
		'read',
		z.strictObject({}),
		z.object({ text: z.string().min(1) }),
		(a) => ({ path: `/artifactory/api/v1/metrics/application`, text: true }),
	),
	'systemOperations.getBackgroundTasks': operation(
		'Get Background Tasks',
		'read',
		z.strictObject({}),
		responseBackgroundTasks,
		(a) => ({ path: `/artifactory/api/tasks` }),
	),
	'repositories.getBatchOfRepositoriesByName': operation(
		'Get Batch of Repositories by Name',
		'read',
		z.strictObject({ names: z.array(z.string()) }),
		z.record(
			z.string(),
			z.object({
				key: z.string(),
				packageType: z.string().nullish(),
				description: z.string().nullish(),
				notes: z.string().nullish(),
				includesPattern: z.string().nullish(),
				excludesPattern: z.string().nullish(),
				rclass: z.string().nullish(),
			}),
		),
		(a) => ({
			path: `/artifactory/api/v2/repositories/batch`,
			query: { names: a['names'] },
		}),
	),
	'checksumReplication.getChecksumReplication': operation(
		'Get Checksum Replication',
		'read',
		z.strictObject({}),
		responseChecksumReplicationStatus,
		(a) => ({ path: `/artifactory/api/config/storage/checksumReplication` }),
	),
	'retention.getConfiguredRetentionPoliciesList': operation(
		'Get the Configured Retention Policies List',
		'read',
		z.strictObject({
			offset: z.int().optional(),
			limit: z.int().optional(),
			order_by: z
				.enum(['bundle_name', 'bundle_version', 'distribution_time', 'keep'])
				.optional(),
			direction: z.enum(['asc', 'desc']).optional(),
			pattern: z.string().optional(),
			body: z.strictObject({
				include_keep: z.boolean().optional(),
				type: z.enum(['MAX_VERSIONS_PER_RELEASE_BUNDLE', 'MAX_DAYS_TO_KEEP']),
			}),
		}),
		z
			.object({
				total: z.int().nullish(),
				items: z
					.array(
						z.object({
							bundle_name: z.string().nullish(),
							bundle_version: z.string().nullish(),
							creation_time: z.int().nullish(),
							distribution_time: z.int().nullish(),
							keep: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['total', 'items'].includes(k)),
			),
		(a) => ({
			path: `/artifactory/api/v1/bundle/retention/report`,
			method: 'POST',
			query: {
				offset: a['offset'],
				limit: a['limit'],
				order_by: a['order_by'],
				direction: a['direction'],
				pattern: a['pattern'],
			},
			body: a.body,
		}),
	),
	'repositories.getConnectableRepositories': operation(
		'Get Connectable Repositories',
		'read',
		z.strictObject({
			projectKey: segment,
			targetPackageType: z.string().optional(),
			keySearch: z.string().optional(),
			limit: z.int().optional(),
		}),
		responseConnectableReposResponse,
		(a) => ({
			path: `/artifactory/api/admin/projects/${encodeURIComponent(a['projectKey'])}/connectableRepos`,
			query: {
				targetPackageType: a['targetPackageType'],
				keySearch: a['keySearch'],
				limit: a['limit'],
			},
		}),
	),
	'distributeReleaseBundleV1.getDistributionEdgeNodes': operation(
		'Get Distribution Edge Nodes',
		'read',
		z.strictObject({
			limit: z.int().optional(),
			include_source_artifactory: z.boolean().optional(),
		}),
		responseEdgeNodesInfo,
		(a) => ({
			path: `/distribution/api/v1/distribution/edge_nodes`,
			query: {
				limit: a['limit'],
				include_source_artifactory: a['include_source_artifactory'],
			},
		}),
	),
	'permissions.getDistributionPermissionByName': operation(
		'Get Permission by Name',
		'read',
		z.strictObject({ permission_name: segment }),
		responseDestinationPermission,
		(a) => ({
			path: `/distribution/api/v1/security/permissions/${encodeURIComponent(a['permission_name'])}`,
		}),
	),
	'releaseBundlesV1.getDistributionStatusDetails': operation(
		'Get Distribution Status Details',
		'read',
		z.strictObject({}),
		z.array(z.record(z.string(), z.json())),
		(a) => ({ path: `/distribution/api/v1/release_bundle/distribution` }),
	),
	'releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1Name':
		operation(
			'Get Distribution Status Details by Release Bundle V1 Name',
			'read',
			z.strictObject({ release_bundle_name: segment }),
			z.array(z.record(z.string(), z.json())),
			(a) => ({
				path: `/distribution/api/v1/release_bundle/${encodeURIComponent(a['release_bundle_name'])}/distribution`,
			}),
		),
	'releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1TrackerId':
		operation(
			'Get Distribution Status Details by Release Bundle V1 Tracker ID',
			'read',
			z.strictObject({
				release_bundle_name: segment,
				release_bundle_version: segment,
				distribution_tracker: z.int().positive(),
			}),
			responseDistributionProgress,
			(a) => ({
				path: `/distribution/api/v1/release_bundle/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}/distribution/${encodeURIComponent(a['distribution_tracker'])}`,
			}),
		),
	'releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1Version':
		operation(
			'Get Distribution Status Details by Release Bundle V1 Version',
			'read',
			z.strictObject({
				release_bundle_name: segment,
				release_bundle_version: segment,
			}),
			z.array(z.record(z.string(), z.json())),
			(a) => ({
				path: `/distribution/api/v1/release_bundle/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}/distribution`,
			}),
		),
	'distributeReleaseBundleV2.getDistributionStatusDetailsByTrackerId':
		operation(
			'Get Distribution Status Details by Tracker ID',
			'read',
			z.strictObject({
				release_bundle_name: segment,
				release_bundle_version: segment,
				distribution_tracker: z.int().positive(),
			}),
			responseDistributionProgress,
			(a) => ({
				path: `/distribution/api/v2/distribution/trackers/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}/${encodeURIComponent(a['distribution_tracker'])}`,
			}),
		),
	'system.getDistributionSystemInfo': operation(
		'Get Distribution System Info',
		'read',
		z.strictObject({}),
		responseSystemInfo,
		(a) => ({ path: `/distribution/api/v1/system/info` }),
	),
	'exportAndImportReleaseBundleV1.getExportedReleaseBundleV1Status': operation(
		'Get Exported Release Bundle V1 Status',
		'read',
		z.strictObject({
			release_bundle_name: segment,
			release_bundle_version: segment,
		}),
		z
			.object({
				status: z
					.enum(['IN_PROGRESS', 'NOT_EXPORTED', 'FAILED', 'COMPLETED'])
					.nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['status'].includes(k))),
		(a) => ({
			path: `/distribution/api/v1/export/release_bundle/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}/status`,
		}),
	),
	'legacyFederationMonitoring.getFederatedRepositoryStatus': operation(
		'Get Federated Repository Status',
		'read',
		z.strictObject({ repoKey: segment }),
		z
			.object({
				localKey: z.string().nullish(),
				binariesTasksInfo: z
					.object({
						inProgressTasks: z.int().nullish(),
						failingTasks: z.int().nullish(),
					})
					.refine((v) =>
						Object.keys(v).some((k) =>
							['inProgressTasks', 'failingTasks'].includes(k),
						),
					)
					.nullish(),
				mirrorEventsStatusInfo: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				federatedArtifactStatus: z.record(z.string(), z.json()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'localKey',
						'binariesTasksInfo',
						'mirrorEventsStatusInfo',
						'federatedArtifactStatus',
					].includes(k),
				),
			),
		(a) => ({
			path: `/artifactory/api/federation/status/repo/${encodeURIComponent(a['repoKey'])}`,
		}),
	),
	'legacyFederationMonitoring.getFederatedRepositoryStatusV2': operation(
		'Get Federated Repository Status (v2)',
		'read',
		z.strictObject({ repoKey: segment }),
		z
			.object({
				localKey: z.string().nullish(),
				binariesTasksInfo: z.record(z.string(), z.json()).nullish(),
				mirrorEventsStatusInfo: z
					.array(z.record(z.string(), z.json()))
					.nullish(),
				federatedArtifactStatus: z.record(z.string(), z.json()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'localKey',
						'binariesTasksInfo',
						'mirrorEventsStatusInfo',
						'federatedArtifactStatus',
					].includes(k),
				),
			),
		(a) => ({
			path: `/artifactory/api/v2/federation/status/repo/${encodeURIComponent(a['repoKey'])}`,
		}),
	),
	'federationMonitoring.getFederationConnectionDetails': operation(
		'Get Federation Connection Details',
		'read',
		z.strictObject({ repoKey: segment }),
		z
			.object({
				memberConnections: z
					.array(
						z.object({
							localRepoKey: z.string().nullish(),
							localPlatformUrl: z.string().nullish(),
							remoteRepoKey: z.string().nullish(),
							remotePlatformUrl: z.string().nullish(),
							status: z.string().nullish(),
							lagInMs: z.int().nullish(),
							queuedEvents: z.int().nullish(),
							disabled: z.boolean().nullish(),
							supported: z.boolean().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['memberConnections'].includes(k)),
			),
		(a) => ({
			path: `/artifactory/api/federation/status/connectionStates/${encodeURIComponent(a['repoKey'])}`,
		}),
	),
	'legacyFederationMonitoring.getFederationMirrorLagTime': operation(
		'Get Federation Mirror Lag Time',
		'read',
		z.strictObject({ thresholdTimeInMs: z.int().optional() }),
		z.array(
			z
				.object({
					localRepoKey: z.string().nullish(),
					remoteUrl: z.string().nullish(),
					remoteRepoKey: z.string().nullish(),
					lagInMS: z.int().nullish(),
					eventRegistrationTimeStamp: z.int().nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) =>
						[
							'localRepoKey',
							'remoteUrl',
							'remoteRepoKey',
							'lagInMS',
							'eventRegistrationTimeStamp',
						].includes(k),
					),
				),
		),
		(a) => ({
			path: `/artifactory/api/federation/status/mirrorsLag`,
			query: { thresholdTimeInMs: a['thresholdTimeInMs'] },
		}),
	),
	'federationMonitoring.getFederationStateDetails': operation(
		'Get Federation State Details',
		'read',
		z.strictObject({ status: z.string().optional() }),
		z
			.object({
				federations: z
					.array(
						z.object({
							localRepoKey: z.string().nullish(),
							memberInfoList: z
								.array(
									z.object({
										url: z.string().nullish(),
										repoKey: z.string().nullish(),
										aggregatedStatus: z.string().nullish(),
										isSupported: z.boolean().nullish(),
										isDisabled: z.boolean().nullish(),
										isInLag: z.boolean().nullish(),
									}),
								)
								.nullish(),
							priority: z.enum(['HIGH', 'STANDARD']).nullish(),
						}),
					)
					.nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['federations'].includes(k))),
		(a) => ({
			path: `/artifactory/api/federation/status/stateList`,
			query: { status: a['status'] },
		}),
	),
	'federationMonitoring.getFederationStateSummaries': operation(
		'Get Federation State Summaries',
		'read',
		z.strictObject({}),
		z
			.object({
				federationStates: z
					.object({
						HEALTHY: z.int().nullish(),
						NOT_AVAILABLE: z.int().nullish(),
						DELAYED: z.int().nullish(),
						PENDING_FS: z.int().nullish(),
						FULL_SYNC_RUNNING: z.int().nullish(),
						ERROR: z.int().nullish(),
						DISABLED: z.int().nullish(),
					})
					.refine((v) =>
						Object.keys(v).some((k) =>
							[
								'HEALTHY',
								'NOT_AVAILABLE',
								'DELAYED',
								'PENDING_FS',
								'FULL_SYNC_RUNNING',
								'ERROR',
								'DISABLED',
							].includes(k),
						),
					)
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['federationStates'].includes(k)),
			),
		(a) => ({ path: `/artifactory/api/federation/status/stateSummary` }),
	),
	'legacyFederationMonitoring.getFederationSyncState': operation(
		'Get Federation Sync State',
		'read',
		z.strictObject({}),
		z.array(
			z
				.object({
					key: z.string().nullish(),
					status: z
						.enum(['SYNCING', 'FULL_SYNC_RUNNING', 'DISABLED', 'OUT_OF_SYNC'])
						.nullish(),
					members: z
						.array(
							z.object({
								remoteKey: z.string().nullish(),
								remoteUrl: z.string().nullish(),
							}),
						)
						.nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) => ['key', 'status', 'members'].includes(k)),
				),
		),
		(a) => ({ path: `/artifactory/api/federation/state` }),
	),
	'binaryTasks.getListOfFailedBinaryTasks': operation(
		'Get List of Failed Binary Tasks',
		'read',
		z.strictObject({
			repoKey: z.string(),
			limit: z.int().optional(),
			page: z.int().optional(),
		}),
		z.array(
			z
				.object({
					sha1: z.string().nullish(),
					repoKey: z.string().nullish(),
					creationTime: z.int().nullish(),
					failuresCount: z.int().nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) =>
						['sha1', 'repoKey', 'creationTime', 'failuresCount'].includes(k),
					),
				),
		),
		(a) => ({
			path: `/artifactory/api/federation/binaries/failures/list`,
			query: { repoKey: a['repoKey'], limit: a['limit'], page: a['page'] },
		}),
	),
	'federationManagement.getListOfInconsistentFederatedRepositories': operation(
		'Get List of Inconsistent Federated Repositories',
		'read',
		z.strictObject({}),
		z.array(z.string()),
		(a) => ({ path: `/artifactory/api/federation/inconsistentRepos` }),
	),
	'metrics.getOpenMetricsForArtifactory': operation(
		'Get the Open Metrics for Artifactory',
		'read',
		z.strictObject({}),
		z.object({ text: z.string().min(1) }),
		(a) => ({ path: `/artifactory/api/v1/metrics`, text: true }),
	),
	'metrics.getOpenMetricsForDistribution': operation(
		'Get Open Metrics for Distribution',
		'read',
		z.strictObject({}),
		z.object({ text: z.string().min(1) }),
		(a) => ({ path: `/distribution/api/v1/metrics`, text: true }),
	),
	'repositories.getProjectScopedConsumers': operation(
		'Get Project-Scoped Consumers of a Repository',
		'read',
		z.strictObject({
			repoKey: segment,
			projectKey: z.string().optional(),
			limit: z.int().optional(),
		}),
		responseProjectScopedConsumersResponse,
		(a) => ({
			path: `/artifactory/api/admin/repositories/${encodeURIComponent(a['repoKey'])}/projectScopedConsumers`,
			query: { projectKey: a['projectKey'], limit: a['limit'] },
		}),
	),
	'pruningUnreferencedData.getPudProcessStatus': operation(
		'Get Status of the PUD Process',
		'read',
		z.strictObject({}),
		responsePudProcessStatus,
		(a) => ({ path: `/artifactory/api/system/storage/prune/status` }),
	),
	'puppet.getPuppetModules': operation(
		'Get Puppet Modules',
		'read',
		z.strictObject({
			repoKey: segment,
			limit: z.int().positive().optional(),
			offset: z.int().nonnegative().optional(),
		}),
		z
			.object({
				total: z.int().nullish(),
				limit: z.int().nullish(),
				offset: z.int().nullish(),
				current: z.string().nullish(),
				next: z.string().nullish(),
				previous: z.string().nullish(),
				results: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'total',
						'limit',
						'offset',
						'current',
						'next',
						'previous',
						'results',
					].includes(k),
				),
			),
		(a) => ({
			path: `/artifactory/api/puppet/${encodeURIComponent(a['repoKey'])}/v3/modules`,
			query: { limit: a.limit, offset: a.offset },
		}),
	),
	'puppet.getPuppetReleases': operation(
		'Get Puppet Releases',
		'read',
		z.strictObject({
			repoKey: segment,
			limit: z.int().positive().optional(),
			offset: z.int().nonnegative().optional(),
		}),
		z
			.object({
				total: z.int().nullish(),
				limit: z.int().nullish(),
				offset: z.int().nullish(),
				current: z.string().nullish(),
				next: z.string().nullish(),
				previous: z.string().nullish(),
				results: z.array(z.record(z.string(), z.json())).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'total',
						'limit',
						'offset',
						'current',
						'next',
						'previous',
						'results',
					].includes(k),
				),
			),
		(a) => ({
			path: `/artifactory/api/puppet/${encodeURIComponent(a['repoKey'])}/v3/releases`,
			query: { limit: a.limit, offset: a.offset },
		}),
	),
	'releaseBundlesV1.getReleaseBundleV1VersionDetails': operation(
		'Get Release Bundle V1 Version Details',
		'read',
		z.strictObject({
			release_bundle_name: segment,
			release_bundle_version: segment,
			format: z.enum(['jws', 'jose']).optional(),
		}),
		z.union([
			signedBundle,
			z
				.object({
					name: z.string().nullish(),
					version: z.string().nullish(),
					description: z.string().nullish(),
					created: z.string().nullish(),
					status: z.string().nullish(),
					artifacts: z
						.array(
							z.object({
								repo_path: z.string().nullish(),
								checksum: z.string().nullish(),
								props: z.array(z.record(z.string(), z.json())).nullish(),
							}),
						)
						.nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) =>
						[
							'name',
							'version',
							'description',
							'created',
							'status',
							'artifacts',
						].includes(k),
					),
				),
		]),
		(a) => ({
			text: a.format === 'jws' || a.format === 'jose',
			path: `/distribution/api/v1/release_bundle/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}`,
			query: { format: a['format'] },
		}),
	),
	'releaseBundlesV1.getReleaseBundleV1VersionsByName': operation(
		'Get Release Bundle V1 Versions by Name',
		'read',
		z.strictObject({
			release_bundle_name: segment,
			start_pos: z.int().optional(),
		}),
		z.array(
			z
				.object({
					version: z.string().nullish(),
					created: z.string().nullish(),
					status: z.string().nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) =>
						['version', 'created', 'status'].includes(k),
					),
				),
		),
		(a) => ({
			path: `/distribution/api/v1/release_bundle/${encodeURIComponent(a['release_bundle_name'])}`,
			query: { start_pos: a['start_pos'] },
		}),
	),
	'distributeReleaseBundleV2.getReleaseBundleV2DistributionTrackers': operation(
		'Get Release Bundle V2 Distribution Trackers',
		'read',
		z.strictObject({
			release_bundle_name: segment,
			release_bundle_version: segment,
			repository_key: z.string().optional(),
			project: z.string().optional(),
		}),
		z.array(responseDistributionTrackerSimple),
		(a) => ({
			path: `/distribution/api/v2/distribution/trackers/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}`,
			query: { repository_key: a['repository_key'], project: a['project'] },
		}),
	),
	'releaseBundlesV1.getReleaseBundleVersion': operation(
		'Get a Release Bundle Version',
		'read',
		z.strictObject({
			bundleName: segment,
			bundleVersion: segment,
			format: z.enum(['jws', 'json']).optional(),
		}),
		z.union([
			signedBundle,
			z
				.object({
					name: z.string().nullish(),
					version: z.string().nullish(),
					description: z.string().nullish(),
					created: z.string().nullish(),
					artifacts: z
						.array(
							z.object({
								repo_path: z.string().nullish(),
								checksum: z.string().nullish(),
								props: z.array(z.record(z.string(), z.json())).nullish(),
							}),
						)
						.nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) =>
						['name', 'version', 'description', 'created', 'artifacts'].includes(
							k,
						),
					),
				),
		]),
		(a) => ({
			text: a.format === 'jws',
			path: `/artifactory/api/release/bundles/${encodeURIComponent(a['bundleName'])}/${encodeURIComponent(a['bundleVersion'])}`,
			query: { format: a['format'] },
		}),
	),
	'releaseBundlesV1.getReleaseBundleVersionImportStatus': operation(
		'Get Release Bundle Version Import Status',
		'read',
		z.strictObject({
			name: segment,
			version: segment,
			format: z.enum(['json']).optional(),
		}),
		z
			.object({
				status: z
					.enum(['IN_PROGRESS', 'NOT_EXPORTED', 'FAILED', 'COMPLETED'])
					.nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['status'].includes(k))),
		(a) => ({
			path: `/artifactory/api/release/import/${encodeURIComponent(a['name'])}/${encodeURIComponent(a['version'])}/status`,
			query: { format: a['format'] },
		}),
	),
	'repositoryReplication.getRemoteRepositoriesRegisteredForReplication':
		operation(
			'Get Remote Repositories Registered for Replication',
			'read',
			z.strictObject({ repoKey: segment }),
			z.array(z.string()),
			(a) => ({
				path: `/artifactory/api/replications/channels/${encodeURIComponent(a['repoKey'])}`,
			}),
		),
	'repositoryReplication.getReplicationStatus': operation(
		'Get Replication Status',
		'read',
		z.strictObject({ repoPath: nestedPath }),
		responseReplicationStatus,
		(a) => ({
			path: `/artifactory/api/replication/${a['repoPath'].split('/').map(encodeURIComponent).join('/')}`,
		}),
	),
	'retention.getRetentionOperationsHistory': operation(
		'Get the Retention Operations History',
		'read',
		z.strictObject({
			offset: z.int().optional(),
			limit: z.int().optional(),
			order_by: z
				.enum([
					'bundle_name',
					'bundle_version',
					'operation',
					'created',
					'created_by',
				])
				.optional(),
			direction: z.enum(['asc', 'desc']).optional(),
		}),
		z
			.object({
				total: z.int().nullish(),
				items: z
					.array(
						z.object({
							bundle_name: z.string().nullish(),
							bundle_version: z.string().nullish(),
							operation: z.enum(['DELETE', 'KEEP', 'UNKEEP']).nullish(),
							created: z.string().nullish(),
							created_by: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['total', 'items'].includes(k)),
			),
		(a) => ({
			path: `/artifactory/api/v1/bundle/retention/audit`,
			query: {
				offset: a['offset'],
				limit: a['limit'],
				order_by: a['order_by'],
				direction: a['direction'],
			},
		}),
	),
	'retention.getRetentionPolicyConfiguration': operation(
		'Get Retention Policy Configuration',
		'read',
		z.strictObject({}),
		z
			.object({
				automatic: z.boolean().nullish(),
				num_of_versions_to_keep_per_release_bundle: z.int().nullish(),
				max_days_to_keep: z.int().nullish(),
				cron_pattern: z.string().nullish(),
				max_deletions_per_background_run: z.int().nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) =>
					[
						'automatic',
						'num_of_versions_to_keep_per_release_bundle',
						'max_days_to_keep',
						'cron_pattern',
						'max_deletions_per_background_run',
					].includes(k),
				),
			),
		(a) => ({ path: `/artifactory/api/v1/bundle/retention/config` }),
	),
	'artifactRetrieval.getRubyGemVersionList': operation(
		'Get RubyGem Version List',
		'read',
		z.strictObject({ repoName: segment, gemName: segment }),
		z.array(responseRubyGemVersion),
		(a) => ({
			path: `/artifactory/api/gems/${encodeURIComponent(a['repoName'])}/api/v1/versions/${encodeURIComponent(a['gemName'])}`,
		}),
	),
	'itemManagementAPIs.getStorageItem': operation(
		'Get Storage Item Information',
		'read',
		z
			.strictObject({
				repoKey: segment,
				itemPath: nestedPath,
				properties: z.string().optional(),
				lastModified: z.boolean().optional(),
				stats: z.boolean().optional(),
				permissions: z.boolean().optional(),
				list: z.boolean().optional(),
				deep: z.int().optional(),
				depth: z.int().optional(),
				listFolders: z.int().optional(),
				mdTimestamps: z.int().optional(),
				includeRootPath: z.int().optional(),
			})
			.refine((v) => {
				const modes = [
					v.properties !== undefined,
					v.list,
					v.stats,
					v.permissions,
					v.lastModified,
				];
				const listing = [
					v.deep,
					v.depth,
					v.listFolders,
					v.mdTimestamps,
					v.includeRootPath,
				];
				return (
					modes.filter(Boolean).length <= 1 &&
					(v.list === true || listing.every((value) => value === undefined))
				);
			}),
		// Modes share uri, so a first-match union would discard fields from later variants.
		z
			.object({
				...responseFileList.shape,
				...responseFileStatistics.shape,
				...responseItemLastModified.shape,
				...responseItemProperties.shape,
				...responseItemPermissions.shape,
				...responseFolderInfo.shape,
				...responseFileInfo.shape,
			})
			.refine((v) => Object.keys(v).length > 0),
		(a) => ({
			path: `/artifactory/api/storage/${encodeURIComponent(a['repoKey'])}/${a['itemPath'].split('/').map(encodeURIComponent).join('/')}`,
			query: {
				properties: a['properties'],
				lastModified: a['lastModified'] || undefined,
				stats: a['stats'] || undefined,
				permissions: a['permissions'] || undefined,
				list: a['list'] || undefined,
				deep: a['deep'],
				depth: a['depth'],
				listFolders: a['listFolders'],
				mdTimestamps: a['mdTimestamps'],
				includeRootPath: a['includeRootPath'],
			},
		}),
	),
	'storageInfo.getStorageSummaryInfo': operation(
		'Get Storage Summary Info',
		'read',
		z.strictObject({}),
		responseStorageSummaryInfo,
		(a) => ({ path: `/artifactory/api/storageinfo` }),
	),
	'maintenance.getStuckDistributions': operation(
		'Get Stuck Distributions',
		'read',
		z.strictObject({}),
		z.array(responseStuckDistribution),
		(a) => ({ path: `/distribution/api/v1/maintenance/stuck_distributions` }),
	),
	'legacyFederationMonitoring.getUnavailableMirrors': operation(
		'Get Unavailable Mirrors',
		'read',
		z.strictObject({}),
		z.array(
			z
				.object({
					localRepoKey: z.string().nullish(),
					remoteUrl: z.string().nullish(),
					remoteRepoKey: z.string().nullish(),
					status: z.string().nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) =>
						['localRepoKey', 'remoteUrl', 'remoteRepoKey', 'status'].includes(
							k,
						),
					),
				),
		),
		(a) => ({ path: `/artifactory/api/federation/status/unavailableMirrors` }),
	),
	'vCS.getVcsBranches': operation(
		'Get VCS Branches',
		'read',
		z.strictObject({ repoKey: segment, userOrg: segment, repo: segment }),
		z.array(
			z
				.object({
					name: z.string().nullish(),
					commitId: z.string().nullish(),
					isBranch: z.boolean().nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) =>
						['name', 'commitId', 'isBranch'].includes(k),
					),
				),
		),
		(a) => ({
			path: `/artifactory/api/vcs/branches/${encodeURIComponent(a['repoKey'])}/${encodeURIComponent(a['userOrg'])}/${encodeURIComponent(a['repo'])}`,
		}),
	),
	'vCS.getVcsTags': operation(
		'Get VCS Tags',
		'read',
		z.strictObject({ repoKey: segment, userOrg: segment, repo: segment }),
		z.array(
			z
				.object({
					name: z.string().nullish(),
					commitId: z.string().nullish(),
					isBranch: z.boolean().nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) =>
						['name', 'commitId', 'isBranch'].includes(k),
					),
				),
		),
		(a) => ({
			path: `/artifactory/api/vcs/tags/${encodeURIComponent(a['repoKey'])}/${encodeURIComponent(a['userOrg'])}/${encodeURIComponent(a['repo'])}`,
		}),
	),
	'searches.listDockerRepositories': operation(
		'List Docker Repositories',
		'read',
		z.strictObject({
			'repo-key': segment,
			n: z.int().optional(),
			last: z.string().optional(),
		}),
		z
			.object({ repositories: z.array(z.string()).nullish() })
			.refine((v) => Object.keys(v).some((k) => ['repositories'].includes(k))),
		(a) => ({
			path: `/artifactory/api/docker/${encodeURIComponent(a['repo-key'])}/v2/_catalog`,
			query: { n: a['n'], last: a['last'] },
		}),
	),
	'searches.listDockerTags': operation(
		'List Docker Tags',
		'read',
		z.strictObject({
			'repo-key': segment,
			imageName: nestedPath,
			n: z.int().optional(),
			last: z.string().optional(),
		}),
		z
			.object({
				name: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
			})
			.refine((v) => Object.keys(v).some((k) => ['name', 'tags'].includes(k))),
		(a) => ({
			path: `/artifactory/api/docker/${encodeURIComponent(a['repo-key'])}/v2/${a.imageName.split('/').map(encodeURIComponent).join('/')}/tags/list`,
			query: { n: a['n'], last: a['last'] },
		}),
	),
	'retention.queryStatusOfRetentionService': operation(
		'Query the Status of the Retention Service',
		'read',
		z.strictObject({}),
		z
			.object({ enable: z.boolean().nullish() })
			.refine((v) => Object.keys(v).some((k) => ['enable'].includes(k))),
		(a) => ({ path: `/artifactory/api/v1/bundle/retention/config/enable` }),
	),
	'searches.searchAql': operation(
		'Artifactory Query Language (AQL)',
		'read',
		z.strictObject({ body: z.string().min(1) }),
		z
			.object({
				results: z.array(z.record(z.string(), z.json())).nullish(),
				range: responseAqlRange.nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['results', 'range'].includes(k)),
			),
		(a) => ({
			path: `/artifactory/api/search/aql`,
			method: 'POST',
			body: a.body,
			plain: true,
		}),
	),
	'searches.searchArchive': operation(
		'Archive Entries Search (Class Search)',
		'read',
		z.strictObject({
			name: z.string().optional(),
			repos: z.string().optional(),
		}),
		responseArchiveSearchResult,
		(a) => ({
			path: `/artifactory/api/search/archive`,
			query: { name: a['name'], repos: a['repos'] },
		}),
	),
	'searches.searchArtifact': operation(
		'Artifact Search (Quick Search)',
		'read',
		z.strictObject({ name: z.string(), repos: z.string().optional() }),
		responseUriSearchResult,
		(a) => ({
			path: `/artifactory/api/search/artifact`,
			query: { name: a['name'], repos: a['repos'] },
		}),
	),
	'searches.searchBadChecksum': operation(
		'Bad Checksum Search',
		'read',
		z.strictObject({
			type: z.enum(['md5', 'sha1']),
			repos: z.string().optional(),
		}),
		responseBadChecksumSearchResult,
		(a) => ({
			path: `/artifactory/api/search/badChecksum`,
			query: { type: a['type'], repos: a['repos'] },
		}),
	),
	'searches.searchBuildArtifacts': operation(
		'Build Artifacts Search',
		'read',
		z.strictObject({ body: requestBuildArtifactsRequest }),
		responseBuildArtifactsSearchResult,
		(a) => ({
			path: `/artifactory/api/search/buildArtifacts`,
			method: 'POST',
			body: a.body,
		}),
	),
	'searches.searchChecksum': operation(
		'Checksum Search',
		'read',
		z.strictObject({
			md5: z.string().optional(),
			sha1: z.string().optional(),
			sha256: z.string().optional(),
			repos: z.string().optional(),
		}),
		responseUriSearchResult,
		(a) => ({
			path: `/artifactory/api/search/checksum`,
			query: {
				md5: a['md5'],
				sha1: a['sha1'],
				sha256: a['sha256'],
				repos: a['repos'],
			},
		}),
	),
	'searches.searchCreation': operation(
		'Artifacts Created in Date Range',
		'read',
		z.strictObject({
			from: z.int(),
			to: z.int().optional(),
			repos: z.string().optional(),
		}),
		responseCreationSearchResult,
		(a) => ({
			path: `/artifactory/api/search/creation`,
			query: { from: a['from'], to: a['to'], repos: a['repos'] },
		}),
	),
	'searches.searchDates': operation(
		'Artifacts With Date in Date Range',
		'read',
		z.strictObject({
			from: z.union([z.int(), z.string()]),
			to: z.union([z.int(), z.string()]).optional(),
			repos: z.string().optional(),
			dateFields: z.string(),
		}),
		responseDatesSearchResult,
		(a) => ({
			path: `/artifactory/api/search/dates`,
			query: {
				from: a['from'],
				to: a['to'],
				repos: a['repos'],
				dateFields: a['dateFields'],
			},
		}),
	),
	'searches.searchDependency': operation(
		'Builds for Dependency',
		'read',
		z.strictObject({ sha1: z.string() }),
		responseBuildDependencySearchResult,
		(a) => ({
			path: `/artifactory/api/search/dependency`,
			query: { sha1: a['sha1'] },
		}),
	),
	'searches.searchGavc': operation(
		'GAVC Search',
		'read',
		z.strictObject({
			g: z.string().optional(),
			a: z.string().optional(),
			v: z.string().optional(),
			c: z.string().optional(),
			repos: z.string().optional(),
			specific: z.boolean().optional(),
		}),
		responseGavcSearchResult,
		(a) => ({
			path: `/artifactory/api/search/gavc`,
			query: {
				g: a['g'],
				a: a['a'],
				v: a['v'],
				c: a['c'],
				repos: a['repos'],
				specific: a['specific'],
			},
		}),
	),
	'searches.searchLatestVersion': operation(
		'Artifact Latest Version Search Based on Layout',
		'read',
		z.strictObject({
			g: z.string().optional(),
			a: z.string().optional(),
			v: z.string().optional(),
			remote: z.int().optional(),
			repos: z.string().optional(),
		}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/search/latestVersion`,
			query: {
				g: a['g'],
				a: a['a'],
				v: a['v'],
				remote: a['remote'],
				repos: a['repos'],
			},
			text: true,
		}),
	),
	'searches.searchLatestVersionByProperties': operation(
		'Artifact Latest Version Search Based on Properties',
		'read',
		z.strictObject({
			repo: segment,
			path: nestedPath,
			listFiles: z.int().optional(),
		}),
		responseLatestVersionByPropertiesResult,
		(a) => ({
			path: `/artifactory/api/versions/${encodeURIComponent(a['repo'])}/${a['path'].split('/').map(encodeURIComponent).join('/')}`,
			query: { listFiles: a['listFiles'] },
		}),
	),
	'searches.searchLicense': operation(
		'License Search',
		'read',
		z.strictObject({
			unapproved: z.int().optional(),
			unknown: z.int().optional(),
			notfound: z.int().optional(),
			neutral: z.int().optional(),
			approved: z.int().optional(),
			autofind: z.int().optional(),
			repos: z.string().optional(),
		}),
		responseLicenseSearchResult,
		(a) => ({
			path: `/artifactory/api/search/license`,
			query: {
				unapproved: a['unapproved'],
				unknown: a['unknown'],
				notfound: a['notfound'],
				neutral: a['neutral'],
				approved: a['approved'],
				autofind: a['autofind'],
				repos: a['repos'],
			},
		}),
	),
	'searches.searchPattern': operation(
		'Pattern Search',
		'read',
		z.strictObject({ pattern: z.string() }),
		responsePatternSearchResult,
		(a) => ({
			path: `/artifactory/api/search/pattern`,
			query: { pattern: a['pattern'] },
		}),
	),
	'searches.searchUsage': operation(
		'Artifacts Not Downloaded Since',
		'read',
		z.strictObject({
			notUsedSince: z.int(),
			createdBefore: z.int().optional(),
			repos: z.string().optional(),
		}),
		responseUsageSearchResult,
		(a) => ({
			path: `/artifactory/api/search/usage`,
			query: {
				notUsedSince: a['notUsedSince'],
				createdBefore: a['createdBefore'],
				repos: a['repos'],
			},
		}),
	),
	'searches.searchVersions': operation(
		'Artifact Version Search',
		'read',
		z.strictObject({
			g: z.string().optional(),
			a: z.string().optional(),
			v: z.string().optional(),
			remote: z.int().optional(),
			repos: z.string().optional(),
		}),
		responseVersionSearchResult,
		(a) => ({
			path: `/artifactory/api/search/versions`,
			query: {
				g: a['g'],
				a: a['a'],
				v: a['v'],
				remote: a['remote'],
				repos: a['repos'],
			},
		}),
	),
	'distributeReleaseBundleV1.abortReleaseBundleV1Distribution': operation(
		'Abort Release Bundle V1 Distribution',
		'destructive',
		z.strictObject({
			release_bundle_name: segment,
			release_bundle_version: segment,
		}),
		z.array(responsePlatformServiceInstance),
		(a) => ({
			path: `/distribution/api/v1/distribution/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}/abort`,
			method: 'PUT',
		}),
	),
	'distributeReleaseBundleV2.abortReleaseBundleV2Distribution': operation(
		'Abort Release Bundle V2 Distribution',
		'destructive',
		z.strictObject({
			release_bundle_name: segment,
			release_bundle_version: segment,
			repository_key: z.string().optional(),
			project: z.string().optional(),
		}),
		z.array(responsePlatformServiceInstance),
		(a) => ({
			path: `/distribution/api/v2/distribution/abort/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}`,
			method: 'PUT',
			query: { repository_key: a['repository_key'], project: a['project'] },
		}),
	),
	'systemReplication.blockSystemReplication': operation(
		'Block System Replication',
		'destructive',
		z.strictObject({
			push: z.string().optional(),
			pull: z.string().optional(),
		}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/system/replications/block`,
			method: 'POST',
			query: { push: a['push'], pull: a['pull'] },
			text: true,
		}),
	),
	'metadataCalculation.calculateAlpineRepositoryMetadata': operation(
		'Calculate Alpine Repository Metadata',
		'destructive',
		z.strictObject({ repoKey: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/alpine/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			text: true,
		}),
	),
	'metadataCalculation.calculateBowerIndex': operation(
		'Calculate Bower Index',
		'destructive',
		z.strictObject({ repoKey: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/bower/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			text: true,
		}),
	),
	'metadataCalculation.calculateCachedRemoteDebianRepositoryCoordinates':
		operation(
			'Calculate Cached Remote Debian Repository Coordinates',
			'destructive',
			z.strictObject({ repoKey: segment }),
			z.object({ text: z.string().min(1) }),
			(a) => ({
				path: `/artifactory/api/deb/indexCached/${encodeURIComponent(a['repoKey'])}`,
				method: 'POST',
				text: true,
			}),
		),
	'metadataCalculation.calculateCargoRepositoryMetadata': operation(
		'Calculate Cargo Repository Metadata',
		'destructive',
		z.strictObject({ repoKey: segment, async: z.boolean().optional() }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/cargo/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			query: { async: a['async'] },
			text: true,
		}),
	),
	'metadataCalculation.calculateCocoaPodsIndex': operation(
		'Calculate CocoaPods Index',
		'destructive',
		z.strictObject({ repoKey: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/cocoapods/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			text: true,
		}),
	),
	'metadataCalculation.calculateConanRepositoryMetadata': operation(
		'Calculate Conan Repository Metadata',
		'destructive',
		z.strictObject({ repoKey: segment, async: z.boolean().optional() }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/conan/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			query: { async: a['async'] },
			text: true,
		}),
	),
	'metadataCalculation.calculateCondaRepositoryMetadata': operation(
		'Calculate Conda Repository Metadata',
		'destructive',
		z.strictObject({ repoKey: segment, async: z.boolean().optional() }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/conda/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			query: { async: a['async'] },
			text: true,
		}),
	),
	'metadataCalculation.calculateCranRepositoryMetadata': operation(
		'Calculate CRAN Repository Metadata',
		'destructive',
		z.strictObject({ repoKey: segment, async: z.boolean().optional() }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/cran/reindex/${encodeURIComponent(a['repoKey'])}`,
			method: 'POST',
			query: { async: a['async'] },
			text: true,
		}),
	),
	'metadataCalculation.calculateDebianRepositoryMetadata': operation(
		'Calculate Debian Repository Metadata',
		'destructive',
		z.strictObject({
			repoKey: segment,
			async: z.int().optional(),
			writeProps: z.int().optional(),
		}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/deb/reindex/${encodeURIComponent(a['repoKey'])}`,
			method: 'POST',
			query: { async: a['async'], writeProps: a['writeProps'] },
			text: true,
		}),
	),
	'metadataCalculation.calculateHelmChartIndex': operation(
		'Calculate Helm Chart Index',
		'destructive',
		z.strictObject({ repoKey: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/helm/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			text: true,
		}),
	),
	'metadataCalculation.calculateMavenIndex': operation(
		'Calculate Maven Index',
		'destructive',
		z.strictObject({ repos: z.string().optional(), force: z.int().optional() }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/maven`,
			method: 'POST',
			query: { repos: a['repos'], force: a['force'] },
			text: true,
		}),
	),
	'metadataCalculation.calculateMavenMetadata': operation(
		'Calculate Maven Metadata',
		'destructive',
		z.strictObject({
			repoKey: segment,
			folderPath: nestedPath,
			noneRecursive: z.boolean().optional(),
		}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/maven/calculateMetadata/${encodeURIComponent(a['repoKey'])}/${a['folderPath'].split('/').map(encodeURIComponent).join('/')}`,
			method: 'POST',
			query: { noneRecursive: a['noneRecursive'] },
			text: true,
		}),
	),
	'metadataCalculation.calculateNpmRepositoryMetadata': operation(
		'Calculate Npm Repository Metadata',
		'destructive',
		z.strictObject({ repoKey: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/npm/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			text: true,
		}),
	),
	'metadataCalculation.calculateNuGetRepositoryMetadata': operation(
		'Calculate NuGet Repository Metadata',
		'destructive',
		z.strictObject({ repoKey: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/nuget/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			text: true,
		}),
	),
	'metadataCalculation.calculateOpkgRepositoryMetadata': operation(
		'Calculate Opkg Repository Metadata',
		'destructive',
		z.strictObject({
			repoKey: segment,
			async: z.int().optional(),
			writeProps: z.int().optional(),
		}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/opkg/reindex/${encodeURIComponent(a['repoKey'])}`,
			method: 'POST',
			query: { async: a['async'], writeProps: a['writeProps'] },
			text: true,
		}),
	),
	'metadataCalculation.calculatePubRepositoryMetadata': operation(
		'Calculate Pub Repository Metadata',
		'destructive',
		z.strictObject({ repoKey: segment, async: z.boolean().optional() }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/pub/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			query: { async: a['async'] },
			text: true,
		}),
	),
	'metadataCalculation.calculatePypiRepositoryMetadata': operation(
		'Calculate PyPI Repository Metadata',
		'destructive',
		z.strictObject({ repoKey: segment, async: z.boolean().optional() }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/pypi/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			query: { async: a['async'] },
			text: true,
		}),
	),
	'metadataCalculation.calculateRubyGemsIndex': operation(
		'Calculate RubyGems Index',
		'destructive',
		z.strictObject({ repoKey: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/gems/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			text: true,
		}),
	),
	'metadataCalculation.calculateSwiftIndex': operation(
		'Calculate Swift Index',
		'destructive',
		z.strictObject({ repoKey: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/swift/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			text: true,
		}),
	),
	'metadataCalculation.calculateTerraformIndex': operation(
		'Calculate Terraform Index',
		'destructive',
		z.strictObject({ repoKey: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/terraform/${encodeURIComponent(a['repoKey'])}/reindex`,
			method: 'POST',
			text: true,
		}),
	),
	'metadataCalculation.calculateYumRepositoryMetadata': operation(
		'Calculate YUM Repository Metadata',
		'destructive',
		z.strictObject({
			repoKey: segment,
			path: z.string().optional(),
			async: z.int().optional(),
		}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/yum/${encodeURIComponent(a['repoKey'])}`,
			method: 'POST',
			query: { path: a['path'], async: a['async'] },
			text: true,
		}),
	),
	'federationManagement.convertFederatedRepositoryToLocal': operation(
		'Convert Federated Repository to a Local Repository',
		'destructive',
		z.strictObject({ body: z.array(z.string()) }),
		z.union([
			z.string(),
			z
				.object({
					failedConversionRepositories: z
						.record(z.string(), z.string())
						.nullish(),
				})
				.refine((v) =>
					Object.keys(v).some((k) =>
						['failedConversionRepositories'].includes(k),
					),
				),
		]),
		(a) => ({
			path: `/artifactory/api/federation/convertToLocal`,
			method: 'POST',
			body: a.body,
		}),
	),
	'federationManagement.convertLocalRepositoryToFederated': operation(
		'Convert Local Repository to a Federated Repository',
		'destructive',
		z.strictObject({ repoKey: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/federation/migrate/${encodeURIComponent(a['repoKey'])}`,
			method: 'POST',
			text: true,
		}),
	),
	'metadataCalculation.createDebianSnapshot': operation(
		'Create Debian Snapshot',
		'destructive',
		z.strictObject({
			repoKey: segment,
			async: z.int().optional(),
			body: z.strictObject({
				tag: z.string(),
				targetRepo: z.string(),
				distribution: z.string(),
			}),
		}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/deb/${encodeURIComponent(a['repoKey'])}/snapshot`,
			method: 'POST',
			query: { async: a['async'] },
			body: a.body,
			text: true,
		}),
	),
	'repositories.createMultipleRepositories': operation(
		'Create Multiple Repositories',
		'write',
		z.strictObject({ body: z.array(requestRepositoryConfiguration) }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/v2/repositories/batch`,
			method: 'PUT',
			body: a.body,
			text: true,
		}),
	),
	'releaseBundlesV1.createReleaseBundleV1Version': operation(
		'Create Release Bundle V1 Version',
		'destructive',
		z.strictObject({
			project: z.string().optional(),
			body: requestReleaseBundleCreation,
		}),
		responseReleaseBundleV1Version,
		(a) => ({
			path: `/distribution/api/v1/release_bundle`,
			method: 'POST',
			query: { project: a['project'] },
			body: a.body,
		}),
	),
	'repositories.createRepository': operation(
		'Create Repository',
		'write',
		z.strictObject({ repoKey: segment, body: requestRepositoryConfiguration }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/repositories/${encodeURIComponent(a['repoKey'])}`,
			method: 'PUT',
			body: a.body,
			text: true,
		}),
	),
	'releaseBundlesV1.deleteAllReleaseBundleV1Versions': operation(
		'Delete All Release Bundle V1 Versions',
		'destructive',
		z.strictObject({
			release_bundle_name: segment,
			archive: z.boolean().optional(),
		}),
		z.object({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/distribution/api/v1/release_bundle/${encodeURIComponent(a['release_bundle_name'])}`,
			method: 'DELETE',
			query: { archive: a['archive'] },
			receipt: 204,
		}),
	),
	'permissions.deleteDistributionPermission': operation(
		'Delete Permission by Name',
		'destructive',
		z.strictObject({ permission_name: segment }),
		z.object({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/distribution/api/v1/security/permissions/${encodeURIComponent(a['permission_name'])}`,
			method: 'DELETE',
			receipt: 204,
		}),
	),
	'binaryTasks.deleteFailedBinaryTasks': operation(
		'Delete Failed Binary Tasks',
		'destructive',
		z.strictObject({ repoKey: z.string(), sha1: z.string().optional() }),
		z
			.object({ deletedTasks: z.int().nullish() })
			.refine((v) => Object.keys(v).some((k) => ['deletedTasks'].includes(k))),
		(a) => ({
			path: `/artifactory/api/federation/binaries/failures/delete`,
			method: 'DELETE',
			query: { repoKey: a['repoKey'], sha1: a['sha1'] },
		}),
	),
	'artifactManagement.deleteItem': operation(
		'Delete Item',
		'destructive',
		z.strictObject({ repoKey: segment, filePath: nestedPath }),
		z.object({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/artifactory/${encodeURIComponent(a['repoKey'])}/${a['filePath'].split('/').map(encodeURIComponent).join('/')}`,
			method: 'DELETE',
			receipt: 204,
		}),
	),
	'trashCan.deleteItemFromTrashCan': operation(
		'Delete Item From Trash Can',
		'destructive',
		z.strictObject({ repoPath: nestedPath }),
		z.object({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/artifactory/api/trash/clean/${a['repoPath'].split('/').map(encodeURIComponent).join('/')}`,
			method: 'DELETE',
			receipt: 204,
		}),
	),
	'itemManagementAPIs.deleteItemProperties': operation(
		'Delete Item Properties',
		'destructive',
		z.strictObject({
			repoKey: segment,
			itemPath: nestedPath,
			properties: z.string(),
			recursive: z.int().optional(),
		}),
		z.object({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/artifactory/api/storage/${encodeURIComponent(a['repoKey'])}/${a['itemPath'].split('/').map(encodeURIComponent).join('/')}`,
			method: 'DELETE',
			query: { properties: a['properties'], recursive: a['recursive'] },
			receipt: 204,
		}),
	),
	'trashCan.deleteRedundantRecordsToTrashCanDirectories': operation(
		'Delete Redundant Records to Trash Can Directories',
		'write',
		z.strictObject({
			body: requestDeleteDirectoryTrashPropertyRequest.optional(),
		}),
		responseDeleteDirectoryTrashPropertyResponse,
		(a) => ({
			path: `/artifactory/api/deleteDirectoryTrashProperty/start`,
			method: 'POST',
			body: a.body,
		}),
	),
	'releaseBundlesV1.deleteReleaseBundleV1Version': operation(
		'Delete Release Bundle V1 Version',
		'destructive',
		z.strictObject({
			release_bundle_name: segment,
			release_bundle_version: segment,
			archive: z.boolean().optional(),
		}),
		z.object({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/distribution/api/v1/release_bundle/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}`,
			method: 'DELETE',
			query: { archive: a['archive'] },
			receipt: 204,
		}),
	),
	'distributeReleaseBundleV1.deleteReleaseBundleV1VersionFromDistributionEdges':
		operation(
			'Delete Release Bundle V1 Version from Distribution Edges',
			'destructive',
			z.strictObject({
				release_bundle_name: segment,
				release_bundle_version: segment,
				body: requestDeleteReleaseBundleRequest,
			}),
			responseDistributionResponse,
			(a) => ({
				path: `/distribution/api/v1/distribution/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}/delete`,
				method: 'POST',
				body: a.body,
			}),
		),
	'releaseBundlesV1.deleteReleaseBundleVersion': operation(
		'Delete a Release Bundle Version',
		'destructive',
		z.strictObject({ bundleName: segment, bundleVersion: segment }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/release/bundles/source/${encodeURIComponent(a['bundleName'])}/${encodeURIComponent(a['bundleVersion'])}`,
			method: 'DELETE',
			text: true,
		}),
	),
	'repositories.deleteRepositories': operation(
		'Delete Multiple Repositories',
		'destructive',
		z.strictObject({ body: z.array(z.string()) }),
		responseRepoBulkRemovalReport,
		(a) => ({
			path: `/artifactory/api/v2/repositories/batch`,
			method: 'DELETE',
			body: a.body,
		}),
	),
	'repositories.deleteRepository': operation(
		'Delete Repository',
		'destructive',
		z.strictObject({ repoKey: segment }),
		responseRemoveRepositorySuccessReport,
		(a) => ({
			path: `/artifactory/api/repositories/${encodeURIComponent(a['repoKey'])}`,
			method: 'DELETE',
		}),
	),
	'maintenance.distributeByLastDays': operation(
		'Distribute by Last Days',
		'destructive',
		z.strictObject({ body: requestDistributeByLastDaysRequest }),
		responseDistributeByLastDaysResponse,
		(a) => ({
			path: `/distribution/api/v1/maintenance/distributeByLastDays`,
			method: 'POST',
			body: a.body,
		}),
	),
	'distributeReleaseBundleV1.distributeDynamicReleaseBundleV1': operation(
		'Dynamic Distribute Release Bundle V1',
		'destructive',
		z.strictObject({ body: requestDynamicDistributionRequest }),
		responseDynamicDistributionResponse,
		(a) => ({
			path: `/distribution/api/v1/dynamic/distribute`,
			method: 'POST',
			body: a.body,
		}),
	),
	'distributeReleaseBundleV1.distributeReleaseBundleV1Version': operation(
		'Distribute Release Bundle V1 Version',
		'destructive',
		z.strictObject({
			release_bundle_name: segment,
			release_bundle_version: segment,
			body: requestDistributionRequest,
		}),
		responseDistributionResponse,
		(a) => ({
			path: `/distribution/api/v1/distribution/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'distributeReleaseBundleV2.distributeReleaseBundleV2Version': operation(
		'Distribute Release Bundle V2 Version',
		'destructive',
		z.strictObject({
			release_bundle_name: segment,
			release_bundle_version: segment,
			repository_key: z.string().optional(),
			project: z.string().optional(),
			body: requestRBv2DistributionRequest,
		}),
		responseDistributionResponse,
		(a) => ({
			path: `/distribution/api/v2/distribution/distribute/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}`,
			method: 'POST',
			query: { repository_key: a['repository_key'], project: a['project'] },
			body: a.body,
		}),
	),
	'trashCan.emptyTrashCan': operation(
		'Empty Trash Can',
		'destructive',
		z.strictObject({}),
		z.object({ httpStatus: z.literal(202) }),
		(a) => ({
			path: `/artifactory/api/trash/empty`,
			method: 'POST',
			receipt: 202,
		}),
	),
	'exportAndImportReleaseBundleV1.exportReleaseBundleV1Version': operation(
		'Export Release Bundle V1 Version',
		'destructive',
		z.strictObject({
			release_bundle_name: segment,
			release_bundle_version: segment,
		}),
		z.object({ httpStatus: z.literal(202) }),
		(a) => ({
			path: `/distribution/api/v1/export/release_bundle/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}`,
			method: 'POST',
			receipt: 202,
		}),
	),
	'federationManagement.federatedRepositoryForceFullSync': operation(
		'Federated Repository Force Full Sync',
		'destructive',
		z.strictObject({ repoKey: segment, mirror: z.string().optional() }),
		z
			.object({
				message: z.string().nullish(),
				resultPaths: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['message', 'resultPaths'].includes(k)),
			),
		(a) => ({
			path: `/artifactory/api/federation/forceFullSync/${encodeURIComponent(a['repoKey'])}`,
			method: 'POST',
			query: { mirror: a['mirror'] },
		}),
	),
	'federationManagement.federatedRepositoryFullSync': operation(
		'Federated Repository Full Sync',
		'destructive',
		z.strictObject({
			repoKey: segment,
			mirror: z.string().optional(),
			isDry: z.boolean().optional(),
		}),
		z
			.object({
				message: z.string().nullish(),
				resultPaths: z.array(z.string()).nullish(),
			})
			.refine((v) =>
				Object.keys(v).some((k) => ['message', 'resultPaths'].includes(k)),
			),
		(a) => ({
			path: `/artifactory/api/federation/fullSync/${encodeURIComponent(a['repoKey'])}`,
			method: 'POST',
			query: { mirror: a['mirror'], isDry: a['isDry'] },
		}),
	),
	'metadataCalculation.helmChartsPartialReIndexing': operation(
		'Helm Charts Partial Re-Indexing',
		'destructive',
		z.strictObject({ repoKey: segment, pathForPartialReindex: nestedPath }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/helm/${encodeURIComponent(a['repoKey'])}/${a['pathForPartialReindex'].split('/').map(encodeURIComponent).join('/')}/reindex`,
			method: 'POST',
			text: true,
		}),
	),
	'artifactManagement.moveItem': operation(
		'Move Item',
		'destructive',
		z.strictObject({
			srcRepoKey: segment,
			srcFilePath: nestedPath,
			to: z.string(),
			dry: z.int().optional(),
			suppressLayouts: z.int().optional(),
			failFast: z.int().optional(),
		}),
		responseCopyOrMoveResult,
		(a) => ({
			path: `/artifactory/api/move/${encodeURIComponent(a['srcRepoKey'])}/${a['srcFilePath'].split('/').map(encodeURIComponent).join('/')}`,
			method: 'POST',
			query: {
				to: a['to'],
				dry: a['dry'],
				suppressLayouts: a['suppressLayouts'],
				failFast: a['failFast'],
			},
		}),
	),
	'systemOperations.optimizeSystemStorage': operation(
		'Optimize System Storage',
		'destructive',
		z.strictObject({}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/system/storage/optimize`,
			method: 'POST',
			text: true,
		}),
	),
	'federationMonitoring.prioritizeFederatedRepository': operation(
		'Prioritize Federated Repository',
		'write',
		z.strictObject({
			repoKey: segment,
			priorityLevel: z.enum(['high', 'standard']),
		}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/federation/prioritization/${encodeURIComponent(a['repoKey'])}`,
			method: 'PUT',
			query: { priorityLevel: a['priorityLevel'] },
			text: true,
		}),
	),
	'federationManagement.reconnectToFederationClient': operation(
		'Reconnect to Federation Client',
		'write',
		z.strictObject({}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/federation/reconnect`,
			method: 'POST',
			text: true,
		}),
	),
	'storageInfo.refreshStorageSummaryInfo': operation(
		'Refresh Storage Summary Info',
		'write',
		z.strictObject({}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/storageinfo/calculate`,
			method: 'POST',
			text: true,
		}),
	),
	'distributeReleaseBundleV2.remoteDeleteReleaseBundleV2Distribution':
		operation(
			'Remote Delete Release Bundle V2 Distribution',
			'destructive',
			z.strictObject({
				release_bundle_name: segment,
				release_bundle_version: segment,
				repository_key: z.string().optional(),
				project: z.string().optional(),
				body: requestRBv2RemoteDeleteRequest,
			}),
			responseDistributionResponse,
			(a) => ({
				path: `/distribution/api/v2/distribution/remote_delete/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}`,
				method: 'POST',
				query: { repository_key: a['repository_key'], project: a['project'] },
				body: a.body,
			}),
		),
	'binaryTasks.replayFailedBinaryTasks': operation(
		'Replay Failed Binary Tasks',
		'destructive',
		z.strictObject({ repoKey: z.string(), sha1: z.string().optional() }),
		z
			.object({ replayTasks: z.int().nullish() })
			.refine((v) => Object.keys(v).some((k) => ['replayTasks'].includes(k))),
		(a) => ({
			path: `/artifactory/api/federation/binaries/failures/replay`,
			method: 'PUT',
			query: { repoKey: a['repoKey'], sha1: a['sha1'] },
		}),
	),
	'trashCan.restoreItemFromTrashCan': operation(
		'Restore Item from Trash Can',
		'write',
		z.strictObject({
			fromPath: nestedPath,
			to: z.string(),
			'transaction-size': z.int().optional(),
		}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/trash/restore/${a['fromPath'].split('/').map(encodeURIComponent).join('/')}`,
			method: 'POST',
			query: { to: a['to'], 'transaction-size': a['transaction-size'] },
			text: true,
		}),
	),
	'permissions.setDistributionPermission': operation(
		'Create or Update Destination Permission by Name',
		'destructive',
		z.strictObject({
			permission_name: segment,
			body: requestDestinationPermission,
		}),
		responseDestinationPermission,
		(a) => ({
			path: `/distribution/api/v1/security/permissions/${encodeURIComponent(a['permission_name'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'itemManagementAPIs.setItemProperties': operation(
		'Set Item Properties',
		'write',
		z.strictObject({
			repoKey: segment,
			itemPath: nestedPath,
			properties: z.string(),
			recursive: z.int().optional(),
		}),
		z.object({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/artifactory/api/storage/${encodeURIComponent(a['repoKey'])}/${a['itemPath'].split('/').map(encodeURIComponent).join('/')}`,
			method: 'PUT',
			query: { properties: a['properties'], recursive: a['recursive'] },
			receipt: 204,
		}),
	),
	'pruningUnreferencedData.startPudProcess': operation(
		'Start PUD Process',
		'destructive',
		z.strictObject({ body: requestStartPudProcessRequest.optional() }),
		responsePudProcessResponse,
		(a) => ({
			path: `/artifactory/api/system/storage/prune/start`,
			method: 'POST',
			body: a.body,
		}),
	),
	'pruningUnreferencedData.stopPudProcess': operation(
		'Stop PUD Process',
		'destructive',
		z.strictObject({}),
		responsePudProcessResponse,
		(a) => ({
			path: `/artifactory/api/system/storage/prune/stop`,
			method: 'POST',
		}),
	),
	'systemReplication.unblockSystemReplication': operation(
		'Unblock System Replication',
		'destructive',
		z.strictObject({
			push: z.string().optional(),
			pull: z.string().optional(),
		}),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/system/replications/unblock`,
			method: 'POST',
			query: { push: a['push'], pull: a['pull'] },
			text: true,
		}),
	),
	'itemManagementAPIs.updateItemProperties': operation(
		'Update Item Properties',
		'write',
		z.strictObject({
			repoKey: segment,
			itemPath: nestedPath,
			recursiveProperties: z.int().optional(),
			atomicProperties: z.int().optional(),
			body: requestUpdatePropertiesRequest,
		}),
		z.object({ httpStatus: z.literal(204) }),
		(a) => ({
			path: `/artifactory/api/metadata/${encodeURIComponent(a['repoKey'])}/${a['itemPath'].split('/').map(encodeURIComponent).join('/')}`,
			method: 'PATCH',
			query: {
				recursiveProperties: a['recursiveProperties'],
				atomicProperties: a['atomicProperties'],
			},
			body: a.body,
			receipt: 204,
		}),
	),
	'releaseBundlesV1.updateReleaseBundleV1Version': operation(
		'Update Release Bundle V1 Version',
		'destructive',
		z.strictObject({
			release_bundle_name: segment,
			release_bundle_version: segment,
			body: requestReleaseBundleUpdate,
		}),
		responseReleaseBundleV1Version,
		(a) => ({
			path: `/distribution/api/v1/release_bundle/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'distributeReleaseBundleV2.updateReleaseBundleV2DistributionPriority':
		operation(
			'Update Distribution Priority',
			'destructive',
			z.strictObject({
				release_bundle_name: segment,
				release_bundle_version: segment,
				distribution_tracker: z.int().positive(),
				body: requestDistributionPriorityUpdateRequest,
			}),
			responseDistributionPriorityUpdateResponse,
			(a) => ({
				path: `/distribution/api/v2/distribution/trackers/${encodeURIComponent(a['release_bundle_name'])}/${encodeURIComponent(a['release_bundle_version'])}/${encodeURIComponent(a['distribution_tracker'])}/priority`,
				method: 'PUT',
				body: a.body,
			}),
		),
	'repositories.updateRepositoryConfiguration': operation(
		'Update Repository Configuration',
		'destructive',
		z.strictObject({ repoKey: segment, body: requestRepositoryConfiguration }),
		z.object({ text: z.string().min(1) }),
		(a) => ({
			path: `/artifactory/api/repositories/${encodeURIComponent(a['repoKey'])}`,
			method: 'POST',
			body: a.body,
			text: true,
		}),
	),
	'systemOperations.zapCache': operation(
		'Zap Cache',
		'write',
		z.strictObject({ repoPath: nestedPath }),
		z
			.object({ Message: z.string().nullish() })
			.refine((v) => Object.keys(v).some((k) => ['Message'].includes(k))),
		(a) => ({
			path: `/artifactory/api/zap/${a['repoPath'].split('/').map(encodeURIComponent).join('/')}`,
			method: 'POST',
		}),
	),
	'artifactManagement.copyItem': operation(
		'Copy Item',
		'write',
		z.strictObject({
			srcRepoKey: segment,
			srcFilePath: nestedPath,
			to: z.string(),
			dry: z.int().optional(),
			suppressLayouts: z.int().optional(),
			failFast: z.int().optional(),
		}),
		responseCopyOrMoveResult,
		(a) => ({
			path: `/artifactory/api/copy/${encodeURIComponent(a['srcRepoKey'])}/${a['srcFilePath'].split('/').map(encodeURIComponent).join('/')}`,
			method: 'POST',
			query: {
				to: a['to'],
				dry: a['dry'],
				suppressLayouts: a['suppressLayouts'],
				failFast: a['failFast'],
			},
		}),
	),
};
export const jfrogEndpoints = {
	repositories: {
		getRepositoriesByTypeAndProject:
			operations['repositories.getRepositoriesByTypeAndProject'].endpoint,
		checkIfRepositoryExists:
			operations['repositories.checkIfRepositoryExists'].endpoint,
		getBatchOfRepositoriesByName:
			operations['repositories.getBatchOfRepositoriesByName'].endpoint,
		getConnectableRepositories:
			operations['repositories.getConnectableRepositories'].endpoint,
		getProjectScopedConsumers:
			operations['repositories.getProjectScopedConsumers'].endpoint,
		createMultipleRepositories:
			operations['repositories.createMultipleRepositories'].endpoint,
		createRepository: operations['repositories.createRepository'].endpoint,
		deleteRepositories: operations['repositories.deleteRepositories'].endpoint,
		deleteRepository: operations['repositories.deleteRepository'].endpoint,
		updateRepositoryConfiguration:
			operations['repositories.updateRepositoryConfiguration'].endpoint,
	},
	system: {
		distributionPing: operations['system.distributionPing'].endpoint,
		getDistributionSystemInfo:
			operations['system.getDistributionSystemInfo'].endpoint,
	},
	searches: {
		findParentManifestLists:
			operations['searches.findParentManifestLists'].endpoint,
		listDockerRepositories:
			operations['searches.listDockerRepositories'].endpoint,
		listDockerTags: operations['searches.listDockerTags'].endpoint,
		searchAql: operations['searches.searchAql'].endpoint,
		searchArchive: operations['searches.searchArchive'].endpoint,
		searchArtifact: operations['searches.searchArtifact'].endpoint,
		searchBadChecksum: operations['searches.searchBadChecksum'].endpoint,
		searchBuildArtifacts: operations['searches.searchBuildArtifacts'].endpoint,
		searchChecksum: operations['searches.searchChecksum'].endpoint,
		searchCreation: operations['searches.searchCreation'].endpoint,
		searchDates: operations['searches.searchDates'].endpoint,
		searchDependency: operations['searches.searchDependency'].endpoint,
		searchGavc: operations['searches.searchGavc'].endpoint,
		searchLatestVersion: operations['searches.searchLatestVersion'].endpoint,
		searchLatestVersionByProperties:
			operations['searches.searchLatestVersionByProperties'].endpoint,
		searchLicense: operations['searches.searchLicense'].endpoint,
		searchPattern: operations['searches.searchPattern'].endpoint,
		searchUsage: operations['searches.searchUsage'].endpoint,
		searchVersions: operations['searches.searchVersions'].endpoint,
	},
	releaseBundlesV1: {
		getAllBundles: operations['releaseBundlesV1.getAllBundles'].endpoint,
		getAllBundleVersions:
			operations['releaseBundlesV1.getAllBundleVersions'].endpoint,
		getDistributionStatusDetails:
			operations['releaseBundlesV1.getDistributionStatusDetails'].endpoint,
		getDistributionStatusDetailsByReleaseBundleV1Name:
			operations[
				'releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1Name'
			].endpoint,
		getDistributionStatusDetailsByReleaseBundleV1TrackerId:
			operations[
				'releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1TrackerId'
			].endpoint,
		getDistributionStatusDetailsByReleaseBundleV1Version:
			operations[
				'releaseBundlesV1.getDistributionStatusDetailsByReleaseBundleV1Version'
			].endpoint,
		getReleaseBundleV1VersionDetails:
			operations['releaseBundlesV1.getReleaseBundleV1VersionDetails'].endpoint,
		getReleaseBundleV1VersionsByName:
			operations['releaseBundlesV1.getReleaseBundleV1VersionsByName'].endpoint,
		getReleaseBundleVersion:
			operations['releaseBundlesV1.getReleaseBundleVersion'].endpoint,
		getReleaseBundleVersionImportStatus:
			operations['releaseBundlesV1.getReleaseBundleVersionImportStatus']
				.endpoint,
		createReleaseBundleV1Version:
			operations['releaseBundlesV1.createReleaseBundleV1Version'].endpoint,
		deleteAllReleaseBundleV1Versions:
			operations['releaseBundlesV1.deleteAllReleaseBundleV1Versions'].endpoint,
		deleteReleaseBundleV1Version:
			operations['releaseBundlesV1.deleteReleaseBundleV1Version'].endpoint,
		deleteReleaseBundleVersion:
			operations['releaseBundlesV1.deleteReleaseBundleVersion'].endpoint,
		updateReleaseBundleV1Version:
			operations['releaseBundlesV1.updateReleaseBundleV1Version'].endpoint,
	},
	distribution: {
		getAllBundles: operations['distribution.getAllBundles'].endpoint,
	},
	permissions: {
		getAllDistributionPermissions:
			operations['permissions.getAllDistributionPermissions'].endpoint,
		getDistributionPermissionByName:
			operations['permissions.getDistributionPermissionByName'].endpoint,
		deleteDistributionPermission:
			operations['permissions.deleteDistributionPermission'].endpoint,
		setDistributionPermission:
			operations['permissions.setDistributionPermission'].endpoint,
	},
	metrics: {
		getArtifactoryApplicationMetrics:
			operations['metrics.getArtifactoryApplicationMetrics'].endpoint,
		getOpenMetricsForArtifactory:
			operations['metrics.getOpenMetricsForArtifactory'].endpoint,
		getOpenMetricsForDistribution:
			operations['metrics.getOpenMetricsForDistribution'].endpoint,
	},
	systemOperations: {
		getBackgroundTasks:
			operations['systemOperations.getBackgroundTasks'].endpoint,
		optimizeSystemStorage:
			operations['systemOperations.optimizeSystemStorage'].endpoint,
		zapCache: operations['systemOperations.zapCache'].endpoint,
	},
	checksumReplication: {
		getChecksumReplication:
			operations['checksumReplication.getChecksumReplication'].endpoint,
	},
	retention: {
		getConfiguredRetentionPoliciesList:
			operations['retention.getConfiguredRetentionPoliciesList'].endpoint,
		getRetentionOperationsHistory:
			operations['retention.getRetentionOperationsHistory'].endpoint,
		getRetentionPolicyConfiguration:
			operations['retention.getRetentionPolicyConfiguration'].endpoint,
		queryStatusOfRetentionService:
			operations['retention.queryStatusOfRetentionService'].endpoint,
	},
	distributeReleaseBundleV1: {
		getDistributionEdgeNodes:
			operations['distributeReleaseBundleV1.getDistributionEdgeNodes'].endpoint,
		abortReleaseBundleV1Distribution:
			operations['distributeReleaseBundleV1.abortReleaseBundleV1Distribution']
				.endpoint,
		deleteReleaseBundleV1VersionFromDistributionEdges:
			operations[
				'distributeReleaseBundleV1.deleteReleaseBundleV1VersionFromDistributionEdges'
			].endpoint,
		distributeDynamicReleaseBundleV1:
			operations['distributeReleaseBundleV1.distributeDynamicReleaseBundleV1']
				.endpoint,
		distributeReleaseBundleV1Version:
			operations['distributeReleaseBundleV1.distributeReleaseBundleV1Version']
				.endpoint,
	},
	distributeReleaseBundleV2: {
		getDistributionStatusDetailsByTrackerId:
			operations[
				'distributeReleaseBundleV2.getDistributionStatusDetailsByTrackerId'
			].endpoint,
		getReleaseBundleV2DistributionTrackers:
			operations[
				'distributeReleaseBundleV2.getReleaseBundleV2DistributionTrackers'
			].endpoint,
		abortReleaseBundleV2Distribution:
			operations['distributeReleaseBundleV2.abortReleaseBundleV2Distribution']
				.endpoint,
		distributeReleaseBundleV2Version:
			operations['distributeReleaseBundleV2.distributeReleaseBundleV2Version']
				.endpoint,
		remoteDeleteReleaseBundleV2Distribution:
			operations[
				'distributeReleaseBundleV2.remoteDeleteReleaseBundleV2Distribution'
			].endpoint,
		updateReleaseBundleV2DistributionPriority:
			operations[
				'distributeReleaseBundleV2.updateReleaseBundleV2DistributionPriority'
			].endpoint,
	},
	exportAndImportReleaseBundleV1: {
		getExportedReleaseBundleV1Status:
			operations[
				'exportAndImportReleaseBundleV1.getExportedReleaseBundleV1Status'
			].endpoint,
		exportReleaseBundleV1Version:
			operations['exportAndImportReleaseBundleV1.exportReleaseBundleV1Version']
				.endpoint,
	},
	legacyFederationMonitoring: {
		getFederatedRepositoryStatus:
			operations['legacyFederationMonitoring.getFederatedRepositoryStatus']
				.endpoint,
		getFederatedRepositoryStatusV2:
			operations['legacyFederationMonitoring.getFederatedRepositoryStatusV2']
				.endpoint,
		getFederationMirrorLagTime:
			operations['legacyFederationMonitoring.getFederationMirrorLagTime']
				.endpoint,
		getFederationSyncState:
			operations['legacyFederationMonitoring.getFederationSyncState'].endpoint,
		getUnavailableMirrors:
			operations['legacyFederationMonitoring.getUnavailableMirrors'].endpoint,
	},
	federationMonitoring: {
		getFederationConnectionDetails:
			operations['federationMonitoring.getFederationConnectionDetails']
				.endpoint,
		getFederationStateDetails:
			operations['federationMonitoring.getFederationStateDetails'].endpoint,
		getFederationStateSummaries:
			operations['federationMonitoring.getFederationStateSummaries'].endpoint,
		prioritizeFederatedRepository:
			operations['federationMonitoring.prioritizeFederatedRepository'].endpoint,
	},
	binaryTasks: {
		getListOfFailedBinaryTasks:
			operations['binaryTasks.getListOfFailedBinaryTasks'].endpoint,
		deleteFailedBinaryTasks:
			operations['binaryTasks.deleteFailedBinaryTasks'].endpoint,
		replayFailedBinaryTasks:
			operations['binaryTasks.replayFailedBinaryTasks'].endpoint,
	},
	federationManagement: {
		getListOfInconsistentFederatedRepositories:
			operations[
				'federationManagement.getListOfInconsistentFederatedRepositories'
			].endpoint,
		convertFederatedRepositoryToLocal:
			operations['federationManagement.convertFederatedRepositoryToLocal']
				.endpoint,
		convertLocalRepositoryToFederated:
			operations['federationManagement.convertLocalRepositoryToFederated']
				.endpoint,
		federatedRepositoryForceFullSync:
			operations['federationManagement.federatedRepositoryForceFullSync']
				.endpoint,
		federatedRepositoryFullSync:
			operations['federationManagement.federatedRepositoryFullSync'].endpoint,
		reconnectToFederationClient:
			operations['federationManagement.reconnectToFederationClient'].endpoint,
	},
	pruningUnreferencedData: {
		getPudProcessStatus:
			operations['pruningUnreferencedData.getPudProcessStatus'].endpoint,
		startPudProcess:
			operations['pruningUnreferencedData.startPudProcess'].endpoint,
		stopPudProcess:
			operations['pruningUnreferencedData.stopPudProcess'].endpoint,
	},
	puppet: {
		getPuppetModules: operations['puppet.getPuppetModules'].endpoint,
		getPuppetReleases: operations['puppet.getPuppetReleases'].endpoint,
	},
	repositoryReplication: {
		getRemoteRepositoriesRegisteredForReplication:
			operations[
				'repositoryReplication.getRemoteRepositoriesRegisteredForReplication'
			].endpoint,
		getReplicationStatus:
			operations['repositoryReplication.getReplicationStatus'].endpoint,
	},
	artifactRetrieval: {
		getRubyGemVersionList:
			operations['artifactRetrieval.getRubyGemVersionList'].endpoint,
	},
	itemManagementAPIs: {
		getStorageItem: operations['itemManagementAPIs.getStorageItem'].endpoint,
		deleteItemProperties:
			operations['itemManagementAPIs.deleteItemProperties'].endpoint,
		setItemProperties:
			operations['itemManagementAPIs.setItemProperties'].endpoint,
		updateItemProperties:
			operations['itemManagementAPIs.updateItemProperties'].endpoint,
	},
	storageInfo: {
		getStorageSummaryInfo:
			operations['storageInfo.getStorageSummaryInfo'].endpoint,
		refreshStorageSummaryInfo:
			operations['storageInfo.refreshStorageSummaryInfo'].endpoint,
	},
	maintenance: {
		getStuckDistributions:
			operations['maintenance.getStuckDistributions'].endpoint,
		distributeByLastDays:
			operations['maintenance.distributeByLastDays'].endpoint,
	},
	vCS: {
		getVcsBranches: operations['vCS.getVcsBranches'].endpoint,
		getVcsTags: operations['vCS.getVcsTags'].endpoint,
	},
	systemReplication: {
		blockSystemReplication:
			operations['systemReplication.blockSystemReplication'].endpoint,
		unblockSystemReplication:
			operations['systemReplication.unblockSystemReplication'].endpoint,
	},
	metadataCalculation: {
		calculateAlpineRepositoryMetadata:
			operations['metadataCalculation.calculateAlpineRepositoryMetadata']
				.endpoint,
		calculateBowerIndex:
			operations['metadataCalculation.calculateBowerIndex'].endpoint,
		calculateCachedRemoteDebianRepositoryCoordinates:
			operations[
				'metadataCalculation.calculateCachedRemoteDebianRepositoryCoordinates'
			].endpoint,
		calculateCargoRepositoryMetadata:
			operations['metadataCalculation.calculateCargoRepositoryMetadata']
				.endpoint,
		calculateCocoaPodsIndex:
			operations['metadataCalculation.calculateCocoaPodsIndex'].endpoint,
		calculateConanRepositoryMetadata:
			operations['metadataCalculation.calculateConanRepositoryMetadata']
				.endpoint,
		calculateCondaRepositoryMetadata:
			operations['metadataCalculation.calculateCondaRepositoryMetadata']
				.endpoint,
		calculateCranRepositoryMetadata:
			operations['metadataCalculation.calculateCranRepositoryMetadata']
				.endpoint,
		calculateDebianRepositoryMetadata:
			operations['metadataCalculation.calculateDebianRepositoryMetadata']
				.endpoint,
		calculateHelmChartIndex:
			operations['metadataCalculation.calculateHelmChartIndex'].endpoint,
		calculateMavenIndex:
			operations['metadataCalculation.calculateMavenIndex'].endpoint,
		calculateMavenMetadata:
			operations['metadataCalculation.calculateMavenMetadata'].endpoint,
		calculateNpmRepositoryMetadata:
			operations['metadataCalculation.calculateNpmRepositoryMetadata'].endpoint,
		calculateNuGetRepositoryMetadata:
			operations['metadataCalculation.calculateNuGetRepositoryMetadata']
				.endpoint,
		calculateOpkgRepositoryMetadata:
			operations['metadataCalculation.calculateOpkgRepositoryMetadata']
				.endpoint,
		calculatePubRepositoryMetadata:
			operations['metadataCalculation.calculatePubRepositoryMetadata'].endpoint,
		calculatePypiRepositoryMetadata:
			operations['metadataCalculation.calculatePypiRepositoryMetadata']
				.endpoint,
		calculateRubyGemsIndex:
			operations['metadataCalculation.calculateRubyGemsIndex'].endpoint,
		calculateSwiftIndex:
			operations['metadataCalculation.calculateSwiftIndex'].endpoint,
		calculateTerraformIndex:
			operations['metadataCalculation.calculateTerraformIndex'].endpoint,
		calculateYumRepositoryMetadata:
			operations['metadataCalculation.calculateYumRepositoryMetadata'].endpoint,
		createDebianSnapshot:
			operations['metadataCalculation.createDebianSnapshot'].endpoint,
		helmChartsPartialReIndexing:
			operations['metadataCalculation.helmChartsPartialReIndexing'].endpoint,
	},
	artifactManagement: {
		deleteItem: operations['artifactManagement.deleteItem'].endpoint,
		moveItem: operations['artifactManagement.moveItem'].endpoint,
		copyItem: operations['artifactManagement.copyItem'].endpoint,
	},
	trashCan: {
		deleteItemFromTrashCan:
			operations['trashCan.deleteItemFromTrashCan'].endpoint,
		deleteRedundantRecordsToTrashCanDirectories:
			operations['trashCan.deleteRedundantRecordsToTrashCanDirectories']
				.endpoint,
		emptyTrashCan: operations['trashCan.emptyTrashCan'].endpoint,
		restoreItemFromTrashCan:
			operations['trashCan.restoreItemFromTrashCan'].endpoint,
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
export const jfrogEndpointSchemas = selectOperations(({ input, output }) => ({
	input,
	output,
}));
export const jfrogEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const jfrogEndpointInputSchemas = selectOperations(({ input }) => input);
export const jfrogEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
