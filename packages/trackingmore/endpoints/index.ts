import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { TrackingMoreContext } from '../index';

function operation<Input extends z.ZodType, Output extends z.ZodType>(
	id: string,
	riskLevel: 'read' | 'write' | 'destructive',
	description: string,
	input: Input,
	output: Output,
	wire: (args: z.output<Input>) => Request,
) {
	const endpoint: CorsairEndpoint<
		TrackingMoreContext,
		z.input<Input>,
		z.output<Output>
	> = async (ctx, raw) => {
		const parsed = input.safeParse(raw);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error(
				`Invalid TrackingMore ${id} input at ${issue?.path.join('.') || 'root'} (${issue?.code})`,
			);
		}
		const payload = await send(ctx.key, id, wire(parsed.data));
		const result = output.safeParse(payload);
		if (!result.success)
			throw new Error(
				`Invalid or empty TrackingMore ${id} response.${riskLevel === 'read' ? '' : ' Check the outcome before retrying.'}`,
			);
		return result.data;
	};
	return { endpoint, input, output, riskLevel, description };
}
const text = z.string().trim().min(1);
const positive = z.int().positive();
const segment = text.regex(/^[A-Za-z0-9_-]+$/);

const meta = z.object({ code: z.literal([200, 201, '200', '201']) });
const courier = z.object({
	courier_name: text,
	courier_code: text,
	courier_country_iso2: z.string().nullish(),
	tracking_required_fields: z.array(text).nullish(),
	optional_fields: z.array(text).nullish(),
});
const couriers = z.object({ meta, data: z.array(courier) });
const iso = text.regex(/^[A-Z]{2}$/);
const trackingNumber = text.regex(/^[^,\s]+$/);
const details = {
	order_number: text.optional(),
	title: text.optional(),
	origin_country_iso2: iso.optional(),
	destination_country_iso2: iso.optional(),
	recipient_postcode: text.optional(),
};
const create = z.strictObject({
	tracking_number: trackingNumber,
	courier_code: text,
	...details,
});
const tracking = z.object({
	id: text,
	tracking_number: text,
	courier_code: text,
	title: z.string().nullish(),
	delivery_status: z.string().nullish(),
	order_number: z.string().nullish(),
	created_at: z.string().optional(),
	updating: z.boolean().optional(),
});
const one = z.object({ meta, data: tracking });
const awb = text.regex(/^\d{3}[ -]?\d{8}$/);
const waybill = z.object({
	awb_number: text,
	awb_status: z.string().nullish(),
	awb_substatus: z.string().nullish(),
	origin: z.string().nullish(),
	destination: z.string().nullish(),
	last_event: z.string().nullish(),
});
const code = z.union([z.number(), text]);

const operations = {
	'couriers.list': operation(
		'couriers.list',
		'read',
		'List supported couriers and required tracking fields.',
		z.strictObject({}),
		couriers,
		() => ({ method: 'GET', path: `/couriers/all` }),
	),
	'couriers.detect': operation(
		'couriers.detect',
		'read',
		'Find couriers matching a tracking number.',
		z.strictObject({
			body: z.strictObject({ tracking_number: trackingNumber }),
		}),
		couriers,
		(args) => ({ method: 'POST', path: `/couriers/detect`, body: args.body }),
	),
	'trackings.create': operation(
		'trackings.create',
		'destructive',
		'Start tracking a package. Costs one credit per new tracking number and courier combination.',
		z.strictObject({ body: create }),
		one,
		(args) => ({ method: 'POST', path: `/trackings/create`, body: args.body }),
	),
	'trackings.batch': operation(
		'trackings.batch',
		'destructive',
		'Register up to 40 packages at one credit per new pair. Inspect the error array for partial failures.',
		z.strictObject({ body: z.array(create).min(1).max(40) }),
		z.object({
			meta,
			data: z.object({
				success: z.array(tracking),
				error: z.array(
					z.object({
						tracking_number: text,
						courier_code: text,
						errorCode: code,
					}),
				),
			}),
		}),
		(args) => ({ method: 'POST', path: `/trackings/batch`, body: args.body }),
	),
	'trackings.list': operation(
		'trackings.list',
		'read',
		'List tracking results. Separate up to 40 tracking numbers with commas.',
		z.strictObject({
			tracking_numbers: text
				.refine(
					(s) =>
						z.array(trackingNumber).max(40).safeParse(s.split(',')).success,
				)
				.optional(),
			courier_code: text.optional(),
			archived_status: z.enum(['true', 'tracking']).optional(),
			items_amount: positive.max(200).optional(),
			pages_amount: positive.optional(),
		}),
		z.object({ meta, data: z.array(tracking) }),
		(args) => ({
			method: 'GET',
			path: `/trackings/get`,
			query: {
				tracking_numbers: args['tracking_numbers'],
				courier_code: args['courier_code'],
				archived_status: args['archived_status'],
				items_amount: args['items_amount'],
				pages_amount: args['pages_amount'],
			},
		}),
	),
	'trackings.update': operation(
		'trackings.update',
		'write',
		'Update order metadata for a tracking.',
		z.strictObject({
			id: segment,
			body: z
				.strictObject({ ...details })
				.refine((v) => Object.values(v).some((x) => x !== undefined)),
		}),
		one,
		(args) => ({
			method: 'PUT',
			path: `/trackings/update/${encodeURIComponent(String(args.id))}`,
			body: args.body,
		}),
	),
	'trackings.delete': operation(
		'trackings.delete',
		'destructive',
		'Permanently delete a tracking. Re-registering costs one credit.',
		z.strictObject({ id: segment }),
		one,
		(args) => ({
			method: 'DELETE',
			path: `/trackings/delete/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'trackings.retrack': operation(
		'trackings.retrack',
		'destructive',
		'Resume an expired tracking. Check your credit balance before resubmitting.',
		z.strictObject({ id: segment }),
		one,
		(args) => ({
			method: 'POST',
			path: `/trackings/retrack/${encodeURIComponent(String(args.id))}`,
		}),
	),
	'airlines.list': operation(
		'airlines.list',
		'read',
		'List airlines and cargo prefixes.',
		z.strictObject({}),
		z.object({
			meta,
			data: z.array(
				z.object({
					airline_name: text,
					airline_three_digit_code: text,
					airline_IATA_code: z.string().nullish(),
					airline_country_iso2: z.string().nullish(),
				}),
			),
		}),
		() => ({ method: 'GET', path: `/awb/airlines` }),
	),
	'waybills.create': operation(
		'waybills.create',
		'destructive',
		'Create and track an air waybill for 50 credits.',
		z.strictObject({
			body: z.strictObject({ awb_number: awb, note: text.optional() }),
		}),
		z.object({ meta, data: waybill }),
		(args) => ({ method: 'POST', path: `/awb`, body: args.body }),
	),
	'waybills.get': operation(
		'waybills.get',
		'read',
		'Look up a registered air waybill.',
		z.strictObject({ awb_numbers: awb }),
		z.object({
			meta,
			data: z.object({
				success: z.array(waybill),
				error: z.array(
					z.object({ awb_number: text, errorcode: code.optional() }),
				),
			}),
		}),
		(args) => ({
			method: 'GET',
			path: `/awb/get`,
			query: { awb_numbers: args['awb_numbers'] },
		}),
	),
} as const;
export const trackingmoreEndpoints = {
	couriers: {
		list: operations['couriers.list'].endpoint,
		detect: operations['couriers.detect'].endpoint,
	},
	trackings: {
		create: operations['trackings.create'].endpoint,
		batch: operations['trackings.batch'].endpoint,
		list: operations['trackings.list'].endpoint,
		update: operations['trackings.update'].endpoint,
		delete: operations['trackings.delete'].endpoint,
		retrack: operations['trackings.retrack'].endpoint,
	},
	airlines: { list: operations['airlines.list'].endpoint },
	waybills: {
		create: operations['waybills.create'].endpoint,
		get: operations['waybills.get'].endpoint,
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
export const trackingmoreEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const trackingmoreEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const trackingmoreEndpointInputSchemas = project('input');
export const trackingmoreEndpointOutputSchemas = project('output');
