import { logEventFromContext } from 'corsair/core';
import type { CloroContext, CloroEndpoints } from '..';
import { makeCloroRequest } from '../client';
import { CloroEndpointInputSchemas, CloroEndpointOutputSchemas } from './types';

// cloro keeps one task queue per account. On Corsair's key that queue holds
// every customer's tasks, so none of these run under managed pricing.
function requireOwnKey(ctx: CloroContext, operation: string) {
	if (ctx.options.authType === 'managed_pricing') {
		throw new Error(
			`cloro: ${operation} uses the task queue of the cloro account behind the key, so it isn't available with authType 'managed_pricing'. Use the matching monitor call, or your own key (authType 'api_key').`,
		);
	}
}

export const create: CloroEndpoints['tasksCreate'] = async (ctx, input) => {
	requireOwnKey(ctx, 'tasks.create');
	const parsed = CloroEndpointInputSchemas.tasksCreate.parse(input);
	const result = CloroEndpointOutputSchemas.tasksCreate.parse(
		await makeCloroRequest('v1/async/task', ctx.key, {
			method: 'POST',
			body: parsed,
			replayable: false,
		}),
	);
	await logEventFromContext(
		ctx,
		'cloro.tasks.create',
		{ taskType: parsed.taskType, taskId: result.task.id },
		'completed',
	);
	return result;
};

export const createBatch: CloroEndpoints['tasksCreateBatch'] = async (
	ctx,
	input,
) => {
	requireOwnKey(ctx, 'tasks.createBatch');
	const { tasks } = CloroEndpointInputSchemas.tasksCreateBatch.parse(input);
	const result = CloroEndpointOutputSchemas.tasksCreateBatch.parse(
		await makeCloroRequest('v1/async/task/batch', ctx.key, {
			method: 'POST',
			body: tasks,
			replayable: false,
		}),
	);
	await logEventFromContext(
		ctx,
		'cloro.tasks.createBatch',
		{ succeeded: result.summary.succeeded, failed: result.summary.failed },
		'completed',
	);
	return result;
};

export const get: CloroEndpoints['tasksGet'] = async (ctx, input) => {
	requireOwnKey(ctx, 'tasks.get');
	const { taskId } = CloroEndpointInputSchemas.tasksGet.parse(input);
	const result = CloroEndpointOutputSchemas.tasksGet.parse(
		await makeCloroRequest(`v1/async/task/${taskId}`, ctx.key),
	);
	await logEventFromContext(
		ctx,
		'cloro.tasks.get',
		{ taskId, status: result.task.status },
		'completed',
	);
	return result;
};

export const queueStatus: CloroEndpoints['tasksQueueStatus'] = async (
	ctx,
	input,
) => {
	requireOwnKey(ctx, 'tasks.queueStatus');
	CloroEndpointInputSchemas.tasksQueueStatus.parse(input ?? {});
	const result = CloroEndpointOutputSchemas.tasksQueueStatus.parse(
		await makeCloroRequest('v1/async/status', ctx.key),
	);
	await logEventFromContext(
		ctx,
		'cloro.tasks.queueStatus',
		{ queued: result.queuedTasks, processing: result.processingTasks },
		'completed',
	);
	return result;
};

export const clearQueue: CloroEndpoints['tasksClearQueue'] = async (
	ctx,
	input,
) => {
	requireOwnKey(ctx, 'tasks.clearQueue');
	CloroEndpointInputSchemas.tasksClearQueue.parse(input ?? {});
	const result = CloroEndpointOutputSchemas.tasksClearQueue.parse(
		await makeCloroRequest('v1/async/queue', ctx.key, { method: 'DELETE' }),
	);
	await logEventFromContext(
		ctx,
		'cloro.tasks.clearQueue',
		{ cleared: result.cleared },
		'completed',
	);
	return result;
};
