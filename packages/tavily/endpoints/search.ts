import { logEventFromContext } from 'corsair/core';
import { makeTavilyRequest, withUsage } from '../client';
import type { TavilyEndpoints } from '../index';
import type { TavilySearchResponse } from './types';

export const search: TavilyEndpoints['search'] = async (ctx, input) => {
	const response = await makeTavilyRequest<TavilySearchResponse>(
		'search',
		ctx.key,
		{
			method: 'POST',
			body: withUsage(ctx.options.authType, input),
		},
	);

	for (const result of response.results) {
		try {
			await ctx.db.searchResults.upsertByEntityId(result.url, {
				...result,
				query: input.query,
				searchedAt: new Date(),
			});
		} catch (error) {
			console.warn(
				`[tavily] Failed to save search result ${result.url}:`,
				error,
			);
		}
	}

	await logEventFromContext(
		ctx,
		'tavily.search.search',
		{ query: input.query, resultCount: response.results.length },
		'completed',
	);

	return response;
};
