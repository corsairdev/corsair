import type { ScheduleonceEndpoints } from '..';
import { seg } from '../client';
import { call, listShape } from './call';
import {
	ScheduleonceEndpointInputSchemas as Inputs,
	ScheduleonceEndpointOutputSchemas as Outputs,
} from './types';

export const list: ScheduleonceEndpoints['bookingCalendarsList'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'bookingCalendars.list',
			input: Inputs.bookingCalendarsList,
			output: Outputs.bookingCalendarsList,
		},
		input,
		(parsed) => ({
			method: 'GET',
			path: '/booking-calendars',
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

export const get: ScheduleonceEndpoints['bookingCalendarsGet'] = (ctx, input) =>
	call(
		ctx,
		{
			event: 'bookingCalendars.get',
			input: Inputs.bookingCalendarsGet,
			output: Outputs.bookingCalendarsGet,
		},
		input,
		({ id }) => ({
			method: 'GET',
			path: `/booking-calendars/${seg(id)}`,
		}),
	);

export const timeSlots: ScheduleonceEndpoints['bookingCalendarsTimeSlots'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'bookingCalendars.timeSlots',
			input: Inputs.bookingCalendarsTimeSlots,
			output: Outputs.bookingCalendarsTimeSlots,
		},
		input,
		({ id, start_time, end_time, duration }) => ({
			method: 'GET',
			path: `/booking-calendars/${seg(id)}/time-slots`,
			query: { start_time, end_time, duration },
		}),
		{
			log: (_, result) => ({ count: result.length }),
		},
	);

export const book: ScheduleonceEndpoints['bookingCalendarsBook'] = (
	ctx,
	input,
) =>
	call(
		ctx,
		{
			event: 'bookingCalendars.book',
			input: Inputs.bookingCalendarsBook,
			output: Outputs.bookingCalendarsBook,
		},
		input,
		({ id, ...body }) => ({
			method: 'POST',
			path: `/booking-calendars/${seg(id)}/schedule`,
			body,
		}),
		{
			log: (_, result) => ({ bookingId: result.id }),
		},
	);

export const oneTimeLink: ScheduleonceEndpoints['bookingCalendarsOneTimeLink'] =
	(ctx, input) =>
		call(
			ctx,
			{
				event: 'bookingCalendars.oneTimeLink',
				input: Inputs.bookingCalendarsOneTimeLink,
				output: Outputs.bookingCalendarsOneTimeLink,
			},
			input,
			({ id, ...body }) => ({
				method: 'POST',
				path: `/booking-calendars/${seg(id)}/one-time-links`,
				body,
			}),
			// The link URL is a credential, so only the ID is logged.
			{
				log: (_, result) => ({ id: result.id ?? undefined }),
			},
		);
