import type { ScheduleonceEndpoints } from '..';
import { call, listShape } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

export const list: ScheduleonceEndpoints['bookingsList'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'bookings.list',
			input: Inputs.bookingsList,
			output: Outputs.bookingsList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/bookings',
			query: { ...parsed },
		}),
		{
			shape: listShape,
			log: (_, result) => ({
				count: result.data.length,
				hasNext: result.nextPageAfter !== null,
			}),
		},
	);

export const get: ScheduleonceEndpoints['bookingsGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'bookings.get',
			input: Inputs.bookingsGet,
			output: Outputs.bookingsGet,
		},
		input,
		({ id, expand }) => ({
			method: 'GET',
			path: `/bookings/${id}`,
			query: { expand },
		}),
	);

export const cancel: ScheduleonceEndpoints['bookingsCancel'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'bookings.cancel',
			input: Inputs.bookingsCancel,
			output: Outputs.bookingsCancel,
		},
		input,
		({ id, ...body }) => ({
			method: 'POST',
			path: `/bookings/${id}/cancel`,
			body,
		}),
		{
			log: ({ id }, result) => ({ id, status: result.status ?? undefined }),
		},
	);

export const noShow: ScheduleonceEndpoints['bookingsNoShow'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'bookings.noShow',
			input: Inputs.bookingsNoShow,
			output: Outputs.bookingsNoShow,
		},
		input,
		({ id }) => ({
			method: 'POST',
			path: `/bookings/${id}/no-show`,
		}),
		{
			log: ({ id }, result) => ({ id, status: result.status ?? undefined }),
		},
	);

export const requestReschedule: ScheduleonceEndpoints['bookingsRequestReschedule'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'bookings.requestReschedule',
				input: Inputs.bookingsRequestReschedule,
				output: Outputs.bookingsRequestReschedule,
			},
			input,
			({ id, ...body }) => ({
				method: 'POST',
				path: `/bookings/${id}/request-reschedule`,
				body,
			}),
			{
				log: ({ id }, result) => ({ id, status: result.status ?? undefined }),
			},
		);
