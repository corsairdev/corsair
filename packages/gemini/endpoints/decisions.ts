import { logEventFromContext } from 'corsair/core';
import type { GeminiEndpoints } from '..';
import { makeGeminiRequest } from '../client';
import { checkManagedModel, ownKeyOnly } from '../managed';
import type { CreateDecisionResponse } from './types';
import {
	GeminiEndpointInputSchemas,
	GeminiEndpointOutputSchemas,
} from './types';

/**
 * Whether a uri is a link anyone could open. A Files uri names a file in the
 * key's project, which on Corsair's key may be another customer's, and Google
 * may know its API by more names than one. So the host is read as a URL has it,
 * and of Google's API hosts only Cloud Storage passes.
 */
function isPublicLink(uri: string): boolean {
	if (!URL.canParse(uri)) return false;
	const { protocol, hostname } = new URL(uri);
	const host = hostname.replace(/\.$/, '');
	return (
		/^https?:$/.test(protocol) &&
		(host === 'storage.googleapis.com' || !/(^|\.)googleapis\.com$/.test(host))
	);
}

export const create: GeminiEndpoints['createDecision'] = async (ctx, args) => {
	const input = GeminiEndpointInputSchemas.createDecision.parse(args);
	checkManagedModel(ctx, 'decisions.create', input.model);
	if (
		typeof input.input !== 'string' &&
		input.input.some(
			(part) => part.uri !== undefined && !isPublicLink(part.uri),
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
