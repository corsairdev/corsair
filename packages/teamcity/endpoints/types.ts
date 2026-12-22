import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

const agentPoolInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
});
const agentInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	connected: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	authorized: z.boolean().nullish(),
	version: z.string().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
});
const projectInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	parentProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	archived: z.boolean().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
});
const agentTypeInfo = z.looseObject({
	name: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const buildTypeInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	paused: z.boolean().nullish(),
	projectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
});
const buildInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	buildTypeId: z.union([z.string().min(1), z.number().int()]).nullish(),
	number: z.string().nullish(),
	status: z.string().nullish(),
	state: z.string().nullish(),
	running: z.boolean().nullish(),
	personal: z.boolean().nullish(),
	percentageComplete: z.number().nullish(),
	branchName: z.string().nullish(),
	defaultBranch: z.boolean().nullish(),
	pinned: z.boolean().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
	queuePosition: z.number().nullish(),
	queuedDate: z.string().nullish(),
	startDate: z.string().nullish(),
	finishDate: z.string().nullish(),
});
const investigationInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	state: z.string().nullish(),
	href: z.string().nullish(),
});
const changeInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	version: z.string().nullish(),
	username: z.string().nullish(),
	date: z.string().nullish(),
	personal: z.boolean().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
	type: z.string().nullish(),
});
const muteInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	href: z.string().nullish(),
});
const problemOccurrenceInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	type: z.string().nullish(),
	href: z.string().nullish(),
	muted: z.boolean().nullish(),
	newFailure: z.boolean().nullish(),
});
const problemInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	type: z.string().nullish(),
	href: z.string().nullish(),
});
const roleInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
});
const serverInfo = z.looseObject({
	version: z.string().nullish(),
	versionMajor: z.number().nullish(),
	versionMinor: z.number().nullish(),
	buildNumber: z.string().nullish(),
	webUrl: z.string().nullish(),
});
const nodeInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	state: z.string().nullish(),
});
const pluginInfo = z.looseObject({
	name: z.string().nullish(),
	version: z.string().nullish(),
});
const testOccurrenceInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	status: z.string().nullish(),
	ignored: z.boolean().nullish(),
	duration: z.number().nullish(),
	newFailure: z.boolean().nullish(),
	muted: z.boolean().nullish(),
	href: z.string().nullish(),
});
const testInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
});
const groupInfo = z.looseObject({
	key: z.string().nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
});
const roleAssignmentInfo = z.looseObject({ href: z.string().nullish() });
const userInfo = z.looseObject({
	username: z.string().nullish(),
	name: z.string().nullish(),
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	lastLogin: z.string().nullish(),
	href: z.string().nullish(),
});
const vcsRootInstanceInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	vcsName: z.string().nullish(),
	href: z.string().nullish(),
});
const vcsRootInfo = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	vcsName: z.string().nullish(),
	href: z.string().nullish(),
});

const numeric = z.union([z.number(), z.string()]);

const jsonValue = z.json();
const jsonObject = z.record(z.string(), jsonValue);
const requestagentPool = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	href: z.string().optional(),
	maxAgents: z.number().int().optional(),
	ownerProject: jsonObject.optional(),
	projects: jsonObject.optional(),
	agents: jsonObject.optional(),
	locator: z.string().optional(),
	agentTypes: jsonObject.optional(),
});
const responseagentPool = z.looseObject({
	id: numeric.nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
	maxAgents: numeric.nullish(),
	ownerProject: jsonObject.nullish(),
	projects: jsonObject.nullish(),
	agents: jsonObject.nullish(),
	locator: z.string().nullish(),
	agentTypes: jsonObject.nullish(),
});
const requestagent = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	typeId: z.union([z.string().min(1), z.number().int()]).optional(),
	connected: z.boolean().optional(),
	enabled: z.boolean().optional(),
	authorized: z.boolean().optional(),
	uptodate: z.boolean().optional(),
	upgrading: z.boolean().optional(),
	outdated: z.boolean().optional(),
	pluginsOutdated: z.boolean().optional(),
	javaOutdated: z.boolean().optional(),
	ip: z.string().optional(),
	protocol: z.enum(['unidirectional', 'bidirectional']).optional(),
	version: z.string().optional(),
	currentAgentVersion: z.string().optional(),
	lastActivityTime: z.string().optional(),
	idleSinceTime: z.string().optional(),
	disconnectionComment: z.string().optional(),
	registrationTimestamp: z.string().optional(),
	host: z.string().optional(),
	cpuRank: z.number().int().optional(),
	port: z.number().int().optional(),
	href: z.string().optional(),
	webUrl: z.string().optional(),
	build: jsonObject.optional(),
	links: jsonObject.optional(),
	enabledInfo: jsonObject.optional(),
	authorizedInfo: jsonObject.optional(),
	properties: jsonObject.optional(),
	cloudInstance: jsonObject.optional(),
	cloudImage: jsonObject.optional(),
	environment: jsonObject.optional(),
	pool: jsonObject.optional(),
	compatibilityPolicy: jsonObject.optional(),
	compatibleBuildTypes: jsonObject.optional(),
	incompatibleBuildTypes: jsonObject.optional(),
	builds: jsonObject.optional(),
	removed: z.boolean().optional(),
	locator: z.string().optional(),
});
const responseagent = z.looseObject({
	id: numeric.nullish(),
	name: z.string().nullish(),
	typeId: numeric.nullish(),
	connected: z.boolean().nullish(),
	enabled: z.boolean().nullish(),
	authorized: z.boolean().nullish(),
	uptodate: z.boolean().nullish(),
	upgrading: z.boolean().nullish(),
	outdated: z.boolean().nullish(),
	pluginsOutdated: z.boolean().nullish(),
	javaOutdated: z.boolean().nullish(),
	ip: z.string().nullish(),
	protocol: z.string().nullish(),
	version: z.string().nullish(),
	currentAgentVersion: z.string().nullish(),
	lastActivityTime: z.string().nullish(),
	idleSinceTime: z.string().nullish(),
	disconnectionComment: z.string().nullish(),
	registrationTimestamp: z.string().nullish(),
	host: z.string().nullish(),
	cpuRank: numeric.nullish(),
	port: numeric.nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
	build: jsonObject.nullish(),
	links: jsonObject.nullish(),
	enabledInfo: jsonObject.nullish(),
	authorizedInfo: jsonObject.nullish(),
	properties: jsonObject.nullish(),
	cloudInstance: jsonObject.nullish(),
	cloudImage: jsonObject.nullish(),
	environment: jsonObject.nullish(),
	pool: jsonObject.nullish(),
	compatibilityPolicy: jsonObject.nullish(),
	compatibleBuildTypes: jsonObject.nullish(),
	incompatibleBuildTypes: jsonObject.nullish(),
	builds: jsonObject.nullish(),
	removed: z.boolean().nullish(),
	locator: z.string().nullish(),
});
const requestauthorizationTokensRequirements = z.looseObject({
	timeToLiveSeconds: z.number().int().optional(),
	count: z.number().int().optional(),
});
const responseitems = z.looseObject({ item: z.array(z.string()).nullish() });
const requestproject = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	internalId: z.union([z.string().min(1), z.number().int()]).optional(),
	uuid: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	parentProjectId: z.union([z.string().min(1), z.number().int()]).optional(),
	parentProjectInternalId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	parentProjectName: z.string().optional(),
	archived: z.boolean().optional(),
	virtual: z.boolean().optional(),
	description: z.string().optional(),
	href: z.string().optional(),
	webUrl: z.string().optional(),
	links: jsonObject.optional(),
	parentProject: jsonObject.optional(),
	readOnlyUI: jsonObject.optional(),
	defaultTemplate: jsonObject.optional(),
	buildTypes: jsonObject.optional(),
	templates: jsonObject.optional(),
	deploymentDashboards: jsonObject.optional(),
	parameters: jsonObject.optional(),
	vcsRoots: jsonObject.optional(),
	projectFeatures: jsonObject.optional(),
	projects: jsonObject.optional(),
	cloudProfiles: jsonObject.optional(),
	ancestorProjects: jsonObject.optional(),
	holdsPipeline: z.boolean().optional(),
	locator: z.string().optional(),
});
const responseproject = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	internalId: z.union([z.string().min(1), z.number().int()]).nullish(),
	uuid: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	parentProjectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	parentProjectInternalId: z
		.union([z.string().min(1), z.number().int()])
		.nullish(),
	parentProjectName: z.string().nullish(),
	archived: z.boolean().nullish(),
	virtual: z.boolean().nullish(),
	description: z.string().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
	links: jsonObject.nullish(),
	parentProject: jsonObject.nullish(),
	readOnlyUI: jsonObject.nullish(),
	defaultTemplate: jsonObject.nullish(),
	buildTypes: jsonObject.nullish(),
	templates: jsonObject.nullish(),
	deploymentDashboards: jsonObject.nullish(),
	parameters: jsonObject.nullish(),
	vcsRoots: jsonObject.nullish(),
	projectFeatures: jsonObject.nullish(),
	projects: jsonObject.nullish(),
	cloudProfiles: jsonObject.nullish(),
	ancestorProjects: jsonObject.nullish(),
	holdsPipeline: z.boolean().nullish(),
	locator: z.string().nullish(),
});
const requestprojects = z.looseObject({
	count: z.number().int().optional(),
	href: z.string().optional(),
	nextHref: z.string().optional(),
	prevHref: z.string().optional(),
	project: z.array(jsonObject).optional(),
});
const responseprojects = z.looseObject({
	count: numeric.nullish(),
	href: z.string().nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	project: z.array(jsonObject).nullish(),
});
const responseauthorizedInfo = z.looseObject({
	status: z.boolean().nullish(),
	comment: jsonObject.nullish(),
});
const requestauthorizedInfo = z.looseObject({
	status: z.boolean().optional(),
	comment: jsonObject.optional(),
});
const responsecompatibilityPolicy = z.looseObject({
	policy: z.string().nullish(),
	buildTypes: jsonObject.nullish(),
});
const requestcompatibilityPolicy = z.looseObject({
	policy: z.string().optional(),
	buildTypes: jsonObject.optional(),
});
const responseenabledInfo = z.looseObject({
	status: z.boolean().nullish(),
	comment: jsonObject.nullish(),
	statusSwitchTime: z.string().nullish(),
});
const requestenabledInfo = z.looseObject({
	status: z.boolean().optional(),
	comment: jsonObject.optional(),
	statusSwitchTime: z.string().optional(),
});
const responsecompatibilities = z.looseObject({
	count: numeric.nullish(),
	compatibility: z.array(jsonObject).nullish(),
});
const responseauditEvents = z.looseObject({
	count: numeric.nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	href: z.string().nullish(),
	auditEvent: z.array(jsonObject).nullish(),
});
const responseauditEvent = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	timestamp: z.string().nullish(),
	comment: z.string().nullish(),
	action: jsonObject.nullish(),
	relatedEntities: jsonObject.nullish(),
	user: jsonObject.nullish(),
});
const requestbuilds = z.looseObject({
	href: z.string().optional(),
	build: z.array(jsonObject).optional(),
	nextHref: z.string().optional(),
	prevHref: z.string().optional(),
	count: z.number().int().optional(),
});
const responsebuilds = z.looseObject({
	href: z.string().nullish(),
	build: z.array(jsonObject).nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	count: numeric.nullish(),
});
const responsebuild = z.looseObject({
	id: numeric.nullish(),
	taskId: numeric.nullish(),
	buildTypeId: z.union([z.string().min(1), z.number().int()]).nullish(),
	buildTypeInternalId: z.union([z.string().min(1), z.number().int()]).nullish(),
	number: z.string().nullish(),
	status: z.string().nullish(),
	state: z.string().nullish(),
	running: z.boolean().nullish(),
	composite: z.boolean().nullish(),
	failedToStart: z.boolean().nullish(),
	personal: z.boolean().nullish(),
	percentageComplete: numeric.nullish(),
	branchName: z.string().nullish(),
	defaultBranch: z.boolean().nullish(),
	unspecifiedBranch: z.boolean().nullish(),
	history: z.boolean().nullish(),
	pinned: z.boolean().nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
	queuePosition: numeric.nullish(),
	limitedChangesCount: numeric.nullish(),
	artifactsDirectory: z.string().nullish(),
	links: jsonObject.nullish(),
	statusText: z.string().nullish(),
	buildType: jsonObject.nullish(),
	comment: jsonObject.nullish(),
	tags: jsonObject.nullish(),
	pinInfo: jsonObject.nullish(),
	user: jsonObject.nullish(),
	startEstimate: z.string().nullish(),
	waitReason: z.string().nullish(),
	finishEstimate: z.string().nullish(),
	delayedByBuild: jsonObject.nullish(),
	plannedAgent: jsonObject.nullish(),
	approvalInfo: jsonObject.nullish(),
	'running-info': jsonObject.nullish(),
	canceledInfo: jsonObject.nullish(),
	queuedDate: z.string().nullish(),
	startDate: z.string().nullish(),
	finishDate: z.string().nullish(),
	triggered: jsonObject.nullish(),
	lastChanges: jsonObject.nullish(),
	changes: jsonObject.nullish(),
	revisions: jsonObject.nullish(),
	versionedSettingsRevision: jsonObject.nullish(),
	artifactDependencyChanges: jsonObject.nullish(),
	agent: jsonObject.nullish(),
	compatibleAgents: jsonObject.nullish(),
	compatibleCloudImages: jsonObject.nullish(),
	testOccurrences: jsonObject.nullish(),
	problemOccurrences: jsonObject.nullish(),
	artifacts: jsonObject.nullish(),
	relatedIssues: jsonObject.nullish(),
	properties: jsonObject.nullish(),
	resultingProperties: jsonObject.nullish(),
	originalProperties: jsonObject.nullish(),
	startProperties: jsonObject.nullish(),
	attributes: jsonObject.nullish(),
	statistics: jsonObject.nullish(),
	metadata: jsonObject.nullish(),
	'snapshot-dependencies': jsonObject.nullish(),
	'artifact-dependencies': jsonObject.nullish(),
	'custom-artifact-dependencies': jsonObject.nullish(),
	settingsHash: z.string().nullish(),
	currentSettingsHash: z.string().nullish(),
	modificationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	chainModificationId: z.union([z.string().min(1), z.number().int()]).nullish(),
	replacementIds: jsonObject.nullish(),
	related: jsonObject.nullish(),
	triggeringOptions: jsonObject.nullish(),
	usedByOtherBuilds: z.boolean().nullish(),
	statusChangeComment: jsonObject.nullish(),
	vcsLabels: z.array(jsonObject).nullish(),
	detachedFromAgent: z.boolean().nullish(),
	finishOnAgentDate: z.string().nullish(),
	customized: z.boolean().nullish(),
	customization: jsonObject.nullish(),
	changesCollectingInProgress: z.boolean().nullish(),
	queuedWaitReasons: jsonObject.nullish(),
	downloadedArtifacts: jsonObject.nullish(),
	parallelized: z.boolean().nullish(),
	matrixConfiguration: jsonObject.nullish(),
	firstBuildWithSameChanges: jsonObject.nullish(),
	executor: jsonObject.nullish(),
	anchorBuild: jsonObject.nullish(),
	locator: z.string().nullish(),
});
const requestbuild = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	taskId: z.union([z.string().min(1), z.number().int()]).optional(),
	buildTypeId: z.union([z.string().min(1), z.number().int()]).optional(),
	buildTypeInternalId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	number: z.string().optional(),
	status: z.string().optional(),
	state: z
		.enum(['queued', 'finished', 'running', 'deleted', 'unknown'])
		.optional(),
	running: z.boolean().optional(),
	composite: z.boolean().optional(),
	failedToStart: z.boolean().optional(),
	personal: z.boolean().optional(),
	percentageComplete: z.number().int().optional(),
	branchName: z.string().optional(),
	defaultBranch: z.boolean().optional(),
	unspecifiedBranch: z.boolean().optional(),
	history: z.boolean().optional(),
	pinned: z.boolean().optional(),
	href: z.string().optional(),
	webUrl: z.string().optional(),
	queuePosition: z.number().int().optional(),
	limitedChangesCount: z.number().int().optional(),
	artifactsDirectory: z.string().optional(),
	links: jsonObject.optional(),
	statusText: z.string().optional(),
	buildType: jsonObject.optional(),
	comment: jsonObject.optional(),
	tags: jsonObject.optional(),
	pinInfo: jsonObject.optional(),
	user: jsonObject.optional(),
	startEstimate: z.string().optional(),
	waitReason: z.string().optional(),
	finishEstimate: z.string().optional(),
	delayedByBuild: jsonObject.optional(),
	plannedAgent: jsonObject.optional(),
	approvalInfo: jsonObject.optional(),
	'running-info': jsonObject.optional(),
	canceledInfo: jsonObject.optional(),
	queuedDate: z.string().optional(),
	startDate: z.string().optional(),
	finishDate: z.string().optional(),
	triggered: jsonObject.optional(),
	lastChanges: jsonObject.optional(),
	changes: jsonObject.optional(),
	revisions: jsonObject.optional(),
	versionedSettingsRevision: jsonObject.optional(),
	artifactDependencyChanges: jsonObject.optional(),
	agent: jsonObject.optional(),
	compatibleAgents: jsonObject.optional(),
	compatibleCloudImages: jsonObject.optional(),
	testOccurrences: jsonObject.optional(),
	problemOccurrences: jsonObject.optional(),
	artifacts: jsonObject.optional(),
	relatedIssues: jsonObject.optional(),
	properties: jsonObject.optional(),
	resultingProperties: jsonObject.optional(),
	originalProperties: jsonObject.optional(),
	startProperties: jsonObject.optional(),
	attributes: jsonObject.optional(),
	statistics: jsonObject.optional(),
	metadata: jsonObject.optional(),
	'snapshot-dependencies': jsonObject.optional(),
	'artifact-dependencies': jsonObject.optional(),
	'custom-artifact-dependencies': jsonObject.optional(),
	settingsHash: z.string().optional(),
	currentSettingsHash: z.string().optional(),
	modificationId: z.union([z.string().min(1), z.number().int()]).optional(),
	chainModificationId: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	replacementIds: jsonObject.optional(),
	related: jsonObject.optional(),
	triggeringOptions: jsonObject.optional(),
	usedByOtherBuilds: z.boolean().optional(),
	statusChangeComment: jsonObject.optional(),
	vcsLabels: z.array(jsonObject).optional(),
	detachedFromAgent: z.boolean().optional(),
	finishOnAgentDate: z.string().optional(),
	customized: z.boolean().optional(),
	customization: jsonObject.optional(),
	changesCollectingInProgress: z.boolean().optional(),
	queuedWaitReasons: jsonObject.optional(),
	downloadedArtifacts: jsonObject.optional(),
	parallelized: z.boolean().optional(),
	matrixConfiguration: jsonObject.optional(),
	firstBuildWithSameChanges: jsonObject.optional(),
	executor: jsonObject.optional(),
	anchorBuild: jsonObject.optional(),
	locator: z.string().optional(),
});
const requestBuildQueueUpdate = z.looseObject({
	paused: z.boolean().optional(),
	reason: z.string().optional(),
});
const responseapprovalInfo = z.looseObject({
	canBeApprovedByCurrentUser: z.boolean().nullish(),
	timeoutTimestamp: z.string().nullish(),
	configurationValid: z.boolean().nullish(),
	userApprovals: jsonObject.nullish(),
	groupApprovals: jsonObject.nullish(),
	compositeApprovals: jsonObject.nullish(),
	approvalReasons: z.array(jsonObject).nullish(),
	buildChainBuilds: z.array(jsonObject).nullish(),
	status: z.string().nullish(),
});
const responsetags = z.looseObject({
	count: numeric.nullish(),
	tag: z.array(jsonObject).nullish(),
});
const requesttags = z.looseObject({
	count: z.number().int().optional(),
	tag: z.array(jsonObject).optional(),
});
const requestbuildCancelRequest = z.looseObject({
	comment: z.string().optional(),
	readdIntoQueue: z.boolean().optional(),
});
const requestbuildType = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	internalId: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	templateFlag: z.boolean().optional(),
	type: z.enum(['regular', 'composite', 'deployment']).optional(),
	paused: z.boolean().optional(),
	uuid: z.union([z.string().min(1), z.number().int()]).optional(),
	description: z.string().optional(),
	projectName: z.string().optional(),
	projectId: z.union([z.string().min(1), z.number().int()]).optional(),
	projectInternalId: z.union([z.string().min(1), z.number().int()]).optional(),
	href: z.string().optional(),
	webUrl: z.string().optional(),
	inherited: z.boolean().optional(),
	links: jsonObject.optional(),
	project: jsonObject.optional(),
	templates: jsonObject.optional(),
	template: jsonObject.optional(),
	'vcs-root-entries': jsonObject.optional(),
	settings: jsonObject.optional(),
	parameters: jsonObject.optional(),
	'output-parameters': jsonObject.optional(),
	steps: jsonObject.optional(),
	features: jsonObject.optional(),
	triggers: jsonObject.optional(),
	'snapshot-dependencies': jsonObject.optional(),
	'artifact-dependencies': jsonObject.optional(),
	'agent-requirements': jsonObject.optional(),
	branches: jsonObject.optional(),
	builds: jsonObject.optional(),
	investigations: jsonObject.optional(),
	compatibleAgents: jsonObject.optional(),
	compatibleCloudImages: jsonObject.optional(),
	vcsRootInstances: jsonObject.optional(),
	externalStatusAllowed: z.boolean().optional(),
	pauseComment: jsonObject.optional(),
	locator: z.string().optional(),
});
const responsebuildType = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	internalId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	templateFlag: z.boolean().nullish(),
	type: z.string().nullish(),
	paused: z.boolean().nullish(),
	uuid: z.union([z.string().min(1), z.number().int()]).nullish(),
	description: z.string().nullish(),
	projectName: z.string().nullish(),
	projectId: z.union([z.string().min(1), z.number().int()]).nullish(),
	projectInternalId: z.union([z.string().min(1), z.number().int()]).nullish(),
	href: z.string().nullish(),
	webUrl: z.string().nullish(),
	inherited: z.boolean().nullish(),
	links: jsonObject.nullish(),
	project: jsonObject.nullish(),
	templates: jsonObject.nullish(),
	template: jsonObject.nullish(),
	'vcs-root-entries': jsonObject.nullish(),
	settings: jsonObject.nullish(),
	parameters: jsonObject.nullish(),
	'output-parameters': jsonObject.nullish(),
	steps: jsonObject.nullish(),
	features: jsonObject.nullish(),
	triggers: jsonObject.nullish(),
	'snapshot-dependencies': jsonObject.nullish(),
	'artifact-dependencies': jsonObject.nullish(),
	'agent-requirements': jsonObject.nullish(),
	branches: jsonObject.nullish(),
	builds: jsonObject.nullish(),
	investigations: jsonObject.nullish(),
	compatibleAgents: jsonObject.nullish(),
	compatibleCloudImages: jsonObject.nullish(),
	vcsRootInstances: jsonObject.nullish(),
	externalStatusAllowed: z.boolean().nullish(),
	pauseComment: jsonObject.nullish(),
	locator: z.string().nullish(),
});
const responseagentrequirements = z.looseObject({
	count: numeric.nullish(),
	'agent-requirement': z.array(jsonObject).nullish(),
});
const requestagentrequirement = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	type: z.string().optional(),
	disabled: z.boolean().optional(),
	inherited: z.boolean().optional(),
	href: z.string().optional(),
	properties: jsonObject.optional(),
});
const responseagentrequirement = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	disabled: z.boolean().nullish(),
	inherited: z.boolean().nullish(),
	href: z.string().nullish(),
	properties: jsonObject.nullish(),
});
const requestagentrequirements = z.looseObject({
	count: z.number().int().optional(),
	'agent-requirement': z.array(jsonObject).optional(),
});
const responseartifactdependencies = z.looseObject({
	count: numeric.nullish(),
	'artifact-dependency': z.array(jsonObject).nullish(),
	replace: z.string().nullish(),
});
const requestartifactdependency = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	type: z.string().optional(),
	disabled: z.boolean().optional(),
	inherited: z.boolean().optional(),
	href: z.string().optional(),
	properties: jsonObject.optional(),
	'source-buildType': jsonObject.optional(),
});
const responseartifactdependency = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	disabled: z.boolean().nullish(),
	inherited: z.boolean().nullish(),
	href: z.string().nullish(),
	properties: jsonObject.nullish(),
	'source-buildType': jsonObject.nullish(),
});
const requestartifactdependencies = z.looseObject({
	count: z.number().int().optional(),
	'artifact-dependency': z.array(jsonObject).optional(),
	replace: z.string().optional(),
});
const responsebranches = z.looseObject({
	count: numeric.nullish(),
	href: z.string().nullish(),
	branch: z.array(jsonObject).nullish(),
});
const responsefeatures = z.looseObject({
	count: numeric.nullish(),
	feature: z.array(jsonObject).nullish(),
});
const requestfeature = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	type: z.string().optional(),
	disabled: z.boolean().optional(),
	inherited: z.boolean().optional(),
	href: z.string().optional(),
	properties: jsonObject.optional(),
});
const responsefeature = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	disabled: z.boolean().nullish(),
	inherited: z.boolean().nullish(),
	href: z.string().nullish(),
	properties: jsonObject.nullish(),
});
const requestfeatures = z.looseObject({
	count: z.number().int().optional(),
	feature: z.array(jsonObject).optional(),
});
const responseproperties = z.looseObject({
	href: z.string().nullish(),
	count: numeric.nullish(),
	property: z.array(jsonObject).nullish(),
});
const requestproperties = z.looseObject({
	href: z.string().optional(),
	count: z.number().int().optional(),
	property: z.array(jsonObject).optional(),
});
const requestproperty = z.looseObject({
	name: z.string().optional(),
	value: z.string().optional(),
	inherited: z.boolean().optional(),
	type: jsonObject.optional(),
});
const responseproperty = z.looseObject({
	name: z.string().nullish(),
	value: z.string().nullish(),
	inherited: z.boolean().nullish(),
	type: jsonObject.nullish(),
});
const responsetype = z.looseObject({ rawValue: z.string().nullish() });
const requesttype = z.looseObject({ rawValue: z.string().optional() });
const responsesnapshotdependencies = z.looseObject({
	count: numeric.nullish(),
	'snapshot-dependency': z.array(jsonObject).nullish(),
});
const requestsnapshotdependency = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	type: z.string().optional(),
	disabled: z.boolean().optional(),
	inherited: z.boolean().optional(),
	href: z.string().optional(),
	properties: jsonObject.optional(),
	'source-buildType': jsonObject.optional(),
});
const responsesnapshotdependency = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	disabled: z.boolean().nullish(),
	inherited: z.boolean().nullish(),
	href: z.string().nullish(),
	properties: jsonObject.nullish(),
	'source-buildType': jsonObject.nullish(),
});
const requestsnapshotdependencies = z.looseObject({
	count: z.number().int().optional(),
	'snapshot-dependency': z.array(jsonObject).optional(),
});
const responsesteps = z.looseObject({
	count: numeric.nullish(),
	step: z.array(jsonObject).nullish(),
});
const requeststep = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	type: z.string().optional(),
	disabled: z.boolean().optional(),
	inherited: z.boolean().optional(),
	href: z.string().optional(),
	properties: jsonObject.optional(),
	shortDescription: z.string().optional(),
});
const responsestep = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	disabled: z.boolean().nullish(),
	inherited: z.boolean().nullish(),
	href: z.string().nullish(),
	properties: jsonObject.nullish(),
	shortDescription: z.string().nullish(),
});
const requeststeps = z.looseObject({
	count: z.number().int().optional(),
	step: z.array(jsonObject).optional(),
});
const requestbuildTypes = z.looseObject({
	count: z.number().int().optional(),
	href: z.string().optional(),
	nextHref: z.string().optional(),
	prevHref: z.string().optional(),
	buildType: z.array(jsonObject).optional(),
});
const responsebuildTypes = z.looseObject({
	count: numeric.nullish(),
	href: z.string().nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	buildType: z.array(jsonObject).nullish(),
});
const responsetriggers = z.looseObject({
	count: numeric.nullish(),
	trigger: z.array(jsonObject).nullish(),
});
const requesttrigger = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	type: z.string().optional(),
	disabled: z.boolean().optional(),
	inherited: z.boolean().optional(),
	href: z.string().optional(),
	properties: jsonObject.optional(),
	buildCustomization: jsonObject.optional(),
});
const responsetrigger = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
	disabled: z.boolean().nullish(),
	inherited: z.boolean().nullish(),
	href: z.string().nullish(),
	properties: jsonObject.nullish(),
	buildCustomization: jsonObject.nullish(),
});
const requesttriggers = z.looseObject({
	count: z.number().int().optional(),
	trigger: z.array(jsonObject).optional(),
});
const responsevcsrootentries = z.looseObject({
	count: numeric.nullish(),
	'vcs-root-entry': z.array(jsonObject).nullish(),
});
const requestvcsrootentry = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	inherited: z.boolean().optional(),
	'vcs-root': jsonObject.optional(),
	'checkout-rules': z.string().optional(),
});
const responsevcsrootentry = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	inherited: z.boolean().nullish(),
	'vcs-root': jsonObject.nullish(),
	'checkout-rules': z.string().nullish(),
});
const requestvcsrootentries = z.looseObject({
	count: z.number().int().optional(),
	'vcs-root-entry': z.array(jsonObject).optional(),
});
const responsefiles = z.looseObject({
	count: numeric.nullish(),
	href: z.string().nullish(),
	file: z.array(jsonObject).nullish(),
});
const responsevcsrootinstances = z.looseObject({
	count: numeric.nullish(),
	href: z.string().nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	'vcs-root-instance': z.array(jsonObject).nullish(),
});
const responsemultipleOperationResult = z.looseObject({
	count: numeric.nullish(),
	errorCount: numeric.nullish(),
	operationResult: z.array(jsonObject).nullish(),
});
const requestpinInfo = z.looseObject({
	status: z.boolean().optional(),
	comment: jsonObject.optional(),
});
const responsebuildChanges = z.looseObject({
	count: numeric.nullish(),
	buildChange: z.array(jsonObject).nullish(),
});
const responsefile = z.looseObject({
	name: z.string().nullish(),
	fullName: z.string().nullish(),
	size: numeric.nullish(),
	modificationTime: z.string().nullish(),
	href: z.string().nullish(),
	parent: jsonObject.nullish(),
	content: jsonObject.nullish(),
	children: jsonObject.nullish(),
});
const responsecomment = z.looseObject({
	timestamp: z.string().nullish(),
	text: z.string().nullish(),
	user: jsonObject.nullish(),
});
const responsepinInfo = z.looseObject({
	status: z.boolean().nullish(),
	comment: jsonObject.nullish(),
});
const responseproblemOccurrences = z.looseObject({
	count: numeric.nullish(),
	href: z.string().nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	problemOccurrence: z.array(jsonObject).nullish(),
	passed: numeric.nullish(),
	failed: numeric.nullish(),
	newFailed: numeric.nullish(),
	ignored: numeric.nullish(),
	muted: numeric.nullish(),
});
const responseproblemOccurrence = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	type: z.string().nullish(),
	identity: z.string().nullish(),
	href: z.string().nullish(),
	muted: z.boolean().nullish(),
	currentlyInvestigated: z.boolean().nullish(),
	currentlyMuted: z.boolean().nullish(),
	logAnchor: z.string().nullish(),
	newFailure: z.boolean().nullish(),
	details: z.string().nullish(),
	additionalData: z.string().nullish(),
	problem: jsonObject.nullish(),
	mute: jsonObject.nullish(),
	build: jsonObject.nullish(),
});
const responseissuesUsages = z.looseObject({
	href: z.string().nullish(),
	issueUsage: z.array(jsonObject).nullish(),
	count: numeric.nullish(),
});
const requestBuildStatusUpdate = z.looseObject({
	status: z.string().optional(),
	comment: z.string().optional(),
});
const responsetestOccurrences = z.looseObject({
	count: numeric.nullish(),
	href: z.string().nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	testOccurrence: z.array(jsonObject).nullish(),
	testCounters: jsonObject.nullish(),
	ignored: numeric.nullish(),
	failed: numeric.nullish(),
	passed: numeric.nullish(),
	newFailed: numeric.nullish(),
	muted: numeric.nullish(),
});
const responsevcsLabels = z.looseObject({
	count: numeric.nullish(),
	vcsLabel: z.array(jsonObject).nullish(),
});
const responseentries = z.looseObject({
	count: numeric.nullish(),
	entry: z.array(jsonObject).nullish(),
});
const responsechanges = z.looseObject({
	href: z.string().nullish(),
	change: z.array(jsonObject).nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	count: numeric.nullish(),
});
const responseissues = z.looseObject({ issues: z.array(jsonObject).nullish() });
const responsevcsrootinstance = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	'vcs-root-id': z.union([z.string().min(1), z.number().int()]).nullish(),
	vcsRootInternalId: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	vcsName: z.string().nullish(),
	modificationCheckInterval: numeric.nullish(),
	commitHookMode: z.boolean().nullish(),
	lastVersion: z.string().nullish(),
	lastVersionInternal: z.string().nullish(),
	href: z.string().nullish(),
	'vcs-root': jsonObject.nullish(),
	status: jsonObject.nullish(),
	repositoryState: jsonObject.nullish(),
	properties: jsonObject.nullish(),
	repositoryIdStrings: jsonObject.nullish(),
	projectLocator: z.union([z.string().min(1), z.number().int()]).nullish(),
});
const responsecloudImages = z.looseObject({
	cloudImage: z.array(jsonObject).nullish(),
	count: numeric.nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	href: z.string().nullish(),
});
const responsecloudImage = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
	profile: jsonObject.nullish(),
	instances: jsonObject.nullish(),
	errorMessage: z.string().nullish(),
	error: jsonObject.nullish(),
	agentTypeId: numeric.nullish(),
	agentType: jsonObject.nullish(),
	agentPoolId: numeric.nullish(),
	operatingSystemName: z.string().nullish(),
	webUrl: z.string().nullish(),
	newInstanceLimitation: z.string().nullish(),
	locator: z.string().nullish(),
});
const responsecloudInstances = z.looseObject({
	count: numeric.nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	href: z.string().nullish(),
	cloudInstance: z.array(jsonObject).nullish(),
});
const requestcloudInstance = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	state: z.string().optional(),
	startDate: z.string().optional(),
	networkAddress: z.string().optional(),
	href: z.string().optional(),
	image: jsonObject.optional(),
	agent: jsonObject.optional(),
	errorMessage: z.string().optional(),
	error: jsonObject.optional(),
});
const responsecloudInstance = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	state: z.string().nullish(),
	startDate: z.string().nullish(),
	networkAddress: z.string().nullish(),
	href: z.string().nullish(),
	image: jsonObject.nullish(),
	agent: jsonObject.nullish(),
	errorMessage: z.string().nullish(),
	error: jsonObject.nullish(),
});
const responsecloudProfiles = z.looseObject({
	count: numeric.nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	href: z.string().nullish(),
	cloudProfile: z.array(jsonObject).nullish(),
});
const responsecloudProfile = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	cloudProviderId: z.union([z.string().min(1), z.number().int()]).nullish(),
	href: z.string().nullish(),
	project: jsonObject.nullish(),
	images: jsonObject.nullish(),
	error: jsonObject.nullish(),
});
const responsedeploymentDashboards = z.looseObject({
	count: numeric.nullish(),
	href: z.string().nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	deploymentDashboard: z.array(jsonObject).nullish(),
});
const requestdeploymentDashboard = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	deploymentInstances: jsonObject.optional(),
	project: jsonObject.optional(),
});
const responsedeploymentDashboard = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	deploymentInstances: jsonObject.nullish(),
	project: jsonObject.nullish(),
});
const responsedeploymentInstances = z.looseObject({
	count: numeric.nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	href: z.string().nullish(),
	deploymentInstance: z.array(jsonObject).nullish(),
});
const requestdeploymentInstance = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	currentState: z
		.enum(['IN_PROGRESS', 'SUCCESSFUL', 'FAILED', 'CANCELLED', 'UNKNOWN'])
		.optional(),
	attributes: jsonObject.optional(),
	deploymentStateEntries: jsonObject.optional(),
	deploymentDashboard: jsonObject.optional(),
});
const responsedeploymentInstance = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	currentState: z.string().nullish(),
	attributes: jsonObject.nullish(),
	deploymentStateEntries: jsonObject.nullish(),
	deploymentDashboard: jsonObject.nullish(),
});
const requestdeploymentStateEntry = z.looseObject({
	state: z
		.enum(['IN_PROGRESS', 'SUCCESSFUL', 'FAILED', 'CANCELLED', 'UNKNOWN'])
		.optional(),
	deploymentDate: z.string().optional(),
	entryFromPosted: jsonObject.optional(),
	build: jsonObject.optional(),
});
const responsehealthStatusItems = z.looseObject({
	count: numeric.nullish(),
	healthItem: z.array(jsonObject).nullish(),
	href: z.string().nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
});
const responsehealthCategories = z.looseObject({
	count: numeric.nullish(),
	healthCategory: z.array(jsonObject).nullish(),
	href: z.string().nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
});
const responsehealthCategory = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	description: z.string().nullish(),
	helpUrl: z.string().nullish(),
});
const responsehealthItem = z.looseObject({
	identity: z.string().nullish(),
	severity: z.string().nullish(),
	healthCategory: jsonObject.nullish(),
});
const responseplugin = z.looseObject({
	name: z.string().nullish(),
	displayName: z.string().nullish(),
	version: z.string().nullish(),
	loadPath: z.string().nullish(),
	loaded: z.boolean().nullish(),
	disabled: z.boolean().nullish(),
	parameters: jsonObject.nullish(),
});
const requestinvestigation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	state: z.enum(['TAKEN', 'FIXED', 'GIVEN_UP', 'NONE']).optional(),
	href: z.string().optional(),
	assignee: jsonObject.optional(),
	assignment: jsonObject.optional(),
	scope: jsonObject.optional(),
	target: jsonObject.optional(),
	resolution: jsonObject.optional(),
	responsible: jsonObject.optional(),
});
const responseinvestigation = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	state: z.string().nullish(),
	href: z.string().nullish(),
	assignee: jsonObject.nullish(),
	assignment: jsonObject.nullish(),
	scope: jsonObject.nullish(),
	target: jsonObject.nullish(),
	resolution: jsonObject.nullish(),
	responsible: jsonObject.nullish(),
});
const requestinvestigations = z.looseObject({
	count: z.number().int().optional(),
	nextHref: z.string().optional(),
	prevHref: z.string().optional(),
	href: z.string().optional(),
	investigation: z.array(jsonObject).optional(),
});
const responseinvestigations = z.looseObject({
	count: numeric.nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	href: z.string().nullish(),
	investigation: z.array(jsonObject).nullish(),
});
const requestmute = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	href: z.string().optional(),
	assignment: jsonObject.optional(),
	scope: jsonObject.optional(),
	target: jsonObject.optional(),
	resolution: jsonObject.optional(),
});
const responsemute = z.looseObject({
	id: numeric.nullish(),
	href: z.string().nullish(),
	assignment: jsonObject.nullish(),
	scope: jsonObject.nullish(),
	target: jsonObject.nullish(),
	resolution: jsonObject.nullish(),
});
const requestmutes = z.looseObject({
	count: z.number().int().optional(),
	nextHref: z.string().optional(),
	prevHref: z.string().optional(),
	href: z.string().optional(),
	mute: z.array(jsonObject).optional(),
});
const responsemutes = z.looseObject({
	count: numeric.nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	href: z.string().nullish(),
	mute: z.array(jsonObject).nullish(),
});
const requestnewProjectDescription = z.looseObject({
	copyAllAssociatedSettings: z.boolean().optional(),
	projectsIdsMap: jsonObject.optional(),
	buildTypesIdsMap: jsonObject.optional(),
	vcsRootsIdsMap: jsonObject.optional(),
	name: z.string().optional(),
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	sourceProjectLocator: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	sourceProject: jsonObject.optional(),
	parentProject: jsonObject.optional(),
	description: z.string().optional(),
});
const responseversionedSettingsConfig = z.looseObject({
	applyChangesInDependenciesAndVcsSettings: z.boolean().nullish(),
	synchronizationMode: z.string().nullish(),
	showSettingsChanges: z.boolean().nullish(),
	vcsRootId: z.union([z.string().min(1), z.number().int()]).nullish(),
	dslAgentSelection: jsonObject.nullish(),
	buildSettingsMode: z.string().nullish(),
	dslExecutionMode: z.string().nullish(),
	settingsPath: z.string().nullish(),
	allowUIEditing: z.boolean().nullish(),
	storeSecureValuesOutsideVcs: z.boolean().nullish(),
	portableDsl: z.boolean().nullish(),
	importDecision: z.string().nullish(),
	format: z.string().nullish(),
});
const requestversionedSettingsConfig = z.looseObject({
	applyChangesInDependenciesAndVcsSettings: z.boolean().optional(),
	synchronizationMode: z
		.enum(['useParentProjectSettings', 'disabled', 'enabled'])
		.optional(),
	showSettingsChanges: z.boolean().optional(),
	vcsRootId: z.union([z.string().min(1), z.number().int()]).optional(),
	dslAgentSelection: jsonObject.optional(),
	buildSettingsMode: z
		.enum(['alwaysUseCurrent', 'useCurrentByDefault', 'useFromVCS'])
		.optional(),
	dslExecutionMode: z.enum(['sandbox', 'agent']).optional(),
	settingsPath: z.string().optional(),
	allowUIEditing: z.boolean().optional(),
	storeSecureValuesOutsideVcs: z.boolean().optional(),
	portableDsl: z.boolean().optional(),
	importDecision: z.enum(['overrideInVCS', 'importFromVCS']).optional(),
	format: z.string().optional(),
});
const responseversionedSettingsEffectiveConfig = z.looseObject({
	project: jsonObject.nullish(),
	config: jsonObject.nullish(),
});
const responseversionedSettingsContextParameters = z.looseObject({
	versionedSettingsContextParameter: z.array(jsonObject).nullish(),
});
const requestversionedSettingsContextParameters = z.looseObject({
	versionedSettingsContextParameter: z.array(jsonObject).optional(),
});
const responseversionedSettingsStatus = z.looseObject({
	missingContextParameters: z.array(z.string()).nullish(),
	dslOutdated: z.boolean().nullish(),
	message: z.string().nullish(),
	type: z.string().nullish(),
	timestamp: z.string().nullish(),
	versionedSettingsError: z.array(jsonObject).nullish(),
});
const responseagentPools = z.looseObject({
	count: numeric.nullish(),
	href: z.string().nullish(),
	nextHref: z.string().nullish(),
	prevHref: z.string().nullish(),
	agentPool: z.array(jsonObject).nullish(),
});
const requestagentPools = z.looseObject({
	count: z.number().int().optional(),
	href: z.string().optional(),
	nextHref: z.string().optional(),
	prevHref: z.string().optional(),
	agentPool: z.array(jsonObject).optional(),
});
const requestnewBuildTypeDescription = z.looseObject({
	copyAllAssociatedSettings: z.boolean().optional(),
	projectsIdsMap: jsonObject.optional(),
	buildTypesIdsMap: jsonObject.optional(),
	vcsRootsIdsMap: jsonObject.optional(),
	name: z.string().optional(),
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	sourceBuildTypeLocator: z
		.union([z.string().min(1), z.number().int()])
		.optional(),
	sourceBuildType: jsonObject.optional(),
});
const responsetypedValueSets = z.looseObject({
	valueSet: z.array(jsonObject).nullish(),
	count: numeric.nullish(),
});
const requestprojectFeature = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	type: z.string().optional(),
	disabled: z.boolean().optional(),
	inherited: z.boolean().optional(),
	href: z.string().optional(),
	properties: jsonObject.optional(),
});
const requestprojectFeatures = z.looseObject({
	count: z.number().int().optional(),
	href: z.string().optional(),
	projectFeature: z.array(jsonObject).optional(),
});
const requestrole = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	included: jsonObject.optional(),
	permissions: jsonObject.optional(),
	href: z.string().optional(),
});
const responserole = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	included: jsonObject.nullish(),
	permissions: jsonObject.nullish(),
	href: z.string().nullish(),
});
const responsecleanup = z.looseObject({
	enabled: z.boolean().nullish(),
	maxCleanupDuration: numeric.nullish(),
	daily: jsonObject.nullish(),
	cron: jsonObject.nullish(),
});
const requestcleanup = z.looseObject({
	enabled: z.boolean().optional(),
	maxCleanupDuration: z.number().int().optional(),
	daily: jsonObject.optional(),
	cron: jsonObject.optional(),
});
const responselicensingData = z.looseObject({
	licenseUseExceeded: z.boolean().nullish(),
	maxAgents: numeric.nullish(),
	unlimitedAgents: z.boolean().nullish(),
	maxBuildTypes: numeric.nullish(),
	unlimitedBuildTypes: z.boolean().nullish(),
	buildTypesLeft: numeric.nullish(),
	maxPipelines: numeric.nullish(),
	unlimitedPipelines: z.boolean().nullish(),
	pipelinesLeft: numeric.nullish(),
	serverLicenseType: z.string().nullish(),
	serverEffectiveReleaseDate: z.string().nullish(),
	agentsLeft: numeric.nullish(),
	licenseKeys: jsonObject.nullish(),
});
const responsemetrics = z.looseObject({
	count: numeric.nullish(),
	metric: z.array(jsonObject).nullish(),
});
const responsenode = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	url: z.string().nullish(),
	state: z.string().nullish(),
	role: z.string().nullish(),
	current: z.boolean().nullish(),
	enabledResponsibilities: jsonObject.nullish(),
	disabledResponsibilities: jsonObject.nullish(),
	effectiveResponsibilities: jsonObject.nullish(),
});
const responsedisabledResponsibilities = z.looseObject({
	count: numeric.nullish(),
	responsibility: z.array(jsonObject).nullish(),
});
const responseeffectiveResponsibilities = z.looseObject({
	count: numeric.nullish(),
	responsibility: z.array(jsonObject).nullish(),
});
const responseenabledResponsibilities = z.looseObject({
	count: numeric.nullish(),
	responsibility: z.array(jsonObject).nullish(),
});
const requestgroup = z.looseObject({
	key: z.string().optional(),
	name: z.string().optional(),
	href: z.string().optional(),
	description: z.string().optional(),
	'parent-groups': jsonObject.optional(),
	'child-groups': jsonObject.optional(),
	users: jsonObject.optional(),
	roles: jsonObject.optional(),
	properties: jsonObject.optional(),
});
const responsegroup = z.looseObject({
	key: z.string().nullish(),
	name: z.string().nullish(),
	href: z.string().nullish(),
	description: z.string().nullish(),
	'parent-groups': jsonObject.nullish(),
	'child-groups': jsonObject.nullish(),
	users: jsonObject.nullish(),
	roles: jsonObject.nullish(),
	properties: jsonObject.nullish(),
});
const responsegroups = z.looseObject({
	count: numeric.nullish(),
	group: z.array(jsonObject).nullish(),
});
const requestgroups = z.looseObject({
	count: z.number().int().optional(),
	group: z.array(jsonObject).optional(),
});
const requestroleAssignment = z.looseObject({
	roleId: z.union([z.string().min(1), z.number().int()]).optional(),
	scope: z.string().optional(),
	href: z.string().optional(),
});
const responseroleAssignment = z.looseObject({
	roleId: z.union([z.string().min(1), z.number().int()]).nullish(),
	scope: z.string().nullish(),
	href: z.string().nullish(),
});
const requestroleAssignments = z.looseObject({
	role: z.array(jsonObject).optional(),
});
const responseroleAssignments = z.looseObject({
	role: z.array(jsonObject).nullish(),
});
const requestuser = z.looseObject({
	username: z.string().optional(),
	name: z.string().optional(),
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	email: z.string().optional(),
	lastLogin: z.string().optional(),
	password: z.string().optional(),
	hasPassword: z.boolean().optional(),
	realm: z.string().optional(),
	href: z.string().optional(),
	properties: jsonObject.optional(),
	roles: jsonObject.optional(),
	groups: jsonObject.optional(),
	locator: z.string().optional(),
	avatars: jsonObject.optional(),
	enabled2FA: z.boolean().optional(),
});
const responseuser = z.looseObject({
	username: z.string().nullish(),
	name: z.string().nullish(),
	id: numeric.nullish(),
	email: z.string().nullish(),
	lastLogin: z.string().nullish(),
	realm: z.string().nullish(),
	href: z.string().nullish(),
	properties: jsonObject.nullish(),
	roles: jsonObject.nullish(),
	groups: jsonObject.nullish(),
	locator: z.string().nullish(),
	avatars: jsonObject.nullish(),
	enabled2FA: z.boolean().nullish(),
});
const responsepermissionAssignments = z.looseObject({
	count: numeric.nullish(),
	permissionAssignment: z.array(jsonObject).nullish(),
});
const requestentries = z.looseObject({
	count: z.number().int().optional(),
	entry: z.array(jsonObject).optional(),
});
const requestvcsroot = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).optional(),
	internalId: z.union([z.string().min(1), z.number().int()]).optional(),
	uuid: z.union([z.string().min(1), z.number().int()]).optional(),
	name: z.string().optional(),
	vcsName: z.string().optional(),
	modificationCheckInterval: z.number().int().optional(),
	href: z.string().optional(),
	project: jsonObject.optional(),
	properties: jsonObject.optional(),
	vcsRootInstances: jsonObject.optional(),
	repositoryIdStrings: jsonObject.optional(),
	locator: z.string().optional(),
	projectLocator: z.union([z.string().min(1), z.number().int()]).optional(),
	connectionId: z.union([z.string().min(1), z.number().int()]).optional(),
});
const responsevcsroot = z.looseObject({
	id: z.union([z.string().min(1), z.number().int()]).nullish(),
	internalId: z.union([z.string().min(1), z.number().int()]).nullish(),
	uuid: z.union([z.string().min(1), z.number().int()]).nullish(),
	name: z.string().nullish(),
	vcsName: z.string().nullish(),
	modificationCheckInterval: numeric.nullish(),
	href: z.string().nullish(),
	project: jsonObject.nullish(),
	properties: jsonObject.nullish(),
	vcsRootInstances: jsonObject.nullish(),
	repositoryIdStrings: jsonObject.nullish(),
	locator: z.string().nullish(),
	projectLocator: z.union([z.string().min(1), z.number().int()]).nullish(),
	connectionId: z.union([z.string().min(1), z.number().int()]).nullish(),
});

export const teamcityEndpointInputSchemas = {
	'account.current': z.strictObject({}),
	'agentPools.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'agentPools.get': z
		.strictObject({
			agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'agentPools.agents': z
		.strictObject({
			agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
			locator: z.string().min(1).optional(),
		})
		.extend({ fields: z.string().optional() }),
	'agentPools.projects': z
		.strictObject({
			agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'agentTypes.get': z
		.strictObject({
			agentTypeLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'agents.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'agents.get': z
		.strictObject({
			agentLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'agents.compatibleBuildTypes': z
		.strictObject({
			agentLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'agents.pool': z
		.strictObject({
			agentLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'buildQueue.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'buildQueue.get': z
		.strictObject({
			queuedBuildLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'buildQueue.compatibleAgents': z
		.strictObject({
			queuedBuildLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'buildTypes.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'buildTypes.get': z
		.strictObject({ btLocator: z.union([z.string().min(1), z.number().int()]) })
		.extend({ fields: z.string().optional() }),
	'buildTypes.builds': z
		.strictObject({ btLocator: z.union([z.string().min(1), z.number().int()]) })
		.extend({ fields: z.string().optional() }),
	'buildTypes.investigations': z
		.strictObject({ btLocator: z.union([z.string().min(1), z.number().int()]) })
		.extend({ fields: z.string().optional() }),
	'buildTypes.templates': z
		.strictObject({ btLocator: z.union([z.string().min(1), z.number().int()]) })
		.extend({ fields: z.string().optional() }),
	'builds.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'builds.get': z
		.strictObject({
			buildLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'changes.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'changes.get': z
		.strictObject({
			changeLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'investigations.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'investigations.get': z
		.strictObject({
			investigationLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'mutes.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'mutes.get': z
		.strictObject({
			muteLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'problemOccurrences.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'problemOccurrences.get': z
		.strictObject({
			problemLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'problems.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'problems.get': z
		.strictObject({
			problemLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'projects.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'projects.get': z
		.strictObject({
			projectLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'projects.parentProject': z
		.strictObject({
			projectLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'projects.templates': z
		.strictObject({
			projectLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'roles.list': z.strictObject({}).extend({ fields: z.string().optional() }),
	'roles.get': z
		.strictObject({ id: z.union([z.string().min(1), z.number().int()]) })
		.extend({ fields: z.string().optional() }),
	'server.get': z.strictObject({}).extend({ fields: z.string().optional() }),
	'server.nodes': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'server.plugins': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'testOccurrences.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'testOccurrences.get': z
		.strictObject({
			testLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'tests.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'tests.get': z
		.strictObject({
			testLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'userGroups.list': z
		.strictObject({})
		.extend({ fields: z.string().optional() }),
	'userGroups.get': z
		.strictObject({
			groupLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'userGroups.roles': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'users.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'users.get': z
		.strictObject({
			userLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'users.groups': z
		.strictObject({
			userLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'users.roles': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'vcsRootInstances.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'vcsRootInstances.get': z
		.strictObject({
			vcsRootInstanceLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'vcsRoots.list': z
		.strictObject({ locator: z.string().min(1).optional() })
		.extend({ fields: z.string().optional() }),
	'vcsRoots.get': z
		.strictObject({
			vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'vcsRoots.instances': z
		.strictObject({
			vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
		})
		.extend({ fields: z.string().optional() }),
	'buildQueue.add': z.strictObject({
		moveToTop: z.boolean().optional(),
		body: z.looseObject({
			id: z.union([z.string().min(1), z.number().int()]).optional(),
			taskId: z.union([z.string().min(1), z.number().int()]).optional(),
			buildTypeId: z.union([z.string().min(1), z.number().int()]).optional(),
			buildTypeInternalId: z
				.union([z.string().min(1), z.number().int()])
				.optional(),
			number: z.string().optional(),
			status: z.string().optional(),
			state: z
				.enum(['queued', 'finished', 'running', 'deleted', 'unknown'])
				.optional(),
			running: z.boolean().optional(),
			composite: z.boolean().optional(),
			failedToStart: z.boolean().optional(),
			personal: z.boolean().optional(),
			percentageComplete: z.number().int().optional(),
			branchName: z.string().optional(),
			defaultBranch: z.boolean().optional(),
			unspecifiedBranch: z.boolean().optional(),
			history: z.boolean().optional(),
			pinned: z.boolean().optional(),
			href: z.string().optional(),
			webUrl: z.string().optional(),
			queuePosition: z.number().int().optional(),
			limitedChangesCount: z.number().int().optional(),
			artifactsDirectory: z.string().optional(),
			links: jsonObject.optional(),
			statusText: z.string().optional(),
			buildType: z.looseObject({
				id: z.union([z.string().min(1), z.number().int()]),
			}),
			comment: jsonObject.optional(),
			tags: jsonObject.optional(),
			pinInfo: jsonObject.optional(),
			user: jsonObject.optional(),
			startEstimate: z.string().optional(),
			waitReason: z.string().optional(),
			finishEstimate: z.string().optional(),
			delayedByBuild: jsonObject.optional(),
			plannedAgent: jsonObject.optional(),
			approvalInfo: jsonObject.optional(),
			'running-info': jsonObject.optional(),
			canceledInfo: jsonObject.optional(),
			queuedDate: z.string().optional(),
			startDate: z.string().optional(),
			finishDate: z.string().optional(),
			triggered: jsonObject.optional(),
			lastChanges: jsonObject.optional(),
			changes: jsonObject.optional(),
			revisions: jsonObject.optional(),
			versionedSettingsRevision: jsonObject.optional(),
			artifactDependencyChanges: jsonObject.optional(),
			agent: jsonObject.optional(),
			compatibleAgents: jsonObject.optional(),
			compatibleCloudImages: jsonObject.optional(),
			testOccurrences: jsonObject.optional(),
			problemOccurrences: jsonObject.optional(),
			artifacts: jsonObject.optional(),
			relatedIssues: jsonObject.optional(),
			properties: z
				.looseObject({
					property: z.array(
						z.looseObject({
							name: z.string().min(1),
							value: z.string(),
							type: z.looseObject({ rawValue: z.string() }).optional(),
						}),
					),
				})
				.optional(),
			resultingProperties: jsonObject.optional(),
			originalProperties: jsonObject.optional(),
			startProperties: jsonObject.optional(),
			attributes: jsonObject.optional(),
			statistics: jsonObject.optional(),
			metadata: jsonObject.optional(),
			'snapshot-dependencies': jsonObject.optional(),
			'artifact-dependencies': jsonObject.optional(),
			'custom-artifact-dependencies': jsonObject.optional(),
			settingsHash: z.string().optional(),
			currentSettingsHash: z.string().optional(),
			modificationId: z.union([z.string().min(1), z.number().int()]).optional(),
			chainModificationId: z
				.union([z.string().min(1), z.number().int()])
				.optional(),
			replacementIds: jsonObject.optional(),
			related: jsonObject.optional(),
			triggeringOptions: jsonObject.optional(),
			usedByOtherBuilds: z.boolean().optional(),
			statusChangeComment: jsonObject.optional(),
			vcsLabels: z.array(jsonObject).optional(),
			detachedFromAgent: z.boolean().optional(),
			finishOnAgentDate: z.string().optional(),
			customized: z.boolean().optional(),
			customization: jsonObject.optional(),
			changesCollectingInProgress: z.boolean().optional(),
			queuedWaitReasons: jsonObject.optional(),
			downloadedArtifacts: jsonObject.optional(),
			parallelized: z.boolean().optional(),
			matrixConfiguration: jsonObject.optional(),
			firstBuildWithSameChanges: jsonObject.optional(),
			executor: jsonObject.optional(),
			anchorBuild: jsonObject.optional(),
			locator: z.string().optional(),
		}),
	}),
	'builds.cancel': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		body: z.strictObject({ comment: z.string(), readdIntoQueue: z.boolean() }),
	}),
	'server.getRootEndpointsOfRoot': z.strictObject({}),
	'agentPools.create': z.strictObject({ body: requestagentPool }),
	'agentPools.delete': z.strictObject({
		agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'agentPools.addAgent': z.strictObject({
		agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestagent,
	}),
	'agentPools.addProject': z.strictObject({
		agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestproject,
	}),
	'agentPools.setProjects': z.strictObject({
		agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestprojects,
	}),
	'agentPools.deleteAllProjects': z.strictObject({
		agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'agentPools.deleteProject': z.strictObject({
		agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'agentPools.setField': z.strictObject({
		agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().min(1),
		body: z.string(),
	}),
	'agents.delete': z.strictObject({
		agentLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'agents.getAuthorizedInfo': z.strictObject({
		agentLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'agents.setAuthorizedInfo': z.strictObject({
		agentLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestauthorizedInfo,
	}),
	'agents.getBuildConfigurationRunPolicy': z.strictObject({
		agentLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'agents.setBuildConfigurationRunPolicy': z.strictObject({
		agentLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestcompatibilityPolicy,
	}),
	'agents.getEnabledInfo': z.strictObject({
		agentLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'agents.setEnabledInfo': z.strictObject({
		agentLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestenabledInfo,
	}),
	'agents.getIncompatibleBuildTypes': z.strictObject({
		agentLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'agents.setPool': z.strictObject({
		agentLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestagentPool,
	}),
	'agents.setField': z.strictObject({
		agentLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().min(1),
		body: z.string(),
	}),
	'apiVersion.get': z.strictObject({}),
	'audit.getAllAuditEvents': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'audit.getEvent': z.strictObject({
		auditEventLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'avatars.replace': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		body: FileInputSchema,
	}),
	'avatars.delete': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'avatars.get': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		size: z.number().int().min(2).max(300),
	}),
	'avatars.getWithHash': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		size: z.number().int().min(2).max(300),
		hash: z.string().min(1),
	}),
	'buildQueue.deleteAllQueuedBuilds': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'buildQueue.setQueuedBuildsOrder': z.strictObject({
		fields: z.string().optional(),
		body: requestbuilds,
	}),
	'buildQueue.getQueuedBuildPosition': z.strictObject({
		queuePosition: z.string().min(1),
		fields: z.string().optional(),
	}),
	'buildQueue.setQueuedBuildPosition': z.strictObject({
		queuePosition: z.string().min(1),
		fields: z.string().optional(),
		body: requestbuild,
	}),
	'buildQueue.updateStatus': z.strictObject({ body: requestBuildQueueUpdate }),
	'buildQueue.getApprovalInfo': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildQueue.approveQueuedBuild': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		approveAll: z.boolean().optional(),
		body: z.string(),
	}),
	'buildQueue.getQueuedBuildTags': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'buildQueue.addTagsToBuild': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		body: requesttags,
	}),
	'buildQueue.cancelQueuedBuild': z.strictObject({
		queuedBuildLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestbuildCancelRequest,
	}),
	'buildQueue.deleteQueuedBuild': z.strictObject({
		queuedBuildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildQueue.getCompatibilitiesForQueuedBuild': z.strictObject({
		queuedBuildLocator: z.union([z.string().min(1), z.number().int()]),
		compatible: z.boolean().optional(),
		allPools: z.boolean().optional(),
		fields: z.string().optional(),
	}),
	'buildTypes.create': z
		.strictObject({ fields: z.string().optional(), body: requestbuildType })
		.refine(
			(v) =>
				![
					'paused',
					'triggers',
					'features',
					'steps',
					'template',
					'templates',
					'settings',
					'vcs-root-entries',
					'snapshot-dependencies',
					'artifact-dependencies',
					'parameters',
					'projectIdOverride',
					'externalStatusAllowed',
					'agent-requirements',
					'vcsRootInstances',
				].some((key) => v.body && Object.hasOwn(v.body, key)),
			{
				message:
					'Use buildTypes.createWithAutomation to change paused, triggers, features, steps, template, templates, project, settings, vcs-root-entries, snapshot-dependencies, artifact-dependencies, parameters, projectIdOverride, externalStatusAllowed, agent-requirements, vcsRootInstances',
			},
		),
	'buildTypes.delete': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getAllAgentRequirements': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.addAgentRequirement': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestagentrequirement,
	}),
	'buildTypes.replaceAllAgentRequirements': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestagentrequirements,
	}),
	'buildTypes.getAgentRequirement': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		agentRequirementLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.replaceAgentRequirement': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		agentRequirementLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestagentrequirement,
	}),
	'buildTypes.deleteAgentRequirement': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		agentRequirementLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getAgentRequirementParameter': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		agentRequirementLocator: z.union([z.string().min(1), z.number().int()]),
		fieldName: z.string().min(1),
	}),
	'buildTypes.setAgentRequirementParameter': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		agentRequirementLocator: z.union([z.string().min(1), z.number().int()]),
		fieldName: z.string().min(1),
		body: z.string(),
	}),
	'buildTypes.getAliases': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().optional(),
	}),
	'buildTypes.getAllArtifactDependencies': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.addArtifactDependency': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestartifactdependency,
	}),
	'buildTypes.replaceAllArtifactDependencies': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestartifactdependencies,
	}),
	'buildTypes.getArtifactDependency': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		artifactDepLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.replaceArtifactDependency': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		artifactDepLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestartifactdependency,
	}),
	'buildTypes.deleteArtifactDependency': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		artifactDepLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getArtifactDependencyParameter': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		artifactDepLocator: z.union([z.string().min(1), z.number().int()]),
		fieldName: z.string().min(1),
	}),
	'buildTypes.setArtifactDependencyParameter': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		artifactDepLocator: z.union([z.string().min(1), z.number().int()]),
		fieldName: z.string().min(1),
		body: z.string(),
	}),
	'buildTypes.getAllBranches': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'buildTypes.getBuildTags': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().optional(),
	}),
	'buildTypes.getAllBuildFeatures': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.addBuildFeature': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestfeature,
	}),
	'buildTypes.replaceAllBuildFeatures': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestfeatures,
	}),
	'buildTypes.getBuildFeature': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		featureId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.replaceBuildFeature': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		featureId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestfeature,
	}),
	'buildTypes.deleteFeature': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		featureId: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getAllBuildFeatureParameters': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		featureId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.replaceBuildFeatureParameters': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		featureId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestproperties,
	}),
	'buildTypes.addParameterToBuildFeature': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		featureId: z.union([z.string().min(1), z.number().int()]),
		parameterName: z.string().min(1),
		body: z.string(),
	}),
	'buildTypes.getBuildFeatureSetting': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		featureId: z.union([z.string().min(1), z.number().int()]),
		name: z.string().min(1),
	}),
	'buildTypes.setBuildFeatureParameter': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		featureId: z.union([z.string().min(1), z.number().int()]),
		name: z.string().min(1),
		body: z.string(),
	}),
	'buildTypes.move': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		targetProjectId: z.union([z.string().min(1), z.number().int()]).optional(),
	}),
	'buildTypes.getOutputParameters': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.createOutputParameter': z.strictObject({
		fields: z.string().optional(),
		btLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestproperty,
	}),
	'buildTypes.updateOutputParameters': z.strictObject({
		fields: z.string().optional(),
		btLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestproperties,
	}),
	'buildTypes.deleteOutputParameters': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getOutputParameter': z.strictObject({
		name: z.string().min(1),
		fields: z.string().optional(),
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.updateOutputParameter': z.strictObject({
		name: z.string().min(1),
		fields: z.string().optional(),
		btLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestproperty,
	}),
	'buildTypes.deleteOutputParameter': z.strictObject({
		name: z.string().min(1),
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getOutputParameterValue': z.strictObject({
		name: z.string().min(1),
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.updateOutputParameterValue': z.strictObject({
		name: z.string().min(1),
		btLocator: z.union([z.string().min(1), z.number().int()]),
		body: z.string(),
	}),
	'buildTypes.getBuildParameters': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.createBuildParameter': z.strictObject({
		fields: z.string().optional(),
		btLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestproperty,
	}),
	'buildTypes.updateBuildParameters': z.strictObject({
		fields: z.string().optional(),
		btLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestproperties,
	}),
	'buildTypes.deleteBuildParameters': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.updateBuildParameter': z.strictObject({
		name: z.string().min(1),
		fields: z.string().optional(),
		btLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestproperty,
	}),
	'buildTypes.deleteBuildParameter': z.strictObject({
		name: z.string().min(1),
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getBuildParameterType': z.strictObject({
		name: z.string().min(1),
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.updateBuildParameterType': z.strictObject({
		name: z.string().min(1),
		btLocator: z.union([z.string().min(1), z.number().int()]),
		body: requesttype,
	}),
	'buildTypes.getBuildParameterSpecification': z.strictObject({
		name: z.string().min(1),
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.updateBuildParameterSpecification': z.strictObject({
		name: z.string().min(1),
		btLocator: z.union([z.string().min(1), z.number().int()]),
		body: z.string(),
	}),
	'buildTypes.getSettingsFile': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getAllSnapshotDependencies': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.addSnapshotDependency': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestsnapshotdependency,
	}),
	'buildTypes.replaceAllSnapshotDependencies': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestsnapshotdependencies,
	}),
	'buildTypes.getSnapshotDependency': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		snapshotDepLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.replaceSnapshotDependency': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		snapshotDepLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestsnapshotdependency,
	}),
	'buildTypes.deleteSnapshotDependency': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		snapshotDepLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getAllBuildSteps': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.addBuildStep': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requeststep,
	}),
	'buildTypes.replaceAllBuildSteps': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requeststeps,
	}),
	'buildTypes.getBuildStep': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		stepId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.replaceBuildStep': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		stepId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requeststep,
	}),
	'buildTypes.deleteBuildStep': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		stepId: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getAllBuildStepParameters': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		stepId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.deleteBuildStepParameters': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		stepId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestproperties,
	}),
	'buildTypes.addParameterToBuildStep': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		stepId: z.union([z.string().min(1), z.number().int()]),
		parameterName: z.string().min(1),
		body: z.string(),
	}),
	'buildTypes.getBuildStepSetting': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		stepId: z.union([z.string().min(1), z.number().int()]),
		fieldName: z.string().min(1),
	}),
	'buildTypes.setBuildStepParameter': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		stepId: z.union([z.string().min(1), z.number().int()]),
		fieldName: z.string().min(1),
		body: z.string(),
	}),
	'buildTypes.addBuildTemplate': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		optimizeSettings: z.boolean().optional(),
		fields: z.string().optional(),
		body: requestbuildType,
	}),
	'buildTypes.setTemplates': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		optimizeSettings: z.boolean().optional(),
		fields: z.string().optional(),
		body: requestbuildTypes,
	}),
	'buildTypes.removeAllTemplates': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		inlineSettings: z.boolean().optional(),
	}),
	'buildTypes.getBuildTemplate': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		templateLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.removeTemplate': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		templateLocator: z.union([z.string().min(1), z.number().int()]),
		inlineSettings: z.boolean().optional(),
	}),
	'buildTypes.getAllTriggers': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.addTrigger': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requesttrigger,
	}),
	'buildTypes.replaceAllTriggers': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requesttriggers,
	}),
	'buildTypes.getTrigger': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		triggerLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.replaceTrigger': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		triggerLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requesttrigger,
	}),
	'buildTypes.deleteTrigger': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		triggerLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getTriggerParameter': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		triggerLocator: z.union([z.string().min(1), z.number().int()]),
		fieldName: z.string().min(1),
	}),
	'buildTypes.setTriggerParameter': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		triggerLocator: z.union([z.string().min(1), z.number().int()]),
		fieldName: z.string().min(1),
		body: z.string(),
	}),
	'buildTypes.getAllVcsRoots': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.addVcsRoot': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestvcsrootentry,
	}),
	'buildTypes.replaceAllVcsRoots': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestvcsrootentries,
	}),
	'buildTypes.getVcsRoot': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.updateVcsRoot': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestvcsrootentry,
	}),
	'buildTypes.deleteVcsRoot': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.getVcsRootCheckoutRules': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'buildTypes.updateVcsRootCheckoutRules': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
		body: z.string(),
	}),
	'buildTypes.getFilesList': z.strictObject({
		basePath: z.string().optional(),
		locator: z.string().optional(),
		fields: z.string().optional(),
		btLocator: z.union([z.string().min(1), z.number().int()]),
		resolveParameters: z.boolean().optional(),
	}),
	'buildTypes.getVcsRootInstances': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'buildTypes.setField': z.strictObject({
		btLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().min(1),
		body: z.string(),
	}),
	'builds.getAggregatedBuildStatus': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'builds.getAggregatedBuildStatusIcon': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		suffix: z.string().min(1),
	}),
	'builds.getMultipleBuilds': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.cancelMultiple': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestbuildCancelRequest,
	}),
	'builds.deleteMultipleBuilds': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.setMultipleBuildComments': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: z.string(),
	}),
	'builds.deleteMultipleBuildComments': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.pinMultipleBuilds': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestpinInfo,
	}),
	'builds.addTagsToMultipleBuilds': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requesttags,
	}),
	'builds.removeMultipleBuildTags': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requesttags,
	}),
	'builds.delete': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'builds.getArtifactDependencyChanges': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.getFilesList': z.strictObject({
		basePath: z.string().optional(),
		locator: z.string().optional(),
		fields: z.string().optional(),
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		resolveParameters: z.boolean().optional(),
		logBuildUsage: z.boolean().optional(),
	}),
	'builds.getZippedFile': z.strictObject({
		path: z.string().min(1),
		basePath: z.string().optional(),
		locator: z.string().optional(),
		name: z.string().optional(),
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		resolveParameters: z.boolean().optional(),
		logBuildUsage: z.boolean().optional(),
	}),
	'builds.downloadFile': z.strictObject({
		path: z.string().min(1),
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		resolveParameters: z.boolean().optional(),
		logBuildUsage: z.boolean().optional(),
	}),
	'builds.getFileMetadata': z.strictObject({
		path: z.string().min(1),
		fields: z.string().optional(),
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		resolveParameters: z.boolean().optional(),
		logBuildUsage: z.boolean().optional(),
	}),
	'builds.getFilesListForSubpath': z.strictObject({
		path: z.string().min(1),
		basePath: z.string().optional(),
		locator: z.string().optional(),
		fields: z.string().optional(),
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		resolveParameters: z.boolean().optional(),
		logBuildUsage: z.boolean().optional(),
	}),
	'builds.getArtifactsDirectory': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'builds.resetBuildFinishProperties': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'builds.getCanceledInfo': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.setComment': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		body: z.string(),
	}),
	'builds.deleteComment': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'builds.setFinishedTime': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'builds.getFinishDate': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'builds.setFinishDate': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		body: z.string(),
	}),
	'builds.addLogMessage': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: z.string(),
	}),
	'builds.getNumber': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'builds.setNumber': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		body: z.string(),
	}),
	'builds.getOutputParameters': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.getOutputParametersByPropertyName': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		propertyName: z.string().min(1),
	}),
	'builds.getPinInfo': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.setPinInfo': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestpinInfo,
	}),
	'builds.getProblems': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.addProblem': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: z.string(),
	}),
	'builds.getRelatedIssues': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.getResolved': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		value: z.string().min(1),
	}),
	'builds.getActualParameters': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.markBuildAsRunning': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: z.string(),
	}),
	'builds.getSourceFile': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fileName: z.string().min(1),
	}),
	'builds.getStatisticValues': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.getStatisticValue': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		name: z.string().min(1),
	}),
	'builds.getStatus': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'builds.setStatus': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestBuildStatusUpdate,
	}),
	'builds.getStatusIcon': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		suffix: z.string().min(1),
	}),
	'builds.getStatusText': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'builds.setStatusText': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		body: z.string(),
	}),
	'builds.getTags': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'builds.addTags': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requesttags,
	}),
	'builds.setTags': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		locator: z.string().optional(),
		fields: z.string().optional(),
		body: requesttags,
	}),
	'builds.getTestOccurrences': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.getVcsLabels': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'builds.addVcsLabel': z.strictObject({
		buildLocator: z.union([z.string().min(1), z.number().int()]),
		locator: z.string().optional(),
		fields: z.string().optional(),
		body: z.string(),
	}),
	'changes.getAttributes': z.strictObject({
		changeLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'changes.getDuplicates': z.strictObject({
		changeLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'changes.getFirstBuilds': z.strictObject({
		changeLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'changes.getIssue': z.strictObject({
		changeLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'changes.getParentChanges': z.strictObject({
		changeLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'changes.getParentRevisions': z.strictObject({
		changeLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'changes.getVcsRoot': z.strictObject({
		changeLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'cloud.getAllCloudImages': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'cloud.getImage': z.strictObject({
		imageLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'cloud.getAllCloudInstances': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'cloud.startInstance': z.strictObject({
		fields: z.string().optional(),
		body: requestcloudInstance,
	}),
	'cloud.getInstance': z.strictObject({
		instanceLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'cloud.stopInstance': z.strictObject({
		instanceLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'cloud.forceTerminateInstance': z.strictObject({
		instanceLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'cloud.terminateInstance': z.strictObject({
		instanceLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'cloud.getAllCloudProfiles': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'cloud.getProfile': z.strictObject({
		profileLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'deploymentDashboards.getAllDashboards': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'deploymentDashboards.createDashboard': z.strictObject({
		body: requestdeploymentDashboard,
	}),
	'deploymentDashboards.getDashboard': z.strictObject({
		deploymentDashboardLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'deploymentDashboards.deleteDashboard': z.strictObject({
		deploymentDashboardLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'deploymentDashboards.getInstances': z.strictObject({
		deploymentDashboardLocator: z.union([z.string().min(1), z.number().int()]),
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'deploymentDashboards.createInstance': z.strictObject({
		deploymentDashboardLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestdeploymentInstance,
	}),
	'deploymentDashboards.getInstance': z.strictObject({
		deploymentDashboardLocator: z.union([z.string().min(1), z.number().int()]),
		deploymentInstanceLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'deploymentDashboards.reportNewDeploymentForInstance': z.strictObject({
		deploymentDashboardLocator: z.union([z.string().min(1), z.number().int()]),
		deploymentInstanceLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestdeploymentStateEntry,
	}),
	'deploymentDashboards.deleteInstance': z.strictObject({
		deploymentDashboardLocator: z.union([z.string().min(1), z.number().int()]),
		deploymentInstanceLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'health.getItems': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'health.getCategories': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'health.getSingleCategory': z.strictObject({
		locator: z.string().min(1),
		fields: z.string().optional(),
	}),
	'health.getSingleHealthItem': z.strictObject({
		locator: z.string().min(1),
		fields: z.string().optional(),
	}),
	'info.getPluginInfo': z.strictObject({ fields: z.string().optional() }),
	'investigations.add': z.strictObject({
		fields: z.string().optional(),
		body: requestinvestigation,
	}),
	'investigations.addMultipleInvestigations': z.strictObject({
		fields: z.string().optional(),
		body: requestinvestigations,
	}),
	'investigations.replace': z.strictObject({
		investigationLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestinvestigation,
	}),
	'investigations.delete': z.strictObject({
		investigationLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'mutes.add': z.strictObject({
		fields: z.string().optional(),
		body: requestmute,
	}),
	'mutes.addBatch': z.strictObject({
		fields: z.string().optional(),
		body: requestmutes,
	}),
	'mutes.removeBatch': z.strictObject({
		fields: z.string().optional(),
		body: requestmutes,
	}),
	'mutes.remove': z.strictObject({
		muteLocator: z.union([z.string().min(1), z.number().int()]),
		body: z.string(),
	}),
	'projects.add': z.strictObject({ body: requestnewProjectDescription }),
	'projects.getVersionedSettingsProjectsToLoad': z.strictObject({
		locator: z.string().min(1),
		fields: z.string().optional(),
	}),
	'projects.checkForVersionedSettingsChanges': z.strictObject({
		locator: z.string().min(1),
	}),
	'projects.commitCurrentSettings': z.strictObject({
		locator: z.string().min(1),
	}),
	'projects.getVersionedSettingsConfig': z.strictObject({
		locator: z.string().min(1),
		fields: z.string().optional(),
	}),
	'projects.setVersionedSettingsConfig': z.strictObject({
		locator: z.string().min(1),
		fields: z.string().optional(),
		body: requestversionedSettingsConfig,
	}),
	'projects.getEffectiveVersionedSettingsConfig': z.strictObject({
		locator: z.string().min(1),
		fields: z.string().optional(),
	}),
	'projects.setVersionedSettingsConfigParameter': z.strictObject({
		locator: z.string().min(1),
		name: z.string().min(1),
		body: z.string(),
	}),
	'projects.deleteVersionedSettingsConfigParameter': z.strictObject({
		locator: z.string().min(1),
		name: z.string().min(1),
	}),
	'projects.getVersionedSettingsContextParameters': z.strictObject({
		locator: z.string().min(1),
	}),
	'projects.setVersionedSettingsContextParameters': z.strictObject({
		locator: z.string().min(1),
		body: requestversionedSettingsContextParameters,
	}),
	'projects.loadSettingsFromVcs': z.strictObject({
		locator: z.string().min(1),
		fields: z.string().optional(),
	}),
	'projects.getVersionedSettingsStatus': z.strictObject({
		locator: z.string().min(1),
		fields: z.string().optional(),
	}),
	'projects.delete': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getAgentPoolsProject': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'projects.addAgentPoolsProject': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestagentPool,
	}),
	'projects.setAgentPoolsProject': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestagentPools,
	}),
	'projects.removeFromAgentPool': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		agentPoolLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getAllBranches': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'projects.addBuildType': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestnewBuildTypeDescription,
	}),
	'projects.getDefaultTemplate': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'projects.setDefaultTemplate': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestbuildType,
	}),
	'projects.removeDefaultTemplate': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'projects.getDefaultValueSets': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'projects.getDeploymentDashboardsInProject': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'projects.getDeploymentDashboardInProject': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		dashboardLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'projects.getAllBuildTypesOrdered': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().optional(),
	}),
	'projects.setBuildTypesOrder': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().optional(),
		body: requestbuildTypes,
	}),
	'projects.getAllSubprojectsOrdered': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().optional(),
	}),
	'projects.setSubprojectsOrder': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().optional(),
		body: requestprojects,
	}),
	'projects.getBuildParameters': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.createBuildParameter': z.strictObject({
		fields: z.string().optional(),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestproperty,
	}),
	'projects.updateBuildParameters': z.strictObject({
		fields: z.string().optional(),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestproperties,
	}),
	'projects.deleteBuildParameters': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.updateBuildParameter': z.strictObject({
		name: z.string().min(1),
		fields: z.string().optional(),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestproperty,
	}),
	'projects.deleteBuildParameter': z.strictObject({
		name: z.string().min(1),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getBuildParameterType': z.strictObject({
		name: z.string().min(1),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.updateBuildParameterType': z.strictObject({
		name: z.string().min(1),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		body: requesttype,
	}),
	'projects.getBuildParameterSpecification': z.strictObject({
		name: z.string().min(1),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.updateBuildParameterSpecification': z.strictObject({
		name: z.string().min(1),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		body: z.string(),
	}),
	'projects.setParentProject': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestproject,
	}),
	'projects.getFeatures': z.strictObject({
		locator: z.string().optional(),
		fields: z.string().optional(),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.addFeature': z.strictObject({
		fields: z.string().optional(),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestprojectFeature,
	}),
	'projects.updateFeatures': z.strictObject({
		fields: z.string().optional(),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestprojectFeatures,
	}),
	'projects.getFeature': z.strictObject({
		featureLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.updateFeature': z.strictObject({
		featureLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestprojectFeature,
	}),
	'projects.deleteFeature': z.strictObject({
		featureLocator: z.union([z.string().min(1), z.number().int()]),
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.getSettingsFile': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'projects.addTemplate': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestnewBuildTypeDescription,
	}),
	'projects.setField': z.strictObject({
		projectLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().min(1),
		body: z.string(),
	}),
	'roles.create': z.strictObject({
		fields: z.string().optional(),
		body: requestrole,
	}),
	'roles.delete': z.strictObject({
		id: z.union([z.string().min(1), z.number().int()]),
	}),
	'roles.addIncludedRole': z.strictObject({
		roleId: z.union([z.string().min(1), z.number().int()]),
		includedId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'roles.removeIncludedRole': z.strictObject({
		roleId: z.union([z.string().min(1), z.number().int()]),
		includedId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'roles.addPermission': z.strictObject({
		roleId: z.union([z.string().min(1), z.number().int()]),
		permissionId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'roles.removePermission': z.strictObject({
		roleId: z.union([z.string().min(1), z.number().int()]),
		permissionId: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'server.getBackupStatus': z.strictObject({}),
	'server.startBackup': z.strictObject({
		fileName: z.string().optional(),
		addTimestamp: z.boolean().optional(),
		includeConfigs: z.boolean().optional(),
		includeDatabase: z.boolean().optional(),
		includeBuildLogs: z.boolean().optional(),
		includePersonalChanges: z.boolean().optional(),
		includeRunningBuilds: z.boolean().optional(),
		includeSupplimentaryData: z.boolean().optional(),
	}),
	'server.getCleanupSettings': z.strictObject({}),
	'server.setCleanupSettings': z.strictObject({ body: requestcleanup }),
	'server.getLicensingData': z.strictObject({ fields: z.string().optional() }),
	'server.getAllMetrics': z.strictObject({ fields: z.string().optional() }),
	'server.getNode': z.strictObject({
		nodeLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'server.getDisabledResponsibilities': z.strictObject({
		nodeLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'server.getEffectiveResponsibilities': z.strictObject({
		nodeLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'server.getEnabledResponsibilities': z.strictObject({
		nodeLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'server.changeNodeResponsibility': z.strictObject({
		nodeLocator: z.union([z.string().min(1), z.number().int()]),
		name: z.string().min(1),
		body: z.string(),
	}),
	'userGroups.addGroup': z.strictObject({
		fields: z.string().optional(),
		body: requestgroup,
	}),
	'userGroups.deleteGroup': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'userGroups.getGroupParentGroups': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'userGroups.setGroupParentGroups': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestgroups,
	}),
	'userGroups.getGroupProperties': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'userGroups.setGroupProperty': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		name: z.string().min(1),
		body: z.string(),
	}),
	'userGroups.removeGroupProperty': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		name: z.string().min(1),
	}),
	'userGroups.addRoleToGroup': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestroleAssignment,
	}),
	'userGroups.setGroupRoles': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestroleAssignments,
	}),
	'userGroups.getGroupRoleAtScope': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		roleId: z.union([z.string().min(1), z.number().int()]),
		scope: z.string().min(1),
	}),
	'userGroups.addRoleAtScopeToGroup': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		roleId: z.union([z.string().min(1), z.number().int()]),
		scope: z.string().min(1),
	}),
	'userGroups.removeRoleAtScopeFromGroup': z.strictObject({
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		roleId: z.union([z.string().min(1), z.number().int()]),
		scope: z.string().min(1),
	}),
	'users.add': z.strictObject({
		fields: z.string().optional(),
		body: requestuser,
	}),
	'users.replace': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestuser,
	}),
	'users.delete': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'users.setGroups': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestgroups,
	}),
	'users.getGroup': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'users.removeFromGroup': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		groupLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'users.logoutUser': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'users.getPermissions': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		locator: z.string().optional(),
		fields: z.string().optional(),
	}),
	'users.getProperties': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'users.setProperty': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		name: z.string().min(1),
		body: z.string(),
	}),
	'users.removeProperty': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		name: z.string().min(1),
	}),
	'users.addRole': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestroleAssignment,
	}),
	'users.setRoles': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		body: requestroleAssignments,
	}),
	'users.getRolesAtScope': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		roleId: z.union([z.string().min(1), z.number().int()]),
		scope: z.string().min(1),
	}),
	'users.addRoleToUserAtScope': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		roleId: z.union([z.string().min(1), z.number().int()]),
		scope: z.string().min(1),
	}),
	'users.removeRoleAtScope': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		roleId: z.union([z.string().min(1), z.number().int()]),
		scope: z.string().min(1),
	}),
	'users.setField': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().min(1),
		body: z.string(),
	}),
	'users.deleteField': z.strictObject({
		userLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().min(1),
	}),
	'vcsRootInstances.requestPendingChangesCheck': z.strictObject({
		locator: z.string().optional(),
		requestor: z.string().optional(),
		fields: z.string().optional(),
	}),
	'vcsRootInstances.triggerCommitHookNotification': z.strictObject({
		locator: z.string().optional(),
		okOnNothingFound: z.boolean().optional(),
	}),
	'vcsRootInstances.getFilesList': z.strictObject({
		basePath: z.string().optional(),
		locator: z.string().optional(),
		fields: z.string().optional(),
		vcsRootInstanceLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'vcsRootInstances.getProperties': z.strictObject({
		vcsRootInstanceLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'vcsRootInstances.getRepositoryState': z.strictObject({
		vcsRootInstanceLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'vcsRootInstances.setRepositoryState': z.strictObject({
		vcsRootInstanceLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestentries,
	}),
	'vcsRootInstances.deleteRepositoryState': z.strictObject({
		vcsRootInstanceLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'vcsRootInstances.getCreationDate': z.strictObject({
		vcsRootInstanceLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'vcsRootInstances.setField': z.strictObject({
		vcsRootInstanceLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().min(1),
		body: z.string(),
	}),
	'vcsRootInstances.deleteField': z.strictObject({
		vcsRootInstanceLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().min(1),
	}),
	'vcsRoots.add': z.strictObject({
		fields: z.string().optional(),
		body: requestvcsroot,
	}),
	'vcsRoots.delete': z.strictObject({
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'vcsRoots.getAllVcsRootProperties': z.strictObject({
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
	}),
	'vcsRoots.setProperties': z.strictObject({
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
		fields: z.string().optional(),
		body: requestproperties,
	}),
	'vcsRoots.deleteAllVcsRootProperties': z.strictObject({
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'vcsRoots.setProperty': z.strictObject({
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
		name: z.string().min(1),
		body: z.string(),
	}),
	'vcsRoots.deleteProperty': z.strictObject({
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
		name: z.string().min(1),
	}),
	'vcsRoots.getSettingsFile': z.strictObject({
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
	}),
	'vcsRoots.setField': z.strictObject({
		vcsRootLocator: z.union([z.string().min(1), z.number().int()]),
		field: z.string().min(1),
		body: z.string(),
	}),
	'version.get': z.strictObject({}),
	'buildTypes.createWithAutomation': z.strictObject({
		fields: z.string().optional(),
		body: requestbuildType,
	}),
	'builds.downloadLog': z.strictObject({
		buildId: z.union([z.string().min(1), z.number().int()]),
	}),
};
export const teamcityEndpointOutputSchemas = {
	'account.current': z.looseObject({
		id: z.union([z.string().min(1), z.number().int()]),
		username: z.string(),
	}),
	'agentPools.list': z
		.looseObject({
			agentPool: z.array(agentPoolInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'agentPools.get': agentPoolInfo,
	'agentPools.agents': z.looseObject({
		agent: z.array(agentInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'agentPools.projects': z.looseObject({
		project: z.array(projectInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'agentTypes.get': agentTypeInfo,
	'agents.list': z
		.looseObject({
			agent: z.array(agentInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'agents.get': agentInfo,
	'agents.compatibleBuildTypes': z.looseObject({
		buildType: z.array(buildTypeInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'agents.pool': agentPoolInfo,
	'buildQueue.list': z
		.looseObject({
			build: z.array(buildInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'buildQueue.get': buildInfo,
	'buildQueue.compatibleAgents': z.looseObject({
		agent: z.array(agentInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildTypes.list': z
		.looseObject({
			buildType: z.array(buildTypeInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'buildTypes.get': buildTypeInfo,
	'buildTypes.builds': z.looseObject({
		build: z.array(buildInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildTypes.investigations': z.looseObject({
		investigation: z.array(investigationInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildTypes.templates': z.looseObject({
		buildType: z.array(buildTypeInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'builds.list': z
		.looseObject({
			build: z.array(buildInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'builds.get': buildInfo,
	'changes.list': z
		.looseObject({
			change: z.array(changeInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'changes.get': changeInfo,
	'investigations.list': z
		.looseObject({
			investigation: z.array(investigationInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'investigations.get': investigationInfo,
	'mutes.list': z
		.looseObject({
			mute: z.array(muteInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'mutes.get': muteInfo,
	'problemOccurrences.list': z
		.looseObject({
			problemOccurrence: z.array(problemOccurrenceInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'problemOccurrences.get': problemOccurrenceInfo,
	'problems.list': z
		.looseObject({
			problem: z.array(problemInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'problems.get': problemInfo,
	'projects.list': z
		.looseObject({
			project: z.array(projectInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'projects.get': projectInfo,
	'projects.parentProject': projectInfo,
	'projects.templates': z.looseObject({
		buildType: z.array(buildTypeInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'roles.list': z
		.looseObject({
			role: z.array(roleInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'roles.get': roleInfo,
	'server.get': serverInfo,
	'server.nodes': z.looseObject({
		node: z.array(nodeInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'server.plugins': z.looseObject({
		plugin: z.array(pluginInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'testOccurrences.list': z
		.looseObject({
			testOccurrence: z.array(testOccurrenceInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'testOccurrences.get': testOccurrenceInfo,
	'tests.list': z
		.looseObject({
			test: z.array(testInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'tests.get': testInfo,
	'userGroups.list': z
		.looseObject({
			group: z.array(groupInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'userGroups.get': groupInfo,
	'userGroups.roles': z.looseObject({
		role: z.array(roleAssignmentInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'users.list': z
		.looseObject({
			user: z.array(userInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'users.get': userInfo,
	'users.groups': z.looseObject({
		group: z.array(groupInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'users.roles': z.looseObject({
		role: z.array(roleAssignmentInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'vcsRootInstances.list': z
		.looseObject({
			'vcs-root-instance': z.array(vcsRootInstanceInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'vcsRootInstances.get': vcsRootInstanceInfo,
	'vcsRoots.list': z
		.looseObject({
			'vcs-root': z.array(vcsRootInfo).nullish(),
			count: z.number().nullish(),
			nextHref: z.string().nullish(),
			prevHref: z.string().nullish(),
		})
		.refine(
			(value) =>
				value !== null &&
				typeof value === 'object' &&
				(Array.isArray(value) || Object.keys(value).length > 0),
			'Missing collection response',
		),
	'vcsRoots.get': vcsRootInfo,
	'vcsRoots.instances': z.looseObject({
		'vcs-root-instance': z.array(vcsRootInstanceInfo).nullish(),
		count: z.number().nullish(),
		nextHref: z.string().nullish(),
		prevHref: z.string().nullish(),
	}),
	'buildQueue.add': buildInfo,
	'builds.cancel': buildInfo,
	'server.getRootEndpointsOfRoot': z.string(),
	'agentPools.create': responseagentPool,
	'agentPools.delete': z.null(),
	'agentPools.addAgent': z.union([
		responseagent,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'agentPools.addProject': z.union([
		responseproject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'agentPools.setProjects': responseprojects,
	'agentPools.deleteAllProjects': z.null(),
	'agentPools.deleteProject': z.null(),
	'agentPools.setField': z.string(),
	'agents.delete': z.null(),
	'agents.getAuthorizedInfo': responseauthorizedInfo,
	'agents.setAuthorizedInfo': responseauthorizedInfo,
	'agents.getBuildConfigurationRunPolicy': responsecompatibilityPolicy,
	'agents.setBuildConfigurationRunPolicy': responsecompatibilityPolicy,
	'agents.getEnabledInfo': responseenabledInfo,
	'agents.setEnabledInfo': responseenabledInfo,
	'agents.getIncompatibleBuildTypes': responsecompatibilities,
	'agents.setPool': responseagentPool,
	'agents.setField': z.string(),
	'apiVersion.get': z.string(),
	'audit.getAllAuditEvents': responseauditEvents.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'audit.getEvent': responseauditEvent,
	'avatars.replace': z.null(),
	'avatars.delete': z.null(),
	'avatars.get': FileOutputSchema,
	'avatars.getWithHash': FileOutputSchema,
	'buildQueue.deleteAllQueuedBuilds': z.null(),
	'buildQueue.setQueuedBuildsOrder': responsebuilds,
	'buildQueue.getQueuedBuildPosition': responsebuild,
	'buildQueue.setQueuedBuildPosition': responsebuild,
	'buildQueue.updateStatus': z.null(),
	'buildQueue.getApprovalInfo': responseapprovalInfo,
	'buildQueue.approveQueuedBuild': z.union([
		responseapprovalInfo,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildQueue.getQueuedBuildTags': responsetags,
	'buildQueue.addTagsToBuild': z.null(),
	'buildQueue.cancelQueuedBuild': z.union([
		responsebuild,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildQueue.deleteQueuedBuild': z.null(),
	'buildQueue.getCompatibilitiesForQueuedBuild': responsecompatibilities,
	'buildTypes.create': responsebuildType,
	'buildTypes.delete': z.null(),
	'buildTypes.getAllAgentRequirements': responseagentrequirements.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'buildTypes.addAgentRequirement': z.union([
		responseagentrequirement,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildTypes.replaceAllAgentRequirements': responseagentrequirements,
	'buildTypes.getAgentRequirement': responseagentrequirement,
	'buildTypes.replaceAgentRequirement': responseagentrequirement,
	'buildTypes.deleteAgentRequirement': z.null(),
	'buildTypes.getAgentRequirementParameter': z.string(),
	'buildTypes.setAgentRequirementParameter': z.string(),
	'buildTypes.getAliases': responseitems,
	'buildTypes.getAllArtifactDependencies': responseartifactdependencies.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'buildTypes.addArtifactDependency': z.union([
		responseartifactdependency,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildTypes.replaceAllArtifactDependencies': responseartifactdependencies,
	'buildTypes.getArtifactDependency': responseartifactdependency,
	'buildTypes.replaceArtifactDependency': responseartifactdependency,
	'buildTypes.deleteArtifactDependency': z.null(),
	'buildTypes.getArtifactDependencyParameter': z.string(),
	'buildTypes.setArtifactDependencyParameter': z.string(),
	'buildTypes.getAllBranches': responsebranches.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'buildTypes.getBuildTags': responsetags,
	'buildTypes.getAllBuildFeatures': responsefeatures.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'buildTypes.addBuildFeature': z.union([
		responsefeature,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildTypes.replaceAllBuildFeatures': responsefeatures,
	'buildTypes.getBuildFeature': responsefeature,
	'buildTypes.replaceBuildFeature': responsefeature,
	'buildTypes.deleteFeature': z.null(),
	'buildTypes.getAllBuildFeatureParameters': responseproperties.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'buildTypes.replaceBuildFeatureParameters': responseproperties,
	'buildTypes.addParameterToBuildFeature': z.string(),
	'buildTypes.getBuildFeatureSetting': z.string(),
	'buildTypes.setBuildFeatureParameter': z.string(),
	'buildTypes.move': z.null(),
	'buildTypes.getOutputParameters': responseproperties,
	'buildTypes.createOutputParameter': z.union([
		responseproperty,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildTypes.updateOutputParameters': responseproperties,
	'buildTypes.deleteOutputParameters': z.null(),
	'buildTypes.getOutputParameter': responseproperty,
	'buildTypes.updateOutputParameter': responseproperty,
	'buildTypes.deleteOutputParameter': z.null(),
	'buildTypes.getOutputParameterValue': z.string(),
	'buildTypes.updateOutputParameterValue': z.string(),
	'buildTypes.getBuildParameters': responseproperties,
	'buildTypes.createBuildParameter': z.union([
		responseproperty,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildTypes.updateBuildParameters': responseproperties,
	'buildTypes.deleteBuildParameters': z.null(),
	'buildTypes.updateBuildParameter': responseproperty,
	'buildTypes.deleteBuildParameter': z.null(),
	'buildTypes.getBuildParameterType': responsetype,
	'buildTypes.updateBuildParameterType': responsetype,
	'buildTypes.getBuildParameterSpecification': z.string(),
	'buildTypes.updateBuildParameterSpecification': z.string(),
	'buildTypes.getSettingsFile': z.string(),
	'buildTypes.getAllSnapshotDependencies': responsesnapshotdependencies.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'buildTypes.addSnapshotDependency': z.union([
		responsesnapshotdependency,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildTypes.replaceAllSnapshotDependencies': responsesnapshotdependencies,
	'buildTypes.getSnapshotDependency': responsesnapshotdependency,
	'buildTypes.replaceSnapshotDependency': responsesnapshotdependency,
	'buildTypes.deleteSnapshotDependency': z.null(),
	'buildTypes.getAllBuildSteps': responsesteps.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'buildTypes.addBuildStep': z.union([
		responsestep,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildTypes.replaceAllBuildSteps': responsesteps,
	'buildTypes.getBuildStep': responsestep,
	'buildTypes.replaceBuildStep': responsestep,
	'buildTypes.deleteBuildStep': z.null(),
	'buildTypes.getAllBuildStepParameters': responseproperties.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'buildTypes.deleteBuildStepParameters': responseproperties,
	'buildTypes.addParameterToBuildStep': z.string(),
	'buildTypes.getBuildStepSetting': z.string(),
	'buildTypes.setBuildStepParameter': z.string(),
	'buildTypes.addBuildTemplate': z.union([
		responsebuildType,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildTypes.setTemplates': responsebuildTypes,
	'buildTypes.removeAllTemplates': z.null(),
	'buildTypes.getBuildTemplate': responsebuildType,
	'buildTypes.removeTemplate': z.null(),
	'buildTypes.getAllTriggers': responsetriggers.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'buildTypes.addTrigger': z.union([
		responsetrigger,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildTypes.replaceAllTriggers': responsetriggers,
	'buildTypes.getTrigger': responsetrigger,
	'buildTypes.replaceTrigger': responsetrigger,
	'buildTypes.deleteTrigger': z.null(),
	'buildTypes.getTriggerParameter': z.string(),
	'buildTypes.setTriggerParameter': z.string(),
	'buildTypes.getAllVcsRoots': responsevcsrootentries.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'buildTypes.addVcsRoot': z.union([
		responsevcsrootentry,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'buildTypes.replaceAllVcsRoots': responsevcsrootentries,
	'buildTypes.getVcsRoot': responsevcsrootentry,
	'buildTypes.updateVcsRoot': responsevcsrootentry,
	'buildTypes.deleteVcsRoot': z.null(),
	'buildTypes.getVcsRootCheckoutRules': z.string(),
	'buildTypes.updateVcsRootCheckoutRules': z.string(),
	'buildTypes.getFilesList': responsefiles,
	'buildTypes.getVcsRootInstances': responsevcsrootinstances,
	'buildTypes.setField': z.string(),
	'builds.getAggregatedBuildStatus': z.string(),
	'builds.getAggregatedBuildStatusIcon': FileOutputSchema,
	'builds.getMultipleBuilds': responsebuilds,
	'builds.cancelMultiple': z.union([
		responsemultipleOperationResult,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'builds.deleteMultipleBuilds': responsemultipleOperationResult,
	'builds.setMultipleBuildComments': responsemultipleOperationResult,
	'builds.deleteMultipleBuildComments': responsemultipleOperationResult,
	'builds.pinMultipleBuilds': responsemultipleOperationResult,
	'builds.addTagsToMultipleBuilds': responsemultipleOperationResult,
	'builds.removeMultipleBuildTags': responsemultipleOperationResult,
	'builds.delete': z.null(),
	'builds.getArtifactDependencyChanges': responsebuildChanges,
	'builds.getFilesList': responsefiles,
	'builds.getZippedFile': FileOutputSchema,
	'builds.downloadFile': FileOutputSchema,
	'builds.getFileMetadata': responsefile,
	'builds.getFilesListForSubpath': responsefiles,
	'builds.getArtifactsDirectory': z.string(),
	'builds.resetBuildFinishProperties': z.null(),
	'builds.getCanceledInfo': responsecomment.nullable(),
	'builds.setComment': z.null(),
	'builds.deleteComment': z.null(),
	'builds.setFinishedTime': z.string(),
	'builds.getFinishDate': z.string(),
	'builds.setFinishDate': z.string(),
	'builds.addLogMessage': z.null(),
	'builds.getNumber': z.string(),
	'builds.setNumber': z.string(),
	'builds.getOutputParameters': responseproperties,
	'builds.getOutputParametersByPropertyName': z.string(),
	'builds.getPinInfo': responsepinInfo,
	'builds.setPinInfo': responsepinInfo,
	'builds.getProblems': responseproblemOccurrences,
	'builds.addProblem': responseproblemOccurrence,
	'builds.getRelatedIssues': responseissuesUsages,
	'builds.getResolved': z.string(),
	'builds.getActualParameters': responseproperties,
	'builds.markBuildAsRunning': responsebuild,
	'builds.getSourceFile': FileOutputSchema,
	'builds.getStatisticValues': responseproperties,
	'builds.getStatisticValue': z.string(),
	'builds.getStatus': z.string(),
	'builds.setStatus': z.null(),
	'builds.getStatusIcon': FileOutputSchema,
	'builds.getStatusText': z.string(),
	'builds.setStatusText': z.string(),
	'builds.getTags': responsetags,
	'builds.addTags': responsetags,
	'builds.setTags': responsetags,
	'builds.getTestOccurrences': responsetestOccurrences,
	'builds.getVcsLabels': responsevcsLabels,
	'builds.addVcsLabel': z.union([
		responsevcsLabels,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'changes.getAttributes': responseentries,
	'changes.getDuplicates': responsechanges,
	'changes.getFirstBuilds': responsebuilds,
	'changes.getIssue': responseissues,
	'changes.getParentChanges': responsechanges,
	'changes.getParentRevisions': responseitems,
	'changes.getVcsRoot': responsevcsrootinstance,
	'cloud.getAllCloudImages': responsecloudImages.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'cloud.getImage': responsecloudImage,
	'cloud.getAllCloudInstances': responsecloudInstances.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'cloud.startInstance': z.null(),
	'cloud.getInstance': responsecloudInstance,
	'cloud.stopInstance': z.null(),
	'cloud.forceTerminateInstance': z.null(),
	'cloud.terminateInstance': z.null(),
	'cloud.getAllCloudProfiles': responsecloudProfiles.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'cloud.getProfile': responsecloudProfile,
	'deploymentDashboards.getAllDashboards': responsedeploymentDashboards.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'deploymentDashboards.createDashboard': responsedeploymentDashboard,
	'deploymentDashboards.getDashboard': responsedeploymentDashboard,
	'deploymentDashboards.deleteDashboard': z.null(),
	'deploymentDashboards.getInstances': responsedeploymentInstances,
	'deploymentDashboards.createInstance': z.union([
		responsedeploymentInstance,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'deploymentDashboards.getInstance': responsedeploymentInstance,
	'deploymentDashboards.reportNewDeploymentForInstance': z.union([
		responsedeploymentInstance,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'deploymentDashboards.deleteInstance': z.null(),
	'health.getItems': responsehealthStatusItems,
	'health.getCategories': responsehealthCategories,
	'health.getSingleCategory': responsehealthCategory,
	'health.getSingleHealthItem': responsehealthItem,
	'info.getPluginInfo': z.string(),
	'investigations.add': responseinvestigation,
	'investigations.addMultipleInvestigations': responseinvestigations,
	'investigations.replace': responseinvestigation,
	'investigations.delete': z.null(),
	'mutes.add': responsemute,
	'mutes.addBatch': responsemutes,
	'mutes.removeBatch': z.null(),
	'mutes.remove': z.null(),
	'projects.add': z.union([
		responseproject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.getVersionedSettingsProjectsToLoad': responseprojects,
	'projects.checkForVersionedSettingsChanges': z.null(),
	'projects.commitCurrentSettings': z.null(),
	'projects.getVersionedSettingsConfig': responseversionedSettingsConfig,
	'projects.setVersionedSettingsConfig': responseversionedSettingsConfig,
	'projects.getEffectiveVersionedSettingsConfig':
		responseversionedSettingsEffectiveConfig,
	'projects.setVersionedSettingsConfigParameter': z.string(),
	'projects.deleteVersionedSettingsConfigParameter': z.null(),
	'projects.getVersionedSettingsContextParameters':
		responseversionedSettingsContextParameters,
	'projects.setVersionedSettingsContextParameters':
		responseversionedSettingsContextParameters,
	'projects.loadSettingsFromVcs': z.union([
		responseprojects,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.getVersionedSettingsStatus': responseversionedSettingsStatus,
	'projects.delete': z.null(),
	'projects.getAgentPoolsProject': responseagentPools,
	'projects.addAgentPoolsProject': z.union([
		responseagentPool,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.setAgentPoolsProject': responseagentPools,
	'projects.removeFromAgentPool': z.null(),
	'projects.getAllBranches': responsebranches.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'projects.addBuildType': z.union([
		responsebuildType,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.getDefaultTemplate': responsebuildType,
	'projects.setDefaultTemplate': responsebuildType,
	'projects.removeDefaultTemplate': z.null(),
	'projects.getDefaultValueSets': responsetypedValueSets,
	'projects.getDeploymentDashboardsInProject': responsedeploymentDashboards,
	'projects.getDeploymentDashboardInProject': responsedeploymentDashboard,
	'projects.getAllBuildTypesOrdered': responsebuildTypes.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'projects.setBuildTypesOrder': responsebuildTypes,
	'projects.getAllSubprojectsOrdered': responseprojects.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'projects.setSubprojectsOrder': responseprojects,
	'projects.getBuildParameters': responseproperties,
	'projects.createBuildParameter': z.union([
		responseproperty,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.updateBuildParameters': responseproperties,
	'projects.deleteBuildParameters': z.null(),
	'projects.updateBuildParameter': responseproperty,
	'projects.deleteBuildParameter': z.null(),
	'projects.getBuildParameterType': responsetype,
	'projects.updateBuildParameterType': responsetype,
	'projects.getBuildParameterSpecification': z.string(),
	'projects.updateBuildParameterSpecification': z.string(),
	'projects.setParentProject': responseproject,
	'projects.getFeatures': jsonObject,
	'projects.addFeature': z.union([
		jsonObject,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.updateFeatures': jsonObject,
	'projects.getFeature': jsonObject,
	'projects.updateFeature': jsonObject,
	'projects.deleteFeature': z.null(),
	'projects.getSettingsFile': z.string(),
	'projects.addTemplate': z.union([
		responsebuildType,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'projects.setField': z.string(),
	'roles.create': z.union([
		responserole,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'roles.delete': z.null(),
	'roles.addIncludedRole': responserole,
	'roles.removeIncludedRole': responserole,
	'roles.addPermission': responserole,
	'roles.removePermission': responserole,
	'server.getBackupStatus': z.string(),
	'server.startBackup': z.string(),
	'server.getCleanupSettings': responsecleanup,
	'server.setCleanupSettings': responsecleanup,
	'server.getLicensingData': responselicensingData,
	'server.getAllMetrics': responsemetrics.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'server.getNode': responsenode,
	'server.getDisabledResponsibilities': responsedisabledResponsibilities,
	'server.getEffectiveResponsibilities': responseeffectiveResponsibilities,
	'server.getEnabledResponsibilities': responseenabledResponsibilities,
	'server.changeNodeResponsibility': responseenabledResponsibilities,
	'userGroups.addGroup': z.union([
		responsegroup,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'userGroups.deleteGroup': z.null(),
	'userGroups.getGroupParentGroups': responsegroups,
	'userGroups.setGroupParentGroups': responsegroups,
	'userGroups.getGroupProperties': responseproperties,
	'userGroups.setGroupProperty': z.string(),
	'userGroups.removeGroupProperty': z.null(),
	'userGroups.addRoleToGroup': z.union([
		responseroleAssignment,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'userGroups.setGroupRoles': responseroleAssignments,
	'userGroups.getGroupRoleAtScope': responseroleAssignment,
	'userGroups.addRoleAtScopeToGroup': z.union([
		responseroleAssignment,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'userGroups.removeRoleAtScopeFromGroup': z.null(),
	'users.add': z.union([
		responseuser,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'users.replace': responseuser,
	'users.delete': z.null(),
	'users.setGroups': responsegroups,
	'users.getGroup': responsegroup,
	'users.removeFromGroup': z.null(),
	'users.logoutUser': z.null(),
	'users.getPermissions': responsepermissionAssignments,
	'users.getProperties': responseproperties,
	'users.setProperty': z.string(),
	'users.removeProperty': z.null(),
	'users.addRole': z.union([
		responseroleAssignment,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'users.setRoles': responseroleAssignments,
	'users.getRolesAtScope': responseroleAssignment,
	'users.addRoleToUserAtScope': responseroleAssignment,
	'users.removeRoleAtScope': z.null(),
	'users.setField': z.string(),
	'users.deleteField': z.null(),
	'vcsRootInstances.requestPendingChangesCheck': z.union([
		responsevcsrootinstances,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'vcsRootInstances.triggerCommitHookNotification': z.string(),
	'vcsRootInstances.getFilesList': responsefiles,
	'vcsRootInstances.getProperties': responseproperties,
	'vcsRootInstances.getRepositoryState': responseentries,
	'vcsRootInstances.setRepositoryState': responseentries,
	'vcsRootInstances.deleteRepositoryState': z.null(),
	'vcsRootInstances.getCreationDate': z.string(),
	'vcsRootInstances.setField': z.string(),
	'vcsRootInstances.deleteField': z.null(),
	'vcsRoots.add': z.union([
		responsevcsroot,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'vcsRoots.delete': z.null(),
	'vcsRoots.getAllVcsRootProperties': responseproperties.refine(
		(value) =>
			value !== null &&
			typeof value === 'object' &&
			(Array.isArray(value) || Object.keys(value).length > 0),
		'Missing collection response',
	),
	'vcsRoots.setProperties': responseproperties,
	'vcsRoots.deleteAllVcsRootProperties': z.null(),
	'vcsRoots.setProperty': z.string(),
	'vcsRoots.deleteProperty': z.null(),
	'vcsRoots.getSettingsFile': z.string(),
	'vcsRoots.setField': z.string(),
	'version.get': z.string(),
	'buildTypes.createWithAutomation': z.union([
		responsebuildType,
		z.looseObject({ status: z.literal('accepted') }),
	]),
	'builds.downloadLog': FileOutputSchema,
};
