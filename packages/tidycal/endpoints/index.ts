import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { TidyCalContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		TidyCalContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.message;
			throw new Error(
				`Invalid TidyCal ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid TidyCal ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const id = z.int().positive();
const page = id.optional();
const when = z.iso.datetime({ offset: true });
const counts = {
	current_page: z.int().nullish(),
	last_page: z.int().nullish(),
	per_page: z.int().nullish(),
	total: z.int().nullish(),
};
const pagination = { ...counts, meta: z.object(counts).nullish() };
const named = z.object({ id, name: z.string() });
const booking = z.object({
	id,
	contact_id: id.nullish(),
	booking_type_id: id.nullish(),
	starts_at: z.string(),
	ends_at: z.string(),
	cancelled_at: z.string().nullish(),
	timezone: z.string().nullish(),
	seats: z.int().nullish(),
});
const kind = z.object({
	id,
	title: z.string(),
	duration_minutes: z.int(),
	disabled_at: z.string().nullish(),
	price: z.number().nullish(),
	currency_code: z.string().nullish(),
	url_slug: z.string().nullish(),
	private: z.boolean().nullish(),
});
const slot = z.object({
	starts_at: z.string(),
	ends_at: z.string(),
	available_bookings: z.int().nullish(),
});
const schedule = named.extend({
	is_default: z.boolean().nullish(),
	booking_types_count: z.int().nullish(),
	windows: z
		.array(
			z.object({
				weekday: z.int().nullish(),
				start_at: z.string(),
				end_at: z.string(),
				available: z.boolean(),
				recurrence_rule: z.string().nullish(),
			}),
		)
		.nullish(),
});
const range = z
	.strictObject({
		bookingType: id,
		starts_at: z.iso.datetime(),
		ends_at: z.iso.datetime(),
	})
	.refine((value) => {
		const duration = Date.parse(value.ends_at) - Date.parse(value.starts_at);
		return duration >= 0 && duration <= 90 * 86400000;
	}, 'Choose a UTC interval of up to 90 days');

const operations = {
	'bookingTypes.list': operation(
		'bookingTypes.list',
		'GET',
		'/api/booking-types',
		z.strictObject({ page }),
		z.object({ data: z.array(kind), ...pagination }),
		'List personal booking types and durations.',
	),
	'bookingTypes.get': operation(
		'bookingTypes.get',
		'GET',
		'/api/booking-types/{bookingType}',
		z.strictObject({ bookingType: id }),
		z.object({ data: kind }),
		'Read a booking type by ID.',
	),
	'bookingTypes.timeslots': operation(
		'bookingTypes.timeslots',
		'GET',
		'/api/booking-types/{bookingType}/timeslots',
		range,
		z.object({ data: z.array(slot) }),
		'Find free slots in a UTC window of up to 90 days.',
	),
	'bookings.list': operation(
		'bookings.list',
		'GET',
		'/api/bookings',
		z.strictObject({
			page,
			starts_at: when.optional(),
			ends_at: when.optional(),
			cancelled: z.boolean().optional(),
			include_teams: z.boolean().optional(),
			order_by: z
				.string()
				.regex(
					/^(id|starts_at|ends_at|created_at|updated_at|cancelled_at)( (asc|desc))?$/,
				)
				.optional(),
		}),
		z.object({ data: z.array(booking), ...pagination }),
		'List bookings in a date range and optionally include team calendars.',
	),
	'bookings.get': operation(
		'bookings.get',
		'GET',
		'/api/bookings/{booking}',
		z.strictObject({ booking: id }),
		booking,
		'Read the current time and cancellation status of a booking.',
	),
	'bookings.reschedules': operation(
		'bookings.reschedules',
		'GET',
		'/api/booking-reschedules',
		z.strictObject({ page }),
		z.object({
			data: z.array(
				z.object({
					id,
					booking_id: id,
					previous_starts_at: z.string(),
					booking: booking.nullish(),
				}),
			),
			...pagination,
		}),
		'List previous start times for moved bookings.',
	),
	'schedules.list': operation(
		'schedules.list',
		'GET',
		'/api/availability-schedules',
		z.strictObject({}),
		z.object({ data: z.array(schedule) }),
		'List availability schedules and their time windows.',
	),
	'schedules.get': operation(
		'schedules.get',
		'GET',
		'/api/availability-schedules/{schedule}',
		z.strictObject({ schedule: id }),
		z.object({ data: schedule }),
		'Check the windows and default status of a schedule.',
	),
	'teams.list': operation(
		'teams.list',
		'GET',
		'/api/teams',
		z.strictObject({ page }),
		z.object({ data: z.array(named), ...pagination }),
		'List teams visible to the connected account.',
	),
	'teams.get': operation(
		'teams.get',
		'GET',
		'/api/teams/{team}',
		z.strictObject({ team: id }),
		named,
		'Read one team by ID.',
	),
	'teams.users': operation(
		'teams.users',
		'GET',
		'/api/teams/{team}/users',
		z.strictObject({ team: id, page }),
		z.object({ data: z.array(named), ...pagination }),
		'Find team member IDs for the booking host filter.',
	),
	'teams.bookings': operation(
		'teams.bookings',
		'GET',
		'/api/teams/{team}/bookings',
		z.strictObject({
			team: id,
			page,
			start_date: z.iso.date().optional(),
			end_date: z.iso.date().optional(),
			host_id: id.optional(),
			cancelled: z.boolean().optional(),
		}),
		z.object({ data: z.array(booking), ...pagination }),
		'Filter team bookings by day, host or cancellation status.',
	),
	'teams.bookingTypes': operation(
		'teams.bookingTypes',
		'GET',
		'/api/teams/{team}/booking-types',
		z.strictObject({ team: id, page }),
		z.object({ data: z.array(kind), ...pagination }),
		'List booking types on a team calendar.',
	),
	'teams.bookingType': operation(
		'teams.bookingType',
		'GET',
		'/api/teams/{team}/booking-types/{bookingType}',
		z.strictObject({ team: id, bookingType: id }),
		z.object({ data: kind }),
		'Read the selected team booking type.',
	),
};
export const tidycalEndpoints = {
	bookingTypes: {
		list: operations['bookingTypes.list'].endpoint,
		get: operations['bookingTypes.get'].endpoint,
		timeslots: operations['bookingTypes.timeslots'].endpoint,
	},
	bookings: {
		list: operations['bookings.list'].endpoint,
		get: operations['bookings.get'].endpoint,
		reschedules: operations['bookings.reschedules'].endpoint,
	},
	schedules: {
		list: operations['schedules.list'].endpoint,
		get: operations['schedules.get'].endpoint,
	},
	teams: {
		list: operations['teams.list'].endpoint,
		get: operations['teams.get'].endpoint,
		users: operations['teams.users'].endpoint,
		bookings: operations['teams.bookings'].endpoint,
		bookingTypes: operations['teams.bookingTypes'].endpoint,
		bookingType: operations['teams.bookingType'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the relationship between each ID and its field.
// Each projection keeps the original ID and reads only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Preserve each ID's exact input/output pair after Object.fromEntries widens the keys.
export const tidycalEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const tidycalEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const tidycalEndpointInputSchemas = project('input');
export const tidycalEndpointOutputSchemas = project('output');
