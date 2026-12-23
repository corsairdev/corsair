import { logEventFromContext } from 'corsair/core';
import type { CloroContext, CloroEndpoints } from '..';
import { makeCloroRequest } from '../client';
import { CloroEndpointInputSchemas, CloroEndpointOutputSchemas } from './types';

// cloro keeps one task queue per account. With your own key it is yours alone
// and everything here works. On Corsair's key it holds every customer's tasks:
// Hub ties each task to the customer who started it, so tasks.create and
// tasks.get work, and what reaches the whole queue does not.
function requireOwnKey(ctx: CloroContext, what: string, instead = '') {
	if (ctx.options.authType === 'managed_pricing') {
		throw new Error(
			`cloro: ${what} acts on the whole task queue of the cloro account behind the key, so it needs your own key (authType 'api_key') and isn't available with authType 'managed_pricing'.${instead}`,
		);
	}
}

export const create: CloroEndpoints['tasksCreate'] = async (ctx, input) => {
	const parsed = CloroEndpointInputSchemas.tasksCreate.parse(input);
	// Both are compared across the account: a priority would pass other
	// customers' tasks, and a key could match one of theirs.
	if (parsed.priority !== undefined) {
		requireOwnKey(ctx, 'priority', ' Leave it out.');
	}
	if (parsed.idempotencyKey !== undefined) {
		requireOwnKey(ctx, 'idempotencyKey', ' Leave it out.');
	}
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
	requireOwnKey(
		ctx,
		'tasks.createBatch',
		' Start each task with tasks.create.',
	);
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
		// Not replayable: a repeat would also remove tasks queued since, and
		// answer cleared: 0 for the ones the first call removed.
		await makeCloroRequest('v1/async/queue', ctx.key, {
			method: 'DELETE',
			replayable: false,
		}),
	);
	await logEventFromContext(
		ctx,
		'cloro.tasks.clearQueue',
		{ cleared: result.cleared },
		'completed',
	);
	return result;
};
