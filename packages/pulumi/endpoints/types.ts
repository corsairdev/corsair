import { z } from 'zod';

const numeric = z.union([z.number(), z.string()]);
const modelOrganizationSummaryWithRole1 = z.looseObject({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	role: z.string().nullish(),
});
const modelUser = z.looseObject({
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
const modelAppStackSummary1 = z.looseObject({
	id: z.string().nullish(),
	lastUpdate: numeric.nullish(),
	orgName: z.string().nullish(),
	projectName: z.string().nullish(),
	resourceCount: numeric.nullish(),
	stackName: z.string().nullish(),
});
const modelAppListStacksResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	stacks: z.array(modelAppStackSummary1).nullish(),
});
const modelUserInfo2 = z.looseObject({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	servicePrincipalKind: z.string().nullish(),
});
const modelTargetEntity2 = z.looseObject({ entityType: z.string().nullish() });
const modelChangeRequest1 = z.looseObject({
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
const modelListChangeRequestsResponse = z.looseObject({
	changeRequests: z.array(modelChangeRequest1).nullish(),
	continuationToken: z.string().nullish(),
});
const modelUserInfo1 = z.looseObject({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	servicePrincipalKind: z.string().nullish(),
});
const modelTargetEntity1 = z.looseObject({ entityType: z.string().nullish() });
const modelChangeGateEvaluation2 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	satisfied: z.boolean().nullish(),
});
const modelChangeRequestGateEvaluation1 = z.looseObject({
	applicableGates: z.array(modelChangeGateEvaluation2).nullish(),
	satisfied: z.boolean().nullish(),
});
const modelGetChangeRequestResponse = z.looseObject({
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
const modelPulumiProject2 = z.looseObject({
	description: z.string().nullish(),
	name: z.string().nullish(),
	orgName: z.string().nullish(),
	repoName: z.string().nullish(),
	runtime: z.string().nullish(),
});
const modelVCSInfo2 = z.looseObject({
	kind: z.string().nullish(),
	owner: z.string().nullish(),
	repoName: z.string().nullish(),
});
const modelPulumiRepository1 = z.looseObject({
	name: z.string().nullish(),
	orgName: z.string().nullish(),
	projects: z.array(modelPulumiProject2).nullish(),
	vcsInfo: modelVCSInfo2.nullish(),
});
const modelOrganization = z.looseObject({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	repos: z.array(modelPulumiRepository1).nullish(),
});
const modelAgentPool1 = z.looseObject({
	created: numeric.nullish(),
	description: z.string().nullish(),
	id: z.string().nullish(),
	isDefault: z.boolean().nullish(),
	lastDeployment: numeric.nullish(),
	lastSeen: numeric.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
});
const modelListAgentPoolsResponse = z.looseObject({
	agentPools: z.array(modelAgentPool1).nullish(),
	defaultAgentPoolID: z.string().nullish(),
});
const modelDeploymentAgentMetadata1 = z.looseObject({
	hostname: z.string().nullish(),
	ip: z.string().nullish(),
	lastSeen: numeric.nullish(),
	pid: z.string().nullish(),
	platform: z.string().nullish(),
	status: z.string().nullish(),
	version: z.string().nullish(),
});
const modelAgentPoolDetail = z.looseObject({
	agents: z.array(modelDeploymentAgentMetadata1).nullish(),
	created: numeric.nullish(),
	description: z.string().nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const modelAgentPoolStack1 = z.looseObject({
	orgName: z.string().nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
});
const modelListAgentPoolStacksResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	stacks: z.array(modelAgentPoolStack1).nullish(),
});
const modelListDeploymentSnapshotAgentPool2 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const modelDeploymentJob2 = z.looseObject({
	lastUpdated: z.string().nullish(),
	started: z.string().nullish(),
	status: z.string().nullish(),
});
const modelDeploymentNestedUpdate2 = z.looseObject({
	endTime: numeric.nullish(),
	id: z.string().nullish(),
	kind: z.string().nullish(),
	result: z.string().nullish(),
	startTime: numeric.nullish(),
	updateID: z.string().nullish(),
	version: numeric.nullish(),
});
const modelListDeploymentSnapshot1 = z.looseObject({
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
const modelListDeploymentResponseV2 = z.looseObject({
	deployments: z.array(modelListDeploymentSnapshot1).nullish(),
	itemsPerPage: numeric.nullish(),
	total: numeric.nullish(),
});
const modelDeploymentCounts1 = z.looseObject({
	accepted: numeric.nullish(),
	failed: numeric.nullish(),
	notStarted: numeric.nullish(),
	running: numeric.nullish(),
	skipped: numeric.nullish(),
	succeeded: numeric.nullish(),
	total: numeric.nullish(),
});
const modelOrgDeploymentsMetadataResponse = z.looseObject({
	concurrency: numeric.nullish(),
	deploymentCounts: modelDeploymentCounts1.nullish(),
	paused: z.boolean().nullish(),
});
const modelResourceCountSummary1 = z.looseObject({
	day: numeric.nullish(),
	hour: numeric.nullish(),
	month: numeric.nullish(),
	resourceHours: numeric.nullish(),
	resources: numeric.nullish(),
	weekNumber: numeric.nullish(),
	year: numeric.nullish(),
});
const modelGetResourceCountSummaryResponse = z.looseObject({
	summary: z.array(modelResourceCountSummary1).nullish(),
	tagKeys: z.array(z.string()).nullish(),
});
const modelUsageRecord = z.looseObject({
	OrgID: z.string().nullish(),
	Timestamp: numeric.nullish(),
	UsageRangeEnd: numeric.nullish(),
	UsageRangeStart: numeric.nullish(),
	Count: numeric.nullish(),
});
const modelPendingOrganizationInvite1 = z.looseObject({
	acceptError: z.string().nullish(),
	acceptInviteUrl: z.string().nullish(),
	id: z.string().nullish(),
	role: z.string().nullish(),
	roleId: z.string().nullish(),
	sentAt: numeric.nullish(),
	sentBy: modelUserInfo2.nullish(),
	status: z.string().nullish(),
});
const modelListOrganizationInvitesResponse = z.looseObject({
	emailRequired: z.boolean().nullish(),
	invites: z.array(modelPendingOrganizationInvite1).nullish(),
});
const modelOrganizationSummaryWithRole = z.looseObject({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	role: z.string().nullish(),
});
const modelFGARole2 = z.looseObject({
	id: z.string().nullish(),
	modifiedAt: z.string().nullish(),
	name: z.string().nullish(),
});
const modelOrganizationMember1 = z.looseObject({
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
const modelListOrganizationMembersResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	members: z.array(modelOrganizationMember1).nullish(),
});
const modelGetOrganizationMemberTeamsResponse = z.looseObject({
	teams: z.array(z.string()).nullish(),
});
const modelStackUpdate2 = z.looseObject({
	time: z.string().nullish(),
	version: numeric.nullish(),
});
const modelStackUsage1 = z.looseObject({
	lastUpdate: modelStackUpdate2.nullish(),
	projectName: z.string().nullish(),
	providerUrn: z.string().nullish(),
	stackId: z.string().nullish(),
	stackName: z.string().nullish(),
	version: z.string().nullish(),
});
const modelPackageUsageResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	packageName: z.string().nullish(),
	stacks: z.array(modelStackUsage1).nullish(),
	totalStacks: numeric.nullish(),
});
const modelAppPolicyGroupSummary1 = z.looseObject({
	entityType: z.string().nullish(),
	isOrgDefault: z.boolean().nullish(),
	mode: z.string().nullish(),
	name: z.string().nullish(),
	numAccounts: numeric.nullish(),
	numEnabledPolicyPacks: numeric.nullish(),
	numStacks: numeric.nullish(),
});
const modelAppListPolicyGroupsResponse = z.looseObject({
	policyGroups: z.array(modelAppPolicyGroupSummary1).nullish(),
});
const modelPolicyGroupMetadata = z.looseObject({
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
const modelPermissionBooleanExpression1 = z.looseObject({
	__type: z.string().nullish(),
});
const modelAppPolicyPackMetadata1 = z.looseObject({
	displayName: z.string().nullish(),
	environments: z.array(z.string()).nullish(),
	name: z.string().nullish(),
	version: numeric.nullish(),
	versionTag: z.string().nullish(),
});
const modelAppPulumiStackReference1 = z.looseObject({
	name: z.string().nullish(),
	routingProject: z.string().nullish(),
});
const modelPolicyGroup = z.looseObject({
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
const modelPolicyGroupAccount1 = z.looseObject({
	id: z.string().nullish(),
	name: z.string().nullish(),
	source: z.string().nullish(),
});
const modelListPolicyGroupAccountsResponse = z.looseObject({
	accounts: z.array(modelPolicyGroupAccount1).nullish(),
	continuationToken: z.string().nullish(),
});
const modelPolicyGroupStack1 = z.looseObject({
	name: z.string().nullish(),
	routingProject: z.string().nullish(),
	source: z.string().nullish(),
});
const modelListPolicyGroupStacksResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	stacks: z.array(modelPolicyGroupStack1).nullish(),
});
const modelAppPolicyPackWithVersions1 = z.looseObject({
	displayName: z.string().nullish(),
	name: z.string().nullish(),
	versionTags: z.array(z.string()).nullish(),
	versions: z.array(numeric).nullish(),
});
const modelAppListPolicyPacksResponse = z.looseObject({
	policyPacks: z.array(modelAppPolicyPackWithVersions1).nullish(),
});
const modelAppPolicyConfigSchema2 = z.looseObject({
	required: z.array(z.string()).nullish(),
	type: z.string().nullish(),
});
const modelAppPolicyComplianceFramework2 = z.looseObject({
	name: z.string().nullish(),
	reference: z.string().nullish(),
	specification: z.string().nullish(),
	version: z.string().nullish(),
});
const modelAppPolicy1 = z.looseObject({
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
const modelAppGetPolicyPackResponse = z.looseObject({
	applied: z.boolean().nullish(),
	displayName: z.string().nullish(),
	name: z.string().nullish(),
	policies: z.array(modelAppPolicy1).nullish(),
	version: numeric.nullish(),
	versionTag: z.string().nullish(),
});
const modelPermissionDescriptorRecord1 = z.looseObject({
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
const modelListRolesResponse = z.looseObject({
	roles: z.array(modelPermissionDescriptorRecord1).nullish(),
});
const modelPermissionDescriptorRecord = z.looseObject({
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
const modelTeamAccountPermission2 = z.looseObject({
	accountName: z.string().nullish(),
	permission: numeric.nullish(),
	permissionSetName: z.string().nullish(),
});
const modelTeamEnvironmentSettings2 = z.looseObject({
	envName: z.string().nullish(),
	maxOpenDuration: z.string().nullish(),
	permission: z.string().nullish(),
	permissionSetName: z.string().nullish(),
	projectName: z.string().nullish(),
});
const modelTeamMemberInfo2 = z.looseObject({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	servicePrincipalKind: z.string().nullish(),
	role: z.string().nullish(),
});
const modelTeamStackPermission2 = z.looseObject({
	permission: numeric.nullish(),
	permissionSetName: z.string().nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
});
const modelTeam1 = z.looseObject({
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
const modelListTeamsWithRoleResponse = z.looseObject({
	teams: z.array(modelTeam1).nullish(),
});
const modelListUsersWithRoleResponse = z.looseObject({
	users: z.array(modelUserInfo1).nullish(),
});
const modelServiceMember2 = z.looseObject({
	avatarUrl: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const modelService1 = z.looseObject({
	created: z.string().nullish(),
	description: z.string().nullish(),
	members: z.array(modelServiceMember2).nullish(),
	name: z.string().nullish(),
	organizationName: z.string().nullish(),
	owner: modelServiceMember2.nullish(),
});
const modelListServicesResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	services: z.array(modelService1).nullish(),
});
const modelServiceItemUpdate2 = z.looseObject({
	success: z.boolean().nullish(),
	timestamp: z.string().nullish(),
});
const modelServiceItem1 = z.looseObject({
	addedByUser: modelServiceMember2.nullish(),
	cloudCount: numeric.nullish(),
	created: z.string().nullish(),
	lastUpdate: modelServiceItemUpdate2.nullish(),
	name: z.string().nullish(),
	organizationName: z.string().nullish(),
	type: z.string().nullish(),
	version: z.string().nullish(),
});
const modelGetServiceResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	items: z.array(modelServiceItem1).nullish(),
	service: modelService1.nullish(),
});
const modelListTeamsResponse = z.looseObject({
	teams: z.array(modelTeam1).nullish(),
});
const modelTeamAccountPermission1 = z.looseObject({
	accountName: z.string().nullish(),
	permission: numeric.nullish(),
	permissionSetName: z.string().nullish(),
});
const modelTeamEnvironmentSettings1 = z.looseObject({
	envName: z.string().nullish(),
	maxOpenDuration: z.string().nullish(),
	permission: z.string().nullish(),
	permissionSetName: z.string().nullish(),
	projectName: z.string().nullish(),
});
const modelTeamMemberInfo1 = z.looseObject({
	avatarUrl: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	servicePrincipalKind: z.string().nullish(),
	role: z.string().nullish(),
});
const modelTeamStackPermission1 = z.looseObject({
	permission: numeric.nullish(),
	permissionSetName: z.string().nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
});
const modelTeam = z.looseObject({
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
const modelListTeamRolesResponse = z.looseObject({
	roles: z.array(modelPermissionDescriptorRecord1).nullish(),
});
const modelGetOrgTemplatesResponse = z.looseObject({
	diagnostics: z.array(z.string()).nullish(),
	hasAccessError: z.boolean().nullish(),
	hasUpstreamError: z.boolean().nullish(),
	orgHasTemplates: z.boolean().nullish(),
});
const modelTemplateSource1 = z.looseObject({
	destinationURL: z.string().nullish(),
	id: z.string().nullish(),
	isValid: z.boolean().nullish(),
	name: z.string().nullish(),
	sourceURL: z.string().nullish(),
});
const modelGetOrgTemplateSourcesResponse = z.looseObject({
	sources: z.array(modelTemplateSource1).nullish(),
});
const modelTerraformModulePackageConversion2 = z.looseObject({
	failureDetail: z.string().nullish(),
	failureReason: z.string().nullish(),
	packageVersionId: z.string().nullish(),
	status: z.string().nullish(),
});
const modelPackageParameterization2 = z.looseObject({
	parameter: z.array(z.string()).nullish(),
});
const modelPackageUsageStats2 = z.looseObject({
	onLatest: numeric.nullish(),
	onOlder: numeric.nullish(),
	totalStacks: numeric.nullish(),
	versionUnresolved: numeric.nullish(),
});
const modelPackageMetadata1 = z.looseObject({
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
const modelListPackagesResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	packages: z.array(modelPackageMetadata1).nullish(),
});
const modelTemplateRuntimeInfo2 = z.looseObject({ name: z.string().nullish() });
const modelTemplate1 = z.looseObject({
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
const modelOrgVcsTemplateSourceTotal1 = z.looseObject({
	orgLogin: z.string().nullish(),
	total: numeric.nullish(),
});
const modelListTemplatesResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	diagnostics: z.array(z.string()).nullish(),
	templates: z.array(modelTemplate1).nullish(),
	vcsTemplateSourceTotals: z.array(modelOrgVcsTemplateSourceTotal1).nullish(),
});
const modelTerraformModule1 = z.looseObject({
	description: z.string().nullish(),
	latestVersion: z.string().nullish(),
	name: z.string().nullish(),
	publisher: z.string().nullish(),
	source: z.string().nullish(),
	system: z.string().nullish(),
	updatedAt: z.string().nullish(),
});
const modelListTerraformModulesResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	modules: z.array(modelTerraformModule1).nullish(),
});
const modelAppOperationStatus1 = z.looseObject({
	author: z.string().nullish(),
	kind: z.string().nullish(),
	started: numeric.nullish(),
});
const modelAppStack = z.looseObject({
	activeUpdate: z.string().nullish(),
	currentOperation: modelAppOperationStatus1.nullish(),
	id: z.string().nullish(),
	managedEnvironment: z.string().nullish(),
	orgName: z.string().nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
	version: numeric.nullish(),
});
const modelDeploymentWithRelatedUpdates2 = z.looseObject({
	created: z.string().nullish(),
	id: z.string().nullish(),
	initiator: z.string().nullish(),
	latestVersion: numeric.nullish(),
	modified: z.string().nullish(),
	pulumiOperation: z.string().nullish(),
	status: z.string().nullish(),
	version: numeric.nullish(),
});
const modelUpdateInfo2 = z.looseObject({
	latestVersion: numeric.nullish(),
	updateID: z.string().nullish(),
	version: numeric.nullish(),
});
const modelActivity1 = z.looseObject({
	deployment: modelDeploymentWithRelatedUpdates2.nullish(),
	update: modelUpdateInfo2.nullish(),
});
const modelGetStackActivityResponse = z.looseObject({
	activity: z.array(modelActivity1).nullish(),
	itemsPerPage: numeric.nullish(),
	total: numeric.nullish(),
});
const modelStackDriftStatus1 = z.looseObject({
	driftDetected: z.boolean().nullish(),
	latestDriftRun: z.string().nullish(),
	runInProgress: z.boolean().nullish(),
});
const modelStackDeploymentsMetadataResponse = z.looseObject({
	drift: modelStackDriftStatus1.nullish(),
	hasSchedules: z.boolean().nullish(),
	organizationPaused: z.boolean().nullish(),
	paused: z.boolean().nullish(),
	stackPaused: z.boolean().nullish(),
});
const modelScheduledAction1 = z.looseObject({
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
const modelListScheduledActionsResponse = z.looseObject({
	schedules: z.array(modelScheduledAction1).nullish(),
});
const modelScheduledAction = z.looseObject({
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
const modelScheduledActionHistoryEvent1 = z.looseObject({
	executed: z.string().nullish(),
	id: z.string().nullish(),
	result: z.string().nullish(),
	scheduledActionID: z.string().nullish(),
	version: numeric.nullish(),
});
const modelListScheduledActionHistoryResponse = z.looseObject({
	scheduleHistoryEvents: z.array(modelScheduledActionHistoryEvent1).nullish(),
});
const modelStepRun2 = z.looseObject({
	lastUpdated: z.string().nullish(),
	name: z.string().nullish(),
	started: z.string().nullish(),
	status: z.string().nullish(),
});
const modelDeploymentJob1 = z.looseObject({
	lastUpdated: z.string().nullish(),
	started: z.string().nullish(),
	status: z.string().nullish(),
	steps: z.array(modelStepRun2).nullish(),
});
const modelDeploymentRole2 = z.looseObject({
	defaultIdentifier: z.string().nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
});
const modelDeploymentRunsAs1 = z.looseObject({
	kind: z.string().nullish(),
	role: modelDeploymentRole2.nullish(),
});
const modelGetDeploymentResponse = z.looseObject({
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
const modelGitHubCommitInfo1 = z.looseObject({
	author: modelUserInfo2.nullish(),
	committer: modelUserInfo2.nullish(),
	sha: z.string().nullish(),
	slug: z.string().nullish(),
});
const modelAppUpdateInfo1 = z.looseObject({
	endTime: numeric.nullish(),
	kind: z.string().nullish(),
	resourceCount: numeric.nullish(),
	result: z.string().nullish(),
	startTime: numeric.nullish(),
	version: numeric.nullish(),
});
const modelUpdateInfo = z.looseObject({
	githubCommitInfo: modelGitHubCommitInfo1.nullish(),
	info: modelAppUpdateInfo1.nullish(),
	latestVersion: numeric.nullish(),
	policyPacks: z.array(modelAppPolicyPackMetadata1).nullish(),
	requestedBy: modelUserInfo1.nullish(),
	updateID: z.string().nullish(),
	version: numeric.nullish(),
});
const modelAppUpdateEvent1 = z.looseObject({
	index: z.string().nullish(),
	kind: z.string().nullish(),
});
const modelAppUpdateResults = z.looseObject({
	continuationToken: z.string().nullish(),
	events: z.array(modelAppUpdateEvent1).nullish(),
	status: z.string().nullish(),
});
const modelStackReference1 = z.looseObject({
	name: z.string().nullish(),
	organization: z.string().nullish(),
	routingProject: z.string().nullish(),
	version: numeric.nullish(),
});
const modelListDownstreamStackReferencesResponse = z.looseObject({
	referencedStacks: z.array(modelStackReference1).nullish(),
});
const modelDriftRunUpdate2 = z.looseObject({
	modified: z.string().nullish(),
	status: z.string().nullish(),
	updateId: z.string().nullish(),
});
const modelDriftRun1 = z.looseObject({
	created: z.string().nullish(),
	deploymentId: z.string().nullish(),
	deploymentVersion: numeric.nullish(),
	detectUpdate: modelDriftRunUpdate2.nullish(),
	driftDetected: z.boolean().nullish(),
	id: z.string().nullish(),
	remediateUpdate: modelDriftRunUpdate2.nullish(),
	status: z.string().nullish(),
});
const modelListDriftRunsResponse = z.looseObject({
	driftRuns: z.array(modelDriftRun1).nullish(),
	itemsPerPage: numeric.nullish(),
	total: numeric.nullish(),
});
const modelDriftRunUpdate1 = z.looseObject({
	modified: z.string().nullish(),
	status: z.string().nullish(),
	updateId: z.string().nullish(),
});
const modelDriftRun = z.looseObject({
	created: z.string().nullish(),
	deploymentId: z.string().nullish(),
	deploymentVersion: numeric.nullish(),
	detectUpdate: modelDriftRunUpdate1.nullish(),
	driftDetected: z.boolean().nullish(),
	id: z.string().nullish(),
	remediateUpdate: modelDriftRunUpdate1.nullish(),
	status: z.string().nullish(),
});
const modelStackDriftStatus = z.looseObject({
	driftDetected: z.boolean().nullish(),
	latestDriftRun: z.string().nullish(),
	runInProgress: z.boolean().nullish(),
});
const modelStackNotificationSettings1 = z.looseObject({
	notifyUpdateFailure: z.boolean().nullish(),
	notifyUpdateSuccess: z.boolean().nullish(),
});
const modelStackMetadata = z.looseObject({
	id: z.string().nullish(),
	notificationSettings: modelStackNotificationSettings1.nullish(),
	orgName: z.string().nullish(),
	ownedBy: modelUserInfo1.nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
});
const modelAppRequiredPolicy1 = z.looseObject({
	displayName: z.string().nullish(),
	environments: z.array(z.string()).nullish(),
	name: z.string().nullish(),
	packLocation: z.string().nullish(),
	version: numeric.nullish(),
	versionTag: z.string().nullish(),
});
const modelAppGetStackPolicyPacksResponse = z.looseObject({
	requiredPolicies: z.array(modelAppRequiredPolicy1).nullish(),
});
const modelUpdateSummary = z.looseObject({
	endTime: numeric.nullish(),
	resourceCount: numeric.nullish(),
	result: z.string().nullish(),
	startTime: numeric.nullish(),
});
const modelGetStackResourceCountResponse = z.looseObject({
	resourceCount: numeric.nullish(),
	version: numeric.nullish(),
});
const modelResource2 = z.looseObject({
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
const modelResourceInfo1 = z.looseObject({
	resource: modelResource2.nullish(),
});
const modelGetStackResourcesResponse = z.looseObject({
	region: z.string().nullish(),
	resources: z.array(modelResourceInfo1).nullish(),
	version: numeric.nullish(),
});
const modelGetStackResourceResponse = z.looseObject({
	region: z.string().nullish(),
	resource: modelResourceInfo1.nullish(),
	version: numeric.nullish(),
});
const modelStackTeam1 = z.looseObject({
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	isMember: z.boolean().nullish(),
	name: z.string().nullish(),
	permission: numeric.nullish(),
});
const modelListTeamsByStackResponse = z.looseObject({
	projectName: z.string().nullish(),
	teams: z.array(modelStackTeam1).nullish(),
});
const modelGitHubCommitInfo2 = z.looseObject({
	sha: z.string().nullish(),
	slug: z.string().nullish(),
});
const modelAppUpdateInfo2 = z.looseObject({
	endTime: numeric.nullish(),
	kind: z.string().nullish(),
	resourceCount: numeric.nullish(),
	result: z.string().nullish(),
	startTime: numeric.nullish(),
	version: numeric.nullish(),
});
const modelAppPolicyPackMetadata2 = z.looseObject({
	displayName: z.string().nullish(),
	environments: z.array(z.string()).nullish(),
	name: z.string().nullish(),
	version: numeric.nullish(),
	versionTag: z.string().nullish(),
});
const modelUpdateInfo1 = z.looseObject({
	githubCommitInfo: modelGitHubCommitInfo2.nullish(),
	info: modelAppUpdateInfo2.nullish(),
	latestVersion: numeric.nullish(),
	policyPacks: z.array(modelAppPolicyPackMetadata2).nullish(),
	requestedBy: modelUserInfo2.nullish(),
	updateID: z.string().nullish(),
	version: numeric.nullish(),
});
const modelGetStackUpdatesResponse = z.looseObject({
	itemsPerPage: numeric.nullish(),
	total: numeric.nullish(),
	updates: z.array(modelUpdateInfo1).nullish(),
});
const modelGitHubPullRequest1 = z.looseObject({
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
const modelGetUpdateTimelineResponse = z.looseObject({
	collatedPullRequest: modelGitHubPullRequest1.nullish(),
	collatedUpdateEvents: z.array(modelUpdateInfo1).nullish(),
	previews: z.array(modelUpdateInfo1).nullish(),
	update: modelUpdateInfo1.nullish(),
});

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const responseAppCapabilitiesResponse = z.looseObject({
	capabilities: z.array(jsonObject).nullish(),
});
const responseListChangeGatesResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	gates: z.array(jsonObject).nullish(),
});
const requestCreateChangeGateRequest = z.looseObject({
	enabled: z.boolean(),
	name: z.string(),
	rule: jsonObject,
	target: jsonObject,
});
const responseChangeGate = z.looseObject({
	enabled: z.boolean().nullish(),
	id: z.string().nullish(),
	name: z.string().nullish(),
	rule: jsonObject.nullish(),
	target: jsonObject.nullish(),
});
const requestUpdateChangeGateRequest = z.looseObject({
	enabled: z.boolean(),
	name: z.string(),
	rule: jsonObject,
	target: jsonObject,
});
const requestUpdateChangeRequestRequest = z.looseObject({
	description: z.string(),
});
const responseChangeRequestApplyResult = z.looseObject({
	entityUrl: z.string().nullish(),
	message: z.string().nullish(),
});
const requestUnapproveChangeRequestRequest = z.looseObject({
	comment: z.string().optional(),
});
const requestApproveChangeRequestRequest = z.looseObject({
	comment: z.string().optional(),
	revisionNumber: z.number().int(),
});
const requestCloseChangeRequestRequest = z.looseObject({
	comment: z.string().optional(),
});
const requestAddChangeRequestCommentRequest = z.looseObject({
	comment: z.string(),
});
const requestSubmitChangeRequestRequest = z.looseObject({
	description: z.string().optional(),
});
const requestAWSSetupRequest = z.looseObject({
	accessKeyId: z.string(),
	environmentName: z.string().optional(),
	oidcRoleName: z.string(),
	policyArn: z.string(),
	projectName: z.string().optional(),
	secretAccessKey: z.string(),
	sessionToken: z.string(),
});
const responseCloudSetupResult = z.looseObject({
	message: z.string().nullish(),
	resources: z.array(jsonObject).nullish(),
	success: z.boolean().nullish(),
});
const responseListCloudAccountsResponse = z.looseObject({
	accounts: z.array(jsonObject).nullish(),
});
const requestAWSSSOInitiateRequest = z.looseObject({
	region: z.string(),
	startUrl: z.string(),
});
const responseAWSSSOInitiateResponse = z.looseObject({
	sessionId: z.string().nullish(),
	url: z.string().nullish(),
	userCode: z.string().nullish(),
});
const requestAWSSSOSetupRequest = z.looseObject({
	accountId: z.string(),
	accountRoleName: z.string(),
	environmentName: z.string().optional(),
	oidcRoleName: z.string(),
	policyArn: z.string(),
	projectName: z.string().optional(),
	region: z.string(),
	sessionId: z.string(),
});
const requestAzureSetupRequest = z.looseObject({
	appDisplayName: z.string().optional(),
	appObjectId: z.string().optional(),
	armSessionId: z.string(),
	azureEnvironmentInfos: z.array(jsonObject),
	graphSessionId: z.string(),
	servicePrincipalId: z.string().optional(),
});
const requestCompleteOAuthRequest = z.looseObject({
	code: z.string(),
	provider: jsonObject,
	sessionID: z.string(),
});
const requestGCPSetupRequest = z.looseObject({
	gcpEnvironmentInfo: jsonObject,
	oauthSessionId: z.string(),
});
const requestInitiateOAuthRequest = z.looseObject({ provider: jsonObject });
const responseInitiateOAuthResponse = z.looseObject({
	sessionID: z.string().nullish(),
	url: z.string().nullish(),
});
const responseContextSchema = z.looseObject({ schema: jsonObject.nullish() });
const responseListEnvironmentsResponse = z.looseObject({
	environments: z.array(jsonObject).nullish(),
	nextToken: z.string().nullish(),
});
const requestCreateEnvironmentRequest = z.looseObject({
	name: z.string(),
	project: z.string(),
});
const requestRestoreEnvironmentRequest = z.looseObject({
	name: z.string(),
	project: z.string(),
	deletionTimestamp: z.string(),
});
const responseCheckEnvironmentResponse = z.looseObject({
	executionContext: jsonObject.nullish(),
	exprs: jsonObject.nullish(),
	properties: jsonObject.nullish(),
	schema: jsonObject.nullish(),
	diagnostics: z.array(jsonObject).nullish(),
	environmentFunctionSummary: jsonObject.nullish(),
});
const requestCloneEnvironmentRequest = z.looseObject({
	name: z.string(),
	preserveAccess: z.boolean().optional(),
	preserveEnvironmentTags: z.boolean().optional(),
	preserveHistory: z.boolean().optional(),
	preserveRevisionTags: z.boolean().optional(),
	project: z.string().optional(),
	version: z.number().int().optional(),
});
const responseChangeRequestRef = z.looseObject({
	changeRequestId: z.string().nullish(),
	latestRevisionNumber: numeric.nullish(),
});
const requestWebhook = z.looseObject({
	active: z.boolean(),
	displayName: z.string(),
	envName: z.string().optional(),
	filters: z
		.array(
			z.enum([
				'stack_created',
				'stack_deleted',
				'preview_succeeded',
				'preview_failed',
				'update_succeeded',
				'update_failed',
				'destroy_succeeded',
				'destroy_failed',
				'refresh_succeeded',
				'refresh_failed',
				'import_succeeded',
				'import_failed',
				'deployment_queued',
				'deployment_started',
				'deployment_succeeded',
				'deployment_failed',
				'deployment_file_ingestion_failed',
				'drift_detected',
				'drift_detection_succeeded',
				'drift_detection_failed',
				'drift_remediation_succeeded',
				'drift_remediation_failed',
				'environment_created',
				'environment_deleted',
				'environment_revision_created',
				'environment_revision_retracted',
				'environment_revision_tag_created',
				'environment_revision_tag_deleted',
				'environment_revision_tag_updated',
				'environment_tag_created',
				'environment_tag_deleted',
				'environment_tag_updated',
				'imported_environment_changed',
				'environment_rotation_succeeded',
				'environment_rotation_failed',
				'policy_violation_mandatory',
				'policy_violation_advisory',
				'policy_finding_opened',
				'policy_finding_reopened',
				'policy_finding_resolved',
				'change_request_created',
				'change_request_updated',
				'change_request_submitted',
				'change_request_approved',
				'change_request_unapproved',
				'change_request_closed',
				'change_request_applied',
			]),
		)
		.optional(),
	format: z.string().optional(),
	groups: z.array(z.string()).optional(),
	name: z.string().optional(),
	organizationName: z.string(),
	payloadUrl: z.string(),
	projectName: z.string().optional(),
	secret: z.string().optional(),
	stackName: z.string().optional(),
});
const responseWebhookResponse = z.looseObject({
	active: z.boolean().nullish(),
	displayName: z.string().nullish(),
	envName: z.string().nullish(),
	filters: z.array(z.string()).nullish(),
	format: z.string().nullish(),
	groups: z.array(z.string()).nullish(),
	name: z.string().nullish(),
	organizationName: z.string().nullish(),
	payloadUrl: z.string().nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
});
const responseWebhookDelivery = z.looseObject({
	duration: numeric.nullish(),
	id: z.string().nullish(),
	kind: z.string().nullish(),
	payload: z.string().nullish(),
	requestHeaders: z.string().nullish(),
	requestUrl: z.string().nullish(),
	responseBody: z.string().nullish(),
	responseCode: numeric.nullish(),
	responseHeaders: z.string().nullish(),
	timestamp: numeric.nullish(),
});
const responseEnvironmentMetadata = z.looseObject({
	activeChangeRequest: jsonObject.nullish(),
	gatedActions: z.array(z.string()).nullish(),
	id: z.string().nullish(),
	managedByStack: z.string().nullish(),
	oidcSubjectV2: z.string().nullish(),
	openRequestNeeded: z.boolean().nullish(),
	ownedBy: jsonObject.nullish(),
});
const requestUserInfo = z.looseObject({
	avatarUrl: z.string(),
	email: z.string().optional(),
	githubLogin: z.string(),
	name: z.string(),
	servicePrincipalKind: z
		.enum(['team', 'user-defined', 'custom-agent-definition', 'delivery'])
		.optional(),
});
const responseUserInfo = z.looseObject({
	avatarUrl: z.string().nullish(),
	email: z.string().nullish(),
	githubLogin: z.string().nullish(),
	name: z.string().nullish(),
	servicePrincipalKind: z.string().nullish(),
});
const requestCreateEnvironmentScheduleRequest = z.looseObject({
	scheduleCron: z.string().optional(),
	scheduleOnce: z.string().optional(),
	secretRotationRequest: jsonObject.optional(),
});
const responseScheduledAction = z.looseObject({
	created: z.string().nullish(),
	definition: jsonObject.nullish(),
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
const responseListScheduledActionHistoryResponse = z.looseObject({
	scheduleHistoryEvents: z.array(jsonObject).nullish(),
});
const responseListEnvironmentTagsResponse = z.looseObject({
	nextToken: z.string().nullish(),
	tags: jsonObject.nullish(),
});
const requestCreateEnvironmentTagRequest = z.looseObject({
	name: z.string(),
	value: z.string(),
});
const responseEnvironmentTag = z.looseObject({
	created: z.string().nullish(),
	editorLogin: z.string().nullish(),
	editorName: z.string().nullish(),
	modified: z.string().nullish(),
	name: z.string().nullish(),
	value: z.string().nullish(),
});
const requestUpdateEnvironmentTagRequest = z.looseObject({
	currentTag: jsonObject,
	newTag: jsonObject,
});
const responseListEnvironmentRevisionTagsResponse = z.looseObject({
	nextToken: z.string().nullish(),
	tags: z.array(jsonObject).nullish(),
});
const requestCreateEnvironmentRevisionTagRequest = z.looseObject({
	name: z.string(),
	revision: z.number().int().optional(),
});
const responseEnvironmentRevisionTag = z.looseObject({
	created: z.string().nullish(),
	editorLogin: z.string().nullish(),
	editorName: z.string().nullish(),
	modified: z.string().nullish(),
	name: z.string().nullish(),
	revision: numeric.nullish(),
});
const requestUpdateEnvironmentRevisionTagRequest = z.looseObject({
	revision: z.number().int().optional(),
});
const requestRetractEnvironmentRevisionRequest = z.looseObject({
	reason: z.string().optional(),
	replacement: z.number().int().optional(),
});
const responseListProvidersResponse = z.looseObject({
	providers: z.array(z.string()).nullish(),
});
const responseProviderSchema = z.looseObject({
	description: z.string().nullish(),
	inputs: jsonObject.nullish(),
	name: z.string().nullish(),
	outputs: jsonObject.nullish(),
});
const responseListRotatorsResponse = z.looseObject({
	rotators: z.array(z.string()).nullish(),
});
const responseGraphSchemaResponse = z.looseObject({
	edgeTypes: z.array(jsonObject).nullish(),
	limits: jsonObject.nullish(),
	metricOps: z.array(z.string()).nullish(),
	nodeTypes: z.array(jsonObject).nullish(),
	schemaVersion: z.string().nullish(),
});
const requestGraphQueryRequest = z.looseObject({
	aggregate: jsonObject.optional(),
	anchor: jsonObject,
	page: jsonObject.optional(),
	return: jsonObject.optional(),
	scope: jsonObject.optional(),
	traverse: z.array(jsonObject).optional(),
});
const responseGraphQueryResponse = z.looseObject({
	aggregations: jsonObject.nullish(),
	edges: z.array(jsonObject).nullish(),
	meta: jsonObject.nullish(),
	nodes: z.array(jsonObject).nullish(),
	pageInfo: jsonObject.nullish(),
	paths: z.array(jsonObject).nullish(),
});
const requestUpdateOrganizationRequest = z.looseObject({
	setAiEnablement: z.string().optional(),
	setDefaultAccountPermission: z.number().int().optional(),
	setDefaultAgentPoolID: z.string().optional(),
	setDefaultDeploymentRoleId: z.string().optional(),
	setDefaultEnvironmentPermission: z
		.enum(['none', 'read', 'open', 'write', 'admin'])
		.optional(),
	setDefaultStackPermission: z.number().int().optional(),
	setMaxAccessTokenExpiryDays: z.number().int().optional(),
	setMembersCanCreateAccounts: z.boolean().optional(),
	setMembersCanCreateStacks: z.boolean().optional(),
	setMembersCanCreateTeams: z.boolean().optional(),
	setMembersCanDeleteStacks: z.boolean().optional(),
	setMembersCanInviteCollaborators: z.boolean().optional(),
	setMembersCanTransferStacks: z.boolean().optional(),
	setNaturalLanguageSearchDisabled: z.boolean().optional(),
	setNeoAgentDisabled: z.boolean().optional(),
	setNeoApprovalMode: z.enum(['manual', 'auto', 'balanced']).optional(),
	setNeoCLIExplanationsDisabled: z.boolean().optional(),
	setNeoEnabled: z.boolean().optional(),
	setNeoTaskSharingMode: z.enum(['none', 'org']).optional(),
	setPermissionMode: z.enum(['permissive', 'restricted']).optional(),
	setPreferredVCS: z.enum(['none', 'bitbucket', 'github', 'gitlab']).optional(),
});
const responseOrganizationMetadata = z.looseObject({
	accountCount: numeric.nullish(),
	aiEnablement: z.string().nullish(),
	auditLogsEnabled: z.boolean().nullish(),
	backingOrgLogin: z.string().nullish(),
	created: z.string().nullish(),
	defaultAccountPermission: numeric.nullish(),
	defaultDeploymentRoleId: z.string().nullish(),
	defaultEnvironmentPermission: z.string().nullish(),
	defaultRoleId: z.string().nullish(),
	defaultStackPermission: numeric.nullish(),
	environmentCount: numeric.nullish(),
	features: jsonObject.nullish(),
	id: z.string().nullish(),
	insightsBillingAccepted: z.boolean().nullish(),
	insightsTrialEnd: numeric.nullish(),
	insightsTrialUsingPolicy: z.boolean().nullish(),
	kind: z.string().nullish(),
	locked: z.string().nullish(),
	maxAdmins: numeric.nullish(),
	maxBillingManagers: numeric.nullish(),
	maxMembers: numeric.nullish(),
	maxStacks: numeric.nullish(),
	memberCount: numeric.nullish(),
	membersCanCreateAccounts: z.boolean().nullish(),
	membersCanCreateStacks: z.boolean().nullish(),
	membersCanCreateTeams: z.boolean().nullish(),
	membersCanDeleteStacks: z.boolean().nullish(),
	membersCanTransferStacks: z.boolean().nullish(),
	naturalLanguageSearchDisabled: z.boolean().nullish(),
	neoAgentDisabled: z.boolean().nullish(),
	neoApprovalMode: z.string().nullish(),
	neoCLIExplanationsDisabled: z.boolean().nullish(),
	neoEnabled: z.boolean().nullish(),
	neoTaskSharingMode: z.string().nullish(),
	pastDueSince: z.string().nullish(),
	permissionMode: z.string().nullish(),
	preferredVCS: z.string().nullish(),
	product: z.string().nullish(),
	retrialAnnouncedEndDate: z.string().nullish(),
	retrialExpiration: z.string().nullish(),
	retrialProduct: z.string().nullish(),
	stackCount: numeric.nullish(),
	subscriptionCancelAtPeriodEnd: z.boolean().nullish(),
	subscriptionPeriodEnd: z.string().nullish(),
	subscriptionStatus: z.string().nullish(),
	subscriptionTrialEnd: numeric.nullish(),
	userRole: z.string().nullish(),
	webhooksEnabled: z.boolean().nullish(),
});
const requestCreateOrgAgentPoolRequest = z.looseObject({
	description: z.string(),
	name: z.string(),
});
const responseCreateAccessTokenResponse = z.looseObject({
	id: z.string().nullish(),
});
const responsePatchOrgAgentPoolResponse = z.looseObject({
	description: z.string().nullish(),
	name: z.string().nullish(),
});
const requestEntityInstance = z.looseObject({
	context: jsonObject,
	id: z.string(),
});
const responseEntityAssignmentsResponse = z.looseObject({
	assignments: z.array(jsonObject).nullish(),
	availablePermissionSets: z.array(jsonObject).nullish(),
});
const requestUpdateEntityAssignmentRequest = z.looseObject({
	context: jsonObject,
	id: z.string(),
	permissionSetId: z.string().optional(),
	userId: z.string(),
});
const responseUpdateEntityAssignmentResponse = z.looseObject({
	assignment: jsonObject.nullish(),
});
const responseResponseAuditLogs = z.looseObject({
	auditLogEvents: z.array(jsonObject).nullish(),
	continuationToken: z.string().nullish(),
});
const responseListAuditLogEventTypesResponse = z.looseObject({
	eventTypes: z.array(jsonObject).nullish(),
});
const responseAuthPolicy = z.looseObject({
	created: z.string().nullish(),
	id: z.string().nullish(),
	modified: z.string().nullish(),
	policies: z.array(jsonObject).nullish(),
	version: numeric.nullish(),
});
const requestAuthPolicyUpdateRequest = z.looseObject({
	policies: z.array(jsonObject),
});
const responseStartOrganizationTrialResponse = z.looseObject({
	product: z.string().nullish(),
	trialEnd: z.string().nullish(),
});
const requestTransferAllStacksRequest = z.looseObject({
	fromOrg: z.string(),
	toOrg: z.string(),
});
const requestCustomerManagedKeyInput = z.looseObject({
	awsKms: jsonObject.optional(),
	keyType: z.enum(['aws_kms', 'service']),
	name: z.string(),
});
const responseCustomerManagedKey = z.looseObject({
	awsKms: jsonObject.nullish(),
	id: z.string().nullish(),
	keyType: z.string().nullish(),
	name: z.string().nullish(),
	state: z.string().nullish(),
});
const requestDisableCustomerManagedKeyRequest = z.looseObject({
	destID: z.string(),
});
const requestCreateCoherenceWindowSubgroupRequest = z.looseObject({
	size: z.number().int().min(1).max(65535),
});
const responseCreateCoherenceWindowSubgroupResponse = z.looseObject({
	id: z.string().nullish(),
});
const responseGetResourceCountSummaryResponse = z.looseObject({
	summary: z.array(jsonObject).nullish(),
	tagKeys: z.array(z.string()).nullish(),
});
const requestBatchCreateOrganizationInviteRequest = z.looseObject({
	invites: z.array(jsonObject),
	token: z.string().optional(),
});
const responseBatchCreateOrganizationInviteResponse = z.looseObject({
	failedInvites: z.array(jsonObject).nullish(),
	sentInvites: z.array(jsonObject).nullish(),
});
const requestCreateOrganizationInviteRequest = z.looseObject({
	email: z.string().optional(),
	role: z.enum([
		'member',
		'admin',
		'billing-manager',
		'reader',
		'builder',
		'maintainer',
	]),
	roleId: z.string().optional(),
});
const responseCreateOrganizationInviteResponse = z.looseObject({
	acceptInviteUrl: z.string().nullish(),
	id: z.string().nullish(),
});
const requestResendOrganizationInviteRequest = z.looseObject({
	token: z.string().optional(),
});
const requestUpdateOrganizationMemberRequest = z.looseObject({
	fgaRoleId: z.string().optional(),
	name: z.string().optional(),
	role: z
		.enum([
			'none',
			'member',
			'admin',
			'potential-member',
			'stack-collaborator',
			'billing-manager',
			'reader',
			'builder',
			'maintainer',
		])
		.optional(),
});
const requestAddOrganizationMemberRequest = z.looseObject({
	role: z.enum([
		'none',
		'member',
		'admin',
		'potential-member',
		'stack-collaborator',
		'billing-manager',
		'reader',
		'builder',
		'maintainer',
	]),
});
const responseOrganizationMember = z.looseObject({
	created: z.string().nullish(),
	fgaRole: jsonObject.nullish(),
	followsDefaultRole: z.boolean().nullish(),
	knownToPulumi: z.boolean().nullish(),
	links: jsonObject.nullish(),
	role: z.string().nullish(),
	suspended: z.boolean().nullish(),
	teams: z.array(z.string()).nullish(),
	user: jsonObject.nullish(),
	virtualAdmin: z.boolean().nullish(),
});
const responseOrgNeoTokenBudget = z.looseObject({
	baseAllowanceCents: numeric.nullish(),
	consumedCents: numeric.nullish(),
	effectiveAllowanceCents: numeric.nullish(),
	exhausted: z.boolean().nullish(),
	windowEnd: numeric.nullish(),
	windowKind: z.string().nullish(),
});
const responseNeoUsageCap = z.looseObject({
	capCents: numeric.nullish(),
	notificationsEnabled: z.boolean().nullish(),
	updatedAt: z.string().nullish(),
});
const requestUpdateNeoUsageCapRequest = z.looseObject({
	capCents: z.number().int(),
	notificationsEnabled: z.boolean().optional(),
});
const responseListNotificationDestinationsResponse = z.looseObject({
	destinations: z.array(jsonObject).nullish(),
});
const responseListOidcIssuersResponse = z.looseObject({
	oidcIssuers: z.array(jsonObject).nullish(),
});
const requestOidcIssuerRegistrationRequest = z.looseObject({
	jwks: jsonObject.optional(),
	maxExpiration: z.number().int().min(1).max(90000).optional(),
	name: z.string(),
	thumbprints: z.array(z.string()).optional(),
	url: z.string(),
});
const responseOidcIssuerRegistrationResponse = z.looseObject({
	created: z.string().nullish(),
	id: z.string().nullish(),
	issuer: z.string().nullish(),
	jwks: jsonObject.nullish(),
	lastUsed: z.string().nullish(),
	maxExpiration: numeric.nullish(),
	modified: z.string().nullish(),
	name: z.string().nullish(),
	thumbprints: z.array(z.string()).nullish(),
	url: z.string().nullish(),
});
const requestOidcIssuerUpdateRequest = z.looseObject({
	jwks: jsonObject.optional(),
	maxExpiration: z.number().int().min(1).max(90000).optional(),
	name: z.string().optional(),
	thumbprints: z.array(z.string()).optional(),
});
const responseListPolicyExceptionsResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	exceptions: z.array(jsonObject).nullish(),
});
const requestCreatePolicyExceptionRequest = z.looseObject({
	expiresInSeconds: z.number().int().optional(),
	match: z.array(jsonObject),
	policyPack: z.string(),
	reason: z.string(),
});
const responsePolicyException = z.looseObject({
	changeRequestId: z.string().nullish(),
	createdAt: z.string().nullish(),
	createdBy: jsonObject.nullish(),
	expiresAt: z.string().nullish(),
	id: z.string().nullish(),
	match: z.array(jsonObject).nullish(),
	policyPack: z.string().nullish(),
	reason: z.string().nullish(),
	removedAt: z.string().nullish(),
	removedBy: jsonObject.nullish(),
	status: z.string().nullish(),
});
const requestAngularGridGetRowsRequest = z.looseObject({
	endRow: z.number().int().optional(),
	filterModel: jsonObject,
	groupKeys: z.array(z.string()),
	rowGroupCols: z.array(jsonObject),
	sortModel: z.array(jsonObject),
	startRow: z.number().int().optional(),
	valueCols: z.array(jsonObject),
});
const responseListPolicyIssuesResponse = z.looseObject({
	groupData: z.array(jsonObject).nullish(),
	policyIssues: z.array(jsonObject).nullish(),
	rowCount: numeric.nullish(),
});
const requestGetPolicyComplianceResultsRequest = z.looseObject({
	continuationToken: z.string().optional(),
	entity: z.enum(['stack', 'account', 'severity']),
	size: z.number().int().optional(),
});
const responseGetPolicyComplianceResultsResponse = z.looseObject({
	columns: z.array(z.string()).nullish(),
	continuationToken: z.string().nullish(),
	rows: z.array(jsonObject).nullish(),
});
const requestPolicyIssueFiltersRequest = z.looseObject({
	field: z.string(),
	filterModel: jsonObject.optional(),
});
const responsePolicyIssueFiltersResponse = z.looseObject({
	field: z.string().nullish(),
	values: z.array(jsonObject).nullish(),
});
const responsePolicyResultsMetadata = z.looseObject({
	policyTotalCount: numeric.nullish(),
	policyWithIssuesCount: numeric.nullish(),
	resourcesTotalCount: numeric.nullish(),
	resourcesWithIssuesCount: numeric.nullish(),
});
const responseListPoliciesComplianceResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	policies: z.array(jsonObject).nullish(),
	totalCount: numeric.nullish(),
});
const responseGetPolicyIssueResponse = z.looseObject({
	policy: jsonObject.nullish(),
	policyIssue: jsonObject.nullish(),
	policyPack: jsonObject.nullish(),
});
const requestUpdatePolicyIssueRequest = z.looseObject({
	assignedTo: z.string().optional(),
	priority: z.enum(['p0', 'p1', 'p2', 'p3', 'p4']).optional(),
	status: z
		.enum(['open', 'in_progress', 'by_design', 'fixed', 'ignored'])
		.optional(),
});
const requestNewPolicyGroupRequest = z.looseObject({
	accountMatchRule: jsonObject.optional(),
	agentPoolId: z.string().optional(),
	entityType: z.enum(['stacks', 'accounts']).optional(),
	mode: z.enum(['audit', 'preventative']).optional(),
	name: z.string(),
	stackMatchRule: jsonObject.optional(),
});
const requestPreviewAccountMatchRuleRequest = z.looseObject({
	accountMatchRule: jsonObject,
	search: z.string().optional(),
});
const responsePreviewAccountMatchRuleResponse = z.looseObject({
	accounts: z.array(jsonObject).nullish(),
	continuationToken: z.string().nullish(),
	matchedCount: numeric.nullish(),
	totalCount: numeric.nullish(),
});
const requestPreviewStackMatchRuleRequest = z.looseObject({
	search: z.string().optional(),
	stackMatchRule: jsonObject,
});
const responsePreviewStackMatchRuleResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	matchedCount: numeric.nullish(),
	stacks: z.array(jsonObject).nullish(),
	totalCount: numeric.nullish(),
});
const requestUpdatePolicyGroupRequest = z.looseObject({
	addInsightsAccount: jsonObject.optional(),
	addPolicyPack: jsonObject.optional(),
	addStack: jsonObject.optional(),
	newName: z.string().optional(),
	removeInsightsAccount: jsonObject.optional(),
	removePolicyPack: jsonObject.optional(),
	removeStack: jsonObject.optional(),
	accountMatchRule: jsonObject.optional(),
	agentPoolId: z.string().optional(),
	removeAccountMatchRule: z.boolean().optional(),
	removeStackMatchRule: z.boolean().optional(),
	stackMatchRule: jsonObject.optional(),
});
const requestAppCreatePolicyPackRequest = z.looseObject({
	description: z.string().optional(),
	displayName: z.string(),
	metadata: jsonObject.optional(),
	name: z.string(),
	policies: z.array(jsonObject),
	provider: z.string().optional(),
	readme: z.string().optional(),
	repository: z.string().optional(),
	runtime: z.string().optional(),
	tags: z.array(z.string()).optional(),
	versionTag: z.string().optional(),
});
const responseAppCreatePolicyPackResponse = z.looseObject({
	requiredHeaders: jsonObject.nullish(),
	uploadURI: z.string().nullish(),
	version: numeric.nullish(),
});
const responseAppGetPolicyPackConfigSchemaResponse = z.looseObject({
	configSchema: jsonObject.nullish(),
});
const responseGetRegistryPolicyPackVersionResponse = z.looseObject({
	policies: z.array(jsonObject).nullish(),
	policyPack: jsonObject.nullish(),
});
const responseListDeletedStacksResponse = z.looseObject({
	deletedStacks: z.array(jsonObject).nullish(),
});
const requestRestoreDeletedStackRequest = z.looseObject({
	stackName: z.string(),
});
const requestPermissionDescriptorBase = z.looseObject({
	description: z.string().optional(),
	details: jsonObject.optional(),
	name: z.string().optional(),
	resourceType: z.string().optional(),
	uxPurpose: z
		.enum([
			'role',
			'role_private',
			'role_user_private',
			'role_temporary',
			'policy',
			'set',
		])
		.optional(),
});
const responsePermissionDescriptorRecord = z.looseObject({
	description: z.string().nullish(),
	details: jsonObject.nullish(),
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
const requestUpdateRoleRequest = z.looseObject({
	description: z.string().optional(),
	details: jsonObject.optional(),
	name: z.string().optional(),
});
const responseSAMLOrganization = z.looseObject({
	entityId: z.string().nullish(),
	idpSsoDescriptor: z.string().nullish(),
	nameIdFormat: z.string().nullish(),
	organization: jsonObject.nullish(),
	ssoUrl: z.string().nullish(),
	validUntil: z.string().nullish(),
	validationError: z.string().nullish(),
});
const requestUpdateSAMLOrganizationRequest = z.looseObject({
	newIdpSsoDescriptor: z.string().optional(),
});
const responseListSAMLOrganizationAdminsResponse = z.looseObject({
	samlAdmins: z.array(jsonObject).nullish(),
});
const responseResourceSearchResult = z.looseObject({
	aggregations: jsonObject.nullish(),
	pagination: jsonObject.nullish(),
	resources: z.array(jsonObject).nullish(),
	total: numeric.nullish(),
});
const responseGetNaturalLanguageQueryResponse = z.looseObject({
	query: z.string().nullish(),
});
const requestCreateServicePrincipalRequest = z.looseObject({
	name: z.string(),
	roleIds: z.array(z.string()).optional(),
});
const responseListServicePrincipalRolesResponse = z.looseObject({
	roles: z.array(jsonObject).nullish(),
});
const requestUpdateServicePrincipalRolesRequest = z.looseObject({
	roleIds: z.array(z.string()),
});
const requestCreateServiceRequest = z.looseObject({
	description: z.string(),
	items: z.array(jsonObject),
	name: z.string(),
	ownerName: z.string(),
	ownerType: z.enum(['team', 'user']),
	properties: z.array(jsonObject),
});
const responseService = z.looseObject({
	created: z.string().nullish(),
	description: z.string().nullish(),
	itemCountSummary: jsonObject.nullish(),
	members: z.array(jsonObject).nullish(),
	name: z.string().nullish(),
	organizationName: z.string().nullish(),
	owner: jsonObject.nullish(),
	properties: z.array(jsonObject).nullish(),
});
const requestUpdateServiceMetadataRequest = z.looseObject({
	description: z.string().optional(),
	name: z.string().optional(),
	properties: z.array(jsonObject).optional(),
});
const requestAddServiceItemsRequest = z.looseObject({
	items: z.array(jsonObject),
});
const requestCreateGitHubTeamRequest = z.looseObject({
	githubTeamID: z.number().int(),
});
const responseTeam = z.looseObject({
	accounts: z.array(jsonObject).nullish(),
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	environments: z.array(jsonObject).nullish(),
	everyone: z.boolean().nullish(),
	kind: z.string().nullish(),
	listMembersError: z.string().nullish(),
	members: z.array(jsonObject).nullish(),
	name: z.string().nullish(),
	roleIds: z.array(z.string()).nullish(),
	stacks: z.array(jsonObject).nullish(),
	userRole: z.string().nullish(),
});
const requestCreatePulumiTeamRequest = z.looseObject({
	description: z.string(),
	displayName: z.string(),
	name: z.string(),
});
const requestUpdateTeamRequest = z.looseObject({
	addEnvironmentPermission: jsonObject.optional(),
	addStackPermission: jsonObject.optional(),
	editEnvironmentPermission: jsonObject.optional(),
	editStackPermission: jsonObject.optional(),
	member: z.string().optional(),
	memberAction: z.enum(['add', 'remove', 'promote', 'demote']).optional(),
	newDescription: z.string().optional(),
	newDisplayName: z.string().optional(),
	removeEnvironment: jsonObject.optional(),
	removeStack: jsonObject.optional(),
});
const requestUpsertOrgTemplateSourceRequest = z.looseObject({
	destination: jsonObject.optional(),
	destinationURL: z.string().optional(),
	name: z.string(),
	sourceURL: z.string(),
});
const responseTemplateSource = z.looseObject({
	destination: jsonObject.nullish(),
	destinationURL: z.string().nullish(),
	error: z.string().nullish(),
	id: z.string().nullish(),
	isValid: z.boolean().nullish(),
	name: z.string().nullish(),
	sourceURL: z.string().nullish(),
});
const responseAppBatchDecryptResponse = z.looseObject({
	plaintexts: jsonObject.nullish(),
});
const requestStartPackagePublishRequest = z.looseObject({
	publishedAt: z.string().optional(),
	version: z.string(),
});
const responseStartPackagePublishResponse = z.looseObject({
	operationID: z.string().nullish(),
	uploadURLs: jsonObject.nullish(),
});
const responsePackageMetadata = z.looseObject({
	category: z.string().nullish(),
	createdAt: z.string().nullish(),
	description: z.string().nullish(),
	isFeatured: z.boolean().nullish(),
	logoUrl: z.string().nullish(),
	name: z.string().nullish(),
	packageConversion: jsonObject.nullish(),
	packageStatus: z.string().nullish(),
	packageTypes: z.array(z.string()).nullish(),
	parameterization: jsonObject.nullish(),
	pluginDownloadURL: z.string().nullish(),
	publisher: z.string().nullish(),
	publisherDisplayName: z.string().nullish(),
	readmeURL: z.string().nullish(),
	repoUrl: z.string().nullish(),
	schemaURL: z.string().nullish(),
	source: z.string().nullish(),
	title: z.string().nullish(),
	usageStats: jsonObject.nullish(),
	version: z.string().nullish(),
	visibility: z.string().nullish(),
});
const requestPublishPackageVersionCompleteRequest = z.looseObject({
	operationID: z.string(),
});
const responseGetPackageDocsResponse = z.looseObject({
	constructorSyntax: z.array(jsonObject).nullish(),
	description: z.array(jsonObject).nullish(),
	inputs: z.array(jsonObject).nullish(),
	kind: z.string().nullish(),
	language: z.string().nullish(),
	name: jsonObject.nullish(),
	navUrl: z.string().nullish(),
	outputs: z.array(jsonObject).nullish(),
	supportingTypes: z.array(jsonObject).nullish(),
	version: z.string().nullish(),
});
const responseGetPackageExamplesResponse = z.looseObject({
	examples: z.array(jsonObject).nullish(),
	language: z.string().nullish(),
	navUrl: z.string().nullish(),
	totalCount: numeric.nullish(),
	version: z.string().nullish(),
});
const responseGetPackageInstallationResponse = z.looseObject({
	content: z.array(jsonObject).nullish(),
	language: z.string().nullish(),
	navUrl: z.string().nullish(),
	os: z.string().nullish(),
	version: z.string().nullish(),
});
const responseGetPackageNavResponse = z.looseObject({
	description: z.string().nullish(),
	docsUrlTemplate: z.string().nullish(),
	installationUrl: z.string().nullish(),
	language: z.string().nullish(),
	modules: z.array(jsonObject).nullish(),
	modulesTotal: numeric.nullish(),
	name: z.string().nullish(),
	packageVersionUrl: z.string().nullish(),
	publisher: z.string().nullish(),
	readmeUrl: z.string().nullish(),
	source: z.string().nullish(),
	title: z.string().nullish(),
	version: z.string().nullish(),
});
const responseGetPackageReadmeResponse = z.looseObject({
	content: z.array(jsonObject).nullish(),
	language: z.string().nullish(),
	navUrl: z.string().nullish(),
	os: z.string().nullish(),
	version: z.string().nullish(),
});
const requestListPolicyPacksRequest = z.looseObject({
	access: z.enum(['added', 'available', 'enabled', 'private']).optional(),
	ids: z.array(z.string()).optional(),
	orgLogin: z.string().optional(),
});
const responseListPolicyPacksResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	policyPacks: z.array(jsonObject).nullish(),
});
const responseListTemplateVersionsResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	templates: z.array(jsonObject).nullish(),
});
const requestStartTemplatePublishRequest = z.looseObject({
	version: z.string(),
});
const responseStartTemplatePublishResponse = z.looseObject({
	operationID: z.string().nullish(),
	uploadURLs: jsonObject.nullish(),
});
const responseGetTemplateResponse = z.looseObject({
	config: jsonObject.nullish(),
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	downloadURL: z.string().nullish(),
	language: z.string().nullish(),
	metadata: jsonObject.nullish(),
	name: z.string().nullish(),
	publisher: z.string().nullish(),
	readmeURL: z.string().nullish(),
	repoSlug: z.string().nullish(),
	runtime: jsonObject.nullish(),
	source: z.string().nullish(),
	updatedAt: z.string().nullish(),
	url: z.string().nullish(),
	visibility: z.string().nullish(),
});
const requestPublishTemplateVersionCompleteRequest = z.looseObject({
	operationID: z.string(),
});
const responseGetTemplateReadmeResponse = z.looseObject({
	content: z.array(jsonObject).nullish(),
	language: z.string().nullish(),
	os: z.string().nullish(),
	version: z.string().nullish(),
});
const responseListTerraformModuleVersionsResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	versions: z.array(jsonObject).nullish(),
});
const responseGetTerraformModuleResponse = z.looseObject({
	terraformSourceAddress: z.string().nullish(),
});
const requestAppCreateStackRequest = z.looseObject({
	config: jsonObject.optional(),
	createManagedEnvironment: z.boolean().optional(),
	stackName: z.string(),
	state: jsonObject.optional(),
	tags: jsonObject.optional(),
	teams: z.array(z.string()).optional(),
});
const responseAppCreateStackResponse = z.looseObject({
	managedEnvironment: z.string().nullish(),
	messages: z.array(jsonObject).nullish(),
});
const requestAppBatchDecryptRequest = z.looseObject({
	ciphertexts: z.array(z.array(z.string())),
});
const requestAppBatchEncryptRequest = z.looseObject({
	plaintexts: z.array(z.array(z.string())),
});
const responseAppBatchEncryptResponse = z.looseObject({
	ciphertexts: z.array(z.array(z.string())).nullish(),
});
const requestAppBeginUpdateRequest = z.looseObject({
	journalVersion: z.number().int().optional(),
	program: jsonObject,
	tags: jsonObject.optional(),
	updateKind: z.enum([
		'update',
		'preview',
		'refresh',
		'rename',
		'destroy',
		'import',
		'resource-import',
		'Pupdate',
		'Prefresh',
		'Pdestroy',
		'Pimport',
		'Prename',
	]),
});
const responseAppBeginUpdateResponse = z.looseObject({
	aiSettings: jsonObject.nullish(),
	deployment: jsonObject.nullish(),
	journalVersion: numeric.nullish(),
	messages: z.array(jsonObject).nullish(),
	requiredPolicies: z.array(jsonObject).nullish(),
	stack: jsonObject.nullish(),
	updateID: z.string().nullish(),
	version: numeric.nullish(),
});
const requestCreateScheduledDriftDeploymentRequest = z.looseObject({
	autoRemediate: z.boolean().optional(),
	scheduleCron: z.string().optional(),
});
const requestCreateScheduledDeploymentRequest = z.looseObject({
	request: jsonObject.optional(),
	scheduleCron: z.string().optional(),
	scheduleOnce: z.string().optional(),
});
const requestCreateScheduledTTLDeploymentRequest = z.looseObject({
	deleteAfterDestroy: z.boolean().optional(),
	timestamp: z.string().optional(),
});
const requestAppUpdateProgramRequest = z.looseObject({
	coherenceWindow: z.string().optional(),
	config: jsonObject,
	description: z.string(),
	environment: jsonObject.optional(),
	main: z.string(),
	metadata: jsonObject,
	name: z.string(),
	options: jsonObject,
	runtime: z.string(),
});
const responseAppUpdateProgramResponse = z.looseObject({
	aiSettings: jsonObject.nullish(),
	messages: z.array(jsonObject).nullish(),
	requiredPolicies: z.array(jsonObject).nullish(),
	updateID: z.string().nullish(),
});
const requestAppStartUpdateRequest = z.looseObject({
	journalVersion: z.number().int().optional(),
	tags: jsonObject.optional(),
});
const responseAppStartUpdateResponse = z.looseObject({
	journalVersion: numeric.nullish(),
	version: numeric.nullish(),
});
const requestAppCompleteUpdateRequest = z.looseObject({
	outputs: jsonObject.optional(),
	secretsProviders: jsonObject.optional(),
	status: z.enum([
		'not started',
		'requested',
		'running',
		'failed',
		'succeeded',
		'cancelled',
		'awaiting',
	]),
});
const requestAppJournalEntries = z.looseObject({
	entries: z.array(jsonObject).optional(),
});
const requestAppAppendUpdateLogEntryRequest = z.looseObject({
	fields: jsonObject,
	kind: z.string(),
});
const requestAppStackRenameRequest = z.looseObject({
	newName: z.string(),
	newProject: z.string(),
});
const responseAppImportStackResponse = z.looseObject({
	updateId: z.string().nullish(),
	warnings: z.array(z.string()).nullish(),
});
const requestStackTag = z.looseObject({
	name: z.enum([
		'pulumi:project',
		'pulumi:runtime',
		'pulumi:description',
		'pulumi:template',
		'vcs:owner',
		'vcs:repo',
		'vcs:kind',
		'vcs:root',
	]),
	value: z.string(),
});
const requestTransferStackRequest = z.looseObject({
	fromOrg: z.string().optional(),
	projectName: z.string().optional(),
	stackName: z.string().optional(),
	toOrg: z.string(),
});
const requestGetStarterWorkflowRequest = z.looseObject({
	ciSystem: z.string(),
	enablePathFilters: z.boolean(),
	workingDirectory: z.string(),
});
const responseGetStackStarterWorkflowResponse = z.looseObject({
	content: z.string().nullish(),
});
const responseListGitHubOrganizationTeamsResponse = z.looseObject({
	teams: z.array(jsonObject).nullish(),
});
const responseAppGetDefaultOrganizationResponse = z.looseObject({
	GitHubLogin: z.string().nullish(),
	Messages: z.array(jsonObject).nullish(),
});
const responseGetPendingEmailVerificationResponse = z.looseObject({
	email: z.string().nullish(),
});
const responseListOrganizationInvitesResponse = z.looseObject({
	emailRequired: z.boolean().nullish(),
	invites: z.array(jsonObject).nullish(),
});
const responseUser = z.looseObject({
	avatarUrl: z.string().nullish(),
	email: z.string().nullish(),
	githubLogin: z.string().nullish(),
	hasMFA: z.boolean().nullish(),
	id: z.string().nullish(),
	identities: z.array(z.string()).nullish(),
	isAgent: z.boolean().nullish(),
	isManagedByMultiOrg: z.boolean().nullish(),
	isOrgManaged: z.boolean().nullish(),
	name: z.string().nullish(),
	organizations: z.array(jsonObject).nullish(),
	potentialOrganizations: z.array(jsonObject).nullish(),
	registryAdmin: z.boolean().nullish(),
	siteAdmin: z.boolean().nullish(),
});
const responseListGitHubOrganizationsResponse = z.looseObject({
	organizations: z.array(jsonObject).nullish(),
});
const responseListAgentAutomationsV2Response = z.looseObject({
	automations: z.array(jsonObject).nullish(),
	continuationToken: z.string().nullish(),
});
const requestCreateAgentAutomationV2Request = z.looseObject({
	kind: z.string(),
	name: z.string(),
	notificationTargets: z.array(jsonObject).optional(),
	task: jsonObject,
});
const responseAgentAutomationV2 = z.looseObject({
	asyncTriggerType: z.string().nullish(),
	id: z.string().nullish(),
	kind: z.string().nullish(),
	lastExecuted: z.string().nullish(),
	lastRunStatus: z.string().nullish(),
	name: z.string().nullish(),
	nextExecution: z.string().nullish(),
	notificationTargets: z.array(jsonObject).nullish(),
	paused: z.boolean().nullish(),
	scheduleCron: z.string().nullish(),
	task: jsonObject.nullish(),
	trigger: jsonObject.nullish(),
});
const requestUpdateAgentAutomationPausedRequest = z.looseObject({
	paused: z.boolean(),
});
const responseListAgentTasksResponse = z.looseObject({
	continuationToken: z.string().nullish(),
	tasks: z.array(jsonObject).nullish(),
});
const responseAgentAutomationV2TriggerSecretResponse = z.looseObject({
	automation: jsonObject.nullish(),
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
		backing: z.union([z.string(), z.array(z.string())]).optional(),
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
	'capabilities.capabilities': z.strictObject({}),
	'changeGates.listGates': z.strictObject({
		orgName: z.string().min(1),
		entityType: z.string().optional(),
		qualifiedName: z.string().optional(),
	}),
	'changeGates.createGate': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateChangeGateRequest,
	}),
	'changeGates.deleteGate': z.strictObject({
		orgName: z.string().min(1),
		gateID: z.string().min(1),
	}),
	'changeGates.readGate': z.strictObject({
		orgName: z.string().min(1),
		gateID: z.string().min(1),
	}),
	'changeGates.updateGate': z.strictObject({
		orgName: z.string().min(1),
		gateID: z.string().min(1),
		body: requestUpdateChangeGateRequest,
	}),
	'changeRequests.update': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.string().min(1),
		body: requestUpdateChangeRequestRequest,
	}),
	'changeRequests.apply': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.string().min(1),
	}),
	'changeRequests.unapprove': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.string().min(1),
		body: requestUnapproveChangeRequestRequest,
	}),
	'changeRequests.approve': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.string().min(1),
		body: requestApproveChangeRequestRequest,
	}),
	'changeRequests.close': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.string().min(1),
		body: requestCloseChangeRequestRequest,
	}),
	'changeRequests.addComment': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.string().min(1),
		body: requestAddChangeRequestCommentRequest,
	}),
	'changeRequests.submit': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.string().min(1),
		body: requestSubmitChangeRequestRequest,
	}),
	'deployments.getDeploymentsStatus': z.strictObject({
		deploymentId: z.string().min(1),
	}),
	'esc.aWSSetup': z.strictObject({
		orgName: z.string().min(1),
		body: requestAWSSetupRequest,
	}),
	'esc.aWSSSOListAccounts': z.strictObject({
		orgName: z.string().min(1),
		region: z.string().optional(),
		sessionId: z.string().optional(),
	}),
	'esc.aWSSSOInitiate': z.strictObject({
		orgName: z.string().min(1),
		body: requestAWSSSOInitiateRequest,
	}),
	'esc.aWSSSOSetup': z.strictObject({
		orgName: z.string().min(1),
		body: requestAWSSSOSetupRequest,
	}),
	'esc.azureListAccounts': z.strictObject({
		orgName: z.string().min(1),
		armSessionId: z.string().optional(),
	}),
	'esc.azureSetup': z.strictObject({
		orgName: z.string().min(1),
		body: requestAzureSetupRequest,
	}),
	'esc.completeOAuth': z.strictObject({
		orgName: z.string().min(1),
		body: requestCompleteOAuthRequest,
	}),
	'esc.gCPListAccounts': z.strictObject({
		orgName: z.string().min(1),
		gcpOrganizationId: z.string().optional(),
		oauthSessionId: z.string().optional(),
	}),
	'esc.gCPSetup': z.strictObject({
		orgName: z.string().min(1),
		body: requestGCPSetupRequest,
	}),
	'esc.initiateOAuth': z.strictObject({
		orgName: z.string().min(1),
		body: requestInitiateOAuthRequest,
	}),
	'esc.getContextSchema': z.strictObject({}),
	'esc.listEnvironmentsEsc': z.strictObject({
		continuationToken: z.string().optional(),
		includeReferrerMetadata: z.boolean().optional(),
		maxResults: z.number().int().optional(),
		organization: z.string().optional(),
	}),
	'esc.listOrgEnvironmentsEsc': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().optional(),
		includeReferrerMetadata: z.boolean().optional(),
		maxResults: z.number().int().optional(),
		roleID: z.string().optional(),
	}),
	'esc.createEnvironmentEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateEnvironmentRequest,
	}),
	'esc.restoreEnvironment': z.strictObject({
		orgName: z.string().min(1),
		body: requestRestoreEnvironmentRequest,
	}),
	'esc.listAllEnvironmentTagsEsc': z.strictObject({
		orgName: z.string().min(1),
	}),
	'esc.deleteEnvironmentEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
	}),
	'esc.checkEnvironmentEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
	}),
	'esc.cloneEnvironment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		body: requestCloneEnvironmentRequest,
	}),
	'esc.createEnvironmentDraft': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
	}),
	'esc.updateEnvironmentDraft': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		changeRequestID: z.string().min(1),
	}),
	'esc.createWebhookEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		body: requestWebhook,
	}),
	'esc.deleteWebhookEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'esc.updateWebhookEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		hookName: z.string().min(1),
		body: requestWebhook,
	}),
	'esc.redeliverWebhookEventEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		hookName: z.string().min(1),
		event: z.string().min(1),
	}),
	'esc.pingWebhookEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'esc.getEnvironmentMetadataEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
	}),
	'esc.reassignEnvironmentOwnership': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		body: requestUserInfo,
	}),
	'esc.createEnvironmentSchedule': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		body: requestCreateEnvironmentScheduleRequest,
	}),
	'esc.deleteEnvironmentSchedule': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		scheduleID: z.string().min(1),
	}),
	'esc.updateEnvironmentSchedule': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		scheduleID: z.string().min(1),
		body: requestCreateEnvironmentScheduleRequest,
	}),
	'esc.listEnvironmentScheduleHistory': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		scheduleID: z.string().min(1),
	}),
	'esc.pauseEnvironmentSchedule': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		scheduleID: z.string().min(1),
	}),
	'esc.resumeEnvironmentSchedule': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		scheduleID: z.string().min(1),
	}),
	'esc.listEnvironmentTagsEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		after: z.number().int().min(0).optional(),
		count: z.number().int().min(1).optional(),
	}),
	'esc.createEnvironmentTagEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		body: requestCreateEnvironmentTagRequest,
	}),
	'esc.deleteEnvironmentTagEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
	}),
	'esc.getEnvironmentTagEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
	}),
	'esc.updateEnvironmentTagEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
		body: requestUpdateEnvironmentTagRequest,
	}),
	'esc.listRevisionTagsEscEnvironmentsVersions': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		after: z.string().optional(),
		count: z.number().int().min(1).optional(),
	}),
	'esc.createRevisionTagEscEnvironmentsVersionsTags': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		body: requestCreateEnvironmentRevisionTagRequest,
	}),
	'esc.deleteRevisionTagEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
	}),
	'esc.readRevisionTagEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
	}),
	'esc.updateRevisionTagEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
		body: requestUpdateEnvironmentRevisionTagRequest,
	}),
	'esc.checkEnvironmentEscEnvironmentsVersions': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		version: z.string().min(1),
	}),
	'esc.retractEnvironmentRevisionEscEnvironments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		version: z.string().min(1),
		body: requestRetractEnvironmentRevisionRequest,
	}),
	'esc.listRevisionTagsEscEnvironmentsVersions2': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		version: z.string().min(1),
		after: z.string().optional(),
		count: z.number().int().min(1).optional(),
	}),
	'esc.listProvidersEsc': z.strictObject({ orgName: z.string().optional() }),
	'esc.getProviderSchemaEsc': z.strictObject({
		providerName: z.string().min(1),
	}),
	'esc.listRotators': z.strictObject({ orgName: z.string().optional() }),
	'esc.getRotatorSchema': z.strictObject({ rotatorName: z.string().min(1) }),
	'insights.getGraphQuerySchema': z.strictObject({}),
	'insights.graphQuery': z.strictObject({
		orgName: z.string().min(1),
		body: requestGraphQueryRequest,
	}),
	'orgs.updateOrganizationSettings': z.strictObject({
		orgName: z.string().min(1),
		body: requestUpdateOrganizationRequest,
	}),
	'agentPools.createOrgAgentPool': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateOrgAgentPoolRequest,
	}),
	'agentPools.deleteOrgAgentPool': z.strictObject({
		orgName: z.string().min(1),
		poolId: z.string().min(1),
		force: z.boolean().optional(),
	}),
	'agentPools.patchOrgAgentPool': z.strictObject({
		orgName: z.string().min(1),
		poolId: z.string().min(1),
		body: requestCreateOrgAgentPoolRequest,
	}),
	'assignments.listEntityAssignments': z.strictObject({
		orgName: z.string().min(1),
		body: requestEntityInstance,
	}),
	'assignments.updateEntityAssignment': z.strictObject({
		orgName: z.string().min(1),
		body: requestUpdateEntityAssignmentRequest,
	}),
	'auditlogs.listAuditLogEventsHandlerV1': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().optional(),
		endTime: z.number().int().optional(),
		eventFilter: z.string().optional(),
		format: z.string().optional(),
		startTime: z.number().int().optional(),
		userFilter: z.string().optional(),
	}),
	'auditlogs.listAuditLogEventTypes': z.strictObject({
		orgName: z.string().min(1),
	}),
	'auditlogs.getAuditLogsReaderKind': z.strictObject({
		orgName: z.string().min(1),
	}),
	'auditlogs.listAuditLogEventsHandlerV2': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().optional(),
		endTime: z.number().int().optional(),
		eventFilter: z.string().optional(),
		format: z.string().optional(),
		startTime: z.number().int().optional(),
		userFilter: z.string().optional(),
	}),
	'auth.getAuthPolicy': z.strictObject({
		orgName: z.string().min(1),
		issuerId: z.string().min(1),
	}),
	'auth.updateAuthPolicy': z.strictObject({
		orgName: z.string().min(1),
		policyId: z.string().min(1),
		body: requestAuthPolicyUpdateRequest,
	}),
	'billing.startOrganizationTrial': z.strictObject({
		orgName: z.string().min(1),
	}),
	'bulkTransfer.transferAllStacks': z.strictObject({
		orgName: z.string().min(1),
		body: requestTransferAllStacksRequest,
	}),
	'cmk.listOrganizationKeys': z.strictObject({ orgName: z.string().min(1) }),
	'cmk.createOrganizationKey': z.strictObject({
		orgName: z.string().min(1),
		body: requestCustomerManagedKeyInput,
	}),
	'cmk.disableAllOrganizationKeys': z.strictObject({
		orgName: z.string().min(1),
	}),
	'cmk.listOrganizationKeyMigrations': z.strictObject({
		orgName: z.string().min(1),
	}),
	'cmk.retryOrganizationKeyMigrations': z.strictObject({
		orgName: z.string().min(1),
	}),
	'cmk.setDefaultOrganizationKey': z.strictObject({
		orgName: z.string().min(1),
		keyID: z.string().min(1),
	}),
	'cmk.disableOrganizationKey': z.strictObject({
		orgName: z.string().min(1),
		keyID: z.string().min(1),
		body: requestDisableCustomerManagedKeyRequest,
	}),
	'coherenceWindows.createCoherenceWindowSubgroup': z.strictObject({
		orgName: z.string().min(1),
		windowID: z.string().min(1),
		body: requestCreateCoherenceWindowSubgroupRequest,
	}),
	'coherenceWindows.closeCoherenceWindowSubgroup': z.strictObject({
		orgName: z.string().min(1),
		windowID: z.string().min(1),
		subgroupID: z.string().min(1),
	}),
	'deployments.pauseOrgDeployments': z.strictObject({
		orgName: z.string().min(1),
	}),
	'deployments.resumeOrgDeployments': z.strictObject({
		orgName: z.string().min(1),
	}),
	'hooks.listOrganizationWebhooks': z.strictObject({
		orgName: z.string().min(1),
	}),
	'hooks.createOrganizationWebhook': z.strictObject({
		orgName: z.string().min(1),
		body: requestWebhook,
	}),
	'hooks.deleteOrganizationWebhook': z.strictObject({
		orgName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'hooks.getOrganizationWebhook': z.strictObject({
		orgName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'hooks.updateOrganizationWebhook': z.strictObject({
		orgName: z.string().min(1),
		hookName: z.string().min(1),
		body: requestWebhook,
	}),
	'hooks.getOrganizationWebhookDeliveries': z.strictObject({
		orgName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'hooks.redeliverOrganizationWebhookEvent': z.strictObject({
		orgName: z.string().min(1),
		hookName: z.string().min(1),
		event: z.string().min(1),
	}),
	'hooks.pingOrganizationWebhook': z.strictObject({
		orgName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'insightsScans.getUsageSummaryInsightsScans': z.strictObject({
		orgName: z.string().min(1),
		granularity: z.enum(['yearly', 'monthly', 'weekly', 'daily', 'hourly']),
		lookbackDays: z.number().int().optional(),
		lookbackStart: z.number().int().optional(),
	}),
	'invites.batchCreateOrgInviteEmail': z.strictObject({
		orgName: z.string().min(1),
		body: requestBatchCreateOrganizationInviteRequest,
	}),
	'invites.createOrgInviteLink': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateOrganizationInviteRequest,
	}),
	'invites.cancelOrgInvite': z.strictObject({
		orgName: z.string().min(1),
		inviteID: z.string().min(1),
	}),
	'invites.acceptOrgInvite': z.strictObject({
		orgName: z.string().min(1),
		inviteID: z.string().min(1),
	}),
	'invites.resendOrgInvite': z.strictObject({
		orgName: z.string().min(1),
		inviteID: z.string().min(1),
		body: requestResendOrganizationInviteRequest,
	}),
	'members.deleteOrganizationMember': z.strictObject({
		orgName: z.string().min(1),
		userLogin: z.string().min(1),
	}),
	'members.updateOrganizationMember': z.strictObject({
		orgName: z.string().min(1),
		userLogin: z.string().min(1),
		body: requestUpdateOrganizationMemberRequest,
	}),
	'members.addOrganizationMember': z.strictObject({
		orgName: z.string().min(1),
		userLogin: z.string().min(1),
		body: requestAddOrganizationMemberRequest,
	}),
	'members.setSoleOrganizationAdmin': z.strictObject({
		orgName: z.string().min(1),
		userLogin: z.string().min(1),
	}),
	'metadata.getOrganizationMetadata': z.strictObject({
		orgName: z.string().min(1),
	}),
	'neo.getOrgNeoTokenBudget': z.strictObject({
		orgName: z.string().min(1),
		taskId: z.string().optional(),
	}),
	'neo.deleteNeoUsageCap': z.strictObject({ orgName: z.string().min(1) }),
	'neo.getNeoUsageCap': z.strictObject({ orgName: z.string().min(1) }),
	'neo.updateNeoUsageCap': z.strictObject({
		orgName: z.string().min(1),
		body: requestUpdateNeoUsageCapRequest,
	}),
	'notifications.listNotificationDestinations': z.strictObject({
		orgName: z.string().min(1),
	}),
	'oidc.listOrgsOidcIssuers': z.strictObject({ orgName: z.string().min(1) }),
	'oidc.registerOidcIssuer': z.strictObject({
		orgName: z.string().min(1),
		body: requestOidcIssuerRegistrationRequest,
	}),
	'oidc.deleteOidcIssuer': z.strictObject({
		orgName: z.string().min(1),
		issuerId: z.string().min(1),
	}),
	'oidc.getOidcIssuer': z.strictObject({
		orgName: z.string().min(1),
		issuerId: z.string().min(1),
	}),
	'oidc.updateOidcIssuer': z.strictObject({
		orgName: z.string().min(1),
		issuerId: z.string().min(1),
		body: requestOidcIssuerUpdateRequest,
	}),
	'oidc.regenerateThumbprints': z.strictObject({
		orgName: z.string().min(1),
		issuerId: z.string().min(1),
	}),
	'policy.listPolicyExceptions': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().optional(),
		maxResults: z.number().int().optional(),
		policy: z.string().optional(),
		policyPack: z.string().optional(),
		stack: z.string().optional(),
		status: z.array(z.enum(['active', 'removed'])).optional(),
	}),
	'policy.createPolicyException': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreatePolicyExceptionRequest,
	}),
	'policy.removePolicyException': z.strictObject({
		orgName: z.string().min(1),
		exceptionId: z.string().min(1),
	}),
	'policy.getPolicyException': z.strictObject({
		orgName: z.string().min(1),
		exceptionId: z.string().min(1),
	}),
	'policy.listPolicyFindings': z.strictObject({
		orgName: z.string().min(1),
		closed: z.boolean().optional(),
		body: requestAngularGridGetRowsRequest,
	}),
	'policy.getPolicyFindingsCompliance': z.strictObject({
		orgName: z.string().min(1),
		body: requestGetPolicyComplianceResultsRequest,
	}),
	'policy.getPolicyFindingsFilters': z.strictObject({
		orgName: z.string().min(1),
		closed: z.boolean().optional(),
		body: requestPolicyIssueFiltersRequest,
	}),
	'policy.getPolicyFindingsMetadata': z.strictObject({
		orgName: z.string().min(1),
	}),
	'policy.listPolicyFindingsPolicies': z.strictObject({
		orgName: z.string().min(1),
		body: requestAngularGridGetRowsRequest,
	}),
	'policy.getPolicyFinding': z.strictObject({
		orgName: z.string().min(1),
		findingId: z.string().min(1),
	}),
	'policy.updatePolicyFinding': z.strictObject({
		orgName: z.string().min(1),
		findingId: z.string().min(1),
		body: requestUpdatePolicyIssueRequest,
	}),
	'policygroups.newPolicyGroup': z.strictObject({
		orgName: z.string().min(1),
		body: requestNewPolicyGroupRequest,
	}),
	'policygroups.previewAccountMatchRule': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().optional(),
		count: z.number().int().optional(),
		body: requestPreviewAccountMatchRuleRequest,
	}),
	'policygroups.previewStackMatchRule': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().optional(),
		count: z.number().int().optional(),
		body: requestPreviewStackMatchRuleRequest,
	}),
	'policygroups.deletePolicyGroup': z.strictObject({
		orgName: z.string().min(1),
		policyGroup: z.string().min(1),
	}),
	'policygroups.updatePolicyGroup': z.strictObject({
		orgName: z.string().min(1),
		policyGroup: z.string().min(1),
		body: requestUpdatePolicyGroupRequest,
	}),
	'policygroups.batchUpdatePolicyGroup': z.strictObject({
		orgName: z.string().min(1),
		policyGroup: z.string().min(1),
		body: z.array(jsonObject),
	}),
	'policypacks.createPolicyPack': z.strictObject({
		orgName: z.string().min(1),
		body: requestAppCreatePolicyPackRequest,
	}),
	'policypacks.deletePolicyPackOrgsPolicypacks': z.strictObject({
		orgName: z.string().min(1),
		policyPackName: z.string().min(1),
	}),
	'policypacks.deletePolicyPackVersion': z.strictObject({
		orgName: z.string().min(1),
		policyPackName: z.string().min(1),
		version: z.string().min(1),
	}),
	'policypacks.completePolicyPack': z.strictObject({
		orgName: z.string().min(1),
		policyPackName: z.string().min(1),
		version: z.string().min(1),
	}),
	'policypacks.getPolicyPackConfigSchema': z.strictObject({
		orgName: z.string().min(1),
		policyPackName: z.string().min(1),
		version: z.string().min(1),
	}),
	'registry.getOrgRegistryPolicyPack': z.strictObject({
		orgName: z.string().min(1),
		policyPackName: z.string().min(1),
		tag: z.string().optional(),
	}),
	'restoreStack.listDeletedStacks': z.strictObject({
		orgName: z.string().min(1),
	}),
	'restoreStack.restoreDeletedStack': z.strictObject({
		orgName: z.string().min(1),
		programID: z.string().min(1),
		body: requestRestoreDeletedStackRequest,
	}),
	'roles.createRole': z.strictObject({
		orgName: z.string().min(1),
		createPolicyAndRole: z.boolean().optional(),
		body: requestPermissionDescriptorBase,
	}),
	'roles.listAvailableScopes': z.strictObject({ orgName: z.string().min(1) }),
	'roles.deleteRole': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.string().min(1),
		force: z.boolean().optional(),
	}),
	'roles.updateRole': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.string().min(1),
		body: requestUpdateRoleRequest,
	}),
	'roles.updateOrganizationDefaultRole': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.string().min(1),
	}),
	'saml.getSAMLOrganization': z.strictObject({ orgName: z.string().min(1) }),
	'saml.updateSAMLOrganization': z.strictObject({
		orgName: z.string().min(1),
		body: requestUpdateSAMLOrganizationRequest,
	}),
	'saml.listSAMLOrganizationAdmins': z.strictObject({
		orgName: z.string().min(1),
	}),
	'saml.updateSAMLOrganizationAdmins': z.strictObject({
		orgName: z.string().min(1),
		userLogin: z.string().min(1),
	}),
	'search.getResourceColumnFilterSet': z.strictObject({
		orgName: z.string().min(1),
		field: z.string().optional(),
		query: z.string().optional(),
	}),
	'search.getResourceDashboardAggregations': z.strictObject({
		orgName: z.string().min(1),
	}),
	'search.getNaturalLanguageQuery': z.strictObject({
		orgName: z.string().min(1),
		query: z.string().optional(),
	}),
	'search.getOrgResourceSearchV2Query': z.strictObject({
		orgName: z.string().min(1),
		asc: z.boolean().optional(),
		collapse: z.boolean().optional(),
		cursor: z.string().optional(),
		facet: z.array(z.string()).optional(),
		groupBy: z.string().optional(),
		page: z.number().int().optional(),
		properties: z.boolean().optional(),
		query: z.string().optional(),
		size: z.number().int().optional(),
		sort: z.array(z.string()).optional(),
		top: z.number().int().optional(),
	}),
	'servicePrincipals.createServicePrincipal': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateServicePrincipalRequest,
	}),
	'servicePrincipals.listServicePrincipalRoles': z.strictObject({
		orgName: z.string().min(1),
		userLogin: z.string().min(1),
	}),
	'servicePrincipals.updateServicePrincipalRoles': z.strictObject({
		orgName: z.string().min(1),
		userLogin: z.string().min(1),
		body: requestUpdateServicePrincipalRolesRequest,
	}),
	'services.createService': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateServiceRequest,
	}),
	'services.deleteService': z.strictObject({
		orgName: z.string().min(1),
		ownerType: z.string().min(1),
		ownerName: z.string().min(1),
		serviceName: z.string().min(1),
		force: z.boolean().optional(),
	}),
	'services.updateService': z.strictObject({
		orgName: z.string().min(1),
		ownerType: z.string().min(1),
		ownerName: z.string().min(1),
		serviceName: z.string().min(1),
		body: requestUpdateServiceMetadataRequest,
	}),
	'services.addServiceItemsV2': z.strictObject({
		orgName: z.string().min(1),
		ownerType: z.string().min(1),
		ownerName: z.string().min(1),
		serviceName: z.string().min(1),
		body: requestAddServiceItemsRequest,
	}),
	'services.removeServiceItemV2': z.strictObject({
		orgName: z.string().min(1),
		ownerType: z.string().min(1),
		ownerName: z.string().min(1),
		serviceName: z.string().min(1),
		itemType: z.string().min(1),
		itemName: z.string().min(1),
	}),
	'teams.createGitHubTeam': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateGitHubTeamRequest,
	}),
	'teams.createPulumiTeam': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreatePulumiTeamRequest,
	}),
	'teams.deleteTeam': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
	}),
	'teams.updateTeam': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
		body: requestUpdateTeamRequest,
	}),
	'teams.enableTeamRoles': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
	}),
	'teams.deleteTeamRole': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
		roleID: z.string().min(1),
	}),
	'teams.updateTeamRoles': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
		roleID: z.string().min(1),
	}),
	'template.getProjectTemplate': z.strictObject({ orgName: z.string().min(1) }),
	'template.getOrgTemplateDownload': z.strictObject({
		orgName: z.string().min(1),
	}),
	'template.getOrgTemplateReadme': z.strictObject({
		orgName: z.string().min(1),
	}),
	'templates.createOrgTemplateCollection': z.strictObject({
		orgName: z.string().min(1),
		body: requestUpsertOrgTemplateSourceRequest,
	}),
	'templates.deleteOrgTemplateCollection': z.strictObject({
		orgName: z.string().min(1),
		templateID: z.string().min(1),
	}),
	'templates.updateOrgTemplateCollection': z.strictObject({
		orgName: z.string().min(1),
		templateID: z.string().min(1),
		body: requestUpsertOrgTemplateSourceRequest,
	}),
	'projects.batchDecryptProjectValue': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		body: jsonObject,
	}),
	'registry.postPublishPackageVersion': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		body: requestStartPackagePublishRequest,
	}),
	'registry.deletePublishPackageVersion': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
	}),
	'registry.getPackageVersion': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
	}),
	'registry.postPublishPackageVersionComplete': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
		body: requestPublishPackageVersionCompleteRequest,
	}),
	'registry.getPackageDocs': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
		typeToken: z.string().min(1),
		lang: z
			.enum([
				'typescript',
				'python',
				'go',
				'csharp',
				'java',
				'yaml',
				'hcl',
				'all',
			])
			.optional(),
		os: z.enum(['linux', 'macos', 'windows']).optional(),
	}),
	'registry.getPackageExamples': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
		lang: z
			.enum([
				'typescript',
				'python',
				'go',
				'csharp',
				'java',
				'yaml',
				'hcl',
				'all',
			])
			.optional(),
		limit: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'registry.getPackageInstallation': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
		lang: z
			.enum([
				'typescript',
				'python',
				'go',
				'csharp',
				'java',
				'yaml',
				'hcl',
				'all',
			])
			.optional(),
		os: z.enum(['linux', 'macos', 'windows']).optional(),
	}),
	'registry.getPackageNav': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
		depth: z.string().optional(),
		lang: z
			.enum([
				'typescript',
				'python',
				'go',
				'csharp',
				'java',
				'yaml',
				'hcl',
				'all',
			])
			.optional(),
		q: z.string().optional(),
	}),
	'registry.getPackageReadme': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
		lang: z
			.enum([
				'typescript',
				'python',
				'go',
				'csharp',
				'java',
				'yaml',
				'hcl',
				'all',
			])
			.optional(),
		os: z.enum(['linux', 'macos', 'windows']).optional(),
	}),
	'registry.listPolicyPacksPost': z.strictObject({
		body: requestListPolicyPacksRequest,
	}),
	'registry.listPolicyPackVersionsForRegistry': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
	}),
	'registry.getPolicyPackVersionForRegistry': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
	}),
	'registry.listTemplateVersions': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		continuationToken: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'registry.postPublishTemplateVersion': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		body: requestStartTemplatePublishRequest,
	}),
	'registry.deleteTemplateVersion': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
		force: z.boolean().optional(),
	}),
	'registry.getTemplateVersion': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
	}),
	'registry.postPublishTemplateVersionComplete': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
		body: requestPublishTemplateVersionCompleteRequest,
	}),
	'registry.getTemplateReadme': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
		lang: z
			.enum([
				'typescript',
				'python',
				'go',
				'csharp',
				'java',
				'yaml',
				'hcl',
				'all',
			])
			.optional(),
		os: z.enum(['linux', 'macos', 'windows']).optional(),
	}),
	'registry.listTerraformModuleVersions': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		continuationToken: z.string().optional(),
		limit: z.number().int().optional(),
	}),
	'registry.deleteTerraformModuleVersion': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
		force: z.boolean().optional(),
	}),
	'registry.getTerraformModuleVersion': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		version: z.string().min(1),
	}),
	'stacks.createStack': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		body: requestAppCreateStackRequest,
	}),
	'stacks.deleteStack': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		force: z.boolean().optional(),
	}),
	'stacks.getStacksAnnotation': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		kind: z.string().min(1),
		source: z.string().optional(),
		version: z.number().int().optional(),
	}),
	'stacks.upsertStacksAnnotations': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		kind: z.string().min(1),
		source: z.string().optional(),
		version: z.number().int().optional(),
		body: jsonObject,
	}),
	'stacks.batchDecryptValue': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestAppBatchDecryptRequest,
	}),
	'stacks.batchEncryptValue': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestAppBatchEncryptRequest,
	}),
	'stacks.beginUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestAppBeginUpdateRequest,
	}),
	'stacks.deleteStackPermission': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		userName: z.string().min(1),
	}),
	'stacks.clearProjectCache': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.createScheduledDriftDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestCreateScheduledDriftDeploymentRequest,
	}),
	'stacks.updateScheduledDriftDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.string().min(1),
		body: requestCreateScheduledDriftDeploymentRequest,
	}),
	'stacks.pauseStackDeployments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.resumeStackDeployments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.createScheduledDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestCreateScheduledDeploymentRequest,
	}),
	'stacks.deleteScheduledDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.string().min(1),
	}),
	'stacks.updateScheduledDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.string().min(1),
		body: requestCreateScheduledDeploymentRequest,
	}),
	'stacks.pauseScheduledDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.string().min(1),
	}),
	'stacks.resumeScheduledDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.string().min(1),
	}),
	'stacks.createScheduledTTLDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestCreateScheduledTTLDeploymentRequest,
	}),
	'stacks.updateScheduledTTLDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.string().min(1),
		body: requestCreateScheduledTTLDeploymentRequest,
	}),
	'stacks.cancelDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		deploymentId: z.string().min(1),
	}),
	'stacks.createUpdateForDestroy': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestAppUpdateProgramRequest,
	}),
	'stacks.startUpdateForDestroy': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppStartUpdateRequest,
	}),
	'stacks.cancelUpdateDestroy': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
	}),
	'stacks.completeUpdateDestroy': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppCompleteUpdateRequest,
	}),
	'stacks.createJournalEntriesDestroy': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		include_non_activated: z.boolean().optional(),
		body: requestAppJournalEntries,
	}),
	'stacks.appendUpdateLogEntryDestroy': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppAppendUpdateLogEntryRequest,
	}),
	'stacks.listStackWebhooks': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.createStackWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestWebhook,
	}),
	'stacks.deleteStackWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'stacks.getStackWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'stacks.updateStackWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		hookName: z.string().min(1),
		body: requestWebhook,
	}),
	'stacks.getStackWebhookDeliveries': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'stacks.redeliverStackWebhookEvent': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		hookName: z.string().min(1),
		event: z.string().min(1),
	}),
	'stacks.pingStackWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'stacks.reassignStackOwnership': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestUserInfo,
	}),
	'stacks.createUpdateForPreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestAppUpdateProgramRequest,
	}),
	'stacks.startUpdateForPreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppStartUpdateRequest,
	}),
	'stacks.cancelUpdatePreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
	}),
	'stacks.completeUpdatePreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppCompleteUpdateRequest,
	}),
	'stacks.createJournalEntriesPreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		include_non_activated: z.boolean().optional(),
		body: requestAppJournalEntries,
	}),
	'stacks.appendUpdateLogEntryPreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppAppendUpdateLogEntryRequest,
	}),
	'stacks.createUpdateForRefresh': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestAppUpdateProgramRequest,
	}),
	'stacks.startUpdateForRefresh': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppStartUpdateRequest,
	}),
	'stacks.cancelUpdateRefresh': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
	}),
	'stacks.completeUpdateRefresh': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppCompleteUpdateRequest,
	}),
	'stacks.createJournalEntriesRefresh': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		include_non_activated: z.boolean().optional(),
		body: requestAppJournalEntries,
	}),
	'stacks.appendUpdateLogEntryRefresh': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppAppendUpdateLogEntryRequest,
	}),
	'stacks.renameStack': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestAppStackRenameRequest,
	}),
	'stacks.updateStackTags': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: jsonObject,
	}),
	'stacks.addStackTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestStackTag,
	}),
	'stacks.deleteStackTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		tagName: z.string().min(1),
	}),
	'stacks.updateStackTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		tagName: z.string().min(1),
		body: requestStackTag,
	}),
	'stacks.transferStack': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestTransferStackRequest,
	}),
	'stacks.createUpdateForUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestAppUpdateProgramRequest,
	}),
	'stacks.startUpdateForUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppStartUpdateRequest,
	}),
	'stacks.cancelUpdateUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
	}),
	'stacks.completeUpdateUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppCompleteUpdateRequest,
	}),
	'stacks.createJournalEntriesUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		include_non_activated: z.boolean().optional(),
		body: requestAppJournalEntries,
	}),
	'stacks.appendUpdateLogEntryUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.string().min(1),
		body: requestAppAppendUpdateLogEntryRequest,
	}),
	'stacks.getStackUpdates': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		'output-type': z.string().optional(),
		page: z.number().int().min(0).optional(),
		pageSize: z.number().int().min(0).optional(),
	}),
	'stacks.getStackStarterWorkflow': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestGetStarterWorkflowRequest,
	}),
	'user.listGitHubOrganizationTeams': z.strictObject({
		ghOrgName: z.string().min(1),
	}),
	'user.getDefaultOrganization': z.strictObject({}),
	'user.updateDefaultOrganization': z.strictObject({
		orgName: z.string().min(1),
	}),
	'user.deletePendingEmailChange': z.strictObject({}),
	'user.getLatestPendingEmailChange': z.strictObject({}),
	'user.listUserOrgInvites': z.strictObject({}),
	'user.deleteIdentityProvider': z.strictObject({
		identity: z.string().optional(),
	}),
	'user.listIdentityProviderOrganizations': z.strictObject({}),
	'user.syncWithIdentityProvider': z.strictObject({
		identity: z.string().optional(),
	}),
	'user.getUserHasVerifiedEmail': z.strictObject({}),
	'v2.listAgentAutomationsV2': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().optional(),
		filter: z.string().optional(),
		kind: z.enum(['scheduled', 'triggered']).optional(),
		pageSize: z.number().int().optional(),
	}),
	'v2.createAgentAutomationV2': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateAgentAutomationV2Request,
	}),
	'v2.deleteAgentAutomationV2': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.string().min(1),
	}),
	'v2.getAgentAutomationV2': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.string().min(1),
	}),
	'v2.updateAgentAutomationV2': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.string().min(1),
		body: requestCreateAgentAutomationV2Request,
	}),
	'v2.updateAgentAutomationV2Paused': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.string().min(1),
		body: requestUpdateAgentAutomationPausedRequest,
	}),
	'v2.runAgentAutomationV2Once': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.string().min(1),
	}),
	'v2.listAgentAutomationV2Tasks': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.string().min(1),
		archived: z.boolean().optional(),
		continuationToken: z.string().optional(),
		pageSize: z.number().int().optional(),
		sortBy: z
			.enum(['lastEvent', 'created', 'status', 'name', 'tokensUsed'])
			.optional(),
		sortDirection: z.enum(['asc', 'desc']).optional(),
	}),
	'v2.rotateAgentAutomationV2TriggerSecret': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.string().min(1),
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
		modelGetResourceCountSummaryResponse.nullable(),
	'organizations.getDeployUsageReport': z.array(modelUsageRecord),
	'organizations.getUsageSummaryDiscoveredResourceHours':
		modelGetResourceCountSummaryResponse.nullable(),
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
		modelGetResourceCountSummaryResponse.nullable(),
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
	'deployments.create': z.looseObject({
		id: z.string(),
		version: numeric,
		consoleUrl: z.string(),
	}),
	'capabilities.capabilities': responseAppCapabilitiesResponse,
	'changeGates.listGates': responseListChangeGatesResponse,
	'changeGates.createGate': responseChangeGate,
	'changeGates.deleteGate': z.null(),
	'changeGates.readGate': responseChangeGate,
	'changeGates.updateGate': responseChangeGate,
	'changeRequests.update': z.null(),
	'changeRequests.apply': responseChangeRequestApplyResult,
	'changeRequests.unapprove': z.null(),
	'changeRequests.approve': z.null(),
	'changeRequests.close': z.null(),
	'changeRequests.addComment': z.null(),
	'changeRequests.submit': z.null(),
	'deployments.getDeploymentsStatus': z.string(),
	'esc.aWSSetup': responseCloudSetupResult,
	'esc.aWSSSOListAccounts': responseListCloudAccountsResponse,
	'esc.aWSSSOInitiate': responseAWSSSOInitiateResponse,
	'esc.aWSSSOSetup': responseCloudSetupResult,
	'esc.azureListAccounts': responseListCloudAccountsResponse,
	'esc.azureSetup': responseCloudSetupResult,
	'esc.completeOAuth': jsonObject,
	'esc.gCPListAccounts': responseListCloudAccountsResponse,
	'esc.gCPSetup': responseCloudSetupResult,
	'esc.initiateOAuth': responseInitiateOAuthResponse,
	'esc.getContextSchema': responseContextSchema,
	'esc.listEnvironmentsEsc': responseListEnvironmentsResponse,
	'esc.listOrgEnvironmentsEsc': responseListEnvironmentsResponse,
	'esc.createEnvironmentEscEnvironments': z.null(),
	'esc.restoreEnvironment': z.null(),
	'esc.listAllEnvironmentTagsEsc': jsonObject,
	'esc.deleteEnvironmentEscEnvironments': z.null(),
	'esc.checkEnvironmentEscEnvironments': responseCheckEnvironmentResponse,
	'esc.cloneEnvironment': z.null(),
	'esc.createEnvironmentDraft': responseChangeRequestRef,
	'esc.updateEnvironmentDraft': responseChangeRequestRef,
	'esc.createWebhookEscEnvironments': responseWebhookResponse,
	'esc.deleteWebhookEscEnvironments': z.null(),
	'esc.updateWebhookEscEnvironments': responseWebhookResponse,
	'esc.redeliverWebhookEventEscEnvironments': responseWebhookDelivery,
	'esc.pingWebhookEscEnvironments': responseWebhookDelivery,
	'esc.getEnvironmentMetadataEscEnvironments': responseEnvironmentMetadata,
	'esc.reassignEnvironmentOwnership': responseUserInfo,
	'esc.createEnvironmentSchedule': responseScheduledAction,
	'esc.deleteEnvironmentSchedule': z.null(),
	'esc.updateEnvironmentSchedule': responseScheduledAction,
	'esc.listEnvironmentScheduleHistory':
		responseListScheduledActionHistoryResponse,
	'esc.pauseEnvironmentSchedule': z.null(),
	'esc.resumeEnvironmentSchedule': z.null(),
	'esc.listEnvironmentTagsEscEnvironments': responseListEnvironmentTagsResponse,
	'esc.createEnvironmentTagEscEnvironments': responseEnvironmentTag,
	'esc.deleteEnvironmentTagEscEnvironments': z.null(),
	'esc.getEnvironmentTagEscEnvironments': responseEnvironmentTag,
	'esc.updateEnvironmentTagEscEnvironments': responseEnvironmentTag,
	'esc.listRevisionTagsEscEnvironmentsVersions':
		responseListEnvironmentRevisionTagsResponse,
	'esc.createRevisionTagEscEnvironmentsVersionsTags': z.null(),
	'esc.deleteRevisionTagEscEnvironments': z.null(),
	'esc.readRevisionTagEscEnvironments': responseEnvironmentRevisionTag,
	'esc.updateRevisionTagEscEnvironments': z.null(),
	'esc.checkEnvironmentEscEnvironmentsVersions':
		responseCheckEnvironmentResponse,
	'esc.retractEnvironmentRevisionEscEnvironments': z.null(),
	'esc.listRevisionTagsEscEnvironmentsVersions2':
		responseListEnvironmentRevisionTagsResponse,
	'esc.listProvidersEsc': responseListProvidersResponse,
	'esc.getProviderSchemaEsc': responseProviderSchema,
	'esc.listRotators': responseListRotatorsResponse,
	'esc.getRotatorSchema': responseProviderSchema,
	'insights.getGraphQuerySchema': responseGraphSchemaResponse,
	'insights.graphQuery': responseGraphQueryResponse,
	'orgs.updateOrganizationSettings': responseOrganizationMetadata,
	'agentPools.createOrgAgentPool': responseCreateAccessTokenResponse,
	'agentPools.deleteOrgAgentPool': z.null(),
	'agentPools.patchOrgAgentPool': responsePatchOrgAgentPoolResponse,
	'assignments.listEntityAssignments': responseEntityAssignmentsResponse,
	'assignments.updateEntityAssignment': responseUpdateEntityAssignmentResponse,
	'auditlogs.listAuditLogEventsHandlerV1': responseResponseAuditLogs,
	'auditlogs.listAuditLogEventTypes': responseListAuditLogEventTypesResponse,
	'auditlogs.getAuditLogsReaderKind': z.string(),
	'auditlogs.listAuditLogEventsHandlerV2': responseResponseAuditLogs,
	'auth.getAuthPolicy': responseAuthPolicy,
	'auth.updateAuthPolicy': responseAuthPolicy,
	'billing.startOrganizationTrial': responseStartOrganizationTrialResponse,
	'bulkTransfer.transferAllStacks': z.string(),
	'cmk.listOrganizationKeys': z.array(jsonObject),
	'cmk.createOrganizationKey': responseCustomerManagedKey,
	'cmk.disableAllOrganizationKeys': z.null(),
	'cmk.listOrganizationKeyMigrations': z.array(jsonObject),
	'cmk.retryOrganizationKeyMigrations': z.null(),
	'cmk.setDefaultOrganizationKey': z.null(),
	'cmk.disableOrganizationKey': z.null(),
	'coherenceWindows.createCoherenceWindowSubgroup':
		responseCreateCoherenceWindowSubgroupResponse,
	'coherenceWindows.closeCoherenceWindowSubgroup': z.null(),
	'deployments.pauseOrgDeployments': z.null(),
	'deployments.resumeOrgDeployments': z.null(),
	'hooks.listOrganizationWebhooks': z.array(jsonObject),
	'hooks.createOrganizationWebhook': responseWebhookResponse,
	'hooks.deleteOrganizationWebhook': z.null(),
	'hooks.getOrganizationWebhook': responseWebhookResponse,
	'hooks.updateOrganizationWebhook': responseWebhookResponse,
	'hooks.getOrganizationWebhookDeliveries': z.array(jsonObject),
	'hooks.redeliverOrganizationWebhookEvent': responseWebhookDelivery,
	'hooks.pingOrganizationWebhook': responseWebhookDelivery,
	'insightsScans.getUsageSummaryInsightsScans':
		responseGetResourceCountSummaryResponse.nullable(),
	'invites.batchCreateOrgInviteEmail':
		responseBatchCreateOrganizationInviteResponse,
	'invites.createOrgInviteLink': responseCreateOrganizationInviteResponse,
	'invites.cancelOrgInvite': z.null(),
	'invites.acceptOrgInvite': z.null(),
	'invites.resendOrgInvite': z.null(),
	'members.deleteOrganizationMember': z.null(),
	'members.updateOrganizationMember': z.null(),
	'members.addOrganizationMember': responseOrganizationMember,
	'members.setSoleOrganizationAdmin': z.null(),
	'metadata.getOrganizationMetadata': responseOrganizationMetadata,
	'neo.getOrgNeoTokenBudget': responseOrgNeoTokenBudget,
	'neo.deleteNeoUsageCap': z.null(),
	'neo.getNeoUsageCap': responseNeoUsageCap.nullable(),
	'neo.updateNeoUsageCap': responseNeoUsageCap,
	'notifications.listNotificationDestinations':
		responseListNotificationDestinationsResponse,
	'oidc.listOrgsOidcIssuers': responseListOidcIssuersResponse,
	'oidc.registerOidcIssuer': responseOidcIssuerRegistrationResponse,
	'oidc.deleteOidcIssuer': z.null(),
	'oidc.getOidcIssuer': responseOidcIssuerRegistrationResponse,
	'oidc.updateOidcIssuer': responseOidcIssuerRegistrationResponse,
	'oidc.regenerateThumbprints': responseOidcIssuerRegistrationResponse,
	'policy.listPolicyExceptions': responseListPolicyExceptionsResponse,
	'policy.createPolicyException': responsePolicyException,
	'policy.removePolicyException': responsePolicyException,
	'policy.getPolicyException': responsePolicyException,
	'policy.listPolicyFindings': responseListPolicyIssuesResponse,
	'policy.getPolicyFindingsCompliance':
		responseGetPolicyComplianceResultsResponse,
	'policy.getPolicyFindingsFilters': responsePolicyIssueFiltersResponse,
	'policy.getPolicyFindingsMetadata': responsePolicyResultsMetadata,
	'policy.listPolicyFindingsPolicies': responseListPoliciesComplianceResponse,
	'policy.getPolicyFinding': responseGetPolicyIssueResponse,
	'policy.updatePolicyFinding': responseGetPolicyIssueResponse,
	'policygroups.newPolicyGroup': z.null(),
	'policygroups.previewAccountMatchRule':
		responsePreviewAccountMatchRuleResponse,
	'policygroups.previewStackMatchRule': responsePreviewStackMatchRuleResponse,
	'policygroups.deletePolicyGroup': z.null(),
	'policygroups.updatePolicyGroup': z.null(),
	'policygroups.batchUpdatePolicyGroup': z.null(),
	'policypacks.createPolicyPack': responseAppCreatePolicyPackResponse,
	'policypacks.deletePolicyPackOrgsPolicypacks': z.null(),
	'policypacks.deletePolicyPackVersion': z.null(),
	'policypacks.completePolicyPack': z.null(),
	'policypacks.getPolicyPackConfigSchema':
		responseAppGetPolicyPackConfigSchemaResponse,
	'registry.getOrgRegistryPolicyPack':
		responseGetRegistryPolicyPackVersionResponse,
	'restoreStack.listDeletedStacks': responseListDeletedStacksResponse,
	'restoreStack.restoreDeletedStack': z.null(),
	'roles.createRole': responsePermissionDescriptorRecord,
	'roles.listAvailableScopes': jsonObject,
	'roles.deleteRole': z.null(),
	'roles.updateRole': responsePermissionDescriptorRecord,
	'roles.updateOrganizationDefaultRole': z.null(),
	'saml.getSAMLOrganization': responseSAMLOrganization,
	'saml.updateSAMLOrganization': responseSAMLOrganization,
	'saml.listSAMLOrganizationAdmins': responseListSAMLOrganizationAdminsResponse,
	'saml.updateSAMLOrganizationAdmins': z.null(),
	'search.getResourceColumnFilterSet': jsonObject,
	'search.getResourceDashboardAggregations': responseResourceSearchResult,
	'search.getNaturalLanguageQuery': responseGetNaturalLanguageQueryResponse,
	'search.getOrgResourceSearchV2Query': responseResourceSearchResult,
	'servicePrincipals.createServicePrincipal': responseOrganizationMember,
	'servicePrincipals.listServicePrincipalRoles':
		responseListServicePrincipalRolesResponse,
	'servicePrincipals.updateServicePrincipalRoles':
		responseListServicePrincipalRolesResponse,
	'services.createService': responseService,
	'services.deleteService': z.null(),
	'services.updateService': responseService,
	'services.addServiceItemsV2': z.null(),
	'services.removeServiceItemV2': z.null(),
	'teams.createGitHubTeam': responseTeam,
	'teams.createPulumiTeam': responseTeam,
	'teams.deleteTeam': z.null(),
	'teams.updateTeam': z.null(),
	'teams.enableTeamRoles': responsePermissionDescriptorRecord,
	'teams.deleteTeamRole': z.null(),
	'teams.updateTeamRoles': z.null(),
	'template.getProjectTemplate': jsonObject,
	'template.getOrgTemplateDownload': jsonObject,
	'template.getOrgTemplateReadme': jsonObject,
	'templates.createOrgTemplateCollection': responseTemplateSource,
	'templates.deleteOrgTemplateCollection': z.null(),
	'templates.updateOrgTemplateCollection': responseTemplateSource,
	'projects.batchDecryptProjectValue': responseAppBatchDecryptResponse,
	'registry.postPublishPackageVersion': responseStartPackagePublishResponse,
	'registry.deletePublishPackageVersion': z.null(),
	'registry.getPackageVersion': responsePackageMetadata,
	'registry.postPublishPackageVersionComplete': jsonObject,
	'registry.getPackageDocs': responseGetPackageDocsResponse,
	'registry.getPackageExamples': responseGetPackageExamplesResponse,
	'registry.getPackageInstallation': responseGetPackageInstallationResponse,
	'registry.getPackageNav': responseGetPackageNavResponse,
	'registry.getPackageReadme': responseGetPackageReadmeResponse,
	'registry.listPolicyPacksPost': responseListPolicyPacksResponse,
	'registry.listPolicyPackVersionsForRegistry': responseListPolicyPacksResponse,
	'registry.getPolicyPackVersionForRegistry':
		responseGetRegistryPolicyPackVersionResponse,
	'registry.listTemplateVersions': responseListTemplateVersionsResponse,
	'registry.postPublishTemplateVersion': responseStartTemplatePublishResponse,
	'registry.deleteTemplateVersion': z.null(),
	'registry.getTemplateVersion': responseGetTemplateResponse,
	'registry.postPublishTemplateVersionComplete': jsonObject,
	'registry.getTemplateReadme': responseGetTemplateReadmeResponse,
	'registry.listTerraformModuleVersions':
		responseListTerraformModuleVersionsResponse,
	'registry.deleteTerraformModuleVersion': z.null(),
	'registry.getTerraformModuleVersion': responseGetTerraformModuleResponse,
	'stacks.createStack': responseAppCreateStackResponse,
	'stacks.deleteStack': z.null(),
	'stacks.getStacksAnnotation': jsonObject,
	'stacks.upsertStacksAnnotations': z.null(),
	'stacks.batchDecryptValue': responseAppBatchDecryptResponse,
	'stacks.batchEncryptValue': responseAppBatchEncryptResponse,
	'stacks.beginUpdate': responseAppBeginUpdateResponse,
	'stacks.deleteStackPermission': z.null(),
	'stacks.clearProjectCache': z.null(),
	'stacks.createScheduledDriftDeployment': responseScheduledAction,
	'stacks.updateScheduledDriftDeployment': responseScheduledAction,
	'stacks.pauseStackDeployments': z.null(),
	'stacks.resumeStackDeployments': z.null(),
	'stacks.createScheduledDeployment': responseScheduledAction,
	'stacks.deleteScheduledDeployment': z.null(),
	'stacks.updateScheduledDeployment': responseScheduledAction,
	'stacks.pauseScheduledDeployment': z.null(),
	'stacks.resumeScheduledDeployment': z.null(),
	'stacks.createScheduledTTLDeployment': responseScheduledAction,
	'stacks.updateScheduledTTLDeployment': responseScheduledAction,
	'stacks.cancelDeployment': z.null(),
	'stacks.createUpdateForDestroy': responseAppUpdateProgramResponse,
	'stacks.startUpdateForDestroy': responseAppStartUpdateResponse,
	'stacks.cancelUpdateDestroy': z.null(),
	'stacks.completeUpdateDestroy': z.null(),
	'stacks.createJournalEntriesDestroy': z.null(),
	'stacks.appendUpdateLogEntryDestroy': z.null(),
	'stacks.listStackWebhooks': z.array(jsonObject),
	'stacks.createStackWebhook': responseWebhookResponse,
	'stacks.deleteStackWebhook': z.null(),
	'stacks.getStackWebhook': responseWebhookResponse,
	'stacks.updateStackWebhook': responseWebhookResponse,
	'stacks.getStackWebhookDeliveries': z.array(jsonObject),
	'stacks.redeliverStackWebhookEvent': responseWebhookDelivery,
	'stacks.pingStackWebhook': responseWebhookDelivery,
	'stacks.reassignStackOwnership': responseUserInfo,
	'stacks.createUpdateForPreview': responseAppUpdateProgramResponse,
	'stacks.startUpdateForPreview': responseAppStartUpdateResponse,
	'stacks.cancelUpdatePreview': z.null(),
	'stacks.completeUpdatePreview': z.null(),
	'stacks.createJournalEntriesPreview': z.null(),
	'stacks.appendUpdateLogEntryPreview': z.null(),
	'stacks.createUpdateForRefresh': responseAppUpdateProgramResponse,
	'stacks.startUpdateForRefresh': responseAppStartUpdateResponse,
	'stacks.cancelUpdateRefresh': z.null(),
	'stacks.completeUpdateRefresh': z.null(),
	'stacks.createJournalEntriesRefresh': z.null(),
	'stacks.appendUpdateLogEntryRefresh': z.null(),
	'stacks.renameStack': responseAppImportStackResponse,
	'stacks.updateStackTags': z.null(),
	'stacks.addStackTag': z.null(),
	'stacks.deleteStackTag': z.null(),
	'stacks.updateStackTag': z.null(),
	'stacks.transferStack': z.null(),
	'stacks.createUpdateForUpdate': responseAppUpdateProgramResponse,
	'stacks.startUpdateForUpdate': responseAppStartUpdateResponse,
	'stacks.cancelUpdateUpdate': z.null(),
	'stacks.completeUpdateUpdate': z.null(),
	'stacks.createJournalEntriesUpdate': z.null(),
	'stacks.appendUpdateLogEntryUpdate': z.null(),
	'stacks.getStackUpdates': jsonObject,
	'stacks.getStackStarterWorkflow': responseGetStackStarterWorkflowResponse,
	'user.listGitHubOrganizationTeams':
		responseListGitHubOrganizationTeamsResponse,
	'user.getDefaultOrganization': responseAppGetDefaultOrganizationResponse,
	'user.updateDefaultOrganization': z.null(),
	'user.deletePendingEmailChange': z.null(),
	'user.getLatestPendingEmailChange':
		responseGetPendingEmailVerificationResponse.nullable(),
	'user.listUserOrgInvites': responseListOrganizationInvitesResponse,
	'user.deleteIdentityProvider': responseUser,
	'user.listIdentityProviderOrganizations':
		responseListGitHubOrganizationsResponse,
	'user.syncWithIdentityProvider': responseUser,
	'user.getUserHasVerifiedEmail': z.boolean(),
	'v2.listAgentAutomationsV2': responseListAgentAutomationsV2Response,
	'v2.createAgentAutomationV2': responseAgentAutomationV2,
	'v2.deleteAgentAutomationV2': z.null(),
	'v2.getAgentAutomationV2': responseAgentAutomationV2,
	'v2.updateAgentAutomationV2': responseAgentAutomationV2,
	'v2.updateAgentAutomationV2Paused': responseAgentAutomationV2,
	'v2.runAgentAutomationV2Once': responseAgentAutomationV2,
	'v2.listAgentAutomationV2Tasks': responseListAgentTasksResponse,
	'v2.rotateAgentAutomationV2TriggerSecret':
		responseAgentAutomationV2TriggerSecretResponse,
};
