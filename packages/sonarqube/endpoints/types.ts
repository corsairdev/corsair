// SonarQube leaves fields inside extension maps open across editions and versions.
import { FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const numeric = z.union([z.number(), z.string()]);

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const requestBoundProjectCreateRestRequest = z.looseObject({
	projectKey: z.string(),
	projectName: z.string(),
	devOpsPlatformSettingId: z.union([z.string().min(1), z.number().int()]),
	repositoryIdentifier: z.string(),
	projectIdentifier: z.string().optional(),
	newCodeDefinitionType: z.string().optional(),
	newCodeDefinitionValue: z.string().optional(),
	monorepo: z.boolean(),
	summaryCommentEnabled: z.boolean().optional(),
	inlineAnnotationsEnabled: z.boolean().optional(),
});
const responseBoundProjectCreateRestResponse = z.looseObject({
	projectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	bindingId: z.union([z.string().min(1), z.number().int()]).nullish(),
	newProjectCreated: z.boolean().nullish(),
});
const responseUsersSearchRestResponse = z.looseObject({
	users: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const requestUserCreateRestRequest = z.looseObject({
	email: z.string().optional(),
	local: z.boolean().optional(),
	login: z.string(),
	name: z.string(),
	password: z.string().optional(),
	scmAccounts: z.array(z.string()).optional(),
});
const responseUserRestResponseForAdmins = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	login: z.string().nullish(),
	name: z.string().nullish(),
	email: z.string().nullish(),
	active: z.boolean().nullish(),
	local: z.boolean().nullish(),
	managed: z.boolean().nullish(),
	externalLogin: z.string().nullish(),
	externalProvider: z.string().nullish(),
	externalId: z.union([z.string().min(1), z.number().int()]).nullish(),
	avatar: z.string().nullish(),
	sonarQubeLastConnectionDate: z.string().nullish(),
	sonarLintLastConnectionDate: z.string().nullish(),
	scmAccounts: z.array(z.string()).nullish(),
});
const requestCreatePullRequestJobRequest = z.looseObject({
	projectKey: z.string(),
	pullRequestKey: z.string(),
	repositoryUrl: z.string().optional(),
	issueKeys: z.array(z.string()),
});
const responseJob = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	projectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	branchId: z.union([z.string().min(1), z.number().int()]).nullish(),
	status: z.string().nullish(),
	subStatus: z.string().nullish(),
	analysisType: z.string().nullish(),
	triggerType: z.string().nullish(),
	startTime: numeric.nullish(),
	durationSeconds: numeric.nullish(),
	consumedCredits: numeric.nullish(),
	requestTime: numeric.nullish(),
	updatedAt: numeric.nullish(),
});
const requestCreateBacklogJobRequest = z.looseObject({
	projectKey: z.string(),
	repositoryUrl: z.string().optional(),
	branch: z.string().optional(),
	issueKeys: z.array(z.string()),
	agentTask: z.enum(['SONAR_REPORT', 'HUNTER_FIX']).optional(),
});
const requestFixSuggestionPostRequest = z.looseObject({
	projectKey: z.string().optional(),
	issueId: z.union([z.string().min(1), z.number().int()]).optional(),
	issue: jsonObject.optional(),
});
const responseFixSuggestionResponse = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	issueId: z.union([z.string().min(1), z.number().int()]).nullish(),
	explanation: z.string().nullish(),
	changes: z.array(jsonObject).nullish(),
});
const responseDashboardsResponse = z.looseObject({
	dashboards: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const requestCreateDashboardRequest = z.looseObject({
	name: z.string(),
	layout: z.string(),
	resourceType: z.enum(['project', 'portfolio']),
	resourceId: z.union([z.string().min(1), z.number().int()]),
	description: z.string().optional(),
});
const responseDashboardResponse = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	layout: z.string().nullish(),
	description: z.string().nullish(),
	createdAt: numeric.nullish(),
	updatedAt: numeric.nullish(),
	createdById: z.union([z.string().min(1), z.number().int()]).nullish(),
	resourceType: z.string().nullish(),
	resourceId: z.union([z.string().min(1), z.number().int()]).nullish(),
	updatedById: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const responseGroupsSearchRestResponse = z.looseObject({
	groups: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const requestGroupCreateRestRequest = z.looseObject({
	name: z.string(),
	description: z.string().optional(),
});
const responseGroupRestResponse = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	managed: z.boolean().nullish(),
	default: z.boolean().nullish(),
});
const responseGroupsMembershipSearchRestResponse = z.looseObject({
	groupMemberships: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const requestGroupMembershipCreateRestRequest = z.looseObject({
	userId: z.union([z.string().min(1), z.number().int()]).optional(),
	groupId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const responseGroupMembershipRestResponse = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	groupId: z.union([z.string().min(1), z.number().int()]).nullish(),
	userId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const responseSdkListResponse = z.looseObject({
	sdks: z.array(jsonObject).nullish(),
});
const requestPostSdkBody = z.looseObject({
	organizationId: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string(),
	targetComponentId: z.union([z.string().min(1), z.number().int()]),
	sdkKey: z.string(),
	sdkBoundaryDescriptors: z.array(jsonObject),
});
const responseSdk = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	targetComponentId: z.union([z.string().min(1), z.number().int()]).nullish(),
	sdkKey: z.string().nullish(),
	sdkBoundaryDescriptors: z.array(jsonObject).nullish(),
});
const responseProjectRelationshipPagedResponse = z.looseObject({
	projectRelationships: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const requestPostProjectRelationshipBody = z.looseObject({
	projectId: z.union([z.string().min(1), z.number().int()]),
	boundaryKey: z.string(),
	targetComponentId: z.union([z.string().min(1), z.number().int()]),
	targetEntryPointKey: z.string(),
});
const responseProjectRelationship = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	projectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	boundaryKey: z.string().nullish(),
	targetComponentId: z.union([z.string().min(1), z.number().int()]).nullish(),
	targetEntryPointKey: z.string().nullish(),
	origin: z.string().nullish(),
});
const responseGetProjectIntendedArchitecturesResponse = z.looseObject({
	intendedArchitectures: z.array(jsonObject).nullish(),
});
const requestCreateProjectIntendedArchitecturesRequest = z.looseObject({
	projectId: z.union([z.string().min(1), z.number().int()]),
	perspectives: z.array(jsonObject),
});
const responseIntendedArchitectureResource = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	perspectives: z.array(jsonObject).nullish(),
});
const responseGetProjectDirectivesResponse = z.looseObject({
	projectDirectives: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const requestCreateProjectDirectiveRequest = z.looseObject({
	projectId: z.union([z.string().min(1), z.number().int()]),
	type: z.enum(['REMOVE_EDGE', 'RENAME_NODE', 'MOVE_NODE']),
	ecosystem: z.enum([
		'java',
		'js',
		'ts',
		'py',
		'cs',
		'go',
		'rust',
		'kotlin',
		'c',
		'cpp',
	]),
	graphType: z.enum(['file_graph', 'namespace_graph']),
	fromNodeKey: z.string(),
	toNodeKey: z.string(),
	graphPerspective: z.string().optional(),
	description: z.string().optional(),
	origin: z.string().optional(),
});
const responseProjectDirective = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	projectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	type: z.string().nullish(),
	ecosystem: z.string().nullish(),
	graphType: z.string().nullish(),
	fromNodeKey: z.string().nullish(),
	toNodeKey: z.string().nullish(),
	graphPerspective: z.string().nullish(),
	description: z.string().nullish(),
	origin: z.string().nullish(),
});
const requestPostPattern = z.looseObject({
	organizationId: z.union([z.string().min(1), z.number().int()]),
	name: z.string(),
	pattern: jsonObject,
});
const responseArchitecturePattern = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	pattern: jsonObject.nullish(),
});
const responseOrganizationPlaceholderListResponse = z.looseObject({
	placeholders: z.array(jsonObject).nullish(),
});
const requestPostOrganizationPlaceholderBody = z.looseObject({
	organizationId: z.union([z.string().min(1), z.number().int()]).optional(),
	displayName: z.string(),
	type: z.enum(['APP', 'DB', 'QUEUE', 'OTHER']).optional(),
});
const responseOrganizationPlaceholder = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	displayName: z.string().nullish(),
	type: z.string().nullish(),
});
const responseOrganizationModelsResponse = z.looseObject({
	results: z.array(jsonObject).nullish(),
});
const requestPostOrganizationModel = z.looseObject({
	organizationId: z.union([z.string().min(1), z.number().int()]),
	graph: jsonObject,
});
const responseOrganizationModel = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	graph: jsonObject.nullish(),
	lastUpdate: z.string().nullish(),
});
const responseDirectivePagedResponse = z.looseObject({
	directives: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const requestPostDirectiveBody = z.looseObject({
	projectId: z.union([z.string().min(1), z.number().int()]),
	directiveData: jsonObject,
	origin: z.string().optional(),
});
const responseDirective = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	projectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	directiveData: jsonObject.nullish(),
	origin: z.string().nullish(),
});
const responseBoundaryDescriptorPagedResponse = z.looseObject({
	boundaryDescriptors: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const requestPostBoundaryDescriptorBody = z.looseObject({
	projectId: z.union([z.string().min(1), z.number().int()]),
	name: z.string(),
	ecosystem: z.enum([
		'java',
		'js',
		'ts',
		'py',
		'cs',
		'go',
		'rust',
		'kotlin',
		'c',
		'cpp',
	]),
	direction: z.enum(['EXIT_POINT', 'ENTRY_POINT']),
	query: z.string(),
	keyTemplate: z.string(),
});
const responseBoundaryDescriptor = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	projectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	ecosystem: z.string().nullish(),
	direction: z.string().nullish(),
	query: z.string().nullish(),
	keyTemplate: z.string().nullish(),
});
const responseAssertionListResponse = z.looseObject({
	assertions: z.array(jsonObject).nullish(),
});
const requestPostAssertionBody = z.looseObject({
	organizationId: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string(),
	message: z.string(),
	kind: z.enum(['DENY', 'EXCLUSIVE_ALLOW']),
	fromToConditions: z.array(jsonObject).optional(),
});
const responseAssertion = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	message: z.string().nullish(),
	kind: z.string().nullish(),
	fromToConditions: z.array(jsonObject).nullish(),
});
const requestPostAnalysisBody = z.looseObject({
	analysisId: z.union([z.string().min(1), z.number().int()]).optional(),
	ceTaskId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const requestPrivateAnalysisCreationRequest = z.looseObject({
	organizationId: z.union([z.string().min(1), z.number().int()]),
	projectId: z.union([z.string().min(1), z.number().int()]).optional(),
	projectKey: z.string().optional(),
	branchId: z.union([z.string().min(1), z.number().int()]).optional(),
	branchName: z.string().optional(),
	filePath: z.string().optional(),
	fileContent: z.string().optional(),
	patchContent: z.string().optional(),
	fileScope: z.enum(['MAIN', 'TEST']).optional(),
	files: z.array(jsonObject).optional(),
	analysisDepth: z.enum(['STANDARD', 'DEEP']).optional(),
	internalContextMode: z.enum(['AUTO', 'DISABLED']).optional(),
});
const responseAnalysis = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	issues: z.array(jsonObject).nullish(),
	patchResult: jsonObject.nullish(),
	errors: z.array(jsonObject).nullish(),
});
const requestUserUpdateRestRequest = z.looseObject({
	login: z.string().optional(),
	name: z.string().optional(),
	email: z.string().optional(),
	scmAccounts: jsonObject.optional(),
	externalProvider: z.string().optional(),
	externalLogin: z.string().optional(),
	externalId: z.union([z.string().min(1), z.number().int()]).optional(),
	local: z.boolean().optional(),
});
const requestUpdateDashboardRequest = z.looseObject({
	name: z.string().optional(),
	layout: z.string().optional(),
	description: z.string().optional(),
});
const requestGroupUpdateRestRequest = z.looseObject({
	name: z.string().optional(),
	description: z.string().optional(),
});
const requestPatchSdkBody = z.looseObject({
	name: z.string().optional(),
	targetComponentId: z.union([z.string().min(1), z.number().int()]).optional(),
	sdkBoundaryDescriptors: z.array(jsonObject).optional(),
});
const requestPatchProjectRelationshipBody = z.looseObject({
	boundaryKey: z.string().optional(),
	targetComponentId: z.union([z.string().min(1), z.number().int()]).optional(),
	targetEntryPointKey: z.string().optional(),
});
const requestPatchProjectIntendedArchitecturesRequest = z.looseObject({
	perspectives: z.array(jsonObject),
});
const requestUpdateProjectDirectiveRequest = z.looseObject({
	type: z.enum(['REMOVE_EDGE', 'RENAME_NODE', 'MOVE_NODE']),
	ecosystem: z.enum([
		'java',
		'js',
		'ts',
		'py',
		'cs',
		'go',
		'rust',
		'kotlin',
		'c',
		'cpp',
	]),
	graphType: z.enum(['file_graph', 'namespace_graph']),
	fromNodeKey: z.string(),
	toNodeKey: z.string(),
	graphPerspective: z.string().optional(),
	description: z.string().optional(),
	origin: z.string().optional(),
});
const requestPatchPattern = z.looseObject({
	name: z.string().optional(),
	pattern: jsonObject.optional(),
});
const requestPatchOrganizationPlaceholderBody = z.looseObject({
	displayName: z.string().optional(),
	type: z.enum(['APP', 'DB', 'QUEUE', 'OTHER']).optional(),
});
const requestPatchOrganizationModel = z.looseObject({ graph: jsonObject });
const requestPatchBoundaryDescriptor = z.looseObject({
	name: z.string(),
	ecosystem: z.enum([
		'java',
		'js',
		'ts',
		'py',
		'cs',
		'go',
		'rust',
		'kotlin',
		'c',
		'cpp',
	]),
	direction: z.enum(['EXIT_POINT', 'ENTRY_POINT']),
	query: z.string(),
	keyTemplate: z.string(),
});
const requestPatchAssertionBody = z.looseObject({
	name: z.string().optional(),
	message: z.string().optional(),
	kind: z.enum(['DENY', 'EXCLUSIVE_ALLOW']).optional(),
	fromToConditions: z.array(jsonObject).optional(),
});
const responseBlockedRules = z.looseObject({
	rules: z.array(z.string()).nullish(),
	ruleRepositories: z.array(z.string()).nullish(),
});
const responseOnboardingStatisticsResponse = z.looseObject({
	discoveredTotal: numeric.nullish(),
	timeline: z.array(jsonObject).nullish(),
	devopsPlatforms: jsonObject.nullish(),
	coverage: jsonObject.nullish(),
});
const responseOnboardingProjectsResponse = z.looseObject({
	page: jsonObject.nullish(),
	projects: z.array(jsonObject).nullish(),
});
const responseOnboardingOverviewResponse = z.looseObject({
	progressPct: numeric.nullish(),
	steps: jsonObject.nullish(),
	coverage: jsonObject.nullish(),
});
const responseOnboardingOrganizationsResponse = z.looseObject({
	page: jsonObject.nullish(),
	organizations: z.array(jsonObject).nullish(),
	coverage: jsonObject.nullish(),
});
const responseScaResolutionHistoryResponse = z.looseObject({
	statistic: z.string().nullish(),
	scaResolutionHistory: z.array(jsonObject).nullish(),
});
const responseProjectScaResolutionResponse = z.looseObject({
	hiddenProjectCount: numeric.nullish(),
	statistic: z.string().nullish(),
	projectScaResolution: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const responseProjectMeasuresResponse = z.looseObject({
	hiddenProjectCount: numeric.nullish(),
	projectMeasures: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const responseProjectIssueResolutionResponse = z.looseObject({
	statistic: z.string().nullish(),
	projectIssueResolution: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const responseProjectIssueCountsResponse = z.looseObject({
	hiddenProjectCount: numeric.nullish(),
	projectIssueCounts: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const responseMeasuresHistoryResponse = z.looseObject({
	measuresHistory: z.array(jsonObject).nullish(),
});
const responseIssueResolutionHistoryResponse = z.looseObject({
	statistic: z.string().nullish(),
	issueResolutionHistory: z.array(jsonObject).nullish(),
});
const responseIssueDensityHistoryResponse = z.looseObject({
	issueDensityHistory: z.array(jsonObject).nullish(),
});
const responseIssueCountHistoryResponse = z.looseObject({
	issueCountHistory: z.array(jsonObject).nullish(),
});
const responseFixSuggestionIssueResponse = z.looseObject({
	issueId: z.union([z.string().min(1), z.number().int()]).nullish(),
	aiSuggestion: z.string().nullish(),
});
const responseSonarQubeStatement = z.looseObject({
	_type: z.string().nullish(),
	predicateType: z.string().nullish(),
	predicate: jsonObject.nullish(),
	createdAt: z.string().nullish(),
	createdBy: z.string().nullish(),
	markdown: z.string().nullish(),
});
const responseDopSettingsRestResponse = z.looseObject({
	dopSettings: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const responseBuiltInDashboardsResponse = z.looseObject({
	dashboards: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const responseBuiltInDashboardResponse = z.looseObject({
	key: z.string().nullish(),
	name: z.string().nullish(),
	layout: z.string().nullish(),
	description: z.string().nullish(),
	updatedAt: numeric.nullish(),
	resourceType: z.string().nullish(),
});
const responseProjectsSearchRestResponse = z.looseObject({
	projects: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const responseUdgBundlesResponse = z.looseObject({
	udgBundles: z.array(jsonObject).nullish(),
});
const responseSnapshotPagedResponse = z.looseObject({
	snapshots: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const responseGetProjectSummariesResponse = z.looseObject({
	projectSummaries: z.array(jsonObject).nullish(),
});
const responseGetProjectFindingsResponse = z.looseObject({
	findings: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const responseOrganizationFindingsResponse = z.looseObject({
	organizationFindings: z.array(jsonObject).nullish(),
});
const responseOrganizationComponentListResponse = z.looseObject({
	components: z.array(jsonObject).nullish(),
});
const responseOrganizationComponent = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	organizationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	displayName: z.string().nullish(),
	type: z.string().nullish(),
	projectId: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const responseOrganizationArchitectureResponse = z.looseObject({
	organizationArchitectures: z.array(jsonObject).nullish(),
});
const responseExternalInterfaceListResponse = z.looseObject({
	externalInterfaces: z.array(jsonObject).nullish(),
});
const responseGetCurrentArchitecturesResponse = z.looseObject({
	currentArchitectures: z.array(jsonObject).nullish(),
});
const responseJreInfoRestResponse = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	filename: z.string().nullish(),
	sha256: z.string().nullish(),
	javaPath: z.string().nullish(),
	os: z.string().nullish(),
	arch: z.string().nullish(),
});
const responseEngineInfoRestResponse = z.looseObject({
	filename: z.string().nullish(),
	sha256: z.string().nullish(),
});
const responseAgenticJobsSearchRestResponse = z.looseObject({
	jobs: z.array(jsonObject).nullish(),
	page: jsonObject.nullish(),
});
const responseOrgEntitlement = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	allowed: z.boolean().nullish(),
	hasEntitlement: z.boolean().nullish(),
});

export const sonarqubeEndpointInputSchemas = {
	'favorites.search': z.strictObject({
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
	}),
	'ce.activity': z
		.strictObject({
			component: z.string().min(1).optional(),
			maxExecutedAt: z.string().min(1).optional(),
			minSubmittedAt: z.string().min(1).optional(),
			onlyCurrents: z.string().min(1).optional(),
			ps: z.number().int().positive().optional(),
			q: z.string().min(1).optional(),
			status: z.string().min(1).optional(),
			type: z.string().min(1).optional(),
		})
		.extend({ p: z.number().int().positive().optional() }),
	'ce.activityStatus': z.strictObject({
		componentId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'ce.component': z.strictObject({ component: z.string().min(1).optional() }),
	'ce.task': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'components.search': z.strictObject({
		qualifiers: z.string().optional(),
		organization: z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'components.show': z.strictObject({
		branch: z.string().min(1).optional(),
		component: z.string().min(1),
		pullRequest: z.string().min(1).optional(),
	}),
	'components.tree': z.strictObject({
		asc: z.string().min(1).optional(),
		branch: z.string().min(1).optional(),
		component: z.string().min(1),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		pullRequest: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		qualifiers: z.string().min(1).optional(),
		s: z.string().min(1).optional(),
		strategy: z.string().min(1).optional(),
	}),
	'duplications.show': z.strictObject({
		branch: z.string().min(1).optional(),
		key: z.string().min(1).optional(),
		pullRequest: z.string().min(1).optional(),
	}),
	'issues.addComment': z.strictObject({
		body: z.strictObject({
			isFeedback: z.string().min(1).optional(),
			issue: z.string().min(1),
			text: z.string().min(1),
		}),
	}),
	'issues.assign': z.strictObject({
		body: z.strictObject({
			assignee: z.string().min(1).optional(),
			issue: z.string().min(1),
		}),
	}),
	'issues.authors': z.strictObject({
		organization: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'issues.changelog': z.strictObject({ issue: z.string().min(1) }),
	'issues.deleteComment': z.strictObject({
		body: z.strictObject({ comment: z.string().min(1) }),
	}),
	'issues.doTransition': z.strictObject({
		body: z.strictObject({
			comment: z.string().min(1).optional(),
			deferralDate: z.string().min(1).optional(),
			isFeedback: z.string().min(1).optional(),
			issue: z.string().min(1),
			transition: z.string().min(1),
		}),
	}),
	'issues.editComment': z.strictObject({
		body: z.strictObject({
			comment: z.string().min(1),
			text: z.string().min(1),
		}),
	}),
	'issues.search': z
		.strictObject({
			additionalFields: z.string().min(1).optional(),
			asc: z.string().min(1).optional(),
			assigned: z.string().min(1).optional(),
			assignees: z.string().min(1).optional(),
			author: z.string().min(1).optional(),
			branch: z.string().min(1).optional(),
			cleanCodeAttributeCategories: z.string().min(1).optional(),
			codeVariants: z.string().min(1).optional(),
			complianceStandards: z.string().min(1).optional(),
			componentKeys: z.string().min(1).optional(),
			createdAfter: z.string().min(1).optional(),
			createdAt: z.string().min(1).optional(),
			createdBefore: z.string().min(1).optional(),
			createdInLast: z.string().min(1).optional(),
			cwe: z.string().min(1).optional(),
			facets: z.string().min(1).optional(),
			findingCategories: z.string().min(1).optional(),
			impactSeverities: z.string().min(1).optional(),
			impactSoftwareQualities: z.string().min(1).optional(),
			issueStatuses: z.string().min(1).optional(),
			issues: z.string().min(1).optional(),
			languages: z.string().min(1).optional(),
			onComponentOnly: z.string().min(1).optional(),
			organization: z.string().min(1).optional(),
			'owaspMobileTop10-2024': z.string().min(1).optional(),
			owaspTop10: z.string().min(1).optional(),
			'owaspTop10-2021': z.string().min(1).optional(),
			p: z.number().int().positive().optional(),
			producers: z.string().min(1).optional(),
			ps: z.number().int().positive().optional(),
			pullRequest: z.string().min(1).optional(),
			resolved: z.string().min(1).optional(),
			rules: z.string().min(1).optional(),
			s: z.string().min(1).optional(),
			sinceLeakPeriod: z.string().min(1).optional(),
			sonarsourceSecurity: z.string().min(1).optional(),
			tags: z.string().min(1).optional(),
		})
		.extend({
			components: z.string().optional(),
			types: z.string().optional(),
			severities: z.string().optional(),
			resolutions: z.string().optional(),
			inNewCodePeriod: z.boolean().optional(),
		}),
	'issues.setTags': z.strictObject({
		body: z.strictObject({
			issue: z.string().min(1),
			tags: z.string().min(1).optional(),
		}),
	}),
	'issues.tags': z.strictObject({
		organization: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'languages.list': z.strictObject({
		organization: z.string().min(1).optional(),
		ps: z.number().int().nonnegative().optional(),
		q: z.string().min(1).optional(),
	}),
	'measures.component': z.strictObject({
		additionalFields: z.string().min(1).optional(),
		branch: z.string().min(1).optional(),
		component: z.string().min(1).optional(),
		metricKeys: z.string().min(1),
		pullRequest: z.string().min(1).optional(),
	}),
	'measures.componentTree': z.strictObject({
		additionalFields: z.string().min(1).optional(),
		asc: z.string().min(1).optional(),
		branch: z.string().min(1).optional(),
		component: z.string().min(1).optional(),
		metricKeys: z.string().min(1),
		metricPeriodSort: z.string().min(1).optional(),
		metricSort: z.string().min(1).optional(),
		metricSortFilter: z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		pullRequest: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
		qualifiers: z.string().min(1).optional(),
		s: z.string().min(1).optional(),
		strategy: z.string().min(1).optional(),
	}),
	'measures.searchHistory': z.strictObject({
		branch: z.string().min(1).optional(),
		component: z.string().min(1),
		from: z.string().min(1).optional(),
		metrics: z.string().min(1),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		pullRequest: z.string().min(1).optional(),
		to: z.string().min(1).optional(),
	}),
	'metrics.search': z.strictObject({
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
	}),
	'metrics.types': z.strictObject({}),
	'projectAnalyses.search': z.strictObject({
		branch: z.string().min(1).optional(),
		category: z.string().min(1).optional(),
		from: z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		project: z.string().min(1),
		ps: z.number().int().positive().optional(),
		to: z.string().min(1).optional(),
	}),
	'projectBranches.list': z.strictObject({
		branchIds: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
	}),
	'projectPullRequests.list': z.strictObject({ project: z.string().min(1) }),
	'projectTags.search': z.strictObject({
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'projects.search': z.strictObject({
		analyzedBefore: z.string().min(1).optional(),
		onProvisionedOnly: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		projectUuidsV4: z.string().min(1).optional(),
		projects: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'qualityProfiles.changelog': z.strictObject({
		language: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		qualityProfile: z.string().min(1).optional(),
		since: z.string().min(1).optional(),
		to: z.string().min(1).optional(),
	}),
	'qualityProfiles.inheritance': z.strictObject({
		language: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		qualityProfile: z.string().min(1).optional(),
	}),
	'qualityProfiles.projects': z.strictObject({
		key: z.string().min(1),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
		selected: z.string().min(1).optional(),
	}),
	'qualityProfiles.search': z.strictObject({
		defaults: z.string().min(1).optional(),
		language: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		project: z.string().min(1).optional(),
		qualityProfile: z.string().min(1).optional(),
	}),
	'rules.repositories': z.strictObject({
		language: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		q: z.string().min(1).optional(),
	}),
	'rules.search': z.strictObject({
		activation: z.string().min(1).optional(),
		active_impactSeverities: z.string().min(1).optional(),
		active_impactSoftwareQualities: z.string().min(1).optional(),
		asc: z.string().min(1).optional(),
		available_since: z.string().min(1).optional(),
		cleanCodeAttributeCategories: z.string().min(1).optional(),
		complianceStandards: z.string().min(1).optional(),
		cwe: z.string().min(1).optional(),
		f: z.string().min(1).optional(),
		facets: z.string().min(1).optional(),
		impactSeverities: z.string().min(1).optional(),
		impactSoftwareQualities: z.string().min(1).optional(),
		include_external: z.string().min(1).optional(),
		inheritance: z.string().min(1).optional(),
		is_template: z.string().min(1).optional(),
		languages: z.string().min(1).optional(),
		organization: z.string().min(1).optional(),
		'owaspMobileTop10-2024': z.string().min(1).optional(),
		owaspTop10: z.string().min(1).optional(),
		'owaspTop10-2021': z.string().min(1).optional(),
		p: z.number().int().positive().optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
		qprofile: z.string().min(1).optional(),
		repositories: z.string().min(1).optional(),
		rule_key: z.string().min(1).optional(),
		rule_keys: z.string().min(1).optional(),
		s: z.string().min(1).optional(),
		sonarsourceSecurity: z.string().min(1).optional(),
		statuses: z.string().min(1).optional(),
		tags: z.string().min(1).optional(),
		template_key: z.string().min(1).optional(),
	}),
	'rules.show': z.strictObject({
		actives: z.string().min(1).optional(),
		contextKey: z.string().min(1).optional(),
		key: z.string().min(1),
		organization: z.string().min(1).optional(),
	}),
	'rules.tags': z.strictObject({
		organization: z.string().min(1).optional(),
		ps: z.number().int().positive().optional(),
		q: z.string().min(1).optional(),
	}),
	'dopTranslation.createOrUpdateBoundProject': z.strictObject({
		body: requestBoundProjectCreateRestRequest,
	}),
	'dopTranslation.createBoundProject': z.strictObject({
		body: requestBoundProjectCreateRestRequest,
	}),
	'usersManagement.searchUsers': z.strictObject({
		active: z.boolean().optional(),
		managed: z.boolean().optional(),
		q: z.string().optional(),
		externalIdentity: z.string().optional(),
		sonarQubeLastConnectionDateFrom: z.string().optional(),
		sonarQubeLastConnectionDateTo: z.string().optional(),
		sonarLintLastConnectionDateFrom: z.string().optional(),
		sonarLintLastConnectionDateTo: z.string().optional(),
		groupId: z.union([z.string().min(1), z.number().int()]).optional(),
		pageSize: z.number().int().min(0).max(500).optional(),
		pageIndex: z.number().int().min(1).optional(),
	}),
	'usersManagement.createUser': z.strictObject({
		body: requestUserCreateRestRequest,
	}),
	'remediationAgent.createPullRequestJob': z.strictObject({
		body: requestCreatePullRequestJobRequest,
	}),
	'remediationAgent.createBacklogJob': z.strictObject({
		body: requestCreateBacklogJobRequest,
	}),
	'fixSuggestions.createAiFixSuggestion': z.strictObject({
		body: requestFixSuggestionPostRequest,
	}),
	'dashboards.list': z.strictObject({
		resourceId: z.union([z.string().min(1), z.number().int()]),
		resourceType: z.enum(['project', 'portfolio']),
		q: z.string().optional(),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(5000).optional(),
	}),
	'dashboards.create': z.strictObject({ body: requestCreateDashboardRequest }),
	'authorizations.searchGroups': z.strictObject({
		managed: z.boolean().optional(),
		q: z.string().optional(),
		userId: z.union([z.string().min(1), z.number().int()]).optional(),
		pageSize: z.number().int().min(0).max(500).optional(),
		pageIndex: z.number().int().min(1).optional(),
	}),
	'authorizations.createGroup': z.strictObject({
		body: requestGroupCreateRestRequest,
	}),
	'authorizations.searchGroupMemberships': z.strictObject({
		userId: z.union([z.string().min(1), z.number().int()]).optional(),
		groupId: z.union([z.string().min(1), z.number().int()]).optional(),
		pageSize: z.number().int().min(0).max(500).optional(),
		pageIndex: z.number().int().min(1).optional(),
	}),
	'authorizations.addGroupMembership': z.strictObject({
		body: requestGroupMembershipCreateRestRequest,
	}),
	'architecture.getSdks': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.createSdks': z.strictObject({ body: requestPostSdkBody }),
	'architecture.getProjectRelationships': z.strictObject({
		projectId: z.union([z.string().min(1), z.number().int()]),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(1000).optional(),
	}),
	'architecture.createProjectRelationships': z.strictObject({
		body: requestPostProjectRelationshipBody,
	}),
	'architecture.getProjectIntendedArchitectures': z.strictObject({
		projectId: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.createProjectIntendedArchitecture': z.strictObject({
		body: requestCreateProjectIntendedArchitecturesRequest,
	}),
	'architecture.getProjectDirectives': z.strictObject({
		projectId: z.union([z.string().min(1), z.number().int()]),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(1000).optional(),
	}),
	'architecture.createProjectDirective': z.strictObject({
		body: requestCreateProjectDirectiveRequest,
	}),
	'architecture.getPatterns': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.createPatterns': z.strictObject({ body: requestPostPattern }),
	'architecture.getOrganizationPlaceholders': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.createOrganizationPlaceholders': z.strictObject({
		body: requestPostOrganizationPlaceholderBody,
	}),
	'architecture.getOrganizationModels': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.createOrganizationModels': z.strictObject({
		body: requestPostOrganizationModel,
	}),
	'architecture.getDirectives': z.strictObject({
		projectId: z.union([z.string().min(1), z.number().int()]),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(1000).optional(),
	}),
	'architecture.createDirectives': z.strictObject({
		body: requestPostDirectiveBody,
	}),
	'architecture.getBoundaryDescriptors': z.strictObject({
		projectId: z.union([z.string().min(1), z.number().int()]),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(1000).optional(),
	}),
	'architecture.createBoundaryDescriptors': z.strictObject({
		body: requestPostBoundaryDescriptorBody,
	}),
	'architecture.getAssertions': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.createAssertions': z.strictObject({
		body: requestPostAssertionBody,
	}),
	'architecture.createAnalysis': z.strictObject({
		body: requestPostAnalysisBody,
	}),
	'usersManagement.fetchUser': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'usersManagement.deactivateUser': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		anonymize: z.boolean().optional(),
	}),
	'usersManagement.updateUser': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestUserUpdateRestRequest,
	}),
	'dashboards.get': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dashboards.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'dashboards.update': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateDashboardRequest,
	}),
	'authorizations.fetchGroup': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'authorizations.deleteGroup': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'authorizations.updateGroup': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestGroupUpdateRestRequest,
	}),
	'architecture.getSdksById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.deleteSdks': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.updateSdks': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestPatchSdkBody,
	}),
	'architecture.getProjectRelationshipsById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.deleteProjectRelationships': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.updateProjectRelationships': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestPatchProjectRelationshipBody,
	}),
	'architecture.deleteProjectIntendedArchitecture': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.updateProjectIntendedArchitecture': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestPatchProjectIntendedArchitecturesRequest,
	}),
	'architecture.getProjectDirective': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.deleteProjectDirective': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.updateProjectDirective': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestUpdateProjectDirectiveRequest,
	}),
	'architecture.getPatternsById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.deletePatterns': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.updatePatterns': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestPatchPattern,
	}),
	'architecture.getOrganizationPlaceholdersById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.deleteOrganizationPlaceholders': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.updateOrganizationPlaceholders': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestPatchOrganizationPlaceholderBody,
	}),
	'architecture.getOrganizationModelsById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.deleteOrganizationModels': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.updateOrganizationModels': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestPatchOrganizationModel,
	}),
	'architecture.getBoundaryDescriptorsById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.deleteBoundaryDescriptors': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.updateBoundaryDescriptors': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestPatchBoundaryDescriptor,
	}),
	'architecture.getAssertionsById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.deleteAssertions': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.updateAssertions': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
		body: requestPatchAssertionBody,
	}),
	'sca.getSbomReport': z.strictObject({
		component: z.string(),
		branch: z.string().optional(),
		pullRequestKey: z.string().optional(),
		type: z.enum(['cyclonedx', 'cyclonedx_16', 'spdx_23', 'spdx_30']),
		onlyProductionScope: z.boolean().optional(),
	}),
	'sca.getRiskReport': z.strictObject({
		component: z.string(),
		branch: z.string().optional(),
		pullRequestKey: z.string().optional(),
		riskType: z.array(z.string()).optional(),
	}),
	'remediationAgent.getPullRequestJob': z.strictObject({
		jobId: z.union([z.string().min(1), z.number().int()]),
	}),
	'remediationAgent.getBlockedRules': z.strictObject({}),
	'remediationAgent.getBacklogJob': z.strictObject({
		jobId: z.union([z.string().min(1), z.number().int()]),
	}),
	'onboarding.getStatistics': z.strictObject({
		organizationKey: z.string().optional(),
		enterpriseId: z.union([z.string().min(1), z.number().int()]).optional(),
		startDate: z.string().optional(),
		endDate: z.string().optional(),
	}),
	'onboarding.getProjects': z.strictObject({
		organizationKey: z.string().optional(),
		q: z.string().optional(),
		scanStatus: z.enum(['SCANNED', 'NOT_SCANNED']).optional(),
		analysisMode: z.enum(['CI', 'AUTOMATIC', 'NONE']).optional(),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(1).max(500).optional(),
	}),
	'onboarding.getOverview': z.strictObject({
		organizationKey: z.string().optional(),
		enterpriseId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'onboarding.getOrganizations': z.strictObject({
		enterpriseId: z.union([z.string().min(1), z.number().int()]),
		q: z.string().optional(),
		sort: z.enum(['NAME', 'PROGRESS']).optional(),
		direction: z.enum(['ASC', 'DESC']).optional(),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(1).max(250).optional(),
	}),
	'history.getScaResolutionHistory': z.strictObject({
		entityId: z.union([z.string().min(1), z.number().int()]),
		entityType: z.enum(['PORTFOLIO', 'PROJECT_BRANCH', 'APPLICATION']),
		statistic: z.enum(['SCA_MTTR']),
		startDate: z.string(),
		endDate: z.string().optional(),
		severities: z
			.array(z.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM']))
			.optional(),
		sliceBy: z.enum(['SEVERITY']).optional(),
		windowDays: z.number().int().optional(),
	}),
	'history.getProjectScaResolution': z.strictObject({
		statistic: z.enum(['SCA_MTTR']),
		portfolioId: z.union([z.string().min(1), z.number().int()]).optional(),
		entityType: z.enum(['PORTFOLIO', 'APPLICATION']).optional(),
		entityId: z.union([z.string().min(1), z.number().int()]).optional(),
		severities: z
			.array(z.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM']))
			.optional(),
		nameContains: z.string().optional(),
		trendSince: z.string().optional(),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(5000).optional(),
	}),
	'history.getProjectMeasures': z.strictObject({
		metricKey: z.string(),
		metricValue: z.string().optional(),
		nameContains: z.string().optional(),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(5000).optional(),
		portfolioId: z.union([z.string().min(1), z.number().int()]).optional(),
		entityType: z.enum(['PORTFOLIO', 'APPLICATION']).optional(),
		entityId: z.union([z.string().min(1), z.number().int()]).optional(),
		referenceDate: z.string().optional(),
		sort: z.array(z.string()).optional(),
		requireValue: z.boolean().optional(),
	}),
	'history.getProjectIssueResolution': z.strictObject({
		statistic: z.enum(['MTTR', 'RECENT_MTTR', 'RESOLVED_ISSUES']),
		portfolioId: z.union([z.string().min(1), z.number().int()]).optional(),
		entityType: z.enum(['PORTFOLIO', 'APPLICATION']).optional(),
		entityId: z.union([z.string().min(1), z.number().int()]).optional(),
		severities: z
			.array(z.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM']))
			.optional(),
		typeSeverities: z
			.array(z.enum(['INFO', 'MINOR', 'MAJOR', 'CRITICAL', 'BLOCKER']))
			.optional(),
		issueTypes: z
			.array(z.enum(['BUG', 'CODE_SMELL', 'VULNERABILITY']))
			.optional(),
		impacts: z.array(z.string()).optional(),
		nameContains: z.string().optional(),
		trendSince: z.string().optional(),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(5000).optional(),
	}),
	'history.getProjectIssueCounts': z.strictObject({
		portfolioId: z.union([z.string().min(1), z.number().int()]).optional(),
		entityType: z.enum(['PORTFOLIO', 'APPLICATION']).optional(),
		entityId: z.union([z.string().min(1), z.number().int()]).optional(),
		ruleKeys: z.array(z.string()).optional(),
		severities: z
			.array(z.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM']))
			.optional(),
		typeSeverities: z
			.array(z.enum(['INFO', 'MINOR', 'MAJOR', 'CRITICAL', 'BLOCKER']))
			.optional(),
		issueTypes: z
			.array(z.enum(['BUG', 'CODE_SMELL', 'VULNERABILITY']))
			.optional(),
		statuses: z
			.array(
				z.enum(['ACCEPTED', 'CONFIRMED', 'FALSE_POSITIVE', 'FIXED', 'OPEN']),
			)
			.optional(),
		impacts: z.array(z.string()).optional(),
		nameContains: z.string().optional(),
		referenceDate: z.string().optional(),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(5000).optional(),
		sort: z.array(z.string()).optional(),
		requireIssues: z.boolean().optional(),
	}),
	'history.getMeasuresHistory': z.strictObject({
		entityType: z.enum([
			'PORTFOLIO',
			'PROJECT_BRANCH',
			'APPLICATION',
			'ORGANIZATION',
		]),
		entityId: z.union([z.string().min(1), z.number().int()]),
		metricKeys: z.array(z.string()),
		startDate: z.string(),
		endDate: z.string().optional(),
	}),
	'history.getIssueResolutionHistory': z.strictObject({
		entityId: z.union([z.string().min(1), z.number().int()]),
		entityType: z.enum([
			'PORTFOLIO',
			'PROJECT_BRANCH',
			'APPLICATION',
			'ORGANIZATION',
		]),
		statistic: z.enum(['MTTR', 'RECENT_MTTR', 'RESOLVED_ISSUES']),
		startDate: z.string(),
		endDate: z.string().optional(),
		impacts: z.array(z.string()).optional(),
		issueTypes: z
			.array(z.enum(['BUG', 'CODE_SMELL', 'VULNERABILITY']))
			.optional(),
		severities: z
			.array(z.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM']))
			.optional(),
		typeSeverities: z
			.array(z.enum(['INFO', 'MINOR', 'MAJOR', 'CRITICAL', 'BLOCKER']))
			.optional(),
		sliceBy: z
			.enum(['SEVERITY', 'TYPE_SEVERITY', 'SOFTWARE_QUALITY', 'TYPE'])
			.optional(),
		windowDays: z.number().int().optional(),
	}),
	'history.getIssueDensityHistory': z.strictObject({
		entityId: z.union([z.string().min(1), z.number().int()]),
		entityType: z.enum([
			'PORTFOLIO',
			'PROJECT_BRANCH',
			'APPLICATION',
			'ORGANIZATION',
		]),
		startDate: z.string(),
		endDate: z.string().optional(),
		impacts: z.array(z.string()).optional(),
		issueTypes: z
			.array(z.enum(['BUG', 'CODE_SMELL', 'VULNERABILITY']))
			.optional(),
		ruleKeys: z.array(z.string()).optional(),
		severities: z
			.array(z.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM']))
			.optional(),
		typeSeverities: z
			.array(z.enum(['INFO', 'MINOR', 'MAJOR', 'CRITICAL', 'BLOCKER']))
			.optional(),
		sliceBy: z
			.enum([
				'RULE_KEY',
				'SEVERITY',
				'TYPE_SEVERITY',
				'SOFTWARE_QUALITY',
				'STATUS',
				'TYPE',
			])
			.optional(),
		statuses: z
			.array(
				z.enum(['ACCEPTED', 'CONFIRMED', 'FALSE_POSITIVE', 'FIXED', 'OPEN']),
			)
			.optional(),
	}),
	'history.getIssueCountHistory': z.strictObject({
		entityId: z.union([z.string().min(1), z.number().int()]),
		entityType: z.enum([
			'PORTFOLIO',
			'PROJECT_BRANCH',
			'APPLICATION',
			'ORGANIZATION',
		]),
		startDate: z.string(),
		endDate: z.string().optional(),
		impacts: z.array(z.string()).optional(),
		issueTypes: z
			.array(z.enum(['BUG', 'CODE_SMELL', 'VULNERABILITY']))
			.optional(),
		ruleKeys: z.array(z.string()).optional(),
		severities: z
			.array(z.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM']))
			.optional(),
		typeSeverities: z
			.array(z.enum(['INFO', 'MINOR', 'MAJOR', 'CRITICAL', 'BLOCKER']))
			.optional(),
		sliceBy: z
			.enum([
				'RULE_KEY',
				'SEVERITY',
				'TYPE_SEVERITY',
				'SOFTWARE_QUALITY',
				'STATUS',
				'TYPE',
			])
			.optional(),
		statuses: z
			.array(
				z.enum(['ACCEPTED', 'CONFIRMED', 'FALSE_POSITIVE', 'FIXED', 'OPEN']),
			)
			.optional(),
	}),
	'fixSuggestions.getIssueAiFixSuggestionAvailability': z.strictObject({
		issueId: z.union([z.string().min(1), z.number().int()]),
	}),
	'dopTranslation.getJFrogEvidence': z.strictObject({
		taskId: z.union([z.string().min(1), z.number().int()]),
	}),
	'dopTranslation.fetchAllDopSettings': z.strictObject({}),
	'dashboards.listBuiltInDashboards': z.strictObject({
		q: z.string().optional(),
		resourceType: z.enum(['project', 'portfolio']).optional(),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(5000).optional(),
	}),
	'dashboards.getBuiltInDashboard': z.strictObject({ key: z.string().min(1) }),
	'components.getProjects': z.strictObject({
		ids: z.array(z.string()).optional(),
		keys: z.array(z.string()).optional(),
		tags: z.array(z.string()).optional(),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(5000).optional(),
	}),
	'architecture.getUdgBundles': z.strictObject({
		projectId: z.union([z.string().min(1), z.number().int()]),
		branchId: z.union([z.string().min(1), z.number().int()]).optional(),
		analysisId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'architecture.getSnapshots': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
		branchId: z.union([z.string().min(1), z.number().int()]),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(1000).optional(),
	}),
	'architecture.getProjectSummaries': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
		branchId: z.union([z.string().min(1), z.number().int()]),
		language: z
			.enum([
				'java',
				'js',
				'ts',
				'py',
				'cs',
				'go',
				'rust',
				'kotlin',
				'c',
				'cpp',
			])
			.optional(),
	}),
	'architecture.getProjectFindings': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
		branchId: z.union([z.string().min(1), z.number().int()]),
		language: z
			.enum([
				'java',
				'js',
				'ts',
				'py',
				'cs',
				'go',
				'rust',
				'kotlin',
				'c',
				'cpp',
			])
			.optional(),
		type: z
			.enum([
				'structuralDeviation',
				'relationshipDeviation',
				'assertionDeviation',
				'tangle',
				'oversizedComponent',
				'weakTangle',
				'splitResponsibility',
			])
			.optional(),
		category: z.enum(['deviation', 'flaw', 'smell']).optional(),
		pageIndex: z.number().int().min(1).optional(),
		pageSize: z.number().int().min(0).max(1000).optional(),
	}),
	'architecture.getProjectConfigurations': z.strictObject({
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
		projectKey: z.string().optional(),
	}),
	'architecture.getOrganizationFindings': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.getOrganizationComponents': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.getOrganizationComponentsById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.getOrganizationArchitectures': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.getExternalInterfaces': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
		componentId: z.union([z.string().min(1), z.number().int()]).optional(),
		direction: z.enum(['EXIT_POINT', 'ENTRY_POINT']).optional(),
	}),
	'architecture.getDirectivesById': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.deleteDirectives': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'architecture.getCurrentArchitectures': z.strictObject({
		organizationId: z.union([z.string().min(1), z.number().int()]),
		branchId: z.union([z.string().min(1), z.number().int()]),
		language: z.enum([
			'java',
			'js',
			'ts',
			'py',
			'cs',
			'go',
			'rust',
			'kotlin',
			'c',
			'cpp',
		]),
	}),
	'analysis.getVersion': z.strictObject({}),
	'analysis.getJresMetadata': z.strictObject({
		os: z.string().optional(),
		arch: z.string().optional(),
	}),
	'analysis.downloadJre': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'analysis.downloadScannerEngine': z.strictObject({}),
	'analysis.getActiveRules': z.strictObject({ projectKey: z.string() }),
	'agentic.searchJobs': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]).optional(),
		status: z
			.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'FAILED'])
			.optional(),
		type: z.enum(['HUNTER', 'REMEDIATION']).optional(),
		createdAfter: z.string().optional(),
		createdBefore: z.string().optional(),
		pageSize: z.number().int().min(0).max(500).optional(),
		pageIndex: z.number().int().min(1).optional(),
	}),
	'agentic.downloadJobLogs': z.strictObject({
		jobId: z.union([z.string().min(1), z.number().int()]),
	}),
	'mcpOauth.revokeMcpOAuthAuthorizations': z.strictObject({
		userLogin: z.string().optional(),
	}),
	'authorizations.removeGroupMembership': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'almIntegrations.listAzureProjects': z.strictObject({
		almSetting: z.string(),
	}),
	'almIntegrations.listBitbucketserverProjects': z.strictObject({
		almSetting: z.string(),
		pageSize: z.number().int().max(100).optional(),
		start: z.string().optional(),
	}),
	'almIntegrations.searchAzureRepos': z.strictObject({
		almSetting: z.string(),
		projectName: z.string().optional(),
		searchQuery: z.string().optional(),
	}),
	'almIntegrations.searchBitbucketcloudRepos': z.strictObject({
		almSetting: z.string(),
		p: z.number().int().optional(),
		ps: z.number().int().max(100).optional(),
		repositoryName: z.string().optional(),
	}),
	'almIntegrations.searchBitbucketserverRepos': z.strictObject({
		almSetting: z.string(),
		pageSize: z.number().int().max(100).optional(),
		projectName: z.string().optional(),
		repositoryName: z.string().optional(),
		start: z.string().optional(),
	}),
	'almIntegrations.searchGitlabRepos': z.strictObject({
		almSetting: z.string(),
		p: z.number().int().optional(),
		projectName: z.string().optional(),
		ps: z.number().int().max(100).optional(),
	}),
	'almIntegrations.setPat': z.strictObject({
		body: z.looseObject({
			almSetting: z.string().optional(),
			pat: z.string(),
			username: z.string().optional(),
		}),
	}),
	'almSettings.countBinding': z.strictObject({ almSetting: z.string() }),
	'almSettings.createAzure': z.strictObject({
		body: z.looseObject({
			key: z.string(),
			personalAccessToken: z.string(),
			url: z.string(),
		}),
	}),
	'almSettings.createBitbucket': z.strictObject({
		body: z.looseObject({
			key: z.string(),
			personalAccessToken: z.string(),
			url: z.string(),
		}),
	}),
	'almSettings.createBitbucketcloud': z.strictObject({
		body: z.looseObject({
			clientId: z.union([z.string().min(1), z.number().int()]),
			clientSecret: z.string(),
			key: z.string(),
			workspace: z.string(),
		}),
	}),
	'almSettings.createGithub': z.strictObject({
		body: z.looseObject({
			appId: z.union([z.string().min(1), z.number().int()]),
			clientId: z.union([z.string().min(1), z.number().int()]),
			clientSecret: z.string(),
			key: z.string(),
			privateKey: z.string(),
			url: z.string(),
			webhookSecret: z.string().optional(),
		}),
	}),
	'almSettings.createGitlab': z.strictObject({
		body: z.looseObject({
			key: z.string(),
			personalAccessToken: z.string(),
			url: z.string(),
		}),
	}),
	'almSettings.delete': z.strictObject({
		body: z.looseObject({ key: z.string() }),
	}),
	'almSettings.deleteBinding': z.strictObject({
		body: z.looseObject({ project: z.string() }),
	}),
	'almSettings.getBinding': z.strictObject({ project: z.string() }),
	'almSettings.list': z.strictObject({ project: z.string().optional() }),
	'almSettings.listDefinitions': z.strictObject({}),
	'almSettings.updateAzure': z.strictObject({
		body: z.looseObject({
			key: z.string(),
			newKey: z.string().optional(),
			personalAccessToken: z.string().optional(),
			url: z.string(),
		}),
	}),
	'almSettings.updateBitbucket': z.strictObject({
		body: z.looseObject({
			key: z.string(),
			newKey: z.string().optional(),
			personalAccessToken: z.string().optional(),
			url: z.string(),
		}),
	}),
	'almSettings.updateBitbucketcloud': z.strictObject({
		body: z.looseObject({
			clientId: z.union([z.string().min(1), z.number().int()]),
			clientSecret: z.string().optional(),
			key: z.string(),
			newKey: z.string().optional(),
			workspace: z.string(),
		}),
	}),
	'almSettings.updateGithub': z.strictObject({
		body: z.looseObject({
			appId: z.union([z.string().min(1), z.number().int()]),
			clientId: z.union([z.string().min(1), z.number().int()]),
			clientSecret: z.string().optional(),
			key: z.string(),
			newKey: z.string().optional(),
			privateKey: z.string().optional(),
			url: z.string(),
			webhookSecret: z.string().optional(),
		}),
	}),
	'almSettings.updateGitlab': z.strictObject({
		body: z.looseObject({
			key: z.string(),
			newKey: z.string().optional(),
			personalAccessToken: z.string().optional(),
			url: z.string(),
		}),
	}),
	'almSettings.validate': z.strictObject({ key: z.string() }),
	'analysisCache.get': z.strictObject({
		branch: z.string().optional(),
		project: z.string(),
	}),
	'applications.addProject': z.strictObject({
		body: z.looseObject({ application: z.string(), project: z.string() }),
	}),
	'applications.create': z
		.strictObject({
			body: z.looseObject({
				description: z.string().optional(),
				key: z.string().optional(),
				name: z.string(),
				visibility: z.enum(['private', 'public']).optional(),
			}),
		})
		.refine(
			(v) =>
				!['visibility'].some((key) => v.body && Object.hasOwn(v.body, key)),
			{ message: 'Use applications.createWithVisibility to change visibility' },
		),
	'applications.createBranch': z.strictObject({
		body: z.looseObject({
			application: z.string(),
			branch: z.string(),
			project: z.string(),
			projectBranch: z.string(),
		}),
	}),
	'applications.delete': z.strictObject({
		body: z.looseObject({ application: z.string() }),
	}),
	'applications.deleteBranch': z.strictObject({
		body: z.looseObject({ application: z.string(), branch: z.string() }),
	}),
	'applications.removeProject': z.strictObject({
		body: z.looseObject({ application: z.string(), project: z.string() }),
	}),
	'applications.setTags': z.strictObject({
		body: z.looseObject({ application: z.string(), tags: z.string() }),
	}),
	'applications.show': z.strictObject({
		application: z.string(),
		branch: z.string().optional(),
	}),
	'applications.update': z.strictObject({
		body: z.looseObject({
			application: z.string(),
			description: z.string().optional(),
			name: z.string(),
		}),
	}),
	'applications.updateBranch': z.strictObject({
		body: z.looseObject({
			application: z.string(),
			branch: z.string(),
			name: z.string(),
			project: z.string(),
			projectBranch: z.string(),
		}),
	}),
	'auditLogs.download': z.strictObject({ from: z.string(), to: z.string() }),
	'editions.activateGracePeriod': z.strictObject({}),
	'favorites.add': z.strictObject({
		body: z.looseObject({ component: z.string() }),
	}),
	'favorites.remove': z.strictObject({
		body: z.looseObject({ component: z.string() }),
	}),
	'issues.bulkChange': z.strictObject({
		body: z.looseObject({
			add_tags: z.string().optional(),
			assign: z.string().optional(),
			comment: z.string().optional(),
			do_transition: z
				.enum([
					'accept',
					'confirm',
					'falsepositive',
					'reopen',
					'resetastoreview',
					'resolve',
					'resolveasreviewed',
					'unconfirm',
					'wontfix',
				])
				.optional(),
			issues: z.string(),
			remove_tags: z.string().optional(),
			sendNotifications: z.boolean().optional(),
			set_severity: z
				.enum(['BLOCKER', 'CRITICAL', 'INFO', 'MAJOR', 'MINOR'])
				.optional(),
			set_type: z
				.enum(['BUG', 'CODE_SMELL', 'SECURITY_HOTSPOT', 'VULNERABILITY'])
				.optional(),
		}),
	}),
	'issues.gitlabSastExport': z.strictObject({
		branch: z.string().optional(),
		projectKey: z.string(),
		pullRequest: z.string().optional(),
	}),
	'issues.reindex': z.strictObject({
		body: z.looseObject({ project: z.string() }),
	}),
	'issues.setSeverity': z.strictObject({
		body: z.looseObject({
			impact: z.string().optional(),
			issue: z.string(),
			severity: z
				.enum(['BLOCKER', 'CRITICAL', 'INFO', 'MAJOR', 'MINOR'])
				.optional(),
		}),
	}),
	'newCodePeriods.list': z.strictObject({ project: z.string() }),
	'newCodePeriods.set': z.strictObject({
		body: z.looseObject({
			branch: z.string().optional(),
			project: z.string().optional(),
			type: z.string(),
			value: z.string().optional(),
		}),
	}),
	'newCodePeriods.show': z.strictObject({
		branch: z.string().optional(),
		project: z.string().optional(),
	}),
	'newCodePeriods.unset': z.strictObject({
		body: z.looseObject({
			branch: z.string().optional(),
			project: z.string().optional(),
		}),
	}),
	'notifications.add': z.strictObject({
		body: z.looseObject({
			channel: z.enum(['EmailNotificationChannel']).optional(),
			login: z.string().optional(),
			project: z.string().optional(),
			type: z.string(),
		}),
	}),
	'notifications.list': z.strictObject({
		filter: z.enum(['all', 'groupSubscription', 'user']).optional(),
		login: z.string().optional(),
	}),
	'notifications.remove': z.strictObject({
		body: z.looseObject({
			channel: z.enum(['EmailNotificationChannel']).optional(),
			login: z.string().optional(),
			project: z.string().optional(),
			type: z.string(),
		}),
	}),
	'permissions.addGroup': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			groupName: z.string(),
			permission: z.string(),
			projectId: z.union([z.string().min(1), z.number().int()]).optional(),
			projectKey: z.string().optional(),
		}),
	}),
	'permissions.addGroupToTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			groupName: z.string(),
			permission: z.enum([
				'admin',
				'architectureadmin',
				'codeviewer',
				'issueadmin',
				'scan',
				'securityhotspotadmin',
				'user',
			]),
			templateId: z.union([z.string().min(1), z.number().int()]).optional(),
			templateName: z.string().optional(),
		}),
	}),
	'permissions.addProjectCreatorToTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			permission: z.enum([
				'admin',
				'architectureadmin',
				'codeviewer',
				'issueadmin',
				'scan',
				'securityhotspotadmin',
				'user',
			]),
			templateId: z.union([z.string().min(1), z.number().int()]).optional(),
			templateName: z.string().optional(),
		}),
	}),
	'permissions.addUser': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			login: z.string(),
			permission: z.string(),
			projectId: z.union([z.string().min(1), z.number().int()]).optional(),
			projectKey: z.string().optional(),
		}),
	}),
	'permissions.addUserToTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			login: z.string(),
			permission: z.enum([
				'admin',
				'architectureadmin',
				'codeviewer',
				'issueadmin',
				'scan',
				'securityhotspotadmin',
				'user',
			]),
			templateId: z.union([z.string().min(1), z.number().int()]).optional(),
			templateName: z.string().optional(),
		}),
	}),
	'permissions.applyTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			projectId: z.union([z.string().min(1), z.number().int()]).optional(),
			projectKey: z.string().optional(),
			templateId: z.union([z.string().min(1), z.number().int()]).optional(),
			templateName: z.string().optional(),
		}),
	}),
	'permissions.bulkApplyTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			analyzedBefore: z.string().optional(),
			onProvisionedOnly: z.boolean().optional(),
			projects: z.array(z.string()).optional(),
			q: z.string().optional(),
			qualifiers: z.enum(['APP', 'TRK', 'VW']).optional(),
			templateId: z.union([z.string().min(1), z.number().int()]).optional(),
			templateName: z.string().optional(),
			visibility: z.enum(['private', 'public']).optional(),
		}),
	}),
	'permissions.createTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			description: z.string().optional(),
			name: z.string(),
			projectKeyPattern: z.string().optional(),
		}),
	}),
	'permissions.deleteTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			templateId: z.union([z.string().min(1), z.number().int()]).optional(),
			templateName: z.string().optional(),
		}),
	}),
	'permissions.removeGroup': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			groupName: z.string(),
			permission: z.string(),
			projectId: z.union([z.string().min(1), z.number().int()]).optional(),
			projectKey: z.string().optional(),
		}),
	}),
	'permissions.removeGroupFromTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			groupName: z.string(),
			permission: z.enum([
				'admin',
				'architectureadmin',
				'codeviewer',
				'issueadmin',
				'scan',
				'securityhotspotadmin',
				'user',
			]),
			templateId: z.union([z.string().min(1), z.number().int()]).optional(),
			templateName: z.string().optional(),
		}),
	}),
	'permissions.removeProjectCreatorFromTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			permission: z.enum([
				'admin',
				'architectureadmin',
				'codeviewer',
				'issueadmin',
				'scan',
				'securityhotspotadmin',
				'user',
			]),
			templateId: z.union([z.string().min(1), z.number().int()]).optional(),
			templateName: z.string().optional(),
		}),
	}),
	'permissions.removeUser': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			login: z.string(),
			permission: z.string(),
			projectId: z.union([z.string().min(1), z.number().int()]).optional(),
			projectKey: z.string().optional(),
		}),
	}),
	'permissions.removeUserFromTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			login: z.string(),
			permission: z.enum([
				'admin',
				'architectureadmin',
				'codeviewer',
				'issueadmin',
				'scan',
				'securityhotspotadmin',
				'user',
			]),
			templateId: z.union([z.string().min(1), z.number().int()]).optional(),
			templateName: z.string().optional(),
		}),
	}),
	'permissions.searchTemplates': z.strictObject({
		organization: z.string().optional(),
		p: z.number().int().optional(),
		ps: z.number().int().optional(),
		q: z.string().optional(),
	}),
	'permissions.setDefaultTemplate': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			qualifier: z.enum(['APP', 'TRK', 'VW']).optional(),
			templateId: z.union([z.string().min(1), z.number().int()]).optional(),
			templateName: z.string().optional(),
		}),
	}),
	'permissions.updateTemplate': z.strictObject({
		body: z.looseObject({
			description: z.string().optional(),
			id: z.union([z.string().min(1), z.number().int()]),
			name: z.string().optional(),
			projectKeyPattern: z.string().optional(),
		}),
	}),
	'projectAnalyses.createEvent': z.strictObject({
		body: z.looseObject({
			analysis: z.string(),
			category: z.enum(['OTHER', 'VERSION']).optional(),
			name: z.string(),
		}),
	}),
	'projectAnalyses.delete': z.strictObject({
		body: z.looseObject({ analysis: z.string() }),
	}),
	'projectAnalyses.deleteEvent': z.strictObject({
		body: z.looseObject({ event: z.string() }),
	}),
	'projectAnalyses.updateEvent': z.strictObject({
		body: z.looseObject({ event: z.string(), name: z.string() }),
	}),
	'projectBranches.delete': z.strictObject({
		body: z.looseObject({ branch: z.string(), project: z.string() }),
	}),
	'projectBranches.rename': z.strictObject({
		body: z.looseObject({ name: z.string(), project: z.string() }),
	}),
	'projectBranches.setAutomaticDeletionProtection': z.strictObject({
		body: z.looseObject({
			branch: z.string(),
			project: z.string(),
			value: z.boolean(),
		}),
	}),
	'projectBranches.setMain': z.strictObject({
		body: z.looseObject({ branch: z.string(), project: z.string() }),
	}),
	'projectLinks.create': z.strictObject({
		body: z.looseObject({
			name: z.string(),
			projectId: z.union([z.string().min(1), z.number().int()]).optional(),
			projectKey: z.string().optional(),
			url: z.string(),
		}),
	}),
	'projectLinks.delete': z.strictObject({
		body: z.looseObject({ id: z.union([z.string().min(1), z.number().int()]) }),
	}),
	'projectLinks.search': z.strictObject({
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
		projectKey: z.string().optional(),
	}),
	'projectPullRequests.delete': z.strictObject({
		body: z.looseObject({ project: z.string(), pullRequest: z.string() }),
	}),
	'projectTags.set': z.strictObject({
		body: z.looseObject({ project: z.string(), tags: z.string() }),
	}),
	'projects.bulkDelete': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			analyzedBefore: z.string().optional(),
			onProvisionedOnly: z.boolean().optional(),
			projects: z.string().optional(),
			q: z.string().optional(),
			qualifiers: z.enum(['APP', 'TRK', 'VW']).optional(),
			visibility: z.enum(['private', 'public']).optional(),
		}),
	}),
	'projects.create': z
		.strictObject({
			body: z.looseObject({
				organization: z.string().min(1).optional(),
				mainBranch: z.string().optional(),
				name: z.string(),
				newCodeDefinitionType: z.string().optional(),
				newCodeDefinitionValue: z.string().optional(),
				project: z.string(),
				visibility: z.enum(['private', 'public']).optional(),
			}),
		})
		.refine(
			(v) =>
				!['visibility'].some((key) => v.body && Object.hasOwn(v.body, key)),
			{ message: 'Use projects.createWithVisibility to change visibility' },
		),
	'projects.delete': z.strictObject({
		body: z.looseObject({ project: z.string() }),
	}),
	'projects.exportFindings': z.strictObject({
		branch: z.string().optional(),
		project: z.string(),
		pullRequest: z.string().optional(),
	}),
	'projects.getContainsAiCode': z.strictObject({ project: z.string() }),
	'projects.licenseUsage': z.strictObject({}),
	'projects.setContainsAiCode': z.strictObject({
		body: z.looseObject({ contains_ai_code: z.string(), project: z.string() }),
	}),
	'projects.updateKey': z.strictObject({
		body: z.looseObject({ from: z.string(), to: z.string() }),
	}),
	'projects.updateVisibility': z.strictObject({
		body: z.looseObject({
			project: z.string(),
			visibility: z.enum(['private', 'public']),
		}),
	}),
	'qualityGates.addGroup': z.strictObject({
		body: z.looseObject({ gateName: z.string(), groupName: z.string() }),
	}),
	'qualityGates.addUser': z.strictObject({
		body: z.looseObject({ gateName: z.string(), login: z.string() }),
	}),
	'qualityGates.copy': z.strictObject({
		body: z.looseObject({
			id: z.union([z.string(), z.number().int()]).optional(),
			organization: z.string().min(1).optional(),
			name: z.string(),
			sourceName: z.string().optional(),
		}),
	}),
	'qualityGates.create': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			name: z.string(),
		}),
	}),
	'qualityGates.createCondition': z.strictObject({
		body: z.looseObject({
			gateId: z.union([z.string(), z.number().int()]).optional(),
			organization: z.string().min(1).optional(),
			error: z.string(),
			gateName: z.string().optional(),
			metric: z.string(),
			op: z.enum(['GT', 'LT']).optional(),
		}),
	}),
	'qualityGates.deleteCondition': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			id: z.union([z.string().min(1), z.number().int()]),
		}),
	}),
	'qualityGates.deselect': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			projectKey: z.string(),
		}),
	}),
	'qualityGates.destroy': z.strictObject({
		body: z.looseObject({
			id: z.union([z.string(), z.number().int()]).optional(),
			organization: z.string().min(1).optional(),
			name: z.string().optional(),
		}),
	}),
	'qualityGates.getByProject': z.strictObject({
		organization: z.string().optional(),
		project: z.string(),
	}),
	'qualityGates.list': z.strictObject({ organization: z.string().optional() }),
	'qualityGates.projectStatus': z.strictObject({
		analysisId: z.union([z.string().min(1), z.number().int()]).optional(),
		branch: z.string().optional(),
		projectId: z.union([z.string().min(1), z.number().int()]).optional(),
		projectKey: z.string().optional(),
		pullRequest: z.string().optional(),
	}),
	'qualityGates.removeGroup': z.strictObject({
		body: z.looseObject({ gateName: z.string(), groupName: z.string() }),
	}),
	'qualityGates.removeUser': z.strictObject({
		body: z.looseObject({ gateName: z.string(), login: z.string() }),
	}),
	'qualityGates.rename': z.strictObject({
		body: z.looseObject({
			id: z.union([z.string(), z.number().int()]).optional(),
			organization: z.string().min(1).optional(),
			currentName: z.string().optional(),
			name: z.string(),
		}),
	}),
	'qualityGates.search': z.strictObject({
		organization: z.string().optional(),
		gateId: z.union([z.string().min(1), z.number().int()]).optional(),
		gateName: z.string().optional(),
		page: z.number().int().optional(),
		pageSize: z.string().optional(),
		query: z.string().optional(),
		selected: z.enum(['all', 'deselected', 'selected']).optional(),
	}),
	'qualityGates.searchGroups': z.strictObject({
		gateName: z.string(),
		p: z.number().int().optional(),
		ps: z.number().int().optional(),
		q: z.string().optional(),
		selected: z.enum(['all', 'deselected', 'selected']).optional(),
	}),
	'qualityGates.searchUsers': z.strictObject({
		gateName: z.string(),
		p: z.number().int().optional(),
		ps: z.number().int().optional(),
		q: z.string().optional(),
		selected: z.enum(['all', 'deselected', 'selected']).optional(),
	}),
	'qualityGates.select': z.strictObject({
		body: z.looseObject({
			gateId: z.union([z.string(), z.number().int()]).optional(),
			organization: z.string().min(1).optional(),
			gateName: z.string().optional(),
			projectKey: z.string(),
		}),
	}),
	'qualityGates.setAsDefault': z.strictObject({
		body: z.looseObject({
			id: z.union([z.string(), z.number().int()]).optional(),
			organization: z.string().min(1).optional(),
			name: z.string().optional(),
		}),
	}),
	'qualityGates.show': z.strictObject({
		id: z.union([z.string(), z.number().int()]).optional(),
		organization: z.string().optional(),
		name: z.string().optional(),
	}),
	'qualityGates.updateCondition': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			error: z.string(),
			id: z.union([z.string().min(1), z.number().int()]),
			metric: z.string(),
			op: z.enum(['GT', 'LT']).optional(),
		}),
	}),
	'qualityProfiles.activateRule': z.strictObject({
		body: z.looseObject({
			impacts: z.string().optional(),
			key: z.string(),
			params: z.string().optional(),
			prioritizedRule: z.boolean().optional(),
			reset: z.boolean().optional(),
			rule: z.string(),
			severity: z
				.enum(['BLOCKER', 'CRITICAL', 'INFO', 'MAJOR', 'MINOR'])
				.optional(),
		}),
	}),
	'qualityProfiles.activateRules': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			activation: z.boolean().optional(),
			active_impactSeverities: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM'])
									.safeParse(item).success,
						),
				)
				.optional(),
			active_severities: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['BLOCKER', 'CRITICAL', 'INFO', 'MAJOR', 'MINOR'])
									.safeParse(item).success,
						),
				)
				.optional(),
			asc: z.boolean().optional(),
			available_since: z.string().optional(),
			cleanCodeAttributeCategories: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum([
										'ADAPTABLE',
										'CONSISTENT',
										'INTENTIONAL',
										'RESPONSIBLE',
									])
									.safeParse(item).success,
						),
				)
				.optional(),
			compareToProfile: z.string().optional(),
			cwe: z.string().optional(),
			impactSeverities: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM'])
									.safeParse(item).success,
						),
				)
				.optional(),
			impactSoftwareQualities: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['MAINTAINABILITY', 'RELIABILITY', 'SECURITY'])
									.safeParse(item).success,
						),
				)
				.optional(),
			inheritance: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z.enum(['INHERITED', 'NONE', 'OVERRIDES']).safeParse(item)
									.success,
						),
				)
				.optional(),
			is_template: z.boolean().optional(),
			languages: z.string().optional(),
			'owaspMobileTop10-2024': z
				.enum(['m1', 'm10', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9'])
				.optional(),
			owaspTop10: z
				.enum(['a1', 'a10', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9'])
				.optional(),
			'owaspTop10-2021': z
				.enum(['a1', 'a10', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9'])
				.optional(),
			prioritizedRule: z.boolean().optional(),
			q: z.string().optional(),
			qprofile: z.string().optional(),
			repositories: z.string().optional(),
			rule_key: z.string().optional(),
			s: z.enum(['createdAt', 'key', 'name', 'updatedAt']).optional(),
			sansTop25: z
				.enum(['insecure-interaction', 'porous-defenses', 'risky-resource'])
				.optional(),
			severities: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['BLOCKER', 'CRITICAL', 'INFO', 'MAJOR', 'MINOR'])
									.safeParse(item).success,
						),
				)
				.optional(),
			sonarsourceSecurity: z
				.enum([
					'auth',
					'buffer-overflow',
					'command-injection',
					'csrf',
					'dos',
					'encrypt-data',
					'file-manipulation',
					'http-response-splitting',
					'insecure-conf',
					'ldap-injection',
					'log-injection',
					'malicious-dependencies',
					'object-injection',
					'open-redirect',
					'others',
					'path-traversal-injection',
					'permission',
					'rce',
					'sql-injection',
					'ssrf',
					'traceability',
					'weak-cryptography',
					'xpath-injection',
					'xss',
					'xxe',
				])
				.optional(),
			statuses: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['BETA', 'DEPRECATED', 'READY', 'REMOVED'])
									.safeParse(item).success,
						),
				)
				.optional(),
			tags: z.string().optional(),
			targetKey: z.string(),
			targetSeverity: z
				.enum(['BLOCKER', 'CRITICAL', 'INFO', 'MAJOR', 'MINOR'])
				.optional(),
			template_key: z.string().optional(),
			types: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum([
										'BUG',
										'CODE_SMELL',
										'SECURITY_HOTSPOT',
										'VULNERABILITY',
									])
									.safeParse(item).success,
						),
				)
				.optional(),
		}),
	}),
	'qualityProfiles.addProject': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			language: z.string(),
			project: z.string(),
			qualityProfile: z.string(),
		}),
	}),
	'qualityProfiles.changeParent': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			language: z.string(),
			parentQualityProfile: z.string().optional(),
			qualityProfile: z.string(),
		}),
	}),
	'qualityProfiles.copy': z.strictObject({
		body: z.looseObject({ fromKey: z.string(), toName: z.string() }),
	}),
	'qualityProfiles.create': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			language: z.string(),
			name: z.string(),
		}),
	}),
	'qualityProfiles.deactivateRule': z.strictObject({
		body: z.looseObject({ key: z.string(), rule: z.string() }),
	}),
	'qualityProfiles.deactivateRules': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			activation: z.boolean().optional(),
			active_impactSeverities: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM'])
									.safeParse(item).success,
						),
				)
				.optional(),
			active_severities: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['BLOCKER', 'CRITICAL', 'INFO', 'MAJOR', 'MINOR'])
									.safeParse(item).success,
						),
				)
				.optional(),
			asc: z.boolean().optional(),
			available_since: z.string().optional(),
			cleanCodeAttributeCategories: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum([
										'ADAPTABLE',
										'CONSISTENT',
										'INTENTIONAL',
										'RESPONSIBLE',
									])
									.safeParse(item).success,
						),
				)
				.optional(),
			compareToProfile: z.string().optional(),
			cwe: z.string().optional(),
			impactSeverities: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['BLOCKER', 'HIGH', 'INFO', 'LOW', 'MEDIUM'])
									.safeParse(item).success,
						),
				)
				.optional(),
			impactSoftwareQualities: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['MAINTAINABILITY', 'RELIABILITY', 'SECURITY'])
									.safeParse(item).success,
						),
				)
				.optional(),
			inheritance: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z.enum(['INHERITED', 'NONE', 'OVERRIDES']).safeParse(item)
									.success,
						),
				)
				.optional(),
			is_template: z.boolean().optional(),
			languages: z.string().optional(),
			'owaspMobileTop10-2024': z
				.enum(['m1', 'm10', 'm2', 'm3', 'm4', 'm5', 'm6', 'm7', 'm8', 'm9'])
				.optional(),
			owaspTop10: z
				.enum(['a1', 'a10', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9'])
				.optional(),
			'owaspTop10-2021': z
				.enum(['a1', 'a10', 'a2', 'a3', 'a4', 'a5', 'a6', 'a7', 'a8', 'a9'])
				.optional(),
			q: z.string().optional(),
			qprofile: z.string().optional(),
			repositories: z.string().optional(),
			rule_key: z.string().optional(),
			s: z.enum(['createdAt', 'key', 'name', 'updatedAt']).optional(),
			sansTop25: z
				.enum(['insecure-interaction', 'porous-defenses', 'risky-resource'])
				.optional(),
			severities: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['BLOCKER', 'CRITICAL', 'INFO', 'MAJOR', 'MINOR'])
									.safeParse(item).success,
						),
				)
				.optional(),
			sonarsourceSecurity: z
				.enum([
					'auth',
					'buffer-overflow',
					'command-injection',
					'csrf',
					'dos',
					'encrypt-data',
					'file-manipulation',
					'http-response-splitting',
					'insecure-conf',
					'ldap-injection',
					'log-injection',
					'malicious-dependencies',
					'object-injection',
					'open-redirect',
					'others',
					'path-traversal-injection',
					'permission',
					'rce',
					'sql-injection',
					'ssrf',
					'traceability',
					'weak-cryptography',
					'xpath-injection',
					'xss',
					'xxe',
				])
				.optional(),
			statuses: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum(['BETA', 'DEPRECATED', 'READY', 'REMOVED'])
									.safeParse(item).success,
						),
				)
				.optional(),
			tags: z.string().optional(),
			targetKey: z.string(),
			template_key: z.string().optional(),
			types: z
				.string()
				.refine((value) =>
					value
						.split(',')
						.every(
							(item) =>
								z
									.enum([
										'BUG',
										'CODE_SMELL',
										'SECURITY_HOTSPOT',
										'VULNERABILITY',
									])
									.safeParse(item).success,
						),
				)
				.optional(),
		}),
	}),
	'qualityProfiles.delete': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			language: z.string(),
			qualityProfile: z.string(),
		}),
	}),
	'qualityProfiles.removeProject': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			language: z.string(),
			project: z.string(),
			qualityProfile: z.string(),
		}),
	}),
	'qualityProfiles.rename': z.strictObject({
		body: z.looseObject({ key: z.string(), name: z.string() }),
	}),
	'qualityProfiles.setDefault': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			language: z.string(),
			qualityProfile: z.string(),
		}),
	}),
	'rules.create': z.strictObject({
		body: z.looseObject({
			cleanCodeAttribute: z
				.enum([
					'CLEAR',
					'COMPLETE',
					'CONVENTIONAL',
					'DISTINCT',
					'EFFICIENT',
					'FOCUSED',
					'FORMATTED',
					'IDENTIFIABLE',
					'LAWFUL',
					'LOGICAL',
					'MODULAR',
					'RESPECTFUL',
					'TESTED',
					'TRUSTWORTHY',
				])
				.optional(),
			customKey: z.string(),
			impacts: z.string().optional(),
			markdownDescription: z.string(),
			name: z.string(),
			params: z.string().optional(),
			preventReactivation: z.boolean().optional(),
			severity: z
				.enum(['BLOCKER', 'CRITICAL', 'INFO', 'MAJOR', 'MINOR'])
				.optional(),
			status: z.enum(['BETA', 'DEPRECATED', 'READY']).optional(),
			templateKey: z.string(),
			type: z
				.enum(['BUG', 'CODE_SMELL', 'SECURITY_HOTSPOT', 'VULNERABILITY'])
				.optional(),
		}),
	}),
	'rules.delete': z.strictObject({ body: z.looseObject({ key: z.string() }) }),
	'rules.update': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			impacts: z.string().optional(),
			key: z.string(),
			markdownDescription: z.string().optional(),
			markdown_note: z.string().optional(),
			name: z.string().optional(),
			params: z.string().optional(),
			remediation_fn_base_effort: z.string().optional(),
			remediation_fn_type: z
				.enum(['CONSTANT_ISSUE', 'LINEAR', 'LINEAR_OFFSET'])
				.optional(),
			remediation_fy_gap_multiplier: z.string().optional(),
			severity: z
				.enum(['BLOCKER', 'CRITICAL', 'INFO', 'MAJOR', 'MINOR'])
				.optional(),
			status: z.enum(['BETA', 'DEPRECATED', 'READY', 'REMOVED']).optional(),
			tags: z.string().optional(),
		}),
	}),
	'views.addApplication': z.strictObject({
		body: z.looseObject({ application: z.string(), portfolio: z.string() }),
	}),
	'views.addApplicationBranch': z.strictObject({
		body: z.looseObject({
			application: z.string(),
			branch: z.string(),
			key: z.string(),
		}),
	}),
	'views.addPortfolio': z.strictObject({
		body: z.looseObject({ portfolio: z.string(), reference: z.string() }),
	}),
	'views.addProject': z.strictObject({
		body: z.looseObject({ key: z.string(), project: z.string() }),
	}),
	'views.addProjectBranch': z.strictObject({
		body: z.looseObject({
			branch: z.string(),
			key: z.string(),
			project: z.string(),
		}),
	}),
	'views.applications': z.strictObject({ portfolio: z.string() }),
	'views.create': z.strictObject({
		body: z.looseObject({
			description: z.string().optional(),
			key: z.string().optional(),
			name: z.string(),
			parent: z.string().optional(),
			visibility: z.enum(['private', 'public']).optional(),
		}),
	}),
	'views.delete': z.strictObject({ body: z.looseObject({ key: z.string() }) }),
	'views.list': z.strictObject({}),
	'views.move': z.strictObject({
		body: z.looseObject({ destination: z.string(), key: z.string() }),
	}),
	'views.moveOptions': z.strictObject({ key: z.string() }),
	'views.portfolios': z.strictObject({ portfolio: z.string() }),
	'views.removeApplication': z.strictObject({
		body: z.looseObject({ application: z.string(), portfolio: z.string() }),
	}),
	'views.removeApplicationBranch': z.strictObject({
		body: z.looseObject({
			application: z.string(),
			branch: z.string(),
			key: z.string(),
		}),
	}),
	'views.removePortfolio': z.strictObject({
		body: z.looseObject({ portfolio: z.string(), reference: z.string() }),
	}),
	'views.removeProject': z.strictObject({
		body: z.looseObject({ key: z.string(), project: z.string() }),
	}),
	'views.removeProjectBranch': z.strictObject({
		body: z.looseObject({
			branch: z.string(),
			key: z.string(),
			project: z.string(),
		}),
	}),
	'views.setManualMode': z.strictObject({
		body: z.looseObject({ portfolio: z.string() }),
	}),
	'views.setNoneMode': z.strictObject({
		body: z.looseObject({ portfolio: z.string() }),
	}),
	'views.setRegexpMode': z.strictObject({
		body: z.looseObject({
			branch: z.string().optional(),
			portfolio: z.string(),
			regexp: z.string(),
		}),
	}),
	'views.setRemainingProjectsMode': z.strictObject({
		body: z.looseObject({
			branch: z.string().optional(),
			portfolio: z.string(),
		}),
	}),
	'views.setTagsMode': z.strictObject({
		body: z.looseObject({
			branch: z.string().optional(),
			portfolio: z.string(),
			tags: z.string(),
		}),
	}),
	'views.show': z.strictObject({ key: z.string() }),
	'views.update': z.strictObject({
		body: z.looseObject({
			description: z.string().optional(),
			key: z.string(),
			name: z.string(),
		}),
	}),
	'webhooks.create': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			name: z.string(),
			project: z.string().optional(),
			secret: z.string().optional(),
			url: z.string(),
		}),
	}),
	'webhooks.delete': z.strictObject({
		body: z.looseObject({ webhook: z.string() }),
	}),
	'webhooks.list': z.strictObject({
		organization: z.string().optional(),
		project: z.string().optional(),
	}),
	'webhooks.update': z.strictObject({
		body: z.looseObject({
			name: z.string(),
			secret: z.string().optional(),
			url: z.string(),
			webhook: z.string(),
		}),
	}),
	'applications.createWithVisibility': z.strictObject({
		body: z.looseObject({
			description: z.string().optional(),
			key: z.string().optional(),
			name: z.string(),
			visibility: z.enum(['private', 'public']).optional(),
		}),
	}),
	'projects.createWithVisibility': z.strictObject({
		body: z.looseObject({
			organization: z.string().min(1).optional(),
			mainBranch: z.string().optional(),
			name: z.string(),
			newCodeDefinitionType: z.string().optional(),
			newCodeDefinitionValue: z.string().optional(),
			project: z.string(),
			visibility: z.enum(['private', 'public']).optional(),
		}),
	}),
};
export const sonarqubeEndpointOutputSchemas = {
	'favorites.search': z
		.looseObject({
			paging: z
				.looseObject({
					pageIndex: z.union([z.number(), z.string()]).nullish(),
					pageSize: z.union([z.number(), z.string()]).nullish(),
					total: z.union([z.number(), z.string()]).nullish(),
				})
				.optional(),
			favorites: z
				.array(
					z.looseObject({
						organization: z.string().nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
						qualifier: z.string().nullish(),
					}),
				)
				.optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'ce.activity': z.looseObject({
		tasks: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					id: z.union([z.string().min(1), z.number().int()]).nullish(),
					type: z.string().nullish(),
					componentId: z.union([z.string().min(1), z.number().int()]).nullish(),
					componentKey: z.string().nullish(),
					componentName: z.string().nullish(),
					componentQualifier: z.string().nullish(),
					analysisId: z.union([z.string().min(1), z.number().int()]).nullish(),
					status: z.string().nullish(),
					submittedAt: z.string().nullish(),
					submitterLogin: z.string().nullish(),
					startedAt: z.string().nullish(),
					executedAt: z.string().nullish(),
					executionTimeMs: z.union([z.number(), z.string()]).nullish(),
					logs: z.boolean().nullish(),
					hasErrorStacktrace: z.boolean().nullish(),
					hasScannerContext: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'ce.activityStatus': z.looseObject({
		pending: z.union([z.number(), z.string()]).optional(),
		inProgress: z.union([z.number(), z.string()]).optional(),
		failing: z.union([z.number(), z.string()]).optional(),
		pendingTime: z.union([z.number(), z.string()]).optional(),
	}),
	'ce.component': z.looseObject({
		queue: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					id: z.union([z.string().min(1), z.number().int()]).nullish(),
					type: z.string().nullish(),
					componentId: z.union([z.string().min(1), z.number().int()]).nullish(),
					componentKey: z.string().nullish(),
					componentName: z.string().nullish(),
					componentQualifier: z.string().nullish(),
					status: z.string().nullish(),
					submittedAt: z.string().nullish(),
					logs: z.boolean().nullish(),
				}),
			)
			.optional(),
		current: z
			.looseObject({
				organization: z.string().nullish(),
				id: z.union([z.string().min(1), z.number().int()]).nullish(),
				type: z.string().nullish(),
				componentId: z.union([z.string().min(1), z.number().int()]).nullish(),
				componentKey: z.string().nullish(),
				componentName: z.string().nullish(),
				componentQualifier: z.string().nullish(),
				analysisId: z.union([z.string().min(1), z.number().int()]).nullish(),
				status: z.string().nullish(),
				submittedAt: z.string().nullish(),
				startedAt: z.string().nullish(),
				finishedAt: z.string().nullish(),
				executionTimeMs: z.union([z.number(), z.string()]).nullish(),
				logs: z.boolean().nullish(),
				errorMessage: z.string().nullish(),
				errorType: z.string().nullish(),
				hasErrorStacktrace: z.boolean().nullish(),
				hasScannerContext: z.boolean().nullish(),
			})
			.optional(),
	}),
	'ce.task': z.looseObject({
		task: z
			.looseObject({
				organization: z.string().nullish(),
				id: z.union([z.string().min(1), z.number().int()]).nullish(),
				type: z.string().nullish(),
				componentId: z.union([z.string().min(1), z.number().int()]).nullish(),
				componentKey: z.string().nullish(),
				componentName: z.string().nullish(),
				componentQualifier: z.string().nullish(),
				analysisId: z.union([z.string().min(1), z.number().int()]).nullish(),
				status: z.string().nullish(),
				submittedAt: z.string().nullish(),
				startedAt: z.string().nullish(),
				executedAt: z.string().nullish(),
				executionTimeMs: z.union([z.number(), z.string()]).nullish(),
				errorMessage: z.string().nullish(),
				logs: z.boolean().nullish(),
				hasErrorStacktrace: z.boolean().nullish(),
				errorStacktrace: z.string().nullish(),
				scannerContext: z.string().nullish(),
				hasScannerContext: z.boolean().nullish(),
			})
			.optional(),
	}),
	'components.search': z
		.looseObject({
			paging: z
				.looseObject({
					pageIndex: z.union([z.number(), z.string()]).nullish(),
					pageSize: z.union([z.number(), z.string()]).nullish(),
					total: z.union([z.number(), z.string()]).nullish(),
				})
				.optional(),
			components: z
				.array(
					z.looseObject({
						organization: z.string().nullish(),
						key: z.string().nullish(),
						qualifier: z.string().nullish(),
						name: z.string().nullish(),
						project: z.string().nullish(),
					}),
				)
				.optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'components.show': z.looseObject({
		component: z
			.looseObject({
				organization: z.string().nullish(),
				key: z.string().nullish(),
				name: z.string().nullish(),
				qualifier: z.string().nullish(),
				language: z.string().nullish(),
				path: z.string().nullish(),
				analysisDate: z.string().nullish(),
				leakPeriodDate: z.string().nullish(),
				version: z.string().nullish(),
			})
			.optional(),
		ancestors: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					qualifier: z.string().nullish(),
					path: z.string().nullish(),
					analysisDate: z.string().nullish(),
					version: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'components.tree': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		baseComponent: z
			.looseObject({
				organization: z.string().nullish(),
				key: z.string().nullish(),
				description: z.string().nullish(),
				qualifier: z.string().nullish(),
				tags: z.array(z.unknown()).nullish(),
				visibility: z.string().nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					organization: z.string().nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					qualifier: z.string().nullish(),
					path: z.string().nullish(),
					language: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'duplications.show': z.looseObject({
		duplications: z
			.array(
				z.looseObject({
					blocks: z.array(z.record(z.string(), z.unknown())).nullish(),
				}),
			)
			.optional(),
		files: z
			.looseObject({
				'1': z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						projectName: z.string().nullish(),
					})
					.nullish(),
				'2': z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						projectName: z.string().nullish(),
					})
					.nullish(),
				'3': z
					.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						projectName: z.string().nullish(),
					})
					.nullish(),
			})
			.optional(),
	}),
	'issues.addComment': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				issueStatus: z.string().nullish(),
				status: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.union([z.string().min(1), z.number().int()]).nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.assign': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				status: z.string().nullish(),
				issueStatus: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.union([z.string().min(1), z.number().int()]).nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.authors': z.looseObject({ authors: z.array(z.string()).optional() }),
	'issues.changelog': z.looseObject({
		changelog: z
			.array(
				z.looseObject({
					user: z.string().nullish(),
					userName: z.string().nullish(),
					isUserActive: z.boolean().nullish(),
					creationDate: z.string().nullish(),
					diffs: z.array(z.record(z.string(), z.unknown())).nullish(),
				}),
			)
			.optional(),
	}),
	'issues.deleteComment': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				status: z.string().nullish(),
				issueStatus: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.union([z.string().min(1), z.number().int()]).nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.doTransition': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				status: z.string().nullish(),
				issueStatus: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.union([z.string().min(1), z.number().int()]).nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.editComment': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				status: z.string().nullish(),
				issueStatus: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.union([z.string().min(1), z.number().int()]).nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.search': z
		.looseObject({
			paging: z
				.looseObject({
					pageIndex: z.union([z.number(), z.string()]).nullish(),
					pageSize: z.union([z.number(), z.string()]).nullish(),
					total: z.union([z.number(), z.string()]).nullish(),
				})
				.optional(),
			issues: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						component: z.string().nullish(),
						project: z.string().nullish(),
						rule: z.string().nullish(),
						issueStatus: z.string().nullish(),
						status: z.string().nullish(),
						severity: z.string().nullish(),
						message: z.string().nullish(),
						line: z.union([z.number(), z.string()]).nullish(),
						hash: z.string().nullish(),
						author: z.string().nullish(),
						effort: z.string().nullish(),
						creationDate: z.string().nullish(),
						updateDate: z.string().nullish(),
						deferralDeadline: z.string().nullish(),
						tags: z.array(z.string()).nullish(),
						internalTags: z.array(z.string()).nullish(),
						codeVariants: z.array(z.string()).nullish(),
						type: z.string().nullish(),
						comments: z.array(z.record(z.string(), z.unknown())).nullish(),
						attr: z.looseObject({}).nullish(),
						transitions: z.array(z.string()).nullish(),
						actions: z.array(z.string()).nullish(),
						textRange: z
							.looseObject({
								startLine: z.union([z.number(), z.string()]).nullish(),
								endLine: z.union([z.number(), z.string()]).nullish(),
								startOffset: z.union([z.number(), z.string()]).nullish(),
								endOffset: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						flows: z.array(z.record(z.string(), z.unknown())).nullish(),
						ruleDescriptionContextKey: z.string().nullish(),
						cleanCodeAttributeCategory: z.string().nullish(),
						cleanCodeAttribute: z.string().nullish(),
						impacts: z.array(z.record(z.string(), z.unknown())).nullish(),
						lastChangeAnalysisUuid: z
							.union([z.string().min(1), z.number().int()])
							.nullish(),
						lastChangeSource: z.string().nullish(),
					}),
				)
				.optional(),
			components: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						enabled: z.boolean().nullish(),
						qualifier: z.string().nullish(),
						name: z.string().nullish(),
						longName: z.string().nullish(),
						path: z.string().nullish(),
					}),
				)
				.optional(),
			rules: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						status: z.string().nullish(),
						lang: z.string().nullish(),
						langName: z.string().nullish(),
					}),
				)
				.optional(),
			users: z
				.array(
					z.looseObject({
						login: z.string().nullish(),
						name: z.string().nullish(),
						active: z.boolean().nullish(),
					}),
				)
				.optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'issues.setTags': z.looseObject({
		issue: z
			.looseObject({
				key: z.string().nullish(),
				rule: z.string().nullish(),
				severity: z.string().nullish(),
				component: z.string().nullish(),
				project: z.string().nullish(),
				line: z.union([z.number(), z.string()]).nullish(),
				textRange: z
					.looseObject({
						startLine: z.union([z.number(), z.string()]).nullish(),
						endLine: z.union([z.number(), z.string()]).nullish(),
						startOffset: z.union([z.number(), z.string()]).nullish(),
						endOffset: z.union([z.number(), z.string()]).nullish(),
					})
					.nullish(),
				flows: z.array(z.unknown()).nullish(),
				status: z.string().nullish(),
				issueStatus: z.string().nullish(),
				message: z.string().nullish(),
				effort: z.string().nullish(),
				debt: z.string().nullish(),
				assignee: z.string().nullish(),
				author: z.string().nullish(),
				tags: z.array(z.string()).nullish(),
				transitions: z.array(z.string()).nullish(),
				actions: z.array(z.string()).nullish(),
				comments: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							login: z.string().nullish(),
							htmlText: z.string().nullish(),
							markdown: z.string().nullish(),
							updatable: z.boolean().nullish(),
							createdAt: z.string().nullish(),
						}),
					)
					.nullish(),
				creationDate: z.string().nullish(),
				updateDate: z.string().nullish(),
				type: z.string().nullish(),
				ruleDescriptionContextKey: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				cleanCodeAttribute: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					uuid: z.union([z.string().min(1), z.number().int()]).nullish(),
					enabled: z.boolean().nullish(),
					qualifier: z.string().nullish(),
					name: z.string().nullish(),
					longName: z.string().nullish(),
					path: z.string().nullish(),
					projectId: z.union([z.number(), z.string()]).nullish(),
					subProjectId: z.union([z.number(), z.string()]).nullish(),
				}),
			)
			.optional(),
		rules: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					lang: z.string().nullish(),
					status: z.string().nullish(),
					langName: z.string().nullish(),
				}),
			)
			.optional(),
		users: z
			.array(
				z.looseObject({
					login: z.string().nullish(),
					name: z.string().nullish(),
					active: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'issues.tags': z.looseObject({ tags: z.array(z.string()).optional() }),
	'languages.list': z
		.looseObject({
			languages: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
					}),
				)
				.optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				Reflect.get(value, 'languages') != null,
			'Missing languages list',
		),
	'measures.component': z.looseObject({
		component: z
			.looseObject({
				key: z.string().nullish(),
				name: z.string().nullish(),
				qualifier: z.string().nullish(),
				language: z.string().nullish(),
				path: z.string().nullish(),
				measures: z
					.array(
						z.looseObject({
							metric: z.string().nullish(),
							value: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		metrics: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					domain: z.string().nullish(),
					type: z.string().nullish(),
					higherValuesAreBetter: z.boolean().nullish(),
					qualitative: z.boolean().nullish(),
					hidden: z.boolean().nullish(),
					custom: z.boolean().nullish(),
				}),
			)
			.optional(),
		periods: z
			.array(
				z.looseObject({
					index: z.union([z.number(), z.string()]).nullish(),
					mode: z.string().nullish(),
					date: z.string().nullish(),
					parameter: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'measures.componentTree': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		baseComponent: z
			.looseObject({
				key: z.string().nullish(),
				name: z.string().nullish(),
				qualifier: z.string().nullish(),
				measures: z
					.array(
						z.looseObject({
							metric: z.string().nullish(),
							periods: z.array(z.unknown()).nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		components: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					qualifier: z.string().nullish(),
					language: z.string().nullish(),
					path: z.string().nullish(),
					measures: z.array(z.record(z.string(), z.unknown())).nullish(),
				}),
			)
			.optional(),
		metrics: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					description: z.string().nullish(),
					domain: z.string().nullish(),
					type: z.string().nullish(),
					higherValuesAreBetter: z.boolean().nullish(),
					qualitative: z.boolean().nullish(),
					hidden: z.boolean().nullish(),
					custom: z.boolean().nullish(),
				}),
			)
			.optional(),
		periods: z
			.array(
				z.looseObject({
					index: z.union([z.number(), z.string()]).nullish(),
					mode: z.string().nullish(),
					date: z.string().nullish(),
					parameter: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'measures.searchHistory': z
		.looseObject({
			paging: z
				.looseObject({
					pageIndex: z.union([z.number(), z.string()]).nullish(),
					pageSize: z.union([z.number(), z.string()]).nullish(),
					total: z.union([z.number(), z.string()]).nullish(),
				})
				.optional(),
			measures: z
				.array(
					z.looseObject({
						metric: z.string().nullish(),
						history: z.array(z.record(z.string(), z.unknown())).nullish(),
					}),
				)
				.optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'metrics.search': z
		.looseObject({
			metrics: z
				.array(
					z.looseObject({
						id: z.union([z.string().min(1), z.number().int()]).nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
						description: z.string().nullish(),
						domain: z.string().nullish(),
						type: z.string().nullish(),
						direction: z.union([z.number(), z.string()]).nullish(),
						qualitative: z.boolean().nullish(),
						hidden: z.boolean().nullish(),
						custom: z.boolean().nullish(),
					}),
				)
				.optional(),
			total: z.union([z.number(), z.string()]).optional(),
			p: z.union([z.number(), z.string()]).optional(),
			ps: z.union([z.number(), z.string()]).optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'metrics.types': z.looseObject({ types: z.array(z.string()).optional() }),
	'projectAnalyses.search': z
		.looseObject({
			paging: z
				.looseObject({
					pageIndex: z.union([z.number(), z.string()]).nullish(),
					pageSize: z.union([z.number(), z.string()]).nullish(),
					total: z.union([z.number(), z.string()]).nullish(),
				})
				.optional(),
			analyses: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						date: z.string().nullish(),
						events: z.array(z.record(z.string(), z.unknown())).nullish(),
						projectVersion: z.string().nullish(),
						buildString: z.string().nullish(),
						manualNewCodePeriodBaseline: z.boolean().nullish(),
						revision: z.string().nullish(),
						relativePathFromScmRoot: z.string().nullish(),
					}),
				)
				.optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'projectBranches.list': z
		.looseObject({
			branches: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						isMain: z.boolean().nullish(),
						type: z.string().nullish(),
						mergeBranch: z.string().nullish(),
						status: z
							.looseObject({
								qualityGateStatus: z.string().nullish(),
								bugs: z.union([z.number(), z.string()]).nullish(),
								vulnerabilities: z.union([z.number(), z.string()]).nullish(),
								codeSmells: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						analysisDate: z.string().nullish(),
						commit: z.looseObject({ sha: z.string().nullish() }).nullish(),
						branchId: z.union([z.string().min(1), z.number().int()]).nullish(),
						branchUuidV1: z.string().nullish(),
					}),
				)
				.optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'projectPullRequests.list': z
		.looseObject({
			pullRequests: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						title: z.string().nullish(),
						branch: z.string().nullish(),
						base: z.string().nullish(),
						status: z
							.looseObject({
								qualityGateStatus: z.string().nullish(),
								bugs: z.union([z.number(), z.string()]).nullish(),
								vulnerabilities: z.union([z.number(), z.string()]).nullish(),
								codeSmells: z.union([z.number(), z.string()]).nullish(),
							})
							.nullish(),
						analysisDate: z.string().nullish(),
						url: z.string().nullish(),
						target: z.string().nullish(),
						commit: z.looseObject({ sha: z.string().nullish() }).nullish(),
						contributors: z.array(z.record(z.string(), z.unknown())).nullish(),
						pullRequestUuidV1: z.string().nullish(),
						pullRequestId: z
							.union([z.string().min(1), z.number().int()])
							.nullish(),
					}),
				)
				.optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'projectTags.search': z
		.looseObject({ tags: z.array(z.string()).optional() })
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'projects.search': z
		.looseObject({
			paging: z
				.looseObject({
					pageIndex: z.union([z.number(), z.string()]).nullish(),
					pageSize: z.union([z.number(), z.string()]).nullish(),
					total: z.union([z.number(), z.string()]).nullish(),
				})
				.optional(),
			components: z
				.array(
					z.looseObject({
						organization: z.string().nullish(),
						key: z.string().nullish(),
						name: z.string().nullish(),
						qualifier: z.string().nullish(),
						visibility: z.string().nullish(),
						lastAnalysisDate: z.string().nullish(),
						revision: z.string().nullish(),
						uuidV4: z.string().nullish(),
					}),
				)
				.optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'qualityProfiles.changelog': z.looseObject({
		total: z.union([z.number(), z.string()]).optional(),
		ps: z.union([z.number(), z.string()]).optional(),
		p: z.union([z.number(), z.string()]).optional(),
		events: z
			.array(
				z.looseObject({
					date: z.string().nullish(),
					action: z.string().nullish(),
					authorLogin: z.string().nullish(),
					authorName: z.string().nullish(),
					ruleKey: z.string().nullish(),
					ruleName: z.string().nullish(),
					cleanCodeAttribute: z.string().nullish(),
					cleanCodeAttributeCategory: z.string().nullish(),
					impacts: z.array(z.record(z.string(), z.unknown())).nullish(),
					params: z.looseObject({ severity: z.string().nullish() }).nullish(),
				}),
			)
			.optional(),
	}),
	'qualityProfiles.inheritance': z.looseObject({
		profile: z
			.looseObject({
				key: z.string().nullish(),
				name: z.string().nullish(),
				parent: z.string().nullish(),
				activeRuleCount: z.union([z.number(), z.string()]).nullish(),
				overridingRuleCount: z.union([z.number(), z.string()]).nullish(),
				isBuiltIn: z.boolean().nullish(),
			})
			.optional(),
		ancestors: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					parent: z.string().nullish(),
					activeRuleCount: z.union([z.number(), z.string()]).nullish(),
					isBuiltIn: z.boolean().nullish(),
				}),
			)
			.optional(),
		children: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					activeRuleCount: z.union([z.number(), z.string()]).nullish(),
					isBuiltIn: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'qualityProfiles.projects': z.looseObject({
		paging: z
			.looseObject({
				pageIndex: z.union([z.number(), z.string()]).nullish(),
				pageSize: z.union([z.number(), z.string()]).nullish(),
				total: z.union([z.number(), z.string()]).nullish(),
			})
			.optional(),
		results: z
			.array(
				z.looseObject({
					id: z.union([z.string().min(1), z.number().int()]).nullish(),
					key: z.string().nullish(),
					name: z.string().nullish(),
					selected: z.boolean().nullish(),
				}),
			)
			.optional(),
	}),
	'qualityProfiles.search': z
		.looseObject({
			profiles: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						name: z.string().nullish(),
						language: z.string().nullish(),
						languageName: z.string().nullish(),
						isInherited: z.boolean().nullish(),
						isBuiltIn: z.boolean().nullish(),
						activeRuleCount: z.union([z.number(), z.string()]).nullish(),
						activeDeprecatedRuleCount: z
							.union([z.number(), z.string()])
							.nullish(),
						isDefault: z.boolean().nullish(),
						ruleUpdatedAt: z.string().nullish(),
						lastUsed: z.string().nullish(),
						actions: z
							.looseObject({
								edit: z.boolean().nullish(),
								setAsDefault: z.boolean().nullish(),
								copy: z.boolean().nullish(),
								delete: z.boolean().nullish(),
								associateProjects: z.boolean().nullish(),
							})
							.nullish(),
					}),
				)
				.optional(),
			actions: z.looseObject({ create: z.boolean().nullish() }).optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'rules.repositories': z.looseObject({
		repositories: z
			.array(
				z.looseObject({
					key: z.string().nullish(),
					name: z.string().nullish(),
					language: z.string().nullish(),
				}),
			)
			.optional(),
	}),
	'rules.search': z
		.looseObject({
			total: z.union([z.number(), z.string()]).optional(),
			p: z.union([z.number(), z.string()]).optional(),
			ps: z.union([z.number(), z.string()]).optional(),
			rules: z
				.array(
					z.looseObject({
						key: z.string().nullish(),
						repo: z.string().nullish(),
						name: z.string().nullish(),
						createdAt: z.string().nullish(),
						updatedAt: z.string().nullish(),
						htmlDesc: z.string().nullish(),
						severity: z.string().nullish(),
						status: z.string().nullish(),
						internalKey: z.string().nullish(),
						isTemplate: z.boolean().nullish(),
						tags: z.array(z.unknown()).nullish(),
						sysTags: z.array(z.string()).nullish(),
						lang: z.string().nullish(),
						langName: z.string().nullish(),
						scope: z.string().nullish(),
						isExternal: z.boolean().nullish(),
						type: z.string().nullish(),
						descriptionSections: z
							.array(z.record(z.string(), z.unknown()))
							.nullish(),
						params: z.array(z.record(z.string(), z.unknown())).nullish(),
					}),
				)
				.optional(),
			actives: z.looseObject({}).optional(),
			facets: z
				.array(
					z.looseObject({
						name: z.string().nullish(),
						values: z.array(z.record(z.string(), z.unknown())).nullish(),
					}),
				)
				.optional(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'rules.show': z.looseObject({
		rule: z
			.looseObject({
				key: z.string().nullish(),
				repo: z.string().nullish(),
				name: z.string().nullish(),
				createdAt: z.string().nullish(),
				htmlDesc: z.string().nullish(),
				mdDesc: z.string().nullish(),
				severity: z.string().nullish(),
				status: z.string().nullish(),
				isTemplate: z.boolean().nullish(),
				tags: z.array(z.unknown()).nullish(),
				sysTags: z.array(z.string()).nullish(),
				lang: z.string().nullish(),
				langName: z.string().nullish(),
				params: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							htmlDesc: z.string().nullish(),
							defaultValue: z.string().nullish(),
							type: z.string().nullish(),
						}),
					)
					.nullish(),
				defaultDebtRemFnType: z.string().nullish(),
				defaultDebtRemFnCoeff: z.string().nullish(),
				defaultDebtRemFnOffset: z.string().nullish(),
				effortToFixDescription: z.string().nullish(),
				debtOverloaded: z.boolean().nullish(),
				debtRemFnType: z.string().nullish(),
				debtRemFnCoeff: z.string().nullish(),
				debtRemFnOffset: z.string().nullish(),
				type: z.string().nullish(),
				defaultRemFnType: z.string().nullish(),
				defaultRemFnGapMultiplier: z.string().nullish(),
				defaultRemFnBaseEffort: z.string().nullish(),
				remFnType: z.string().nullish(),
				remFnGapMultiplier: z.string().nullish(),
				remFnBaseEffort: z.string().nullish(),
				remFnOverloaded: z.boolean().nullish(),
				gapDescription: z.string().nullish(),
				scope: z.string().nullish(),
				isExternal: z.boolean().nullish(),
				descriptionSections: z
					.array(
						z.looseObject({
							key: z.string().nullish(),
							content: z.string().nullish(),
						}),
					)
					.nullish(),
				educationPrinciples: z.array(z.unknown()).nullish(),
				cleanCodeAttribute: z.string().nullish(),
				cleanCodeAttributeCategory: z.string().nullish(),
				impacts: z
					.array(
						z.looseObject({
							softwareQuality: z.string().nullish(),
							severity: z.string().nullish(),
						}),
					)
					.nullish(),
			})
			.optional(),
		actives: z.array(z.unknown()).optional(),
	}),
	'rules.tags': z.looseObject({ tags: z.array(z.string()).optional() }),
	'dopTranslation.createOrUpdateBoundProject':
		responseBoundProjectCreateRestResponse,
	'dopTranslation.createBoundProject': z.union([
		responseBoundProjectCreateRestResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'usersManagement.searchUsers': responseUsersSearchRestResponse.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'usersManagement.createUser': z.union([
		responseUserRestResponseForAdmins,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'remediationAgent.createPullRequestJob': z.union([
		responseJob,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'remediationAgent.createBacklogJob': z.union([
		responseJob,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'fixSuggestions.createAiFixSuggestion': z.union([
		responseFixSuggestionResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'dashboards.list': responseDashboardsResponse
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
					['dashboards'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'dashboards.create': responseDashboardResponse,
	'authorizations.searchGroups': responseGroupsSearchRestResponse.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'authorizations.createGroup': z.union([
		responseGroupRestResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'authorizations.searchGroupMemberships':
		responseGroupsMembershipSearchRestResponse.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'authorizations.addGroupMembership': z.union([
		responseGroupMembershipRestResponse,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'architecture.getSdks': responseSdkListResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['sdks'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'architecture.createSdks': responseSdk,
	'architecture.getProjectRelationships':
		responseProjectRelationshipPagedResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['projectRelationships'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'architecture.createProjectRelationships': responseProjectRelationship,
	'architecture.getProjectIntendedArchitectures':
		responseGetProjectIntendedArchitecturesResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['intendedArchitectures'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'architecture.createProjectIntendedArchitecture':
		responseIntendedArchitectureResource,
	'architecture.getProjectDirectives':
		responseGetProjectDirectivesResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['projectDirectives'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'architecture.createProjectDirective': responseProjectDirective,
	'architecture.getPatterns': z.array(jsonObject),
	'architecture.createPatterns': responseArchitecturePattern,
	'architecture.getOrganizationPlaceholders':
		responseOrganizationPlaceholderListResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['placeholders'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'architecture.createOrganizationPlaceholders':
		responseOrganizationPlaceholder,
	'architecture.getOrganizationModels':
		responseOrganizationModelsResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['results'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'architecture.createOrganizationModels': responseOrganizationModel,
	'architecture.getDirectives': responseDirectivePagedResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['directives'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'architecture.createDirectives': responseDirective,
	'architecture.getBoundaryDescriptors':
		responseBoundaryDescriptorPagedResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['boundaryDescriptors'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'architecture.createBoundaryDescriptors': responseBoundaryDescriptor,
	'architecture.getAssertions': responseAssertionListResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['assertions'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'architecture.createAssertions': responseAssertion,
	'architecture.createAnalysis': z.union([
		z.string(),
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'usersManagement.fetchUser': responseUserRestResponseForAdmins,
	'usersManagement.deactivateUser': z.null(),
	'usersManagement.updateUser': responseUserRestResponseForAdmins,
	'dashboards.get': responseDashboardResponse,
	'dashboards.delete': z.null(),
	'dashboards.update': responseDashboardResponse,
	'authorizations.fetchGroup': responseGroupRestResponse,
	'authorizations.deleteGroup': z.null(),
	'authorizations.updateGroup': responseGroupRestResponse,
	'architecture.getSdksById': responseSdk.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['sdkBoundaryDescriptors'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'architecture.deleteSdks': z.null(),
	'architecture.updateSdks': responseSdk,
	'architecture.getProjectRelationshipsById': responseProjectRelationship,
	'architecture.deleteProjectRelationships': z.null(),
	'architecture.updateProjectRelationships': responseProjectRelationship,
	'architecture.deleteProjectIntendedArchitecture': z.null(),
	'architecture.updateProjectIntendedArchitecture':
		responseIntendedArchitectureResource,
	'architecture.getProjectDirective': responseProjectDirective,
	'architecture.deleteProjectDirective': z.null(),
	'architecture.updateProjectDirective': responseProjectDirective,
	'architecture.getPatternsById': responseArchitecturePattern,
	'architecture.deletePatterns': z.null(),
	'architecture.updatePatterns': responseArchitecturePattern,
	'architecture.getOrganizationPlaceholdersById':
		responseOrganizationPlaceholder,
	'architecture.deleteOrganizationPlaceholders': z.null(),
	'architecture.updateOrganizationPlaceholders':
		responseOrganizationPlaceholder,
	'architecture.getOrganizationModelsById': responseOrganizationModel,
	'architecture.deleteOrganizationModels': z.null(),
	'architecture.updateOrganizationModels': responseOrganizationModel,
	'architecture.getBoundaryDescriptorsById': responseBoundaryDescriptor,
	'architecture.deleteBoundaryDescriptors': z.null(),
	'architecture.updateBoundaryDescriptors': responseBoundaryDescriptor,
	'architecture.getAssertionsById': responseAssertion,
	'architecture.deleteAssertions': z.null(),
	'architecture.updateAssertions': responseAssertion,
	'sca.getSbomReport': jsonObject,
	'sca.getRiskReport': z.array(jsonObject),
	'remediationAgent.getPullRequestJob': responseJob,
	'remediationAgent.getBlockedRules': responseBlockedRules.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['ruleRepositories', 'rules'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'remediationAgent.getBacklogJob': responseJob,
	'onboarding.getStatistics': responseOnboardingStatisticsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['timeline'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'onboarding.getProjects': responseOnboardingProjectsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['projects'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'onboarding.getOverview': responseOnboardingOverviewResponse,
	'onboarding.getOrganizations': responseOnboardingOrganizationsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['organizations'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'history.getScaResolutionHistory':
		responseScaResolutionHistoryResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['scaResolutionHistory'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'history.getProjectScaResolution':
		responseProjectScaResolutionResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['projectScaResolution'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'history.getProjectMeasures': responseProjectMeasuresResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['projectMeasures'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'history.getProjectIssueResolution':
		responseProjectIssueResolutionResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['projectIssueResolution'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'history.getProjectIssueCounts': responseProjectIssueCountsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['projectIssueCounts'].every((name) =>
					Array.isArray(Reflect.get(v, name)),
				)),
		'Missing required collection',
	),
	'history.getMeasuresHistory': responseMeasuresHistoryResponse,
	'history.getIssueResolutionHistory':
		responseIssueResolutionHistoryResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['issueResolutionHistory'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'history.getIssueDensityHistory': responseIssueDensityHistoryResponse,
	'history.getIssueCountHistory': responseIssueCountHistoryResponse,
	'fixSuggestions.getIssueAiFixSuggestionAvailability':
		responseFixSuggestionIssueResponse,
	'dopTranslation.getJFrogEvidence': responseSonarQubeStatement,
	'dopTranslation.fetchAllDopSettings': responseDopSettingsRestResponse,
	'dashboards.listBuiltInDashboards': responseBuiltInDashboardsResponse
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
					['dashboards'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'dashboards.getBuiltInDashboard': responseBuiltInDashboardResponse,
	'components.getProjects': responseProjectsSearchRestResponse,
	'architecture.getUdgBundles': responseUdgBundlesResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['udgBundles'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'architecture.getSnapshots': responseSnapshotPagedResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['snapshots'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'architecture.getProjectSummaries':
		responseGetProjectSummariesResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['projectSummaries'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'architecture.getProjectFindings': responseGetProjectFindingsResponse.refine(
		(v) =>
			v === null ||
			(typeof v === 'object' &&
				['findings'].every((name) => Array.isArray(Reflect.get(v, name)))),
		'Missing required collection',
	),
	'architecture.getProjectConfigurations': z.array(jsonObject),
	'architecture.getOrganizationFindings':
		responseOrganizationFindingsResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['organizationFindings'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'architecture.getOrganizationComponents':
		responseOrganizationComponentListResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['components'].every((name) => Array.isArray(Reflect.get(v, name)))),
			'Missing required collection',
		),
	'architecture.getOrganizationComponentsById': responseOrganizationComponent,
	'architecture.getOrganizationArchitectures':
		responseOrganizationArchitectureResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['organizationArchitectures'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'architecture.getExternalInterfaces':
		responseExternalInterfaceListResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['externalInterfaces'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'architecture.getDirectivesById': responseDirective,
	'architecture.deleteDirectives': z.null(),
	'architecture.getCurrentArchitectures':
		responseGetCurrentArchitecturesResponse.refine(
			(v) =>
				v === null ||
				(typeof v === 'object' &&
					['currentArchitectures'].every((name) =>
						Array.isArray(Reflect.get(v, name)),
					)),
			'Missing required collection',
		),
	'analysis.getVersion': z.string(),
	'analysis.getJresMetadata': z.array(jsonObject),
	'analysis.downloadJre': responseJreInfoRestResponse,
	'analysis.downloadScannerEngine': responseEngineInfoRestResponse,
	'analysis.getActiveRules': z.array(jsonObject),
	'agentic.searchJobs': responseAgenticJobsSearchRestResponse.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			Reflect.get(value, 'jobs') != null,
		'Missing jobs list',
	),
	'agentic.downloadJobLogs': FileOutputSchema,
	'mcpOauth.revokeMcpOAuthAuthorizations': z.null(),
	'authorizations.removeGroupMembership': z.null(),
	'almIntegrations.listAzureProjects': jsonObject.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'almIntegrations.listBitbucketserverProjects': jsonObject.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'almIntegrations.searchAzureRepos': jsonObject,
	'almIntegrations.searchBitbucketcloudRepos': jsonObject,
	'almIntegrations.searchBitbucketserverRepos': jsonObject,
	'almIntegrations.searchGitlabRepos': jsonObject,
	'almIntegrations.setPat': z.null(),
	'almSettings.countBinding': jsonObject,
	'almSettings.createAzure': z.null(),
	'almSettings.createBitbucket': z.null(),
	'almSettings.createBitbucketcloud': z.null(),
	'almSettings.createGithub': z.null(),
	'almSettings.createGitlab': z.null(),
	'almSettings.delete': z.null(),
	'almSettings.deleteBinding': z.null(),
	'almSettings.getBinding': jsonObject,
	'almSettings.list': jsonObject.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'almSettings.listDefinitions': jsonObject.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'almSettings.updateAzure': z.null(),
	'almSettings.updateBitbucket': z.null(),
	'almSettings.updateBitbucketcloud': z.null(),
	'almSettings.updateGithub': z.null(),
	'almSettings.updateGitlab': z.null(),
	'almSettings.validate': jsonObject,
	'analysisCache.get': FileOutputSchema,
	'applications.addProject': z.null(),
	'applications.create': jsonObject,
	'applications.createBranch': z.null(),
	'applications.delete': z.null(),
	'applications.deleteBranch': z.null(),
	'applications.removeProject': z.null(),
	'applications.setTags': z.null(),
	'applications.show': jsonObject,
	'applications.update': z.null(),
	'applications.updateBranch': z.null(),
	'auditLogs.download': jsonObject,
	'editions.activateGracePeriod': z.null(),
	'favorites.add': z.null(),
	'favorites.remove': z.null(),
	'issues.bulkChange': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'issues.gitlabSastExport': jsonObject,
	'issues.reindex': z.null(),
	'issues.setSeverity': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'newCodePeriods.list': jsonObject.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'newCodePeriods.set': z.null(),
	'newCodePeriods.show': jsonObject,
	'newCodePeriods.unset': z.null(),
	'notifications.add': z.null(),
	'notifications.list': jsonObject.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'notifications.remove': z.null(),
	'permissions.addGroup': z.null(),
	'permissions.addGroupToTemplate': z.null(),
	'permissions.addProjectCreatorToTemplate': z.null(),
	'permissions.addUser': z.null(),
	'permissions.addUserToTemplate': z.null(),
	'permissions.applyTemplate': z.null(),
	'permissions.bulkApplyTemplate': z.null(),
	'permissions.createTemplate': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'permissions.deleteTemplate': z.null(),
	'permissions.removeGroup': z.null(),
	'permissions.removeGroupFromTemplate': z.null(),
	'permissions.removeProjectCreatorFromTemplate': z.null(),
	'permissions.removeUser': z.null(),
	'permissions.removeUserFromTemplate': z.null(),
	'permissions.searchTemplates': jsonObject,
	'permissions.setDefaultTemplate': z.null(),
	'permissions.updateTemplate': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projectAnalyses.createEvent': jsonObject,
	'projectAnalyses.delete': z.null(),
	'projectAnalyses.deleteEvent': z.null(),
	'projectAnalyses.updateEvent': jsonObject,
	'projectBranches.delete': z.null(),
	'projectBranches.rename': z.null(),
	'projectBranches.setAutomaticDeletionProtection': z.null(),
	'projectBranches.setMain': z.null(),
	'projectLinks.create': jsonObject,
	'projectLinks.delete': z.null(),
	'projectLinks.search': jsonObject.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'projectPullRequests.delete': z.null(),
	'projectTags.set': z.null(),
	'projects.bulkDelete': z.null(),
	'projects.create': jsonObject,
	'projects.delete': z.null(),
	'projects.exportFindings': jsonObject,
	'projects.getContainsAiCode': jsonObject,
	'projects.licenseUsage': jsonObject,
	'projects.setContainsAiCode': z.null(),
	'projects.updateKey': z.null(),
	'projects.updateVisibility': z.null(),
	'qualityGates.addGroup': z.null(),
	'qualityGates.addUser': z.null(),
	'qualityGates.copy': z.null(),
	'qualityGates.create': jsonObject,
	'qualityGates.createCondition': jsonObject,
	'qualityGates.deleteCondition': z.null(),
	'qualityGates.deselect': z.null(),
	'qualityGates.destroy': z.null(),
	'qualityGates.getByProject': jsonObject,
	'qualityGates.list': jsonObject.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'qualityGates.projectStatus': jsonObject,
	'qualityGates.removeGroup': z.null(),
	'qualityGates.removeUser': z.null(),
	'qualityGates.rename': z.null(),
	'qualityGates.search': jsonObject,
	'qualityGates.searchGroups': jsonObject,
	'qualityGates.searchUsers': jsonObject,
	'qualityGates.select': z.null(),
	'qualityGates.setAsDefault': z.null(),
	'qualityGates.show': jsonObject,
	'qualityGates.updateCondition': z.null(),
	'qualityProfiles.activateRule': z.null(),
	'qualityProfiles.activateRules': z.union([
		z
			.looseObject({
				succeeded: numeric.nullish(),
				failed: numeric.nullish(),
				errors: z.array(z.json()).nullish(),
			})
			.nullable(),
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'qualityProfiles.addProject': z.null(),
	'qualityProfiles.changeParent': z.null(),
	'qualityProfiles.copy': jsonObject,
	'qualityProfiles.create': jsonObject,
	'qualityProfiles.deactivateRule': z.null(),
	'qualityProfiles.deactivateRules': z.union([
		z
			.looseObject({
				succeeded: numeric.nullish(),
				failed: numeric.nullish(),
				errors: z.array(z.json()).nullish(),
			})
			.nullable(),
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'qualityProfiles.delete': z.null(),
	'qualityProfiles.removeProject': z.null(),
	'qualityProfiles.rename': z.null(),
	'qualityProfiles.setDefault': z.null(),
	'rules.create': jsonObject,
	'rules.delete': z.null(),
	'rules.update': jsonObject,
	'views.addApplication': z.null(),
	'views.addApplicationBranch': z.null(),
	'views.addPortfolio': z.null(),
	'views.addProject': z.null(),
	'views.addProjectBranch': z.null(),
	'views.applications': jsonObject,
	'views.create': z.null(),
	'views.delete': z.null(),
	'views.list': jsonObject.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'views.move': z.null(),
	'views.moveOptions': jsonObject,
	'views.portfolios': jsonObject,
	'views.removeApplication': z.null(),
	'views.removeApplicationBranch': z.null(),
	'views.removePortfolio': z.null(),
	'views.removeProject': z.null(),
	'views.removeProjectBranch': z.null(),
	'views.setManualMode': z.null(),
	'views.setNoneMode': z.null(),
	'views.setRegexpMode': z.null(),
	'views.setRemainingProjectsMode': z.null(),
	'views.setTagsMode': z.null(),
	'views.show': jsonObject,
	'views.update': z.null(),
	'webhooks.create': z
		.union([jsonObject, z.looseObject({ status: z.literal('accepted') })])
		.refine(
			(v) => v != null && typeof v === 'object' && Object.hasOwn(v, 'webhook'),
			'Missing webhook',
		),
	'webhooks.delete': z.null(),
	'webhooks.list': jsonObject.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'webhooks.update': z.null(),
	'applications.createWithVisibility': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.createWithVisibility': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
};
