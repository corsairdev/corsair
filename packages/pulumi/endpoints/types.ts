// Stack resources and outputs include provider-defined properties.
import { FileInputSchema, FileOutputSchema } from 'corsair/http';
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	latestRevisionNumber: numeric.nullish(),
	orgID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	latestRevisionNumber: numeric.nullish(),
	orgID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	isDefault: z.boolean().nullish(),
	lastDeployment: numeric.nullish(),
	lastSeen: numeric.nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
});
const modelListAgentPoolsResponse = z.looseObject({
	agentPools: z.array(modelAgentPool1).nullish(),
	defaultAgentPoolID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
});
const modelDeploymentJob2 = z.looseObject({
	lastUpdated: z.string().nullish(),
	started: z.string().nullish(),
	status: z.string().nullish(),
});
const modelDeploymentNestedUpdate2 = z.looseObject({
	endTime: numeric.nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	kind: z.string().nullish(),
	result: z.string().nullish(),
	startTime: numeric.nullish(),
	updateID: z.union([z.string().min(1), z.number().int()]).nullish(),
	version: numeric.nullish(),
});
const modelListDeploymentSnapshot1 = z.looseObject({
	created: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	OrgID: z.union([z.string().min(1), z.number().int()]).nullish(),
	Timestamp: numeric.nullish(),
	UsageRangeEnd: numeric.nullish(),
	UsageRangeStart: numeric.nullish(),
	Count: numeric.nullish(),
});
const modelPendingOrganizationInvite1 = z.looseObject({
	acceptError: z.string().nullish(),
	acceptInviteUrl: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	role: z.string().nullish(),
	roleId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	stackId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	agentPoolId: z.union([z.string().min(1), z.number().int()]).nullish(),
	appliedPolicyPacks: z.array(modelAppPolicyPackMetadata1).nullish(),
	entityType: z.string().nullish(),
	isOrgDefault: z.boolean().nullish(),
	mode: z.string().nullish(),
	name: z.string().nullish(),
	stackMatchRule: modelPermissionBooleanExpression1.nullish(),
	stacks: z.array(modelAppPulumiStackReference1).nullish(),
});
const modelPolicyGroupAccount1 = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	isCompatibilityRole: z.boolean().nullish(),
	isOrgDefault: z.boolean().nullish(),
	modified: z.string().nullish(),
	orgId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	isCompatibilityRole: z.boolean().nullish(),
	isOrgDefault: z.boolean().nullish(),
	modified: z.string().nullish(),
	orgId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
const remoteTemplate = z.looseObject({
	name: z.string(),
	repoSlug: z.string(),
	runtime: z.string(),
	sourceName: z.string(),
	sourceURL: z.string(),
	vendor: z.string(),
	description: z.string().nullish(),
	displayName: z.string().nullish(),
	metadata: z.record(z.string(), z.string()).nullish(),
});
const modelGetOrgTemplatesResponse = z.looseObject({
	templates: z.record(z.string(), z.array(remoteTemplate)),
	diagnostics: z.array(z.string()).nullish(),
	hasAccessError: z.boolean().nullish(),
	hasUpstreamError: z.boolean().nullish(),
	orgHasTemplates: z.boolean().nullish(),
});
const modelTemplateSource1 = z.looseObject({
	destinationURL: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	packageVersionId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	managedEnvironment: z.string().nullish(),
	orgName: z.string().nullish(),
	projectName: z.string().nullish(),
	stackName: z.string().nullish(),
	version: numeric.nullish(),
});
const modelDeploymentWithRelatedUpdates2 = z.looseObject({
	created: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	initiator: z.string().nullish(),
	latestVersion: numeric.nullish(),
	modified: z.string().nullish(),
	pulumiOperation: z.string().nullish(),
	status: z.string().nullish(),
	version: numeric.nullish(),
});
const modelUpdateInfo2 = z.looseObject({
	latestVersion: numeric.nullish(),
	updateID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	kind: z.string().nullish(),
	lastExecuted: z.string().nullish(),
	modified: z.string().nullish(),
	nextExecution: z.string().nullish(),
	orgID: z.union([z.string().min(1), z.number().int()]).nullish(),
	paused: z.boolean().nullish(),
	scheduleCron: z.string().nullish(),
	scheduleOnce: z.string().nullish(),
});
const modelListScheduledActionsResponse = z.looseObject({
	schedules: z.array(modelScheduledAction1).nullish(),
});
const modelScheduledAction = z.looseObject({
	created: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	kind: z.string().nullish(),
	lastExecuted: z.string().nullish(),
	modified: z.string().nullish(),
	nextExecution: z.string().nullish(),
	orgID: z.union([z.string().min(1), z.number().int()]).nullish(),
	paused: z.boolean().nullish(),
	scheduleCron: z.string().nullish(),
	scheduleOnce: z.string().nullish(),
});
const modelScheduledActionHistoryEvent1 = z.looseObject({
	executed: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	result: z.string().nullish(),
	scheduledActionID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
});
const modelDeploymentRunsAs1 = z.looseObject({
	kind: z.string().nullish(),
	role: modelDeploymentRole2.nullish(),
});
const modelGetDeploymentResponse = z.looseObject({
	created: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	updateID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	updateId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const modelDriftRun1 = z.looseObject({
	created: z.string().nullish(),
	deploymentId: z.union([z.string().min(1), z.number().int()]).nullish(),
	deploymentVersion: numeric.nullish(),
	detectUpdate: modelDriftRunUpdate2.nullish(),
	driftDetected: z.boolean().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	updateId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const modelDriftRun = z.looseObject({
	created: z.string().nullish(),
	deploymentId: z.union([z.string().min(1), z.number().int()]).nullish(),
	deploymentVersion: numeric.nullish(),
	detectUpdate: modelDriftRunUpdate1.nullish(),
	driftDetected: z.boolean().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	updateID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	accessKeyId: z.union([z.string().min(1), z.number().int()]),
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
	sessionId: z.union([z.string().min(1), z.number().int()]).nullish(),
	url: z.string().nullish(),
	userCode: z.string().nullish(),
});
const requestAWSSSOSetupRequest = z.looseObject({
	accountId: z.union([z.string().min(1), z.number().int()]),
	accountRoleName: z.string(),
	environmentName: z.string().optional(),
	oidcRoleName: z.string(),
	policyArn: z.string(),
	projectName: z.string().optional(),
	region: z.string(),
	sessionId: z.union([z.string().min(1), z.number().int()]),
});
const requestAzureSetupRequest = z.looseObject({
	appDisplayName: z.string().optional(),
	appObjectId: z.union([z.string().min(1), z.number().int()]).optional(),
	armSessionId: z.union([z.string().min(1), z.number().int()]),
	azureEnvironmentInfos: z.array(jsonObject),
	graphSessionId: z.union([z.string().min(1), z.number().int()]),
	servicePrincipalId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const requestCompleteOAuthRequest = z.looseObject({
	code: z.string(),
	provider: jsonObject,
	sessionID: z.union([z.string().min(1), z.number().int()]),
});
const requestGCPSetupRequest = z.looseObject({
	gcpEnvironmentInfo: jsonObject,
	oauthSessionId: z.union([z.string().min(1), z.number().int()]),
});
const requestInitiateOAuthRequest = z.looseObject({ provider: jsonObject });
const responseInitiateOAuthResponse = z.looseObject({
	sessionID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	changeRequestId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	kind: z.string().nullish(),
	lastExecuted: z.string().nullish(),
	modified: z.string().nullish(),
	nextExecution: z.string().nullish(),
	orgID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	defaultDeploymentRoleId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	defaultEnvironmentPermission: z.string().nullish(),
	defaultRoleId: z.union([z.string().min(1), z.number().int()]).nullish(),
	defaultStackPermission: numeric.nullish(),
	environmentCount: numeric.nullish(),
	features: jsonObject.nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const responsePatchOrgAgentPoolResponse = z.looseObject({
	description: z.string().nullish(),
	name: z.string().nullish(),
});
const requestEntityInstance = z.looseObject({
	context: jsonObject,
	id: z.union([z.string().min(1), z.number().int()]),
});
const responseEntityAssignmentsResponse = z.looseObject({
	assignments: z.array(jsonObject).nullish(),
	availablePermissionSets: z.array(jsonObject).nullish(),
});
const requestUpdateEntityAssignmentRequest = z.looseObject({
	context: jsonObject,
	id: z.union([z.string().min(1), z.number().int()]),
	permissionSetId: z.union([z.string().min(1), z.number().int()]).optional(),
	userId: z.union([z.string().min(1), z.number().int()]),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	keyType: z.string().nullish(),
	name: z.string().nullish(),
	state: z.string().nullish(),
});
const requestDisableCustomerManagedKeyRequest = z.looseObject({
	destID: z.union([z.string().min(1), z.number().int()]),
});
const requestCreateCoherenceWindowSubgroupRequest = z.looseObject({
	size: z.number().int().min(1).max(65535),
});
const responseCreateCoherenceWindowSubgroupResponse = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	roleId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const responseCreateOrganizationInviteResponse = z.looseObject({
	acceptInviteUrl: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const requestResendOrganizationInviteRequest = z.looseObject({
	token: z.string().optional(),
});
const requestUpdateOrganizationMemberRequest = z.looseObject({
	fgaRoleId: z.union([z.string().min(1), z.number().int()]).optional(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	changeRequestId: z.union([z.string().min(1), z.number().int()]).nullish(),
	createdAt: z.string().nullish(),
	createdBy: jsonObject.nullish(),
	expiresAt: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	agentPoolId: z.union([z.string().min(1), z.number().int()]).optional(),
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
	agentPoolId: z.union([z.string().min(1), z.number().int()]).optional(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	isCompatibilityRole: z.boolean().nullish(),
	isOrgDefault: z.boolean().nullish(),
	modified: z.string().nullish(),
	orgId: z.union([z.string().min(1), z.number().int()]).nullish(),
	version: numeric.nullish(),
});
const requestUpdateRoleRequest = z.looseObject({
	description: z.string().optional(),
	details: jsonObject.optional(),
	name: z.string().optional(),
});
const responseSAMLOrganization = z.looseObject({
	entityId: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	githubTeamID: z.union([z.string().min(1), z.number().int()]),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	operationID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	operationID: z.union([z.string().min(1), z.number().int()]),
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
	operationID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	operationID: z.union([z.string().min(1), z.number().int()]),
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
	updateID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	updateID: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	updateId: z.union([z.string().min(1), z.number().int()]).nullish(),
	warnings: z.array(z.string()).nullish(),
});
const requestStackTag = z.looseObject({
	name: z.string().min(1),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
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

const responseStackOutputsResponse = z.looseObject({
	outputs: jsonObject.nullish(),
	state: z.string().nullish(),
	unknown: z.boolean().nullish(),
});

const responseDeploymentLogsBase = z.looseObject({
	__type: z.string().nullish(),
});

const textId = z.string().min(1);

export const pulumiEndpointInputSchemas = {
	'account.current': z.strictObject({}),
	'stacks.list': z.strictObject({
		continuationToken: z.string().min(1).optional(),
		maxResults: z.number().int().optional(),
		organization: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
		roleID: z.union([z.string().min(1), z.number().int()]).optional(),
		tagName: z.string().min(1).optional(),
		tagValue: z.string().min(1).optional(),
	}),
	'changes.listRequests': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
		count: z.number().int().optional(),
		entityId: z.union([z.string().min(1), z.number().int()]).optional(),
		entityType: z.string().min(1).optional(),
	}),
	'changes.get': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.get': z.strictObject({ orgName: z.string().min(1) }),
	'organizations.listOrgAgentPool': z.strictObject({
		orgName: z.string().min(1),
	}),
	'organizations.getAgentPool': z.strictObject({
		orgName: z.string().min(1),
		poolId: z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listAgentPoolStacks': z.strictObject({
		orgName: z.string().min(1),
		poolId: z.union([z.string().min(1), z.number().int()]),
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
		inviteID: z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listMembers': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().min(1).optional(),
		includeSuspended: z.boolean().optional(),
		type: z.enum(['backend', 'frontend', 'service-principal']).optional(),
	}),
	'organizations.getMemberTeams': z.strictObject({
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
	'organizations.listRoles': z.strictObject({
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
		roleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listTeamsWithRole': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'organizations.listUsersWithRole': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.union([z.string().min(1), z.number().int()]),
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
	'stacks.get': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getActivity': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		page: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).optional(),
	}),
	'stacks.listDeployments': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		asc: z.boolean().optional(),
		page: z.number().int().optional(),
		pageSize: z.number().int().optional(),
		sort: z.string().min(1).optional(),
	}),
	'stacks.getDeploymentMetadata': z.strictObject({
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
		scheduleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.listScheduledDeploymentHistory': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.union([z.string().min(1), z.number().int()]),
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
		deploymentId: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.getDeploymentUpdates': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		deploymentId: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.getUpdateStatusForDestroy': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.union([z.string().min(1), z.number().int()]),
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
		driftRunId: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.getDriftStatus': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getMetadata': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getPolicyGroups': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getPolicyPacks': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		mode: z.enum(['audit', 'preventative']).optional(),
	}),
	'stacks.getUpdateStatusForPreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.union([z.string().min(1), z.number().int()]),
		continuationToken: z.string().min(1).optional(),
	}),
	'stacks.getPreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.getPreviewSummary': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.getUpdateStatusForRefresh': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.union([z.string().min(1), z.number().int()]),
		continuationToken: z.string().min(1).optional(),
	}),
	'stacks.getResourceCount': z.strictObject({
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
	'stacks.getResources': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.number().int(),
	}),
	'stacks.getResource': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.number().int(),
		urn: z.string().min(1),
	}),
	'stacks.listTeams': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.getUpdateStatusForUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.union([z.string().min(1), z.number().int()]),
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
	'stacks.getUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.number().int(),
	}),
	'stacks.getPreviews': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		version: z.number().int(),
		asc: z.boolean().optional(),
		page: z.number().int().min(0).optional(),
		pageSize: z.number().int().min(0).optional(),
	}),
	'stacks.getUpdateSummary': z.strictObject({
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
			agentPoolID: z.union([z.string().min(1), z.number().int()]).optional(),
			cacheOptions: z
				.strictObject({ enable: z.boolean().optional() })
				.optional(),
			executorContext: z
				.strictObject({
					executorImage: z
						.strictObject({
							credentials: z
								.strictObject({
									password: z
										.strictObject({
											ciphertext: z.array(z.string()).optional(),
											plaintext: z.string().optional(),
											secret: z.string(),
										})
										.optional(),
									username: z.string().optional(),
								})
								.optional(),
							reference: z.string().optional(),
						})
						.optional(),
					executorRootPath: z.string().optional(),
				})
				.optional(),
			gitHub: z
				.strictObject({
					deployCommits: z.boolean().optional(),
					deployPullRequest: z.number().int().optional(),
					deployTags: z.boolean().optional(),
					installationId: z
						.union([z.string().min(1), z.number().int()])
						.optional(),
					paths: z.array(z.string()).optional(),
					previewPullRequests: z.boolean().optional(),
					pullRequestTemplate: z.boolean(),
					repository: z.string().optional(),
					reviewStackLabels: z.array(z.string()).optional(),
					tagFilters: z.array(z.string()).optional(),
				})
				.optional(),
			operationContext: z
				.strictObject({
					environmentVariables: z
						.record(
							z.string(),
							z.union([
								z.string(),
								z.strictObject({
									ciphertext: z.array(z.string()).optional(),
									plaintext: z.string().optional(),
									secret: z.string(),
								}),
							]),
						)
						.optional(),
					oidc: z
						.strictObject({
							aws: z
								.strictObject({
									duration: z.string().optional(),
									policyArns: z.array(z.string()).optional(),
									roleArn: z.string().optional(),
									sessionName: z.string().optional(),
								})
								.optional(),
							azure: z
								.strictObject({
									clientId: z
										.union([z.string().min(1), z.number().int()])
										.optional(),
									subscriptionId: z
										.union([z.string().min(1), z.number().int()])
										.optional(),
									tenantId: z
										.union([z.string().min(1), z.number().int()])
										.optional(),
								})
								.optional(),
							gcp: z
								.strictObject({
									projectId: z
										.union([z.string().min(1), z.number().int()])
										.optional(),
									providerId: z
										.union([z.string().min(1), z.number().int()])
										.optional(),
									region: z.string().optional(),
									serviceAccount: z.string().optional(),
									tokenLifetime: z.string().optional(),
									workloadPoolId: z
										.union([z.string().min(1), z.number().int()])
										.optional(),
								})
								.optional(),
						})
						.optional(),
					operation: z
						.enum([
							'update',
							'preview',
							'destroy',
							'refresh',
							'detect-drift',
							'remediate-drift',
						])
						.optional(),
					options: z
						.strictObject({
							deleteAfterDestroy: z.boolean().optional(),
							remediateIfDriftDetected: z.boolean().optional(),
							shell: z.string().optional(),
							skipInstallDependencies: z.boolean().optional(),
							skipIntermediateDeployments: z.boolean().optional(),
						})
						.optional(),
					preRunCommands: z.array(z.string()).optional(),
					role: z
						.strictObject({
							defaultIdentifier: z
								.enum([
									'member',
									'admin',
									'billing-manager',
									'reader',
									'builder',
									'maintainer',
									'stack-read',
									'stack-write',
									'stack-admin',
									'environment-read',
									'environment-write',
									'environment-admin',
									'environment-open',
									'insights-account-read',
									'insights-account-write',
									'insights-account-admin',
									'org-settings-billing',
									'org-settings-standard',
									'org-settings-read-only',
								])
								.optional(),
							id: z.union([z.string().min(1), z.number().int()]).optional(),
							name: z.string().optional(),
						})
						.optional(),
					servicePrincipal: z
						.strictObject({
							teamName: z.string().optional(),
							userId: z.union([z.string().min(1), z.number().int()]).optional(),
						})
						.optional(),
				})
				.optional(),
			sourceContext: z
				.strictObject({
					git: z
						.strictObject({
							branch: z.string().optional(),
							commit: z.string().optional(),
							gitAuth: z
								.strictObject({
									accessToken: z
										.strictObject({
											ciphertext: z.array(z.string()).optional(),
											plaintext: z.string().optional(),
											secret: z.string(),
										})
										.optional(),
									basicAuth: z
										.strictObject({
											password: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
											userName: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
										})
										.optional(),
									sshAuth: z
										.strictObject({
											password: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
											sshPrivateKey: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
										})
										.optional(),
								})
								.optional(),
							repoDir: z.string().optional(),
							repoUrl: z.string().optional(),
							tag: z.string().optional(),
						})
						.optional(),
					hg: z
						.strictObject({
							branch: z.string().optional(),
							hgAuth: z
								.strictObject({
									accessToken: z
										.strictObject({
											ciphertext: z.array(z.string()).optional(),
											plaintext: z.string().optional(),
											secret: z.string(),
										})
										.optional(),
									basicAuth: z
										.strictObject({
											password: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
											userName: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
										})
										.optional(),
									sshAuth: z
										.strictObject({
											password: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
											sshPrivateKey: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
										})
										.optional(),
								})
								.optional(),
							repoDir: z.string().optional(),
							repoUrl: z.string().optional(),
							revision: z.string().optional(),
						})
						.optional(),
					template: z
						.strictObject({
							gitAuth: z
								.strictObject({
									accessToken: z
										.strictObject({
											ciphertext: z.array(z.string()).optional(),
											plaintext: z.string().optional(),
											secret: z.string(),
										})
										.optional(),
									basicAuth: z
										.strictObject({
											password: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
											userName: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
										})
										.optional(),
									sshAuth: z
										.strictObject({
											password: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
											sshPrivateKey: z
												.strictObject({
													ciphertext: z.array(z.string()).optional(),
													plaintext: z.string().optional(),
													secret: z.string(),
												})
												.optional(),
										})
										.optional(),
								})
								.optional(),
							sourceUrl: z.string().optional(),
						})
						.optional(),
				})
				.optional(),
			tag: z.string().optional(),
			vcs: z
				.strictObject({
					deployCommits: z.boolean().optional(),
					deployPullRequest: z.number().int().optional(),
					deployTags: z.boolean().optional(),
					installationId: z
						.union([z.string().min(1), z.number().int()])
						.optional(),
					paths: z.array(z.string()).optional(),
					previewPullRequests: z.boolean().optional(),
					provider: z.string(),
					pullRequestTemplate: z.boolean().optional(),
					repository: z.string().optional(),
					tagFilters: z.array(z.string()).optional(),
				})
				.optional(),
			inheritSettings: z.boolean().optional(),
			operation: z.enum([
				'update',
				'preview',
				'destroy',
				'refresh',
				'detect-drift',
				'remediate-drift',
			]),
		}),
	}),
	'capabilities.get': z.strictObject({}),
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
		gateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'changeGates.readGate': z.strictObject({
		orgName: z.string().min(1),
		gateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'changeGates.updateGate': z.strictObject({
		orgName: z.string().min(1),
		gateID: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateChangeGateRequest,
	}),
	'changeRequests.update': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateChangeRequestRequest,
	}),
	'changeRequests.apply': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.union([z.string().min(1), z.number().int()]),
	}),
	'changeRequests.unapprove': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.union([z.string().min(1), z.number().int()]),
		body: requestUnapproveChangeRequestRequest,
	}),
	'changeRequests.approve': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.union([z.string().min(1), z.number().int()]),
		body: requestApproveChangeRequestRequest,
	}),
	'changeRequests.close': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.union([z.string().min(1), z.number().int()]),
		body: requestCloseChangeRequestRequest,
	}),
	'changeRequests.addComment': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.union([z.string().min(1), z.number().int()]),
		body: requestAddChangeRequestCommentRequest,
	}),
	'changeRequests.submit': z.strictObject({
		orgName: z.string().min(1),
		changeRequestID: z.union([z.string().min(1), z.number().int()]),
		body: requestSubmitChangeRequestRequest,
	}),
	'deployments.getStatus': z.strictObject({
		deploymentId: z.union([z.string().min(1), z.number().int()]),
	}),
	'esc.configureAws': z.strictObject({
		orgName: z.string().min(1),
		body: requestAWSSetupRequest,
	}),
	'esc.configureAwsSsoListAccounts': z.strictObject({
		orgName: z.string().min(1),
		region: z.string().optional(),
		sessionId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'esc.configureAwsSso': z.strictObject({
		orgName: z.string().min(1),
		body: requestAWSSSOSetupRequest,
	}),
	'esc.azureListAccounts': z.strictObject({
		orgName: z.string().min(1),
		armSessionId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'esc.azureSetup': z.strictObject({
		orgName: z.string().min(1),
		body: requestAzureSetupRequest,
	}),
	'esc.configureGcpListAccounts': z.strictObject({
		orgName: z.string().min(1),
		gcpOrganizationId: z
			.union([z.string().min(1), z.number().int()])
			.optional(),
		oauthSessionId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'esc.configureGcp': z.strictObject({
		orgName: z.string().min(1),
		body: requestGCPSetupRequest,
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
		roleID: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'esc.createEnvironment': z.strictObject({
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
	'esc.deleteEnvironment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
	}),
	'esc.checkEnvironment': z.strictObject({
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
		changeRequestID: z.union([z.string().min(1), z.number().int()]),
		body: z.string().min(1),
	}),
	'esc.createWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		body: requestWebhook,
	}),
	'esc.deleteWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'esc.updateWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		hookName: z.string().min(1),
		body: requestWebhook,
	}),
	'esc.redeliverWebhookEvent': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		hookName: z.string().min(1),
		event: z.string().min(1),
	}),
	'esc.pingWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'esc.getEnvironmentMetadata': z.strictObject({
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
		scheduleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'esc.updateEnvironmentSchedule': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		scheduleID: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateEnvironmentScheduleRequest,
	}),
	'esc.listEnvironmentScheduleHistory': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		scheduleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'esc.pauseEnvironmentSchedule': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		scheduleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'esc.resumeEnvironmentSchedule': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		scheduleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'esc.listEnvironmentTags': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		after: z.number().int().min(0).optional(),
		count: z.number().int().min(1).optional(),
	}),
	'esc.createEnvironmentTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		body: requestCreateEnvironmentTagRequest,
	}),
	'esc.deleteEnvironmentTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
	}),
	'esc.getEnvironmentTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
	}),
	'esc.updateEnvironmentTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
		body: requestUpdateEnvironmentTagRequest,
	}),
	'esc.listRevisionTagsRevision': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		after: z.string().optional(),
		count: z.number().int().min(1).optional(),
	}),
	'esc.createRevisionTagRevisionTags': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		body: requestCreateEnvironmentRevisionTagRequest,
	}),
	'esc.deleteRevisionTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
	}),
	'esc.readRevisionTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
	}),
	'esc.updateRevisionTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		tagName: z.string().min(1),
		body: requestUpdateEnvironmentRevisionTagRequest,
	}),
	'esc.checkEnvironmentRevision': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		version: z.string().min(1),
	}),
	'esc.retractEnvironmentRevision': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		envName: z.string().min(1),
		version: z.string().min(1),
		body: requestRetractEnvironmentRevisionRequest,
	}),
	'esc.listRevisionTagsRevisionByVersion': z.strictObject({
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
		poolId: z.union([z.string().min(1), z.number().int()]),
		force: z.boolean().optional(),
	}),
	'agentPools.patchOrgAgentPool': z.strictObject({
		orgName: z.string().min(1),
		poolId: z.union([z.string().min(1), z.number().int()]),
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
	'auditlogs.listAuditLogEvents': z.strictObject({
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
	'auditlogs.listAuditLogEventsByOrgName': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().optional(),
		endTime: z.number().int().optional(),
		eventFilter: z.string().optional(),
		format: z.string().optional(),
		startTime: z.number().int().optional(),
		userFilter: z.string().optional(),
	}),
	'auth.getPolicy': z.strictObject({
		orgName: z.string().min(1),
		issuerId: z.union([z.string().min(1), z.number().int()]),
	}),
	'auth.updatePolicy': z.strictObject({
		orgName: z.string().min(1),
		policyId: z.union([z.string().min(1), z.number().int()]),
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
		keyID: z.union([z.string().min(1), z.number().int()]),
	}),
	'cmk.disableOrganizationKey': z.strictObject({
		orgName: z.string().min(1),
		keyID: z.union([z.string().min(1), z.number().int()]),
		body: requestDisableCustomerManagedKeyRequest,
	}),
	'coherenceWindows.createSubgroup': z.strictObject({
		orgName: z.string().min(1),
		windowID: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateCoherenceWindowSubgroupRequest,
	}),
	'coherenceWindows.closeCoherenceWindowSubgroup': z.strictObject({
		orgName: z.string().min(1),
		windowID: z.union([z.string().min(1), z.number().int()]),
		subgroupID: z.union([z.string().min(1), z.number().int()]),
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
	'invites.cancelOrgInvite': z.strictObject({
		orgName: z.string().min(1),
		inviteID: z.union([z.string().min(1), z.number().int()]),
	}),
	'invites.acceptOrgInvite': z.strictObject({
		orgName: z.string().min(1),
		inviteID: z.union([z.string().min(1), z.number().int()]),
	}),
	'invites.resendOrgInvite': z.strictObject({
		orgName: z.string().min(1),
		inviteID: z.union([z.string().min(1), z.number().int()]),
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
		taskId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'neo.deleteUsageCap': z.strictObject({ orgName: z.string().min(1) }),
	'neo.getUsageCap': z.strictObject({ orgName: z.string().min(1) }),
	'neo.updateUsageCap': z.strictObject({
		orgName: z.string().min(1),
		body: requestUpdateNeoUsageCapRequest,
	}),
	'notifications.listDestinations': z.strictObject({
		orgName: z.string().min(1),
	}),
	'oidc.listOrgsOidcIssuers': z.strictObject({ orgName: z.string().min(1) }),
	'oidc.registerOidcIssuer': z.strictObject({
		orgName: z.string().min(1),
		body: requestOidcIssuerRegistrationRequest,
	}),
	'oidc.deleteIssuer': z.strictObject({
		orgName: z.string().min(1),
		issuerId: z.union([z.string().min(1), z.number().int()]),
	}),
	'oidc.getIssuer': z.strictObject({
		orgName: z.string().min(1),
		issuerId: z.union([z.string().min(1), z.number().int()]),
	}),
	'oidc.updateIssuer': z.strictObject({
		orgName: z.string().min(1),
		issuerId: z.union([z.string().min(1), z.number().int()]),
		body: requestOidcIssuerUpdateRequest,
	}),
	'oidc.regenerateThumbprints': z.strictObject({
		orgName: z.string().min(1),
		issuerId: z.union([z.string().min(1), z.number().int()]),
	}),
	'policy.listExceptions': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().optional(),
		maxResults: z.number().int().optional(),
		policy: z.string().optional(),
		policyPack: z.string().optional(),
		stack: z.string().optional(),
		status: z.array(z.enum(['active', 'removed'])).optional(),
	}),
	'policy.createException': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreatePolicyExceptionRequest,
	}),
	'policy.removeException': z.strictObject({
		orgName: z.string().min(1),
		exceptionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'policy.getException': z.strictObject({
		orgName: z.string().min(1),
		exceptionId: z.union([z.string().min(1), z.number().int()]),
	}),
	'policy.listFindings': z.strictObject({
		orgName: z.string().min(1),
		closed: z.boolean().optional(),
		body: requestAngularGridGetRowsRequest,
	}),
	'policy.getFindingsCompliance': z.strictObject({
		orgName: z.string().min(1),
		body: requestGetPolicyComplianceResultsRequest,
	}),
	'policy.getFindingsFilters': z.strictObject({
		orgName: z.string().min(1),
		closed: z.boolean().optional(),
		body: requestPolicyIssueFiltersRequest,
	}),
	'policy.getFindingsMetadata': z.strictObject({ orgName: z.string().min(1) }),
	'policy.listFindingsPolicies': z.strictObject({
		orgName: z.string().min(1),
		body: requestAngularGridGetRowsRequest,
	}),
	'policy.getFinding': z.strictObject({
		orgName: z.string().min(1),
		findingId: z.union([z.string().min(1), z.number().int()]),
	}),
	'policy.updateFinding': z.strictObject({
		orgName: z.string().min(1),
		findingId: z.union([z.string().min(1), z.number().int()]),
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
		artifacts: z.strictObject({ archive: FileInputSchema }),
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
		programID: z.union([z.string().min(1), z.number().int()]),
		body: requestRestoreDeletedStackRequest,
	}),
	'roles.create': z.strictObject({
		orgName: z.string().min(1),
		createPolicyAndRole: z.boolean().optional(),
		body: requestPermissionDescriptorBase,
	}),
	'roles.listAvailableScopes': z.strictObject({ orgName: z.string().min(1) }),
	'roles.delete': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.union([z.string().min(1), z.number().int()]),
		force: z.boolean().optional(),
	}),
	'roles.update': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateRoleRequest,
	}),
	'roles.updateOrganizationDefaultRole': z.strictObject({
		orgName: z.string().min(1),
		roleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'saml.getSamlOrganization': z.strictObject({ orgName: z.string().min(1) }),
	'saml.updateSamlOrganization': z.strictObject({
		orgName: z.string().min(1),
		body: requestUpdateSAMLOrganizationRequest,
	}),
	'saml.listSamlOrganizationAdmins': z.strictObject({
		orgName: z.string().min(1),
	}),
	'saml.updateSamlOrganizationAdmins': z.strictObject({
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
	'search.getOrgResourceSearchQuery': z.strictObject({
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
	'servicePrincipals.create': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateServicePrincipalRequest,
	}),
	'servicePrincipals.listRoles': z.strictObject({
		orgName: z.string().min(1),
		userLogin: z.string().min(1),
	}),
	'servicePrincipals.updateRoles': z.strictObject({
		orgName: z.string().min(1),
		userLogin: z.string().min(1),
		body: requestUpdateServicePrincipalRolesRequest,
	}),
	'services.create': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateServiceRequest,
	}),
	'services.delete': z.strictObject({
		orgName: z.string().min(1),
		ownerType: z.string().min(1),
		ownerName: z.string().min(1),
		serviceName: z.string().min(1),
		force: z.boolean().optional(),
	}),
	'services.update': z.strictObject({
		orgName: z.string().min(1),
		ownerType: z.string().min(1),
		ownerName: z.string().min(1),
		serviceName: z.string().min(1),
		body: requestUpdateServiceMetadataRequest,
	}),
	'services.addItems': z.strictObject({
		orgName: z.string().min(1),
		ownerType: z.string().min(1),
		ownerName: z.string().min(1),
		serviceName: z.string().min(1),
		body: requestAddServiceItemsRequest,
	}),
	'services.removeItem': z.strictObject({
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
	'teams.delete': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
	}),
	'teams.update': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
		body: requestUpdateTeamRequest,
	}),
	'teams.enableRoles': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
	}),
	'teams.deleteRole': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
		roleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'teams.updateRoles': z.strictObject({
		orgName: z.string().min(1),
		teamName: z.string().min(1),
		roleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'template.getProjectTemplate': z.strictObject({
		orgName: z.string().min(1),
		url: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
	}),
	'template.getOrgTemplateDownload': z.strictObject({
		orgName: z.string().min(1),
		url: z.string().min(1),
	}),
	'template.getOrgTemplateReadme': z.strictObject({
		orgName: z.string().min(1),
		url: z.string().min(1),
	}),
	'templates.createOrgTemplateCollection': z.strictObject({
		orgName: z.string().min(1),
		body: requestUpsertOrgTemplateSourceRequest,
	}),
	'templates.deleteOrgTemplateCollection': z.strictObject({
		orgName: z.string().min(1),
		templateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'templates.updateOrgTemplateCollection': z.strictObject({
		orgName: z.string().min(1),
		templateID: z.union([z.string().min(1), z.number().int()]),
		body: requestUpsertOrgTemplateSourceRequest,
	}),
	'registry.postPublishPackageVersion': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
		body: requestStartPackagePublishRequest,
		artifacts: z.strictObject({
			index: FileInputSchema,
			installationConfiguration: FileInputSchema,
			schema: FileInputSchema,
		}),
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
	'registry.listPolicyPackVersions': z.strictObject({
		source: z.string().min(1),
		publisher: z.string().min(1),
		name: z.string().min(1),
	}),
	'registry.getPolicyPackVersion': z.strictObject({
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
		artifacts: z.strictObject({ archive: FileInputSchema }),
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
	'stacks.create': z
		.strictObject({
			orgName: z.string().min(1),
			projectName: z.string().min(1),
			body: requestAppCreateStackRequest,
		})
		.refine(
			(v) =>
				!['teams', 'state', 'config', 'createManagedEnvironment'].some(
					(key) => v.body && Object.hasOwn(v.body, key),
				),
			{
				message:
					'Use stacks.createWithAccess to change teams, state, config, createManagedEnvironment',
			},
		),
	'stacks.delete': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		force: z.boolean().optional(),
	}),
	'stacks.getAnnotation': z.strictObject({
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
	'stacks.deletePermission': z.strictObject({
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
		scheduleID: z.union([z.string().min(1), z.number().int()]),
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
		scheduleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.updateScheduledDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateScheduledDeploymentRequest,
	}),
	'stacks.pauseScheduledDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.resumeScheduledDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.createScheduledTtlDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestCreateScheduledTTLDeploymentRequest,
	}),
	'stacks.updateScheduledTtlDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		scheduleID: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateScheduledTTLDeploymentRequest,
	}),
	'stacks.cancelDeployment': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		deploymentId: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.cancelUpdateDestroy': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.listWebhooks': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
	}),
	'stacks.createWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestWebhook,
	}),
	'stacks.deleteWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'stacks.getWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		hookName: z.string().min(1),
	}),
	'stacks.updateWebhook': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		hookName: z.string().min(1),
		body: requestWebhook,
	}),
	'stacks.getWebhookDeliveries': z.strictObject({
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
	'stacks.cancelUpdatePreview': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.cancelUpdateRefresh': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.rename': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestAppStackRenameRequest,
	}),
	'stacks.updateTags': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: jsonObject,
	}),
	'stacks.addTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		body: requestStackTag,
	}),
	'stacks.deleteTag': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		tagName: z.string().min(1),
	}),
	'stacks.updateTag': z.strictObject({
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
	'stacks.cancelUpdateUpdate': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		updateID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.getUpdates': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		'output-type': z.string().optional(),
		page: z.number().int().min(0).optional(),
		pageSize: z.number().int().min(0).optional(),
	}),
	'stacks.getStarterWorkflow': z.strictObject({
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
	'user.listOrgInvites': z.strictObject({}),
	'user.deleteIdentityProvider': z.strictObject({
		identity: z.string().optional(),
	}),
	'user.listIdentityProviderOrganizations': z.strictObject({}),
	'user.syncWithIdentityProvider': z.strictObject({
		identity: z.string().optional(),
	}),
	'user.getHasVerifiedEmail': z.strictObject({}),
	'automations.listAgentAutomations': z.strictObject({
		orgName: z.string().min(1),
		continuationToken: z.string().optional(),
		filter: z.string().optional(),
		kind: z.enum(['scheduled', 'triggered']).optional(),
		pageSize: z.number().int().optional(),
	}),
	'automations.createAgentAutomation': z.strictObject({
		orgName: z.string().min(1),
		body: requestCreateAgentAutomationV2Request,
	}),
	'automations.deleteAgentAutomation': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.union([z.string().min(1), z.number().int()]),
	}),
	'automations.getAgentAutomation': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.union([z.string().min(1), z.number().int()]),
	}),
	'automations.updateAgentAutomation': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.union([z.string().min(1), z.number().int()]),
		body: requestCreateAgentAutomationV2Request,
	}),
	'automations.updateAgentAutomationPaused': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateAgentAutomationPausedRequest,
	}),
	'automations.runAgentAutomationOnce': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.union([z.string().min(1), z.number().int()]),
	}),
	'automations.listAgentAutomationTasks': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.union([z.string().min(1), z.number().int()]),
		archived: z.boolean().optional(),
		continuationToken: z.string().optional(),
		pageSize: z.number().int().optional(),
		sortBy: z
			.enum(['lastEvent', 'created', 'status', 'name', 'tokensUsed'])
			.optional(),
		sortDirection: z.enum(['asc', 'desc']).optional(),
	}),
	'automations.rotateAgentAutomationTriggerSecret': z.strictObject({
		orgName: z.string().min(1),
		automationID: z.union([z.string().min(1), z.number().int()]),
	}),
	'stacks.createWithAccess': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		body: requestAppCreateStackRequest,
	}),
	'stacks.getOutputs': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		readingUpdateID: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'stacks.getDeploymentLogs': z.strictObject({
		orgName: z.string().min(1),
		projectName: z.string().min(1),
		stackName: z.string().min(1),
		deploymentId: z.union([z.string().min(1), z.number().int()]),
		continuationToken: z.string().optional(),
		count: z.number().int().optional(),
		job: z.number().int().optional(),
		offset: z.number().int().optional(),
		step: z.number().int().optional(),
	}),
	'esc.readEnvironment': z.strictObject({
		orgName: textId,
		projectName: textId,
		envName: textId,
	}),
	'esc.updateEnvironment': z.strictObject({
		orgName: textId,
		projectName: textId,
		envName: textId,
		body: z.string().min(1),
		ifMatch: z.string().optional(),
	}),
};
export const pulumiEndpointOutputSchemas = {
	'account.current': modelUser.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['identities', 'organizations'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'stacks.list': modelAppListStacksResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'stacks') != null,
			'Missing stacks list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['stacks'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'changes.listRequests': modelListChangeRequestsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['changeRequests'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'changes.get': modelGetChangeRequestResponse,
	'organizations.get': modelOrganization.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['repos'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'organizations.listOrgAgentPool': modelListAgentPoolsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['agentPools'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.getAgentPool': modelAgentPoolDetail.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['agents'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'organizations.listAgentPoolStacks': modelListAgentPoolStacksResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'stacks') != null,
			'Missing stacks list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['stacks'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.listOrgDeployments': modelListDeploymentResponseV2
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['deployments'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.orgDeploymentsMetadata': modelOrgDeploymentsMetadataResponse,
	'organizations.getUsageSummaryDeployCompute':
		modelGetResourceCountSummaryResponse
			.nullable()
			.nullable()
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['summary'].every((name) => Array.isArray(Reflect.get(v, name)))),
				'Missing required collection',
			),
	'organizations.getDeployUsageReport': z.array(modelUsageRecord),
	'organizations.getUsageSummaryDiscoveredResourceHours':
		modelGetResourceCountSummaryResponse
			.nullable()
			.nullable()
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['summary'].every((name) => Array.isArray(Reflect.get(v, name)))),
				'Missing required collection',
			),
	'organizations.listOrgInvites': modelListOrganizationInvitesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['invites'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.getOrgInvite': modelOrganizationSummaryWithRole,
	'organizations.listMembers': modelListOrganizationMembersResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['members'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.getMemberTeams': modelGetOrganizationMemberTeamsResponse,
	'organizations.getPackageUsedByStacks': modelPackageUsageResponse,
	'organizations.listPolicyGroups': modelAppListPolicyGroupsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['policyGroups'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'organizations.getPolicyGroupMetadata': modelPolicyGroupMetadata,
	'organizations.getPolicyGroup': modelPolicyGroup.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['accounts', 'appliedPolicyPacks', 'stacks'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'organizations.listPolicyGroupAccounts': modelListPolicyGroupAccountsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['accounts'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.listPolicyGroupStacks': modelListPolicyGroupStacksResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'stacks') != null,
			'Missing stacks list',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['stacks'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.listPolicyPacksOrgs': modelAppListPolicyPacksResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['policyPacks'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.getPolicyPack': modelAppGetPolicyPackResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['policies'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'organizations.getUsageSummaryResourceHours':
		modelGetResourceCountSummaryResponse
			.nullable()
			.nullable()
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['summary'].every((name) => Array.isArray(Reflect.get(v, name)))),
				'Missing required collection',
			),
	'organizations.listRoles': modelListRolesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['roles'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.getRole': modelPermissionDescriptorRecord,
	'organizations.listTeamsWithRole': modelListTeamsWithRoleResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['teams'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.listUsersWithRole': modelListUsersWithRoleResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['users'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.listServices': modelListServicesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['services'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.getService': modelGetServiceResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['items'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'organizations.listTeams': modelListTeamsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['teams'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.getTeam': modelTeam,
	'organizations.listTeamRoles': modelListTeamRolesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['roles'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'organizations.getOrgTemplates': modelGetOrgTemplatesResponse,
	'organizations.getOrgTemplateCollections':
		modelGetOrgTemplateSourcesResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['sources'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'registry.listPackages': modelListPackagesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['packages'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'registry.listTemplates': modelListTemplatesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['templates'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'registry.listTerraformModules': modelListTerraformModulesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['modules'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'stacks.get': modelAppStack,
	'stacks.getActivity': modelGetStackActivityResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['activity'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'stacks.listDeployments': modelListDeploymentResponseV2
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['deployments'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'stacks.getDeploymentMetadata': modelStackDeploymentsMetadataResponse,
	'stacks.listScheduledDeployment': modelListScheduledActionsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['schedules'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'stacks.readScheduledDeployment': modelScheduledAction,
	'stacks.listScheduledDeploymentHistory':
		modelListScheduledActionHistoryResponse
			.refine(
				(value) =>
					value !== null &&
					typeof value === 'object' &&
					(Array.isArray(value) || Object.keys(value).length > 0),
				'Missing collection response',
			)
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['scheduleHistoryEvents'].every((name) =>
							Array.isArray(Reflect.get(v, name)),
						)),
				'Missing required collection',
			),
	'stacks.getDeploymentVersion': modelGetDeploymentResponse,
	'stacks.getDeployment': modelGetDeploymentResponse,
	'stacks.getDeploymentUpdates': z.array(modelUpdateInfo),
	'stacks.getUpdateStatusForDestroy': modelAppUpdateResults.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['events'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'stacks.listDownstreamStackReferences':
		modelListDownstreamStackReferencesResponse
			.refine(
				(value) =>
					value !== null &&
					typeof value === 'object' &&
					(Array.isArray(value) || Object.keys(value).length > 0),
				'Missing collection response',
			)
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['referencedStacks'].every((name) =>
							Array.isArray(Reflect.get(v, name)),
						)),
				'Missing required collection',
			),
	'stacks.listDriftRuns': modelListDriftRunsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['driftRuns'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'stacks.getDriftRun': modelDriftRun,
	'stacks.getDriftStatus': modelStackDriftStatus,
	'stacks.getMetadata': modelStackMetadata,
	'stacks.getPolicyGroups': modelAppListPolicyGroupsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['policyGroups'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'stacks.getPolicyPacks': modelAppGetStackPolicyPacksResponse,
	'stacks.getUpdateStatusForPreview': modelAppUpdateResults.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['events'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'stacks.getPreview': modelUpdateInfo,
	'stacks.getPreviewSummary': modelUpdateSummary,
	'stacks.getUpdateStatusForRefresh': modelAppUpdateResults.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['events'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'stacks.getResourceCount': modelGetStackResourceCountResponse,
	'stacks.getLatestStackResources': modelGetStackResourcesResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['resources'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'stacks.getLatestStackResource': modelGetStackResourceResponse,
	'stacks.getResources': modelGetStackResourcesResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['resources'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'stacks.getResource': modelGetStackResourceResponse,
	'stacks.listTeams': modelListTeamsByStackResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['teams'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'stacks.getUpdateStatusForUpdate': modelAppUpdateResults.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['events'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'stacks.getLatestStackUpdate': modelUpdateInfo,
	'stacks.getLatestStackPreviews': modelGetStackUpdatesResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['updates'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'stacks.getLatestUpdateTimeline': modelGetUpdateTimelineResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['collatedUpdateEvents', 'previews'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'stacks.getUpdate': modelUpdateInfo,
	'stacks.getPreviews': modelGetStackUpdatesResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['updates'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'stacks.getUpdateSummary': modelUpdateSummary,
	'stacks.getUpdateTimeline': modelGetUpdateTimelineResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['collatedUpdateEvents', 'previews'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'stacks.listUpstreamStackReferences':
		modelListDownstreamStackReferencesResponse
			.refine(
				(value) =>
					value !== null &&
					typeof value === 'object' &&
					(Array.isArray(value) || Object.keys(value).length > 0),
				'Missing collection response',
			)
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['referencedStacks'].every((name) =>
							Array.isArray(Reflect.get(v, name)),
						)),
				'Missing required collection',
			),
	'deployments.create': z.looseObject({
		id: z.union([z.string().min(1), z.number().int()]),
		version: numeric.nullish(),
		consoleUrl: z.string().nullish(),
	}),
	'capabilities.get': responseAppCapabilitiesResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['capabilities'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'changeGates.listGates': responseListChangeGatesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['gates'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'changeGates.createGate': z.union([
		responseChangeGate,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'changeGates.deleteGate': z.null(),
	'changeGates.readGate': responseChangeGate,
	'changeGates.updateGate': responseChangeGate,
	'changeRequests.update': z.null(),
	'changeRequests.apply': z.union([
		responseChangeRequestApplyResult,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'changeRequests.unapprove': z.null(),
	'changeRequests.approve': z.null(),
	'changeRequests.close': z.null(),
	'changeRequests.addComment': z.null(),
	'changeRequests.submit': z.null(),
	'deployments.getStatus': z.string(),
	'esc.configureAws': z.union([
		responseCloudSetupResult,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'esc.configureAwsSsoListAccounts': responseListCloudAccountsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['accounts'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'esc.configureAwsSso': z.union([
		responseCloudSetupResult,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'esc.azureListAccounts': responseListCloudAccountsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['accounts'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'esc.azureSetup': z.union([
		responseCloudSetupResult,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'esc.configureGcpListAccounts': responseListCloudAccountsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['accounts'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'esc.configureGcp': z.union([
		responseCloudSetupResult,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'esc.getContextSchema': responseContextSchema,
	'esc.listEnvironmentsEsc': responseListEnvironmentsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['environments'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'esc.listOrgEnvironmentsEsc': responseListEnvironmentsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['environments'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'esc.createEnvironment': z.null(),
	'esc.restoreEnvironment': z.null(),
	'esc.listAllEnvironmentTagsEsc': z.record(z.string(), z.array(z.string())),
	'esc.deleteEnvironment': z.null(),
	'esc.checkEnvironment': responseCheckEnvironmentResponse,
	'esc.cloneEnvironment': z.null(),
	'esc.createEnvironmentDraft': responseChangeRequestRef,
	'esc.updateEnvironmentDraft': responseChangeRequestRef,
	'esc.createWebhook': z.union([
		responseWebhookResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'esc.deleteWebhook': z.null(),
	'esc.updateWebhook': responseWebhookResponse,
	'esc.redeliverWebhookEvent': z.union([
		responseWebhookDelivery,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'esc.pingWebhook': z.union([
		responseWebhookDelivery,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'esc.getEnvironmentMetadata': responseEnvironmentMetadata,
	'esc.reassignEnvironmentOwnership': z.union([
		responseUserInfo,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'esc.createEnvironmentSchedule': z.union([
		responseScheduledAction,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'esc.deleteEnvironmentSchedule': z.null(),
	'esc.updateEnvironmentSchedule': responseScheduledAction,
	'esc.listEnvironmentScheduleHistory':
		responseListScheduledActionHistoryResponse
			.refine(
				(value) =>
					value !== null &&
					typeof value === 'object' &&
					(Array.isArray(value) || Object.keys(value).length > 0),
				'Missing collection response',
			)
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['scheduleHistoryEvents'].every((name) =>
							Array.isArray(Reflect.get(v, name)),
						)),
				'Missing required collection',
			),
	'esc.pauseEnvironmentSchedule': z.null(),
	'esc.resumeEnvironmentSchedule': z.null(),
	'esc.listEnvironmentTags': responseListEnvironmentTagsResponse.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'esc.createEnvironmentTag': responseEnvironmentTag,
	'esc.deleteEnvironmentTag': z.null(),
	'esc.getEnvironmentTag': responseEnvironmentTag,
	'esc.updateEnvironmentTag': responseEnvironmentTag,
	'esc.listRevisionTagsRevision': responseListEnvironmentRevisionTagsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['tags'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'esc.createRevisionTagRevisionTags': z.null(),
	'esc.deleteRevisionTag': z.null(),
	'esc.readRevisionTag': responseEnvironmentRevisionTag,
	'esc.updateRevisionTag': z.null(),
	'esc.checkEnvironmentRevision': responseCheckEnvironmentResponse,
	'esc.retractEnvironmentRevision': z.null(),
	'esc.listRevisionTagsRevisionByVersion':
		responseListEnvironmentRevisionTagsResponse
			.refine(
				(value) =>
					value !== null &&
					typeof value === 'object' &&
					(Array.isArray(value) || Object.keys(value).length > 0),
				'Missing collection response',
			)
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['tags'].every((name) => Array.isArray(Reflect.get(v, name)))),
				'Missing required collection',
			),
	'esc.listProvidersEsc': responseListProvidersResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['providers'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'esc.getProviderSchemaEsc': responseProviderSchema,
	'esc.listRotators': responseListRotatorsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['rotators'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'esc.getRotatorSchema': responseProviderSchema,
	'insights.getGraphQuerySchema': responseGraphSchemaResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['edgeTypes', 'metricOps', 'nodeTypes'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'insights.graphQuery': responseGraphQueryResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['edges', 'nodes'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'orgs.updateOrganizationSettings': responseOrganizationMetadata,
	'agentPools.createOrgAgentPool': z.union([
		responseCreateAccessTokenResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'agentPools.deleteOrgAgentPool': z.null(),
	'agentPools.patchOrgAgentPool': responsePatchOrgAgentPoolResponse,
	'assignments.listEntityAssignments': responseEntityAssignmentsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['assignments', 'availablePermissionSets'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'assignments.updateEntityAssignment': z.union([
		responseUpdateEntityAssignmentResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'auditlogs.listAuditLogEvents': responseResponseAuditLogs
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['auditLogEvents'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'auditlogs.listAuditLogEventTypes': responseListAuditLogEventTypesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['eventTypes'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'auditlogs.getAuditLogsReaderKind': z.string(),
	'auditlogs.listAuditLogEventsByOrgName': responseResponseAuditLogs
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['auditLogEvents'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'auth.getPolicy': responseAuthPolicy.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['policies'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'auth.updatePolicy': responseAuthPolicy,
	'billing.startOrganizationTrial': z.union([
		responseStartOrganizationTrialResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'bulkTransfer.transferAllStacks': z.union([
		z.string(),
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'cmk.listOrganizationKeys': z.array(jsonObject),
	'cmk.createOrganizationKey': z.union([
		responseCustomerManagedKey,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'cmk.disableAllOrganizationKeys': z.null(),
	'cmk.listOrganizationKeyMigrations': z.array(jsonObject),
	'cmk.retryOrganizationKeyMigrations': z.null(),
	'cmk.setDefaultOrganizationKey': z.null(),
	'cmk.disableOrganizationKey': z.null(),
	'coherenceWindows.createSubgroup': z.union([
		responseCreateCoherenceWindowSubgroupResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'coherenceWindows.closeCoherenceWindowSubgroup': z.null(),
	'deployments.pauseOrgDeployments': z.null(),
	'deployments.resumeOrgDeployments': z.null(),
	'hooks.listOrganizationWebhooks': z.array(jsonObject),
	'hooks.createOrganizationWebhook': z.union([
		responseWebhookResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'hooks.deleteOrganizationWebhook': z.null(),
	'hooks.getOrganizationWebhook': responseWebhookResponse,
	'hooks.updateOrganizationWebhook': responseWebhookResponse,
	'hooks.getOrganizationWebhookDeliveries': z.array(jsonObject),
	'hooks.redeliverOrganizationWebhookEvent': z.union([
		responseWebhookDelivery,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'hooks.pingOrganizationWebhook': z.union([
		responseWebhookDelivery,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'insightsScans.getUsageSummaryInsightsScans':
		responseGetResourceCountSummaryResponse
			.nullable()
			.nullable()
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['summary'].every((name) => Array.isArray(Reflect.get(v, name)))),
				'Missing required collection',
			),
	'invites.batchCreateOrgInviteEmail': z.union([
		responseBatchCreateOrganizationInviteResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'invites.cancelOrgInvite': z.null(),
	'invites.acceptOrgInvite': z.null(),
	'invites.resendOrgInvite': z.null(),
	'members.deleteOrganizationMember': z.null(),
	'members.updateOrganizationMember': z.null(),
	'members.addOrganizationMember': z.union([
		responseOrganizationMember,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'members.setSoleOrganizationAdmin': z.null(),
	'metadata.getOrganizationMetadata': responseOrganizationMetadata,
	'neo.getOrgNeoTokenBudget': responseOrgNeoTokenBudget,
	'neo.deleteUsageCap': z.null(),
	'neo.getUsageCap': responseNeoUsageCap.nullable().nullable(),
	'neo.updateUsageCap': responseNeoUsageCap,
	'notifications.listDestinations': responseListNotificationDestinationsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['destinations'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'oidc.listOrgsOidcIssuers': responseListOidcIssuersResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['oidcIssuers'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'oidc.registerOidcIssuer': z.union([
		responseOidcIssuerRegistrationResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'oidc.deleteIssuer': z.null(),
	'oidc.getIssuer': responseOidcIssuerRegistrationResponse,
	'oidc.updateIssuer': responseOidcIssuerRegistrationResponse,
	'oidc.regenerateThumbprints': z.union([
		responseOidcIssuerRegistrationResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'policy.listExceptions': responseListPolicyExceptionsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['exceptions'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'policy.createException': z.union([
		responsePolicyException,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'policy.removeException': responsePolicyException,
	'policy.getException': responsePolicyException.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['match'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'policy.listFindings': responseListPolicyIssuesResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['groupData', 'policyIssues'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'policy.getFindingsCompliance':
		responseGetPolicyComplianceResultsResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['columns', 'rows'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'policy.getFindingsFilters': responsePolicyIssueFiltersResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['values'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'policy.getFindingsMetadata': responsePolicyResultsMetadata,
	'policy.listFindingsPolicies': responseListPoliciesComplianceResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['policies'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'policy.getFinding': responseGetPolicyIssueResponse,
	'policy.updateFinding': responseGetPolicyIssueResponse,
	'policygroups.newPolicyGroup': z.null(),
	'policygroups.previewAccountMatchRule':
		responsePreviewAccountMatchRuleResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['accounts'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'policygroups.previewStackMatchRule':
		responsePreviewStackMatchRuleResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['stacks'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'policygroups.deletePolicyGroup': z.null(),
	'policygroups.updatePolicyGroup': z.null(),
	'policygroups.batchUpdatePolicyGroup': z.null(),
	'policypacks.createPolicyPack': z.union([
		responseAppCreatePolicyPackResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'policypacks.deletePolicyPackOrgsPolicypacks': z.null(),
	'policypacks.deletePolicyPackVersion': z.null(),
	'policypacks.completePolicyPack': z.null(),
	'policypacks.getPolicyPackConfigSchema':
		responseAppGetPolicyPackConfigSchemaResponse,
	'registry.getOrgRegistryPolicyPack':
		responseGetRegistryPolicyPackVersionResponse,
	'restoreStack.listDeletedStacks': responseListDeletedStacksResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['deletedStacks'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'restoreStack.restoreDeletedStack': z.null(),
	'roles.create': z.union([
		responsePermissionDescriptorRecord,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'roles.listAvailableScopes': z.record(
		z.string(),
		z.array(
			z.looseObject({
				name: z.string(),
				scopes: z.array(
					z.looseObject({
						name: z.string(),
						metadata: z
							.looseObject({ description: z.string().optional() })
							.optional(),
					}),
				),
			}),
		),
	),
	'roles.delete': z.null(),
	'roles.update': responsePermissionDescriptorRecord,
	'roles.updateOrganizationDefaultRole': z.null(),
	'saml.getSamlOrganization': responseSAMLOrganization,
	'saml.updateSamlOrganization': responseSAMLOrganization,
	'saml.listSamlOrganizationAdmins': responseListSAMLOrganizationAdminsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['samlAdmins'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'saml.updateSamlOrganizationAdmins': z.null(),
	'search.getResourceColumnFilterSet': jsonObject,
	'search.getResourceDashboardAggregations': responseResourceSearchResult,
	'search.getNaturalLanguageQuery': responseGetNaturalLanguageQueryResponse,
	'search.getOrgResourceSearchQuery': responseResourceSearchResult,
	'servicePrincipals.create': z.union([
		responseOrganizationMember,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'servicePrincipals.listRoles': responseListServicePrincipalRolesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['roles'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'servicePrincipals.updateRoles': responseListServicePrincipalRolesResponse,
	'services.create': z.union([
		responseService,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'services.delete': z.null(),
	'services.update': responseService,
	'services.addItems': z.null(),
	'services.removeItem': z.null(),
	'teams.createGitHubTeam': z.union([
		responseTeam,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'teams.createPulumiTeam': z.union([
		responseTeam,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'teams.delete': z.null(),
	'teams.update': z.null(),
	'teams.enableRoles': z.union([
		responsePermissionDescriptorRecord,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'teams.deleteRole': z.null(),
	'teams.updateRoles': z.null(),
	'template.getProjectTemplate': jsonObject,
	'template.getOrgTemplateDownload': FileOutputSchema,
	'template.getOrgTemplateReadme': z.string(),
	'templates.createOrgTemplateCollection': z.union([
		responseTemplateSource,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'templates.deleteOrgTemplateCollection': z.null(),
	'templates.updateOrgTemplateCollection': responseTemplateSource,
	'registry.postPublishPackageVersion': z.union([
		responseStartPackagePublishResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'registry.deletePublishPackageVersion': z.null(),
	'registry.getPackageVersion': responsePackageMetadata,
	'registry.postPublishPackageVersionComplete': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'registry.getPackageDocs': responseGetPackageDocsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['description'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'registry.getPackageExamples': responseGetPackageExamplesResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['examples'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'registry.getPackageInstallation':
		responseGetPackageInstallationResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['content'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'registry.getPackageNav': responseGetPackageNavResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['modules'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'registry.getPackageReadme': responseGetPackageReadmeResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['content'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'registry.listPolicyPacksPost': responseListPolicyPacksResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['policyPacks'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'registry.listPolicyPackVersions': responseListPolicyPacksResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['policyPacks'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'registry.getPolicyPackVersion': responseGetRegistryPolicyPackVersionResponse,
	'registry.listTemplateVersions': responseListTemplateVersionsResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['templates'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'registry.postPublishTemplateVersion': z.union([
		responseStartTemplatePublishResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'registry.deleteTemplateVersion': z.null(),
	'registry.getTemplateVersion': responseGetTemplateResponse,
	'registry.postPublishTemplateVersionComplete': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'registry.getTemplateReadme': responseGetTemplateReadmeResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['content'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'registry.listTerraformModuleVersions':
		responseListTerraformModuleVersionsResponse
			.refine(
				(value) =>
					value !== null &&
					typeof value === 'object' &&
					(Array.isArray(value) || Object.keys(value).length > 0),
				'Missing collection response',
			)
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['versions'].every((name) => Array.isArray(Reflect.get(v, name)))),
				'Missing required collection',
			),
	'registry.deleteTerraformModuleVersion': z.null(),
	'registry.getTerraformModuleVersion': responseGetTerraformModuleResponse,
	'stacks.create': responseAppCreateStackResponse,
	'stacks.delete': z.null(),
	'stacks.getAnnotation': jsonObject,
	'stacks.upsertStacksAnnotations': z.null(),
	'stacks.deletePermission': z.null(),
	'stacks.clearProjectCache': z.null(),
	'stacks.createScheduledDriftDeployment': z.union([
		responseScheduledAction,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.updateScheduledDriftDeployment': z.union([
		responseScheduledAction,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.pauseStackDeployments': z.null(),
	'stacks.resumeStackDeployments': z.null(),
	'stacks.createScheduledDeployment': z.union([
		responseScheduledAction,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.deleteScheduledDeployment': z.null(),
	'stacks.updateScheduledDeployment': z.union([
		responseScheduledAction,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.pauseScheduledDeployment': z.null(),
	'stacks.resumeScheduledDeployment': z.null(),
	'stacks.createScheduledTtlDeployment': z.union([
		responseScheduledAction,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.updateScheduledTtlDeployment': z.union([
		responseScheduledAction,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.cancelDeployment': z.null(),
	'stacks.cancelUpdateDestroy': z.null(),
	'stacks.listWebhooks': z.array(jsonObject),
	'stacks.createWebhook': z.union([
		responseWebhookResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.deleteWebhook': z.null(),
	'stacks.getWebhook': responseWebhookResponse,
	'stacks.updateWebhook': responseWebhookResponse,
	'stacks.getWebhookDeliveries': z.array(jsonObject),
	'stacks.redeliverStackWebhookEvent': z.union([
		responseWebhookDelivery,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.pingStackWebhook': z.union([
		responseWebhookDelivery,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.reassignStackOwnership': z.union([
		responseUserInfo,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.cancelUpdatePreview': z.null(),
	'stacks.cancelUpdateRefresh': z.null(),
	'stacks.rename': responseAppImportStackResponse,
	'stacks.updateTags': z.null(),
	'stacks.addTag': z.null(),
	'stacks.deleteTag': z.null(),
	'stacks.updateTag': z.null(),
	'stacks.transferStack': z.null(),
	'stacks.cancelUpdateUpdate': z.null(),
	'stacks.getUpdates': jsonObject,
	'stacks.getStarterWorkflow': responseGetStackStarterWorkflowResponse,
	'user.listGitHubOrganizationTeams':
		responseListGitHubOrganizationTeamsResponse
			.refine(
				(value) =>
					value !== null &&
					typeof value === 'object' &&
					(Array.isArray(value) || Object.keys(value).length > 0),
				'Missing collection response',
			)
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['teams'].every((name) => Array.isArray(Reflect.get(v, name)))),
				'Missing required collection',
			),
	'user.getDefaultOrganization':
		responseAppGetDefaultOrganizationResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['Messages'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'user.updateDefaultOrganization': z.null(),
	'user.deletePendingEmailChange': z.null(),
	'user.getLatestPendingEmailChange':
		responseGetPendingEmailVerificationResponse.nullable().nullable(),
	'user.listOrgInvites': responseListOrganizationInvitesResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['invites'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'user.deleteIdentityProvider': responseUser,
	'user.listIdentityProviderOrganizations':
		responseListGitHubOrganizationsResponse
			.refine(
				(value) =>
					value !== null &&
					typeof value === 'object' &&
					(Array.isArray(value) || Object.keys(value).length > 0),
				'Missing collection response',
			)
			.refine(
				(v) =>
					v === null ||
					(typeof v === 'object' &&
						['organizations'].every((name) =>
							Array.isArray(Reflect.get(v, name)),
						)),
				'Missing required collection',
			),
	'user.syncWithIdentityProvider': z.union([
		responseUser,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'user.getHasVerifiedEmail': z.boolean(),
	'automations.listAgentAutomations': responseListAgentAutomationsV2Response
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['automations'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'automations.createAgentAutomation': z.union([
		responseAgentAutomationV2,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'automations.deleteAgentAutomation': z.null(),
	'automations.getAgentAutomation': responseAgentAutomationV2.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['notificationTargets'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'automations.updateAgentAutomation': responseAgentAutomationV2,
	'automations.updateAgentAutomationPaused': responseAgentAutomationV2,
	'automations.runAgentAutomationOnce': z.union([
		responseAgentAutomationV2,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'automations.listAgentAutomationTasks': responseListAgentTasksResponse
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		)
		.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['tasks'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'automations.rotateAgentAutomationTriggerSecret': z.union([
		responseAgentAutomationV2TriggerSecretResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.createWithAccess': z.union([
		responseAppCreateStackResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'stacks.getOutputs': z.looseObject({
		outputs: z.record(z.string(), z.json()).optional(),
	}),
	'stacks.getDeploymentLogs': z.looseObject({
		lines: z
			.array(
				z.looseObject({
					line: z.string().optional(),
					header: z.string().optional(),
				}),
			)
			.optional(),
		nextToken: z.string().nullish(),
		nextOffset: z.number().nullish(),
	}),
	'esc.readEnvironment': z.object({
		yaml: z.string(),
		etag: z.string().optional(),
	}),
	'esc.updateEnvironment': z.looseObject({
		diagnostics: z.array(z.json()).optional(),
	}),
};
