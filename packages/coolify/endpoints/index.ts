import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { CoolifyContext } from '../index';
import { routes } from './routes';
import {
	coolifyEndpointInputSchemas as inputs,
	coolifyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<CoolifyContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Coolify ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Coolify ' +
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
	applications: {
		listPreviewDeploymentsByApplicationUuid: operation(
			'applications.listPreviewDeploymentsByApplicationUuid',
		),
		createPreviewDeploymentByApplicationUuid: operation(
			'applications.createPreviewDeploymentByApplicationUuid',
		),
		getPreviewDeploymentByPullRequestId: operation(
			'applications.getPreviewDeploymentByPullRequestId',
		),
		deletePreviewDeploymentByPullRequestId: operation(
			'applications.deletePreviewDeploymentByPullRequestId',
		),
		listApplications: operation('applications.listApplications'),
		createPublicApplication: operation('applications.createPublicApplication'),
		createPrivateGithubAppApplication: operation(
			'applications.createPrivateGithubAppApplication',
		),
		createPrivateGiteaAppApplication: operation(
			'applications.createPrivateGiteaAppApplication',
		),
		createPrivateDeployKeyApplication: operation(
			'applications.createPrivateDeployKeyApplication',
		),
		createDockerfileApplication: operation(
			'applications.createDockerfileApplication',
		),
		createDockerimageApplication: operation(
			'applications.createDockerimageApplication',
		),
		getApplicationByUuid: operation('applications.getApplicationByUuid'),
		deleteApplicationByUuid: operation('applications.deleteApplicationByUuid'),
		updateApplicationByUuid: operation('applications.updateApplicationByUuid'),
		getApplicationLogsByUuid: operation(
			'applications.getApplicationLogsByUuid',
		),
		getPreviewApplicationLogsByPullRequestId: operation(
			'applications.getPreviewApplicationLogsByPullRequestId',
		),
		startApplicationByUuid: operation('applications.startApplicationByUuid'),
		stopApplicationByUuid: operation('applications.stopApplicationByUuid'),
		restartApplicationByUuid: operation(
			'applications.restartApplicationByUuid',
		),
		moveApplicationByUuid: operation('applications.moveApplicationByUuid'),
		listStoragesByApplicationUuid: operation(
			'applications.listStoragesByApplicationUuid',
		),
		createStorageByApplicationUuid: operation(
			'applications.createStorageByApplicationUuid',
		),
		updateStorageByApplicationUuid: operation(
			'applications.updateStorageByApplicationUuid',
		),
		deleteStorageByApplicationUuid: operation(
			'applications.deleteStorageByApplicationUuid',
		),
		listTagsByApplicationUuid: operation(
			'applications.listTagsByApplicationUuid',
		),
		createTagByApplicationUuid: operation(
			'applications.createTagByApplicationUuid',
		),
		cloneApplicationByUuid: operation('applications.cloneApplicationByUuid'),
		listApplicationRollbackImages: operation(
			'applications.listApplicationRollbackImages',
		),
		rollbackApplicationByUuid: operation(
			'applications.rollbackApplicationByUuid',
		),
		getApplicationDns: operation('applications.getApplicationDns'),
		createApplicationDnsRecord: operation(
			'applications.createApplicationDnsRecord',
		),
		replaceApplicationDnsRecord: operation(
			'applications.replaceApplicationDnsRecord',
		),
		releaseApplicationDnsRecord: operation(
			'applications.releaseApplicationDnsRecord',
		),
		listScheduledTasksByApplicationUuid: operation(
			'applications.listScheduledTasksByApplicationUuid',
		),
		createScheduledTaskByApplicationUuid: operation(
			'applications.createScheduledTaskByApplicationUuid',
		),
		deleteScheduledTaskByApplicationUuid: operation(
			'applications.deleteScheduledTaskByApplicationUuid',
		),
		updateScheduledTaskByApplicationUuid: operation(
			'applications.updateScheduledTaskByApplicationUuid',
		),
		listScheduledTaskExecutionsByApplicationUuid: operation(
			'applications.listScheduledTaskExecutionsByApplicationUuid',
		),
		setApplicationStorageBackupSchedule: operation(
			'applications.setApplicationStorageBackupSchedule',
		),
		listApplicationStorageBackupExecutions: operation(
			'applications.listApplicationStorageBackupExecutions',
		),
		runApplicationStorageBackup: operation(
			'applications.runApplicationStorageBackup',
		),
		getApplicationVulnerabilities: operation(
			'applications.getApplicationVulnerabilities',
		),
	},
	databases: {
		listDatabases: operation('databases.listDatabases'),
		getDatabaseBackupsByUuid: operation('databases.getDatabaseBackupsByUuid'),
		createDatabaseBackup: operation('databases.createDatabaseBackup'),
		getDatabaseByUuid: operation('databases.getDatabaseByUuid'),
		deleteDatabaseByUuid: operation('databases.deleteDatabaseByUuid'),
		deleteBackupConfigurationByUuid: operation(
			'databases.deleteBackupConfigurationByUuid',
		),
		getDatabaseLogsByUuid: operation('databases.getDatabaseLogsByUuid'),
		deleteBackupExecutionByUuid: operation(
			'databases.deleteBackupExecutionByUuid',
		),
		listBackupExecutions: operation('databases.listBackupExecutions'),
		moveDatabaseByUuid: operation('databases.moveDatabaseByUuid'),
		startDatabaseByUuid: operation('databases.startDatabaseByUuid'),
		stopDatabaseByUuid: operation('databases.stopDatabaseByUuid'),
		restartDatabaseByUuid: operation('databases.restartDatabaseByUuid'),
		listStoragesByDatabaseUuid: operation(
			'databases.listStoragesByDatabaseUuid',
		),
		createStorageByDatabaseUuid: operation(
			'databases.createStorageByDatabaseUuid',
		),
		updateStorageByDatabaseUuid: operation(
			'databases.updateStorageByDatabaseUuid',
		),
		deleteStorageByDatabaseUuid: operation(
			'databases.deleteStorageByDatabaseUuid',
		),
		listTagsByDatabaseUuid: operation('databases.listTagsByDatabaseUuid'),
		createTagByDatabaseUuid: operation('databases.createTagByDatabaseUuid'),
		setDatabaseStorageBackupSchedule: operation(
			'databases.setDatabaseStorageBackupSchedule',
		),
		listDatabaseStorageBackupExecutions: operation(
			'databases.listDatabaseStorageBackupExecutions',
		),
		runDatabaseStorageBackup: operation('databases.runDatabaseStorageBackup'),
		getDatabaseVulnerabilities: operation(
			'databases.getDatabaseVulnerabilities',
		),
	},
	deployments: {
		listDeployments: operation('deployments.listDeployments'),
		getDeploymentByUuid: operation('deployments.getDeploymentByUuid'),
		cancelDeploymentByUuid: operation('deployments.cancelDeploymentByUuid'),
		listDeploymentsByAppUuid: operation('deployments.listDeploymentsByAppUuid'),
	},
	deploy: { deployByTagOrUuid: operation('deploy.deployByTagOrUuid') },
	destinations: {
		listDestinations: operation('destinations.listDestinations'),
		getDestinationByUuid: operation('destinations.getDestinationByUuid'),
		deleteDestinationByUuid: operation('destinations.deleteDestinationByUuid'),
		updateDestinationByUuid: operation('destinations.updateDestinationByUuid'),
	},
	servers: {
		listServerDestinations: operation('servers.listServerDestinations'),
		createServerDestination: operation('servers.createServerDestination'),
		createHetznerServer: operation('servers.createHetznerServer'),
		getServerDockerCleanup: operation('servers.getServerDockerCleanup'),
		updateServerDockerCleanup: operation('servers.updateServerDockerCleanup'),
		runServerDockerCleanup: operation('servers.runServerDockerCleanup'),
		listServerDockerCleanupExecutions: operation(
			'servers.listServerDockerCleanupExecutions',
		),
		getServerProxy: operation('servers.getServerProxy'),
		updateServerProxy: operation('servers.updateServerProxy'),
		restartServerProxy: operation('servers.restartServerProxy'),
		getServerSentinel: operation('servers.getServerSentinel'),
		listServers: operation('servers.listServers'),
		createServer: operation('servers.createServer'),
		getServerByUuid: operation('servers.getServerByUuid'),
		deleteServerByUuid: operation('servers.deleteServerByUuid'),
		updateServerByUuid: operation('servers.updateServerByUuid'),
		getResourcesByServerUuid: operation('servers.getResourcesByServerUuid'),
		getDomainsByServerUuid: operation('servers.getDomainsByServerUuid'),
		validateServerByUuid: operation('servers.validateServerByUuid'),
		resetServerHostKeyByUuid: operation('servers.resetServerHostKeyByUuid'),
	},
	dns: { listDnsZones: operation('dns.listDnsZones') },
	services: {
		getServiceDns: operation('services.getServiceDns'),
		createServiceDnsRecord: operation('services.createServiceDnsRecord'),
		replaceServiceDnsRecord: operation('services.replaceServiceDnsRecord'),
		releaseServiceDnsRecord: operation('services.releaseServiceDnsRecord'),
		listScheduledTasksByServiceUuid: operation(
			'services.listScheduledTasksByServiceUuid',
		),
		createScheduledTaskByServiceUuid: operation(
			'services.createScheduledTaskByServiceUuid',
		),
		deleteScheduledTaskByServiceUuid: operation(
			'services.deleteScheduledTaskByServiceUuid',
		),
		updateScheduledTaskByServiceUuid: operation(
			'services.updateScheduledTaskByServiceUuid',
		),
		listScheduledTaskExecutionsByServiceUuid: operation(
			'services.listScheduledTaskExecutionsByServiceUuid',
		),
		listServiceApplicationsByServiceUuid: operation(
			'services.listServiceApplicationsByServiceUuid',
		),
		getServiceApplicationByServiceAndAppUuid: operation(
			'services.getServiceApplicationByServiceAndAppUuid',
		),
		patchServiceApplicationByServiceAndAppUuid: operation(
			'services.patchServiceApplicationByServiceAndAppUuid',
		),
		getServiceApplicationLogsByServiceAndAppUuid: operation(
			'services.getServiceApplicationLogsByServiceAndAppUuid',
		),
		postServiceApplicationLogsByServiceAndAppUuid: operation(
			'services.postServiceApplicationLogsByServiceAndAppUuid',
		),
		postStartServiceApplicationByServiceAndAppUuid: operation(
			'services.postStartServiceApplicationByServiceAndAppUuid',
		),
		postRestartServiceApplicationByServiceAndAppUuid: operation(
			'services.postRestartServiceApplicationByServiceAndAppUuid',
		),
		postStopServiceApplicationByServiceAndAppUuid: operation(
			'services.postStopServiceApplicationByServiceAndAppUuid',
		),
		listServiceDatabasesByServiceUuid: operation(
			'services.listServiceDatabasesByServiceUuid',
		),
		getServiceDatabaseByServiceAndDatabaseUuid: operation(
			'services.getServiceDatabaseByServiceAndDatabaseUuid',
		),
		patchServiceDatabaseByServiceAndDatabaseUuid: operation(
			'services.patchServiceDatabaseByServiceAndDatabaseUuid',
		),
		getServiceDatabaseLogsByServiceAndDatabaseUuid: operation(
			'services.getServiceDatabaseLogsByServiceAndDatabaseUuid',
		),
		startServiceDatabaseByServiceAndDatabaseUuid: operation(
			'services.startServiceDatabaseByServiceAndDatabaseUuid',
		),
		restartServiceDatabaseByServiceAndDatabaseUuid: operation(
			'services.restartServiceDatabaseByServiceAndDatabaseUuid',
		),
		stopServiceDatabaseByServiceAndDatabaseUuid: operation(
			'services.stopServiceDatabaseByServiceAndDatabaseUuid',
		),
		listServices: operation('services.listServices'),
		createService: operation('services.createService'),
		getServiceByUuid: operation('services.getServiceByUuid'),
		deleteServiceByUuid: operation('services.deleteServiceByUuid'),
		updateServiceByUuid: operation('services.updateServiceByUuid'),
		getServiceLogsByUuid: operation('services.getServiceLogsByUuid'),
		moveServiceByUuid: operation('services.moveServiceByUuid'),
		startServiceByUuid: operation('services.startServiceByUuid'),
		stopServiceByUuid: operation('services.stopServiceByUuid'),
		restartServiceByUuid: operation('services.restartServiceByUuid'),
		listStoragesByServiceUuid: operation('services.listStoragesByServiceUuid'),
		createStorageByServiceUuid: operation(
			'services.createStorageByServiceUuid',
		),
		updateStorageByServiceUuid: operation(
			'services.updateStorageByServiceUuid',
		),
		deleteStorageByServiceUuid: operation(
			'services.deleteStorageByServiceUuid',
		),
		listTagsByServiceUuid: operation('services.listTagsByServiceUuid'),
		createTagByServiceUuid: operation('services.createTagByServiceUuid'),
		setServiceStorageBackupSchedule: operation(
			'services.setServiceStorageBackupSchedule',
		),
		listServiceStorageBackupExecutions: operation(
			'services.listServiceStorageBackupExecutions',
		),
		runServiceStorageBackup: operation('services.runServiceStorageBackup'),
		getServiceVulnerabilities: operation('services.getServiceVulnerabilities'),
	},
	hetzner: {
		getHetznerLocations: operation('hetzner.getHetznerLocations'),
		getHetznerServerTypes: operation('hetzner.getHetznerServerTypes'),
		getHetznerImages: operation('hetzner.getHetznerImages'),
		getHetznerSshKeys: operation('hetzner.getHetznerSshKeys'),
		getHetznerFirewalls: operation('hetzner.getHetznerFirewalls'),
		getHetznerNetworks: operation('hetzner.getHetznerNetworks'),
	},
	disable: { disableApi: operation('disable.disableApi') },
	mcp: {
		enableMcp: operation('mcp.enableMcp'),
		disableMcp: operation('mcp.disableMcp'),
	},
	projects: {
		list: operation('projects.list'),
		createProject: operation('projects.createProject'),
		getProjectByUuid: operation('projects.getProjectByUuid'),
		deleteProjectByUuid: operation('projects.deleteProjectByUuid'),
		updateProjectByUuid: operation('projects.updateProjectByUuid'),
		getEnvironmentByNameOrUuid: operation(
			'projects.getEnvironmentByNameOrUuid',
		),
		getEnvironments: operation('projects.getEnvironments'),
		createEnvironment: operation('projects.createEnvironment'),
		deleteEnvironment: operation('projects.deleteEnvironment'),
		updateEnvironment: operation('projects.updateEnvironment'),
	},
	resources: { listResources: operation('resources.listResources') },
	resourceType: {
		getSecretManagerSource: operation('resourceType.getSecretManagerSource'),
		listSecretManagerKeys: operation('resourceType.listSecretManagerKeys'),
	},
	tags: {
		listTags: operation('tags.listTags'),
		createTag: operation('tags.createTag'),
		deleteTagByUuid: operation('tags.deleteTagByUuid'),
		updateTagByUuid: operation('tags.updateTagByUuid'),
	},
	teams: {
		listTeams: operation('teams.listTeams'),
		getTeamById: operation('teams.getTeamById'),
		getMembersByTeamId: operation('teams.getMembersByTeamId'),
	},
	team: {
		getTokenTeam: operation('team.getTokenTeam'),
		updateTokenTeam: operation('team.updateTokenTeam'),
		getTokenTeamMembers: operation('team.getTokenTeamMembers'),
	},
	vulnerabilities: {
		listVulnerabilities: operation('vulnerabilities.listVulnerabilities'),
	},
};
