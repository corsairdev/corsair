import type { CorsairEndpoint } from 'corsair/core';
import { AuthMissingError } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import type { TuyaContext } from '../index';
import {
	code,
	command,
	device,
	id,
	location,
	name,
	ok,
	operation as op,
	properties,
	status,
	visibleFields,
} from './operation';

const things = '/v2.0/cloud/thing';
const standard = '/v1.0/iot-03/devices';
const deviceDetails = (a: z.output<typeof device>) => ({
	path: things + '/' + a.device_id,
});
const summary = z.object({
	id,
	name: z.string(),
	category: z.string(),
	model: z.string().nullish(),
	sub: z.boolean().nullish(),
	icon: z.string().nullish(),
});
const listed = summary.extend({
	isOnline: z.boolean(),
	customName: z.string().nullish(),
	productId: z.string().nullish(),
	productName: z.string().nullish(),
	timeZone: z.string().nullish(),
	createTime: z.number().nullish(),
	activeTime: z.number().nullish(),
	updateTime: z.number().nullish(),
	bindSpaceId: z.string().nullish(),
});
const details = summary.extend({
	is_online: z.boolean(),
	custom_name: z.string().nullish(),
	product_id: z.string().nullish(),
	product_name: z.string().nullish(),
	active_time: z.number().nullish(),
	create_time: z.number().nullish(),
	update_time: z.number().nullish(),
	time_zone: z.string().nullish(),
	time_zone_id: z.string().nullish(),
	bind_space_id: z.string().nullish(),
});
// Tuya keeps the product's default in `name`, like "Wi-Fi Curtain Switch", and
// puts the name from the Tuya app in the custom one. People ask for a device by
// the name they gave it, so return that as `name`.
function withAppNames(result: unknown): unknown {
	const visible = visibleFields(result);
	return Array.isArray(visible) ? visible.map(appName) : appName(visible);
}
function appName(item: unknown): unknown {
	const parsed = z
		.looseObject({
			customName: z.string().nullish(),
			custom_name: z.string().nullish(),
		})
		.safeParse(item);
	if (!parsed.success) return item;
	const name =
		parsed.data.customName?.trim() || parsed.data.custom_name?.trim();
	return name ? { ...parsed.data, name } : item;
}
const pageSize = 20;
const maxDevices = 1000;
const list = z.strictObject({
	page_size: z
		.number()
		.int()
		.min(1)
		.max(20)
		.optional()
		.describe('Return one page of this many devices instead of every device.'),
	last_id: id
		.optional()
		.describe(
			'Return one page only: the devices after this ID, the last one on the previous page.',
		),
	categories: z.array(id).min(1).max(5).optional(),
	product_ids: z.array(id).min(1).max(5).optional(),
});
function filters(a: z.output<typeof list>) {
	return {
		categories: a.categories?.join(','),
		last_id: a.last_id,
		page_size: a.page_size ?? pageSize,
		product_ids: a.product_ids?.join(','),
	};
}
// A 4xx says that nothing ran, so an approval for the call stays valid.
function refusal(message: string, status = 400, retryAfter?: number) {
	return new ApiError(
		{ url: things, method: 'GET' },
		{
			url: things,
			status,
			ok: false,
			statusText: 'Refused before sending',
			body: { error: { message } },
		},
		message,
		{ retryAfter },
	);
}
// Tuya sends at most 20 devices and does not say that there are more, so a
// home with 25 looks complete at 20. Read on unless the caller asks for a page.
function everyPage<
	A extends { page_size?: number; last_id?: string },
	D extends { id: string },
	T extends { endpoint: CorsairEndpoint<TuyaContext, A, D[]> },
>(operation: T): T {
	const endpoint: CorsairEndpoint<TuyaContext, A, D[]> = async (ctx, args) => {
		let page = await operation.endpoint(ctx, args);
		if (args.page_size !== undefined || args.last_id !== undefined) return page;
		const found = [...page];
		for (let last = page.at(-1); last && page.length === pageSize; ) {
			page = await operation.endpoint(ctx, { ...args, last_id: last.id });
			found.push(...page);
			if (found.length > maxDevices)
				throw refusal(
					'More than ' +
						maxDevices +
						' Tuya devices. Filter by categories or product_ids, or read pages with page_size and last_id.',
				);
			last = page.at(-1);
		}
		return found;
	};
	return { ...operation, endpoint };
}
const batch = z.strictObject({ device_ids: z.array(id).min(1).max(20) });
const definition = z.object({
	code: name,
	type: z.string(),
	values: z.string().nullish(),
	name: z.string().nullish(),
	desc: z.string().nullish(),
});
const functions = z.object({
	category: z.string(),
	functions: z.array(definition),
});
const property = status.extend({
	time: z.number().nullish(),
	dp_id: z.number().nullish(),
	custom_name: z.string().nullish(),
	name: z.string().nullish(),
	type: z.string().nullish(),
});
const modelProperty = z.object({
	code: name,
	name: z.string().nullish(),
	description: z.string().nullish(),
	accessMode: z.string(),
	typeSpec: z.record(z.string(), z.json()),
});
const model = z.object({
	services: z.array(
		z.object({
			code: z.string(),
			name: z.string().nullish(),
			properties: z.array(modelProperty).nullish(),
			actions: z.array(z.looseObject({ code: name })).nullish(),
			events: z.array(z.looseObject({ code: name })).nullish(),
		}),
	),
});
const withCodes = device.extend({ codes: z.array(code).min(1).optional() });
const accepted = z.object({ success: ok });
// Property and action APIs confirm success on the envelope. Inspect the raw
// result so a nonempty response cannot be mistaken for an acknowledgement.
function acknowledgement(result: unknown) {
	return result == null || z.strictObject({}).safeParse(result).success
		? { success: true }
		: undefined;
}
const windowFields = {
	start_time: z
		.number()
		.int()
		.nonnegative()
		.describe('Start time in Unix milliseconds.'),
	end_time: z
		.number()
		.int()
		.positive()
		.describe('End time in Unix milliseconds.'),
	size: z.number().int().positive().optional(),
	last_row_key: name.optional(),
};
const event = z.object({
	event_time: z.number(),
	code: z.string().nullish(),
	value: z.json(),
});
const logs = z.object({
	device_id: id,
	has_next: z.boolean(),
	current_row_key: z.string().nullish(),
	next_row_key: z.string().nullish(),
	logs: z.array(
		event.extend({
			event_from: z.string().nullish(),
			event_id: z.number().nullish(),
			status: z.string().nullish(),
		}),
	),
});
const reports = z.object({
	device_id: id,
	has_more: z.boolean(),
	total: z.number().nullish(),
	last_row_key: z.string().nullish(),
	logs: z.array(event),
});
const camelReports = z.object({
	// Left out when the device has no history in the period.
	deviceId: id.nullish(),
	hasMore: z.boolean(),
	total: z.number().nullish(),
	lastRowKey: z.string().nullish(),
	logs: z.array(
		event.omit({ event_time: true }).extend({ eventTime: z.number() }),
	),
});
// With no history in the period, Tuya answers { hasMore: false } and nothing else.
// The result is unknown because it is Tuya's raw reply. The output schema checks it next.
function reportHistory(result: unknown) {
	const empty = z
		.looseObject({ hasMore: z.literal(false), logs: z.null().optional() })
		.safeParse(result);
	return empty.success ? { ...empty.data, logs: [] } : result;
}
const firmware = z.object({
	current_version: z.string(),
	version: z.string().nullish(),
	upgrade_status: z.number().nullish(),
	channel: z.number().nullish(),
	type: z.number().nullish(),
	type_desc: z.string().nullish(),
	desc: z.string().nullish(),
	can_upgrade: z.boolean().nullish(),
});

const readModel = op(
	'read',
	'Read device-specific properties, access modes, actions and events.',
	device,
	model,
	(a) => ({ path: things + '/' + a.device_id + '/model' }),
	(result) => {
		const data = z.object({ model: z.string() }).safeParse(result);
		if (!data.success) return undefined;
		try {
			return JSON.parse(data.data.model);
		} catch {
			return undefined;
		}
	},
);
const sendAction = op(
	'destructive',
	'Run an action from devices.model on a physical device. Refuses an action the device does not have. Switches, lights and gates mostly use devices.sendCommands.',
	device.extend({ code, input_params: z.record(code, z.json()) }),
	accepted,
	(a) => ({
		path: things + '/' + a.device_id + '/shadow/actions',
		body: { code: a.code, input_params: JSON.stringify(a.input_params) },
	}),
	acknowledgement,
);
// A failed read of the model sent no action. A timeout or a 5xx would say that
// the action may have run and use up its approval, so it becomes a 424. Errors
// that already say nothing ran, like a 429 or a missing key, stay as they are.
function modelReadFailure(error: unknown) {
	if (error instanceof AuthMissingError) return error;
	if (
		error instanceof ApiError &&
		error.status >= 400 &&
		error.status < 500 &&
		error.status !== 408
	)
		return error;
	return refusal(
		'Nothing was sent: the device model could not be read to check the action. ' +
			(error instanceof Error ? error.message : 'Try again.'),
		424,
		error instanceof ApiError ? error.retryAfter : undefined,
	);
}
// Tuya answers success to an action the device does not have, and nothing
// happens. Check the name first, so success means that the device got it.
const runKnownAction: typeof sendAction.endpoint = async (ctx, args) => {
	const input = sendAction.input.safeParse(args);
	// The action's own check names the wrong field, before any request.
	if (!input.success) return sendAction.endpoint(ctx, args);
	const { device_id, code } = input.data;
	const { services } = await readModel
		.endpoint(ctx, { device_id })
		.catch((error: unknown) => {
			throw modelReadFailure(error);
		});
	const known = services.flatMap((service) =>
		(service.actions ?? []).map((action) => action.code),
	);
	if (!known.includes(code))
		throw refusal(
			'Nothing was sent: this device has no such action. Its actions: ' +
				(known.slice(0, 5).join(', ') || 'none') +
				'. Use devices.sendCommands with a code from devices.specification.',
		);
	return sendAction.endpoint(ctx, input.data);
};

export const devices = {
	list: everyPage(
		op(
			'read',
			'List every project device. `name` is the name from the Tuya app. With page_size or last_id, return one page of up to 20.',
			list,
			z.array(listed),
			(a) => ({ path: things + '/device', query: filters(a) }),
			withAppNames,
		),
	),
	get: op(
		'read',
		'Get a device, its product, space and online state. `name` is the name from the Tuya app.',
		device,
		details,
		deviceDetails,
		withAppNames,
	),
	// Disclosure is irreversible. Each operation has its own permission even
	// though Tuya serves these fields and ordinary details on the same GET.
	revealLocalKey: op(
		'destructive',
		'Reveal one device’s local key if available. It can grant control on the local network. Keep it private.',
		device,
		z.object({ id, local_key: z.string().nullish() }),
		deviceDetails,
	),
	revealNetworkAndLocation: op(
		'destructive',
		'Reveal one device’s IP address, hardware UUID and precise location if available. Excludes the local key.',
		device,
		z.object({
			id,
			ip: z.string().nullish(),
			uuid: z.string().nullish(),
			...location,
		}),
		deviceDetails,
	),
	batchGet: op(
		'read',
		'Get details for up to 20 devices.',
		batch,
		z.array(details),
		(a) => ({
			path: things + '/batch',
			query: { device_ids: a.device_ids.join(',') },
		}),
		withAppNames,
	),
	inSpaces: everyPage(
		op(
			'read',
			'List every device in up to five project spaces, optionally including their child spaces. With page_size or last_id, return one page of up to 20.',
			list.extend({
				space_ids: z.array(id).min(1).max(5),
				is_recursion: z.boolean().optional(),
			}),
			z.array(listed),
			(a) => ({
				path: things + '/space/device',
				query: {
					...filters(a),
					space_ids: a.space_ids.join(','),
					is_recursion: a.is_recursion,
				},
			}),
			withAppNames,
		),
	),
	state: op(
		'read',
		'Check whether a device is frozen (1) or unfrozen (0).',
		device,
		z.object({ state: z.union([z.literal(0), z.literal(1)]) }),
		(a) => ({ path: things + '/' + a.device_id + '/state' }),
	),
	specification: op(
		'read',
		'Look up supported standard commands, value types, ranges and status codes.',
		device,
		functions.extend({ status: z.array(definition) }),
		(a) => ({ path: standard + '/' + a.device_id + '/specification' }),
	),
	functions: op(
		'read',
		'List standard commands supported by one device.',
		device,
		functions,
		(a) => ({ path: standard + '/' + a.device_id + '/functions' }),
	),
	status: op(
		'read',
		'Read current standard status values.',
		device,
		z.array(status),
		(a) => ({ path: standard + '/' + a.device_id + '/status' }),
	),
	batchStatus: op(
		'read',
		'Read standard status values for up to 20 devices.',
		batch,
		z.array(z.object({ id, status: z.array(status) })),
		(a) => ({
			path: standard + '/status',
			query: { device_ids: a.device_ids.join(',') },
		}),
	),
	sendCommands: op(
		'destructive',
		'Control a physical device using codes from devices.specification. Confirm the target and action first. Read devices.status afterward.',
		device.extend({ commands: z.array(command).min(1) }),
		ok,
		(a) => ({
			path: standard + '/' + a.device_id + '/commands',
			body: { commands: a.commands },
		}),
	),
	model: readModel,
	properties: op(
		'read',
		'Read the latest reported property values, optionally filtered by code.',
		withCodes,
		z.object({ properties: z.array(property) }),
		(a) => ({
			path: things + '/' + a.device_id + '/shadow/properties',
			query: { codes: a.codes?.join(',') },
		}),
	),
	setProperties: op(
		'destructive',
		'Change writable properties on an online device. Confirm the target and action first. Check devices.properties afterward.',
		device.extend({ properties }),
		accepted,
		(a) => ({
			path: things + '/' + a.device_id + '/shadow/properties/issue',
			body: { properties: JSON.stringify(a.properties) },
		}),
		acknowledgement,
	),
	desiredProperties: op(
		'read',
		'Read desired properties queued for the device. Tuya can return null for an empty queue.',
		withCodes,
		z
			.object({
				properties: z.array(
					status.extend({
						dpId: z.number().nullish(),
						expire_time: z.number().nullish(),
						time: z.number().nullish(),
						status: z.number().nullish(),
					}),
				),
			})
			.nullable(),
		(a) => ({
			path: things + '/' + a.device_id + '/shadow/properties/desired',
			query: { codes: a.codes?.join(',') },
		}),
		// An empty queue returns success without a result field.
		(result) => (result === undefined ? null : result),
	),
	setDesiredProperties: op(
		'destructive',
		'Queue property changes for when a device reconnects. Duration is in seconds.',
		device.extend({
			properties,
			duration: z.number().int().positive(),
			type: z.union([z.literal(0), z.literal(1)]).optional(),
		}),
		accepted,
		(a) => ({
			path: things + '/' + a.device_id + '/shadow/properties/desired',
			body: {
				properties: JSON.stringify(a.properties),
				duration: a.duration,
				type: a.type,
			},
		}),
		acknowledgement,
	),
	runAction: {
		...sendAction,
		endpoint: runKnownAction,
	},
	rename: op(
		'write',
		'Change the device name.',
		device.extend({ name }),
		ok,
		(a) => ({
			path: things + '/' + a.device_id + '/attribute',
			body: { type: 1, data: a.name },
		}),
	),
	subDevices: op(
		'read',
		'List Zigbee devices paired with a gateway.',
		device,
		z.array(
			z.object({
				id,
				name,
				category: z.string().nullish(),
				online: z.boolean(),
				node_id: z.string().nullish(),
				product_id: z.string().nullish(),
			}),
		),
		(a) => ({ path: '/v1.0/devices/' + a.device_id + '/sub-devices' }),
	),
	reportLogs: op(
		'read',
		'Read historical values for property codes. Pass last_row_key for the next page. An empty list means nothing was reported in the period.',
		device
			.extend({ ...windowFields, codes: z.array(code).min(1) })
			.refine((a) => a.start_time < a.end_time),
		z.union([reports, camelReports]),
		(a) => ({
			path: '/v2.1/cloud/thing/' + a.device_id + '/report-logs',
			query: {
				codes: a.codes.join(','),
				start_time: a.start_time,
				end_time: a.end_time,
				last_row_key: a.last_row_key,
				size: a.size ?? 20,
			},
		}),
		reportHistory,
	),
	logs: op(
		'read',
		'Read device events. Types include online (1), offline (2), commands (5) and reports (7). Use query_type 1 for the free edition or 2 for paid.',
		withCodes
			.extend({
				...windowFields,
				types: z.array(z.number().int().min(1).max(10)).min(1),
				query_type: z.union([z.literal(1), z.literal(2)]).optional(),
				start_row_key: name.optional(),
				last_event_time: z.number().int().optional(),
			})
			.refine((a) => a.start_time < a.end_time),
		logs,
		({ device_id, types, codes, size, query_type, ...query }) => ({
			path: things + '/' + device_id + '/logs',
			query: {
				...query,
				type: types.join(','),
				codes: codes?.join(','),
				size: size ?? 20,
				query_type: query_type ?? 1,
			},
		}),
	),
	firmware: op(
		'read',
		'Check firmware versions and available updates.',
		device,
		z.union([firmware, z.array(firmware)]),
		(a) => ({ path: things + '/' + a.device_id + '/firmware' }),
	),
	firmwareProgress: op(
		'read',
		'Read firmware update progress on a channel.',
		device.extend({ channel: z.number().int().nonnegative() }),
		z.object({ progress: z.number(), upgrade_status: z.number() }),
		(a) => ({
			path: things + '/' + a.device_id + '/firmware/' + a.channel + '/progress',
		}),
	),
	signal: op(
		'read',
		'Get Wi-Fi or Zigbee signal strength. A timestamp alone means there is no recent measurement.',
		device.extend({ device_type: z.enum(['WiFi', 'wifi', 'zigbee']) }),
		z
			.object({
				signal: z.union([z.number(), z.string().regex(/^-?\d+$/)]).nullish(),
				eventTime: z.union([z.number(), z.string().regex(/^\d+$/)]).nullish(),
				indicatorType: z.string().nullish(),
				signalLevel: z.string().nullish(),
			})
			.refine((result) => result.signal != null || result.eventTime != null),
		(a) => ({
			path: things + '/' + a.device_id + '/' + a.device_type + '/signal',
		}),
	),
};
const category = z.strictObject({ category: id });
export const categories = {
	list: op(
		'read',
		'List Tuya device category codes and names.',
		z.strictObject({}),
		z.array(z.object({ code: name, name: z.string() })),
		() => ({ path: '/v1.0/iot-03/device-categories' }),
	),
	functions: op(
		'read',
		'Get standard commands defined for a category.',
		category,
		functions,
		(a) => ({ path: '/v1.0/iot-03/categories/' + a.category + '/functions' }),
	),
	status: op(
		'read',
		'Get possible status codes and values for a category.',
		category,
		z.object({
			category: name,
			status_list: z.array(definition.extend({ code: z.string().nullish() })),
		}),
		(a) => ({ path: '/v1.0/iot-03/categories/' + a.category + '/status' }),
	),
};
