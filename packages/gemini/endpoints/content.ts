import { logEventFromContext } from 'corsair/core';
import type { GeminiEndpoints } from '..';
import { makeGeminiRequest, modelPath } from '../client';
import { extractCandidateText } from './text-utils';
import type {
	BatchEmbedContentsResponse,
	CountTokensResponse,
	EmbedContentResponse,
	GenerateContentResponse,
} from './types';
import {
	GeminiEndpointInputSchemas,
	GeminiEndpointOutputSchemas,
} from './types';

export { stripMarkdownFences } from './text-utils';

// Core passes the caller's arguments through unparsed, so each endpoint parses
// its own: that is what applies the default model.

/**
 * Sent beside `content`, though Google's reference calls that deprecated for
 * `embedContentConfig`: gemini-embedding-001 ignores the new place without an
 * error and returns the plain 3072-number vector. gemini-embedding-2 reads both.
 */
function embedSettings(input: {
	taskType?: string;
	title?: string;
	outputDimensionality?: number;
}) {
	const { taskType, title, outputDimensionality } = input;
	return { taskType, title, outputDimensionality };
}

export const countTokens: GeminiEndpoints['countTokens'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.countTokens.parse(args);
	const { contents, systemInstruction, tools } = input;
	const response = await makeGeminiRequest<CountTokensResponse>(
		`${modelPath(input.model)}:countTokens`,
		ctx.key,
		{
			method: 'POST',
			// Google takes the contents alone, or the whole request they belong to.
			body:
				systemInstruction || tools
					? {
							generateContentRequest: {
								model: modelPath(input.model).slice(1),
								contents,
								systemInstruction,
								tools,
							},
						}
					: { contents },
		},
	);

	await logEventFromContext(
		ctx,
		'gemini.content.countTokens',
		{ ...input },
		'completed',
	);
	return GeminiEndpointOutputSchemas.countTokens.parse(response);
};

export const embedContent: GeminiEndpoints['embedContent'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.embedContent.parse(args);
	const response = await makeGeminiRequest<EmbedContentResponse>(
		`${modelPath(input.model)}:embedContent`,
		ctx.key,
		{
			method: 'POST',
			body: { content: input.content, ...embedSettings(input) },
		},
	);

	await logEventFromContext(
		ctx,
		'gemini.content.embedContent',
		{ ...input },
		'completed',
	);
	return GeminiEndpointOutputSchemas.embedContent.parse(response);
};

export const batchEmbedContents: GeminiEndpoints['batchEmbedContents'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.batchEmbedContents.parse(args);
	const response = await makeGeminiRequest<BatchEmbedContentsResponse>(
		`${modelPath(input.model)}:batchEmbedContents`,
		ctx.key,
		{
			method: 'POST',
			body: {
				requests: input.contents.map((content) => ({
					model: modelPath(input.model).slice(1),
					content,
					...embedSettings(input),
				})),
			},
		},
	);

	await logEventFromContext(
		ctx,
		'gemini.content.batchEmbedContents',
		{ model: input.model, count: input.contents.length },
		'completed',
	);
	return GeminiEndpointOutputSchemas.batchEmbedContents.parse(response);
};

export const generateContent: GeminiEndpoints['generateContent'] = async (
	ctx,
	args,
) => {
	const input = GeminiEndpointInputSchemas.generateContent.parse(args);
	const { model, stripFences, ...body } = input;
	const response = await makeGeminiRequest<GenerateContentResponse>(
		`${modelPath(model)}:generateContent`,
		ctx.key,
		{ method: 'POST', body },
	);

	const text = extractCandidateText(response.candidates?.[0], { stripFences });

	await logEventFromContext(
		ctx,
		'gemini.content.generateContent',
		{ ...input },
		'completed',
	);
	return GeminiEndpointOutputSchemas.generateContent.parse({
		...response,
		text,
	});
};
