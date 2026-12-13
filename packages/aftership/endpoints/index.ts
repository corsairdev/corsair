import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { AfterShipContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => Request,
) {
	const endpoint: CorsairEndpoint<
		AfterShipContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				`Invalid AfterShip ${id} input at ${issue?.path.join('.') || 'root'} (${issue?.code})`,
			);
		}
		const payload = await send(ctx.key, id, wire(parsed.data));
		const result = output.safeParse(payload);
		if (!result.success)
			throw new Error(
				`Invalid or empty AfterShip ${id} response.${riskLevel === 'read' ? '' : ' Check the outcome before retrying.'}`,
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}
const text = z.string().trim().min(1);
const positive = z.int().positive();
const segment = text.regex(/^[A-Za-z0-9_-]+$/);

const courier = z.object({
	slug: text,
	name: text,
	other_name: z.string().nullish(),
	required_fields: z.array(z.string()).nullish(),
});
const couriers = z.object({
	data: z.object({ couriers: z.array(courier), total: z.int().optional() }),
});
const tracking = z.object({
	id: text,
	tracking_number: text,
	slug: text.nullish(),
	active: z.boolean().optional(),
	tag: z.string().nullish(),
	subtag: z.string().nullish(),
	title: z.string().nullish(),
	order_id: z.string().nullish(),
	updated_at: z.string().optional(),
	transit_time: z.number().nullish(),
	checkpoints: z
		.array(
			z.object({
				checkpoint_time: text,
				tag: z.string().nullish(),
				subtag: z.string().nullish(),
				slug: z.string().nullish(),
			}),
		)
		.nullish(),
});
const single = z.object({ data: tracking });
const pagination = z.object({
	total: z.int().optional(),
	has_next_page: z.boolean(),
	next_cursor: z.string().nullish(),
});
const page = { cursor: text.optional(), limit: positive.max(200).optional() };
const connection = z.object({
	id: text,
	courier_slug: text,
	created_at: z.string().optional(),
	updated_at: z.string().optional(),
});
const date = z.iso.datetime({ offset: true });
const destination = {
	destination_postal_code: text.optional(),
	destination_country_region: text.regex(/^[A-Z]{3}$/).optional(),
	origin_country_region: text.regex(/^[A-Z]{3}$/).optional(),
};

const operations = {
	'couriers.list': operation(
		'couriers.list',
		'read',
		'List couriers and their required tracking fields.',
		z.strictObject({ active: z.boolean().optional(), slug: text.optional() }),
		couriers,
		(args) => ({
			method: 'GET',
			path: `/couriers`,
			query: { active: args['active'], slug: args['slug'] },
		}),
	),
	'couriers.detect': operation(
		'couriers.detect',
		'read',
		'Identify candidate couriers for a tracking number.',
		z.strictObject({
			body: z.strictObject({
				tracking_number: text,
				slug: z.array(text).optional(),
				tracking_ship_date: z
					.string()
					.regex(/^\d{8}$/)
					.refine(
						(value) =>
							z.iso
								.date()
								.safeParse(
									value.slice(0, 4) +
										'-' +
										value.slice(4, 6) +
										'-' +
										value.slice(6),
								).success,
						'Expected a valid YYYYMMDD date',
					)
					.optional(),
				...destination,
			}),
		}),
		couriers,
		(args) => ({ method: 'POST', path: `/couriers/detect`, body: args.body }),
	),
	'trackings.list': operation(
		'trackings.list',
		'read',
		'Search shipments by carrier, number, order, status or time range.',
		z.strictObject({
			...page,
			keyword: text.optional(),
			tracking_numbers: text.optional(),
			slug: text.optional(),
			order_id: text.optional(),
			tag: text.optional(),
			created_at_min: date.optional(),
			created_at_max: date.optional(),
			updated_at_min: date.optional(),
			updated_at_max: date.optional(),
		}),
		z.object({ data: z.object({ pagination, trackings: z.array(tracking) }) }),
		(args) => ({
			method: 'GET',
			path: `/trackings`,
			query: {
				cursor: args['cursor'],
				limit: args['limit'],
				keyword: args['keyword'],
				tracking_numbers: args['tracking_numbers'],
				slug: args['slug'],
				order_id: args['order_id'],
				tag: args['tag'],
				created_at_min: args['created_at_min'],
				created_at_max: args['created_at_max'],
				updated_at_min: args['updated_at_min'],
				updated_at_max: args['updated_at_max'],
			},
		}),
	),
	'trackings.create': operation(
		'trackings.create',
		'destructive',
		'Start tracking a shipment. This can use quota and trigger notifications.',
		z.strictObject({
			body: z.strictObject({
				tracking_number: text,
				slug: text.optional(),
				title: text.optional(),
				order_id: text.optional(),
				order_number: text.optional(),
				note: z.string().optional(),
				shipment_tags: z.array(text).optional(),
				tracking_ship_date: z
					.union([z.iso.date(), z.iso.datetime({ local: true, offset: true })])
					.optional(),
				...destination,
			}),
		}),
		single,
		(args) => ({ method: 'POST', path: `/trackings`, body: args.body }),
	),
	'trackings.get': operation(
		'trackings.get',
		'read',
		'Get shipment status and checkpoints.',
		z.strictObject({ id: segment }),
		single,
		(args) => ({
			method: 'GET',
			path: `/trackings/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'trackings.delete': operation(
		'trackings.delete',
		'destructive',
		'Delete tracking for this shipment.',
		z.strictObject({ id: segment }),
		single,
		(args) => ({
			method: 'DELETE',
			path: `/trackings/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'trackings.retrack': operation(
		'trackings.retrack',
		'destructive',
		'Restart expired tracking. This may consume quota and is limited to three attempts.',
		z.strictObject({ id: segment }),
		single,
		(args) => ({
			method: 'POST',
			path: `/trackings/${encodeURIComponent(String(args.id))}/retrack`,
		}),
	),
	'trackings.complete': operation(
		'trackings.complete',
		'destructive',
		'Mark a shipment complete and stop automatic updates.',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				reason: z.enum(['DELIVERED', 'LOST', 'RETURNED_TO_SENDER']),
				event_datetime: z
					.union([z.iso.date(), z.iso.datetime({ local: true })])
					.optional(),
			}),
		}),
		single,
		(args) => ({
			method: 'POST',
			path: `/trackings/${encodeURIComponent(String(args.id))}/mark-as-completed`,
			body: args.body,
		}),
	),
	'trackings.update': operation(
		'trackings.update',
		'write',
		'Edit shipment metadata. An empty note clears it.',
		z.strictObject({
			id: segment,
			body: z
				.strictObject({
					title: z.string().optional(),
					order_id: z.string().optional(),
					note: z.string().optional(),
				})
				.refine((v) => Object.values(v).some((x) => x !== undefined)),
		}),
		single,
		(args) => ({
			method: 'PUT',
			path: `/trackings/${encodeURIComponent(String(args.id))}`,
			body: args.body,
		}),
	),
	'connections.list': operation(
		'connections.list',
		'read',
		'List connected carrier accounts without their credentials.',
		z.strictObject({ ...page, courier_slug: text.optional() }),
		z.object({
			data: z.object({ pagination, courier_connections: z.array(connection) }),
		}),
		(args) => ({
			method: 'GET',
			path: `/courier-connections`,
			query: {
				cursor: args['cursor'],
				limit: args['limit'],
				courier_slug: args['courier_slug'],
			},
		}),
	),
	'connections.get': operation(
		'connections.get',
		'read',
		'Get carrier connection metadata without credentials.',
		z.strictObject({ id: segment }),
		z.object({ data: connection }),
		(args) => ({
			method: 'GET',
			path: `/courier-connections/${encodeURIComponent(String(args.id))}`,
		}),
	),
} as const;
export const aftershipEndpoints = {
	couriers: {
		list: operations['couriers.list'].endpoint,
		detect: operations['couriers.detect'].endpoint,
	},
	trackings: {
		list: operations['trackings.list'].endpoint,
		create: operations['trackings.create'].endpoint,
		get: operations['trackings.get'].endpoint,
		delete: operations['trackings.delete'].endpoint,
		retrack: operations['trackings.retrack'].endpoint,
		complete: operations['trackings.complete'].endpoint,
		update: operations['trackings.update'].endpoint,
	},
	connections: {
		list: operations['connections.list'].endpoint,
		get: operations['connections.get'].endpoint,
	},
};
type Operations = typeof operations;
type OperationId = keyof Operations;
// Object.fromEntries loses literal keys. Each projection below keeps the original
// operation name paired with fields taken only from that operation.
function project<K extends keyof Operations[OperationId]>(field: K) {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, op[field]]),
	) as {
		[Id in OperationId]: Operations[Id][K];
	};
}
export const aftershipEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const aftershipEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const aftershipEndpointInputSchemas = project('input');
export const aftershipEndpointOutputSchemas = project('output');
