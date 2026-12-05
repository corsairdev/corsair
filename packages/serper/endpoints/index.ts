import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { SerperContext } from '..';
import { project, serperRequest } from '../client';
import { SearchInput, SearchOutput } from './types';

type Endpoint = CorsairEndpoint<
	SerperContext,
	z.input<typeof SearchInput>,
	z.output<typeof SearchOutput>
>;

function defined(input: Record<string, unknown>): Record<string, unknown> {
	return Object.fromEntries(
		Object.entries(input).filter(([, value]) => value !== undefined),
	);
}

function search(path: string): Endpoint {
	return async (ctx, raw) => {
		const parsed = SearchInput.parse(raw);
		const body = await serperRequest<unknown>(path, ctx.key, defined(parsed));
		return SearchOutput.parse(project(body));
	};
}

export const serperEndpointsNested = {
	web: { search: search('/search') },
	images: { search: search('/images') },
	videos: { search: search('/videos') },
	places: { search: search('/places') },
	maps: { search: search('/maps') },
	news: { search: search('/news') },
	shopping: { search: search('/shopping') },
	scholar: { search: search('/scholar') },
	autocomplete: { search: search('/autocomplete') },
} as const;
