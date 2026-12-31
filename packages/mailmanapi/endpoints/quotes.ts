import { logEventFromContext } from 'corsair/core';
import type { MailmanApiEndpoints } from '..';
import { makeMailmanApiRequest } from '../client';
import {
	MailmanApiEndpointInputSchemas as Inputs,
	MailmanApiEndpointOutputSchemas as Outputs,
} from './types';

export const create: MailmanApiEndpoints['quotesCreate'] = async (
	ctx,
	input,
) => {
	const quote = Outputs.quotesCreate.parse(
		await makeMailmanApiRequest(ctx.key, {
			method: 'POST',
			path: '/v1/quotes',
			body: Inputs.quotesCreate.parse(input),
		}),
	);
	await logEventFromContext(
		ctx,
		'mailmanapi.quotes.create',
		{ service: quote.service, total_cents: quote.total_cents },
		'completed',
	);
	return quote;
};
