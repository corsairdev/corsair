import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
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

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OctopusDeployContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error('Invalid OctopusDeploy ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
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
		createInvitationBySpace: operation('users.createInvitationBySpace'),
		getInvitationByIdBySpace: operation('users.getInvitationByIdBySpace'),
		getTeamMembershipByUserIdBySpace: operation(
			'users.getTeamMembershipByUserIdBySpace',
		),
		getUserPermissionsBySpace: operation('users.getUserPermissionsBySpace'),
		generateAccessToken: operation('users.generateAccessToken'),
		postAzureADUserAuthentication: operation(
			'users.postAzureADUserAuthentication',
		),
		postGenericOidcUserAuthentication: operation(
			'users.postGenericOidcUserAuthentication',
		),
		postGoogleAppsUserAuthentication: operation(
			'users.postGoogleAppsUserAuthentication',
		),
		postOctopusIDUserAuthentication: operation(
			'users.postOctopusIDUserAuthentication',
		),
		postOktaUserAuthentication: operation('users.postOktaUserAuthentication'),
		getAzureADUserAuthenticatedPkce: operation(
			'users.getAzureADUserAuthenticatedPkce',
		),
		postAzureADUserAuthenticated: operation(
			'users.postAzureADUserAuthenticated',
		),
		getGenericOidcUserAuthenticatedPkce: operation(
			'users.getGenericOidcUserAuthenticatedPkce',
		),
		postGenericOidcUserAuthenticated: operation(
			'users.postGenericOidcUserAuthenticated',
		),
		getGoogleAppsUserAuthenticatedPkce: operation(
			'users.getGoogleAppsUserAuthenticatedPkce',
		),
		postGoogleAppsUserAuthenticated: operation(
			'users.postGoogleAppsUserAuthenticated',
		),
		getOctopusIDUserAuthenticatedPkce: operation(
			'users.getOctopusIDUserAuthenticatedPkce',
		),
		getOktaUserAuthenticatedPkce: operation(
			'users.getOktaUserAuthenticatedPkce',
		),
		postOktaUserAuthenticated: operation('users.postOktaUserAuthenticated'),
	},
	actiontemplates: {
		list: operation('actiontemplates.list'),
		get: operation('actiontemplates.get'),
		createActionTemplateBySpace: operation(
			'actiontemplates.createActionTemplateBySpace',
		),
		getAllActionTemplatesBySpace: operation(
			'actiontemplates.getAllActionTemplatesBySpace',
		),
		getActionTemplateCategoriesBySpace: operation(
			'actiontemplates.getActionTemplateCategoriesBySpace',
		),
		searchActionTemplatesBySpace: operation(
			'actiontemplates.searchActionTemplatesBySpace',
		),
		modifyActionTemplateBySpace: operation(
			'actiontemplates.modifyActionTemplateBySpace',
		),
		updateActionTemplateActionsBySpace: operation(
			'actiontemplates.updateActionTemplateActionsBySpace',
		),
		getActionTemplateLogoBySpace: operation(
			'actiontemplates.getActionTemplateLogoBySpace',
		),
		modifyActionTemplateLogoBySpace: operation(
			'actiontemplates.modifyActionTemplateLogoBySpace',
		),
		modifyActionTemplateLogoBySpaceUsingPut: operation(
			'actiontemplates.modifyActionTemplateLogoBySpaceUsingPut',
		),
		getActionTemplateUsagesBySpace: operation(
			'actiontemplates.getActionTemplateUsagesBySpace',
		),
		getActionTemplateByIdV1BySpace: operation(
			'actiontemplates.getActionTemplateByIdV1BySpace',
		),
		getAllActionTemplateVersionsBySpace: operation(
			'actiontemplates.getAllActionTemplateVersionsBySpace',
		),
	},
	artifacts: {
		list: operation('artifacts.list'),
		get: operation('artifacts.get'),
		createArtifactBySpace: operation('artifacts.createArtifactBySpace'),
		modifyArtifactBySpace: operation('artifacts.modifyArtifactBySpace'),
		deleteArtifactBySpace: operation('artifacts.deleteArtifactBySpace'),
		getArtifactContentBySpace: operation('artifacts.getArtifactContentBySpace'),
		updateArtifactContentBySpace: operation(
			'artifacts.updateArtifactContentBySpace',
		),
	},
	certificates: {
		list: operation('certificates.list'),
		get: operation('certificates.get'),
		createCertificateBySpace: operation(
			'certificates.createCertificateBySpace',
		),
		getAllCertificatesBySpace: operation(
			'certificates.getAllCertificatesBySpace',
		),
		createSelfSignedCertificateBySpace: operation(
			'certificates.createSelfSignedCertificateBySpace',
		),
		getCertificatesV2BySpace: operation(
			'certificates.getCertificatesV2BySpace',
		),
		modifyCertificateBySpace: operation(
			'certificates.modifyCertificateBySpace',
		),
		deleteCertificateBySpace: operation(
			'certificates.deleteCertificateBySpace',
		),
		archiveCertificateBySpace: operation(
			'certificates.archiveCertificateBySpace',
		),
		exportCertificateBySpace: operation(
			'certificates.exportCertificateBySpace',
		),
		replaceCertificateBySpace: operation(
			'certificates.replaceCertificateBySpace',
		),
		unarchiveCertificateBySpace: operation(
			'certificates.unarchiveCertificateBySpace',
		),
		getCertificateUsagesBySpace: operation(
			'certificates.getCertificateUsagesBySpace',
		),
	},
	deploymentprocesses: {
		list: operation('deploymentprocesses.list'),
		get: operation('deploymentprocesses.get'),
		getReleaseSnapshotTemplateBySpace: operation(
			'deploymentprocesses.getReleaseSnapshotTemplateBySpace',
		),
	},
	deployments: {
		list: operation('deployments.list'),
		get: operation('deployments.get'),
		create: operation('deployments.create'),
		createDeploymentFreezeOverrideBySpace: operation(
			'deployments.createDeploymentFreezeOverrideBySpace',
		),
		createDeploymentV1BySpace: operation(
			'deployments.createDeploymentV1BySpace',
		),
		deleteDeploymentBySpace: operation('deployments.deleteDeploymentBySpace'),
	},
	machines: {
		list: operation('machines.list'),
		get: operation('machines.get'),
		createDeploymentTargetBySpace: operation(
			'machines.createDeploymentTargetBySpace',
		),
		getAllDeploymentTargetsBySpace: operation(
			'machines.getAllDeploymentTargetsBySpace',
		),
		getAllDeploymentTargetsV1BySpace: operation(
			'machines.getAllDeploymentTargetsV1BySpace',
		),
		getDeploymentTargetsSummaryBySpace: operation(
			'machines.getDeploymentTargetsSummaryBySpace',
		),
		getDeploymentTargetsV2BySpace: operation(
			'machines.getDeploymentTargetsV2BySpace',
		),
		deleteDeploymentTargetBySpace: operation(
			'machines.deleteDeploymentTargetBySpace',
		),
		getLatestDeploymentPerProjectForDeploymentTargetBySpace: operation(
			'machines.getLatestDeploymentPerProjectForDeploymentTargetBySpace',
		),
		getTasksForDeploymentTargetBySpace: operation(
			'machines.getTasksForDeploymentTargetBySpace',
		),
		modifyDeploymentTargetBySpace: operation(
			'machines.modifyDeploymentTargetBySpace',
		),
		getVariablesScopedToSingleDeploymentTargetBySpace: operation(
			'machines.getVariablesScopedToSingleDeploymentTargetBySpace',
		),
		getMachineConnectionBySpace: operation(
			'machines.getMachineConnectionBySpace',
		),
	},
	environments: {
		list: operation('environments.list'),
		get: operation('environments.get'),
		createEnvironmentBySpace: operation(
			'environments.createEnvironmentBySpace',
		),
		getAllEnvironmentsBySpace: operation(
			'environments.getAllEnvironmentsBySpace',
		),
		getAllEnvironmentsV1BySpace: operation(
			'environments.getAllEnvironmentsV1BySpace',
		),
		sortEnvironmentsBySpace: operation('environments.sortEnvironmentsBySpace'),
		getEnvironmentsSummaryBySpace: operation(
			'environments.getEnvironmentsSummaryBySpace',
		),
		getEnvironmentsSummaryV2BySpace: operation(
			'environments.getEnvironmentsSummaryV2BySpace',
		),
		getEnvironmentsV1BySpace: operation(
			'environments.getEnvironmentsV1BySpace',
		),
		getEnvironmentsV2BySpace: operation(
			'environments.getEnvironmentsV2BySpace',
		),
		modifyEnvironmentBySpace: operation(
			'environments.modifyEnvironmentBySpace',
		),
		getEnvironmentMetadataBySpace: operation(
			'environments.getEnvironmentMetadataBySpace',
		),
		getVariablesScopedToSingleEnvironmentBySpace: operation(
			'environments.getVariablesScopedToSingleEnvironmentBySpace',
		),
		deleteDeploymentEnvironmentBySpace: operation(
			'environments.deleteDeploymentEnvironmentBySpace',
		),
		getEnvironmentMachinesBySpace: operation(
			'environments.getEnvironmentMachinesBySpace',
		),
		getDeploymentEnvironmentV2BySpace: operation(
			'environments.getDeploymentEnvironmentV2BySpace',
		),
	},
	feeds: {
		list: operation('feeds.list'),
		get: operation('feeds.get'),
		createFeedBySpace: operation('feeds.createFeedBySpace'),
		getAllFeedsBySpace: operation('feeds.getAllFeedsBySpace'),
		getFeedStatsBySpace: operation('feeds.getFeedStatsBySpace'),
		modifyFeedBySpace: operation('feeds.modifyFeedBySpace'),
		deleteFeedBySpace: operation('feeds.deleteFeedBySpace'),
		getPackagesBySpace: operation('feeds.getPackagesBySpace'),
	},
	interruptions: {
		list: operation('interruptions.list'),
		get: operation('interruptions.get'),
		getInterruptionResponsibleUserBySpace: operation(
			'interruptions.getInterruptionResponsibleUserBySpace',
		),
		takeResponsibilityForInterruptionBySpace: operation(
			'interruptions.takeResponsibilityForInterruptionBySpace',
		),
		submitInterruptionBySpace: operation(
			'interruptions.submitInterruptionBySpace',
		),
	},
	libraryvariablesets: {
		list: operation('libraryvariablesets.list'),
		get: operation('libraryvariablesets.get'),
		createLibraryVariableSetsBySpace: operation(
			'libraryvariablesets.createLibraryVariableSetsBySpace',
		),
		getAllLibraryVariableSetsBySpace: operation(
			'libraryvariablesets.getAllLibraryVariableSetsBySpace',
		),
		getAllLibraryVariableSetsV1BySpace: operation(
			'libraryvariablesets.getAllLibraryVariableSetsV1BySpace',
		),
		getAllLibraryVariableSetsV1BySpaceUsingPost: operation(
			'libraryvariablesets.getAllLibraryVariableSetsV1BySpaceUsingPost',
		),
		modifyLibraryVariableSetBySpace: operation(
			'libraryvariablesets.modifyLibraryVariableSetBySpace',
		),
		deleteLibraryVariableSetBySpace: operation(
			'libraryvariablesets.deleteLibraryVariableSetBySpace',
		),
		getLibraryVariableSetUsageBySpace: operation(
			'libraryvariablesets.getLibraryVariableSetUsageBySpace',
		),
	},
	lifecycles: {
		list: operation('lifecycles.list'),
		get: operation('lifecycles.get'),
		createLifecycleBySpace: operation('lifecycles.createLifecycleBySpace'),
		getAllLifecyclesBySpace: operation('lifecycles.getAllLifecyclesBySpace'),
		getLifecyclePreviewsBySpace: operation(
			'lifecycles.getLifecyclePreviewsBySpace',
		),
		modifyLifecycleBySpace: operation('lifecycles.modifyLifecycleBySpace'),
		deleteLifecycleBySpace: operation('lifecycles.deleteLifecycleBySpace'),
		getLifecyclePreviewBySpace: operation(
			'lifecycles.getLifecyclePreviewBySpace',
		),
		getProjectsByLifecycleBySpace: operation(
			'lifecycles.getProjectsByLifecycleBySpace',
		),
	},
	machinepolicies: {
		list: operation('machinepolicies.list'),
		get: operation('machinepolicies.get'),
		createMachinePolicyBySpace: operation(
			'machinepolicies.createMachinePolicyBySpace',
		),
		getAllMachinePoliciesBySpace: operation(
			'machinepolicies.getAllMachinePoliciesBySpace',
		),
		getMachinePolicyTemplateBySpace: operation(
			'machinepolicies.getMachinePolicyTemplateBySpace',
		),
		modifyMachinePolicyBySpace: operation(
			'machinepolicies.modifyMachinePolicyBySpace',
		),
		deleteMachinePolicyBySpace: operation(
			'machinepolicies.deleteMachinePolicyBySpace',
		),
		getMachinePolicyMachinesBySpace: operation(
			'machinepolicies.getMachinePolicyMachinesBySpace',
		),
		deleteMachinePolicyV1BySpace: operation(
			'machinepolicies.deleteMachinePolicyV1BySpace',
		),
		getMachinePolicyWorkersBySpace: operation(
			'machinepolicies.getMachinePolicyWorkersBySpace',
		),
	},
	packages: {
		list: operation('packages.list'),
		get: operation('packages.get'),
		bulkDeletePackagesBySpace: operation('packages.bulkDeletePackagesBySpace'),
		bulkDeletePackagesV1BySpace: operation(
			'packages.bulkDeletePackagesV1BySpace',
		),
		listPackageNotesBySpace: operation('packages.listPackageNotesBySpace'),
		deletePackageBySpace: operation('packages.deletePackageBySpace'),
		deletePackageV1BySpace: operation('packages.deletePackageV1BySpace'),
	},
	projectgroups: {
		list: operation('projectgroups.list'),
		get: operation('projectgroups.get'),
		createProjectGroupBySpace: operation(
			'projectgroups.createProjectGroupBySpace',
		),
		getAllProjectGroupsBySpace: operation(
			'projectgroups.getAllProjectGroupsBySpace',
		),
		modifyProjectGroupBySpace: operation(
			'projectgroups.modifyProjectGroupBySpace',
		),
		deleteProjectGroupBySpace: operation(
			'projectgroups.deleteProjectGroupBySpace',
		),
		getProjectGroupProjectsBySpace: operation(
			'projectgroups.getProjectGroupProjectsBySpace',
		),
	},
	projects: {
		list: operation('projects.list'),
		get: operation('projects.get'),
		getChannelsBySpace: operation('projects.getChannelsBySpace'),
		createChannelBySpace: operation('projects.createChannelBySpace'),
		getDeploymentProcessInDatabaseBySpace: operation(
			'projects.getDeploymentProcessInDatabaseBySpace',
		),
		modifyDeploymentProcessInDatabaseBySpace: operation(
			'projects.modifyDeploymentProcessInDatabaseBySpace',
		),
		getDeploymentSettingsInDatabaseBySpace: operation(
			'projects.getDeploymentSettingsInDatabaseBySpace',
		),
		modifyDeploymentSettingsInDatabaseBySpace: operation(
			'projects.modifyDeploymentSettingsInDatabaseBySpace',
		),
		getProjectEnvironmentsBySpace: operation(
			'projects.getProjectEnvironmentsBySpace',
		),
		getProjectProgressionBySpace: operation(
			'projects.getProjectProgressionBySpace',
		),
		createProjectBySpace: operation('projects.createProjectBySpace'),
		getAllProjectsBySpace: operation('projects.getAllProjectsBySpace'),
		getProjectLogoBySpace: operation('projects.getProjectLogoBySpace'),
		modifyProjectBySpace: operation('projects.modifyProjectBySpace'),
		deleteProjectBySpace: operation('projects.deleteProjectBySpace'),
		modifyProjectLogoBySpace: operation('projects.modifyProjectLogoBySpace'),
		modifyProjectLogoBySpaceUsingPut: operation(
			'projects.modifyProjectLogoBySpaceUsingPut',
		),
		getProjectSettingsMetadataBySpace: operation(
			'projects.getProjectSettingsMetadataBySpace',
		),
		getProjectSummaryInDatabaseBySpace: operation(
			'projects.getProjectSummaryInDatabaseBySpace',
		),
		getProjectByIdOrSlugBySpace: operation(
			'projects.getProjectByIdOrSlugBySpace',
		),
		getProjectTriggersForProjectBySpace: operation(
			'projects.getProjectTriggersForProjectBySpace',
		),
		createProjectTriggerBySpace: operation(
			'projects.createProjectTriggerBySpace',
		),
		getReleasesForProjectBySpace: operation(
			'projects.getReleasesForProjectBySpace',
		),
		getRunbookProcessesWithProjectIdBySpace: operation(
			'projects.getRunbookProcessesWithProjectIdBySpace',
		),
		getRunbookRunsBySpace: operation('projects.getRunbookRunsBySpace'),
		createRunbookRunBySpace: operation('projects.createRunbookRunBySpace'),
		getRunbooksForProjectInDatabaseBySpace: operation(
			'projects.getRunbooksForProjectInDatabaseBySpace',
		),
		createOrCloneRunbookInDatabaseBySpace: operation(
			'projects.createOrCloneRunbookInDatabaseBySpace',
		),
		getRunbookSnapshotsForProjectBySpace: operation(
			'projects.getRunbookSnapshotsForProjectBySpace',
		),
		createRunbookSnapshotBySpace: operation(
			'projects.createRunbookSnapshotBySpace',
		),
		getProjectVariableSetInDatabaseBySpace: operation(
			'projects.getProjectVariableSetInDatabaseBySpace',
		),
		modifyProjectVariableSetInDatabaseBySpace: operation(
			'projects.modifyProjectVariableSetInDatabaseBySpace',
		),
	},
	projecttriggers: {
		list: operation('projecttriggers.list'),
		get: operation('projecttriggers.get'),
		createProjectTrigger_LegacyInferProjectBySpace: operation(
			'projecttriggers.createProjectTrigger_LegacyInferProjectBySpace',
		),
		modifyProjectTrigger_LegacyInferProjectBySpace: operation(
			'projecttriggers.modifyProjectTrigger_LegacyInferProjectBySpace',
		),
		deleteProjectTrigger_LegacyInferProjectBySpace: operation(
			'projecttriggers.deleteProjectTrigger_LegacyInferProjectBySpace',
		),
	},
	releases: {
		list: operation('releases.list'),
		get: operation('releases.get'),
		create: operation('releases.create'),
		createReleaseV1BySpace: operation('releases.createReleaseV1BySpace'),
		modifyReleaseBySpace: operation('releases.modifyReleaseBySpace'),
		deleteReleaseByIdBySpace: operation('releases.deleteReleaseByIdBySpace'),
		getReleaseDefectsBySpace: operation('releases.getReleaseDefectsBySpace'),
		createReleaseDefectBySpace: operation(
			'releases.createReleaseDefectBySpace',
		),
		getReleaseDeploymentsBySpace: operation(
			'releases.getReleaseDeploymentsBySpace',
		),
		getMissingPackagesForReleaseBySpace: operation(
			'releases.getMissingPackagesForReleaseBySpace',
		),
		getReleaseProgressionBySpace: operation(
			'releases.getReleaseProgressionBySpace',
		),
		updateReleaseNotesBySpace: operation('releases.updateReleaseNotesBySpace'),
		updateReleaseVariablesSnapshotBySpace: operation(
			'releases.updateReleaseVariablesSnapshotBySpace',
		),
	},
	runbookRuns: {
		list: operation('runbookRuns.list'),
		get: operation('runbookRuns.get'),
		createRunbookRunV1BySpace: operation(
			'runbookRuns.createRunbookRunV1BySpace',
		),
		createRunbookRun_LegacyInferProjectBySpace: operation(
			'runbookRuns.createRunbookRun_LegacyInferProjectBySpace',
		),
	},
	runbooks: {
		list: operation('runbooks.list'),
		get: operation('runbooks.get'),
		createOrCloneRunbookInDatabase_LegacyInferProjectBySpace: operation(
			'runbooks.createOrCloneRunbookInDatabase_LegacyInferProjectBySpace',
		),
		getAllRunbooksBySpace: operation('runbooks.getAllRunbooksBySpace'),
		modifyRunbookInDatabase_LegacyInferProjectBySpace: operation(
			'runbooks.modifyRunbookInDatabase_LegacyInferProjectBySpace',
		),
		deleteRunbookInDatabase_LegacyInferProjectBySpace: operation(
			'runbooks.deleteRunbookInDatabase_LegacyInferProjectBySpace',
		),
		getRunbookEnvironmentsInDatabase_LegacyInferProjectBySpace: operation(
			'runbooks.getRunbookEnvironmentsInDatabase_LegacyInferProjectBySpace',
		),
		getRunbookTemplateInDatabase_LegacyInferProjectBySpace: operation(
			'runbooks.getRunbookTemplateInDatabase_LegacyInferProjectBySpace',
		),
		runRunbook_LegacyInferProjectBySpace: operation(
			'runbooks.runRunbook_LegacyInferProjectBySpace',
		),
		generateRunbookSnapshotTemplateInDatabase_LegacyInferProjectBySpace:
			operation(
				'runbooks.generateRunbookSnapshotTemplateInDatabase_LegacyInferProjectBySpace',
			),
		getRunbookSnapshotsForRunbook_LegacyInferProjectBySpace: operation(
			'runbooks.getRunbookSnapshotsForRunbook_LegacyInferProjectBySpace',
		),
	},
	runbookSnapshots: {
		list: operation('runbookSnapshots.list'),
		get: operation('runbookSnapshots.get'),
		createRunbookSnapshot_LegacyInferProjectBySpace: operation(
			'runbookSnapshots.createRunbookSnapshot_LegacyInferProjectBySpace',
		),
		modifyRunbookSnapshot_LegacyInferProjectBySpace: operation(
			'runbookSnapshots.modifyRunbookSnapshot_LegacyInferProjectBySpace',
		),
		getRunbookSnapshotRunbookRunsBySpace: operation(
			'runbookSnapshots.getRunbookSnapshotRunbookRunsBySpace',
		),
		refreshRunbookSnapshotVariables_LegacyInferProjectBySpace: operation(
			'runbookSnapshots.refreshRunbookSnapshotVariables_LegacyInferProjectBySpace',
		),
	},
	spaces: {
		list: operation('spaces.list'),
		get: operation('spaces.get'),
		searchSpaceBySpace: operation('spaces.searchSpaceBySpace'),
		modifySpaceIconBySpace: operation('spaces.modifySpaceIconBySpace'),
	},
	tagsets: {
		list: operation('tagsets.list'),
		get: operation('tagsets.get'),
		createTagSetBySpace: operation('tagsets.createTagSetBySpace'),
		getAllTagSetsBySpace: operation('tagsets.getAllTagSetsBySpace'),
		sortTagSetsBySpace: operation('tagsets.sortTagSetsBySpace'),
		modifyTagSetBySpace: operation('tagsets.modifyTagSetBySpace'),
		deleteTagSetBySpace: operation('tagsets.deleteTagSetBySpace'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		createServerTaskBySpace: operation('tasks.createServerTaskBySpace'),
		rerunServerTaskBySpace: operation('tasks.rerunServerTaskBySpace'),
		listServerTaskTypesBySpace: operation('tasks.listServerTaskTypesBySpace'),
		abandonServerTaskBySpace: operation('tasks.abandonServerTaskBySpace'),
		cancelServerTaskBySpace: operation('tasks.cancelServerTaskBySpace'),
		getServerTaskDetailsBySpace: operation('tasks.getServerTaskDetailsBySpace'),
		prioritizeServerTaskBySpace: operation('tasks.prioritizeServerTaskBySpace'),
		getServerTaskQueuedBehindBySpace: operation(
			'tasks.getServerTaskQueuedBehindBySpace',
		),
		modifyServerTaskStateBySpace: operation(
			'tasks.modifyServerTaskStateBySpace',
		),
	},
	teams: {
		list: operation('teams.list'),
		get: operation('teams.get'),
		createTeamBySpace: operation('teams.createTeamBySpace'),
		getAllTeamsBySpace: operation('teams.getAllTeamsBySpace'),
		modifyTeamBySpace: operation('teams.modifyTeamBySpace'),
		deleteTeamBySpace: operation('teams.deleteTeamBySpace'),
		getTeamScopedUserRolesBySpace: operation(
			'teams.getTeamScopedUserRolesBySpace',
		),
	},
	tenants: {
		list: operation('tenants.list'),
		get: operation('tenants.get'),
		createTenantBySpace: operation('tenants.createTenantBySpace'),
		getAllTenantsBySpace: operation('tenants.getAllTenantsBySpace'),
		getTenantStatusBySpace: operation('tenants.getTenantStatusBySpace'),
		testTenantTagBySpace: operation('tenants.testTenantTagBySpace'),
		getTenantMissingVariablesBySpace: operation(
			'tenants.getTenantMissingVariablesBySpace',
		),
		modifyTenantBySpace: operation('tenants.modifyTenantBySpace'),
		deleteTenantBySpace: operation('tenants.deleteTenantBySpace'),
		getTenantLogoBySpace: operation('tenants.getTenantLogoBySpace'),
		modifyTenantLogoBySpace: operation('tenants.modifyTenantLogoBySpace'),
		modifyTenantLogoBySpaceUsingPut: operation(
			'tenants.modifyTenantLogoBySpaceUsingPut',
		),
		getVariablesByTenantIdBySpace: operation(
			'tenants.getVariablesByTenantIdBySpace',
		),
		modifyVariablesByTenantIdBySpace: operation(
			'tenants.modifyVariablesByTenantIdBySpace',
		),
		modifyVariablesByTenantIdBySpaceUsingPut: operation(
			'tenants.modifyVariablesByTenantIdBySpaceUsingPut',
		),
		getCommonVariablesByTenantIdBySpace: operation(
			'tenants.getCommonVariablesByTenantIdBySpace',
		),
		modifyCommonVariablesByTenantIdBySpace: operation(
			'tenants.modifyCommonVariablesByTenantIdBySpace',
		),
		modifyCommonVariablesByTenantIdBySpaceUsingPut: operation(
			'tenants.modifyCommonVariablesByTenantIdBySpaceUsingPut',
		),
		getProjectVariablesByTenantIdBySpace: operation(
			'tenants.getProjectVariablesByTenantIdBySpace',
		),
		modifyProjectVariablesByTenantIdBySpace: operation(
			'tenants.modifyProjectVariablesByTenantIdBySpace',
		),
		modifyProjectVariablesByTenantIdBySpaceUsingPut: operation(
			'tenants.modifyProjectVariablesByTenantIdBySpaceUsingPut',
		),
	},
	workerpools: {
		list: operation('workerpools.list'),
		get: operation('workerpools.get'),
		createWorkerPoolBySpace: operation('workerpools.createWorkerPoolBySpace'),
		getAllWorkerPoolsBySpace: operation('workerpools.getAllWorkerPoolsBySpace'),
		getDynamicWorkerTypesBySpace: operation(
			'workerpools.getDynamicWorkerTypesBySpace',
		),
		sortWorkerPoolsBySpace: operation('workerpools.sortWorkerPoolsBySpace'),
		getWorkerPoolsSummaryBySpace: operation(
			'workerpools.getWorkerPoolsSummaryBySpace',
		),
		getWorkerPoolSupportedTypesBySpace: operation(
			'workerpools.getWorkerPoolSupportedTypesBySpace',
		),
		modifyWorkerPoolBySpace: operation('workerpools.modifyWorkerPoolBySpace'),
		deleteWorkerPoolBySpace: operation('workerpools.deleteWorkerPoolBySpace'),
		getWorkersByWorkerPoolBySpace: operation(
			'workerpools.getWorkersByWorkerPoolBySpace',
		),
	},
	workers: {
		list: operation('workers.list'),
		get: operation('workers.get'),
		createWorkerBySpace: operation('workers.createWorkerBySpace'),
		getAllWorkersBySpace: operation('workers.getAllWorkersBySpace'),
		getWorkersV2BySpace: operation('workers.getWorkersV2BySpace'),
		modifyWorkerBySpace: operation('workers.modifyWorkerBySpace'),
		deleteWorkerBySpace: operation('workers.deleteWorkerBySpace'),
		getWorkerConnectionStatusBySpace: operation(
			'workers.getWorkerConnectionStatusBySpace',
		),
	},
	accounts: {
		getAccountsBySpace: operation('accounts.getAccountsBySpace'),
		createAccountBySpace: operation('accounts.createAccountBySpace'),
		getAllAccountsBySpace: operation('accounts.getAllAccountsBySpace'),
		modifyAccountBySpace: operation('accounts.modifyAccountBySpace'),
		getAccountByIdBySpace: operation('accounts.getAccountByIdBySpace'),
		deleteAccountBySpace: operation('accounts.deleteAccountBySpace'),
		getAccountCertificateBySpace: operation(
			'accounts.getAccountCertificateBySpace',
		),
		getAzureResourceGroupsListBySpace: operation(
			'accounts.getAzureResourceGroupsListBySpace',
		),
		getAzureStorageAccountsListBySpace: operation(
			'accounts.getAzureStorageAccountsListBySpace',
		),
		getAccountUsageBySpace: operation('accounts.getAccountUsageBySpace'),
		deleteAccountV1BySpace: operation('accounts.deleteAccountV1BySpace'),
		getAzureWebSitesListBySpace: operation(
			'accounts.getAzureWebSitesListBySpace',
		),
	},
	actionTemplates: {
		deleteActionTemplateByIdBySpace: operation(
			'actionTemplates.deleteActionTemplateByIdBySpace',
		),
		deleteActionTemplateByIdV1BySpace: operation(
			'actionTemplates.deleteActionTemplateByIdV1BySpace',
		),
	},
	approvalrules: {
		listApprovalRulesBySpace: operation(
			'approvalrules.listApprovalRulesBySpace',
		),
		createApprovalRuleBySpace: operation(
			'approvalrules.createApprovalRuleBySpace',
		),
		getApprovalRuleByIdBySpace: operation(
			'approvalrules.getApprovalRuleByIdBySpace',
		),
		modifyApprovalRuleBySpace: operation(
			'approvalrules.modifyApprovalRuleBySpace',
		),
		deleteApprovalRuleBySpace: operation(
			'approvalrules.deleteApprovalRuleBySpace',
		),
	},
	servertaskapprovals: {
		listApprovalsBySpace: operation('servertaskapprovals.listApprovalsBySpace'),
		createApprovalBySpace: operation(
			'servertaskapprovals.createApprovalBySpace',
		),
	},
	buildInformation: {
		getAllBuildInformationBySpace: operation(
			'buildInformation.getAllBuildInformationBySpace',
		),
		createBuildInformationBySpace: operation(
			'buildInformation.createBuildInformationBySpace',
		),
		bulkDeleteBuildInformationBySpace: operation(
			'buildInformation.bulkDeleteBuildInformationBySpace',
		),
		getBuildInformationByIdBySpace: operation(
			'buildInformation.getBuildInformationByIdBySpace',
		),
		deleteBuildInformationBySpace: operation(
			'buildInformation.deleteBuildInformationBySpace',
		),
	},
	channels: {
		createChannel_LegacyInferProjectBySpace: operation(
			'channels.createChannel_LegacyInferProjectBySpace',
		),
		getAllChannelsBySpace: operation('channels.getAllChannelsBySpace'),
		testChannelVersionRulesBySpace: operation(
			'channels.testChannelVersionRulesBySpace',
		),
		testChannelVersionRulesBySpaceUsingPost: operation(
			'channels.testChannelVersionRulesBySpaceUsingPost',
		),
		testChannelVersionRulesV1BySpace: operation(
			'channels.testChannelVersionRulesV1BySpace',
		),
		testChannelVersionRulesV1BySpaceUsingPost: operation(
			'channels.testChannelVersionRulesV1BySpaceUsingPost',
		),
		modifyChannel_LegacyInferProjectBySpace: operation(
			'channels.modifyChannel_LegacyInferProjectBySpace',
		),
		deleteChannel_LegacyInferProjectBySpace: operation(
			'channels.deleteChannel_LegacyInferProjectBySpace',
		),
		getReleasesForChannel_LegacyInferProjectBySpace: operation(
			'channels.getReleasesForChannel_LegacyInferProjectBySpace',
		),
	},
	dashboard: {
		getDashboardBySpace: operation('dashboard.getDashboardBySpace'),
		getDynamicDashboardBySpace: operation(
			'dashboard.getDynamicDashboardBySpace',
		),
	},
	dashboardconfiguration: {
		getDashboardConfigurationBySpace: operation(
			'dashboardconfiguration.getDashboardConfigurationBySpace',
		),
		modifyDashboardConfigurationBySpace: operation(
			'dashboardconfiguration.modifyDashboardConfigurationBySpace',
		),
	},
	deploymenttargettags: {
		getDeploymentTargetTagsBySpace: operation(
			'deploymenttargettags.getDeploymentTargetTagsBySpace',
		),
		createDeploymentTargetTagBySpace: operation(
			'deploymenttargettags.createDeploymentTargetTagBySpace',
		),
		deleteDeploymentTargetTagBySpace: operation(
			'deploymenttargettags.deleteDeploymentTargetTagBySpace',
		),
	},
	deploymentTargetTags: {
		getDeploymentTargetTagByTagBySpace: operation(
			'deploymentTargetTags.getDeploymentTargetTagByTagBySpace',
		),
	},
	events: {
		getEventsBySpace: operation('events.getEventsBySpace'),
		getEventAgentsBySpace: operation('events.getEventAgentsBySpace'),
		getEventCategoriesBySpace: operation('events.getEventCategoriesBySpace'),
		getEventDocumentTypesBySpace: operation(
			'events.getEventDocumentTypesBySpace',
		),
		getEventGroupsBySpace: operation('events.getEventGroupsBySpace'),
		getEventBySpace: operation('events.getEventBySpace'),
	},
	github: {
		getGitHubAppConnectionsBySpace: operation(
			'github.getGitHubAppConnectionsBySpace',
		),
		createGitHubAppConnectionBySpace: operation(
			'github.createGitHubAppConnectionBySpace',
		),
		getGitHubAppConnectionByIdBySpace: operation(
			'github.getGitHubAppConnectionByIdBySpace',
		),
		modifyGitHubAppConnectionBySpace: operation(
			'github.modifyGitHubAppConnectionBySpace',
		),
		deleteGitHubAppConnectionByIdBySpace: operation(
			'github.deleteGitHubAppConnectionByIdBySpace',
		),
		getGitHubAppInstallationsForUserBySpace: operation(
			'github.getGitHubAppInstallationsForUserBySpace',
		),
	},
	insights: {
		getInsightsReportsBySpace: operation('insights.getInsightsReportsBySpace'),
		createInsightsReportBySpace: operation(
			'insights.createInsightsReportBySpace',
		),
		createInsightsReportV1BySpace: operation(
			'insights.createInsightsReportV1BySpace',
		),
		getInsightsReportByIdBySpace: operation(
			'insights.getInsightsReportByIdBySpace',
		),
		modifyInsightsReportBySpace: operation(
			'insights.modifyInsightsReportBySpace',
		),
		deleteInsightsReportBySpace: operation(
			'insights.deleteInsightsReportBySpace',
		),
	},
	machineroles: {
		getAllMachineRolesBySpace: operation(
			'machineroles.getAllMachineRolesBySpace',
		),
		getAllMachineRolesV1BySpace: operation(
			'machineroles.getAllMachineRolesV1BySpace',
		),
	},
	nuget: {
		uploadNugetPackageBySpace: operation('nuget.uploadNugetPackageBySpace'),
	},
	observability: {
		registerKubernetesMonitorBySpace_Legacy0: operation(
			'observability.registerKubernetesMonitorBySpace_Legacy0',
		),
		registerKubernetesMonitorBySpace: operation(
			'observability.registerKubernetesMonitorBySpace',
		),
		getKubernetesMonitorByIdBySpace: operation(
			'observability.getKubernetesMonitorByIdBySpace',
		),
		deleteKubernetesMonitorByIdBySpace: operation(
			'observability.deleteKubernetesMonitorByIdBySpace',
		),
	},
	parentEnvironments: {
		createParentEnvironmentBySpace: operation(
			'parentEnvironments.createParentEnvironmentBySpace',
		),
		modifyParentEnvironmentBySpace: operation(
			'parentEnvironments.modifyParentEnvironmentBySpace',
		),
		getParentEnvironmentBySpace: operation(
			'parentEnvironments.getParentEnvironmentBySpace',
		),
		deleteParentEnvironmentBySpace: operation(
			'parentEnvironments.deleteParentEnvironmentBySpace',
		),
	},
	processtemplates: {
		getProcessTemplateByVersionMaskBySpace: operation(
			'processtemplates.getProcessTemplateByVersionMaskBySpace',
		),
	},
	progression: {
		getRunbookProgressionTaskRunsBySpace: operation(
			'progression.getRunbookProgressionTaskRunsBySpace',
		),
		getRunbookProgressionBySpace: operation(
			'progression.getRunbookProgressionBySpace',
		),
		getProjectProgressionBySpace_Legacy0: operation(
			'progression.getProjectProgressionBySpace_Legacy0',
		),
	},
	proxies: {
		getProxiesBySpace: operation('proxies.getProxiesBySpace'),
		createProxyBySpace: operation('proxies.createProxyBySpace'),
		getAllProxiesBySpace: operation('proxies.getAllProxiesBySpace'),
		getProxyByIdBySpace: operation('proxies.getProxyByIdBySpace'),
		modifyProxyBySpace: operation('proxies.modifyProxyBySpace'),
		deleteProxyBySpace: operation('proxies.deleteProxyBySpace'),
	},
	reporting: {
		getDeploymentsXmlReportBySpace: operation(
			'reporting.getDeploymentsXmlReportBySpace',
		),
	},
	retentionpolicies: {
		getDefaultRetentionPolicyByTypeBySpace: operation(
			'retentionpolicies.getDefaultRetentionPolicyByTypeBySpace',
		),
		modifyDefaultRetentionPolicyBySpace: operation(
			'retentionpolicies.modifyDefaultRetentionPolicyBySpace',
		),
	},
	runbookProcesses: {
		getRunbookProcessesBySpace: operation(
			'runbookProcesses.getRunbookProcessesBySpace',
		),
		getRunbookProcessByIdBySpace: operation(
			'runbookProcesses.getRunbookProcessByIdBySpace',
		),
		modifyRunbookProcessInDatabase_LegacyInferProjectBySpace: operation(
			'runbookProcesses.modifyRunbookProcessInDatabase_LegacyInferProjectBySpace',
		),
		getRunbookProcessSnapshotTemplate_LegacyInferProjectBySpace: operation(
			'runbookProcesses.getRunbookProcessSnapshotTemplate_LegacyInferProjectBySpace',
		),
	},
	runbookruns: {
		deleteRunbookRunBySpace: operation('runbookruns.deleteRunbookRunBySpace'),
	},
	runbooksnapshots: {
		deleteRunbookSnapshot_LegacyInferProjectBySpace: operation(
			'runbooksnapshots.deleteRunbookSnapshot_LegacyInferProjectBySpace',
		),
	},
	scopeduserroles: {
		getScopedUserRolesBySpace: operation(
			'scopeduserroles.getScopedUserRolesBySpace',
		),
		createScopedUserRoleBySpace: operation(
			'scopeduserroles.createScopedUserRoleBySpace',
		),
		getScopedUserRoleByIdBySpace: operation(
			'scopeduserroles.getScopedUserRoleByIdBySpace',
		),
		modifyScopedUserRoleBySpace: operation(
			'scopeduserroles.modifyScopedUserRoleBySpace',
		),
		deleteScopedUserRoleBySpace: operation(
			'scopeduserroles.deleteScopedUserRoleBySpace',
		),
	},
	subscriptions: {
		getSubscriptionsBySpace: operation('subscriptions.getSubscriptionsBySpace'),
		createSubscriptionBySpace: operation(
			'subscriptions.createSubscriptionBySpace',
		),
		getAllSubscriptionsBySpace: operation(
			'subscriptions.getAllSubscriptionsBySpace',
		),
		getSubscriptionByIdBySpace: operation(
			'subscriptions.getSubscriptionByIdBySpace',
		),
		modifySubscriptionBySpace: operation(
			'subscriptions.modifySubscriptionBySpace',
		),
		deleteSubscriptionBySpace: operation(
			'subscriptions.deleteSubscriptionBySpace',
		),
	},
	teammembership: {
		getTeamMembershipByUserIdBySpace_Legacy0: operation(
			'teammembership.getTeamMembershipByUserIdBySpace_Legacy0',
		),
		getTeamMembershipPreviewBySpace: operation(
			'teammembership.getTeamMembershipPreviewBySpace',
		),
	},
	tenantvariables: {
		getAllTenantVariablesBySpace: operation(
			'tenantvariables.getAllTenantVariablesBySpace',
		),
	},
	variables: {
		getAllVariablesBySpace: operation('variables.getAllVariablesBySpace'),
		getVariableNamesBySpace: operation('variables.getVariableNamesBySpace'),
		getVariableSetPreviewBySpace: operation(
			'variables.getVariableSetPreviewBySpace',
		),
		getVariableSetBySpace: operation('variables.getVariableSetBySpace'),
		modifyVariableSetBySpace: operation('variables.modifyVariableSetBySpace'),
	},
	workertaskleases: {
		getWorkerTaskLeasesBySpace: operation(
			'workertaskleases.getWorkerTaskLeasesBySpace',
		),
	},
	serverstatus: {
		getServerStatus: operation('serverstatus.getServerStatus'),
		getServerDocumentCounts: operation('serverstatus.getServerDocumentCounts'),
		triggerGarbageCollection: operation(
			'serverstatus.triggerGarbageCollection',
		),
		triggerGarbageCollectionV1: operation(
			'serverstatus.triggerGarbageCollectionV1',
		),
		getServerStatusHealth: operation('serverstatus.getServerStatusHealth'),
	},
};
