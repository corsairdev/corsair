import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { IPstackContext } from '../index';

function operation<
	// Constrain the parsed input to an object while preserving each schema’s own field types.
	I extends z.ZodType<Record<string, unknown>>,
	O extends z.ZodType,
>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		IPstackContext,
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
				`Invalid IPstack ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (
			!result.success ||
			(Array.isArray(parsed.data.ips) &&
				(!Array.isArray(result.data) ||
					result.data.length !== parsed.data.ips.length))
		)
			throw new Error(`Invalid IPstack ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: ['addresses.bulk'].includes(id)
			? ('destructive' as const)
			: ('read' as const),
	};
}

const address = z.union([z.ipv4(), z.ipv6()]);
const options = z.strictObject({
	language: z.string().trim().min(1).optional(),
	hostname: z.union([z.literal(0), z.literal(1)]).optional(),
});
const str = z.string().nullish();
const numeric = z.union([z.string(), z.number()]).nullish();
const location = z.object({
	geoname_id: z.number().nullish(),
	capital: str,
	languages: z.array(z.object({ code: str, name: str, native: str })).nullish(),
	country_flag: str,
	country_flag_emoji: str,
	country_flag_emoji_unicode: str,
	calling_code: str,
	is_eu: z.boolean().nullish(),
});
const timeZone = z.object({
	id: str,
	current_time: str,
	gmt_offset: z.number().nullish(),
	code: str,
	is_daylight_saving: z.boolean().nullish(),
});
const currency = z.object({
	code: str,
	name: str,
	plural: str,
	symbol: str,
	symbol_native: str,
});
const connection = z.object({
	asn: numeric,
	isp: str,
	sld: str,
	tld: str,
	carrier: str,
	home: z.boolean().nullish(),
	organization_type: str,
	isic_code: numeric,
	naics_code: numeric,
});
const result = z.object({
	ip: address,
	type: z.enum(['ipv4', 'ipv6']),
	hostname: str,
	continent_code: str,
	continent_name: str,
	country_code: str,
	country_name: str,
	region_code: str,
	region_name: str,
	city: str,
	zip: str,
	latitude: z.number().nullish(),
	longitude: z.number().nullish(),
	msa: numeric,
	dma: numeric,
	radius: numeric,
	ip_routing_type: str,
	connection_type: str,
	location: location.nullish(),
	time_zone: timeZone.nullish(),
	currency: currency.nullish(),
	connection: connection.nullish(),
});

const operations = {
	'addresses.lookup': operation(
		'addresses.lookup',
		'GET',
		'/{addresses}',
		options.extend({ ip: address }),
		result,
		'Look up the location and available plan data for one IP address.',
	),
	'addresses.requester': operation(
		'addresses.requester',
		'GET',
		'/check',
		options,
		result,
		'Read the public IP address of the runtime making the request.',
	),
	'addresses.bulk': operation(
		'addresses.bulk',
		'GET',
		'/{addresses}',
		options.extend({ ips: z.array(address).min(2).max(50) }),
		z.array(result).min(2).max(50),
		'Look up two to fifty addresses in one request.',
	),
};
export const ipstackEndpoints = {
	addresses: {
		lookup: operations['addresses.lookup'].endpoint,
		requester: operations['addresses.requester'].endpoint,
		bulk: operations['addresses.bulk'].endpoint,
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
export const ipstackEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const ipstackEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const ipstackEndpointInputSchemas = project('input');
export const ipstackEndpointOutputSchemas = project('output');
