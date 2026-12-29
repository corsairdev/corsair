import { logEventFromContext } from 'corsair/core';
import { IpdataCoAPIError, makeIpdataFreeRequest } from '../client';
import type { IpdataCoContext } from '../index';
import { FreeIpLookupInputSchema, FreeIpLookupResponseSchema } from './types';

// Corsair endpoint input is untrusted until parsed by this strict schema.
export async function lookupFreeIp(ctx: IpdataCoContext, input: unknown) {
	const parsedInput = FreeIpLookupInputSchema.parse(input);
	const path = parsedInput.ip ? `/${encodeURIComponent(parsedInput.ip)}` : '/';
	// IPdata.co JSON is untrusted until the output schema validates it.
	const response: unknown = await makeIpdataFreeRequest<unknown>(path);
	let parsedOutput: ReturnType<typeof FreeIpLookupResponseSchema.parse>;
	try {
		parsedOutput = FreeIpLookupResponseSchema.parse(response);
	} catch {
		throw new IpdataCoAPIError(
			'IPdata.co returned an invalid free lookup response',
		);
	}

	// IP addresses and the geolocation response are intentionally excluded from events.
	await logEventFromContext(ctx, 'ipdataco.free.lookup', {}, 'completed');
	return parsedOutput;
}
