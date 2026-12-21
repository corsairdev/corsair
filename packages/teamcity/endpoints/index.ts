import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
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

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TeamCityContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid TeamCity ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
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
		createAgentPool: operation('agentPools.createAgentPool'),
		deleteAgentPool: operation('agentPools.deleteAgentPool'),
		addAgentToAgentPool: operation('agentPools.addAgentToAgentPool'),
		generateAutomaticAgentAuthorizationTokens: operation(
			'agentPools.generateAutomaticAgentAuthorizationTokens',
		),
		addProjectToAgentPool: operation('agentPools.addProjectToAgentPool'),
		setAgentPoolProjects: operation('agentPools.setAgentPoolProjects'),
		deleteAllProjectsFromAgentPool: operation(
			'agentPools.deleteAllProjectsFromAgentPool',
		),
		deleteProjectFromAgentPool: operation(
			'agentPools.deleteProjectFromAgentPool',
		),
		setAgentPoolField: operation('agentPools.setAgentPoolField'),
	},
	agentTypes: { get: operation('agentTypes.get') },
	agents: {
		list: operation('agents.list'),
		get: operation('agents.get'),
		compatibleBuildTypes: operation('agents.compatibleBuildTypes'),
		pool: operation('agents.pool'),
		deleteAgent: operation('agents.deleteAgent'),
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
		setAgentPool: operation('agents.setAgentPool'),
		setAgentField: operation('agents.setAgentField'),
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
		updateBuildQueueStatus: operation('buildQueue.updateBuildQueueStatus'),
		getApprovalInfo: operation('buildQueue.getApprovalInfo'),
		approveQueuedBuild: operation('buildQueue.approveQueuedBuild'),
		getQueuedBuildTags: operation('buildQueue.getQueuedBuildTags'),
		addTagsToBuildOfBuildQueue: operation(
			'buildQueue.addTagsToBuildOfBuildQueue',
		),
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
		createBuildType: operation('buildTypes.createBuildType'),
		deleteBuildType: operation('buildTypes.deleteBuildType'),
		getAllAgentRequirements: operation('buildTypes.getAllAgentRequirements'),
		addAgentRequirementToBuildType: operation(
			'buildTypes.addAgentRequirementToBuildType',
		),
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
		addArtifactDependencyToBuildType: operation(
			'buildTypes.addArtifactDependencyToBuildType',
		),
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
		getAllBranchesOfBuildType: operation(
			'buildTypes.getAllBranchesOfBuildType',
		),
		getBuildTypeBuildTags: operation('buildTypes.getBuildTypeBuildTags'),
		getAllBuildFeatures: operation('buildTypes.getAllBuildFeatures'),
		addBuildFeatureToBuildType: operation(
			'buildTypes.addBuildFeatureToBuildType',
		),
		replaceAllBuildFeatures: operation('buildTypes.replaceAllBuildFeatures'),
		getBuildFeature: operation('buildTypes.getBuildFeature'),
		replaceBuildFeature: operation('buildTypes.replaceBuildFeature'),
		deleteFeatureOfBuildType: operation('buildTypes.deleteFeatureOfBuildType'),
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
		moveBuildType: operation('buildTypes.moveBuildType'),
		getBuildParametersOfBuildType: operation(
			'buildTypes.getBuildParametersOfBuildType',
		),
		createBuildParameterOfBuildType: operation(
			'buildTypes.createBuildParameterOfBuildType',
		),
		updateBuildParametersOfBuildType: operation(
			'buildTypes.updateBuildParametersOfBuildType',
		),
		deleteBuildParametersOfBuildType: operation(
			'buildTypes.deleteBuildParametersOfBuildType',
		),
		getBuildParameterOfBuildType: operation(
			'buildTypes.getBuildParameterOfBuildType',
		),
		updateBuildParameterOfBuildType: operation(
			'buildTypes.updateBuildParameterOfBuildType',
		),
		deleteBuildParameterOfBuildType: operation(
			'buildTypes.deleteBuildParameterOfBuildType',
		),
		getBuildParameterValueOfBuildType: operation(
			'buildTypes.getBuildParameterValueOfBuildType',
		),
		updateBuildParameterValueOfBuildType: operation(
			'buildTypes.updateBuildParameterValueOfBuildType',
		),
		getBuildParametersOfBuildType2: operation(
			'buildTypes.getBuildParametersOfBuildType2',
		),
		createBuildParameterOfBuildType2: operation(
			'buildTypes.createBuildParameterOfBuildType2',
		),
		updateBuildParametersOfBuildType2: operation(
			'buildTypes.updateBuildParametersOfBuildType2',
		),
		deleteBuildParametersOfBuildType2: operation(
			'buildTypes.deleteBuildParametersOfBuildType2',
		),
		updateBuildParameterOfBuildType2: operation(
			'buildTypes.updateBuildParameterOfBuildType2',
		),
		deleteBuildParameterOfBuildType2: operation(
			'buildTypes.deleteBuildParameterOfBuildType2',
		),
		getBuildParameterTypeOfBuildType: operation(
			'buildTypes.getBuildParameterTypeOfBuildType',
		),
		updateBuildParameterTypeOfBuildType: operation(
			'buildTypes.updateBuildParameterTypeOfBuildType',
		),
		getBuildParameterSpecificationOfBuildType: operation(
			'buildTypes.getBuildParameterSpecificationOfBuildType',
		),
		updateBuildParameterSpecificationOfBuildType: operation(
			'buildTypes.updateBuildParameterSpecificationOfBuildType',
		),
		getBuildTypeSettingsFile: operation('buildTypes.getBuildTypeSettingsFile'),
		getAllSnapshotDependencies: operation(
			'buildTypes.getAllSnapshotDependencies',
		),
		addSnapshotDependencyToBuildType: operation(
			'buildTypes.addSnapshotDependencyToBuildType',
		),
		replaceAllSnapshotDependencies: operation(
			'buildTypes.replaceAllSnapshotDependencies',
		),
		getSnapshotDependency: operation('buildTypes.getSnapshotDependency'),
		replaceSnapshotDependency: operation(
			'buildTypes.replaceSnapshotDependency',
		),
		deleteSnapshotDependency: operation('buildTypes.deleteSnapshotDependency'),
		getAllBuildSteps: operation('buildTypes.getAllBuildSteps'),
		addBuildStepToBuildType: operation('buildTypes.addBuildStepToBuildType'),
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
		setBuildTypeTemplates: operation('buildTypes.setBuildTypeTemplates'),
		removeAllTemplates: operation('buildTypes.removeAllTemplates'),
		getBuildTemplate: operation('buildTypes.getBuildTemplate'),
		removeTemplate: operation('buildTypes.removeTemplate'),
		getAllTriggers: operation('buildTypes.getAllTriggers'),
		addTriggerToBuildType: operation('buildTypes.addTriggerToBuildType'),
		replaceAllTriggers: operation('buildTypes.replaceAllTriggers'),
		getTrigger: operation('buildTypes.getTrigger'),
		replaceTrigger: operation('buildTypes.replaceTrigger'),
		deleteTrigger: operation('buildTypes.deleteTrigger'),
		getTriggerParameter: operation('buildTypes.getTriggerParameter'),
		setTriggerParameter: operation('buildTypes.setTriggerParameter'),
		getAllVcsRootsOfBuildType: operation(
			'buildTypes.getAllVcsRootsOfBuildType',
		),
		addVcsRootToBuildType: operation('buildTypes.addVcsRootToBuildType'),
		replaceAllVcsRoots: operation('buildTypes.replaceAllVcsRoots'),
		getVcsRoot: operation('buildTypes.getVcsRoot'),
		updateBuildTypeVcsRoot: operation('buildTypes.updateBuildTypeVcsRoot'),
		deleteVcsRootOfBuildType: operation('buildTypes.deleteVcsRootOfBuildType'),
		getVcsRootCheckoutRules: operation('buildTypes.getVcsRootCheckoutRules'),
		updateBuildTypeVcsRootCheckoutRules: operation(
			'buildTypes.updateBuildTypeVcsRootCheckoutRules',
		),
		getFilesListOfBuildType: operation('buildTypes.getFilesListOfBuildType'),
		getVcsRootInstancesOfBuildType: operation(
			'buildTypes.getVcsRootInstancesOfBuildType',
		),
		setBuildTypeField: operation('buildTypes.setBuildTypeField'),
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
		deleteBuild: operation('builds.deleteBuild'),
		getArtifactDependencyChanges: operation(
			'builds.getArtifactDependencyChanges',
		),
		getFilesListOfBuild: operation('builds.getFilesListOfBuild'),
		getZippedFileOfBuild: operation('builds.getZippedFileOfBuild'),
		downloadFileOfBuild: operation('builds.downloadFileOfBuild'),
		getFileMetadataOfBuild: operation('builds.getFileMetadataOfBuild'),
		getFilesListForSubpathOfBuild: operation(
			'builds.getFilesListForSubpathOfBuild',
		),
		getArtifactsDirectory: operation('builds.getArtifactsDirectory'),
		resetBuildFinishProperties: operation('builds.resetBuildFinishProperties'),
		getCanceledInfo: operation('builds.getCanceledInfo'),
		setBuildComment: operation('builds.setBuildComment'),
		deleteBuildComment: operation('builds.deleteBuildComment'),
		setFinishedTime: operation('builds.setFinishedTime'),
		getBuildFinishDate: operation('builds.getBuildFinishDate'),
		setBuildFinishDate: operation('builds.setBuildFinishDate'),
		addLogMessageToBuild: operation('builds.addLogMessageToBuild'),
		getBuildNumber: operation('builds.getBuildNumber'),
		setBuildNumber: operation('builds.setBuildNumber'),
		getBuildOutputParametersOfBuild: operation(
			'builds.getBuildOutputParametersOfBuild',
		),
		getBuildOutputParameters: operation('builds.getBuildOutputParameters'),
		getBuildPinInfo: operation('builds.getBuildPinInfo'),
		setBuildPinInfo: operation('builds.setBuildPinInfo'),
		getBuildProblems: operation('builds.getBuildProblems'),
		addProblemToBuild: operation('builds.addProblemToBuild'),
		getBuildRelatedIssues: operation('builds.getBuildRelatedIssues'),
		getBuildResolved: operation('builds.getBuildResolved'),
		getBuildActualParameters: operation('builds.getBuildActualParameters'),
		markBuildAsRunning: operation('builds.markBuildAsRunning'),
		getBuildSourceFile: operation('builds.getBuildSourceFile'),
		getBuildStatisticValues: operation('builds.getBuildStatisticValues'),
		getBuildStatisticValue: operation('builds.getBuildStatisticValue'),
		getBuildStatus: operation('builds.getBuildStatus'),
		setBuildStatus: operation('builds.setBuildStatus'),
		getBuildStatusIcon: operation('builds.getBuildStatusIcon'),
		getBuildStatusText: operation('builds.getBuildStatusText'),
		setBuildStatusText: operation('builds.setBuildStatusText'),
		getBuildTags: operation('builds.getBuildTags'),
		addTagsToBuild: operation('builds.addTagsToBuild'),
		setBuildTags: operation('builds.setBuildTags'),
		getBuildTestOccurrences: operation('builds.getBuildTestOccurrences'),
		getBuildVcsLabels: operation('builds.getBuildVcsLabels'),
		addBuildVcsLabel: operation('builds.addBuildVcsLabel'),
	},
	changes: {
		list: operation('changes.list'),
		get: operation('changes.get'),
		getChangeAttributes: operation('changes.getChangeAttributes'),
		getChangeDuplicates: operation('changes.getChangeDuplicates'),
		getChangeFirstBuilds: operation('changes.getChangeFirstBuilds'),
		getChangeIssue: operation('changes.getChangeIssue'),
		getChangeParentChanges: operation('changes.getChangeParentChanges'),
		getChangeParentRevisions: operation('changes.getChangeParentRevisions'),
		getChangeVcsRoot: operation('changes.getChangeVcsRoot'),
	},
	investigations: {
		list: operation('investigations.list'),
		get: operation('investigations.get'),
		addInvestigation: operation('investigations.addInvestigation'),
		addMultipleInvestigations: operation(
			'investigations.addMultipleInvestigations',
		),
		replaceInvestigation: operation('investigations.replaceInvestigation'),
		deleteInvestigation: operation('investigations.deleteInvestigation'),
	},
	mutes: {
		list: operation('mutes.list'),
		get: operation('mutes.get'),
		muteTest: operation('mutes.muteTest'),
		muteMultipleTests: operation('mutes.muteMultipleTests'),
		unmuteMultipleTests: operation('mutes.unmuteMultipleTests'),
		unmuteTest: operation('mutes.unmuteTest'),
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
		addProject: operation('projects.addProject'),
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
		loadSettingsFromVCS: operation('projects.loadSettingsFromVCS'),
		getVersionedSettingsStatus: operation(
			'projects.getVersionedSettingsStatus',
		),
		deleteProject: operation('projects.deleteProject'),
		getAgentPoolsProject: operation('projects.getAgentPoolsProject'),
		addAgentPoolsProject: operation('projects.addAgentPoolsProject'),
		setAgentPoolsProject: operation('projects.setAgentPoolsProject'),
		removeProjectFromAgentPool: operation(
			'projects.removeProjectFromAgentPool',
		),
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
		getProjectSettingsFile: operation('projects.getProjectSettingsFile'),
		addTemplate: operation('projects.addTemplate'),
		setProjectField: operation('projects.setProjectField'),
	},
	roles: {
		list: operation('roles.list'),
		get: operation('roles.get'),
		createRole: operation('roles.createRole'),
		deleteRole: operation('roles.deleteRole'),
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
		addUser: operation('users.addUser'),
		replaceUser: operation('users.replaceUser'),
		deleteUser: operation('users.deleteUser'),
		setUserGroups: operation('users.setUserGroups'),
		getUserGroup: operation('users.getUserGroup'),
		removeUserFromGroup: operation('users.removeUserFromGroup'),
		logoutUser: operation('users.logoutUser'),
		getUserPermissions: operation('users.getUserPermissions'),
		getUserProperties: operation('users.getUserProperties'),
		setUserProperty: operation('users.setUserProperty'),
		removeUserProperty: operation('users.removeUserProperty'),
		addRoleToUser: operation('users.addRoleToUser'),
		setUserRoles: operation('users.setUserRoles'),
		getUserRolesAtScope: operation('users.getUserRolesAtScope'),
		addRoleToUserAtScope: operation('users.addRoleToUserAtScope'),
		removeUserRoleAtScope: operation('users.removeUserRoleAtScope'),
		setUserField: operation('users.setUserField'),
		deleteUserField: operation('users.deleteUserField'),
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
		getVcsRootInstanceProperties: operation(
			'vcsRootInstances.getVcsRootInstanceProperties',
		),
		getVcsRootInstanceRepositoryState: operation(
			'vcsRootInstances.getVcsRootInstanceRepositoryState',
		),
		setVcsRootInstanceRepositoryState: operation(
			'vcsRootInstances.setVcsRootInstanceRepositoryState',
		),
		deleteVcsRootInstanceRepositoryState: operation(
			'vcsRootInstances.deleteVcsRootInstanceRepositoryState',
		),
		getVcsRootInstanceCreationDate: operation(
			'vcsRootInstances.getVcsRootInstanceCreationDate',
		),
		setVcsRootInstanceField: operation(
			'vcsRootInstances.setVcsRootInstanceField',
		),
		deleteVcsRootInstanceField: operation(
			'vcsRootInstances.deleteVcsRootInstanceField',
		),
	},
	vcsRoots: {
		list: operation('vcsRoots.list'),
		get: operation('vcsRoots.get'),
		instances: operation('vcsRoots.instances'),
		addVcsRoot: operation('vcsRoots.addVcsRoot'),
		deleteVcsRoot: operation('vcsRoots.deleteVcsRoot'),
		getAllVcsRootProperties: operation('vcsRoots.getAllVcsRootProperties'),
		setVcsRootProperties: operation('vcsRoots.setVcsRootProperties'),
		deleteAllVcsRootProperties: operation(
			'vcsRoots.deleteAllVcsRootProperties',
		),
		setVcsRootProperty: operation('vcsRoots.setVcsRootProperty'),
		deleteVcsRootProperty: operation('vcsRoots.deleteVcsRootProperty'),
		getVcsRootSettingsFile: operation('vcsRoots.getVcsRootSettingsFile'),
		setVcsRootField: operation('vcsRoots.setVcsRootField'),
	},
	apiVersion: { getApiVersion: operation('apiVersion.getApiVersion') },
	audit: {
		getAllAuditEvents: operation('audit.getAllAuditEvents'),
		getAuditEvent: operation('audit.getAuditEvent'),
	},
	avatars: {
		putAvatar: operation('avatars.putAvatar'),
		deleteAvatar: operation('avatars.deleteAvatar'),
		getAvatar: operation('avatars.getAvatar'),
		getAvatarWithHash: operation('avatars.getAvatarWithHash'),
	},
	cloud: {
		getAllCloudImages: operation('cloud.getAllCloudImages'),
		getCloudImage: operation('cloud.getCloudImage'),
		getAllCloudInstances: operation('cloud.getAllCloudInstances'),
		startInstance: operation('cloud.startInstance'),
		getCloudInstance: operation('cloud.getCloudInstance'),
		stopInstance: operation('cloud.stopInstance'),
		forseTerminateInstance: operation('cloud.forseTerminateInstance'),
		terminateInstance: operation('cloud.terminateInstance'),
		getAllCloudProfiles: operation('cloud.getAllCloudProfiles'),
		getCloudProfile: operation('cloud.getCloudProfile'),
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
		getHealthItems: operation('health.getHealthItems'),
		getCategories: operation('health.getCategories'),
		getSingleCategory: operation('health.getSingleCategory'),
		getSingleHealthItem: operation('health.getSingleHealthItem'),
	},
	info: { getPluginInfo: operation('info.getPluginInfo') },
	version: { getVersion: operation('version.getVersion') },
};
