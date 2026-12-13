import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { TomorrowIOContext } from '../index';

function operation<
	// Only the schema supplied by the individual operation knows the field types.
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
		TomorrowIOContext,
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
				`Invalid TomorrowIO ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid TomorrowIO ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const location = z.string().trim().min(1);
const units = z.enum(['metric', 'imperial']).optional();
const query = z.strictObject({ location, units });
const weather = query.extend({ timesteps: z.enum(['1h', '1d']).optional() });
const place = z.looseObject({
	lat: z.number(),
	lon: z.number(),
	name: z.string().nullish(),
});
const values = z
	.record(z.string(), z.union([z.number(), z.string(), z.boolean(), z.null()]))
	.refine((x) => Object.keys(x).length > 0);
const point = z.object({ time: z.string().min(1), values });
const series = z.array(point);
const report = z.looseObject({
	location: place,
	timelines: z
		.object({
			minutely: series.optional(),
			hourly: series.optional(),
			daily: series.optional(),
		})
		.refine((x) => Boolean(x.hourly || x.minutely || x.daily)),
});
const time = z.union([
	z.iso.datetime({ offset: true }),
	z.string().regex(/^now(?:(?:Plus|Minus)\d+[mhd])?$/),
]);
const timelineInput = z.strictObject({
	location,
	units,
	fields: z.array(z.string().trim().min(1)).min(1),
	timesteps: z
		.array(z.enum(['1m', '5m', '15m', '30m', '1h', '1d', 'current']))
		.min(1)
		.optional(),
	startTime: time.optional(),
	endTime: time.optional(),
	timezone: z.string().min(1).optional(),
	dailyStartHour: z.int().min(0).max(23).optional(),
});
const timelineOutput = z.looseObject({
	data: z.object({
		timelines: z.array(
			z.looseObject({
				timestep: z.string(),
				startTime: z.string(),
				endTime: z.string(),
				intervals: z.array(z.object({ startTime: z.string(), values })),
			}),
		),
	}),
});

const operations = {
	'weather.get': operation(
		'weather.get',
		'GET',
		'/v4/weather/realtime',
		query,
		z.looseObject({ data: point, location: place }),
		'Read current weather at one location.',
	),
	'weather.getForecast': operation(
		'weather.getForecast',
		'GET',
		'/v4/weather/forecast',
		weather,
		report,
		'Get hourly or daily forecasts. Omit timesteps to request available resolutions.',
	),
	'weather.getRecentHistory': operation(
		'weather.getRecentHistory',
		'GET',
		'/v4/weather/history/recent',
		weather,
		report,
		'Read recent hourly or daily historical conditions.',
	),
	'timelines.retrieve': operation(
		'timelines.retrieve',
		'POST',
		'/v4/timelines',
		timelineInput,
		timelineOutput,
		'Select weather fields, intervals and a time window for one location.',
	),
};
export const tomorrowioEndpoints = {
	weather: {
		get: operations['weather.get'].endpoint,
		getForecast: operations['weather.getForecast'].endpoint,
		getRecentHistory: operations['weather.getRecentHistory'].endpoint,
	},
	timelines: { retrieve: operations['timelines.retrieve'].endpoint },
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
export const tomorrowioEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const tomorrowioEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const tomorrowioEndpointInputSchemas = project('input');
export const tomorrowioEndpointOutputSchemas = project('output');
