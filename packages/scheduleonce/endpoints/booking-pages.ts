import type { ScheduleonceEndpoints } from '..';
import { seg } from '../client';
import { call, listShape } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

export const list: ScheduleonceEndpoints['bookingPagesList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'bookingPages.list',
			input: Inputs.bookingPagesList,
			output: Outputs.bookingPagesList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/booking-pages',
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

export const get: ScheduleonceEndpoints['bookingPagesGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'bookingPages.get',
			input: Inputs.bookingPagesGet,
			output: Outputs.bookingPagesGet,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/booking-pages/${seg(id)}`,
		}),
	);
