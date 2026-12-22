import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { OctopusDeployContext } from '../index';
import { routes } from './routes';
import {
	octopusdeployEndpointInputSchemas as inputs,
	octopusdeployEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Record keys can contain caller data. Only expose names declared by
// the schema, treating the remaining path as unknown.
function inputPath(schema: z.ZodType, path: PropertyKey[]) {
	let current: unknown = schema;
	return (
		path
			.map((part) => {
				while (
					current instanceof z.ZodOptional ||
					current instanceof z.ZodNullable
				)
					current = current.unwrap();
				if (current instanceof z.ZodArray && typeof part === 'number') {
					current = current.element;
					return String(part);
				}
				if (
					current instanceof z.ZodObject &&
					typeof part === 'string' &&
					Object.hasOwn(current.shape, part)
				) {
					current = current.shape[part];
					return part;
				}
				current = undefined;
				return 'field';
			})
			.join('.') || 'request'
	);
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OctopusDeployContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			if (issue?.code === 'custom' && issue.message.startsWith('Use '))
				throw new Error(issue.message);
			const path = inputPath(inputs[id], issue?.path ?? []);
			throw new Error('Invalid ' + id + ' input at ' + path);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success && id === 'users.current')
			throw new Error(
				'Unexpected connection check response. Paste only the server address.',
			);
		if (!output.success)
			throw new Error(
				'Invalid or empty OctopusDeploy ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	users: {
		current: operation('users.current'),
		list: operation('users.list'),
		get: operation('users.get'),
		createInvitation: operation('users.createInvitation'),
		getInvitation: operation('users.getInvitation'),
		getTeamMembershipByUserId: operation('users.getTeamMembershipByUserId'),
		getPermissions: operation('users.getPermissions'),
	},
	actionTemplates: {
		list: operation('actionTemplates.list'),
		get: operation('actionTemplates.get'),
		create: operation('actionTemplates.create'),
		getAllActionTemplates: operation('actionTemplates.getAllActionTemplates'),
		getCategories: operation('actionTemplates.getCategories'),
		search: operation('actionTemplates.search'),
		update: operation('actionTemplates.update'),
		delete: operation('actionTemplates.delete'),
		updateActions: operation('actionTemplates.updateActions'),
		getLogo: operation('actionTemplates.getLogo'),
		updateLogo: operation('actionTemplates.updateLogo'),
		getUsages: operation('actionTemplates.getUsages'),
		getAllActionTemplateVersions: operation(
			'actionTemplates.getAllActionTemplateVersions',
		),
	},
	artifacts: {
		list: operation('artifacts.list'),
		get: operation('artifacts.get'),
		create: operation('artifacts.create'),
		update: operation('artifacts.update'),
		delete: operation('artifacts.delete'),
		getContent: operation('artifacts.getContent'),
		updateContent: operation('artifacts.updateContent'),
	},
	certificates: {
		list: operation('certificates.list'),
		get: operation('certificates.get'),
		create: operation('certificates.create'),
		getAllCertificates: operation('certificates.getAllCertificates'),
		createSelfSignedCertificate: operation(
			'certificates.createSelfSignedCertificate',
		),
		getV: operation('certificates.getV'),
		update: operation('certificates.update'),
		delete: operation('certificates.delete'),
		archiveCertificate: operation('certificates.archiveCertificate'),
		export: operation('certificates.export'),
		replace: operation('certificates.replace'),
		unarchiveCertificate: operation('certificates.unarchiveCertificate'),
		getUsages: operation('certificates.getUsages'),
	},
	deploymentprocesses: {
		list: operation('deploymentprocesses.list'),
		get: operation('deploymentprocesses.get'),
		getReleaseSnapshotTemplate: operation(
			'deploymentprocesses.getReleaseSnapshotTemplate',
		),
	},
	deployments: {
		list: operation('deployments.list'),
		get: operation('deployments.get'),
		create: operation('deployments.create'),
		createFreezeOverride: operation('deployments.createFreezeOverride'),
		delete: operation('deployments.delete'),
	},
	machines: {
		list: operation('machines.list'),
		get: operation('machines.get'),
		createDeploymentTarget: operation('machines.createDeploymentTarget'),
		getAllDeploymentTargets: operation('machines.getAllDeploymentTargets'),
		getDeploymentTargetsSummary: operation(
			'machines.getDeploymentTargetsSummary',
		),
		getDeploymentTargetsV: operation('machines.getDeploymentTargetsV'),
		deleteDeploymentTarget: operation('machines.deleteDeploymentTarget'),
		getLatestDeploymentPerProjectForDeploymentTarget: operation(
			'machines.getLatestDeploymentPerProjectForDeploymentTarget',
		),
		getTasksForDeploymentTarget: operation(
			'machines.getTasksForDeploymentTarget',
		),
		updateDeploymentTarget: operation('machines.updateDeploymentTarget'),
		getVariablesScopedToSingleDeploymentTarget: operation(
			'machines.getVariablesScopedToSingleDeploymentTarget',
		),
		getConnection: operation('machines.getConnection'),
	},
	environments: {
		list: operation('environments.list'),
		get: operation('environments.get'),
		create: operation('environments.create'),
		getAllEnvironments: operation('environments.getAllEnvironments'),
		sortEnvironments: operation('environments.sortEnvironments'),
		getSummary: operation('environments.getSummary'),
		getSummaryV: operation('environments.getSummaryV'),
		getV: operation('environments.getV'),
		update: operation('environments.update'),
		getMetadata: operation('environments.getMetadata'),
		getVariablesScopedToSingleEnvironment: operation(
			'environments.getVariablesScopedToSingleEnvironment',
		),
		deleteDeploymentEnvironment: operation(
			'environments.deleteDeploymentEnvironment',
		),
		getMachines: operation('environments.getMachines'),
		getDeploymentEnvironmentV: operation(
			'environments.getDeploymentEnvironmentV',
		),
	},
	feeds: {
		list: operation('feeds.list'),
		get: operation('feeds.get'),
		create: operation('feeds.create'),
		getAllFeeds: operation('feeds.getAllFeeds'),
		getStats: operation('feeds.getStats'),
		update: operation('feeds.update'),
		delete: operation('feeds.delete'),
		getPackages: operation('feeds.getPackages'),
	},
	interruptions: {
		list: operation('interruptions.list'),
		get: operation('interruptions.get'),
		getResponsibleUser: operation('interruptions.getResponsibleUser'),
		takeResponsibility: operation('interruptions.takeResponsibility'),
		submitInterruption: operation('interruptions.submitInterruption'),
	},
	libraryVariableSets: {
		list: operation('libraryVariableSets.list'),
		get: operation('libraryVariableSets.get'),
		create: operation('libraryVariableSets.create'),
		getAllLibraryVariableSets: operation(
			'libraryVariableSets.getAllLibraryVariableSets',
		),
		update: operation('libraryVariableSets.update'),
		delete: operation('libraryVariableSets.delete'),
		getUsage: operation('libraryVariableSets.getUsage'),
	},
	lifecycles: {
		list: operation('lifecycles.list'),
		get: operation('lifecycles.get'),
		create: operation('lifecycles.create'),
		getAllLifecycles: operation('lifecycles.getAllLifecycles'),
		getPreviews: operation('lifecycles.getPreviews'),
		update: operation('lifecycles.update'),
		delete: operation('lifecycles.delete'),
		getPreview: operation('lifecycles.getPreview'),
		getProjectsByLifecycle: operation('lifecycles.getProjectsByLifecycle'),
	},
	machinePolicies: {
		list: operation('machinePolicies.list'),
		get: operation('machinePolicies.get'),
		create: operation('machinePolicies.create'),
		getAllMachinePolicies: operation('machinePolicies.getAllMachinePolicies'),
		getTemplate: operation('machinePolicies.getTemplate'),
		update: operation('machinePolicies.update'),
		delete: operation('machinePolicies.delete'),
		getMachines: operation('machinePolicies.getMachines'),
		getWorkers: operation('machinePolicies.getWorkers'),
	},
	packages: {
		list: operation('packages.list'),
		get: operation('packages.get'),
		bulkDeletePackages: operation('packages.bulkDeletePackages'),
		listNotes: operation('packages.listNotes'),
		delete: operation('packages.delete'),
	},
	projectGroups: {
		list: operation('projectGroups.list'),
		get: operation('projectGroups.get'),
		create: operation('projectGroups.create'),
		getAllProjectGroups: operation('projectGroups.getAllProjectGroups'),
		update: operation('projectGroups.update'),
		delete: operation('projectGroups.delete'),
		getProjects: operation('projectGroups.getProjects'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		getChannels: operation('projects.getChannels'),
		createChannel: operation('projects.createChannel'),
		getDeploymentProcess: operation('projects.getDeploymentProcess'),
		updateDeploymentProcess: operation('projects.updateDeploymentProcess'),
		getDeploymentSettings: operation('projects.getDeploymentSettings'),
		updateDeploymentSettings: operation('projects.updateDeploymentSettings'),
		getEnvironments: operation('projects.getEnvironments'),
		getProgression: operation('projects.getProgression'),
		create: operation('projects.create'),
		getAllProjects: operation('projects.getAllProjects'),
		getLogo: operation('projects.getLogo'),
		update: operation('projects.update'),
		delete: operation('projects.delete'),
		updateLogo: operation('projects.updateLogo'),
		getSettingsMetadata: operation('projects.getSettingsMetadata'),
		getSummary: operation('projects.getSummary'),
		getByIdOrSlug: operation('projects.getByIdOrSlug'),
		getTriggers: operation('projects.getTriggers'),
		createTrigger: operation('projects.createTrigger'),
		getReleases: operation('projects.getReleases'),
		getRunbookProcessesWithProjectId: operation(
			'projects.getRunbookProcessesWithProjectId',
		),
		getRunbookRuns: operation('projects.getRunbookRuns'),
		createRunbookRun: operation('projects.createRunbookRun'),
		getRunbooks: operation('projects.getRunbooks'),
		createOrCloneRunbook: operation('projects.createOrCloneRunbook'),
		getRunbookSnapshots: operation('projects.getRunbookSnapshots'),
		createRunbookSnapshot: operation('projects.createRunbookSnapshot'),
		getVariableSet: operation('projects.getVariableSet'),
		updateVariableSet: operation('projects.updateVariableSet'),
		createDeploymentChannel: operation('projects.createDeploymentChannel'),
		createWithDeploymentSettings: operation(
			'projects.createWithDeploymentSettings',
		),
		publishRunbookSnapshot: operation('projects.publishRunbookSnapshot'),
	},
	projectTriggers: {
		list: operation('projectTriggers.list'),
		get: operation('projectTriggers.get'),
	},
	releases: {
		list: operation('releases.list'),
		get: operation('releases.get'),
		create: operation('releases.create'),
		update: operation('releases.update'),
		delete: operation('releases.delete'),
		getDefects: operation('releases.getDefects'),
		createDefect: operation('releases.createDefect'),
		getDeployments: operation('releases.getDeployments'),
		getMissingPackages: operation('releases.getMissingPackages'),
		getProgression: operation('releases.getProgression'),
		updateNotes: operation('releases.updateNotes'),
		updateVariablesSnapshot: operation('releases.updateVariablesSnapshot'),
		resolveDefect: operation('releases.resolveDefect'),
	},
	runbookRuns: {
		list: operation('runbookRuns.list'),
		get: operation('runbookRuns.get'),
	},
	runbooks: {
		list: operation('runbooks.list'),
		get: operation('runbooks.get'),
		getAllRunbooks: operation('runbooks.getAllRunbooks'),
	},
	runbookSnapshots: {
		list: operation('runbookSnapshots.list'),
		get: operation('runbookSnapshots.get'),
		getRunbookRuns: operation('runbookSnapshots.getRunbookRuns'),
	},
	spaces: {
		list: operation('spaces.list'),
		get: operation('spaces.get'),
		search: operation('spaces.search'),
		updateIcon: operation('spaces.updateIcon'),
	},
	tagSets: {
		list: operation('tagSets.list'),
		get: operation('tagSets.get'),
		create: operation('tagSets.create'),
		getAllTagSets: operation('tagSets.getAllTagSets'),
		sortTagSets: operation('tagSets.sortTagSets'),
		update: operation('tagSets.update'),
		delete: operation('tagSets.delete'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		createServerTask: operation('tasks.createServerTask'),
		rerunServerTask: operation('tasks.rerunServerTask'),
		listServerTaskTypes: operation('tasks.listServerTaskTypes'),
		abandonServerTask: operation('tasks.abandonServerTask'),
		cancelServerTask: operation('tasks.cancelServerTask'),
		getServerTaskDetails: operation('tasks.getServerTaskDetails'),
		prioritizeServerTask: operation('tasks.prioritizeServerTask'),
		getServerTaskQueuedBehind: operation('tasks.getServerTaskQueuedBehind'),
		updateServerTaskState: operation('tasks.updateServerTaskState'),
	},
	teams: {
		list: operation('teams.list'),
		get: operation('teams.get'),
		getMembershipPreview: operation('teams.getMembershipPreview'),
		create: operation('teams.create'),
		getAllTeams: operation('teams.getAllTeams'),
		update: operation('teams.update'),
		delete: operation('teams.delete'),
		getScopedUserRoles: operation('teams.getScopedUserRoles'),
	},
	tenants: {
		list: operation('tenants.list'),
		get: operation('tenants.get'),
		create: operation('tenants.create'),
		getAllTenants: operation('tenants.getAllTenants'),
		getStatus: operation('tenants.getStatus'),
		testTenantTag: operation('tenants.testTenantTag'),
		getMissingVariables: operation('tenants.getMissingVariables'),
		update: operation('tenants.update'),
		delete: operation('tenants.delete'),
		getLogo: operation('tenants.getLogo'),
		updateLogo: operation('tenants.updateLogo'),
		getVariables: operation('tenants.getVariables'),
		updateVariables: operation('tenants.updateVariables'),
		getCommonVariables: operation('tenants.getCommonVariables'),
		updateCommonVariables: operation('tenants.updateCommonVariables'),
		getProjectVariables: operation('tenants.getProjectVariables'),
		updateProjectVariables: operation('tenants.updateProjectVariables'),
	},
	workerPools: {
		list: operation('workerPools.list'),
		get: operation('workerPools.get'),
		create: operation('workerPools.create'),
		getAllWorkerPools: operation('workerPools.getAllWorkerPools'),
		getDynamicWorkerTypes: operation('workerPools.getDynamicWorkerTypes'),
		sortWorkerPools: operation('workerPools.sortWorkerPools'),
		getSummary: operation('workerPools.getSummary'),
		getSupportedTypes: operation('workerPools.getSupportedTypes'),
		update: operation('workerPools.update'),
		delete: operation('workerPools.delete'),
		getWorkersByWorkerPool: operation('workerPools.getWorkersByWorkerPool'),
	},
	workers: {
		list: operation('workers.list'),
		get: operation('workers.get'),
		create: operation('workers.create'),
		getAllWorkers: operation('workers.getAllWorkers'),
		getV: operation('workers.getV'),
		update: operation('workers.update'),
		delete: operation('workers.delete'),
		getConnectionStatus: operation('workers.getConnectionStatus'),
	},
	accounts: {
		get: operation('accounts.get'),
		create: operation('accounts.create'),
		getAllAccounts: operation('accounts.getAllAccounts'),
		update: operation('accounts.update'),
		getById: operation('accounts.getById'),
		delete: operation('accounts.delete'),
		getCertificate: operation('accounts.getCertificate'),
		getAzureResourceGroupsList: operation(
			'accounts.getAzureResourceGroupsList',
		),
		getAzureStorageAccountsList: operation(
			'accounts.getAzureStorageAccountsList',
		),
		getUsage: operation('accounts.getUsage'),
		getAzureWebSitesList: operation('accounts.getAzureWebSitesList'),
	},
	approvalRules: {
		list: operation('approvalRules.list'),
		create: operation('approvalRules.create'),
		get: operation('approvalRules.get'),
		update: operation('approvalRules.update'),
		delete: operation('approvalRules.delete'),
	},
	servertaskapprovals: {
		listApprovals: operation('servertaskapprovals.listApprovals'),
		createApproval: operation('servertaskapprovals.createApproval'),
	},
	buildInformation: {
		getAllBuildInformation: operation(
			'buildInformation.getAllBuildInformation',
		),
		create: operation('buildInformation.create'),
		bulkDeleteBuildInformation: operation(
			'buildInformation.bulkDeleteBuildInformation',
		),
		get: operation('buildInformation.get'),
		delete: operation('buildInformation.delete'),
		overwrite: operation('buildInformation.overwrite'),
	},
	channels: {
		getAllChannels: operation('channels.getAllChannels'),
		testChannelVersionRules: operation('channels.testChannelVersionRules'),
	},
	dashboard: {
		get: operation('dashboard.get'),
		getDynamicDashboard: operation('dashboard.getDynamicDashboard'),
	},
	dashboardConfiguration: {
		get: operation('dashboardConfiguration.get'),
		update: operation('dashboardConfiguration.update'),
	},
	deploymenttargettags: {
		getDeploymentTargetTags: operation(
			'deploymenttargettags.getDeploymentTargetTags',
		),
		createDeploymentTargetTag: operation(
			'deploymenttargettags.createDeploymentTargetTag',
		),
		deleteDeploymentTargetTag: operation(
			'deploymenttargettags.deleteDeploymentTargetTag',
		),
	},
	deploymentTargetTags: {
		getByTag: operation('deploymentTargetTags.getByTag'),
	},
	events: {
		get: operation('events.get'),
		getAgents: operation('events.getAgents'),
		getCategories: operation('events.getCategories'),
		getDocumentTypes: operation('events.getDocumentTypes'),
		getGroups: operation('events.getGroups'),
		getById: operation('events.getById'),
	},
	github: {
		getGitHubAppConnections: operation('github.getGitHubAppConnections'),
		createGitHubAppConnection: operation('github.createGitHubAppConnection'),
		getGitHubAppConnection: operation('github.getGitHubAppConnection'),
		updateGitHubAppConnection: operation('github.updateGitHubAppConnection'),
		deleteGitHubAppConnection: operation('github.deleteGitHubAppConnection'),
		getGitHubAppInstallationsForUser: operation(
			'github.getGitHubAppInstallationsForUser',
		),
	},
	insights: {
		getReports: operation('insights.getReports'),
		createReport: operation('insights.createReport'),
		getReport: operation('insights.getReport'),
		updateReport: operation('insights.updateReport'),
		deleteReport: operation('insights.deleteReport'),
	},
	machineroles: {
		getAllMachineRoles: operation('machineroles.getAllMachineRoles'),
	},
	nuget: { uploadNugetPackage: operation('nuget.uploadNugetPackage') },
	observability: {
		registerKubernetesMonitor: operation(
			'observability.registerKubernetesMonitor',
		),
		getKubernetesMonitor: operation('observability.getKubernetesMonitor'),
		deleteKubernetesMonitor: operation('observability.deleteKubernetesMonitor'),
	},
	parentEnvironments: {
		create: operation('parentEnvironments.create'),
		update: operation('parentEnvironments.update'),
		get: operation('parentEnvironments.get'),
		delete: operation('parentEnvironments.delete'),
	},
	processtemplates: {
		getProcessTemplateByVersionMask: operation(
			'processtemplates.getProcessTemplateByVersionMask',
		),
	},
	progression: {
		getRunbookProgressionTaskRuns: operation(
			'progression.getRunbookProgressionTaskRuns',
		),
		getRunbookProgression: operation('progression.getRunbookProgression'),
	},
	proxies: {
		get: operation('proxies.get'),
		create: operation('proxies.create'),
		getAllProxies: operation('proxies.getAllProxies'),
		getById: operation('proxies.getById'),
		update: operation('proxies.update'),
		delete: operation('proxies.delete'),
	},
	reporting: {
		getDeploymentsXmlReport: operation('reporting.getDeploymentsXmlReport'),
	},
	retentionPolicies: {
		getDefaultRetentionPolicyByType: operation(
			'retentionPolicies.getDefaultRetentionPolicyByType',
		),
		updateDefaultRetentionPolicy: operation(
			'retentionPolicies.updateDefaultRetentionPolicy',
		),
	},
	runbookProcesses: {
		get: operation('runbookProcesses.get'),
		getRunbookProcess: operation('runbookProcesses.getRunbookProcess'),
	},
	runbookruns: { deleteRunbookRun: operation('runbookruns.deleteRunbookRun') },
	scopedUserRoles: {
		get: operation('scopedUserRoles.get'),
		create: operation('scopedUserRoles.create'),
		getById: operation('scopedUserRoles.getById'),
		update: operation('scopedUserRoles.update'),
		delete: operation('scopedUserRoles.delete'),
	},
	subscriptions: {
		get: operation('subscriptions.get'),
		create: operation('subscriptions.create'),
		getAllSubscriptions: operation('subscriptions.getAllSubscriptions'),
		getById: operation('subscriptions.getById'),
		update: operation('subscriptions.update'),
		delete: operation('subscriptions.delete'),
	},
	tenantvariables: {
		getAllTenantVariables: operation('tenantvariables.getAllTenantVariables'),
	},
	variables: {
		getAllVariables: operation('variables.getAllVariables'),
		getNames: operation('variables.getNames'),
		getSetPreview: operation('variables.getSetPreview'),
		getSet: operation('variables.getSet'),
		updateSet: operation('variables.updateSet'),
	},
	workertaskleases: {
		getWorkerTaskLeases: operation('workertaskleases.getWorkerTaskLeases'),
	},
	serverStatus: {
		get: operation('serverStatus.get'),
		getServerDocumentCounts: operation('serverStatus.getServerDocumentCounts'),
		triggerGarbageCollection: operation(
			'serverStatus.triggerGarbageCollection',
		),
		getHealth: operation('serverStatus.getHealth'),
	},
};
