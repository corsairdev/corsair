import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Request } from '../client';
import { send } from '../client';
import type { EasyPostContext } from '../index';

function operation<I extends z.ZodType, O extends z.ZodType>(
	description: string,
	riskLevel: 'read' | 'destructive' | 'write',
	input: I,
	output: O,
	wire: (args: z.output<I>) => Request,
) {
	const endpoint: CorsairEndpoint<
		EasyPostContext,
		z.input<I>,
		z.output<O>
	> = async (ctx, args) => {
		const parsed = input.safeParse(args);
		if (!parsed.success) {
			const issue = parsed.error.issues[0];
			throw new Error('Invalid EasyPost input (' + issue?.code + ')');
		}
		const result = output.safeParse(await send(ctx.key, wire(parsed.data)));
		if (!result.success)
			throw new Error(
				'Unexpected EasyPost response. ' +
					(riskLevel === 'read'
						? 'Check the API version.'
						: 'Check the account before resubmitting.'),
			);
		return result.data;
	};
	return { endpoint, description, riskLevel, input, output };
}
const segment = z
	.string()
	.min(1)
	.refine((v) => v !== '.' && v !== '..' && !/[\x00-\x1f\x7f]/.test(v));

const data = z.record(z.string(), z.json());
const address = z
	.looseObject({
		id: z.string().optional(),
		street1: z.string().optional(),
		city: z.string().optional(),
		state: z.string().optional(),
		zip: z.string().optional(),
		country: z.string().optional(),
	})
	.refine((a) => Boolean(a.id || a.street1 || a.zip));
const parcel = z
	.looseObject({
		id: z.string().optional(),
		weight: z.number().positive().optional(),
		length: z.number().positive().optional(),
		height: z.number().positive().optional(),
		width: z.number().positive().optional(),
	})
	.refine((p) => Boolean(p.id || p.weight));
const shipment = z.looseObject({
	to_address: address,
	from_address: address,
	parcel,
	customs_info: data.optional(),
	options: data.optional(),
	carrier_accounts: z.array(z.string()).optional(),
	service: z.string().optional(),
	carrier: z.string().optional(),
	reference: z.string().optional(),
	is_return: z.boolean().optional(),
});
const shipmentInfo = z.looseObject({
	id: z.string(),
	rates: z
		.array(
			z.looseObject({
				id: z.string(),
				carrier: z.string().nullish(),
				service: z.string().nullish(),
				rate: z.string().nullish(),
			}),
		)
		.nullish(),
	selected_rate: data.nullish(),
	postage_label: data.nullish(),
	tracking_code: z.string().nullish(),
	status: z.string().nullish(),
	refund_status: z.string().nullish(),
});

// Receiver URLs, credentials and custom headers must stay out of responses.
const webhookMetadata = z.object({
	id: z.string().min(1),
	object: z.string().nullish(),
	mode: z.string().nullish(),
	created_at: z.string().nullish(),
	disabled_at: z.string().nullish(),
});
const report = z.looseObject({
	id: z.string().min(1),
	status: z.string().nullish(),
});
const operations = {
	'shipments.list': operation(
		'List shipments',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
			tracking_code: z.string().optional(),
			purchased: z.string().optional(),
			include_children: z.string().optional(),
		}),
		z.looseObject({
			shipments: z.array(data),
			has_more: z.boolean().optional(),
		}),
		(a) => ({
			path: `/shipments`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
				tracking_code: a['tracking_code'],
				purchased: a['purchased'],
				include_children: a['include_children'],
			},
		}),
	),
	'addresses.create': operation(
		'Create addresses',
		'write',
		z.strictObject({ body: z.looseObject({ address: address }) }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/addresses`, method: 'POST', body: a.body }),
	),
	'addresses.get': operation(
		'Get addresses',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/addresses/${encodeURIComponent(a['id'])}` }),
	),
	'addresses.list': operation(
		'List addresses',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({
			addresses: z.array(data),
			has_more: z.boolean().optional(),
		}),
		(a) => ({
			path: `/addresses`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'addresses.verify': operation(
		'Verify addresses',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({ address: z.looseObject({ id: z.string() }) }),
		(a) => ({ path: `/addresses/${encodeURIComponent(a['id'])}/verify` }),
	),
	'batches.get': operation(
		'Get batches',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.union([z.string(), z.record(z.string(), z.int())]).nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/batches/${encodeURIComponent(a['id'])}` }),
	),
	'batches.list': operation(
		'List batches',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({ batches: z.array(data), has_more: z.boolean().optional() }),
		(a) => ({
			path: `/batches`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'carrierTypes.list': operation(
		'List carrier types',
		'read',
		z.strictObject({}),
		z.array(data),
		(a) => ({ path: `/carrier_types` }),
	),
	'claims.get': operation(
		'Get claims',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/claims/${encodeURIComponent(a['id'])}` }),
	),
	'claims.list': operation(
		'List claims',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({ claims: z.array(data), has_more: z.boolean().optional() }),
		(a) => ({
			path: `/claims`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'customsInfos.create': operation(
		'Create customs infos',
		'write',
		z.strictObject({
			body: z.looseObject({
				customs_info: z.looseObject({
					eel_pfc: z.string(),
					customs_certify: z.boolean(),
					customs_signer: z.string(),
					contents_type: z.string(),
					contents_explanation: z.string().optional(),
					restriction_type: z.string().optional(),
					non_delivery_option: z.string().optional(),
					customs_items: z.array(data),
				}),
			}),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/customs_infos`, method: 'POST', body: a.body }),
	),
	'customsInfos.get': operation(
		'Get customs infos',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/customs_infos/${encodeURIComponent(a['id'])}` }),
	),
	'customsItems.create': operation(
		'Create customs items',
		'write',
		z.strictObject({
			body: z.looseObject({
				customs_item: z.looseObject({
					description: z.string(),
					quantity: z.number(),
					weight: z.number(),
					value: z.number(),
					hs_tariff_number: z.string().optional(),
					origin_country: z.string(),
				}),
			}),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/customs_items`, method: 'POST', body: a.body }),
	),
	'customsItems.get': operation(
		'Get customs items',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/customs_items/${encodeURIComponent(a['id'])}` }),
	),
	'endShippers.create': operation(
		'Create end shippers',
		'write',
		z.strictObject({ body: z.looseObject({ address: address }) }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/end_shippers`, method: 'POST', body: a.body }),
	),
	'endShippers.get': operation(
		'Get end shippers',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/end_shippers/${encodeURIComponent(a['id'])}` }),
	),
	'endShippers.list': operation(
		'List end shippers',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({
			end_shippers: z.array(data),
			has_more: z.boolean().optional(),
		}),
		(a) => ({
			path: `/end_shippers`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'endShippers.update': operation(
		'Update end shippers',
		'write',
		z.strictObject({ id: segment, body: z.looseObject({ address: address }) }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/end_shippers/${encodeURIComponent(a['id'])}`,
			method: 'PUT',
			body: a.body,
		}),
	),
	'events.get': operation(
		'Get events',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/events/${encodeURIComponent(a['id'])}` }),
	),
	'events.list': operation(
		'List events',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({ events: z.array(data), has_more: z.boolean().optional() }),
		(a) => ({
			path: `/events`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'insurances.get': operation(
		'Get insurances',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/insurances/${encodeURIComponent(a['id'])}` }),
	),
	'insurances.list': operation(
		'List insurances',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({
			insurances: z.array(data),
			has_more: z.boolean().optional(),
		}),
		(a) => ({
			path: `/insurances`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'metadata.carriers': operation(
		'Carriers metadata',
		'read',
		z.strictObject({
			carriers: z.string().optional(),
			types: z.string().optional(),
		}),
		z.looseObject({ carriers: z.array(data) }),
		(a) => ({
			path: `/metadata/carriers`,
			query: { carriers: a['carriers'], types: a['types'] },
		}),
	),
	'orders.get': operation(
		'Get orders',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/orders/${encodeURIComponent(a['id'])}` }),
	),
	'orders.rates': operation(
		'Rates orders',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/orders/${encodeURIComponent(a['id'])}/rates` }),
	),
	'parcels.create': operation(
		'Create parcels',
		'write',
		z.strictObject({ body: z.looseObject({ parcel: parcel }) }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/parcels`, method: 'POST', body: a.body }),
	),
	'parcels.get': operation(
		'Get parcels',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/parcels/${encodeURIComponent(a['id'])}` }),
	),
	'pickups.get': operation(
		'Get pickups',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/pickups/${encodeURIComponent(a['id'])}` }),
	),
	'pickups.list': operation(
		'List pickups',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({ pickups: z.array(data), has_more: z.boolean().optional() }),
		(a) => ({
			path: `/pickups`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'rates.get': operation(
		'Get rates',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/rates/${encodeURIComponent(a['id'])}` }),
	),
	'refunds.get': operation(
		'Get refunds',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/refunds/${encodeURIComponent(a['id'])}` }),
	),
	'refunds.list': operation(
		'List refunds',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({ refunds: z.array(data), has_more: z.boolean().optional() }),
		(a) => ({
			path: `/refunds`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'reports.create': operation(
		'Create reports',
		'destructive',
		z.strictObject({
			type: segment,
			body: z.looseObject({ start_date: z.string(), end_date: z.string() }),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/reports/${encodeURIComponent(a['type'])}`,
			method: 'POST',
			body: a.body,
		}),
	),
	'reports.get': operation(
		'Get reports',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/reports/${encodeURIComponent(a['id'])}` }),
	),
	'reports.list': operation(
		'List reports',
		'read',
		z.strictObject({
			type: segment,
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({
			reports: z.array(z.union([z.string(), report])),
			has_more: z.boolean().optional(),
		}),
		(a) => ({
			path: `/reports/${encodeURIComponent(a['type'])}`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'scanForms.get': operation(
		'Get scan forms',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/scan_forms/${encodeURIComponent(a['id'])}` }),
	),
	'scanForms.list': operation(
		'List scan forms',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
		}),
		z.looseObject({
			scan_forms: z.array(data),
			has_more: z.boolean().optional(),
		}),
		(a) => ({
			path: `/scan_forms`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
			},
		}),
	),
	'shipments.deliveryDate': operation(
		'Delivery date shipments',
		'read',
		z.strictObject({ id: segment, planned_ship_date: z.string() }),
		z.looseObject({ rates: z.array(data) }),
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/smartrate/delivery_date`,
			query: { planned_ship_date: a['planned_ship_date'] },
		}),
	),
	'shipments.get': operation(
		'Get shipments',
		'read',
		z.strictObject({ id: segment }),
		shipmentInfo,
		(a) => ({ path: `/shipments/${encodeURIComponent(a['id'])}` }),
	),
	'shipments.label': operation(
		'Label shipments',
		'read',
		z.strictObject({ id: segment, file_format: z.string() }),
		shipmentInfo,
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/label`,
			query: { file_format: a['file_format'] },
		}),
	),
	'shipments.precisionShipping': operation(
		'Precision shipping shipments',
		'read',
		z.strictObject({ id: segment, desired_delivery_date: z.string() }),
		z.looseObject({ rates: z.array(data) }),
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/smartrate/precision_shipping`,
			query: { desired_delivery_date: a['desired_delivery_date'] },
		}),
	),
	'shipments.smartrate': operation(
		'Smartrate shipments',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({ result: z.array(data) }),
		(a) => ({ path: `/shipments/${encodeURIComponent(a['id'])}/smartrate` }),
	),
	'trackers.batch': operation(
		'Batch trackers',
		'read',
		z.strictObject({
			body: z.looseObject({ tracking_codes: z.array(z.string()) }),
		}),
		z.looseObject({
			trackers: z.array(data),
			has_more: z.boolean().optional(),
		}),
		(a) => ({ path: `/trackers/batch`, method: 'POST', body: a.body }),
	),
	'trackers.get': operation(
		'Get trackers',
		'read',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/trackers/${encodeURIComponent(a['id'])}` }),
	),
	'trackers.list': operation(
		'List trackers',
		'read',
		z.strictObject({
			page_size: z.int().optional(),
			before_id: z.string().optional(),
			after_id: z.string().optional(),
			start_datetime: z.string().optional(),
			end_datetime: z.string().optional(),
			tracking_code: z.string().optional(),
			carrier: z.string().optional(),
		}),
		z.looseObject({
			trackers: z.array(data),
			has_more: z.boolean().optional(),
		}),
		(a) => ({
			path: `/trackers`,
			query: {
				page_size: a['page_size'],
				before_id: a['before_id'],
				after_id: a['after_id'],
				start_datetime: a['start_datetime'],
				end_datetime: a['end_datetime'],
				tracking_code: a['tracking_code'],
				carrier: a['carrier'],
			},
		}),
	),
	'webhooks.get': operation(
		'Get webhooks',
		'read',
		z.strictObject({ id: segment }),
		webhookMetadata,
		(a) => ({ path: `/webhooks/${encodeURIComponent(a['id'])}` }),
	),
	'webhooks.list': operation(
		'List webhooks',
		'read',
		z.strictObject({}),
		z.object({ webhooks: z.array(webhookMetadata) }),
		(a) => ({ path: `/webhooks` }),
	),
	'addresses.createAndVerify': operation(
		'Create and verify addresses',
		'destructive',
		z.strictObject({ body: z.looseObject({ address: address }) }),
		z.looseObject({ address: z.looseObject({ id: z.string() }) }),
		(a) => ({
			path: `/addresses/create_and_verify`,
			method: 'POST',
			body: a.body,
		}),
	),
	'batches.addShipments': operation(
		'Add shipments batches',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.looseObject({ shipments: z.array(data) }),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.union([z.string(), z.record(z.string(), z.int())]).nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/batches/${encodeURIComponent(a['id'])}/add_shipments`,
			method: 'POST',
			body: a.body,
		}),
	),
	'batches.buy': operation(
		'Buy batches',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.union([z.string(), z.record(z.string(), z.int())]).nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/batches/${encodeURIComponent(a['id'])}/buy`,
			method: 'POST',
		}),
	),
	'batches.create': operation(
		'Create batches',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				batch: z.looseObject({ shipments: z.array(data) }),
			}),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.union([z.string(), z.record(z.string(), z.int())]).nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/batches`, method: 'POST', body: a.body }),
	),
	'batches.createLabel': operation(
		'Createlabel batches',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.looseObject({ file_format: z.string() }),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.union([z.string(), z.record(z.string(), z.int())]).nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/batches/${encodeURIComponent(a['id'])}/label`,
			method: 'POST',
			body: a.body,
		}),
	),
	'batches.removeShipments': operation(
		'Remove shipments batches',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.looseObject({ shipments: z.array(data) }),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.union([z.string(), z.record(z.string(), z.int())]).nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/batches/${encodeURIComponent(a['id'])}/remove_shipments`,
			method: 'POST',
			body: a.body,
		}),
	),
	'batches.scanForm': operation(
		'Scan form batches',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.union([z.string(), z.record(z.string(), z.int())]).nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/batches/${encodeURIComponent(a['id'])}/scan_form`,
			method: 'POST',
		}),
	),
	'claims.cancel': operation(
		'Cancel claims',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/claims/${encodeURIComponent(a['id'])}/cancel`,
			method: 'POST',
		}),
	),
	'claims.create': operation(
		'Create claims',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				type: z.string(),
				email_evidence_attachments: z.array(z.string()),
				invoice_attachments: z.array(z.string()),
				supporting_documentation_attachments: z.array(z.string()),
				description: z.string(),
				contact_email: z.string(),
				tracking_code: z.string(),
				amount: z.string(),
			}),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/claims`, method: 'POST', body: a.body }),
	),
	'insurances.create': operation(
		'Create insurances',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				insurance: z.looseObject({
					from_address: data,
					to_address: data,
					carrier: z.string().optional(),
					amount: z.string(),
					tracking_code: z.string(),
				}),
			}),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/insurances`, method: 'POST', body: a.body }),
	),
	'insurances.refund': operation(
		'Refund insurances',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/insurances/${encodeURIComponent(a['id'])}/refund`,
			method: 'POST',
		}),
	),
	'luma.promise': operation(
		'Promise luma',
		'destructive',
		z.strictObject({ body: z.looseObject({ shipment: shipment }) }),
		z.looseObject({ luma_info: data }),
		(a) => ({ path: `/luma/promise`, method: 'POST', body: a.body }),
	),
	'orders.buy': operation(
		'Buy orders',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.looseObject({ carrier: z.string(), service: z.string() }),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/orders/${encodeURIComponent(a['id'])}/buy`,
			method: 'POST',
			body: a.body,
		}),
	),
	'orders.create': operation(
		'Create orders',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				order: z.looseObject({
					from_address: data,
					to_address: data,
					shipments: z.array(data),
				}),
			}),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/orders`, method: 'POST', body: a.body }),
	),
	'pickups.buy': operation(
		'Buy pickups',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.looseObject({ carrier: z.string(), service: z.string() }),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/pickups/${encodeURIComponent(a['id'])}/buy`,
			method: 'POST',
			body: a.body,
		}),
	),
	'pickups.cancel': operation(
		'Cancel pickups',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({
			path: `/pickups/${encodeURIComponent(a['id'])}/cancel`,
			method: 'POST',
		}),
	),
	'pickups.create': operation(
		'Create pickups',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				pickup: z.looseObject({
					address: data,
					min_datetime: z.string(),
					max_datetime: z.string(),
					instructions: z.string().optional(),
					shipment: data,
				}),
			}),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/pickups`, method: 'POST', body: a.body }),
	),
	'refunds.create': operation(
		'Create refunds',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				refund: z.looseObject({
					carrier: z.string().optional(),
					tracking_codes: z.array(z.string()),
				}),
			}),
		}),
		z.array(data),
		(a) => ({ path: `/refunds`, method: 'POST', body: a.body }),
	),
	'scanForms.create': operation(
		'Create scan forms',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				scan_form: z.looseObject({ shipments: z.array(data) }),
			}),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/scan_forms`, method: 'POST', body: a.body }),
	),
	'shipments.buy': operation(
		'Buy shipments',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.strictObject({
				rate: z.strictObject({ id: z.string().min(1) }),
				insurance: z.string().optional(),
				end_shipper_id: z.string().optional(),
			}),
		}),
		shipmentInfo,
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/buy`,
			method: 'POST',
			body: a.body,
		}),
	),
	'shipments.buyWithLuma': operation(
		'Buywithluma shipments',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.looseObject({
				ruleset_name: z.string(),
				planned_ship_date: z.string(),
			}),
		}),
		shipmentInfo,
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/luma`,
			method: 'POST',
			body: a.body,
		}),
	),
	'shipments.create': operation(
		'Create shipments',
		'destructive',
		z.strictObject({ body: z.looseObject({ shipment: shipment }) }),
		shipmentInfo,
		(a) => ({ path: `/shipments`, method: 'POST', body: a.body }),
	),
	'shipments.createWithLuma': operation(
		'Createwithluma shipments',
		'destructive',
		z.strictObject({ body: z.looseObject({ shipment: shipment }) }),
		shipmentInfo,
		(a) => ({ path: `/shipments/luma`, method: 'POST', body: a.body }),
	),
	'shipments.forms': operation(
		'Forms shipments',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.looseObject({
				form: z.looseObject({
					barcode: z.string().optional(),
					line_items: z.array(data).optional(),
					type: z.string(),
				}),
			}),
		}),
		shipmentInfo,
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/forms`,
			method: 'POST',
			body: a.body,
		}),
	),
	'shipments.insure': operation(
		'Insure shipments',
		'destructive',
		z.strictObject({
			id: segment,
			body: z.looseObject({ amount: z.number() }),
		}),
		shipmentInfo,
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/insure`,
			method: 'POST',
			body: a.body,
		}),
	),
	'shipments.refund': operation(
		'Refund shipments',
		'destructive',
		z.strictObject({ id: segment }),
		shipmentInfo,
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/refund`,
			method: 'POST',
		}),
	),
	'shipments.rerate': operation(
		'Rerate shipments',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ rates: z.array(data) }),
		(a) => ({
			path: `/shipments/${encodeURIComponent(a['id'])}/rerate`,
			method: 'POST',
		}),
	),
	'smartrate.deliverBy': operation(
		'Deliver by smartrate',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				from_zip: z.string(),
				to_zip: z.string(),
				planned_ship_date: z.string(),
				carriers: z.array(z.string()),
			}),
		}),
		z.looseObject({ carriers_without_tint_estimates: z.json() }),
		(a) => ({ path: `/smartrate/deliver_by`, method: 'POST', body: a.body }),
	),
	'smartrate.deliverOn': operation(
		'Deliver on smartrate',
		'destructive',
		z.strictObject({
			body: z.looseObject({
				from_zip: z.string(),
				to_zip: z.string(),
				desired_delivery_date: z.string(),
				carriers: z.array(z.string()),
			}),
		}),
		z.looseObject({ carriers_without_tint_estimates: z.json() }),
		(a) => ({ path: `/smartrate/deliver_on`, method: 'POST', body: a.body }),
	),
	'trackers.create': operation(
		'Create trackers',
		'destructive',
		z.strictObject({
			body: z.strictObject({
				tracker: z.looseObject({
					tracking_code: z.string(),
					carrier: z.string().optional(),
				}),
			}),
		}),
		z.looseObject({
			id: z.string().min(1),
			object: z.string().nullish(),
			status: z.string().nullish(),
			mode: z.string().nullish(),
		}),
		(a) => ({ path: `/trackers`, method: 'POST', body: a.body }),
	),
	'trackers.delete': operation(
		'Delete trackers',
		'destructive',
		z.strictObject({ id: segment }),
		z.looseObject({ success: z.boolean() }),
		(a) => ({
			path: `/trackers/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'webhooks.create': operation(
		'Create webhooks',
		'destructive',
		z.strictObject({
			body: z.looseObject({ webhook: z.looseObject({ url: z.string() }) }),
		}),
		webhookMetadata,
		(a) => ({ path: `/webhooks`, method: 'POST', body: a.body }),
	),
	'webhooks.delete': operation(
		'Delete webhooks',
		'destructive',
		z.strictObject({ id: segment }),
		z.strictObject({}),
		(a) => ({
			path: `/webhooks/${encodeURIComponent(a['id'])}`,
			method: 'DELETE',
		}),
	),
	'webhooks.update': operation(
		'Re-enable a webhook or update its secret and custom headers',
		'destructive',
		z.strictObject({
			id: segment,
			body: z
				.strictObject({
					webhook_secret: z.string().min(1).optional(),
					custom_headers: z
						.array(
							z.strictObject({ name: z.string().min(1), value: z.string() }),
						)
						.optional(),
				})
				.optional(),
		}),
		webhookMetadata,
		(a) => ({
			path: `/webhooks/${encodeURIComponent(a['id'])}`,
			method: 'PATCH',
			body: a.body ?? {},
		}),
	),
};
export const easypostEndpoints = {
	shipments: {
		list: operations['shipments.list'].endpoint,
		deliveryDate: operations['shipments.deliveryDate'].endpoint,
		get: operations['shipments.get'].endpoint,
		label: operations['shipments.label'].endpoint,
		precisionShipping: operations['shipments.precisionShipping'].endpoint,
		smartrate: operations['shipments.smartrate'].endpoint,
		buy: operations['shipments.buy'].endpoint,
		buyWithLuma: operations['shipments.buyWithLuma'].endpoint,
		create: operations['shipments.create'].endpoint,
		createWithLuma: operations['shipments.createWithLuma'].endpoint,
		forms: operations['shipments.forms'].endpoint,
		insure: operations['shipments.insure'].endpoint,
		refund: operations['shipments.refund'].endpoint,
		rerate: operations['shipments.rerate'].endpoint,
	},
	addresses: {
		create: operations['addresses.create'].endpoint,
		get: operations['addresses.get'].endpoint,
		list: operations['addresses.list'].endpoint,
		verify: operations['addresses.verify'].endpoint,
		createAndVerify: operations['addresses.createAndVerify'].endpoint,
	},
	batches: {
		get: operations['batches.get'].endpoint,
		list: operations['batches.list'].endpoint,
		addShipments: operations['batches.addShipments'].endpoint,
		buy: operations['batches.buy'].endpoint,
		create: operations['batches.create'].endpoint,
		createLabel: operations['batches.createLabel'].endpoint,
		removeShipments: operations['batches.removeShipments'].endpoint,
		scanForm: operations['batches.scanForm'].endpoint,
	},
	carrierTypes: { list: operations['carrierTypes.list'].endpoint },
	claims: {
		get: operations['claims.get'].endpoint,
		list: operations['claims.list'].endpoint,
		cancel: operations['claims.cancel'].endpoint,
		create: operations['claims.create'].endpoint,
	},
	customsInfos: {
		create: operations['customsInfos.create'].endpoint,
		get: operations['customsInfos.get'].endpoint,
	},
	customsItems: {
		create: operations['customsItems.create'].endpoint,
		get: operations['customsItems.get'].endpoint,
	},
	endShippers: {
		create: operations['endShippers.create'].endpoint,
		get: operations['endShippers.get'].endpoint,
		list: operations['endShippers.list'].endpoint,
		update: operations['endShippers.update'].endpoint,
	},
	events: {
		get: operations['events.get'].endpoint,
		list: operations['events.list'].endpoint,
	},
	insurances: {
		get: operations['insurances.get'].endpoint,
		list: operations['insurances.list'].endpoint,
		create: operations['insurances.create'].endpoint,
		refund: operations['insurances.refund'].endpoint,
	},
	metadata: { carriers: operations['metadata.carriers'].endpoint },
	orders: {
		get: operations['orders.get'].endpoint,
		rates: operations['orders.rates'].endpoint,
		buy: operations['orders.buy'].endpoint,
		create: operations['orders.create'].endpoint,
	},
	parcels: {
		create: operations['parcels.create'].endpoint,
		get: operations['parcels.get'].endpoint,
	},
	pickups: {
		get: operations['pickups.get'].endpoint,
		list: operations['pickups.list'].endpoint,
		buy: operations['pickups.buy'].endpoint,
		cancel: operations['pickups.cancel'].endpoint,
		create: operations['pickups.create'].endpoint,
	},
	rates: { get: operations['rates.get'].endpoint },
	refunds: {
		get: operations['refunds.get'].endpoint,
		list: operations['refunds.list'].endpoint,
		create: operations['refunds.create'].endpoint,
	},
	reports: {
		create: operations['reports.create'].endpoint,
		get: operations['reports.get'].endpoint,
		list: operations['reports.list'].endpoint,
	},
	scanForms: {
		get: operations['scanForms.get'].endpoint,
		list: operations['scanForms.list'].endpoint,
		create: operations['scanForms.create'].endpoint,
	},
	trackers: {
		batch: operations['trackers.batch'].endpoint,
		get: operations['trackers.get'].endpoint,
		list: operations['trackers.list'].endpoint,
		create: operations['trackers.create'].endpoint,
		delete: operations['trackers.delete'].endpoint,
	},
	webhooks: {
		get: operations['webhooks.get'].endpoint,
		list: operations['webhooks.list'].endpoint,
		create: operations['webhooks.create'].endpoint,
		delete: operations['webhooks.delete'].endpoint,
		update: operations['webhooks.update'].endpoint,
	},
	luma: { promise: operations['luma.promise'].endpoint },
	smartrate: {
		deliverBy: operations['smartrate.deliverBy'].endpoint,
		deliverOn: operations['smartrate.deliverOn'].endpoint,
	},
};
type OperationId = keyof typeof operations;
function selectOperations<T>(
	select: (entry: (typeof operations)[OperationId]) => T,
): Record<OperationId, T> {
	return Object.fromEntries(
		Object.entries(operations).map(([name, op]) => [name, select(op)]),
	) as Record<OperationId, T>;
}
export const easypostEndpointSchemas = selectOperations(
	({ input, output }) => ({
		input,
		output,
	}),
);
export const easypostEndpointMeta = selectOperations(
	({ riskLevel, description }) => ({
		riskLevel,
		description,
	}),
);

export const easypostEndpointInputSchemas = selectOperations(
	({ input }) => input,
);
export const easypostEndpointOutputSchemas = selectOperations(
	({ output }) => output,
);
