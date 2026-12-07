import type { ScheduleonceEndpoints } from '..';
import { seg } from '../client';
import { call, listShape } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

export const list: ScheduleonceEndpoints['masterPagesList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'masterPages.list',
			input: Inputs.masterPagesList,
			output: Outputs.masterPagesList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/master-pages',
			query: { ...parsed },
		}),
		{
			shape: listShape,
			log: (_, result) => ({
				count: result.data.length,
				hasNextPageAfter: result.nextPageAfter !== null,
			}),
		},
	);

export const get: ScheduleonceEndpoints['masterPagesGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'masterPages.get',
			input: Inputs.masterPagesGet,
			output: Outputs.masterPagesGet,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/master-pages/${seg(id)}`,
		}),
	);

// The docs show no request body for this variant, unlike the booking
// calendar one; verified against the reconstructed spec.
export const oneTimeLink: ScheduleonceEndpoints['masterPagesOneTimeLink'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'masterPages.oneTimeLink',
			input: Inputs.masterPagesOneTimeLink,
			output: Outputs.masterPagesOneTimeLink,
		},
		input,
		({ id }) => ({
			method: 'POST',
			path: `/master-pages/${seg(id)}/one-time-links`,
		}),
		// The link URL is a credential, so only the ID is logged.
		{
			log: (_, result) => ({ id: result.id ?? undefined }),
		},
	);
