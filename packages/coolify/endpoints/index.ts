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
		getApplicationByUuid: operation('applications.getApplicationByUuid'),
		deleteApplicationByUuid: operation('applications.deleteApplicationByUuid'),
		updateApplicationByUuid: operation('applications.updateApplicationByUuid'),
		startApplicationByUuid: operation('applications.startApplicationByUuid'),
		stopApplicationByUuid: operation('applications.stopApplicationByUuid'),
		restartApplicationByUuid: operation(
			'applications.restartApplicationByUuid',
		),
		moveApplicationByUuid: operation('applications.moveApplicationByUuid'),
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
		getApplicationVulnerabilities: operation(
			'applications.getApplicationVulnerabilities',
		),
	},
	databases: {
		getDatabaseImport: operation('databases.getDatabaseImport'),
		listDatabases: operation('databases.listDatabases'),
		getDatabaseByUuid: operation('databases.getDatabaseByUuid'),
		deleteDatabaseByUuid: operation('databases.deleteDatabaseByUuid'),
		moveDatabaseByUuid: operation('databases.moveDatabaseByUuid'),
		startDatabaseByUuid: operation('databases.startDatabaseByUuid'),
		stopDatabaseByUuid: operation('databases.stopDatabaseByUuid'),
		restartDatabaseByUuid: operation('databases.restartDatabaseByUuid'),
		listTagsByDatabaseUuid: operation('databases.listTagsByDatabaseUuid'),
		createTagByDatabaseUuid: operation('databases.createTagByDatabaseUuid'),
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
		listServerRegistries: operation('servers.listServerRegistries'),
		loginServerRegistry: operation('servers.loginServerRegistry'),
		checkServerRegistryLogin: operation('servers.checkServerRegistryLogin'),
		logoutServerRegistry: operation('servers.logoutServerRegistry'),
		getServerLogDrains: operation('servers.getServerLogDrains'),
		getServerSentinel: operation('servers.getServerSentinel'),
		listServers: operation('servers.listServers'),
		createServer: operation('servers.createServer'),
		getServerByUuid: operation('servers.getServerByUuid'),
		deleteServerByUuid: operation('servers.deleteServerByUuid'),
		updateServerByUuid: operation('servers.updateServerByUuid'),
		getResourcesByServerUuid: operation('servers.getResourcesByServerUuid'),
		getDomainsByServerUuid: operation('servers.getDomainsByServerUuid'),
	},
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
		listServiceApplicationsByServiceUuid: operation(
			'services.listServiceApplicationsByServiceUuid',
		),
		getServiceApplicationByServiceAndAppUuid: operation(
			'services.getServiceApplicationByServiceAndAppUuid',
		),
		patchServiceApplicationByServiceAndAppUuid: operation(
			'services.patchServiceApplicationByServiceAndAppUuid',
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
		getServiceDatabaseImport: operation('services.getServiceDatabaseImport'),
		listServiceDatabasesByServiceUuid: operation(
			'services.listServiceDatabasesByServiceUuid',
		),
		getServiceDatabaseByServiceAndDatabaseUuid: operation(
			'services.getServiceDatabaseByServiceAndDatabaseUuid',
		),
		patchServiceDatabaseByServiceAndDatabaseUuid: operation(
			'services.patchServiceDatabaseByServiceAndDatabaseUuid',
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
		moveServiceByUuid: operation('services.moveServiceByUuid'),
		startServiceByUuid: operation('services.startServiceByUuid'),
		stopServiceByUuid: operation('services.stopServiceByUuid'),
		restartServiceByUuid: operation('services.restartServiceByUuid'),
		listTagsByServiceUuid: operation('services.listTagsByServiceUuid'),
		createTagByServiceUuid: operation('services.createTagByServiceUuid'),
		getServiceVulnerabilities: operation('services.getServiceVulnerabilities'),
	},
	projects: {
		list: operation('projects.list'),
		createProject: operation('projects.createProject'),
		getProjectByUuid: operation('projects.getProjectByUuid'),
		deleteProjectByUuid: operation('projects.deleteProjectByUuid'),
		updateProjectByUuid: operation('projects.updateProjectByUuid'),
	},
	resources: { listResources: operation('resources.listResources') },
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
};
