import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { TeamCityContext } from '../index';
import { routes } from './routes';
import {
	teamcityEndpointInputSchemas as inputs,
	teamcityEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<TeamCityContext, Input<K>, Output<K>> {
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
		if (!output.success && id === 'account.current')
			throw new Error(
				'Unexpected connection check response. Paste only the server address.',
			);
		if (!output.success)
			throw new Error(
				'Invalid or empty TeamCity ' +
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
	account: { current: operation('account.current') },
	agentPools: {
		list: operation('agentPools.list'),
		get: operation('agentPools.get'),
		agents: operation('agentPools.agents'),
		projects: operation('agentPools.projects'),
		create: operation('agentPools.create'),
		delete: operation('agentPools.delete'),
		addAgent: operation('agentPools.addAgent'),
		addProject: operation('agentPools.addProject'),
		setProjects: operation('agentPools.setProjects'),
		deleteAllProjects: operation('agentPools.deleteAllProjects'),
		deleteProject: operation('agentPools.deleteProject'),
		setField: operation('agentPools.setField'),
	},
	agentTypes: { get: operation('agentTypes.get') },
	agents: {
		list: operation('agents.list'),
		get: operation('agents.get'),
		compatibleBuildTypes: operation('agents.compatibleBuildTypes'),
		pool: operation('agents.pool'),
		delete: operation('agents.delete'),
		getAuthorizedInfo: operation('agents.getAuthorizedInfo'),
		setAuthorizedInfo: operation('agents.setAuthorizedInfo'),
		getBuildConfigurationRunPolicy: operation(
			'agents.getBuildConfigurationRunPolicy',
		),
		setBuildConfigurationRunPolicy: operation(
			'agents.setBuildConfigurationRunPolicy',
		),
		getEnabledInfo: operation('agents.getEnabledInfo'),
		setEnabledInfo: operation('agents.setEnabledInfo'),
		getIncompatibleBuildTypes: operation('agents.getIncompatibleBuildTypes'),
		setPool: operation('agents.setPool'),
		setField: operation('agents.setField'),
	},
	buildQueue: {
		list: operation('buildQueue.list'),
		get: operation('buildQueue.get'),
		compatibleAgents: operation('buildQueue.compatibleAgents'),
		add: operation('buildQueue.add'),
		deleteAllQueuedBuilds: operation('buildQueue.deleteAllQueuedBuilds'),
		setQueuedBuildsOrder: operation('buildQueue.setQueuedBuildsOrder'),
		getQueuedBuildPosition: operation('buildQueue.getQueuedBuildPosition'),
		setQueuedBuildPosition: operation('buildQueue.setQueuedBuildPosition'),
		updateStatus: operation('buildQueue.updateStatus'),
		getApprovalInfo: operation('buildQueue.getApprovalInfo'),
		approveQueuedBuild: operation('buildQueue.approveQueuedBuild'),
		getQueuedBuildTags: operation('buildQueue.getQueuedBuildTags'),
		addTagsToBuild: operation('buildQueue.addTagsToBuild'),
		cancelQueuedBuild: operation('buildQueue.cancelQueuedBuild'),
		deleteQueuedBuild: operation('buildQueue.deleteQueuedBuild'),
		getCompatibilitiesForQueuedBuild: operation(
			'buildQueue.getCompatibilitiesForQueuedBuild',
		),
	},
	buildTypes: {
		list: operation('buildTypes.list'),
		get: operation('buildTypes.get'),
		builds: operation('buildTypes.builds'),
		investigations: operation('buildTypes.investigations'),
		templates: operation('buildTypes.templates'),
		create: operation('buildTypes.create'),
		delete: operation('buildTypes.delete'),
		getAllAgentRequirements: operation('buildTypes.getAllAgentRequirements'),
		addAgentRequirement: operation('buildTypes.addAgentRequirement'),
		replaceAllAgentRequirements: operation(
			'buildTypes.replaceAllAgentRequirements',
		),
		getAgentRequirement: operation('buildTypes.getAgentRequirement'),
		replaceAgentRequirement: operation('buildTypes.replaceAgentRequirement'),
		deleteAgentRequirement: operation('buildTypes.deleteAgentRequirement'),
		getAgentRequirementParameter: operation(
			'buildTypes.getAgentRequirementParameter',
		),
		setAgentRequirementParameter: operation(
			'buildTypes.setAgentRequirementParameter',
		),
		getAliases: operation('buildTypes.getAliases'),
		getAllArtifactDependencies: operation(
			'buildTypes.getAllArtifactDependencies',
		),
		addArtifactDependency: operation('buildTypes.addArtifactDependency'),
		replaceAllArtifactDependencies: operation(
			'buildTypes.replaceAllArtifactDependencies',
		),
		getArtifactDependency: operation('buildTypes.getArtifactDependency'),
		replaceArtifactDependency: operation(
			'buildTypes.replaceArtifactDependency',
		),
		deleteArtifactDependency: operation('buildTypes.deleteArtifactDependency'),
		getArtifactDependencyParameter: operation(
			'buildTypes.getArtifactDependencyParameter',
		),
		setArtifactDependencyParameter: operation(
			'buildTypes.setArtifactDependencyParameter',
		),
		getAllBranches: operation('buildTypes.getAllBranches'),
		getBuildTags: operation('buildTypes.getBuildTags'),
		getAllBuildFeatures: operation('buildTypes.getAllBuildFeatures'),
		addBuildFeature: operation('buildTypes.addBuildFeature'),
		replaceAllBuildFeatures: operation('buildTypes.replaceAllBuildFeatures'),
		getBuildFeature: operation('buildTypes.getBuildFeature'),
		replaceBuildFeature: operation('buildTypes.replaceBuildFeature'),
		deleteFeature: operation('buildTypes.deleteFeature'),
		getAllBuildFeatureParameters: operation(
			'buildTypes.getAllBuildFeatureParameters',
		),
		replaceBuildFeatureParameters: operation(
			'buildTypes.replaceBuildFeatureParameters',
		),
		addParameterToBuildFeature: operation(
			'buildTypes.addParameterToBuildFeature',
		),
		getBuildFeatureSetting: operation('buildTypes.getBuildFeatureSetting'),
		setBuildFeatureParameter: operation('buildTypes.setBuildFeatureParameter'),
		move: operation('buildTypes.move'),
		getOutputParameters: operation('buildTypes.getOutputParameters'),
		createOutputParameter: operation('buildTypes.createOutputParameter'),
		updateOutputParameters: operation('buildTypes.updateOutputParameters'),
		deleteOutputParameters: operation('buildTypes.deleteOutputParameters'),
		getOutputParameter: operation('buildTypes.getOutputParameter'),
		updateOutputParameter: operation('buildTypes.updateOutputParameter'),
		deleteOutputParameter: operation('buildTypes.deleteOutputParameter'),
		getOutputParameterValue: operation('buildTypes.getOutputParameterValue'),
		updateOutputParameterValue: operation(
			'buildTypes.updateOutputParameterValue',
		),
		getBuildParameters: operation('buildTypes.getBuildParameters'),
		createBuildParameter: operation('buildTypes.createBuildParameter'),
		updateBuildParameters: operation('buildTypes.updateBuildParameters'),
		deleteBuildParameters: operation('buildTypes.deleteBuildParameters'),
		updateBuildParameter: operation('buildTypes.updateBuildParameter'),
		deleteBuildParameter: operation('buildTypes.deleteBuildParameter'),
		getBuildParameterType: operation('buildTypes.getBuildParameterType'),
		updateBuildParameterType: operation('buildTypes.updateBuildParameterType'),
		getBuildParameterSpecification: operation(
			'buildTypes.getBuildParameterSpecification',
		),
		updateBuildParameterSpecification: operation(
			'buildTypes.updateBuildParameterSpecification',
		),
		getSettingsFile: operation('buildTypes.getSettingsFile'),
		getAllSnapshotDependencies: operation(
			'buildTypes.getAllSnapshotDependencies',
		),
		addSnapshotDependency: operation('buildTypes.addSnapshotDependency'),
		replaceAllSnapshotDependencies: operation(
			'buildTypes.replaceAllSnapshotDependencies',
		),
		getSnapshotDependency: operation('buildTypes.getSnapshotDependency'),
		replaceSnapshotDependency: operation(
			'buildTypes.replaceSnapshotDependency',
		),
		deleteSnapshotDependency: operation('buildTypes.deleteSnapshotDependency'),
		getAllBuildSteps: operation('buildTypes.getAllBuildSteps'),
		addBuildStep: operation('buildTypes.addBuildStep'),
		replaceAllBuildSteps: operation('buildTypes.replaceAllBuildSteps'),
		getBuildStep: operation('buildTypes.getBuildStep'),
		replaceBuildStep: operation('buildTypes.replaceBuildStep'),
		deleteBuildStep: operation('buildTypes.deleteBuildStep'),
		getAllBuildStepParameters: operation(
			'buildTypes.getAllBuildStepParameters',
		),
		deleteBuildStepParameters: operation(
			'buildTypes.deleteBuildStepParameters',
		),
		addParameterToBuildStep: operation('buildTypes.addParameterToBuildStep'),
		getBuildStepSetting: operation('buildTypes.getBuildStepSetting'),
		setBuildStepParameter: operation('buildTypes.setBuildStepParameter'),
		addBuildTemplate: operation('buildTypes.addBuildTemplate'),
		setTemplates: operation('buildTypes.setTemplates'),
		removeAllTemplates: operation('buildTypes.removeAllTemplates'),
		getBuildTemplate: operation('buildTypes.getBuildTemplate'),
		removeTemplate: operation('buildTypes.removeTemplate'),
		getAllTriggers: operation('buildTypes.getAllTriggers'),
		addTrigger: operation('buildTypes.addTrigger'),
		replaceAllTriggers: operation('buildTypes.replaceAllTriggers'),
		getTrigger: operation('buildTypes.getTrigger'),
		replaceTrigger: operation('buildTypes.replaceTrigger'),
		deleteTrigger: operation('buildTypes.deleteTrigger'),
		getTriggerParameter: operation('buildTypes.getTriggerParameter'),
		setTriggerParameter: operation('buildTypes.setTriggerParameter'),
		getAllVcsRoots: operation('buildTypes.getAllVcsRoots'),
		addVcsRoot: operation('buildTypes.addVcsRoot'),
		replaceAllVcsRoots: operation('buildTypes.replaceAllVcsRoots'),
		getVcsRoot: operation('buildTypes.getVcsRoot'),
		updateVcsRoot: operation('buildTypes.updateVcsRoot'),
		deleteVcsRoot: operation('buildTypes.deleteVcsRoot'),
		getVcsRootCheckoutRules: operation('buildTypes.getVcsRootCheckoutRules'),
		updateVcsRootCheckoutRules: operation(
			'buildTypes.updateVcsRootCheckoutRules',
		),
		getFilesList: operation('buildTypes.getFilesList'),
		getVcsRootInstances: operation('buildTypes.getVcsRootInstances'),
		setField: operation('buildTypes.setField'),
		createWithAutomation: operation('buildTypes.createWithAutomation'),
	},
	builds: {
		list: operation('builds.list'),
		get: operation('builds.get'),
		cancel: operation('builds.cancel'),
		getAggregatedBuildStatus: operation('builds.getAggregatedBuildStatus'),
		getAggregatedBuildStatusIcon: operation(
			'builds.getAggregatedBuildStatusIcon',
		),
		getMultipleBuilds: operation('builds.getMultipleBuilds'),
		cancelMultiple: operation('builds.cancelMultiple'),
		deleteMultipleBuilds: operation('builds.deleteMultipleBuilds'),
		setMultipleBuildComments: operation('builds.setMultipleBuildComments'),
		deleteMultipleBuildComments: operation(
			'builds.deleteMultipleBuildComments',
		),
		pinMultipleBuilds: operation('builds.pinMultipleBuilds'),
		addTagsToMultipleBuilds: operation('builds.addTagsToMultipleBuilds'),
		removeMultipleBuildTags: operation('builds.removeMultipleBuildTags'),
		delete: operation('builds.delete'),
		getArtifactDependencyChanges: operation(
			'builds.getArtifactDependencyChanges',
		),
		getFilesList: operation('builds.getFilesList'),
		getZippedFile: operation('builds.getZippedFile'),
		downloadFile: operation('builds.downloadFile'),
		getFileMetadata: operation('builds.getFileMetadata'),
		getFilesListForSubpath: operation('builds.getFilesListForSubpath'),
		getArtifactsDirectory: operation('builds.getArtifactsDirectory'),
		resetBuildFinishProperties: operation('builds.resetBuildFinishProperties'),
		getCanceledInfo: operation('builds.getCanceledInfo'),
		setComment: operation('builds.setComment'),
		deleteComment: operation('builds.deleteComment'),
		setFinishedTime: operation('builds.setFinishedTime'),
		getFinishDate: operation('builds.getFinishDate'),
		setFinishDate: operation('builds.setFinishDate'),
		addLogMessage: operation('builds.addLogMessage'),
		getNumber: operation('builds.getNumber'),
		setNumber: operation('builds.setNumber'),
		getOutputParameters: operation('builds.getOutputParameters'),
		getOutputParametersByPropertyName: operation(
			'builds.getOutputParametersByPropertyName',
		),
		getPinInfo: operation('builds.getPinInfo'),
		setPinInfo: operation('builds.setPinInfo'),
		getProblems: operation('builds.getProblems'),
		addProblem: operation('builds.addProblem'),
		getRelatedIssues: operation('builds.getRelatedIssues'),
		getResolved: operation('builds.getResolved'),
		getActualParameters: operation('builds.getActualParameters'),
		markBuildAsRunning: operation('builds.markBuildAsRunning'),
		getSourceFile: operation('builds.getSourceFile'),
		getStatisticValues: operation('builds.getStatisticValues'),
		getStatisticValue: operation('builds.getStatisticValue'),
		getStatus: operation('builds.getStatus'),
		setStatus: operation('builds.setStatus'),
		getStatusIcon: operation('builds.getStatusIcon'),
		getStatusText: operation('builds.getStatusText'),
		setStatusText: operation('builds.setStatusText'),
		getTags: operation('builds.getTags'),
		addTags: operation('builds.addTags'),
		setTags: operation('builds.setTags'),
		getTestOccurrences: operation('builds.getTestOccurrences'),
		getVcsLabels: operation('builds.getVcsLabels'),
		addVcsLabel: operation('builds.addVcsLabel'),
		downloadLog: operation('builds.downloadLog'),
	},
	changes: {
		list: operation('changes.list'),
		get: operation('changes.get'),
		getAttributes: operation('changes.getAttributes'),
		getDuplicates: operation('changes.getDuplicates'),
		getFirstBuilds: operation('changes.getFirstBuilds'),
		getIssue: operation('changes.getIssue'),
		getParentChanges: operation('changes.getParentChanges'),
		getParentRevisions: operation('changes.getParentRevisions'),
		getVcsRoot: operation('changes.getVcsRoot'),
	},
	investigations: {
		list: operation('investigations.list'),
		get: operation('investigations.get'),
		add: operation('investigations.add'),
		addMultipleInvestigations: operation(
			'investigations.addMultipleInvestigations',
		),
		replace: operation('investigations.replace'),
		delete: operation('investigations.delete'),
	},
	mutes: {
		list: operation('mutes.list'),
		get: operation('mutes.get'),
		add: operation('mutes.add'),
		addBatch: operation('mutes.addBatch'),
		removeBatch: operation('mutes.removeBatch'),
		remove: operation('mutes.remove'),
	},
	problemOccurrences: {
		list: operation('problemOccurrences.list'),
		get: operation('problemOccurrences.get'),
	},
	problems: {
		list: operation('problems.list'),
		get: operation('problems.get'),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		parentProject: operation('projects.parentProject'),
		templates: operation('projects.templates'),
		add: operation('projects.add'),
		getVersionedSettingsProjectsToLoad: operation(
			'projects.getVersionedSettingsProjectsToLoad',
		),
		checkForVersionedSettingsChanges: operation(
			'projects.checkForVersionedSettingsChanges',
		),
		commitCurrentSettings: operation('projects.commitCurrentSettings'),
		getVersionedSettingsConfig: operation(
			'projects.getVersionedSettingsConfig',
		),
		setVersionedSettingsConfig: operation(
			'projects.setVersionedSettingsConfig',
		),
		getEffectiveVersionedSettingsConfig: operation(
			'projects.getEffectiveVersionedSettingsConfig',
		),
		setVersionedSettingsConfigParameter: operation(
			'projects.setVersionedSettingsConfigParameter',
		),
		deleteVersionedSettingsConfigParameter: operation(
			'projects.deleteVersionedSettingsConfigParameter',
		),
		getVersionedSettingsContextParameters: operation(
			'projects.getVersionedSettingsContextParameters',
		),
		setVersionedSettingsContextParameters: operation(
			'projects.setVersionedSettingsContextParameters',
		),
		loadSettingsFromVcs: operation('projects.loadSettingsFromVcs'),
		getVersionedSettingsStatus: operation(
			'projects.getVersionedSettingsStatus',
		),
		delete: operation('projects.delete'),
		getAgentPoolsProject: operation('projects.getAgentPoolsProject'),
		addAgentPoolsProject: operation('projects.addAgentPoolsProject'),
		setAgentPoolsProject: operation('projects.setAgentPoolsProject'),
		removeFromAgentPool: operation('projects.removeFromAgentPool'),
		getAllBranches: operation('projects.getAllBranches'),
		addBuildType: operation('projects.addBuildType'),
		getDefaultTemplate: operation('projects.getDefaultTemplate'),
		setDefaultTemplate: operation('projects.setDefaultTemplate'),
		removeDefaultTemplate: operation('projects.removeDefaultTemplate'),
		getDefaultValueSets: operation('projects.getDefaultValueSets'),
		getDeploymentDashboardsInProject: operation(
			'projects.getDeploymentDashboardsInProject',
		),
		getDeploymentDashboardInProject: operation(
			'projects.getDeploymentDashboardInProject',
		),
		getAllBuildTypesOrdered: operation('projects.getAllBuildTypesOrdered'),
		setBuildTypesOrder: operation('projects.setBuildTypesOrder'),
		getAllSubprojectsOrdered: operation('projects.getAllSubprojectsOrdered'),
		setSubprojectsOrder: operation('projects.setSubprojectsOrder'),
		getBuildParameters: operation('projects.getBuildParameters'),
		createBuildParameter: operation('projects.createBuildParameter'),
		updateBuildParameters: operation('projects.updateBuildParameters'),
		deleteBuildParameters: operation('projects.deleteBuildParameters'),
		updateBuildParameter: operation('projects.updateBuildParameter'),
		deleteBuildParameter: operation('projects.deleteBuildParameter'),
		getBuildParameterType: operation('projects.getBuildParameterType'),
		updateBuildParameterType: operation('projects.updateBuildParameterType'),
		getBuildParameterSpecification: operation(
			'projects.getBuildParameterSpecification',
		),
		updateBuildParameterSpecification: operation(
			'projects.updateBuildParameterSpecification',
		),
		setParentProject: operation('projects.setParentProject'),
		getFeatures: operation('projects.getFeatures'),
		addFeature: operation('projects.addFeature'),
		updateFeatures: operation('projects.updateFeatures'),
		getFeature: operation('projects.getFeature'),
		updateFeature: operation('projects.updateFeature'),
		deleteFeature: operation('projects.deleteFeature'),
		getSettingsFile: operation('projects.getSettingsFile'),
		addTemplate: operation('projects.addTemplate'),
		setField: operation('projects.setField'),
	},
	roles: {
		list: operation('roles.list'),
		get: operation('roles.get'),
		create: operation('roles.create'),
		delete: operation('roles.delete'),
		addIncludedRole: operation('roles.addIncludedRole'),
		removeIncludedRole: operation('roles.removeIncludedRole'),
		addPermission: operation('roles.addPermission'),
		removePermission: operation('roles.removePermission'),
	},
	server: {
		get: operation('server.get'),
		nodes: operation('server.nodes'),
		plugins: operation('server.plugins'),
		getRootEndpointsOfRoot: operation('server.getRootEndpointsOfRoot'),
		getBackupStatus: operation('server.getBackupStatus'),
		startBackup: operation('server.startBackup'),
		getCleanupSettings: operation('server.getCleanupSettings'),
		setCleanupSettings: operation('server.setCleanupSettings'),
		getLicensingData: operation('server.getLicensingData'),
		getAllMetrics: operation('server.getAllMetrics'),
		getNode: operation('server.getNode'),
		getDisabledResponsibilities: operation(
			'server.getDisabledResponsibilities',
		),
		getEffectiveResponsibilities: operation(
			'server.getEffectiveResponsibilities',
		),
		getEnabledResponsibilities: operation('server.getEnabledResponsibilities'),
		changeNodeResponsibility: operation('server.changeNodeResponsibility'),
	},
	testOccurrences: {
		list: operation('testOccurrences.list'),
		get: operation('testOccurrences.get'),
	},
	tests: { list: operation('tests.list'), get: operation('tests.get') },
	userGroups: {
		list: operation('userGroups.list'),
		get: operation('userGroups.get'),
		roles: operation('userGroups.roles'),
		addGroup: operation('userGroups.addGroup'),
		deleteGroup: operation('userGroups.deleteGroup'),
		getGroupParentGroups: operation('userGroups.getGroupParentGroups'),
		setGroupParentGroups: operation('userGroups.setGroupParentGroups'),
		getGroupProperties: operation('userGroups.getGroupProperties'),
		setGroupProperty: operation('userGroups.setGroupProperty'),
		removeGroupProperty: operation('userGroups.removeGroupProperty'),
		addRoleToGroup: operation('userGroups.addRoleToGroup'),
		setGroupRoles: operation('userGroups.setGroupRoles'),
		getGroupRoleAtScope: operation('userGroups.getGroupRoleAtScope'),
		addRoleAtScopeToGroup: operation('userGroups.addRoleAtScopeToGroup'),
		removeRoleAtScopeFromGroup: operation(
			'userGroups.removeRoleAtScopeFromGroup',
		),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		groups: operation('users.groups'),
		roles: operation('users.roles'),
		add: operation('users.add'),
		replace: operation('users.replace'),
		delete: operation('users.delete'),
		setGroups: operation('users.setGroups'),
		getGroup: operation('users.getGroup'),
		removeFromGroup: operation('users.removeFromGroup'),
		logoutUser: operation('users.logoutUser'),
		getPermissions: operation('users.getPermissions'),
		getProperties: operation('users.getProperties'),
		setProperty: operation('users.setProperty'),
		removeProperty: operation('users.removeProperty'),
		addRole: operation('users.addRole'),
		setRoles: operation('users.setRoles'),
		getRolesAtScope: operation('users.getRolesAtScope'),
		addRoleToUserAtScope: operation('users.addRoleToUserAtScope'),
		removeRoleAtScope: operation('users.removeRoleAtScope'),
		setField: operation('users.setField'),
		deleteField: operation('users.deleteField'),
	},
	vcsRootInstances: {
		list: operation('vcsRootInstances.list'),
		get: operation('vcsRootInstances.get'),
		requestPendingChangesCheck: operation(
			'vcsRootInstances.requestPendingChangesCheck',
		),
		triggerCommitHookNotification: operation(
			'vcsRootInstances.triggerCommitHookNotification',
		),
		getFilesList: operation('vcsRootInstances.getFilesList'),
		getProperties: operation('vcsRootInstances.getProperties'),
		getRepositoryState: operation('vcsRootInstances.getRepositoryState'),
		setRepositoryState: operation('vcsRootInstances.setRepositoryState'),
		deleteRepositoryState: operation('vcsRootInstances.deleteRepositoryState'),
		getCreationDate: operation('vcsRootInstances.getCreationDate'),
		setField: operation('vcsRootInstances.setField'),
		deleteField: operation('vcsRootInstances.deleteField'),
	},
	vcsRoots: {
		list: operation('vcsRoots.list'),
		get: operation('vcsRoots.get'),
		instances: operation('vcsRoots.instances'),
		add: operation('vcsRoots.add'),
		delete: operation('vcsRoots.delete'),
		getAllVcsRootProperties: operation('vcsRoots.getAllVcsRootProperties'),
		setProperties: operation('vcsRoots.setProperties'),
		deleteAllVcsRootProperties: operation(
			'vcsRoots.deleteAllVcsRootProperties',
		),
		setProperty: operation('vcsRoots.setProperty'),
		deleteProperty: operation('vcsRoots.deleteProperty'),
		getSettingsFile: operation('vcsRoots.getSettingsFile'),
		setField: operation('vcsRoots.setField'),
	},
	apiVersion: { get: operation('apiVersion.get') },
	audit: {
		getAllAuditEvents: operation('audit.getAllAuditEvents'),
		getEvent: operation('audit.getEvent'),
	},
	avatars: {
		replace: operation('avatars.replace'),
		delete: operation('avatars.delete'),
		get: operation('avatars.get'),
		getWithHash: operation('avatars.getWithHash'),
	},
	cloud: {
		getAllCloudImages: operation('cloud.getAllCloudImages'),
		getImage: operation('cloud.getImage'),
		getAllCloudInstances: operation('cloud.getAllCloudInstances'),
		startInstance: operation('cloud.startInstance'),
		getInstance: operation('cloud.getInstance'),
		stopInstance: operation('cloud.stopInstance'),
		forceTerminateInstance: operation('cloud.forceTerminateInstance'),
		terminateInstance: operation('cloud.terminateInstance'),
		getAllCloudProfiles: operation('cloud.getAllCloudProfiles'),
		getProfile: operation('cloud.getProfile'),
	},
	deploymentDashboards: {
		getAllDashboards: operation('deploymentDashboards.getAllDashboards'),
		createDashboard: operation('deploymentDashboards.createDashboard'),
		getDashboard: operation('deploymentDashboards.getDashboard'),
		deleteDashboard: operation('deploymentDashboards.deleteDashboard'),
		getInstances: operation('deploymentDashboards.getInstances'),
		createInstance: operation('deploymentDashboards.createInstance'),
		getInstance: operation('deploymentDashboards.getInstance'),
		reportNewDeploymentForInstance: operation(
			'deploymentDashboards.reportNewDeploymentForInstance',
		),
		deleteInstance: operation('deploymentDashboards.deleteInstance'),
	},
	health: {
		getItems: operation('health.getItems'),
		getCategories: operation('health.getCategories'),
		getSingleCategory: operation('health.getSingleCategory'),
		getSingleHealthItem: operation('health.getSingleHealthItem'),
	},
	info: { getPluginInfo: operation('info.getPluginInfo') },
	version: { get: operation('version.get') },
};
