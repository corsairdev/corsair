import { logEventFromContext } from 'corsair/core';
import type { GeminiEndpoints } from '..';
import { makeGeminiRequest } from '../client';
import { ownKeyOnly } from '../managed';
import type { CreateDecisionResponse } from './types';
import {
	GeminiEndpointInputSchemas,
	GeminiEndpointOutputSchemas,
} from './types';

export const create: GeminiEndpoints['createDecision'] = async (ctx, args) => {
	const input = GeminiEndpointInputSchemas.createDecision.parse(args);
	// A Files uri names a file in the key's project, which on Corsair's key may
	// be another customer's. A public link is fine, Cloud Storage included.
	if (
		typeof input.input !== 'string' &&
		input.input.some((part) =>
			/generativelanguage\.googleapis\.com|^files\//i.test(part.uri ?? ''),
		)
	) {
		ownKeyOnly(ctx, 'an uploaded file');
	}
	const response = await makeGeminiRequest<CreateDecisionResponse>(
		'/decisions',
		ctx.key,
		{
			method: 'POST',
			body: { ...input, model: input.model.replace(/^models\//, '') },
		},
	);

	await logEventFromContext(
		ctx,
		'gemini.decisions.create',
		{ model: input.model, questions: Object.keys(input.questions).length },
		'completed',
	);
	return GeminiEndpointOutputSchemas.createDecision.parse(response);
};
