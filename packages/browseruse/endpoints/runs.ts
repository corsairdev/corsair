import { logEventFromContext } from 'corsair/core';
import { BrowserUseAPIError, send } from '../client';
import type { BrowserUseSaveContext } from './save';
import { browserUseLogContext, logDone, saveRun } from './save';
import type { BrowserUseEndpointInputs } from './types';
import {
	BrowserUseEndpointInputSchemas as Input,
	BrowserUseEndpointOutputSchemas as Output,
	RunsCancelInputSchema,
	RunsCancelOutputSchema,
	RunsCreateInputSchema,
	RunsCreateOutputSchema,
	RunsGetInputSchema,
	RunsGetOutputSchema,
	RunsStatusInputSchema,
	RunsStatusOutputSchema,
} from './types';

/**
 * v4 has no way to hand a run a browser from `browsers.create`: the field for it
 * answers 403 "dev-only". A browser id sent as `sessionId` only gets "session not found".
 * unknown is necessary: a rejected promise is untyped, and any other error goes back unchanged. A stricter type is not practical.
 */
function explainUnknownSession(error: unknown): unknown {
	if (
		!(error instanceof BrowserUseAPIError) ||
		error.status !== 404 ||
		!/session/i.test(error.message)
	) {
		return error;
	}
	return new BrowserUseAPIError(
		`${error.message}. sessionId takes the sessionId of an earlier run, not a browser id: Browser Use cannot attach a run to a browser from browsers.create. To have a person log in first, use runs.create with keepAlive, give them the liveUrl from browsers.list({ agentSessionId: <the run's sessionId> }), then call runs.create with that sessionId. Or log in to a browser created with a profileId, stop it with browsers.stop so the login is saved, and pass the same profileId in browserSettings. A browser that is already open can still be driven through its cdpUrl.`,
		error.status,
		error.retryAfterMs,
		error.path,
	);
}

/** Starts an agent run and returns immediately. Poll `runs.getStatus` until terminal, then `runs.get`. */
export async function runsCreate(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['runsCreate'],
) {
	const body = RunsCreateInputSchema.parse(input);
	const raw = await send(ctx, '/runs', {
		method: 'POST',
		body,
		// unknown is necessary: a rejected promise is untyped. A stricter type is not practical.
	}).catch((error: unknown) => {
		throw body.sessionId ? explainUnknownSession(error) : error;
	});
	const run = RunsCreateOutputSchema.parse(raw);
	await saveRun(ctx, {
		id: run.id,
		status: run.status,
		model: run.model,
		sessionId: run.sessionId,
		workspaceId: run.workspaceId,
		task: body.task,
	});
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.runs.create',
		{},
		'completed',
	);
	return run;
}

export async function runsGet(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['runsGet'],
) {
	const validated = RunsGetInputSchema.parse(input);
	const raw = await send(ctx, `/runs/${encodeURIComponent(validated.id)}`);
	const run = RunsGetOutputSchema.parse(raw);
	await saveRun(ctx, run);
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.runs.get',
		{},
		'completed',
	);
	return run;
}

/** Cheap indexed lookup. The v4 docs say to poll this, not the full run. */
export async function runsGetStatus(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['runsGetStatus'],
) {
	const validated = RunsStatusInputSchema.parse(input);
	const raw = await send(
		ctx,
		`/runs/${encodeURIComponent(validated.id)}/status`,
	);
	const status = RunsStatusOutputSchema.parse(raw);
	await saveRun(ctx, { id: validated.id, status: status.status });
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.runs.getStatus',
		{},
		'completed',
	);
	return status;
}

export async function runsCancel(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['runsCancel'],
) {
	const validated = RunsCancelInputSchema.parse(input);
	const raw = await send(
		ctx,
		`/runs/${encodeURIComponent(validated.id)}/cancel`,
		{ method: 'POST', stops: true },
	);
	const run = RunsCancelOutputSchema.parse(raw);
	await saveRun(ctx, run);
	await logEventFromContext(
		browserUseLogContext(ctx),
		'browseruse.runs.cancel',
		{},
		'completed',
	);
	return run;
}

export async function runsList(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['runsList'],
) {
	const query = Input.runsList.parse(input);
	const result = Output.runsList.parse(await send(ctx, '/runs', { query }));
	for (const run of result.runs) await saveRun(ctx, run);
	await logDone(ctx, 'runs.list');
	return result;
}

/** What the agent did, step by step. `browser.ready` holds the live view link. */
export async function runsListEvents(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['runsListEvents'],
) {
	const { id, includeOutput, ...page } = Input.runsListEvents.parse(input);
	const result = Output.runsListEvents.parse(
		await send(ctx, `/runs/${encodeURIComponent(id)}/events`, {
			// The one query parameter the API spells with an underscore.
			query: { ...page, include_output: includeOutput },
		}),
	);
	await logDone(ctx, 'runs.listEvents');
	return result;
}

/** Files given to the run. What the agent made is in `workspaces.listFiles`. */
export async function runsListAttachments(
	ctx: BrowserUseSaveContext,
	input: BrowserUseEndpointInputs['runsListAttachments'],
) {
	const { id } = Input.runsListAttachments.parse(input);
	const result = Output.runsListAttachments.parse(
		await send(ctx, `/runs/${encodeURIComponent(id)}/attachments`),
	);
	await logDone(ctx, 'runs.listAttachments');
	return result;
}
