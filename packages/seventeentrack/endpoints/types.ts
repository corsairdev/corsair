import { z } from 'zod';

const empty = z.strictObject({});
const text = z.string().nullish();
const number = z
	.union([z.string(), z.number()])
	.transform(String)
	.pipe(z.string().regex(/^[a-zA-Z0-9-]{5,50}$/));
const carrier = z
	.union([z.number().int(), z.string().regex(/^\d+$/)])
	.transform(Number);
const parcel = z.strictObject({ number, carrier: carrier.optional() });
const waybill = z.strictObject({ number: z.string().regex(/^\d{3}-\d{8}$/) });
const many = <T extends z.ZodType>(schema: T) =>
	z.strictObject({ items: z.array(schema).min(1).max(40) });
const refs = many(parcel);
const air = many(waybill);
const tag = z.string().max(100).nullish();
const registerAir = many(waybill.extend({ tag }));
const extra = {
	origin_country: text,
	ship_date: text,
	destination_postal_code: text,
	destination_country: text,
	destination_city: text,
	shipper: text,
	consignee: text,
	phone_number_last_4: text,
	phone_number: text,
	cpf_or_cnpj: text,
	special_tracking_info: z
		.strictObject({ number_type: text, parameter: text })
		.nullish(),
};
const meta = {
	...extra,
	tag,
	remark: z.string().max(1000).nullish(),
	order_no: z.string().min(3).max(50).nullish(),
	order_time: text,
};
const language = {
	lang: text,
	translation_mode: z
		.enum(['Denied', 'UseDefaultLang', 'UseThirdPartyServices'])
		.optional(),
};
const register = many(
	parcel.extend({
		...meta,
		...language,
		email: text,
		final_carrier: carrier.optional(),
		auto_detection: z.boolean().optional(),
	}),
);
const change = many(
	z.strictObject({
		number,
		carrier_old: carrier.optional(),
		carrier_new: carrier,
		final_carrier_old: carrier.optional(),
		final_carrier_new: carrier.optional(),
	}),
);
const edit = many(parcel.extend({ items: z.strictObject(meta) }));
const translation = many(
	parcel.extend({ items: z.strictObject({ ...meta, ...language }) }),
);
const realtime = z.strictObject({
	items: z
		.array(
			parcel.extend({
				...extra,
				final_carrier: carrier.optional(),
				cacheLevel: z.union([z.literal(0), z.literal(1)]).optional(),
			}),
		)
		.length(1),
});
const filters = {
	number: z.string().optional(),
	register_time_from: z.string().optional(),
	register_time_to: z.string().optional(),
	track_time_from: z.string().optional(),
	track_time_to: z.string().optional(),
	push_time_from: z.string().optional(),
	push_time_to: z.string().optional(),
	stop_track_time_from: z.string().optional(),
	stop_track_time_to: z.string().optional(),
	tracking_status: z.enum(['Tracking', 'Stopped']).optional(),
	push_status: z.enum(['NotPushed', 'Success', 'Failure']).optional(),
	package_status: z.string().optional(),
	order_by: z
		.enum([
			'RegisterTimeAsc',
			'RegisterTimeDesc',
			'PushTimeAsc',
			'PushTimeDesc',
			'TrackTimeAsc',
			'TrackTimeDesc',
		])
		.optional(),
	page_no: z.number().int().positive().optional(),
};
const list = z.strictObject({
	...filters,
	carrier: carrier.optional(),
	data_origin: z.enum(['Api', 'Manual', 'Import']).optional(),
	sync_status: z.boolean().optional(),
	push_status_code: z.number().int().optional(),
});
const listAir = z.strictObject({ ...filters, icao: z.string().optional() });
// Carriers report different event details. Keep their additional fields and the documented nulls.
const numeric = z.union([z.string(), z.number()]);
const flightDate = z.looseObject({ date_type: text, date: text });
const dimensions = {
	pieces: numeric.nullish(),
	weight: numeric.nullish(),
	volume: numeric.nullish(),
	weight_unit: text,
	volume_unit: text,
};
const airports = {
	origin_iata: text,
	destination_iata: text,
	origin: text,
	destination: text,
};
const details = z.looseObject({
	latest_status: z.looseObject({ status: text, sub_status: text }).nullish(),
	latest_event: z.looseObject({ description: text, time_iso: text }).nullish(),
	tracking: z
		.looseObject({
			providers: z
				.array(
					z.looseObject({
						events: z
							.array(z.looseObject({ description: text, time_iso: text }))
							.nullish(),
					}),
				)
				.nullish(),
		})
		.nullish(),
	active: z
		.looseObject({
			latest_flight: z
				.looseObject({
					flight_no: text,
					departure: flightDate.nullish(),
					arrived: flightDate.nullish(),
				})
				.nullish(),
			is_house_awb: z.boolean().nullish(),
			flight_routes: z
				.looseObject({ airport_routes: z.array(z.string()).nullish() })
				.nullish(),
		})
		.nullish(),
	shipment: z
		.looseObject({
			latest_hash: numeric.nullish(),
			latest_sync_status: text,
			latest_sync_time: text,
			latest_status: z.looseObject({ status: text }).nullish(),
			awb_info: z
				.looseObject({
					...dimensions,
					...airports,
					name: text,
					status: text,
					shipper: text,
					shipper_phone: text,
					consignee: text,
					consignee_phone: text,
				})
				.nullish(),
			awb_transport_infos: z
				.array(
					z.looseObject({
						...dimensions,
						...airports,
						flight_no: text,
						std: text,
						sta: text,
						etd: text,
						eta: text,
						atd: text,
						ata: text,
						utd: text,
						uta: text,
						status: text,
					}),
				)
				.nullish(),
			awb_tracking_infos: z
				.array(
					z.looseObject({
						...dimensions,
						flight_no: text,
						status_code: text,
						description: text,
						date: text,
						planned: z.boolean().nullish(),
						station: text,
					}),
				)
				.nullish(),
		})
		.nullish(),
});
const record = z.looseObject({
	number: numeric,
	carrier: numeric.nullish(),
	icao: text,
	tag: text,
	lang: text,
	tracking_status: text,
	package_status: text,
	track_info: details.nullish(),
});
const rejected = z.looseObject({
	number: numeric.nullish(),
	carrier: numeric.nullish(),
	error: z.looseObject({ code: numeric }),
});
const batch = z.looseObject({
	code: numeric,
	data: z.looseObject({
		accepted: z.array(record),
		rejected: z.array(rejected).nullish(),
	}),
});
const page = batch.extend({
	page: z.looseObject({
		page_no: z.number().int(),
		page_total: z.number().int(),
		data_total: numeric.nullish(),
		page_size: numeric.nullish(),
	}),
});
const quota = z.looseObject({
	code: numeric,
	data: z.looseObject({
		quota_remain: numeric,
		quota_total: numeric.nullish(),
		quota_used: numeric.nullish(),
		today_used: numeric.nullish(),
		max_track_daily: numeric.nullish(),
		free_email_quota: numeric.nullish(),
		free_email_quotaused: numeric.nullish(),
	}),
});
export const seventeentrackEndpointInputSchemas = {
	'account.getQuota': empty,
	'tracking.register': register,
	'tracking.get': refs,
	'tracking.getRealTime': realtime,
	'tracking.list': list,
	'tracking.push': refs,
	'tracking.changeCarrier': change,
	'tracking.edit': edit,
	'tracking.updateTranslation': translation,
	'tracking.stop': refs,
	'tracking.restart': refs,
	'tracking.delete': refs,
	'airCargo.register': registerAir,
	'airCargo.get': air,
	'airCargo.list': listAir,
	'airCargo.push': air,
	'airCargo.stop': air,
	'airCargo.restart': air,
	'airCargo.delete': air,
};
export const seventeentrackEndpointOutputSchemas = {
	'account.getQuota': quota,
	'tracking.register': batch,
	'tracking.get': batch,
	'tracking.getRealTime': batch,
	'tracking.list': page,
	'tracking.push': batch,
	'tracking.changeCarrier': batch,
	'tracking.edit': batch,
	'tracking.updateTranslation': batch,
	'tracking.stop': batch,
	'tracking.restart': batch,
	'tracking.delete': batch,
	'airCargo.register': batch,
	'airCargo.get': batch,
	'airCargo.list': page,
	'airCargo.push': batch,
	'airCargo.stop': batch,
	'airCargo.restart': batch,
	'airCargo.delete': batch,
};
