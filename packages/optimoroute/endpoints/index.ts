import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { OptimoRouteContext } from '../index';

function operation<
	// Constrain the parsed input to an object while preserving each schema’s own field types.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET' | 'POST',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		OptimoRouteContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			const field = issue?.path[0];
			const detail =
				issue?.code === 'unrecognized_keys' ? 'unknown fields' : issue?.code;
			throw new Error(
				`Invalid OptimoRoute ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid OptimoRoute ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const ok = z.object({ success: z.literal(true) });
const text = z.string().trim().min(1);
const schedule = z.object({
	liveEstimate: z
		.object({
			arrivalTimeDt: z.string().nullable(),
			startTimeDt: z.string().nullable(),
		})
		.nullish(),
	driverSerial: z.string(),
	driverExternalId: z.string().nullish(),
	vehicleRegistration: z.string().nullish(),
	stopNumber: z.int(),
	scheduledAt: z.string(),
	scheduledAtDt: z.string().nullish(),
	arrivalTimeDt: z.string().nullish(),
	travelTime: z.number().nullish(),
});
const state = z.object({
	state: z.string(),
	sentAtUtc: z.string().nullish(),
	scheduledForUtc: z.string().nullish(),
	changes: z
		.object({
			totalCnt: z.int(),
			addedCnt: z.int(),
			modifiedCnt: z.int(),
			removedCnt: z.int(),
		})
		.nullish(),
});
const stop = z.object({
	stopNumber: z.int(),
	orderNo: z.string().nullish(),
	id: z.string().nullish(),
	scheduledAt: z.string().nullish(),
	scheduledAtDt: z.string().nullish(),
	arrivalTimeDt: z.string().nullish(),
	distance: z.number().nullish(),
	travelTime: z.number().nullish(),
});
const route = z.object({
	driverSerial: z.string().nullish(),
	driverExternalId: z.string().nullish(),
	vehicleRegistration: z.string().nullish(),
	duration: z.number().nullish(),
	distance: z.number().nullish(),
	locked: z.boolean().nullish(),
	stops: z.array(stop),
});
const order = z.object({
	id: text,
	scheduleInformation: schedule.nullish(),
	data: z
		.object({
			orderNo: z.string().nullish(),
			date: z.string().nullish(),
			type: z.string().nullish(),
			duration: z.number().nullish(),
			priority: z.string().nullish(),
			id: z.string().nullish(),
			notes: z.string().nullish(),
			email: z.string().nullish(),
			phone: z.string().nullish(),
			customField1: z.string().nullish(),
			customField2: z.string().nullish(),
			customField3: z.string().nullish(),
			customField4: z.string().nullish(),
			customField5: z.string().nullish(),
			notificationPreference: z.string().nullish(),
			load1: z.number().nullish(),
			load2: z.number().nullish(),
			load3: z.number().nullish(),
			load4: z.number().nullish(),
			location: z
				.object({
					locationNo: z.string().nullish(),
					locationName: z.string().nullish(),
					address: z.string().nullish(),
					latitude: z.number().nullish(),
					longitude: z.number().nullish(),
					notes: z.string().nullish(),
					valid: z.boolean().nullish(),
					checkInTime: z.number().nullish(),
				})
				.nullish(),
			skills: z.array(z.string()).nullish(),
			vehicleFeatures: z.array(z.string()).nullish(),
			allowedWeekdays: z.array(z.string()).nullish(),
		})
		.nullish(),
});
const eventTime = z.object({
	unixTimestamp: z.int(),
	utcTime: z.string(),
	localTime: z.string(),
});
const event = z.object({
	id: z.string().nullish(),
	event: text,
	...eventTime.shape,
	plannedStartTime: eventTime.nullish(),
	position: z
		.object({
			timestamp: z.int(),
			latitude: z.number(),
			longitude: z.number(),
			distanceToLocation: z.number().nullish(),
			accuracy: z.number().nullish(),
			speed: z.number().nullish(),
			heading: z.number().nullish(),
		})
		.nullish(),
	orderNo: z.string().nullish(),
	orderId: z.string().nullish(),
	driverSerial: z.string().nullish(),
	driverExternalId: z.string().nullish(),
});
const dateRange = z
	.strictObject({ from: z.iso.date(), to: z.iso.date() })
	.refine(
		({ from, to }) =>
			from <= to && Date.parse(to) - Date.parse(from) < 35 * 86400000,
	);
const reference = z.union([
	z.strictObject({ id: text }),
	z.strictObject({ orderNo: text }),
]);

const operations = {
	'dispatch.get': operation(
		'dispatch.get',
		'GET',
		'/v1/get_dispatch_status',
		z.strictObject({
			date: z.iso.date().optional(),
			includeRouteChanges: z.boolean().optional(),
		}),
		ok.extend({
			date: z.string().nullable(),
			live: z.boolean(),
			routes: state,
			notifications: state.nullish(),
		}),
		'Check dispatch status for live routes or a date.',
	),
	'routes.list': operation(
		'routes.list',
		'GET',
		'/v1/get_routes',
		z.strictObject({
			date: z.iso.date(),
			driverSerial: text.optional(),
			driverExternalId: text.optional(),
			vehicleRegistration: text.optional(),
		}),
		ok.extend({ routes: z.array(route) }),
		'List route stops and scheduled times for a date.',
	),
	'planning.get': operation(
		'planning.get',
		'GET',
		'/v1/get_planning_status',
		z.strictObject({ planningId: z.int().positive() }),
		ok.extend({
			status: z.enum(['N', 'R', 'C', 'F', 'E']),
			percentageComplete: z.number().nullish(),
		}),
		'Check progress for an existing planning job.',
	),
	'orders.getSchedule': operation(
		'orders.getSchedule',
		'GET',
		'/v1/get_scheduling_info',
		reference,
		ok.extend({
			orderScheduled: z.boolean(),
			scheduleInformation: schedule.nullish(),
		}),
		'Check whether an order has been scheduled by ID or order number.',
	),
	'orders.search': operation(
		'orders.search',
		'POST',
		'/v1/search_orders',
		z
			.strictObject({
				orders: z.array(reference).min(1).optional(),
				dateRange: dateRange.optional(),
				orderStatus: z.array(text).min(1).optional(),
				includeOrderData: z.boolean().optional(),
				includeScheduleInformation: z.boolean().optional(),
				after_tag: text.optional(),
			})
			.refine((v) => !!(v.orders || v.dateRange)),
		ok.extend({ orders: z.array(order), after_tag: z.string().nullish() }),
		'Search orders by reference or date range and continue with after_tag.',
	),
	'events.list': operation(
		'events.list',
		'GET',
		'/v1/get_events',
		z.strictObject({ after_tag: z.string().optional() }),
		ok.extend({
			events: z.array(event),
			tag: z.string(),
			remainingEvents: z.int().nullish(),
		}),
		'Read up to 500 driver events. Pass the returned tag as after_tag.',
	),
};
export const optimorouteEndpoints = {
	dispatch: { get: operations['dispatch.get'].endpoint },
	routes: { list: operations['routes.list'].endpoint },
	planning: { get: operations['planning.get'].endpoint },
	orders: {
		getSchedule: operations['orders.getSchedule'].endpoint,
		search: operations['orders.search'].endpoint,
	},
	events: { list: operations['events.list'].endpoint },
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses the link between each operation ID and its value.
// All three projections below preserve every ID and select fields from that same entry.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const optimorouteEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const optimorouteEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const optimorouteEndpointInputSchemas = project('input');
export const optimorouteEndpointOutputSchemas = project('output');
