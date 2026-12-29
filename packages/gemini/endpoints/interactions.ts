import { logEventFromContext } from 'corsair/core';
import type { GeminiEndpoints } from '..';
import { makeGeminiRequest } from '../client';
import { ownKeyOnly } from '../managed';
import type { Interaction } from '../schema/interactions';
import { interactionText } from './text-utils';
import {
	GeminiEndpointInputSchemas,
	GeminiEndpointOutputSchemas,
} from './types';

const withText = (interaction: Interaction) =>
	GeminiEndpointOutputSchemas.createInteraction.parse({
		...interaction,
		text: interactionText(interaction),
	});

export const create: GeminiEndpoints['createInteraction'] = async (
	ctx,
	args,
) => {
	ownKeyOnly(ctx, 'interactions.create');
	const input = GeminiEndpointInputSchemas.createInteraction.parse(args);
	const response = await makeGeminiRequest<Interaction>(
		'/interactions',
		ctx.key,
		{ method: 'POST', body: input },
	);

	await logEventFromContext(
		ctx,
		'gemini.interactions.create',
		{ model: input.model, agent: input.agent, background: input.background },
		'completed',
	);
	return withText(response);
};

export const get: GeminiEndpoints['getInteraction'] = async (ctx, args) => {
	ownKeyOnly(ctx, 'interactions.get');
	const input = GeminiEndpointInputSchemas.getInteraction.parse(args);
	const response = await makeGeminiRequest<Interaction>(
		`/interactions/${input.id}`,
		ctx.key,
	);

	await logEventFromContext(
		ctx,
		'gemini.interactions.get',
		{ ...input },
		'completed',
	);
	return withText(response);
};

// Open on Corsair's key too: Hub lets a customer stop only a video of theirs.
export const cancel: GeminiEndpoints['cancelInteraction'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.cancelInteraction.parse(args);
	const response = await makeGeminiRequest<Interaction>(
		`/interactions/${input.id}/cancel`,
		ctx.key,
		{ method: 'POST', body: {} },
	);

	await logEventFromContext(
		ctx,
		'gemini.interactions.cancel',
		{ ...input },
		'completed',
	);
	return withText(response);
};

export const deleteInteraction: GeminiEndpoints['deleteInteraction'] = async (
	ctx,
	args,
) => {
	ownKeyOnly(ctx, 'interactions.delete');
	const input = GeminiEndpointInputSchemas.deleteInteraction.parse(args);
	// unknown: Google answers a delete with an empty object.
	await makeGeminiRequest<unknown>(`/interactions/${input.id}`, ctx.key, {
		method: 'DELETE',
	});

	await logEventFromContext(
		ctx,
		'gemini.interactions.delete',
		{ ...input },
		'completed',
	);
	return { id: input.id, deleted: true };
};
