import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { PositionstackContext } from '../index';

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
		PositionstackContext,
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
				`Invalid Positionstack ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid Positionstack ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['geocoding.forwardBatch', 'geocoding.reverseBatch'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const text = z.string().trim().min(1);
const coords = text.refine((value) => {
	if (!/^-?\d+(?:\.\d+)?,\s*-?\d+(?:\.\d+)?$/.test(value)) return false;
	const [lat, lon] = value.split(',').map(Number);
	return Math.abs(lat!) <= 90 && Math.abs(lon!) <= 180;
}, 'Use latitude,longitude in degrees');
const flag = z.union([z.literal(0), z.literal(1)]).optional();
const modules = {
	language: text.optional(),
	country_module: flag,
	timezone_module: flag,
	sun_module: flag,
	bbox_module: flag,
};
const limit = z.int().min(1).max(80).optional();
const forward = z.strictObject({
	query: text,
	limit,
	region: text.optional(),
	country: z
		.string()
		.regex(/^[A-Za-z]{2,3}(,[A-Za-z]{2,3})*$/)
		.optional(),
});
const reverse = z.strictObject({
	query: z.union([coords, z.ipv4(), z.ipv6()]),
	limit,
});
const str = z.string().nullish(),
	num = z.number().nullish();
const solar = z.object({
	time: num,
	astronomical: num,
	civil: num,
	nautical: num,
});
const dial = z.object({
	calling_code: str,
	national_prefix: str,
	international_prefix: str,
});
const country = z.object({
	latitude: num,
	longitude: num,
	common_name: str,
	official_name: str,
	capital: str,
	flag: str,
	area: num,
	landlocked: z.boolean().nullish(),
	independent: z.boolean().nullish(),
	global: z
		.record(z.string(), z.union([z.string(), z.number(), z.null()]))
		.nullish(),
	dial: z.union([dial, z.array(z.union([dial, z.string()]))]).nullish(),
	currencies: z
		.array(
			z.object({
				symbol: str,
				code: str,
				name: str,
				numeric: z.union([z.number(), z.string()]).nullish(),
				minor_unit: num,
			}),
		)
		.nullish(),
	languages: z.array(z.object({ code: str, name: str })).nullish(),
});
const location = z.object({
	latitude: z.number(),
	longitude: z.number(),
	label: str,
	name: str,
	type: str,
	number: str,
	street: str,
	postal_code: str,
	confidence: num,
	region: str,
	region_code: str,
	county: str,
	locality: str,
	administrative_area: str,
	neighbourhood: str,
	country: str,
	country_code: str,
	continent: str,
	map_url: str,
	distance: num,
	country_module: country.nullish(),
	bbox_module: z
		.object({
			min_latitude: num,
			max_latitude: num,
			min_longitude: num,
			max_longitude: num,
		})
		.nullish(),
	timezone_module: z
		.object({
			id: str,
			current_time: str,
			gmt_offset: num,
			code: str,
			is_daylight_saving: z.boolean().nullish(),
			name: str,
			offset_sec: num,
			offset_string: str,
		})
		.nullish(),
	sun_module: z
		.object({
			rise: solar.nullish(),
			set: solar.nullish(),
			transit: num,
			sunrise: str,
			sunset: str,
			solar_noon: str,
			day_length: num,
		})
		.nullish(),
});
// The guide wraps results in an object. The OpenAPI definition also allows a flat list.
const results = z.union([
	z.object({ results: z.array(location) }),
	z.array(location),
]);
const single = z.object({ data: results });
const batch = z.object({ data: z.array(results).min(1) });

const operations = {
	'geocoding.forward': operation(
		'geocoding.forward',
		'GET',
		'/v1/forward',
		forward.extend(modules),
		single,
		'Find coordinates and matching addresses for a place.',
	),
	'geocoding.forwardBatch': operation(
		'geocoding.forwardBatch',
		'POST',
		'/v1/forward',
		z.strictObject({ batch: z.array(forward).min(1).max(100) }),
		batch,
		'Find coordinates and matching addresses for a place in a batch of up to 100 queries.',
	),
	'geocoding.reverse': operation(
		'geocoding.reverse',
		'GET',
		'/v1/reverse',
		reverse.extend(modules),
		single,
		'Look up nearby addresses by coordinates or IP address.',
	),
	'geocoding.reverseBatch': operation(
		'geocoding.reverseBatch',
		'POST',
		'/v1/reverse',
		z.strictObject({ batch: z.array(reverse).min(1).max(100) }),
		batch,
		'Look up nearby addresses by coordinates or IP address in a batch of up to 100 queries.',
	),
};
export const positionstackEndpoints = {
	geocoding: {
		forward: operations['geocoding.forward'].endpoint,
		forwardBatch: operations['geocoding.forwardBatch'].endpoint,
		reverse: operations['geocoding.reverse'].endpoint,
		reverseBatch: operations['geocoding.reverseBatch'].endpoint,
	},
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
export const positionstackEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const positionstackEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const positionstackEndpointInputSchemas = project('input');
export const positionstackEndpointOutputSchemas = project('output');
