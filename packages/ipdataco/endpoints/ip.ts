import { logEventFromContext } from 'corsair/core';
import { IpdataCoAPIError, makeIpdataCoRequest } from '../client';
import type { IpdataCoContext } from '../index';
import { IpLookupInputSchema, IpLookupResponseSchema } from './types';

// Corsair endpoint input is untrusted until parsed by this strict schema.
export async function lookupIp(ctx: IpdataCoContext, input: unknown) {
	const parsedInput = IpLookupInputSchema.parse(input);
	// IPdata.co JSON is untrusted until the output schema validates it.
	const response: unknown = await makeIpdataCoRequest<unknown>(
		'/v1/{ip}/',
		ctx.key,
		{
			path: { ip: parsedInput.ip },
			query: parsedInput.fields ? { fields: parsedInput.fields } : undefined,
			...(parsedInput.region ? { region: parsedInput.region } : {}),
		},
	);
	let parsedOutput: ReturnType<typeof IpLookupResponseSchema.parse>;
	try {
		parsedOutput = IpLookupResponseSchema.parse(response);
	} catch {
		throw new IpdataCoAPIError(
			'IPdata.co returned an invalid IP lookup response',
		);
	}

	// IP addresses and the geolocation response are intentionally excluded from events.
	await logEventFromContext(ctx, 'ipdataco.ip.lookup', {}, 'completed');
	return parsedOutput;
}
