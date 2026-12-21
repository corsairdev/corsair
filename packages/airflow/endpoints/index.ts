import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ApacheAirflowContext } from '../index';
import { routes } from './routes';
import {
	airflowEndpointInputSchemas as inputs,
	airflowEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ApacheAirflowContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error('Invalid ApacheAirflow ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty ApacheAirflow ' +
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
	dags: {
		getDags: operation('dags.getDags'),
		getDagAssetQueuedEvents: operation('dags.getDagAssetQueuedEvents'),
		getDagAssetQueuedEvent: operation('dags.getDagAssetQueuedEvent'),
		getDagRun: operation('dags.getDagRun'),
		getDagRuns: operation('dags.getDagRuns'),
		getUpstreamAssetEvents: operation('dags.getUpstreamAssetEvents'),
		getDag: operation('dags.getDag'),
		getExtraLinks: operation('dags.getExtraLinks'),
		listTaskStateStore: operation('dags.listTaskStateStore'),
		getTaskStateStore: operation('dags.getTaskStateStore'),
		getTaskInstance: operation('dags.getTaskInstance'),
		getMappedTaskInstances: operation('dags.getMappedTaskInstances'),
		getTaskInstanceDependenciesByMapIndex: operation(
			'dags.getTaskInstanceDependenciesByMapIndex',
		),
		getTaskInstanceDependencies: operation('dags.getTaskInstanceDependencies'),
		getTaskInstanceTries: operation('dags.getTaskInstanceTries'),
		getMappedTaskInstanceTries: operation('dags.getMappedTaskInstanceTries'),
		getMappedTaskInstance: operation('dags.getMappedTaskInstance'),
		getTaskInstances: operation('dags.getTaskInstances'),
		getTaskInstanceTryDetails: operation('dags.getTaskInstanceTryDetails'),
		getMappedTaskInstanceTryDetails: operation(
			'dags.getMappedTaskInstanceTryDetails',
		),
		getTasks: operation('dags.getTasks'),
		getTask: operation('dags.getTask'),
		getDagVersionDiff: operation('dags.getDagVersionDiff'),
		getDagVersion: operation('dags.getDagVersion'),
		getDagVersions: operation('dags.getDagVersions'),
		getHitlDetail: operation('dags.getHitlDetail'),
		getHitlDetailTryDetail: operation('dags.getHitlDetailTryDetail'),
		getHitlDetails: operation('dags.getHitlDetails'),
		setPaused: operation('dags.setPaused'),
		deleteDagAssetQueuedEvents: operation('dags.deleteDagAssetQueuedEvents'),
		deleteDagAssetQueuedEvent: operation('dags.deleteDagAssetQueuedEvent'),
		deleteDagRun: operation('dags.deleteDagRun'),
		patchDagRun: operation('dags.patchDagRun'),
		bulkDagRuns: operation('dags.bulkDagRuns'),
		clearDagRun: operation('dags.clearDagRun'),
		getListDagRunsBatch: operation('dags.getListDagRunsBatch'),
		clearDagRuns: operation('dags.clearDagRuns'),
		clearDagRunPartitions: operation('dags.clearDagRunPartitions'),
		patchDags: operation('dags.patchDags'),
		deleteDag: operation('dags.deleteDag'),
		getDagDetails: operation('dags.getDagDetails'),
		bulkDags: operation('dags.bulkDags'),
		favoriteDag: operation('dags.favoriteDag'),
		unfavoriteDag: operation('dags.unfavoriteDag'),
		clearTaskStateStore: operation('dags.clearTaskStateStore'),
		setTaskStateStore: operation('dags.setTaskStateStore'),
		patchTaskStateStore: operation('dags.patchTaskStateStore'),
		deleteTaskStateStore: operation('dags.deleteTaskStateStore'),
		patchTaskInstance: operation('dags.patchTaskInstance'),
		deleteTaskInstance: operation('dags.deleteTaskInstance'),
		patchTaskInstanceByMapIndex: operation('dags.patchTaskInstanceByMapIndex'),
		bulkTaskInstances: operation('dags.bulkTaskInstances'),
		getTaskInstancesBatch: operation('dags.getTaskInstancesBatch'),
		postClearTaskInstances: operation('dags.postClearTaskInstances'),
		patchTaskGroupInstances: operation('dags.patchTaskGroupInstances'),
		patchTaskGroupInstancesDryRun: operation(
			'dags.patchTaskGroupInstancesDryRun',
		),
		patchTaskInstanceDryRunByMapIndex: operation(
			'dags.patchTaskInstanceDryRunByMapIndex',
		),
		patchTaskInstanceDryRun: operation('dags.patchTaskInstanceDryRun'),
		getLog: operation('dags.getLog'),
		getExternalLogUrl: operation('dags.getExternalLogUrl'),
		updateHitlDetail: operation('dags.updateHitlDetail'),
	},
	assets: {
		getAssets: operation('assets.getAssets'),
		getAssetAliases: operation('assets.getAssetAliases'),
		getAssetEvents: operation('assets.getAssetEvents'),
		getAssetQueuedEvents: operation('assets.getAssetQueuedEvents'),
		getAsset: operation('assets.getAsset'),
		listAssetStateStore: operation('assets.listAssetStateStore'),
		getAssetStateStore: operation('assets.getAssetStateStore'),
		getAssetAlias: operation('assets.getAssetAlias'),
		createAssetEvent: operation('assets.createAssetEvent'),
		materializeAsset: operation('assets.materializeAsset'),
		deleteAssetQueuedEvents: operation('assets.deleteAssetQueuedEvents'),
		clearAssetStateStore: operation('assets.clearAssetStateStore'),
		setAssetStateStore: operation('assets.setAssetStateStore'),
		deleteAssetStateStore: operation('assets.deleteAssetStateStore'),
	},
	backfills: {
		listBackfills: operation('backfills.listBackfills'),
		getBackfill: operation('backfills.getBackfill'),
		listBackfillDagRuns: operation('backfills.listBackfillDagRuns'),
		createBackfill: operation('backfills.createBackfill'),
		pauseBackfill: operation('backfills.pauseBackfill'),
		unpauseBackfill: operation('backfills.unpauseBackfill'),
		cancelBackfill: operation('backfills.cancelBackfill'),
		createBackfillDryRun: operation('backfills.createBackfillDryRun'),
	},
	dagBundles: {
		getDagBundles: operation('dagBundles.getDagBundles'),
		getDagBundle: operation('dagBundles.getDagBundle'),
		getDagBundleFiles: operation('dagBundles.getDagBundleFiles'),
	},
	dagStats: { getDagStats: operation('dagStats.getDagStats') },
	dagWarnings: { listDagWarnings: operation('dagWarnings.listDagWarnings') },
	jobs: { getJobs: operation('jobs.getJobs') },
	pools: {
		getPool: operation('pools.getPool'),
		getPools: operation('pools.getPools'),
		deletePool: operation('pools.deletePool'),
		patchPool: operation('pools.patchPool'),
		postPool: operation('pools.postPool'),
		bulkPools: operation('pools.bulkPools'),
	},
	dagTags: { getDagTags: operation('dagTags.getDagTags') },
	runs: { trigger: operation('runs.trigger') },
	connections: {
		deleteConnection: operation('connections.deleteConnection'),
		patchConnection: operation('connections.patchConnection'),
		postConnection: operation('connections.postConnection'),
		bulkConnections: operation('connections.bulkConnections'),
		createDefaultConnections: operation('connections.createDefaultConnections'),
	},
	eventLogs: {
		getEventLog: operation('eventLogs.getEventLog'),
		getEventLogs: operation('eventLogs.getEventLogs'),
	},
	importErrors: {
		getImportError: operation('importErrors.getImportError'),
		getImportErrors: operation('importErrors.getImportErrors'),
	},
	plugins: {
		getPlugins: operation('plugins.getPlugins'),
		importErrors: operation('plugins.importErrors'),
	},
	providers: { getProviders: operation('providers.getProviders') },
	variables: {
		deleteVariable: operation('variables.deleteVariable'),
		patchVariable: operation('variables.patchVariable'),
		postVariable: operation('variables.postVariable'),
		bulkVariables: operation('variables.bulkVariables'),
	},
	parseDagFile: { reparseDagFile: operation('parseDagFile.reparseDagFile') },
	monitor: { getHealth: operation('monitor.getHealth') },
	version: { getVersion: operation('version.getVersion') },
};
