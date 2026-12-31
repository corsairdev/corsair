import { logEventFromContext } from 'corsair/core';
import type { MinimaxEndpoints } from '..';
import { makeMinimaxRequest } from '../client';
import type {
	ImageContextIrOutput,
	ImageGenerateOutput,
	ImageH3Output,
} from './types';
import {
	MinimaxEndpointInputSchemas,
	MinimaxEndpointOutputSchemas,
} from './types';

/** MiniMax waits up to 600 seconds for these, and bills an image also when the caller has gone. */
const H3_IMAGE_TIMEOUT_MS = 600_000;

export const generate: MinimaxEndpoints['imageGenerate'] = async (
	ctx,
	input,
) => {
	const parsedInput = MinimaxEndpointInputSchemas.imageGenerate.parse(input);

	const response = await makeMinimaxRequest<ImageGenerateOutput>(
		'/v1/image_generation',
		ctx.key,
		{ method: 'POST', body: parsedInput },
	);

	const parsed = MinimaxEndpointOutputSchemas.imageGenerate.parse(response);

	const count =
		parsed.data?.image_urls?.length ??
		parsed.data?.image_base64?.length ??
		parsed.metadata?.success_count ??
		0;

	// The prompt is user content; only the model and the number of images are
	// logged (never the image data itself).
	await logEventFromContext(
		ctx,
		'minimax.image.generate',
		{ model: parsedInput.model, count },
		'completed',
	);

	return parsed;
};

export const generateH3: MinimaxEndpoints['imageGenerateH3'] = async (
	ctx,
	input,
) => {
	const parsedInput = MinimaxEndpointInputSchemas.imageGenerateH3.parse(input);

	const response = await makeMinimaxRequest<ImageH3Output>(
		'/v1/images/generations',
		ctx.key,
		{ method: 'POST', body: parsedInput, timeoutMs: H3_IMAGE_TIMEOUT_MS },
	);

	const parsed = MinimaxEndpointOutputSchemas.imageGenerateH3.parse(response);

	await logEventFromContext(
		ctx,
		'minimax.image.generateH3',
		{ model: parsedInput.model, count: madeImages(parsed) },
		'completed',
	);

	return parsed;
};

export const edit: MinimaxEndpoints['imageEdit'] = async (ctx, input) => {
	const parsedInput = MinimaxEndpointInputSchemas.imageEdit.parse(input);

	const response = await makeMinimaxRequest<ImageH3Output>(
		'/v1/images/edits',
		ctx.key,
		{ method: 'POST', body: parsedInput, timeoutMs: H3_IMAGE_TIMEOUT_MS },
	);

	const parsed = MinimaxEndpointOutputSchemas.imageEdit.parse(response);

	await logEventFromContext(
		ctx,
		'minimax.image.edit',
		{ model: parsedInput.model, count: madeImages(parsed) },
		'completed',
	);

	return parsed;
};

export const contextIr: MinimaxEndpoints['imageContextIr'] = async (
	ctx,
	input,
) => {
	const parsedInput = MinimaxEndpointInputSchemas.imageContextIr.parse(input);

	const response = await makeMinimaxRequest<ImageContextIrOutput>(
		'/v1/h3_image_context_ir',
		ctx.key,
		{ method: 'POST', body: parsedInput, timeoutMs: H3_IMAGE_TIMEOUT_MS },
	);

	const parsed = MinimaxEndpointOutputSchemas.imageContextIr.parse(response);

	await logEventFromContext(
		ctx,
		'minimax.image.contextIr',
		{ model: parsedInput.model },
		'completed',
	);

	return parsed;
};

/** Images that did not fail. A request can return some and fail others. */
const madeImages = (output: ImageH3Output) =>
	output.data.filter((image) => !image.error).length;
