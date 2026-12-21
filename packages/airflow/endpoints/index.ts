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
	},
	assets: {
		getAssets: operation('assets.getAssets'),
		getAssetAliases: operation('assets.getAssetAliases'),
		getAssetEvents: operation('assets.getAssetEvents'),
		getAssetQueuedEvents: operation('assets.getAssetQueuedEvents'),
		getAsset: operation('assets.getAsset'),
		listAssetStateStore: operation('assets.listAssetStateStore'),
		getAssetStateStore: operation('assets.getAssetStateStore'),
	},
	backfills: {
		listBackfills: operation('backfills.listBackfills'),
		getBackfill: operation('backfills.getBackfill'),
		listBackfillDagRuns: operation('backfills.listBackfillDagRuns'),
	},
	dagBundles: {
		getDagBundles: operation('dagBundles.getDagBundles'),
		getDagBundle: operation('dagBundles.getDagBundle'),
	},
	dagStats: { getDagStats: operation('dagStats.getDagStats') },
	dagWarnings: { listDagWarnings: operation('dagWarnings.listDagWarnings') },
	jobs: { getJobs: operation('jobs.getJobs') },
	pools: {
		getPool: operation('pools.getPool'),
		getPools: operation('pools.getPools'),
	},
	triggers: {
		getTriggers: operation('triggers.getTriggers'),
		getTrigger: operation('triggers.getTrigger'),
	},
	dagTags: { getDagTags: operation('dagTags.getDagTags') },
	runs: { trigger: operation('runs.trigger') },
};
