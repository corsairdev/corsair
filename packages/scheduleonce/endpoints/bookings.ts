import type { ScheduleonceEndpoints } from '..';
import { seg } from '../client';
import { call, listShape, unwrapData } from './call';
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
				hasNextPageAfter: result.nextPageAfter !== null,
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
			path: `/bookings/${seg(id)}`,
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
			path: `/bookings/${seg(id)}/cancel`,
			body,
		}),
		{
			shape: unwrapData,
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
			path: `/bookings/${seg(id)}/no-show`,
		}),
		{
			shape: unwrapData,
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
				path: `/bookings/${seg(id)}/request-reschedule`,
				body,
			}),
			{
				shape: unwrapData,
				log: ({ id }, result) => ({ id, status: result.status ?? undefined }),
			},
		);

export const reassign: ScheduleonceEndpoints['bookingsReassign'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'bookings.reassign',
			input: Inputs.bookingsReassign,
			output: Outputs.bookingsReassign,
		},
		input,
		({ id, ...body }) => ({
			method: 'POST',
			path: `/bookings/${seg(id)}/reassign`,
			body,
		}),
		{
			shape: unwrapData,
			log: ({ id }, result) => ({ id, status: result.status ?? undefined }),
		},
	);
