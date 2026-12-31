import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError, logEventFromContext } from 'corsair/core';
import type { z } from 'zod';
import type { NetapiMethod } from '../client';
import { netapiRequest } from '../client';
import type { NetapiContext } from '../context';
import type {
	CompromisedCheckInput,
	CompromisedCheckResponse,
	DomainLookupInput,
	DomainLookupResponse,
	DomainRankInput,
	DomainRankResponse,
	IpLookupInput,
	IpLookupResponse,
} from './types';
import {
	CompromisedCheckInputSchema,
	CompromisedCheckResponseSchema,
	DomainLookupInputSchema,
	DomainLookupResponseSchema,
	DomainRankInputSchema,
	DomainRankResponseSchema,
	IpLookupInputSchema,
	IpLookupResponseSchema,
} from './types';

async function call<S extends z.ZodType>(
	ctx: NetapiContext,
	method: NetapiMethod,
	query: Record<string, string | number | undefined>,
	schema: S,
	event: string,
): Promise<z.infer<S>> {
	// unknown: the raw JSON body; the response schema narrows it.
	const body = await netapiRequest<unknown>(ctx.key, method, query);
	const parsed = schema.safeParse(body);
	if (!parsed.success) {
		throw new Error(`Unexpected NetAPI ${method} response`);
	}
	await logEventFromContext(ctx, event, { count: 1 }, 'completed');
	return parsed.data;
}

// lookup-domain and lookup-ip need the token of a NetAPI account (a free one
// is enough). Without it, fail before the request with the core auth error.
function requireKey(ctx: NetapiContext): string {
	if (!ctx.key) throw new AuthMissingError('netapi', 'api_key');
	return ctx.key;
}

export const checkCompromised: CorsairEndpoint<
	NetapiContext,
	CompromisedCheckInput,
	CompromisedCheckResponse
> = async (ctx, input) => {
	const parsed = CompromisedCheckInputSchema.parse(input ?? {});
	return call(
		ctx,
		'compromised-check',
		{ value: parsed.value },
		CompromisedCheckResponseSchema,
		'netapi.compromised.check',
	);
};

export const getDomainRank: CorsairEndpoint<
	NetapiContext,
	DomainRankInput,
	DomainRankResponse
> = async (ctx, input) => {
	const parsed = DomainRankInputSchema.parse(input ?? {});
	return call(
		ctx,
		'domain-rank',
		{ domain: parsed.domain },
		DomainRankResponseSchema,
		'netapi.domains.rank',
	);
};

export const lookupDomain: CorsairEndpoint<
	NetapiContext,
	DomainLookupInput,
	DomainLookupResponse
> = async (ctx, input) => {
	const parsed = DomainLookupInputSchema.parse(input ?? {});
	requireKey(ctx);
	return call(
		ctx,
		'lookup-domain',
		{ domain: parsed.domain },
		DomainLookupResponseSchema,
		'netapi.domains.lookup',
	);
};

export const lookupIp: CorsairEndpoint<
	NetapiContext,
	IpLookupInput,
	IpLookupResponse
> = async (ctx, input) => {
	const parsed = IpLookupInputSchema.parse(input ?? {});
	requireKey(ctx);
	return call(
		ctx,
		'lookup-ip',
		{ ip: parsed.ip, limit: parsed.limit, page: parsed.page },
		IpLookupResponseSchema,
		'netapi.ips.lookup',
	);
};
