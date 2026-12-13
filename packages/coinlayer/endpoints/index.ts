import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { RequestArgs } from '../client';
import { send } from '../client';
import type { CoinlayerContext } from '../index';

function operation<I extends z.ZodType<RequestArgs>, O extends z.ZodType>(
	id: string,
	method: 'GET',
	path: string,
	input: I,
	output: O,
	description: string,
) {
	const endpoint: CorsairEndpoint<
		CoinlayerContext,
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
				`Invalid Coinlayer ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Coinlayer ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const code = z.string().regex(/^[a-zA-Z0-9._-]+\*?$/);
const date = z.iso.date();
const filters = {
	target: code.optional(),
	symbols: z
		.string()
		.regex(/^[a-zA-Z0-9._-]+\*?(,[a-zA-Z0-9._-]+\*?)*$/)
		.optional(),
};
const expand = z.union([z.literal(0), z.literal(1)]).optional();
const quote = z.strictObject({ ...filters, expand, compare: date.optional() });
const range = { start_date: date, end_date: date };
const period = z
	.strictObject({ ...filters, ...range, expand })
	.refine(
		(x) =>
			x.start_date <= x.end_date &&
			Date.parse(x.end_date) - Date.parse(x.start_date) < 367 * 86400000,
		'Choose an ordered range of up to 367 days',
	);
const change = z.strictObject({
	...filters,
	start_date: date.optional(),
	end_date: date.optional(),
});
const metric = z.number().nullish();
const value = z.union([
	z.number(),
	z.object({
		rate: z.number(),
		high: metric,
		low: metric,
		vol: metric,
		cap: metric,
		sup: metric,
		change: metric,
		change_pct: metric,
	}),
]);
const rates = z
	.record(z.string(), value)
	.refine((v) => Object.keys(v).length > 0);
const info = {
	success: z.literal(true),
	terms: z.string().optional(),
	privacy: z.string().optional(),
};
const snapshot = z.object({ ...info, timestamp: z.int(), target: code, rates });
const difference = z.object({
	start_rate: z.number(),
	end_rate: z.number(),
	change: z.number(),
	change_pct: z.number(),
});
const conversion = z.strictObject({
	from: code,
	to: code,
	amount: z.number().nonnegative(),
});
const coin = z.object({
	symbol: z.string(),
	name: z.string(),
	name_full: z.string().nullish(),
	max_supply: z.union([z.string(), z.number()]).nullish(),
	icon_url: z.string().nullish(),
});

const operations = {
	'rates.live': operation(
		'rates.live',
		'GET',
		'/live',
		quote,
		snapshot,
		'Get recent rates and optional market statistics.',
	),
	'rates.historical': operation(
		'rates.historical',
		'GET',
		'/{date}',
		quote.extend({ date }),
		snapshot.extend({ historical: z.literal(true), date }),
		'Get rates on one date.',
	),
	'currencies.list': operation(
		'currencies.list',
		'GET',
		'/list',
		z.strictObject({}),
		z.object({
			...info,
			crypto: z.record(z.string(), coin),
			fiat: z.record(z.string(), z.string()),
		}),
		'List cryptocurrency details and fiat currencies.',
	),
	'rates.convert': operation(
		'rates.convert',
		'GET',
		'/convert',
		conversion.extend({ date: date.optional() }),
		z.object({
			...info,
			query: z.object(conversion.shape),
			info: z.object({ timestamp: z.int(), rate: z.number() }),
			result: z.number(),
			date: date.optional(),
			historical: z.boolean().optional(),
		}),
		'Convert a currency amount using a current or historical rate.',
	),
	'rates.timeframe': operation(
		'rates.timeframe',
		'GET',
		'/timeframe',
		period,
		z.object({
			...info,
			...range,
			timeframe: z.literal(true),
			target: code,
			rates: z.record(date, rates).refine((x) => Object.keys(x).length > 0),
		}),
		'Read daily exchange rates for a window of up to 367 days.',
	),
	'rates.change': operation(
		'rates.change',
		'GET',
		'/change',
		change,
		z.object({
			...info,
			...range,
			change: z.literal(true),
			target: code,
			rates: z
				.record(z.string(), difference)
				.refine((x) => Object.keys(x).length > 0),
		}),
		'Compare rates and percentage changes between two dates.',
	),
};
export const coinlayerEndpoints = {
	rates: {
		live: operations['rates.live'].endpoint,
		historical: operations['rates.historical'].endpoint,
		convert: operations['rates.convert'].endpoint,
		timeframe: operations['rates.timeframe'].endpoint,
		change: operations['rates.change'].endpoint,
	},
	currencies: { list: operations['currencies.list'].endpoint },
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
export const coinlayerEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
// The same one-to-one projection preserves the risk and description for each ID.
export const coinlayerEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const coinlayerEndpointInputSchemas = project('input');
export const coinlayerEndpointOutputSchemas = project('output');
