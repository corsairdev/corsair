import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { CurrencylayerContext } from '../index';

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
		CurrencylayerContext,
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
				`Invalid Currencylayer ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid Currencylayer ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const code = z.string().regex(/^[A-Z]{3}$/);
const pair = z.string().regex(/^[A-Z]{6}$/);
const date = z.iso.date();
const filters = {
	source: code.optional(),
	currencies: z
		.string()
		.regex(/^[A-Z]{3}(,[A-Z]{3})*$/)
		.optional(),
};
const rates = z.strictObject({
	...filters,
	spread: z.union([z.literal(0), z.literal(1)]).optional(),
});
const range = { start_date: date, end_date: date };
const period = rates
	.extend(range)
	.refine(
		(x) =>
			x.start_date <= x.end_date &&
			Date.parse(x.end_date) - Date.parse(x.start_date) < 365 * 86400000,
		'Choose an ordered range of up to 365 days',
	);
const changes = z
	.strictObject({
		...filters,
		start_date: date.optional(),
		end_date: date.optional(),
	})
	.refine(
		(x) =>
			x.start_date === undefined
				? x.end_date === undefined
				: x.end_date !== undefined && x.start_date <= x.end_date,
		'Supply both dates in order or neither',
	);
const quote = z.union([
	z.number(),
	z.object({
		rate: z.number(),
		bid: z.number().optional(),
		ask: z.number().optional(),
		spread: z.number().optional(),
	}),
]);
const quotes = z.record(pair, quote).refine((x) => Object.keys(x).length > 0);
const success = {
	success: z.literal(true),
	terms: z.string().optional(),
	privacy: z.string().optional(),
};
const snapshot = z.object({
	...success,
	timestamp: z.int(),
	source: code,
	quotes,
});
const conversion = z.strictObject({
	from: code,
	to: code,
	amount: z.number().nonnegative(),
});
const change = z.object({
	start_rate: z.number(),
	end_rate: z.number(),
	change: z.number(),
	change_pct: z.number(),
});

const operations = {
	'rates.live': operation(
		'rates.live',
		'GET',
		'/live',
		rates,
		snapshot,
		'Get the latest quotes for a comma-separated list of currencies.',
	),
	'rates.historical': operation(
		'rates.historical',
		'GET',
		'/historical',
		rates.extend({ date }),
		snapshot.extend({ historical: z.literal(true), date }),
		'Read end-of-day quotes for a past date.',
	),
	'rates.timeframe': operation(
		'rates.timeframe',
		'GET',
		'/timeframe',
		period,
		z.object({
			...success,
			...range,
			timeframe: z.literal(true),
			source: code,
			quotes: z.record(date, quotes).refine((x) => Object.keys(x).length > 0),
		}),
		'Read daily quotes for up to 365 days.',
	),
	'rates.change': operation(
		'rates.change',
		'GET',
		'/change',
		changes,
		z.object({
			...success,
			...range,
			change: z.literal(true),
			source: code,
			quotes: z.record(pair, change).refine((x) => Object.keys(x).length > 0),
		}),
		'Compare rates across two dates or compare yesterday with the latest quotes.',
	),
	'rates.convert': operation(
		'rates.convert',
		'GET',
		'/convert',
		conversion.extend({ date: date.optional() }),
		z.object({
			...success,
			query: z.object(conversion.shape),
			info: z.object({ timestamp: z.int(), quote: z.number() }),
			result: z.number(),
			historical: z.boolean().optional(),
			date: date.optional(),
		}),
		'Convert an amount at the current rate or on a historical date.',
	),
};
export const currencylayerEndpoints = {
	rates: {
		live: operations['rates.live'].endpoint,
		historical: operations['rates.historical'].endpoint,
		timeframe: operations['rates.timeframe'].endpoint,
		change: operations['rates.change'].endpoint,
		convert: operations['rates.convert'].endpoint,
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
export const currencylayerEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const currencylayerEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const currencylayerEndpointInputSchemas = project('input');
export const currencylayerEndpointOutputSchemas = project('output');
