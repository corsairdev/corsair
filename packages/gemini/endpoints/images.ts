import { logEventFromContext } from 'corsair/core';
import { resolveFileInput } from 'corsair/http';
import type { GeminiEndpoints } from '..';
import { makeGeminiRequest, modelPath } from '../client';
import type { Candidate } from '../schema/content';
import {
	buildImageGenerationConfig,
	extractImagesFromCandidates,
} from './image-utils';
import type { GenerateImageResponse } from './types';
import { GeminiEndpointInputSchemas } from './types';

export {
	buildImageGenerationConfig,
	extractImagesFromCandidates,
} from './image-utils';

/** Gemini takes at most 20 MB of inline data in one request. */
export const INLINE_IMAGE_MAX_BYTES = 20 * 1024 * 1024;

export const generateImage: GeminiEndpoints['generateImage'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.generateImage.parse(args);
	const references = await Promise.all(
		(input.referenceImages ?? []).map(async (image) => {
			if (typeof image === 'object' && 'data' in image) return image;
			const file = await resolveFileInput(image, {
				maxBytes: INLINE_IMAGE_MAX_BYTES,
				fallbackName: 'image',
			});
			return {
				mimeType: file.contentType,
				data: Buffer.from(file.bytes).toString('base64'),
			};
		}),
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
		},
	});

	const images = extractImagesFromCandidates(response.candidates);

	await logEventFromContext(
		ctx,
		'gemini.images.generateImage',
		{ model: input.model, prompt: input.prompt },
		'completed',
	);
	return {
		images,
		candidates: response.candidates,
		usageMetadata: response.usageMetadata,
	};
};
