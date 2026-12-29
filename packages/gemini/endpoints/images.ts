import { logEventFromContext } from 'corsair/core';
import type { GeminiEndpoints } from '..';
import { makeGeminiRequest, modelPath } from '../client';
import { checkManagedModel, isManaged } from '../managed';
import type { Candidate } from '../schema/content';
import { resolveImage } from './image-input';
import {
	buildImageGenerationConfig,
	extractImagesFromCandidates,
} from './image-utils';
import type { GenerateImageResponse } from './types';
import {
	GeminiEndpointInputSchemas,
	GeminiEndpointOutputSchemas,
} from './types';

export {
	buildImageGenerationConfig,
	extractImagesFromCandidates,
} from './image-utils';

export const generateImage: GeminiEndpoints['generateImage'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.generateImage.parse(args);
	checkManagedModel(ctx, 'images.generateImage', input.model);
	const references = await Promise.all(
		(input.referenceImages ?? []).map((image) =>
			typeof image === 'object' && 'data' in image
				? image
				: resolveImage(image),
		),
	);

	const response = await makeGeminiRequest<{
		candidates?: Candidate[];
		usageMetadata?: GenerateImageResponse['usageMetadata'];
	}>(`${modelPath(input.model)}:generateContent`, ctx.key, {
		method: 'POST',
		body: {
			contents: [
				{
					role: 'user',
					parts: [
						{ text: input.prompt },
						...references.map(({ mimeType, data }) => ({
							inlineData: { mimeType, data },
						})),
					],
				},
			],
			generationConfig: buildImageGenerationConfig(input.generationConfig),
			// Google logs requests in the project that owns the key. On Corsair's
			// that would be every customer's prompts.
			...(isManaged(ctx) ? { store: false } : {}),
		},
	});

	const images = extractImagesFromCandidates(response.candidates);

	await logEventFromContext(
		ctx,
		'gemini.images.generateImage',
		{ model: input.model, prompt: input.prompt },
		'completed',
	);
	return GeminiEndpointOutputSchemas.generateImage.parse({
		images,
		candidates: response.candidates,
		usageMetadata: response.usageMetadata,
	});
};
