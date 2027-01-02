import { randomUUID } from 'node:crypto';
import { logEventFromContext } from 'corsair/core';
import { z } from 'zod';
import {
	isOutcomeUnknown,
	LooplingAPIError,
	makeLooplingRequest,
	readInput,
	refused,
} from '../client';
import type { LooplingEndpoints } from '../index';
import { readModels } from './models';
import type { LooplingEndpointInputs } from './types';
import {
	LooplingEndpointInputSchemas,
	LooplingEndpointOutputSchemas,
	VideoIdSchema,
} from './types';

/**
 * Keys of submits that may have gone through, by the call's arguments object.
 * Core retries an operation with the object it was called with, so its retry
 * finds the key here and sends it again instead of starting a second video.
 * Each key is taken out while in use, so two calls sharing one object stay two
 * videos, and it only ever goes out with the request it was made for.
 */
const unsettledKeys = new WeakMap<object, { key: string; request: string }[]>();

function takeKey(call: object, request: string): string | undefined {
	const kept = unsettledKeys.get(call) ?? [];
	const index = kept.findIndex((entry) => entry.request === request);
	return index < 0 ? undefined : kept.splice(index, 1)[0]?.key;
}

function keepKey(call: object, request: string, key: string): void {
	const kept = unsettledKeys.get(call) ?? [];
	unsettledKeys.set(call, [...kept, { key, request }]);
}

/** Refuses a video that would cost more than the caller allows. */
async function checkPrice(
	video: LooplingEndpointInputs['videosCreate'],
	apiKey: string,
) {
	const model = (await readModels(apiKey)).find(({ id }) => id === video.model);
	const perSecond = model?.pricing.usd_payg_per_second[video.resolution];
	if (perSecond === undefined) {
		throw refused(
			`${video.model} at ${video.resolution} is not on sale now. models.list says what is.`,
		);
	}
	// Rounded up to the cent, as it is charged. The inner rounding takes out
	// what binary fractions add.
	const microdollars = Math.round(perSecond * video.duration * 1e6);
	const price = Math.ceil(microdollars / 1e4) / 100;
	if (price > video.max_price_usd) {
		throw refused(
			`This video costs $${price.toFixed(2)}, more than its max_price_usd of ${video.max_price_usd}.`,
		);
	}
}

export const create: LooplingEndpoints['videosCreate'] = async (
	ctx,
	rawInput,
) => {
	const input = readInput(LooplingEndpointInputSchemas.videosCreate, rawInput);
	const { idempotency_key: ownKey, max_price_usd: _limit, ...video } = input;
	const body = { ...video, metadata: { client: 'corsair' } };
	const request = JSON.stringify([body, ownKey]);
	const keptKey = takeKey(rawInput, request);
	// Repeating a submit that may have gone through never starts a second
	// video, and its price was checked before the first try.
	if (!keptKey) await checkPrice(input, ctx.key);
	const key = keptKey ?? ownKey ?? randomUUID();

	let started: Awaited<ReturnType<LooplingEndpoints['videosCreate']>>;
	try {
		const answer = await makeLooplingRequest('/video/generations', ctx.key, {
			method: 'POST',
			headers: { 'Idempotency-Key': key },
			body,
		});
		const read = LooplingEndpointOutputSchemas.videosCreate.safeParse(answer);
		if (!read.success) {
			const named = z.object({ id: VideoIdSchema }).safeParse(answer);
			throw new LooplingAPIError(
				`The answer was not a video${named.success ? `, though it names ${named.data.id}` : ''}.`,
			);
		}
		started = read.data;
	} catch (error) {
		// What a repeat is refused for says nothing about the submit before it.
		if (error instanceof Error && (keptKey || isOutcomeUnknown(error))) {
			keepKey(rawInput, request, key);
			error.message += ` The video may have started all the same. Repeat this call with idempotency_key "${key}" until it answers with a video: the same key never starts a second one.`;
		}
		throw error;
	}

	// The video is on its way and will be charged: a failed log write must not
	// read as a failed submit.
	try {
		await logEventFromContext(
			ctx,
			'loopling.videos.create',
			{ id: started.id, model: video.model },
			'completed',
		);
	} catch (error) {
		console.warn('Failed to log event:', error);
	}
	return started;
};

export const get: LooplingEndpoints['videosGet'] = async (ctx, rawInput) => {
	const { id } = readInput(LooplingEndpointInputSchemas.videosGet, rawInput);
	const video = LooplingEndpointOutputSchemas.videosGet.parse(
		await makeLooplingRequest(`/video/generations/${id}`, ctx.key),
	);
	await logEventFromContext(
		ctx,
		'loopling.videos.get',
		{ id, status: video.status },
		'completed',
	);
	return video;
};

export const cancel: LooplingEndpoints['videosCancel'] = async (
	ctx,
	rawInput,
) => {
	const { id } = readInput(LooplingEndpointInputSchemas.videosCancel, rawInput);
	const video = LooplingEndpointOutputSchemas.videosCancel.parse(
		await makeLooplingRequest(`/video/generations/${id}/cancel`, ctx.key, {
			method: 'POST',
		}),
	);
	await logEventFromContext(ctx, 'loopling.videos.cancel', { id }, 'completed');
	return video;
};
