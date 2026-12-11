// Generated from Seqera's OpenAPI spec (https://cloud.seqera.io/openapi/seqera-api-latest.yml,
// fetched 2026-12-11); seqera-manifest.json is the same contract as JSON.
// Inputs are the published parameters and request bodies in one object. Outputs
// make every declared field optional and nullable. Zod preserves additional
// response fields at runtime. Regenerate rather than edit.

export type SeqeraJsonValue =
	| null
	| boolean
	| number
	| string
	| SeqeraJsonValue[]
	| { [key: string]: SeqeraJsonValue | undefined };

export const SEQERA_OPERATION_IDS = [
	'datasets.get',
	'datasets.list',
	'datasets.listLatestVersions',
	'datasets.listVersions',
	'labels.create',
	'labels.delete',
	'labels.list',
	'labels.update',
	'organizations.get',
	'organizations.getQuotas',
	'organizations.list',
	'pipelines.get',
	'pipelines.list',
	'pipelines.listVersions',
	'runs.cancel',
	'runs.delete',
	'runs.get',
	'runs.getMetrics',
	'runs.getProgress',
	'runs.getStar',
	'runs.list',
	'runs.listTasks',
	'runs.star',
	'runs.summarizeTasks',
	'runs.unstar',
	'service.getInfo',
	'teams.get',
	'teams.list',
	'workspaces.create',
	'workspaces.delete',
	'workspaces.get',
	'workspaces.list',
	'workspaces.update',
	'workspaces.validateName',
] as const;

export type SeqeraOperationId = (typeof SEQERA_OPERATION_IDS)[number];

export type SeqeraDatasetQueryAttributeInput = 'labels';

export type SeqeraLabelTypeInput = 'simple' | 'resource' | 'all';

export type SeqeraPipelineListParamsSortByInput =
	| 'CREATED_DATE'
	| 'UPDATED_DATE'
	| 'NAME';

export type SeqeraPipelineListParamsSortDirInput = 'ASCENDING' | 'DESCENDING';

export type SeqeraPipelineQueryAttributeInput =
	| 'optimized'
	| 'labels'
	| 'computeEnv';

export type SeqeraVisibilityInput = 'PRIVATE' | 'SHARED';

export type SeqeraWorkflowQueryAttributeInput =
	| 'optimized'
	| 'labels'
	| 'messages'
	| 'minimal'
	| 'pipelineInfo';

export type SeqeraWorkspaceInput = {
	description?: string;
	fullName: string;
	name: string;
	visibility: SeqeraVisibilityInput;
};

export type SeqeraAnalytics = {
	hubspotId?: string | null;
	posthogApiHost?: string | null;
	posthogApiKey?: string | null;
};

export type SeqeraChangeStatus = string;

export type SeqeraCloudPriceModel = string;

export type SeqeraComputeEnvDbDto = {
	id?: string | null;
	name?: string | null;
	platform?: string | null;
	region?: string | null;
};

export type SeqeraComputePlatformDto = {
	id?: string | null;
	name?: string | null;
};

export type SeqeraCreateLabelResponse = {
	id?: number | null;
	isDefault?: boolean | null;
	name?: string | null;
	resource?: boolean | null;
	value?: string | null;
};

export type SeqeraCreateWorkflowStarResponse = {
	workflowId?: string | null;
};

export type SeqeraCreateWorkspaceResponse = {
	workspace?: SeqeraWorkspace | null;
};

export type SeqeraDatasetDto = {
	dateCreated?: string | null;
	deleted?: boolean | null;
	description?: string | null;
	hidden?: boolean | null;
	id?: string | null;
	labels?: Array<SeqeraLabelDbDto> | null;
	lastUpdated?: string | null;
	lastUpdatedBy?: SeqeraUserInfo | null;
	mediaType?: string | null;
	name?: string | null;
	organizationId?: number | null;
	runsInfo?: SeqeraDatasetRunsInfo | null;
	sourceType?: SeqeraSourceType | null;
	user?: SeqeraUserInfo | null;
	version?: number | null;
	workspaceId?: number | null;
};

export type SeqeraDatasetRunsInfo = {
	lastUsed?: string | null;
	runsCount?: number | null;
};

export type SeqeraDatasetVersionDto = {
	createdBy?: SeqeraUserInfo | null;
	datasetDescription?: string | null;
	datasetId?: string | null;
	datasetName?: string | null;
	dateCreated?: string | null;
	disabled?: boolean | null;
	fileName?: string | null;
	fileSize?: number | null;
	hasHeader?: boolean | null;
	lastUpdated?: string | null;
	linkedSource?: SeqeraLinkedSourceDto | null;
	mediaType?: string | null;
	url?: string | null;
	version?: number | null;
	workspaceId?: number | null;
};

export type SeqeraDescribeDatasetResponse = {
	dataset?: SeqeraDatasetDto | null;
};

export type SeqeraDescribeOrganizationQuotasResponse = {
	quotas?: SeqeraOrganizationQuotas | null;
};

export type SeqeraDescribeOrganizationResponse = {
	organization?: SeqeraOrganizationDbDto | null;
};

export type SeqeraDescribePipelineResponse = {
	pipeline?: SeqeraPipelineDbDto | null;
};

export type SeqeraDescribeTaskResponse = {
	task?: SeqeraTask | null;
};

export type SeqeraDescribeTeamResponse = {
	team?: SeqeraTeamDbDto | null;
};

export type SeqeraDescribeWorkflowResponse = {
	cost?: number | null;
	costCurrency?: string | null;
	costIsEstimate?: boolean | null;
	instancesOnDemand?: number | null;
	instancesProvisioned?: number | null;
	instancesSpot?: number | null;
	instancesUnknown?: number | null;
	labels?: Array<SeqeraLabelDbDto> | null;
	optimized?: boolean | null;
	orgId?: number | null;
	orgName?: string | null;
	pipelineInfo?: SeqeraPipelineMinInfoResponse | null;
	platform?: SeqeraComputePlatformDto | null;
	progress?: SeqeraProgressData | null;
	provisioningModel?: string | null;
	schedConfig?: SeqeraSchedConfig | null;
	schedEnabled?: boolean | null;
	schedRunId?: string | null;
	workflow?: SeqeraWorkflowDescribeResponseDto | null;
	workspaceId?: number | null;
	workspaceName?: string | null;
};

export type SeqeraDescribeWorkspaceResponse = {
	workspace?: SeqeraWorkspace | null;
};

export type SeqeraGetProgressResponse = {
	progress?: SeqeraProgressData | null;
};

export type SeqeraGetWorkflowMetricsResponse = {
	metrics?: Array<SeqeraWorkflowMetrics> | null;
};

export type SeqeraGpuMetrics = {
	active_time?: number | null;
	avg_mem?: number | null;
	avg_mem_bw_util?: number | null;
	driver?: string | null;
	mem?: number | null;
	name?: string | null;
	pct?: number | null;
	pct_mem?: number | null;
	peak?: number | null;
	peak_mem?: number | null;
	peak_mem_bw_util?: number | null;
	peak_mem_used?: number | null;
};

export type SeqeraLabelDbDto = {
	dateCreated?: string | null;
	id?: number | null;
	isDefault?: boolean | null;
	isDynamic?: boolean | null;
	isInterpolated?: boolean | null;
	name?: string | null;
	resource?: boolean | null;
	value?: string | null;
};

export type SeqeraLinkedSourceDto = {
	changeStatus?: SeqeraChangeStatus | null;
	checkedAt?: string | null;
	hasChangeIndicators?: boolean | null;
	url?: string | null;
};

export type SeqeraListDatasetVersionsResponse = {
	totalSize?: number | null;
	versions?: Array<SeqeraDatasetVersionDto> | null;
};

export type SeqeraListDatasetsResponse = {
	datasets?: Array<SeqeraDatasetDto> | null;
	totalSize?: number | null;
};

export type SeqeraListLabelsResponse = {
	labels?: Array<SeqeraLabelDbDto> | null;
	totalSize?: number | null;
};

export type SeqeraListOrganizationsResponse = {
	organizations?: Array<SeqeraOrganizationDbDto> | null;
	totalSize?: number | null;
};

export type SeqeraListPipelineVersionsResponse = {
	totalSize?: number | null;
	versions?: Array<SeqeraPipelineDbDto> | null;
};

export type SeqeraListPipelinesResponse = {
	pipelines?: Array<SeqeraPipelineDbDto> | null;
	totalSize?: number | null;
};

export type SeqeraListTaskProcessSummaryResponse = {
	processes?: Array<SeqeraTaskProcessSummary> | null;
};

export type SeqeraListTasksResponse = {
	tasks?: Array<SeqeraDescribeTaskResponse> | null;
	total?: number | null;
};

export type SeqeraListTeamResponse = {
	teams?: Array<SeqeraTeamDbDto> | null;
	totalSize?: number | null;
};

export type SeqeraListWorkflowsResponse = {
	hasMore?: boolean | null;
	totalSize?: number | null;
	workflows?: Array<SeqeraListWorkflowsResponseListWorkflowsElement> | null;
};

export type SeqeraListWorkflowsResponseListWorkflowsElement = {
	labels?: Array<SeqeraLabelDbDto> | null;
	optimized?: boolean | null;
	orgId?: number | null;
	orgName?: string | null;
	pipelineInfo?: SeqeraPipelineMinInfoResponse | null;
	progress?: SeqeraProgressData | null;
	starred?: boolean | null;
	workflow?: SeqeraWorkflowListResponseDto | null;
	workspaceId?: number | null;
	workspaceName?: string | null;
};

export type SeqeraListWorkspacesResponse = {
	workspaces?: Array<SeqeraWorkspaceDbDto> | null;
};

export type SeqeraNavbarConfig = {
	menus?: Array<SeqeraNavbarConfigNavbarMenu> | null;
};

export type SeqeraNavbarConfigNavbarMenu = {
	label?: string | null;
	url?: string | null;
};

export type SeqeraOrgRole = string;

export type SeqeraOrgType = string;

export type SeqeraOrganizationDbDto = {
	description?: string | null;
	fullName?: string | null;
	location?: string | null;
	logoId?: string | null;
	logoUrl?: string | null;
	memberId?: number | null;
	memberRole?: SeqeraOrgRole | null;
	name?: string | null;
	orgId?: number | null;
	paying?: boolean | null;
	type?: SeqeraOrgType | null;
	website?: string | null;
};

export type SeqeraOrganizationQuotas = {
	maxCustomRolesPerOrg?: number | null;
	maxDataStudiosRunning?: number | null;
	maxDatasetsPerWorkspace?: number | null;
	maxFusionThroughputBytes?: number | null;
	maxLabelsPerWorkspace?: number | null;
	maxMembers?: number | null;
	maxParticipantsPerWorkspace?: number | null;
	maxPipelinesPerWorkspace?: number | null;
	maxRunHistory?: number | null;
	maxRuns?: number | null;
	maxSeqeraComputeComputeEnvs?: number | null;
	maxTeams?: number | null;
	maxVersionsPerDataset?: number | null;
	maxWorkspaces?: number | null;
};

export type SeqeraPipelineDbDto = {
	computeEnv?: SeqeraComputeEnvDbDto | null;
	deleted?: boolean | null;
	description?: string | null;
	icon?: string | null;
	labels?: Array<SeqeraLabelDbDto> | null;
	lastUpdated?: string | null;
	name?: string | null;
	optimizationId?: string | null;
	optimizationStatus?: SeqeraPipelineOptimizationStatus | null;
	optimizationTargets?: string | null;
	orgId?: number | null;
	orgName?: string | null;
	pipelineId?: number | null;
	repository?: string | null;
	userFirstName?: string | null;
	userId?: number | null;
	userLastName?: string | null;
	userName?: string | null;
	version?: SeqeraPipelineVersionFullInfoDto | null;
	visibility?: string | null;
	workspaceId?: number | null;
	workspaceName?: string | null;
};

export type SeqeraPipelineMinInfoResponse = {
	id?: number | null;
	version?: SeqeraPipelineMinInfoResponsePipelineVersionMinInfoResponse | null;
	workspaceId?: number | null;
};

export type SeqeraPipelineMinInfoResponsePipelineVersionMinInfoResponse = {
	dateCreated?: string | null;
	hash?: string | null;
	id?: string | null;
	isDefault?: boolean | null;
	isDraftVersion?: boolean | null;
	lastUpdated?: string | null;
	name?: string | null;
};

export type SeqeraPipelineOptimizationStatus = string;

export type SeqeraPipelineVersionFullInfoDto = {
	creatorAvatarUrl?: string | null;
	creatorFirstName?: string | null;
	creatorLastName?: string | null;
	creatorUserId?: number | null;
	creatorUserName?: string | null;
	dateCreated?: string | null;
	hash?: string | null;
	id?: string | null;
	isDefault?: boolean | null;
	lastUpdated?: string | null;
	name?: string | null;
};

export type SeqeraProcessLoad = {
	aborted?: number | null;
	cached?: number | null;
	cpuEfficiency?: number | null;
	cpuLoad?: number | null;
	cpuShareMillis?: number | null;
	cpuShares?: number | null;
	cpuTime?: number | null;
	cpus?: number | null;
	dateCreated?: string | null;
	failed?: number | null;
	firstSubmit?: string | null;
	ignored?: number | null;
	invCtxSwitch?: number | null;
	lastComplete?: string | null;
	lastUpdated?: string | null;
	loadCpus?: number | null;
	loadMemory?: number | null;
	loadTasks?: number | null;
	memoryEfficiency?: number | null;
	memoryReq?: number | null;
	memoryRss?: number | null;
	peakCpus?: number | null;
	peakMemory?: number | null;
	peakTasks?: number | null;
	pending?: number | null;
	process?: string | null;
	readBytes?: number | null;
	retries?: number | null;
	running?: number | null;
	submitted?: number | null;
	succeeded?: number | null;
	version?: number | null;
	volCtxSwitch?: number | null;
	writeBytes?: number | null;
};

export type SeqeraProgressData = {
	processesProgress?: Array<SeqeraProcessLoad> | null;
	totalProcesses?: number | null;
	workflowProgress?: SeqeraWorkflowLoad | null;
};

export type SeqeraResourceAllocation = {
	acceleratorCount?: number | null;
	acceleratorName?: string | null;
	acceleratorType?: string | null;
	cpuShares?: number | null;
	memoryMiB?: number | null;
	time?: string | null;
};

export type SeqeraResourceData = {
	max?: number | null;
	maxLabel?: string | null;
	mean?: number | null;
	min?: number | null;
	minLabel?: string | null;
	q1?: number | null;
	q1Label?: string | null;
	q2?: number | null;
	q2Label?: string | null;
	q3?: number | null;
	q3Label?: string | null;
	warnings?: Array<string> | null;
};

export type SeqeraSchedConfig = {
	/** Regions besides the compute environment region where the Seqera Scheduler may run the tasks of a run, each with the network its instances use there. AWS only. A region without a network uses its default VPC. null means the run uses only the compute environment region. */
	additionalRegions?: Array<SeqeraSchedConfigAdditionalRegion> | null;
	/** Backend used by Intelligent Compute to run tasks. 'VM' (default) runs tasks on cloud VMs and is the only value accepted when creating a compute environment. 'ECS' and 'EC2' (AWS only) are deprecated and only reported for existing compute environments. */
	backendStrategy?: string | null;
	/** Fully-qualified BigQuery table holding the Cloud Billing export, as 'project.dataset.table'. Enables billed-cost retrieval for runs on this compute environment. Google Cloud only. The export is not retroactive, so cost is unavailable for runs that predate it. null means cost retrieval is… */
	billingExportTable?: string | null;
	diskAllocation?: string | null;
	/** Enable Fusion snapshots so interrupted (e.g. spot-reclaimed) tasks can resume from a snapshot instead of restarting from scratch. */
	fusionSnapshots?: boolean | null;
	/** EC2 instance types for compute nodes. Leave empty to automatically select the most cost-effective types for each task. */
	machineTypes?: Array<string> | null;
	/** Maximum concurrent vCPUs a single user may hold across their runs in this compute environment. null means unlimited. */
	maxCpusPerUser?: number | null;
	/** Maximum number of Spot provisioning attempts for a task, including the first one, before giving up on Spot capacity. 1 means a single attempt with no retry. Only used when the provisioning model is 'spot' or 'spotFirst'. Allowed range: 1-10. */
	maxSpotAttempts?: number | null;
	/** When true, only use instance types providing local SSD (NVMe) storage. Maps to diskAllocation='nvme'. */
	nvmeEnabled?: boolean | null;
	/** Warm-pool configuration. When present and enabled, the scheduler maintains a pool of idle VMs ready to absorb incoming tasks with sub-5s start latency. */
	pool?: SeqeraSchedConfigPool | null;
	/** Resource-prediction model used by Intelligent Compute to size tasks. Suggested values: 'qr/v3' (default, stored when omitted on creation), 'none' (no prediction). A compute environment stored without one runs with no prediction. 'qr/v1' and 'qr/v2' are deprecated and treated as 'qr/v3' by the… */
	predictionModel?: string | null;
	provisioningModel?: string | null;
};

export type SeqeraSchedConfigAdditionalRegion = {
	/** The network the instances use in this region. null means the default VPC of the region. */
	network?: SeqeraSchedConfigNetwork | null;
	/** The region, e.g. 'eu-west-2'. Must be in the AWS partition and on the continent of the compute environment region. */
	region?: string | null;
};

export type SeqeraSchedConfigNetwork = {
	/** The security groups of the instances, in the VPC the network resolves to. null means the Seqera Scheduler creates an egress-only security group in the VPC. */
	securityGroups?: Array<string> | null;
	/** The subnets the instances run in. They must belong to a single VPC and have an outbound route. */
	subnetIds?: Array<string> | null;
	/** The VPC. When subnetIds is given, it must be the VPC of the subnets. */
	vpcId?: string | null;
};

export type SeqeraSchedConfigPool = {
	/** Target number of idle VMs to keep warm. Bounds total warm-VM cost across all of this CE's pool clusters. */
	desiredWarm?: number | null;
	/** Whether the warm pool is active for this CE. When false, the scheduler will not maintain idle VMs. */
	enabled?: boolean | null;
	/** Seconds of inactivity after which the warm pool scales to zero. Set to 0 to never scale to zero. */
	scaleToZeroSecs?: number | null;
};

export type SeqeraServiceInfo = {
	allowInstanceCredentials?: boolean | null;
	allowLocalRepos?: boolean | null;
	allowNextflowCliLogs?: boolean | null;
	allowSchedRoleCredentials?: boolean | null;
	analytics?: SeqeraAnalytics | null;
	apiVersion?: string | null;
	authTypes?: Array<string> | null;
	commitId?: string | null;
	contactEmail?: string | null;
	contentMaxFileSize?: number | null;
	contentUrl?: string | null;
	creditPurchasesEnabled?: boolean | null;
	/** Warning window in minutes before a Data Studio session auto-stops, during which the Extend Lifespan option is shown */
	dataStudioApproachingExpirationThresholdMinutes?: number | null;
	evalWorkspaceIds?: Array<number> | null;
	forgePrefix?: string | null;
	groundswellAllowedWorkspaces?: Array<number> | null;
	groundswellEnabled?: boolean | null;
	heartbeatInterval?: number | null;
	landingUrl?: string | null;
	launchConfigTextMaxSize?: number | null;
	launchParamsTextMaxSize?: number | null;
	llmEnabled?: boolean | null;
	loginPath?: string | null;
	logoutUrl?: string | null;
	navbar?: SeqeraNavbarConfig | null;
	seqeraAgentBackendUrl?: string | null;
	seqeraAiBaseUrl?: string | null;
	seqeraCloud?: boolean | null;
	seqeraComputeEnabled?: boolean | null;
	/** Whether Studios are enabled for at least one workspace on this installation */
	studiosEnabled?: boolean | null;
	termsOfUseUrl?: string | null;
	userWorkspaceEnabled?: boolean | null;
	version?: string | null;
	waveEnabled?: boolean | null;
};

export type SeqeraServiceInfoResponse = {
	serviceInfo?: SeqeraServiceInfo | null;
};

export type SeqeraSourceType = string;

export type SeqeraTask = {
	attempt?: number | null;
	cloudZone?: string | null;
	complete?: string | null;
	container?: string | null;
	cost?: number | null;
	cpus?: number | null;
	dateCreated?: string | null;
	disk?: number | null;
	duration?: number | null;
	errorAction?: string | null;
	executor?: string | null;
	exit?: number | null;
	exitStatus?: number | null;
	gpuMetrics?: SeqeraGpuMetrics | null;
	hash?: string | null;
	id?: number | null;
	invCtxt?: number | null;
	lastUpdated?: string | null;
	logStreamId?: string | null;
	machineType?: string | null;
	memory?: number | null;
	module?: Array<string> | null;
	name?: string | null;
	nativeId?: string | null;
	numSpotInterruptions?: number | null;
	pcpu?: number | null;
	peakRss?: number | null;
	peakVmem?: number | null;
	pmem?: number | null;
	priceModel?: SeqeraCloudPriceModel | null;
	process?: string | null;
	queue?: string | null;
	rchar?: number | null;
	readBytes?: number | null;
	realtime?: number | null;
	resourceAllocation?: SeqeraResourceAllocation | null;
	rss?: number | null;
	scratch?: string | null;
	start?: string | null;
	status?: SeqeraTaskStatus | null;
	submit?: string | null;
	syscr?: number | null;
	syscw?: number | null;
	tag?: string | null;
	taskId?: number | null;
	time?: number | null;
	vmem?: number | null;
	volCtxt?: number | null;
	wchar?: number | null;
	workdir?: string | null;
	writeBytes?: number | null;
};

export type SeqeraTaskProcessSummary = {
	firstSubmit?: string | null;
	lastComplete?: string | null;
	process?: string | null;
	taskCount?: number | null;
};

export type SeqeraTaskStatus = string;

export type SeqeraTeamDbDto = {
	avatarUrl?: string | null;
	description?: string | null;
	idpGroupId?: number | null;
	idpGroupName?: string | null;
	membersCount?: number | null;
	name?: string | null;
	teamId?: number | null;
};

export type SeqeraUpdateLabelResponse = {
	id?: number | null;
	isDefault?: boolean | null;
	name?: string | null;
	value?: string | null;
};

export type SeqeraUserInfo = {
	avatar?: string | null;
	email?: string | null;
	id?: number | null;
	userName?: string | null;
};

export type SeqeraVisibility = string;

export type SeqeraWfFusionMeta = {
	enabled?: boolean | null;
	version?: string | null;
};

export type SeqeraWfManifest = {
	author?: string | null;
	defaultBranch?: string | null;
	description?: string | null;
	gitmodules?: string | null;
	homePage?: string | null;
	icon?: string | null;
	mainScript?: string | null;
	name?: string | null;
	nextflowVersion?: string | null;
	version?: string | null;
};

export type SeqeraWfNextflow = {
	build?: string | null;
	timestamp?: string | null;
	version?: string | null;
};

export type SeqeraWfStats = {
	cachedCount?: number | null;
	cachedCountFmt?: string | null;
	cachedDuration?: number | null;
	cachedPct?: number | null;
	computeTimeFmt?: string | null;
	failedCount?: number | null;
	failedCountFmt?: string | null;
	failedDuration?: number | null;
	failedPct?: number | null;
	ignoredCount?: number | null;
	ignoredCountFmt?: string | null;
	ignoredPct?: number | null;
	succeedCount?: number | null;
	succeedCountFmt?: string | null;
	succeedDuration?: number | null;
	succeedPct?: number | null;
};

export type SeqeraWfWaveMeta = {
	enabled?: boolean | null;
};

export type SeqeraWorkflowDescribeResponseDto =
	SeqeraWorkflowListResponseDto & {
		configProfiles?: Array<string> | null;
		fusion?: SeqeraWfFusionMeta | null;
		fusionVersion?: string | null;
		globalCachePath?: string | null;
		logFile?: string | null;
		nextflowConfig?: string | null;
		nextflowVersion?: string | null;
		operationId?: string | null;
		outFile?: string | null;
		postRunScript?: string | null;
		preRunScript?: string | null;
		syntaxParser?: string | null;
		towerConfig?: string | null;
		wave?: SeqeraWfWaveMeta | null;
	};

export type SeqeraWorkflowListResponseDto = {
	commitId?: string | null;
	complete?: string | null;
	container?: string | null;
	containerEngine?: string | null;
	dateCreated?: string | null;
	deleted?: boolean | null;
	duration?: number | null;
	exitStatus?: number | null;
	homeDir?: string | null;
	id?: string | null;
	lastUpdated?: string | null;
	launchId?: string | null;
	manifest?: SeqeraWfManifest | null;
	nextflow?: SeqeraWfNextflow | null;
	ownerId?: number | null;
	profile?: string | null;
	projectDir?: string | null;
	projectName?: string | null;
	repository?: string | null;
	requiresAttention?: boolean | null;
	resume?: boolean | null;
	revision?: string | null;
	runName?: string | null;
	scriptFile?: string | null;
	scriptId?: string | null;
	scriptName?: string | null;
	sessionId?: string | null;
	start?: string | null;
	stats?: SeqeraWfStats | null;
	status?: SeqeraWorkflowStatus | null;
	submit?: string | null;
	success?: boolean | null;
	userName?: string | null;
	workDir?: string | null;
};

export type SeqeraWorkflowLoad = {
	aborted?: number | null;
	cached?: number | null;
	cost?: number | null;
	cpuEfficiency?: number | null;
	cpuLoad?: number | null;
	cpuShareMillis?: number | null;
	cpuShares?: number | null;
	cpuTime?: number | null;
	cpus?: number | null;
	dateCreated?: string | null;
	executors?: Array<string> | null;
	failed?: number | null;
	ignored?: number | null;
	invCtxSwitch?: number | null;
	lastUpdated?: string | null;
	loadCpus?: number | null;
	loadMemory?: number | null;
	loadTasks?: number | null;
	memoryEfficiency?: number | null;
	memoryReq?: number | null;
	memoryRss?: number | null;
	netCost?: number | null;
	netCpuLoad?: number | null;
	netCpuShareMillis?: number | null;
	netCpuShares?: number | null;
	netCpuTime?: number | null;
	netCpus?: number | null;
	netInvCtxSwitch?: number | null;
	netMemoryConsumption?: number | null;
	netMemoryReq?: number | null;
	netMemoryRss?: number | null;
	netReadBytes?: number | null;
	netVolCtxSwitch?: number | null;
	netWriteBytes?: number | null;
	numSpotInterruptions?: number | null;
	peakCpus?: number | null;
	peakMemory?: number | null;
	peakTasks?: number | null;
	pending?: number | null;
	readBytes?: number | null;
	requestedCpuTime?: number | null;
	requestedMemory?: number | null;
	retries?: number | null;
	running?: number | null;
	submitted?: number | null;
	succeeded?: number | null;
	version?: number | null;
	volCtxSwitch?: number | null;
	writeBytes?: number | null;
};

export type SeqeraWorkflowMetrics = {
	cpu?: SeqeraResourceData | null;
	cpuUsage?: SeqeraResourceData | null;
	gpuMemAvg?: SeqeraResourceData | null;
	gpuMemPeak?: SeqeraResourceData | null;
	gpuUsage?: SeqeraResourceData | null;
	id?: number | null;
	mem?: SeqeraResourceData | null;
	memUsage?: SeqeraResourceData | null;
	process?: string | null;
	reads?: SeqeraResourceData | null;
	time?: SeqeraResourceData | null;
	timeUsage?: SeqeraResourceData | null;
	vmem?: SeqeraResourceData | null;
	writes?: SeqeraResourceData | null;
};

export type SeqeraWorkflowStatus = string;

export type SeqeraWorkspace = {
	dateCreated?: string | null;
	description?: string | null;
	fullName?: string | null;
	id?: number | null;
	lastUpdated?: string | null;
	name?: string | null;
	visibility?: SeqeraVisibility | null;
};

export type SeqeraWorkspaceDbDto = {
	description?: string | null;
	fullName?: string | null;
	id?: number | null;
	name?: string | null;
	visibility?: SeqeraVisibility | null;
};

export type SeqeraOperationInputs = {
	'datasets.get': {
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Dataset string identifier */
		datasetId: string;
		/** Additional attribute values to include in the response (`labels`). Returns an empty value (`labels: null`) if omitted. */
		attributes?: Array<SeqeraDatasetQueryAttributeInput>;
	};
	'datasets.list': {
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Pagination max results */
		max?: number;
		/** Pagination offset */
		offset?: number;
		/** Optional dataset search query. Free text matches the dataset name. Supports the `userName`, `createdAfter`, `createdBefore`, `updatedAfter`, `updatedBefore`, `usedAfter`, `usedBefore`, `label`, and `visibility` keywords. A `visibility` search keyword takes precedence over the separate… */
		search?: string;
		/** Sort field supports (`name`, `modified`), defaults to `name` */
		sortBy?: string;
		/** Sort direction supports (`asc`, `desc`), defaults to `asc` */
		sortDir?: string;
		/** Visibility option supports (`visible`, `hidden`, `all`), defaults to `visible` */
		visibility?: string;
		/** Additional attribute values to include in the response (`labels`). Returns an empty value (`labels: null`) if omitted. */
		attributes?: Array<SeqeraDatasetQueryAttributeInput>;
	};
	'datasets.listLatestVersions': {
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Dataset MIME type */
		mimeType?: string;
		/** Pagination max results */
		max?: number;
		/** Pagination offset */
		offset?: number;
		/** Optional dataset-version search query. Free text matches the dataset name. Supports the `userName`, `createdAfter`, `createdBefore`, `updatedAfter`, `updatedBefore`, `usedAfter`, and `usedBefore` keywords. The `label` and `visibility` keywords supported by dataset search are not supported for… */
		search?: string;
	};
	'datasets.listVersions': {
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Dataset string identifier */
		datasetId: string;
		/** Optional MIME type filter */
		mimeType?: string;
	};
	'labels.create': {
		/** Workspace numeric identifier */
		workspaceId?: number;
		isDefault?: boolean;
		name: string;
		resource?: boolean;
		value?: string;
	};
	'labels.delete': {
		/** Label numeric identifier */
		labelId: number;
		/** Workspace numeric identifier */
		workspaceId?: number;
	};
	'labels.list': {
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Pagination max results */
		max?: number;
		/** Pagination offset */
		offset?: number;
		/** Optional case-insensitive search of label names. Use `name=value` to match the name exactly and the value partially. Explicit wildcards are supported in either part. */
		search?: string;
		/** Label type */
		type?: SeqeraLabelTypeInput;
		/** Label default flag */
		isDefault?: boolean;
	};
	'labels.update': {
		/** Label numeric identifier */
		labelId: number;
		/** Workspace numeric identifier */
		workspaceId?: number;
		isDefault?: boolean;
		name?: string;
		value?: string;
	};
	'organizations.get': {
		/** Organization numeric identifier */
		orgId: number;
	};
	'organizations.getQuotas': {
		/** Organization numeric identifier */
		orgId: number;
		/** Optional list of quota names to include */
		include?: Array<Record<string, SeqeraJsonValue>>;
	};
	'organizations.list': {
		/** Organization user role identifier */
		role?: string;
	};
	'pipelines.get': {
		/** Pipeline numeric identifier */
		pipelineId: number;
		/** Additional attribute values to include in the response (`labels`, `optimized` status, `computeEnv`). Returns an empty value (`labels: null`, etc.) if omitted. */
		attributes?: Array<SeqeraPipelineQueryAttributeInput>;
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Source workspace numeric identifier */
		sourceWorkspaceId?: number | null;
	};
	'pipelines.list': {
		/** Additional attribute values to include in the response (`labels`, `optimized` status, `computeEnv`). Returns an empty value (`labels: null`, etc.) if omitted. */
		attributes?: Array<SeqeraPipelineQueryAttributeInput>;
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Pagination max results */
		max?: number;
		/** Pagination offset */
		offset?: number;
		/** Sort field (`NAME` by default). The former names `CREATED` and `MODIFIED` are still accepted for `CREATED_DATE` and `UPDATED_DATE`. */
		sortBy?: SeqeraPipelineListParamsSortByInput;
		/** Sort direction (`ASCENDING` by default) */
		sortDir?: SeqeraPipelineListParamsSortDirInput;
		/** Optional case-insensitive search of pipeline names and descriptions. Use double quotes for an exact match, and `*` at the start or end to match any text there. */
		search?: string;
		/** Filter visibility parameter */
		visibility?: string;
	};
	'pipelines.listVersions': {
		/** Pipeline numeric identifier */
		pipelineId: number;
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Pagination max results */
		max?: number;
		/** Pagination offset */
		offset?: number;
		/** Optional pipeline-version search query. Free text matches the version name. Supports the `versionId`, `versionName`, and `versionHash` keywords. */
		search?: string;
		/** Set to true to retrieve published versions, false to fetch draft versions */
		isPublished?: boolean;
	};
	'runs.cancel': {
		/** Workflow string identifier */
		workflowId: string;
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Cancel on the Platform side even if it cannot be cancelled on the CE provider side */
		force?: boolean;
	};
	'runs.delete': {
		/** Workflow string identifier */
		workflowId: string;
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Force the deletion even if the workflow is active */
		force?: boolean;
	};
	'runs.get': {
		/** Workflow string identifier */
		workflowId: string;
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Comma-separated list of attributes to retrieve. Returns an empty value for each attribute not specified. */
		attributes?: Array<SeqeraWorkflowQueryAttributeInput>;
	};
	'runs.getMetrics': {
		/** Workflow string identifier */
		workflowId: string;
		/** Workspace numeric identifier */
		workspaceId?: number;
	};
	'runs.getProgress': {
		/** Workflow string identifier */
		workflowId: string;
		/** Workspace numeric identifier */
		workspaceId?: number;
	};
	'runs.getStar': {
		/** Workflow string identifier */
		workflowId: string;
		/** Workspace numeric identifier */
		workspaceId?: number;
	};
	'runs.list': {
		/** Additional attribute values to include in the response (`labels`, `optimized` status). Returns an empty value (`labels: null`) if omitted. */
		attributes?: Array<SeqeraWorkflowQueryAttributeInput>;
		/** Workspace numeric identifier. */
		workspaceId?: number;
		/** Maximum number of workflow records to return. Default: `50`. The installation maximum is configurable and defaults to `100`. */
		max?: number;
		/** Number of workflow records to skip for pagination. Default: `0`. */
		offset?: number;
		/** Optional workflow search query. Free text matches project name, run name, session ID, and pipeline manifest name. Supports `is:starred` and the `workflowId`, `runName`, `projectName`, `sessionId`, `userName`, `status`, `before`, `after`, `label`, `pipelineId`, and `datasetId` keywords. Use the… */
		search?: string;
		/** Whether to calculate `totalSize`. Default: `true`. When `false`, `totalSize` is returned as `-1` (not calculated); use `hasMore` to detect additional pages. `hasMore` is returned in both modes. */
		includeTotalSize?: boolean;
	};
	'runs.listTasks': {
		/** Workflow string identifier */
		workflowId: string;
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Pagination max results */
		max?: number;
		/** Pagination offset */
		offset?: number;
		/** Field to sort by */
		sortBy?: string;
		/** Sorting direction (asc|desc) */
		sortDir?: string;
		/** Optional case-insensitive partial search of task process names, tags, hashes, and statuses. */
		search?: string;
		/** Exact process name filter */
		process?: string;
	};
	'runs.star': {
		/** Workflow string identifier */
		workflowId: string;
		/** Workspace numeric identifier */
		workspaceId?: number;
	};
	'runs.summarizeTasks': {
		/** Workflow string identifier */
		workflowId: string;
		/** Workspace numeric identifier */
		workspaceId?: number;
		/** Search tasks by name; required and must not be blank, since an unfiltered summary would run an unfiltered GROUP BY over every task in the run */
		search: string;
	};
	'runs.unstar': {
		/** Workflow string identifier */
		workflowId: string;
		/** Workspace numeric identifier */
		workspaceId?: number;
	};
	'service.getInfo': Record<string, never>;
	'teams.get': {
		/** Organization numeric identifier */
		orgId: number;
		/** Team numeric identifier */
		teamId: number;
	};
	'teams.list': {
		/** Organization numeric identifier */
		orgId: number;
		/** Pagination max results */
		max?: number;
		/** Pagination offset */
		offset?: number;
		/** Optional team search query. Free text matches team names and descriptions. Supports the `userName` keyword. */
		search?: string;
	};
	'workspaces.create': {
		/** Organization numeric identifier */
		orgId: number;
		workspace: SeqeraWorkspaceInput;
	};
	'workspaces.delete': {
		/** Organization numeric identifier */
		orgId: number;
		/** Workspace numeric identifier */
		workspaceId: number;
	};
	'workspaces.get': {
		/** Organization numeric identifier */
		orgId: number;
		/** Workspace numeric identifier */
		workspaceId: number;
	};
	'workspaces.list': {
		/** Organization numeric identifier */
		orgId: number;
	};
	'workspaces.update': {
		/** Organization numeric identifier */
		orgId: number;
		/** Workspace numeric identifier */
		workspaceId: number;
		description?: string;
		fullName?: string;
		name?: string;
		visibility?: SeqeraVisibilityInput;
	};
	'workspaces.validateName': {
		/** Organization numeric identifier */
		orgId: number;
		/** Workspace name to validate */
		name: string;
	};
};

type DocumentedOutputs = {
	'datasets.get': SeqeraDescribeDatasetResponse;
	'datasets.list': SeqeraListDatasetsResponse;
	'datasets.listLatestVersions': SeqeraListDatasetVersionsResponse;
	'datasets.listVersions': SeqeraListDatasetVersionsResponse;
	'labels.create': SeqeraCreateLabelResponse;
	'labels.delete': {
		/** Seqera accepted the call; it answered with no body. */
		success: true;
	};
	'labels.list': SeqeraListLabelsResponse;
	'labels.update': SeqeraUpdateLabelResponse;
	'organizations.get': SeqeraDescribeOrganizationResponse;
	'organizations.getQuotas': SeqeraDescribeOrganizationQuotasResponse;
	'organizations.list': SeqeraListOrganizationsResponse;
	'pipelines.get': SeqeraDescribePipelineResponse;
	'pipelines.list': SeqeraListPipelinesResponse;
	'pipelines.listVersions': SeqeraListPipelineVersionsResponse;
	'runs.cancel': {
		/** Seqera accepted the call; it answered with no body. */
		success: true;
	};
	'runs.delete': {
		/** Seqera accepted the call; it answered with no body. */
		success: true;
	};
	'runs.get': SeqeraDescribeWorkflowResponse;
	'runs.getMetrics': SeqeraGetWorkflowMetricsResponse;
	'runs.getProgress': SeqeraGetProgressResponse;
	'runs.getStar': SeqeraCreateWorkflowStarResponse;
	'runs.list': SeqeraListWorkflowsResponse;
	'runs.listTasks': SeqeraListTasksResponse;
	'runs.star': SeqeraCreateWorkflowStarResponse;
	'runs.summarizeTasks': SeqeraListTaskProcessSummaryResponse;
	'runs.unstar': SeqeraCreateWorkflowStarResponse;
	'service.getInfo': SeqeraServiceInfoResponse;
	'teams.get': SeqeraDescribeTeamResponse;
	'teams.list': SeqeraListTeamResponse;
	'workspaces.create': SeqeraCreateWorkspaceResponse;
	'workspaces.delete': {
		/** Seqera accepted the call; it answered with no body. */
		success: true;
	};
	'workspaces.get': SeqeraDescribeWorkspaceResponse;
	'workspaces.list': SeqeraListWorkspacesResponse;
	'workspaces.update': SeqeraDescribeWorkspaceResponse;
	'workspaces.validateName': {
		/** Seqera accepted the call; it answered with no body. */
		success: true;
	};
};

export type SeqeraAcknowledgement = {
	ok: true;
	status: number;
	response?: SeqeraJsonValue;
};

export type SeqeraOperationOutputs = {
	[Id in SeqeraOperationId]: DocumentedOutputs[Id] extends { success: true }
		? DocumentedOutputs[Id]
		: DocumentedOutputs[Id] | SeqeraAcknowledgement;
};
