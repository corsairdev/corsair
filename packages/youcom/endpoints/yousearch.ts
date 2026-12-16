import { logEventFromContext } from 'corsair/core';
import { makeYoucomSearchRequest } from '../client';
import type { YoucomEndpoints } from '../index';
import { YouSearchRequestSchema, YouSearchResponseSchema } from './types';

export const LIVECRAWL_REFUSED =
	"youcom: `livecrawl` isn't available on authType 'managed_pricing': You.com bills live-crawled pages on top of the search, and Corsair's key is priced per search. Leave `livecrawl` out, or use authType 'api_key' with your own You.com key.";

function searchResultEntityId(
	query: string,
	resultType: 'web' | 'news',
	url: string,
): string {
	return [query, resultType, url].join(':');
}

export const youSearch: YoucomEndpoints['youSearch'] = async (ctx, input) => {
	const request = YouSearchRequestSchema.parse(input);
	// You.com bills each live-crawled page on top of the call ($1 per 1,000
	// pages), and its answer doesn't say how many it crawled. Corsair's key is
	// priced per call, so live crawling needs the customer's own key.
	if (ctx.options?.authType === 'managed_pricing' && request.livecrawl) {
		throw new Error(LIVECRAWL_REFUSED);
	}
	const response = YouSearchResponseSchema.parse(
		await makeYoucomSearchRequest<unknown>(ctx.key, request),
	);

	const webResults = response.results.web ?? [];
	for (const result of webResults) {
		try {
			await ctx.db.searchResults.upsertByEntityId(
				searchResultEntityId(request.query, 'web', result.url),
				{
					...result,
					resultType: 'web' as const,
					query: request.query,
					searchedAt: new Date(),
				},
			);
		} catch (error) {
			console.warn(
				`[youcom] Failed to save web search result ${result.url}:`,
				error,
			);
		}
	}

	const newsResults = response.results.news ?? [];
	for (const result of newsResults) {
		try {
			await ctx.db.searchResults.upsertByEntityId(
				searchResultEntityId(request.query, 'news', result.url),
				{
					...result,
					resultType: 'news' as const,
					query: request.query,
					searchedAt: new Date(),
				},
			);
		} catch (error) {
			console.warn(
				`[youcom] Failed to save news search result ${result.url}:`,
				error,
			);
		}
	}

	await logEventFromContext(
		ctx,
		'youcom.yousearch.youSearch',
		{
			query: request.query,
			webResultCount: webResults.length,
			newsResultCount: newsResults.length,
		},
		'completed',
	);

	return response;
};
