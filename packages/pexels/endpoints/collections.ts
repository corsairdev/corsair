import type { PexelsEndpoints } from '..';
import { call, segment, withId } from './call';
import {
	PexelsEndpointInputSchemas as Inputs,
	PexelsEndpointOutputSchemas as Outputs,
} from './types';

export const list: PexelsEndpoints['collectionsList'] = async (ctx, input) => {
	// These are the collections of whoever owns the key. On Corsair's key that
	// is Corsair's own Pexels account, which no customer should see. Hub has no
	// price for it either, so it refuses the call before this runs.
	if (ctx.options.authType === 'managed_pricing') {
		throw new Error(
			"Pexels: collections.list reads the key owner's own collections, so it needs your own Pexels key. collections.listFeatured works on Corsair's key.",
		);
	}
	return call(
		ctx,
		{
			event: 'collections.list',
			input: Inputs.collectionsList,
			output: Outputs.collectionsList,
		},
		input,
		(paging) => ({ method: 'GET', path: '/v1/collections', query: paging }),
		{ log: (_, page) => ({ count: page.collections.length }) },
	);
};

export const listFeatured: PexelsEndpoints['collectionsListFeatured'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'collections.listFeatured',
			input: Inputs.collectionsListFeatured,
			output: Outputs.collectionsListFeatured,
		},
		input,
		(paging) => ({
			method: 'GET',
			path: '/v1/collections/featured',
			query: paging,
		}),
		{ log: (_, page) => ({ count: page.collections.length }) },
	);

export const listMedia: PexelsEndpoints['collectionsListMedia'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'collections.listMedia',
			input: Inputs.collectionsListMedia,
			output: Outputs.collectionsListMedia,
		},
		withId('collectionId', input),
		({ collectionId, ...paging }) => ({
			method: 'GET',
			path: `/v1/collections/${segment(collectionId)}`,
			query: paging,
		}),
		{ log: (_, page) => ({ count: page.media.length }) },
	);
