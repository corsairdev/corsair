import type { SpotifyEndpoints } from '../index';
import { call, refuseUnusable } from './call';
import { lacks } from './reply';
import type { SearchAllResponse } from './types';
import { SpotifyEndpointOutputSchemas } from './types';

const { best_match: _, ...groups } =
	SpotifyEndpointOutputSchemas.searchAll.shape;

export const all: SpotifyEndpoints['searchAll'] = async (ctx, input) => {
	const { types, ...query } = input;
	const found = await call<SearchAllResponse>(
		ctx,
		'search.all',
		input,
		'search',
		{ query: { ...query, type: types.join(',') } },
	);
	// Spotify may leave a group out, such as audiobooks in most countries. One
	// that it sends has to hold what a search for that kind alone holds.
	const missing = Object.entries(groups).flatMap(([name, page]) => {
		const group = found[name as keyof typeof groups];
		if (group === undefined) return [];
		return lacks(page.unwrap(), group).map((part) => `${name}.${part}`);
	});
	refuseUnusable(missing);
	return found;
};
