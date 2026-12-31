import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { makeThejobsapiRequest } from '../client';
import type { ThejobsapiContext } from '../context';
import type { StatsGetInput, StatsGetResponse } from './types';
import { StatsGetInputSchema, StatsGetResponseSchema } from './types';

export const get: CorsairEndpoint<
	ThejobsapiContext,
	StatsGetInput,
	StatsGetResponse
> = async (ctx, input) => {
	const parsed = StatsGetInputSchema.parse(input);
	// `unknown` until StatsGetResponseSchema parses it: untrusted provider JSON.
	const body = await makeThejobsapiRequest<unknown>(
		'/v1/stats',
		ctx.key ?? '',
		{ country: parsed.country },
	);
	const result = StatsGetResponseSchema.parse(body);
	await logEventFromContext(
		ctx,
		'thejobsapi.stats.get',
		{ country: parsed.country ?? null },
		'completed',
	);
	return result;
};

export const Stats = { get };
