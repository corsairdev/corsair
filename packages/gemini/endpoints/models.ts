import { logEventFromContext } from 'corsair/core';
import type { GeminiEndpoints } from '..';
import { makeGeminiRequest, modelPath } from '../client';
import type { GetModelResponse, ListModelsResponse } from './types';
import {
	GeminiEndpointInputSchemas,
	GeminiEndpointOutputSchemas,
} from './types';

export const listModels: GeminiEndpoints['listModels'] = async (ctx, args) => {
	const input = GeminiEndpointInputSchemas.listModels.parse(args);
	const response = await makeGeminiRequest<ListModelsResponse>(
		'/models',
		ctx.key,
		{ query: { pageSize: input.pageSize, pageToken: input.pageToken } },
	);

	await logEventFromContext(
		ctx,
		'gemini.models.listModels',
		{ ...input },
		'completed',
	);
	return GeminiEndpointOutputSchemas.listModels.parse(response);
};

export const getModel: GeminiEndpoints['getModel'] = async (ctx, args) => {
	const input = GeminiEndpointInputSchemas.getModel.parse(args);
	const response = await makeGeminiRequest<GetModelResponse>(
		modelPath(input.model),
		ctx.key,
	);

	await logEventFromContext(
		ctx,
		'gemini.models.getModel',
		{ ...input },
		'completed',
	);
	return GeminiEndpointOutputSchemas.getModel.parse(response);
};
