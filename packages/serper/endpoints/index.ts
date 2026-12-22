import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { SerperContext } from '..';
import type { SerperList } from '../client';
import { project, serperRequest } from '../client';
import { SearchInput, SearchOutput } from './types';

type Endpoint = CorsairEndpoint<
	SerperContext,
	z.input<typeof SearchInput>,
	z.output<typeof SearchOutput>
>;

// `unknown` because the validated input has several value types.
function defined(input: Record<string, unknown>): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(input).filter(([, value]) => value !== undefined),
	);
}

/** One search type: where it posts and the list it answers with. */
function search(path: string, list: SerperList): Endpoint {
	return async (ctx, raw) => {
		const parsed = SearchInput.parse(raw);
		// `unknown` until project checks the reply is a Serper answer with this list.
		const body = await serperRequest<unknown>(path, ctx.key, defined(parsed));
		return SearchOutput.parse(project(body, list));
	};
}

export const serperEndpointsNested = {
	web: { search: search('/search', 'organic') },
	images: { search: search('/images', 'images') },
	videos: { search: search('/videos', 'videos') },
	places: { search: search('/places', 'places') },
	maps: { search: search('/maps', 'places') },
	news: { search: search('/news', 'news') },
	shopping: { search: search('/shopping', 'shopping') },
	scholar: { search: search('/scholar', 'organic') },
	autocomplete: { search: search('/autocomplete', 'suggestions') },
} as const;
