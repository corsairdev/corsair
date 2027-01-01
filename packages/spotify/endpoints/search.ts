import type { SpotifyEndpoints } from '../index';
import { call } from './call';
import type { SearchAllResponse } from './types';

export const all: SpotifyEndpoints['searchAll'] = (ctx, input) => {
	const { types, ...query } = input;
	return call<SearchAllResponse>(ctx, 'search.all', input, 'search', {
		query: { ...query, type: types.join(',') },
	});
};
