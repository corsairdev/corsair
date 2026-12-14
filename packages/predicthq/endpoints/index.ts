import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { PredictHQContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		PredictHQContext,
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
				`Invalid PredictHQ ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid PredictHQ ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const text = z.string().trim().min(1);
const opt = text.optional();
const count = z.int().nonnegative();
const coordinateValue = z.union([
	z.string().regex(/^-?\d+(?:\.\d+)?$/),
	z.number(),
]);
const coordinate = z
	.string()
	.regex(/^-?\d+(?:\.\d+)?,-?\d+(?:\.\d+)?$/)
	.refine((v) => {
		const [lat, lon] = v.split(',').map(Number);
		return Math.abs(lat!) <= 90 && Math.abs(lon!) <= 180;
	}, 'Invalid coordinates');
const paging = {
	limit: z.int().positive().optional(),
	offset: count.optional(),
};
const placePaging = { ...paging, limit: z.int().min(1).max(10000).optional() };
const hierarchy = z.object({ place_id: text, type: text });
const place = z.object({
	id: text,
	type: text,
	name: z.string(),
	location: z.array(z.number()),
	county: z.string().nullish(),
	region: z.string().nullish(),
	country: z.string().nullish(),
	country_alpha2: z.string().nullish(),
	country_alpha3: z.string().nullish(),
});
const dates = {
	'start.gte': opt,
	'start.lte': opt,
	'start.tz': opt,
	'updated.gte': opt,
	'updated.lte': opt,
};
const eventFilters = {
	...dates,
	id: opt,
	category: opt,
	label: opt,
	q: opt,
	country: opt,
	state: opt,
	sort: opt,
	'place.scope': opt,
	'place.exact': opt,
	'active.gte': opt,
	'active.lte': opt,
	'active.tz': opt,
	'rank.gte': count.max(100).optional(),
	'rank.lte': count.max(100).optional(),
	within: text
		.refine(
			(v) =>
				/^\d+(?:\.\d+)?(?:m|km|mi|ft)@/.test(v) &&
				coordinate.safeParse(v.split('@').slice(1).join('@')).success,
			'Invalid radius or location',
		)
		.optional(),
};
const event = z.object({
	id: text,
	title: z.string(),
	category: text,
	country: z.string(),
	state: text,
	description: z.string().nullish(),
	rank: z.int().nullish(),
	local_rank: z.int().nullish(),
	phq_attendance: z.int().nullish(),
	location: z.array(z.number()).nullish(),
	timezone: z.string().nullish(),
	start: z.string().nullable(),
	end: z.string().nullable(),
	updated: z.string().nullish(),
	labels: z.array(z.string()).nullish(),
});
const totals = z.record(z.string(), count).nullish();
const broadcastFilters = {
	...dates,
	broadcast_id: opt,
	broadcast_status: opt,
	record_status: opt,
	'location.place_id': opt,
	'location.origin': coordinate.optional(),
	'event.event_id': opt,
	'event.category': opt,
	'event.label': opt,
	'phq_viewership.gte': count.optional(),
	'phq_viewership.lte': count.optional(),
};
const broadcast = z.object({
	broadcast_id: text,
	updated: text,
	first_seen: text,
	record_status: text,
	duplicate_of_id: text.nullish(),
	broadcast_status: text.nullish(),
	phq_viewership: count.nullish(),
	dates: z.object({ start: text, start_local: opt, timezone: opt }).nullish(),
	event: z
		.object({ event_id: text, title: z.string(), category: text })
		.nullish(),
});

const operations = {
	'places.search': operation(
		'places.search',
		'GET',
		'/v1/places',
		z.strictObject({
			...placePaging,
			id: opt,
			q: opt,
			type: opt,
			country: opt,
			location: text
				.refine(
					(v) => v.startsWith('@') && coordinate.safeParse(v.slice(1)).success,
					'Use @latitude,longitude',
				)
				.optional(),
		}),
		z.object({ count, results: z.array(place) }),
		'Search for place identifiers by name, location or country.',
	),
	'places.hierarchies': operation(
		'places.hierarchies',
		'GET',
		'/v1/places/hierarchies',
		z.strictObject({
			...placePaging,
			'location.place_id': opt,
			country: opt,
			level: opt,
			'location.origin': coordinate.optional(),
		}),
		z.object({ count, place_hierarchies: z.array(z.array(hierarchy)) }),
		'Read ordered administrative levels around a place.',
	),
	'places.radius': operation(
		'places.radius',
		'GET',
		'/v1/suggested-radius/',
		z.strictObject({
			'location.origin': coordinate,
			radius_unit: z.enum(['m', 'km', 'ft', 'mi']).optional(),
			industry: z
				.enum([
					'accommodation',
					'restaurants',
					'retail',
					'parking',
					'cpg',
					'tourism',
					'marketing',
					'transportation',
					'other',
				])
				.optional(),
		}),
		z.object({
			radius: z.number(),
			radius_unit: text,
			location: z.object({ lat: coordinateValue, lon: coordinateValue }),
		}),
		'Estimate an industry-specific search radius for a coordinate.',
	),
	'events.search': operation(
		'events.search',
		'GET',
		'/v1/events/',
		z.strictObject({ ...paging, ...eventFilters }),
		z.object({ count, overflow: z.boolean(), results: z.array(event) }),
		'Filter events by place, time, rank, keyword or category.',
	),
	'events.count': operation(
		'events.count',
		'GET',
		'/v1/events/count/',
		z.strictObject({ ...eventFilters }),
		z.object({
			count,
			top_rank: count.nullish(),
			top_local_rank: count.nullish(),
			top_aviation_rank: count.nullish(),
			categories: totals,
			labels: totals,
			phq_labels: totals,
		}),
		'Summarize event counts by category and label.',
	),
	'broadcasts.search': operation(
		'broadcasts.search',
		'GET',
		'/v1/broadcasts/',
		z.strictObject({ ...paging, ...broadcastFilters, sort: opt }),
		z.object({ count, overflow: z.boolean(), results: z.array(broadcast) }),
		'List broadcasts with projected viewership and associated event details.',
	),
	'broadcasts.count': operation(
		'broadcasts.count',
		'GET',
		'/v1/broadcasts/count/',
		z.strictObject({ ...broadcastFilters }),
		z.object({ count }),
		'Count broadcasts by status, location, time or audience.',
	),
};
export const predicthqEndpoints = {
	places: {
		search: operations['places.search'].endpoint,
		hierarchies: operations['places.hierarchies'].endpoint,
		radius: operations['places.radius'].endpoint,
	},
	events: {
		search: operations['events.search'].endpoint,
		count: operations['events.count'].endpoint,
	},
	broadcasts: {
		search: operations['broadcasts.search'].endpoint,
		count: operations['broadcasts.count'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
function project<K extends keyof Operations[OperationId]>(field: K) {
	// Every ID keeps its own field. fromEntries loses this key/value relationship.
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
// Each pair comes from the same operation. fromEntries widens the keys to string.
export const predicthqEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// No IDs are filtered or renamed, so restore the per-ID metadata lost by fromEntries.
export const predicthqEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const predicthqEndpointInputSchemas = project('input');
export const predicthqEndpointOutputSchemas = project('output');
