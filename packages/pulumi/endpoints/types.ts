import { z } from 'zod';

const numeric = z.union([z.number(), z.string()]);
const modelOrganizationSummaryWithRole1 = z.object({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	role: z.string().nullish(),
});
const modelUser = z.object({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	hasMFA: z.boolean().nullish(),
	id: z.string().nullish(),
	identities: z.array(z.string()).nullish(),
	isAgent: z.boolean().nullish(),
	isManagedByMultiOrg: z.boolean().nullish(),
	isOrgManaged: z.boolean().nullish(),
	name: z.string().nullish(),
	organizations: z.array(modelOrganizationSummaryWithRole1).nullish(),
	potentialOrganizations: z.array(modelOrganizationSummaryWithRole1).nullish(),
	registryAdmin: z.boolean().nullish(),
	siteAdmin: z.boolean().nullish(),
});
const modelAppStackSummary1 = z.object({
	id: z.string().nullish(),
	lastUpdate: numeric.nullish(),
	orgName: z.string().nullish(),
	projectName: z.string().nullish(),
	resourceCount: numeric.nullish(),
	stackName: z.string().nullish(),
});
const modelAppListStacksResponse = z.object({
	continuationToken: z.string().nullish(),
	stacks: z.array(modelAppStackSummary1).nullish(),
});
const modelUserInfo2 = z.object({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	servicePrincipalKind: z.string().nullish(),
});
const modelTargetEntity2 = z.object({ entityType: z.string().nullish() });
const modelChangeRequest1 = z.object({
	action: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: modelUserInfo2.nullish(),
	description: z.string().nullish(),
	entity: modelTargetEntity2.nullish(),
	id: z.string().nullish(),
	latestRevisionNumber: numeric.nullish(),
	orgID: z.string().nullish(),
	status: z.string().nullish(),
});
const modelListChangeRequestsResponse = z.object({
	changeRequests: z.array(modelChangeRequest1).nullish(),
	continuationToken: z.string().nullish(),
});
const modelUserInfo1 = z.object({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	servicePrincipalKind: z.string().nullish(),
});
const modelTargetEntity1 = z.object({ entityType: z.string().nullish() });
const modelChangeGateEvaluation2 = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	satisfied: z.boolean().nullish(),
});
const modelChangeRequestGateEvaluation1 = z.object({
	applicableGates: z.array(modelChangeGateEvaluation2).nullish(),
	satisfied: z.boolean().nullish(),
});
const modelGetChangeRequestResponse = z.object({
	action: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: modelUserInfo1.nullish(),
	description: z.string().nullish(),
	entity: modelTargetEntity1.nullish(),
	id: z.string().nullish(),
	latestRevisionNumber: numeric.nullish(),
	orgID: z.string().nullish(),
	status: z.string().nullish(),
	gateEvaluation: modelChangeRequestGateEvaluation1.nullish(),
});
const modelPulumiProject2 = z.object({
	description: z.string().nullish(),
	name: z.string().nullish(),
	orgName: z.string().nullish(),
	repoName: z.string().nullish(),
	runtime: z.string().nullish(),
});
const modelVCSInfo2 = z.object({
	kind: z.string().nullish(),
	owner: z.string().nullish(),
	repoName: z.string().nullish(),
});
const modelPulumiRepository1 = z.object({
	name: z.string().nullish(),
	orgName: z.string().nullish(),
	projects: z.array(modelPulumiProject2).nullish(),
	vcsInfo: modelVCSInfo2.nullish(),
});
const modelOrganization = z.object({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	repos: z.array(modelPulumiRepository1).nullish(),
});
const modelAgentPool1 = z.object({
	created: numeric.nullish(),
	description: z.string().nullish(),
	id: z.string().nullish(),
	isDefault: z.boolean().nullish(),
	lastDeployment: numeric.nullish(),
	lastSeen: numeric.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
});
const modelListAgentPoolsResponse = z.object({
	agentPools: z.array(modelAgentPool1).nullish(),
	defaultAgentPoolID: z.string().nullish(),
});
const modelDeploymentAgentMetadata1 = z.object({
	hostname: z.string().nullish(),
	ip: z.string().nullish(),
	lastSeen: numeric.nullish(),
	pid: z.string().nullish(),
	platform: z.string().nullish(),
	status: z.string().nullish(),
	version: z.string().nullish(),
});
const modelAgentPoolDetail = z.object({
	agents: z.array(modelDeploymentAgentMetadata1).nullish(),
	created: numeric.nullish(),
	description: z.string().nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const modelAgentPoolStack1 = z.object({
	orgName: z.string().nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
});
const modelListAgentPoolStacksResponse = z.object({
	continuationToken: z.string().nullish(),
	stacks: z.array(modelAgentPoolStack1).nullish(),
});
const modelListDeploymentSnapshotAgentPool2 = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const modelDeploymentJob2 = z.object({
	lastUpdated: z.string().nullish(),
	started: z.string().nullish(),
	status: z.string().nullish(),
});
const modelDeploymentNestedUpdate2 = z.object({
	endTime: numeric.nullish(),
	id: z.string().nullish(),
	kind: z.string().nullish(),
	result: z.string().nullish(),
	startTime: numeric.nullish(),
	updateID: z.string().nullish(),
	version: numeric.nullish(),
});
const modelListDeploymentSnapshot1 = z.object({
	created: z.string().nullish(),
	id: z.string().nullish(),
	modified: z.string().nullish(),
	requestedBy: modelUserInfo2.nullish(),
	status: z.string().nullish(),
	version: numeric.nullish(),
	agentPool: modelListDeploymentSnapshotAgentPool2.nullish(),
	initiator: z.string().nullish(),
	jobs: z.array(modelDeploymentJob2).nullish(),
	paused: z.boolean().nullish(),
	projectName: z.string().nullish(),
	pulumiOperation: z.string().nullish(),
	stackName: z.string().nullish(),
	updates: z.array(modelDeploymentNestedUpdate2).nullish(),
});
const modelListDeploymentResponseV2 = z.object({
	deployments: z.array(modelListDeploymentSnapshot1).nullish(),
	itemsPerPage: numeric.nullish(),
	total: numeric.nullish(),
});
const modelDeploymentCounts1 = z.object({
	accepted: numeric.nullish(),
	failed: numeric.nullish(),
	notStarted: numeric.nullish(),
	running: numeric.nullish(),
	skipped: numeric.nullish(),
	succeeded: numeric.nullish(),
	total: numeric.nullish(),
});
const modelOrgDeploymentsMetadataResponse = z.object({
	concurrency: numeric.nullish(),
	deploymentCounts: modelDeploymentCounts1.nullish(),
	paused: z.boolean().nullish(),
});
const modelResourceCountSummary1 = z.object({
	day: numeric.nullish(),
	hour: numeric.nullish(),
	month: numeric.nullish(),
	resourceHours: numeric.nullish(),
	resources: numeric.nullish(),
	weekNumber: numeric.nullish(),
	year: numeric.nullish(),
});
const modelGetResourceCountSummaryResponse = z.object({
	summary: z.array(modelResourceCountSummary1).nullish(),
	tagKeys: z.array(z.string()).nullish(),
});
const modelUsageRecord = z.object({
	OrgID: z.string().nullish(),
	Timestamp: numeric.nullish(),
	UsageRangeEnd: numeric.nullish(),
	UsageRangeStart: numeric.nullish(),
	Count: numeric.nullish(),
});
const modelPendingOrganizationInvite1 = z.object({
	acceptError: z.string().nullish(),
	acceptInviteUrl: z.string().nullish(),
	id: z.string().nullish(),
	role: z.string().nullish(),
	roleId: z.string().nullish(),
	sentAt: numeric.nullish(),
	sentBy: modelUserInfo2.nullish(),
	status: z.string().nullish(),
});
const modelListOrganizationInvitesResponse = z.object({
	emailRequired: z.boolean().nullish(),
	invites: z.array(modelPendingOrganizationInvite1).nullish(),
});
const modelOrganizationSummaryWithRole = z.object({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	role: z.string().nullish(),
});
const modelFGARole2 = z.object({
	id: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	name: z.string().nullish(),
});
const modelOrganizationMember1 = z.object({
	created: z.string().nullish(),
	fgaRole: modelFGARole2.nullish(),
	followsDefaultRole: z.boolean().nullish(),
	knownToPulumi: z.boolean().nullish(),
	role: z.string().nullish(),
	suspended: z.boolean().nullish(),
	teams: z.array(z.string()).nullish(),
	user: modelUserInfo2.nullish(),
	virtualAdmin: z.boolean().nullish(),
});
const modelListOrganizationMembersResponse = z.object({
	continuationToken: z.string().nullish(),
	members: z.array(modelOrganizationMember1).nullish(),
});
const modelGetOrganizationMemberTeamsResponse = z.object({
	teams: z.array(z.string()).nullish(),
});
const modelStackUpdate2 = z.object({
	time: z.string().nullish(),
	version: numeric.nullish(),
});
const modelStackUsage1 = z.object({
	lastUpdate: modelStackUpdate2.nullish(),
	projectName: z.string().nullish(),
	providerUrn: z.string().nullish(),
	stackId: z.string().nullish(),
	stackName: z.string().nullish(),
	version: z.string().nullish(),
});
const modelPackageUsageResponse = z.object({
	continuationToken: z.string().nullish(),
	packageName: z.string().nullish(),
	stacks: z.array(modelStackUsage1).nullish(),
	totalStacks: numeric.nullish(),
});
const modelAppPolicyGroupSummary1 = z.object({
	entityType: z.string().nullish(),
	isOrgDefault: z.boolean().nullish(),
	mode: z.string().nullish(),
	name: z.string().nullish(),
	numAccounts: numeric.nullish(),
	numEnabledPolicyPacks: numeric.nullish(),
	numStacks: numeric.nullish(),
});
const modelAppListPolicyGroupsResponse = z.object({
	policyGroups: z.array(modelAppPolicyGroupSummary1).nullish(),
});
const modelPolicyGroupMetadata = z.object({
	AuditStackResources: numeric.nullish(),
	AuditStacks: numeric.nullish(),
	PreventativeStackResources: numeric.nullish(),
	PreventativeStacks: numeric.nullish(),
	ProtectedAccountResources: numeric.nullish(),
	ProtectedAccounts: numeric.nullish(),
	ProtectedStackResources: numeric.nullish(),
	ProtectedStacks: numeric.nullish(),
	TotalAccountResources: numeric.nullish(),
	TotalAccounts: numeric.nullish(),
	TotalStackResources: numeric.nullish(),
	TotalStacks: numeric.nullish(),
});
const modelPermissionBooleanExpression1 = z.object({
	__type: z.string().nullish(),
});
const modelAppPolicyPackMetadata1 = z.object({
	displayName: z.string().nullish(),
	environments: z.array(z.string()).nullish(),
	name: z.string().nullish(),
	version: numeric.nullish(),
	versionTag: z.string().nullish(),
});
const modelAppPulumiStackReference1 = z.object({
	name: z.string().nullish(),
	routingProject: z.string().nullish(),
});
const modelPolicyGroup = z.object({
	accountMatchRule: modelPermissionBooleanExpression1.nullish(),
	accounts: z.array(z.string()).nullish(),
	agentPoolId: z.string().nullish(),
	appliedPolicyPacks: z.array(modelAppPolicyPackMetadata1).nullish(),
	entityType: z.string().nullish(),
	isOrgDefault: z.boolean().nullish(),
	mode: z.string().nullish(),
	name: z.string().nullish(),
	stackMatchRule: modelPermissionBooleanExpression1.nullish(),
	stacks: z.array(modelAppPulumiStackReference1).nullish(),
});
const modelPolicyGroupAccount1 = z.object({
	id: z.string().nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
});
const modelListPolicyGroupAccountsResponse = z.object({
	accounts: z.array(modelPolicyGroupAccount1).nullish(),
	continuationToken: z.string().nullish(),
});
const modelPolicyGroupStack1 = z.object({
	name: z.string().nullish(),
	routingProject: z.string().nullish(),
	source: z.string().nullish(),
});
const modelListPolicyGroupStacksResponse = z.object({
	continuationToken: z.string().nullish(),
	stacks: z.array(modelPolicyGroupStack1).nullish(),
});
const modelAppPolicyPackWithVersions1 = z.object({
	displayName: z.string().nullish(),
	name: z.string().nullish(),
	versionTags: z.array(z.string()).nullish(),
	versions: z.array(numeric).nullish(),
});
const modelAppListPolicyPacksResponse = z.object({
	policyPacks: z.array(modelAppPolicyPackWithVersions1).nullish(),
});
const modelAppPolicyConfigSchema2 = z.object({
	required: z.array(z.string()).nullish(),
	type: z.string().nullish(),
});
const modelAppPolicyComplianceFramework2 = z.object({
	name: z.string().nullish(),
	reference: z.string().nullish(),
	specification: z.string().nullish(),
	version: z.string().nullish(),
});
const modelAppPolicy1 = z.object({
	configSchema: modelAppPolicyConfigSchema2.nullish(),
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	enforcementLevel: z.string().nullish(),
	framework: modelAppPolicyComplianceFramework2.nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
	remediationSteps: z.string().nullish(),
	severity: z.string().nullish(),
});
const modelAppGetPolicyPackResponse = z.object({
	applied: z.boolean().nullish(),
	displayName: z.string().nullish(),
	name: z.string().nullish(),
	policies: z.array(modelAppPolicy1).nullish(),
	version: numeric.nullish(),
	versionTag: z.string().nullish(),
});
const modelPermissionDescriptorRecord1 = z.object({
	description: z.string().nullish(),
	name: z.string().nullish(),
	resourceType: z.string().nullish(),
	uxPurpose: z.string().nullish(),
	created: z.string().nullish(),
	defaultIdentifier: z.string().nullish(),
	id: z.string().nullish(),
	isCompatibilityRole: z.boolean().nullish(),
	isOrgDefault: z.boolean().nullish(),
	modified: z.string().nullish(),
	orgId: z.string().nullish(),
	version: numeric.nullish(),
});
const modelListRolesResponse = z.object({
	roles: z.array(modelPermissionDescriptorRecord1).nullish(),
});
const modelPermissionDescriptorRecord = z.object({
	description: z.string().nullish(),
	name: z.string().nullish(),
	resourceType: z.string().nullish(),
	uxPurpose: z.string().nullish(),
	created: z.string().nullish(),
	defaultIdentifier: z.string().nullish(),
	id: z.string().nullish(),
	isCompatibilityRole: z.boolean().nullish(),
	isOrgDefault: z.boolean().nullish(),
	modified: z.string().nullish(),
	orgId: z.string().nullish(),
	version: numeric.nullish(),
});
const modelTeamAccountPermission2 = z.object({
	accountName: z.string().nullish(),
	permission: numeric.nullish(),
	permissionSetName: z.string().nullish(),
});
const modelTeamEnvironmentSettings2 = z.object({
	envName: z.string().nullish(),
	maxOpenDuration: z.string().nullish(),
	permission: z.string().nullish(),
	permissionSetName: z.string().nullish(),
	projectName: z.string().nullish(),
});
const modelTeamMemberInfo2 = z.object({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	servicePrincipalKind: z.string().nullish(),
	role: z.string().nullish(),
});
const modelTeamStackPermission2 = z.object({
	permission: numeric.nullish(),
	permissionSetName: z.string().nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
});
const modelTeam1 = z.object({
	accounts: z.array(modelTeamAccountPermission2).nullish(),
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	environments: z.array(modelTeamEnvironmentSettings2).nullish(),
	everyone: z.boolean().nullish(),
	kind: z.string().nullish(),
	listMembersError: z.string().nullish(),
	members: z.array(modelTeamMemberInfo2).nullish(),
	name: z.string().nullish(),
	roleIds: z.array(z.string()).nullish(),
	stacks: z.array(modelTeamStackPermission2).nullish(),
	userRole: z.string().nullish(),
});
const modelListTeamsWithRoleResponse = z.object({
	teams: z.array(modelTeam1).nullish(),
});
const modelListUsersWithRoleResponse = z.object({
	users: z.array(modelUserInfo1).nullish(),
});
const modelServiceMember2 = z.object({
	avatarUrl: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const modelService1 = z.object({
	created: z.string().nullish(),
	description: z.string().nullish(),
	members: z.array(modelServiceMember2).nullish(),
	name: z.string().nullish(),
	organizationName: z.string().nullish(),
	owner: modelServiceMember2.nullish(),
});
const modelListServicesResponse = z.object({
	continuationToken: z.string().nullish(),
	services: z.array(modelService1).nullish(),
});
const modelServiceItemUpdate2 = z.object({
	success: z.boolean().nullish(),
	timestamp: z.string().nullish(),
});
const modelServiceItem1 = z.object({
	addedByUser: modelServiceMember2.nullish(),
	cloudCount: numeric.nullish(),
	created: z.string().nullish(),
	lastUpdate: modelServiceItemUpdate2.nullish(),
	name: z.string().nullish(),
	organizationName: z.string().nullish(),
	type: z.string().nullish(),
	version: z.string().nullish(),
});
const modelGetServiceResponse = z.object({
	continuationToken: z.string().nullish(),
	items: z.array(modelServiceItem1).nullish(),
	service: modelService1.nullish(),
});
const modelListTeamsResponse = z.object({
	teams: z.array(modelTeam1).nullish(),
});
const modelTeamAccountPermission1 = z.object({
	accountName: z.string().nullish(),
	permission: numeric.nullish(),
	permissionSetName: z.string().nullish(),
});
const modelTeamEnvironmentSettings1 = z.object({
	envName: z.string().nullish(),
	maxOpenDuration: z.string().nullish(),
	permission: z.string().nullish(),
	permissionSetName: z.string().nullish(),
	projectName: z.string().nullish(),
});
const modelTeamMemberInfo1 = z.object({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	servicePrincipalKind: z.string().nullish(),
	role: z.string().nullish(),
});
const modelTeamStackPermission1 = z.object({
	permission: numeric.nullish(),
	permissionSetName: z.string().nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
});
const modelTeam = z.object({
	accounts: z.array(modelTeamAccountPermission1).nullish(),
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	environments: z.array(modelTeamEnvironmentSettings1).nullish(),
	everyone: z.boolean().nullish(),
	kind: z.string().nullish(),
	listMembersError: z.string().nullish(),
	members: z.array(modelTeamMemberInfo1).nullish(),
	name: z.string().nullish(),
	roleIds: z.array(z.string()).nullish(),
	stacks: z.array(modelTeamStackPermission1).nullish(),
	userRole: z.string().nullish(),
});
const modelListTeamRolesResponse = z.object({
	roles: z.array(modelPermissionDescriptorRecord1).nullish(),
});
const modelGetOrgTemplatesResponse = z.object({
	diagnostics: z.array(z.string()).nullish(),
	hasAccessError: z.boolean().nullish(),
	hasUpstreamError: z.boolean().nullish(),
	orgHasTemplates: z.boolean().nullish(),
});
const modelTemplateSource1 = z.object({
	destinationURL: z.string().nullish(),
	id: z.string().nullish(),
	isValid: z.boolean().nullish(),
	name: z.string().nullish(),
	sourceURL: z.string().nullish(),
});
const modelGetOrgTemplateSourcesResponse = z.object({
	sources: z.array(modelTemplateSource1).nullish(),
});
const modelTerraformModulePackageConversion2 = z.object({
	failureDetail: z.string().nullish(),
	failureReason: z.string().nullish(),
	packageVersionId: z.string().nullish(),
	status: z.string().nullish(),
});
const modelPackageParameterization2 = z.object({
	parameter: z.array(z.string()).nullish(),
});
const modelPackageUsageStats2 = z.object({
	onLatest: numeric.nullish(),
	onOlder: numeric.nullish(),
	totalStacks: numeric.nullish(),
	versionUnresolved: numeric.nullish(),
});
const modelPackageMetadata1 = z.object({
	category: z.string().nullish(),
	createdAt: z.string().nullish(),
	description: z.string().nullish(),
	isFeatured: z.boolean().nullish(),
	logoUrl: z.string().nullish(),
	name: z.string().nullish(),
	packageConversion: modelTerraformModulePackageConversion2.nullish(),
	packageStatus: z.string().nullish(),
	packageTypes: z.array(z.string()).nullish(),
	parameterization: modelPackageParameterization2.nullish(),
	pluginDownloadURL: z.string().nullish(),
	publisher: z.string().nullish(),
	publisherDisplayName: z.string().nullish(),
	readmeURL: z.string().nullish(),
	repoUrl: z.string().nullish(),
	schemaURL: z.string().nullish(),
	source: z.string().nullish(),
	title: z.string().nullish(),
	usageStats: modelPackageUsageStats2.nullish(),
	version: z.string().nullish(),
	visibility: z.string().nullish(),
});
const modelListPackagesResponse = z.object({
	continuationToken: z.string().nullish(),
	packages: z.array(modelPackageMetadata1).nullish(),
});
const modelTemplateRuntimeInfo2 = z.object({ name: z.string().nullish() });
const modelTemplate1 = z.object({
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	downloadURL: z.string().nullish(),
	language: z.string().nullish(),
	name: z.string().nullish(),
	publisher: z.string().nullish(),
	readmeURL: z.string().nullish(),
	repoSlug: z.string().nullish(),
	runtime: modelTemplateRuntimeInfo2.nullish(),
	source: z.string().nullish(),
	updatedAt: z.string().nullish(),
	visibility: z.string().nullish(),
});
const modelOrgVcsTemplateSourceTotal1 = z.object({
	orgLogin: z.string().nullish(),
	total: numeric.nullish(),
});
const modelListTemplatesResponse = z.object({
	continuationToken: z.string().nullish(),
	diagnostics: z.array(z.string()).nullish(),
	templates: z.array(modelTemplate1).nullish(),
	vcsTemplateSourceTotals: z.array(modelOrgVcsTemplateSourceTotal1).nullish(),
});
const modelTerraformModule1 = z.object({
	description: z.string().nullish(),
	latestVersion: z.string().nullish(),
	name: z.string().nullish(),
	publisher: z.string().nullish(),
	source: z.string().nullish(),
	system: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const modelListTerraformModulesResponse = z.object({
	continuationToken: z.string().nullish(),
	modules: z.array(modelTerraformModule1).nullish(),
});
const modelAppOperationStatus1 = z.object({
	author: z.string().nullish(),
	kind: z.string().nullish(),
	started: numeric.nullish(),
});
const modelAppStack = z.object({
	activeUpdate: z.string().nullish(),
	currentOperation: modelAppOperationStatus1.nullish(),
	id: z.string().nullish(),
	managedEnvironment: z.string().nullish(),
	orgName: z.string().nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
	version: numeric.nullish(),
});
const modelDeploymentWithRelatedUpdates2 = z.object({
	created: z.string().nullish(),
	id: z.string().nullish(),
	initiator: z.string().nullish(),
	latestVersion: numeric.nullish(),
	modified: z.string().nullish(),
	pulumiOperation: z.string().nullish(),
	status: z.string().nullish(),
	version: numeric.nullish(),
});
const modelUpdateInfo2 = z.object({
	latestVersion: numeric.nullish(),
	updateID: z.string().nullish(),
	version: numeric.nullish(),
});
const modelActivity1 = z.object({
	deployment: modelDeploymentWithRelatedUpdates2.nullish(),
	update: modelUpdateInfo2.nullish(),
});
const modelGetStackActivityResponse = z.object({
	activity: z.array(modelActivity1).nullish(),
	itemsPerPage: numeric.nullish(),
	total: numeric.nullish(),
});
const modelStackDriftStatus1 = z.object({
	driftDetected: z.boolean().nullish(),
	latestDriftRun: z.string().nullish(),
	runInProgress: z.boolean().nullish(),
});
const modelStackDeploymentsMetadataResponse = z.object({
	drift: modelStackDriftStatus1.nullish(),
	hasSchedules: z.boolean().nullish(),
	organizationPaused: z.boolean().nullish(),
	paused: z.boolean().nullish(),
	stackPaused: z.boolean().nullish(),
});
const modelScheduledAction1 = z.object({
	created: z.string().nullish(),
	id: z.string().nullish(),
	kind: z.string().nullish(),
	lastExecuted: z.string().nullish(),
	modified: z.string().nullish(),
	nextExecution: z.string().nullish(),
	orgID: z.string().nullish(),
	paused: z.boolean().nullish(),
	scheduleCron: z.string().nullish(),
	scheduleOnce: z.string().nullish(),
});
const modelListScheduledActionsResponse = z.object({
	schedules: z.array(modelScheduledAction1).nullish(),
});
const modelScheduledAction = z.object({
	created: z.string().nullish(),
	id: z.string().nullish(),
	kind: z.string().nullish(),
	lastExecuted: z.string().nullish(),
	modified: z.string().nullish(),
	nextExecution: z.string().nullish(),
	orgID: z.string().nullish(),
	paused: z.boolean().nullish(),
	scheduleCron: z.string().nullish(),
	scheduleOnce: z.string().nullish(),
});
const modelScheduledActionHistoryEvent1 = z.object({
	executed: z.string().nullish(),
	id: z.string().nullish(),
	result: z.string().nullish(),
	scheduledActionID: z.string().nullish(),
	version: numeric.nullish(),
});
const modelListScheduledActionHistoryResponse = z.object({
	scheduleHistoryEvents: z.array(modelScheduledActionHistoryEvent1).nullish(),
});
const modelStepRun2 = z.object({
	lastUpdated: z.string().nullish(),
	name: z.string().nullish(),
	started: z.string().nullish(),
	status: z.string().nullish(),
});
const modelDeploymentJob1 = z.object({
	lastUpdated: z.string().nullish(),
	started: z.string().nullish(),
	status: z.string().nullish(),
	steps: z.array(modelStepRun2).nullish(),
});
const modelDeploymentRole2 = z.object({
	defaultIdentifier: z.string().nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const modelDeploymentRunsAs1 = z.object({
	kind: z.string().nullish(),
	role: modelDeploymentRole2.nullish(),
});
const modelGetDeploymentResponse = z.object({
	created: z.string().nullish(),
	id: z.string().nullish(),
	initiator: z.string().nullish(),
	jobs: z.array(modelDeploymentJob1).nullish(),
	latestVersion: numeric.nullish(),
	modified: z.string().nullish(),
	pulumiOperation: z.string().nullish(),
	requestedBy: modelUserInfo1.nullish(),
	runsAs: modelDeploymentRunsAs1.nullish(),
	status: z.string().nullish(),
	version: numeric.nullish(),
});
const modelGitHubCommitInfo1 = z.object({
	author: modelUserInfo2.nullish(),
	committer: modelUserInfo2.nullish(),
	sha: z.string().nullish(),
	slug: z.string().nullish(),
});
const modelAppUpdateInfo1 = z.object({
	endTime: numeric.nullish(),
	kind: z.string().nullish(),
	resourceCount: numeric.nullish(),
	result: z.string().nullish(),
	startTime: numeric.nullish(),
	version: numeric.nullish(),
});
const modelUpdateInfo = z.object({
	githubCommitInfo: modelGitHubCommitInfo1.nullish(),
	info: modelAppUpdateInfo1.nullish(),
	latestVersion: numeric.nullish(),
	policyPacks: z.array(modelAppPolicyPackMetadata1).nullish(),
	requestedBy: modelUserInfo1.nullish(),
	updateID: z.string().nullish(),
	version: numeric.nullish(),
});
const modelAppUpdateEvent1 = z.object({
	index: z.string().nullish(),
	kind: z.string().nullish(),
});
const modelAppUpdateResults = z.object({
	continuationToken: z.string().nullish(),
	events: z.array(modelAppUpdateEvent1).nullish(),
	status: z.string().nullish(),
});
const modelStackReference1 = z.object({
	name: z.string().nullish(),
	organization: z.string().nullish(),
	routingProject: z.string().nullish(),
	version: numeric.nullish(),
});
const modelListDownstreamStackReferencesResponse = z.object({
	referencedStacks: z.array(modelStackReference1).nullish(),
});
const modelDriftRunUpdate2 = z.object({
	modified: z.string().nullish(),
	status: z.string().nullish(),
	updateId: z.string().nullish(),
});
const modelDriftRun1 = z.object({
	created: z.string().nullish(),
	deploymentId: z.string().nullish(),
	deploymentVersion: numeric.nullish(),
	detectUpdate: modelDriftRunUpdate2.nullish(),
	driftDetected: z.boolean().nullish(),
	id: z.string().nullish(),
	remediateUpdate: modelDriftRunUpdate2.nullish(),
	status: z.string().nullish(),
});
const modelListDriftRunsResponse = z.object({
	driftRuns: z.array(modelDriftRun1).nullish(),
	itemsPerPage: numeric.nullish(),
	total: numeric.nullish(),
});
const modelDriftRunUpdate1 = z.object({
	modified: z.string().nullish(),
	status: z.string().nullish(),
	updateId: z.string().nullish(),
});
const modelDriftRun = z.object({
	created: z.string().nullish(),
	deploymentId: z.string().nullish(),
	deploymentVersion: numeric.nullish(),
	detectUpdate: modelDriftRunUpdate1.nullish(),
	driftDetected: z.boolean().nullish(),
	id: z.string().nullish(),
	remediateUpdate: modelDriftRunUpdate1.nullish(),
	status: z.string().nullish(),
});
const modelStackDriftStatus = z.object({
	driftDetected: z.boolean().nullish(),
	latestDriftRun: z.string().nullish(),
	runInProgress: z.boolean().nullish(),
});
const modelStackNotificationSettings1 = z.object({
	notifyUpdateFailure: z.boolean().nullish(),
	notifyUpdateSuccess: z.boolean().nullish(),
});
const modelStackMetadata = z.object({
	id: z.string().nullish(),
	notificationSettings: modelStackNotificationSettings1.nullish(),
	orgName: z.string().nullish(),
	ownedBy: modelUserInfo1.nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
});
const modelAppRequiredPolicy1 = z.object({
	displayName: z.string().nullish(),
	environments: z.array(z.string()).nullish(),
	name: z.string().nullish(),
	packLocation: z.string().nullish(),
	version: numeric.nullish(),
	versionTag: z.string().nullish(),
});
const modelAppGetStackPolicyPacksResponse = z.object({
	requiredPolicies: z.array(modelAppRequiredPolicy1).nullish(),
});
const modelUpdateSummary = z.object({
	endTime: numeric.nullish(),
	resourceCount: numeric.nullish(),
	result: z.string().nullish(),
	startTime: numeric.nullish(),
});
const modelGetStackResourceCountResponse = z.object({
	resourceCount: numeric.nullish(),
	version: numeric.nullish(),
});
const modelResource2 = z.object({
	aliases: z.array(z.string()).nullish(),
	custom: z.boolean().nullish(),
	delete: z.boolean().nullish(),
	deletedWith: z.string().nullish(),
	dependencies: z.array(z.string()).nullish(),
	external: z.boolean().nullish(),
	id: z.string().nullish(),
	initErrors: z.array(z.string()).nullish(),
	parent: z.string().nullish(),
	protect: z.boolean().nullish(),
	retainOnDelete: z.boolean().nullish(),
	type: z.string().nullish(),
	urn: z.string().nullish(),
});
const modelResourceInfo1 = z.object({ resource: modelResource2.nullish() });
const modelGetStackResourcesResponse = z.object({
	region: z.string().nullish(),
	resources: z.array(modelResourceInfo1).nullish(),
	version: numeric.nullish(),
});
const modelGetStackResourceResponse = z.object({
	region: z.string().nullish(),
	resource: modelResourceInfo1.nullish(),
	version: numeric.nullish(),
});
const modelStackTeam1 = z.object({
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	isMember: z.boolean().nullish(),
	name: z.string().nullish(),
	permission: numeric.nullish(),
});
const modelListTeamsByStackResponse = z.object({
	projectName: z.string().nullish(),
	teams: z.array(modelStackTeam1).nullish(),
});
const modelGitHubCommitInfo2 = z.object({
	sha: z.string().nullish(),
	slug: z.string().nullish(),
});
const modelAppUpdateInfo2 = z.object({
	endTime: numeric.nullish(),
	kind: z.string().nullish(),
	resourceCount: numeric.nullish(),
	result: z.string().nullish(),
	startTime: numeric.nullish(),
	version: numeric.nullish(),
});
const modelAppPolicyPackMetadata2 = z.object({
	displayName: z.string().nullish(),
	environments: z.array(z.string()).nullish(),
	name: z.string().nullish(),
	version: numeric.nullish(),
	versionTag: z.string().nullish(),
});
const modelUpdateInfo1 = z.object({
	githubCommitInfo: modelGitHubCommitInfo2.nullish(),
	info: modelAppUpdateInfo2.nullish(),
	latestVersion: numeric.nullish(),
	policyPacks: z.array(modelAppPolicyPackMetadata2).nullish(),
	requestedBy: modelUserInfo2.nullish(),
	updateID: z.string().nullish(),
	version: numeric.nullish(),
});
const modelGetStackUpdatesResponse = z.object({
	itemsPerPage: numeric.nullish(),
	total: numeric.nullish(),
	updates: z.array(modelUpdateInfo1).nullish(),
});
const modelGitHubPullRequest1 = z.object({
	closedAt: numeric.nullish(),
	createdAt: numeric.nullish(),
	mergeCommitSHA: z.string().nullish(),
	number: numeric.nullish(),
	repoSlug: z.string().nullish(),
	sourceRef: z.string().nullish(),
	targetRef: z.string().nullish(),
	title: z.string().nullish(),
	wasMerged: z.boolean().nullish(),
});
const modelGetUpdateTimelineResponse = z.object({
	collatedPullRequest: modelGitHubPullRequest1.nullish(),
	collatedUpdateEvents: z.array(modelUpdateInfo1).nullish(),
	previews: z.array(modelUpdateInfo1).nullish(),
	update: modelUpdateInfo1.nullish(),
});

export const pulumiEndpointInputSchemas = {
	'account.current': z.strictObject({}),
	'stacks.list': z.strictObject({
		continuationToken: z.string().min(1).optional(),
		maxResults: z.number().int().optional(),
		organization: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
		roleID: z.string().min(1).optional(),
		tagName: z.string().min(1).optional(),
		tagValue: z.string().min(1).optional(),
	}),
	'changes.listChangeRequests': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
		count: z.number().int().optional(),
		entityId: z.string().min(1).optional(),
		entityType: z.string().min(1).optional(),
	}),
	'changes.get': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.string().min(1),
	}),
	'organizations.getOrganization': z.strictObject({
		orgName: z.string().min(1),
	}),
	'organizations.listOrgAgentPool': z.strictObject({
		orgName: z.string().min(1),
	}),
	'organizations.getAgentPool': z.strictObject({
		orgName: z.string().min(1),
		poolId: z.string().min(1),
	}),
	'organizations.listAgentPoolStacks': z.strictObject({
		orgName: z.string().min(1),
		poolId: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
		count: z.number().int().min(1).max(500).optional(),
	}),
	'organizations.listOrgDeployments': z.strictObject({
		orgName: z.string().min(1),
		asc: z.boolean().optional(),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		sort: z.string().min(1).optional(),
	}),
	'organizations.orgDeploymentsMetadata': z.strictObject({
		orgName: z.string().min(1),
	}),
	'organizations.getUsageSummaryDeployCompute': z.strictObject({
		orgName: z.string().min(1),
		granularity: z.enum(['yearly', 'monthly', 'weekly', 'daily', 'hourly']),
		lookbackDays: z.number().int().optional(),
		lookbackStart: z.number().int().optional(),
	}),
	'organizations.getDeployUsageReport': z.strictObject({
		orgName: z.string().min(1),
		lookbackDays: z.number().int().optional(),
	}),
	'organizations.getUsageSummaryDiscoveredResourceHours': z.strictObject({
		orgName: z.string().min(1),
		granularity: z.enum(['yearly', 'monthly', 'weekly', 'daily', 'hourly']),
		lookbackDays: z.number().int().optional(),
		lookbackStart: z.number().int().optional(),
	}),
	'organizations.listOrgInvites': z.strictObject({
		orgName: z.string().min(1),
	}),
	'organizations.getOrgInvite': z.strictObject({
		orgName: z.string().min(1),
		inviteID: z.string().min(1),
	}),
	'organizations.listOrganizationMembers': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
		includeSuspended: z.boolean().optional(),
		type: z.enum(['backend', 'frontend', 'service-principal']).optional(),
	}),
	'organizations.getOrganizationMemberTeams': z.strictObject({
		orgName: z.string().min(1),
		user: z.string().min(1),
	}),
	'organizations.getPackageUsedByStacks': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		packageName: z.string().min(1).optional(),
		version: z.string().min(1).optional(),
	}),
	'organizations.listPolicyGroups': z.strictObject({
		orgName: z.string().min(1),
	}),
	'organizations.getPolicyGroupMetadata': z.strictObject({
		orgName: z.string().min(1),
	}),
	'organizations.getPolicyGroup': z.strictObject({
		orgName: z.string().min(1),
		policyGroup: z.string().min(1),
	}),
	'organizations.listPolicyGroupAccounts': z.strictObject({
		orgName: z.string().min(1),
		policyGroup: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
		count: z.number().int().optional(),
		source: z.enum(['explicit', 'rule']).optional(),
	}),
	'organizations.listPolicyGroupStacks': z.strictObject({
		orgName: z.string().min(1),
		policyGroup: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
		count: z.number().int().optional(),
		source: z.enum(['explicit', 'rule']).optional(),
	}),
	'organizations.listPolicyPacksOrgs': z.strictObject({
		orgName: z.string().min(1),
		policypack: z.string().min(1).optional(),
	}),
	'organizations.getPolicyPack': z.strictObject({
		orgName: z.string().min(1),
		policyPackName: z.string().min(1),
		version: z.string().min(1),
	}),
	'organizations.getUsageSummaryResourceHours': z.strictObject({
		orgName: z.string().min(1),
		granularity: z.enum(['yearly', 'monthly', 'weekly', 'daily', 'hourly']),
		lookbackDays: z.number().int().optional(),
		lookbackStart: z.number().int().optional(),
	}),
	'organizations.listRolesByOrgIDAndUXPurpose': z.strictObject({
		orgName: z.string().min(1),
		assignedToMe: z.boolean().optional(),
		uxPurpose: z.enum([
			'role',
			'role_private',
			'role_user_private',
			'role_temporary',
			'policy',
			'set',
		]),
	}),
	'organizations.getRole': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.string().min(1),
	}),
	'organizations.listTeamsWithRole': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.string().min(1),
	}),
	'organizations.listUsersWithRole': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.string().min(1),
	}),
	'organizations.listServices': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
		maxResults: z.number().int().optional(),
	}),
	'organizations.getService': z.strictObject({
		orgName: z.string().min(1),
		ownerType: z.enum(['team', 'user']),
		ownerName: z.string().min(1),
		serviceName: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
		maxResults: z.number().int().optional(),
	}),
	'organizations.listTeams': z.strictObject({ orgName: z.string().min(1) }),
	'organizations.getTeam': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
	}),
	'organizations.listTeamRoles': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
	}),
	'organizations.getOrgTemplates': z.strictObject({
		orgName: z.string().min(1),
	}),
	'organizations.getOrgTemplateCollections': z.strictObject({
		orgName: z.string().min(1),
	}),
	'registry.listPackages': z.strictObject({
		asc: z.boolean().optional(),
		continuationToken: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		name: z.string().min(1).optional(),
		orgLogin: z.string().min(1).optional(),
		packageType: z.string().min(1).optional(),
		publisher: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
		sort: z.string().min(1).optional(),
		usage: z.string().min(1).optional(),
		visibility: z.string().min(1).optional(),
	}),
	'registry.listTemplates': z.strictObject({
		backing: z.string().min(1).optional(),
		continuationToken: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		name: z.string().min(1).optional(),
		orgLogin: z.string().min(1).optional(),
		search: z.string().min(1).optional(),
	}),
	'registry.listTerraformModules': z.strictObject({
		continuationToken: z.string().min(1).optional(),
		limit: z.number().int().optional(),
		name: z.string().min(1).optional(),
		namespace: z.string().min(1).optional(),
	}),
	'stacks.getStack': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getStackActivity': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		page: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).optional(),
	}),
	'stacks.listStackDeploymentsHandlerV2': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		asc: z.boolean().optional(),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		sort: z.string().min(1).optional(),
	}),
	'stacks.stackDeploymentsMetadata': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.listScheduledDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.readScheduledDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.string().min(1),
	}),
	'stacks.listScheduledDeploymentHistory': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.string().min(1),
	}),
	'stacks.getDeploymentVersion': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.string().min(1),
	}),
	'stacks.getDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		deploymentId: z.string().min(1),
	}),
	'stacks.getDeploymentUpdates': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		deploymentId: z.string().min(1),
	}),
	'stacks.getUpdateStatusForDestroy': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
	}),
	'stacks.listDownstreamStackReferences': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.listDriftRuns': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
	}),
	'stacks.getDriftRun': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		driftRunId: z.string().min(1),
	}),
	'stacks.getStackDriftStatus': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getStackMetadata': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getStackPolicyGroups': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getStackPolicyPacks': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		mode: z.enum(['audit', 'preventative']).optional(),
	}),
	'stacks.getUpdateStatusForPreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
	}),
	'stacks.getStackPreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
	}),
	'stacks.getStackPreviewSummary': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
	}),
	'stacks.getUpdateStatusForRefresh': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
	}),
	'stacks.getStackResourceCount': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getLatestStackResources': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getLatestStackResource': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		urn: z.string().min(1),
	}),
	'stacks.getStackResources': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.number().int(),
	}),
	'stacks.getStackResource': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.number().int(),
		urn: z.string().min(1),
	}),
	'stacks.listStackTeams': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getUpdateStatusForUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
	}),
	'stacks.getLatestStackUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getLatestStackPreviews': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		asc: z.boolean().optional(),
		page: z.number().int().min(0).optional(),
		pageSize: z.number().int().min(0).optional(),
	}),
	'stacks.getLatestUpdateTimeline': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getStackUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.number().int(),
	}),
	'stacks.getStackPreviews': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.number().int(),
		asc: z.boolean().optional(),
		page: z.number().int().min(0).optional(),
		pageSize: z.number().int().min(0).optional(),
	}),
	'stacks.getStackUpdateSummary': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.number().int(),
	}),
	'stacks.getUpdateTimeline': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.number().int(),
	}),
	'stacks.listUpstreamStackReferences': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'deployments.create': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: z.strictObject({
			operation: z.enum(['preview', 'update', 'refresh', 'destroy']),
		}),
	}),
};
export const pulumiEndpointOutputSchemas = {
	'account.current': modelUser,
	'stacks.list': modelAppListStacksResponse,
	'changes.listChangeRequests': modelListChangeRequestsResponse,
	'changes.get': modelGetChangeRequestResponse,
	'organizations.getOrganization': modelOrganization,
	'organizations.listOrgAgentPool': modelListAgentPoolsResponse,
	'organizations.getAgentPool': modelAgentPoolDetail,
	'organizations.listAgentPoolStacks': modelListAgentPoolStacksResponse,
	'organizations.listOrgDeployments': modelListDeploymentResponseV2,
	'organizations.orgDeploymentsMetadata': modelOrgDeploymentsMetadataResponse,
	'organizations.getUsageSummaryDeployCompute':
		modelGetResourceCountSummaryResponse,
	'organizations.getDeployUsageReport': z.array(modelUsageRecord),
	'organizations.getUsageSummaryDiscoveredResourceHours':
		modelGetResourceCountSummaryResponse,
	'organizations.listOrgInvites': modelListOrganizationInvitesResponse,
	'organizations.getOrgInvite': modelOrganizationSummaryWithRole,
	'organizations.listOrganizationMembers': modelListOrganizationMembersResponse,
	'organizations.getOrganizationMemberTeams':
		modelGetOrganizationMemberTeamsResponse,
	'organizations.getPackageUsedByStacks': modelPackageUsageResponse,
	'organizations.listPolicyGroups': modelAppListPolicyGroupsResponse,
	'organizations.getPolicyGroupMetadata': modelPolicyGroupMetadata,
	'organizations.getPolicyGroup': modelPolicyGroup,
	'organizations.listPolicyGroupAccounts': modelListPolicyGroupAccountsResponse,
	'organizations.listPolicyGroupStacks': modelListPolicyGroupStacksResponse,
	'organizations.listPolicyPacksOrgs': modelAppListPolicyPacksResponse,
	'organizations.getPolicyPack': modelAppGetPolicyPackResponse,
	'organizations.getUsageSummaryResourceHours':
		modelGetResourceCountSummaryResponse,
	'organizations.listRolesByOrgIDAndUXPurpose': modelListRolesResponse,
	'organizations.getRole': modelPermissionDescriptorRecord,
	'organizations.listTeamsWithRole': modelListTeamsWithRoleResponse,
	'organizations.listUsersWithRole': modelListUsersWithRoleResponse,
	'organizations.listServices': modelListServicesResponse,
	'organizations.getService': modelGetServiceResponse,
	'organizations.listTeams': modelListTeamsResponse,
	'organizations.getTeam': modelTeam,
	'organizations.listTeamRoles': modelListTeamRolesResponse,
	'organizations.getOrgTemplates': modelGetOrgTemplatesResponse,
	'organizations.getOrgTemplateCollections': modelGetOrgTemplateSourcesResponse,
	'registry.listPackages': modelListPackagesResponse,
	'registry.listTemplates': modelListTemplatesResponse,
	'registry.listTerraformModules': modelListTerraformModulesResponse,
	'stacks.getStack': modelAppStack,
	'stacks.getStackActivity': modelGetStackActivityResponse,
	'stacks.listStackDeploymentsHandlerV2': modelListDeploymentResponseV2,
	'stacks.stackDeploymentsMetadata': modelStackDeploymentsMetadataResponse,
	'stacks.listScheduledDeployment': modelListScheduledActionsResponse,
	'stacks.readScheduledDeployment': modelScheduledAction,
	'stacks.listScheduledDeploymentHistory':
		modelListScheduledActionHistoryResponse,
	'stacks.getDeploymentVersion': modelGetDeploymentResponse,
	'stacks.getDeployment': modelGetDeploymentResponse,
	'stacks.getDeploymentUpdates': z.array(modelUpdateInfo),
	'stacks.getUpdateStatusForDestroy': modelAppUpdateResults,
	'stacks.listDownstreamStackReferences':
		modelListDownstreamStackReferencesResponse,
	'stacks.listDriftRuns': modelListDriftRunsResponse,
	'stacks.getDriftRun': modelDriftRun,
	'stacks.getStackDriftStatus': modelStackDriftStatus,
	'stacks.getStackMetadata': modelStackMetadata,
	'stacks.getStackPolicyGroups': modelAppListPolicyGroupsResponse,
	'stacks.getStackPolicyPacks': modelAppGetStackPolicyPacksResponse,
	'stacks.getUpdateStatusForPreview': modelAppUpdateResults,
	'stacks.getStackPreview': modelUpdateInfo,
	'stacks.getStackPreviewSummary': modelUpdateSummary,
	'stacks.getUpdateStatusForRefresh': modelAppUpdateResults,
	'stacks.getStackResourceCount': modelGetStackResourceCountResponse,
	'stacks.getLatestStackResources': modelGetStackResourcesResponse,
	'stacks.getLatestStackResource': modelGetStackResourceResponse,
	'stacks.getStackResources': modelGetStackResourcesResponse,
	'stacks.getStackResource': modelGetStackResourceResponse,
	'stacks.listStackTeams': modelListTeamsByStackResponse,
	'stacks.getUpdateStatusForUpdate': modelAppUpdateResults,
	'stacks.getLatestStackUpdate': modelUpdateInfo,
	'stacks.getLatestStackPreviews': modelGetStackUpdatesResponse,
	'stacks.getLatestUpdateTimeline': modelGetUpdateTimelineResponse,
	'stacks.getStackUpdate': modelUpdateInfo,
	'stacks.getStackPreviews': modelGetStackUpdatesResponse,
	'stacks.getStackUpdateSummary': modelUpdateSummary,
	'stacks.getUpdateTimeline': modelGetUpdateTimelineResponse,
	'stacks.listUpstreamStackReferences':
		modelListDownstreamStackReferencesResponse,
	'deployments.create': z.object({
		id: z.string(),
		version: numeric,
		consoleUrl: z.string(),
	}),
};
