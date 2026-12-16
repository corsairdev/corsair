import { logEventFromContext } from 'corsair/core';
import { IpdataCoAPIError, makeIpdataCoRequest } from '../client';
import type { IpdataCoContext } from '../index';
import { AsnLookupInputSchema, AsnLookupResponseSchema } from './types';

// Corsair endpoint input is untrusted until parsed by this strict schema.
export async function lookupAsn(ctx: IpdataCoContext, input: unknown) {
	const parsedInput = AsnLookupInputSchema.parse(input);
	// IPdata.co JSON is untrusted until the output schema validates it.
	const response: unknown = await makeIpdataCoRequest<unknown>(
		'/v1/{asn}/',
		ctx.key,
		{
			path: { asn: parsedInput.asn },
			...(parsedInput.region ? { region: parsedInput.region } : {}),
		},
	);
	let parsedOutput: ReturnType<typeof AsnLookupResponseSchema.parse>;
	try {
		parsedOutput = AsnLookupResponseSchema.parse(response);
	} catch {
		throw new IpdataCoAPIError(
			'IPdata.co returned an invalid ASN lookup response',
		);
	}

	// ASN request data and the provider response are intentionally excluded from events.
	await logEventFromContext(ctx, 'ipdataco.asn.lookup', {}, 'completed');
	return parsedOutput;
}
