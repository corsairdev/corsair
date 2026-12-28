import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { WeatherAPIContext } from '../index';

// On Corsair's key the weather reaches people through Corsair, so WeatherAPI.com's terms ask for its name and this
// disclaimer beside it: https://www.weatherapi.com/terms.aspx ("End-user disclaimer obligation").
const NOTICE =
	'Weather data from WeatherAPI.com. Weather information displayed here is provided for general informational purposes only. Forecasts and conditions are probabilistic and may not be accurate for your specific location or time. This data should not be used as the sole basis for decisions involving personal safety, aviation, marine navigation, emergency planning, or other safety-critical activities. Always consult official meteorological services and relevant authorities for decisions where accuracy is critical.';
const notice = z
	.string()
	.optional()
	.describe(
		"WeatherAPI.com as the source, and its disclaimer. Only on Corsair's key. Show it with the weather.",
	);
const WEATHER = new Set([
	'current.get',
	'forecast.get',
	'history.get',
	'future.get',
	'marine.get',
	'alerts.list',
]);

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
		WeatherAPIContext,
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
				`Invalid WeatherAPI ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid WeatherAPI ${id} response`);
		return ctx.options.authType === 'managed_pricing' && WEATHER.has(id)
			? Object.assign({ notice: NOTICE }, result.data)
			: result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const q = z
	.string()
	.trim()
	.min(1)
	.refine(
		(x) => !['bulk', 'auto:ip'].includes(x.toLowerCase()),
		'Provide one explicit location',
	);
const query = z.strictObject({ q });
const flag = z.enum(['yes', 'no']).optional();
const hour = z.int().min(0).max(23).optional();
const lang = z
	.string()
	.regex(/^[a-z]{2,3}(_[a-z]{2,3})?$/i)
	.optional();
const date = z.iso.date();
const location = z.looseObject({
	name: z.string(),
	lat: z.number(),
	lon: z.number(),
	country: z.string().optional(),
});
const current = z.looseObject({
	temp_c: z.number(),
	temp_f: z.number().optional(),
	humidity: z.number().optional(),
	condition: z.looseObject({ text: z.string(), code: z.int() }).optional(),
});
const forecast = z.looseObject({
	notice,
	location,
	forecast: z.looseObject({
		forecastday: z.array(
			z.looseObject({
				date,
				day: z.looseObject({
					maxtemp_c: z.number().optional(),
					mintemp_c: z.number().optional(),
				}),
				hour: z.array(z.looseObject({ time: z.string() })).optional(),
			}),
		),
	}),
});
const history = z
	.strictObject({
		q,
		dt: date.refine((d) => d >= '2010-01-01', 'History starts in 2010'),
		end_dt: date.optional(),
		hour,
		lang,
		pollen: flag,
	})
	.refine(
		(x) =>
			!x.end_dt ||
			(x.end_dt > x.dt &&
				Date.parse(x.end_dt) - Date.parse(x.dt) <= 30 * 86400000),
		'History window must be one to thirty days apart',
	);

const operations = {
	'current.get': operation(
		'current.get',
		'GET',
		'/v1/current.json',
		query.extend({ aqi: flag, pollen: flag, lang }),
		z.looseObject({ notice, location, current }),
		'Read current conditions and optional air quality or pollen data. Show the notice in the reply, if there is one, with the weather.',
	),
	'locations.list': operation(
		'locations.list',
		'GET',
		'/v1/search.json',
		query,
		z.array(location.extend({ id: z.int() })),
		'Find cities and towns and their location IDs.',
	),
	'forecast.get': operation(
		'forecast.get',
		'GET',
		'/v1/forecast.json',
		query.extend({
			days: z.int().min(1).max(14).optional(),
			dt: date.optional(),
			hour,
			lang,
			alerts: flag,
			aqi: flag,
			pollen: flag,
		}),
		forecast,
		'Read daily and hourly forecasts for up to 14 days. For a daily forecast pass hour, such as 12: each day keeps its summary and one hour, a tenth of the size. A free plan gives 3 days, so check how many came back. Show the notice in the reply, if there is one, with the forecast.',
	),
	'history.get': operation(
		'history.get',
		'GET',
		'/v1/history.json',
		history,
		forecast,
		'Get historical conditions by date. A free plan reaches back one day, and a date range requires Pro+ or higher.',
	),
	'future.get': operation(
		'future.get',
		'GET',
		'/v1/future.json',
		query.extend({ dt: date, lang, pollen: flag }),
		forecast,
		'Read a three-hourly outlook for a date 14 to 300 days ahead.',
	),
	'marine.get': operation(
		'marine.get',
		'GET',
		'/v1/marine.json',
		query.extend({ days: z.int().min(1).max(7).optional(), tides: flag }),
		forecast,
		'Read marine forecasts and optional tides at a coastal location. A free plan gives one day and no tides.',
	),
	'astronomy.get': operation(
		'astronomy.get',
		'GET',
		'/v1/astronomy.json',
		query.extend({ dt: date.optional() }),
		z.object({
			location,
			astronomy: z.object({
				astro: z.looseObject({
					sunrise: z.string(),
					sunset: z.string(),
					moon_phase: z.string().optional(),
				}),
			}),
		}),
		'Get solar and lunar events in local time.',
	),
	'timezone.get': operation(
		'timezone.get',
		'GET',
		'/v1/timezone.json',
		query,
		z.object({
			location: location.extend({ tz_id: z.string(), localtime: z.string() }),
		}),
		'Read the time zone and current local time.',
	),
	'alerts.list': operation(
		'alerts.list',
		'GET',
		'/v1/alerts.json',
		query,
		z.object({
			notice,
			location,
			alerts: z.object({
				alert: z.array(
					z.looseObject({
						headline: z.string().nullish(),
						event: z.string().nullish(),
					}),
				),
			}),
		}),
		'List active government weather warnings.',
	),
};
export const weatherapiEndpoints = {
	current: { get: operations['current.get'].endpoint },
	locations: { list: operations['locations.list'].endpoint },
	forecast: { get: operations['forecast.get'].endpoint },
	history: { get: operations['history.get'].endpoint },
	future: { get: operations['future.get'].endpoint },
	marine: { get: operations['marine.get'].endpoint },
	astronomy: { get: operations['astronomy.get'].endpoint },
	timezone: { get: operations['timezone.get'].endpoint },
	alerts: { list: operations['alerts.list'].endpoint },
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
export const weatherapiEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const weatherapiEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const weatherapiEndpointInputSchemas = project('input');
export const weatherapiEndpointOutputSchemas = project('output');
