import { send } from '../client';
import type { BrowserUseSaveContext } from './save';
import { logDone } from './save';
import type { BrowserUseEndpointInputs } from './types';
import {
	BrowserUseEndpointInputSchemas as Input,
	BrowserUseEndpointOutputSchemas as Output,
} from './types';

const sessionPath = (sessionId: string, rest = '') =>
	`/sessions/${encodeURIComponent(sessionId)}${rest}`;

/** One entry per conversation, newest first; `runs.list` has one per run. */
export async function sessionsList(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsList'],
) {
	const query = Input.sessionsList.parse(input);
	const result = Output.sessionsList.parse(
		await send(ctx, '/sessions', { query }),
	);
	await logDone(ctx, 'sessions.list');
	return result;
}

export async function sessionsGet(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsGet'],
) {
	const { sessionId } = Input.sessionsGet.parse(input);
	const result = Output.sessionsGet.parse(
		await send(ctx, sessionPath(sessionId)),
	);
	await logDone(ctx, 'sessions.get');
	return result;
}

export async function sessionsUpdate(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsUpdate'],
) {
	const { sessionId, ...body } = Input.sessionsUpdate.parse(input);
	const result = Output.sessionsUpdate.parse(
		await send(ctx, sessionPath(sessionId), { method: 'PATCH', body }),
	);
	await logDone(ctx, 'sessions.update');
	return result;
}

/** Cancels the active run and queued messages first. Browser Use keeps the billing records. */
export async function sessionsDelete(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsDelete'],
) {
	const { sessionId } = Input.sessionsDelete.parse(input);
	await send(ctx, sessionPath(sessionId), { method: 'DELETE' });
	const result = Output.sessionsDelete.parse({ sessionId, deleted: true });
	await logDone(ctx, 'sessions.delete');
	return result;
}

/** The whole cost, with browser time and proxy traffic. A run's `totalCostUsd` has only its model and search charges. */
export async function sessionsGetCost(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsGetCost'],
) {
	const { sessionId } = Input.sessionsGetCost.parse(input);
	const result = Output.sessionsGetCost.parse(
		await send(ctx, sessionPath(sessionId, '/cost')),
	);
	await logDone(ctx, 'sessions.getCost');
	return result;
}

export async function sessionsGetCostCap(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsGetCostCap'],
) {
	const { sessionId } = Input.sessionsGetCostCap.parse(input);
	const result = Output.sessionsGetCostCap.parse(
		await send(ctx, sessionPath(sessionId, '/cost-cap')),
	);
	await logDone(ctx, 'sessions.getCostCap');
	return result;
}

export async function sessionsUpdateCostCap(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsUpdateCostCap'],
) {
	const { sessionId, ...body } = Input.sessionsUpdateCostCap.parse(input);
	const result = Output.sessionsUpdateCostCap.parse(
		await send(ctx, sessionPath(sessionId, '/cost-cap'), {
			method: 'PATCH',
			body,
		}),
	);
	await logDone(ctx, 'sessions.updateCostCap');
	return result;
}

/** Runs after the active run, or at once when the session is idle. */
export async function sessionsQueueMessage(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsQueueMessage'],
) {
	const { sessionId, ...body } = Input.sessionsQueueMessage.parse(input);
	const result = Output.sessionsQueueMessage.parse(
		await send(ctx, sessionPath(sessionId, '/queue'), { method: 'POST', body }),
	);
	await logDone(ctx, 'sessions.queueMessage');
	return result;
}

export async function sessionsListQueue(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsListQueue'],
) {
	const { sessionId } = Input.sessionsListQueue.parse(input);
	const result = Output.sessionsListQueue.parse(
		await send(ctx, sessionPath(sessionId, '/queue')),
	);
	await logDone(ctx, 'sessions.listQueue');
	return result;
}

export async function sessionsGetQueuedMessage(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsGetQueuedMessage'],
) {
	const { sessionId, messageId } = Input.sessionsGetQueuedMessage.parse(input);
	const result = Output.sessionsGetQueuedMessage.parse(
		await send(ctx, sessionPath(sessionId, `/queue/${messageId}`)),
	);
	await logDone(ctx, 'sessions.getQueuedMessage');
	return result;
}

/** 409 once the message has started. */
export async function sessionsCancelQueuedMessage(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsCancelQueuedMessage'],
) {
	const { sessionId, messageId } =
		Input.sessionsCancelQueuedMessage.parse(input);
	const result = Output.sessionsCancelQueuedMessage.parse(
		await send(ctx, sessionPath(sessionId, `/queue/${messageId}`), {
			method: 'DELETE',
		}),
	);
	await logDone(ctx, 'sessions.cancelQueuedMessage');
	return result;
}

/** null when the session was never shared. */
export async function sessionsGetShare(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsGetShare'],
) {
	const { sessionId } = Input.sessionsGetShare.parse(input);
	const result = Output.sessionsGetShare.parse(
		await send(ctx, sessionPath(sessionId, '/share')),
	);
	await logDone(ctx, 'sessions.getShare');
	return result;
}

/** Anyone with the link sees the tasks, results, files and recording. Turns a stopped link on again too. */
export async function sessionsCreateShare(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsCreateShare'],
) {
	const { sessionId } = Input.sessionsCreateShare.parse(input);
	const result = Output.sessionsCreateShare.parse(
		await send(ctx, sessionPath(sessionId, '/share'), { method: 'POST' }),
	);
	await logDone(ctx, 'sessions.createShare');
	return result;
}

export async function sessionsStopShare(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['sessionsStopShare'],
) {
	const { sessionId } = Input.sessionsStopShare.parse(input);
	const result = Output.sessionsStopShare.parse(
		await send(ctx, sessionPath(sessionId, '/share'), {
			method: 'PUT',
			body: { isActive: false },
		}),
	);
	await logDone(ctx, 'sessions.stopShare');
	return result;
}
