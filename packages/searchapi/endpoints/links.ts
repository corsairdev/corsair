import type { CorsairEndpoint } from 'corsair/core';
import { logEventFromContext } from 'corsair/core';
import { asRecord, searchApiPost } from '../client';
import type { SearchApiContext } from '../context';
import type { ResolveLinksInput, ResolveLinksResponse } from './types';
import { ResolveLinksInputSchema, ResolveLinksResponseSchema } from './types';

export const resolveLinks: CorsairEndpoint<
	SearchApiContext,
	ResolveLinksInput,
	ResolveLinksResponse
> = async (ctx, input) => {
	const { from = 'google', tokens } = ResolveLinksInputSchema.parse(
		input ?? {},
	);
	// unknown: raw JSON; the rows are narrowed below.
	const body = await searchApiPost<unknown>(ctx.key, '/api/v1/search', {
		engine: `${from}_resolve`,
		results: tokens.map((link_token) => ({ link_token })),
	});
	const rows = asRecord(body)?.results;
	if (!Array.isArray(rows)) {
		throw new Error('SearchAPI resolve response was missing its results');
	}
	await logEventFromContext(
		ctx,
		'searchapi.links.resolve',
		{ count: rows.length },
		'completed',
	);
	return ResolveLinksResponseSchema.parse({
		links: rows,
		retry_after: asRecord(body)?.retry_after,
	});
};
