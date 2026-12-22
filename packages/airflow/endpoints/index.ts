import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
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
): CorsairEndpoint<ApacheAirflowContext, Input<K>, Output<K>> {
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
		if (!output.success && id === 'dags.list')
			throw new Error(
				'Unexpected connection check response. Paste only the server address.',
			);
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
		list: operation('dags.list'),
		getAssetQueuedEvents: operation('dags.getAssetQueuedEvents'),
		getAssetQueuedEvent: operation('dags.getAssetQueuedEvent'),
		getRun: operation('dags.getRun'),
		getRuns: operation('dags.getRuns'),
		getUpstreamAssetEvents: operation('dags.getUpstreamAssetEvents'),
		get: operation('dags.get'),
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
		getVersionDiff: operation('dags.getVersionDiff'),
		getVersion: operation('dags.getVersion'),
		getVersions: operation('dags.getVersions'),
		getHitlDetail: operation('dags.getHitlDetail'),
		getHitlDetailTryDetail: operation('dags.getHitlDetailTryDetail'),
		getHitlDetails: operation('dags.getHitlDetails'),
		setPaused: operation('dags.setPaused'),
		deleteAssetQueuedEvents: operation('dags.deleteAssetQueuedEvents'),
		deleteAssetQueuedEvent: operation('dags.deleteAssetQueuedEvent'),
		deleteRun: operation('dags.deleteRun'),
		patchRun: operation('dags.patchRun'),
		bulkRuns: operation('dags.bulkRuns'),
		clearDagRun: operation('dags.clearDagRun'),
		listRunsBatch: operation('dags.listRunsBatch'),
		clearDagRuns: operation('dags.clearDagRuns'),
		clearDagRunPartitions: operation('dags.clearDagRunPartitions'),
		update: operation('dags.update'),
		delete: operation('dags.delete'),
		getDetails: operation('dags.getDetails'),
		bulk: operation('dags.bulk'),
		favoriteDag: operation('dags.favoriteDag'),
		unfavoriteDag: operation('dags.unfavoriteDag'),
		clearTaskStateStore: operation('dags.clearTaskStateStore'),
		patchTaskStateStore: operation('dags.patchTaskStateStore'),
		deleteTaskStateStore: operation('dags.deleteTaskStateStore'),
		patchTaskInstance: operation('dags.patchTaskInstance'),
		deleteTaskInstance: operation('dags.deleteTaskInstance'),
		patchTaskInstanceByMapIndex: operation('dags.patchTaskInstanceByMapIndex'),
		bulkTaskInstances: operation('dags.bulkTaskInstances'),
		listTaskInstancesBatch: operation('dags.listTaskInstancesBatch'),
		clearTaskInstances: operation('dags.clearTaskInstances'),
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
		reparse: operation('dags.reparse'),
		updateHitlDetail: operation('dags.updateHitlDetail'),
		updateRunNote: operation('dags.updateRunNote'),
	},
	assets: {
		list: operation('assets.list'),
		getAliases: operation('assets.getAliases'),
		getEvents: operation('assets.getEvents'),
		getQueuedEvents: operation('assets.getQueuedEvents'),
		get: operation('assets.get'),
		listStateStore: operation('assets.listStateStore'),
		getStateStore: operation('assets.getStateStore'),
		getAlias: operation('assets.getAlias'),
		createEvent: operation('assets.createEvent'),
		materializeAsset: operation('assets.materializeAsset'),
		deleteQueuedEvents: operation('assets.deleteQueuedEvents'),
		clearAssetStateStore: operation('assets.clearAssetStateStore'),
		setStateStore: operation('assets.setStateStore'),
		deleteStateStore: operation('assets.deleteStateStore'),
	},
	backfills: {
		list: operation('backfills.list'),
		get: operation('backfills.get'),
		listDagRuns: operation('backfills.listDagRuns'),
		create: operation('backfills.create'),
		pauseBackfill: operation('backfills.pauseBackfill'),
		unpauseBackfill: operation('backfills.unpauseBackfill'),
		cancel: operation('backfills.cancel'),
		createDryRun: operation('backfills.createDryRun'),
	},
	dagBundles: {
		list: operation('dagBundles.list'),
		get: operation('dagBundles.get'),
		getFiles: operation('dagBundles.getFiles'),
	},
	dagStats: { list: operation('dagStats.list') },
	dagWarnings: { list: operation('dagWarnings.list') },
	jobs: { list: operation('jobs.list') },
	pools: {
		get: operation('pools.get'),
		list: operation('pools.list'),
		delete: operation('pools.delete'),
		update: operation('pools.update'),
		create: operation('pools.create'),
		bulk: operation('pools.bulk'),
	},
	dagTags: { list: operation('dagTags.list') },
	runs: { trigger: operation('runs.trigger') },
	connections: {
		delete: operation('connections.delete'),
		update: operation('connections.update'),
		create: operation('connections.create'),
		bulk: operation('connections.bulk'),
		createDefaultConnections: operation('connections.createDefaultConnections'),
		list: operation('connections.list'),
		get: operation('connections.get'),
	},
	eventLogs: {
		get: operation('eventLogs.get'),
		list: operation('eventLogs.list'),
	},
	importErrors: {
		get: operation('importErrors.get'),
		list: operation('importErrors.list'),
	},
	plugins: {
		list: operation('plugins.list'),
		importErrors: operation('plugins.importErrors'),
	},
	providers: { list: operation('providers.list') },
	variables: {
		delete: operation('variables.delete'),
		update: operation('variables.update'),
		create: operation('variables.create'),
		bulk: operation('variables.bulk'),
		list: operation('variables.list'),
		get: operation('variables.get'),
	},
	monitor: { getHealth: operation('monitor.getHealth') },
	version: { list: operation('version.list') },
	tasks: { downloadLog: operation('tasks.downloadLog') },
	xcom: { list: operation('xcom.list'), get: operation('xcom.get') },
};
