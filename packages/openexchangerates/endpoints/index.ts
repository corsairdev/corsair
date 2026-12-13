import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { OpenExchangeRatesContext } from '../index';

function operation<
	// Only the schema supplied by the individual operation knows the field types.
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
		OpenExchangeRatesContext,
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
				`Invalid OpenExchangeRates ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success)
			throw new Error(`Invalid OpenExchangeRates ${id} response`);
		return result.data;
	};
	return {
		endpoint,
		input,
		output,
		description,
		riskLevel: 'read' as const,
	};
}

const code = z.string().regex(/^[A-Z]{3}$/);
const symbol = z
	.string()
	.max(32)
	.regex(/^[A-Z]+(?:_[A-Z0-9]+)*$/);
const flag = z.boolean().optional();
const query = z.strictObject({
	base: code.optional(),
	symbols: z
		.string()
		.refine(
			(value) =>
				value.split(',').every((part) => symbol.safeParse(part).success),
			'Use comma-separated currency symbols',
		)
		.optional(),
	show_alternative: flag,
	prettyprint: flag,
});
const rates = z
	.record(symbol, z.number())
	.refine((x) => Object.keys(x).length > 0);
const info = {
	license: z.string().optional(),
	disclaimer: z.string().optional(),
};
const snapshot = z.object({ ...info, base: code, timestamp: z.int(), rates });
const date = z.iso.date();
const series = query
	.extend({ start: date, end: date })
	.refine(
		(x) =>
			x.start <= x.end &&
			Date.parse(x.end) - Date.parse(x.start) <= 30 * 86400000,
		'Choose one ordered window of at most 31 days',
	);
const usage = z.object({
	status: z.literal(200),
	data: z.object({
		status: z.string(),
		plan: z.object({
			name: z.string(),
			quota: z.string().optional(),
			update_frequency: z.string().optional(),
			features: z.record(z.string(), z.boolean()).optional(),
		}),
		usage: z.object({
			requests: z.int(),
			requests_quota: z.number().nullable(),
			requests_remaining: z.number().nullable(),
			days_elapsed: z.int().optional(),
			days_remaining: z.int().optional(),
			daily_average: z.number().optional(),
		}),
	}),
});

const operations = {
	'rates.getLatest': operation(
		'rates.getLatest',
		'GET',
		'/api/latest.json',
		query,
		snapshot,
		'Read current rates relative to the base currency.',
	),
	'rates.getHistorical': operation(
		'rates.getHistorical',
		'GET',
		'/api/historical/{date}.json',
		query.extend({ date }),
		snapshot,
		'Get rates for a single UTC date.',
	),
	'rates.getSeries': operation(
		'rates.getSeries',
		'GET',
		'/api/time-series.json',
		series,
		z.object({
			...info,
			start_date: date,
			end_date: date,
			base: code,
			rates: z.record(date, rates).refine((x) => Object.keys(x).length > 0),
		}),
		'Read one inclusive date range. Each requested day consumes one API request, up to 31 per call.',
	),
	'currencies.list': operation(
		'currencies.list',
		'GET',
		'/api/currencies.json',
		z.strictObject({
			show_alternative: flag,
			show_inactive: flag,
			prettyprint: flag,
		}),
		z
			.record(symbol, z.string().min(1))
			.refine((x) => Object.keys(x).length > 0),
		'List currency codes and names, optionally including inactive currencies.',
	),
	'rates.convert': operation(
		'rates.convert',
		'GET',
		'/api/convert/{value}/{from}/{to}',
		z.strictObject({
			value: z.number().positive(),
			from: code,
			to: code,
			prettyprint: flag,
		}),
		z.object({
			...info,
			request: z.object({ amount: z.number(), from: code, to: code }),
			meta: z.object({ timestamp: z.int(), rate: z.number() }),
			response: z.number(),
		}),
		'Calculate the converted amount and return the rate used.',
	),
	'account.getUsage': operation(
		'account.getUsage',
		'GET',
		'/api/usage.json',
		z.strictObject({ prettyprint: flag }),
		usage,
		'Check plan features and remaining quota without returning the App ID.',
	),
};
export const openexchangeratesEndpoints = {
	rates: {
		getLatest: operations['rates.getLatest'].endpoint,
		getHistorical: operations['rates.getHistorical'].endpoint,
		getSeries: operations['rates.getSeries'].endpoint,
		convert: operations['rates.convert'].endpoint,
	},
	currencies: { list: operations['currencies.list'].endpoint },
	account: { getUsage: operations['account.getUsage'].endpoint },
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
export const openexchangeratesEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const openexchangeratesEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const openexchangeratesEndpointInputSchemas = project('input');
export const openexchangeratesEndpointOutputSchemas = project('output');
