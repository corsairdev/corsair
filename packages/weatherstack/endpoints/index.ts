import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { send } from '../client';
import type { WeatherstackContext } from '../index';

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
		WeatherstackContext,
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
				`Invalid Weatherstack ${id} ${String(field ?? 'input')}: ${detail}`,
			);
		}
		const response = await send(ctx.key, method, path, parsed.data);
		const result = output.safeParse(response);
		if (!result.success) throw new Error(`Invalid Weatherstack ${id} response`);
		return result.data;
	};
	return { endpoint, input, output, description, riskLevel: 'read' as const };
}

const query = z
	.string()
	.trim()
	.min(1)
	.refine((s) => !s.includes(';'), 'Request one location at a time');
const flag = z.union([z.literal(0), z.literal(1)]).optional();
const options = {
	units: z.enum(['m', 'f', 's']).optional(),
	language: z.string().trim().min(1).optional(),
};
const hourly = {
	hourly: flag,
	interval: z
		.union([
			z.literal(1),
			z.literal(3),
			z.literal(6),
			z.literal(12),
			z.literal(24),
		])
		.optional(),
};
const date = z.iso.date();
const range = { historical_date_start: date, historical_date_end: date };
function withinLimit(v: {
	historical_date_start: string;
	historical_date_end: string;
}) {
	return (
		v.historical_date_start <= v.historical_date_end &&
		Date.parse(v.historical_date_end) - Date.parse(v.historical_date_start) <
			35 * 86400000
	);
}
const land = z.strictObject({ query, ...options });
const history = land.extend(hourly);
const marine = z.strictObject({
	latitude: z.number().min(-90).max(90),
	longitude: z.number().min(-180).max(180),
	tide: z.enum(['yes', 'no']).optional(),
	...options,
	...hourly,
});
const windowMessage = 'Use an ordered range of up to 35 days';
const textOrNumber = z.union([z.string(), z.number()]);
const location = z.object({
	name: z.string(),
	country: z.string().nullish(),
	region: z.string().nullish(),
	lat: textOrNumber.nullish(),
	lon: textOrNumber.nullish(),
	timezone_id: z.string().nullish(),
	localtime: z.string().nullish(),
	localtime_epoch: z.number().nullish(),
	utc_offset: z.string().nullish(),
});
const astro = z.object({
	sunrise: z.string().nullish(),
	sunset: z.string().nullish(),
	moonrise: z.string().nullish(),
	moonset: z.string().nullish(),
	moon_phase: z.string().nullish(),
	moon_illumination: textOrNumber.nullish(),
});
const airQuality = z.object({
	co: textOrNumber.nullish(),
	no2: textOrNumber.nullish(),
	o3: textOrNumber.nullish(),
	so2: textOrNumber.nullish(),
	pm2_5: textOrNumber.nullish(),
	pm10: textOrNumber.nullish(),
	'us-epa-index': textOrNumber.nullish(),
	'gb-defra-index': textOrNumber.nullish(),
});
const current = z.object({
	observation_time: z.string().nullish(),
	temperature: z.number(),
	weather_code: z.number().nullish(),
	weather_icons: z.array(z.string()).nullish(),
	weather_descriptions: z.array(z.string()).nullish(),
	astro: astro.nullish(),
	air_quality: airQuality.nullish(),
	wind_speed: z.number().nullish(),
	wind_degree: z.number().nullish(),
	wind_dir: z.string().nullish(),
	pressure: z.number().nullish(),
	precip: z.number().nullish(),
	humidity: z.number().nullish(),
	cloudcover: z.number().nullish(),
	feelslike: z.number().nullish(),
	uv_index: z.number().nullish(),
	visibility: z.number().nullish(),
	is_day: z.union([z.string(), z.boolean()]).nullish(),
});
const hourlyEntry = z.object({
	time: textOrNumber,
	temperature: z.number().nullish(),
	weather_code: z.number().nullish(),
	weather_icons: z.array(z.string()).nullish(),
	weather_descriptions: z.array(z.string()).nullish(),
	precip: z.number().nullish(),
	humidity: z.number().nullish(),
	visibility: z.number().nullish(),
	pressure: z.number().nullish(),
	cloudcover: z.number().nullish(),
	heatindex: z.number().nullish(),
	dewpoint: z.number().nullish(),
	windchill: z.number().nullish(),
	windgust: z.number().nullish(),
	feelslike: z.number().nullish(),
	uv_index: z.number().nullish(),
	chanceofrain: z.number().nullish(),
	chanceofremdry: z.number().nullish(),
	chanceofwindy: z.number().nullish(),
	chanceofovercast: z.number().nullish(),
	chanceofsunshine: z.number().nullish(),
	chanceoffrost: z.number().nullish(),
	chanceofhightemp: z.number().nullish(),
	chanceoffog: z.number().nullish(),
	chanceofsnow: z.number().nullish(),
	chanceofthunder: z.number().nullish(),
	air_quality: airQuality.nullish(),
});
const forecastDay = z.object({
	date: date,
	date_epoch: z.number().nullish(),
	astro: astro.nullish(),
	maxtemp: z.number().nullish(),
	mintemp: z.number().nullish(),
	avgtemp: z.number().nullish(),
	totalprecip: z.number().nullish(),
	totalsnow: z.number().nullish(),
	sunhour: z.number().nullish(),
	uv_index: z.number().nullish(),
	air_quality: airQuality.nullish(),
	hourly: z.array(hourlyEntry).nullish(),
});
const marineTideEntry = z.object({
	tideTime: z.string().nullish(),
	tideHeight_mt: textOrNumber.nullish(),
	tideDateTime: z.string().nullish(),
	tide_type: z.string().nullish(),
});
const marineHourlyEntry = z.object({
	time: textOrNumber,
	temperature: z.number().nullish(),
	wind_speed: z.number().nullish(),
	wind_degree: z.number().nullish(),
	wind_dir: z.string().nullish(),
	weather_code: z.number().nullish(),
	weather_icons: z.array(z.string()).nullish(),
	weather_descriptions: z.array(z.string()).nullish(),
	precip: z.number().nullish(),
	humidity: z.number().nullish(),
	visibility: z.number().nullish(),
	pressure: z.number().nullish(),
	cloudcover: z.number().nullish(),
	heatindex: z.number().nullish(),
	dewpoint: z.number().nullish(),
	windchill: z.number().nullish(),
	windgust: z.number().nullish(),
	feelslike: z.number().nullish(),
	sig_height_m: z.number().nullish(),
	swell_height: z.number().nullish(),
	swell_dir: z.number().nullish(),
	swell_dir_16_point: z.string().nullish(),
	swell_period_secs: z.number().nullish(),
	water_temp: z.number().nullish(),
	uv_index: z.number().nullish(),
});
const marineForecastDay = z.object({
	date: date,
	date_epoch: z.number().nullish(),
	astro: astro.nullish(),
	mintemp: z.number().nullish(),
	maxtemp: z.number().nullish(),
	avgtemp: z.number().nullish(),
	tides: z.array(marineTideEntry).nullish(),
	uv_index: z.number().nullish(),
	hourly: z.array(marineHourlyEntry).nullish(),
});
const autocompleteResult = z.object({
	name: z.string(),
	country: z.string().nullish(),
	region: z.string().nullish(),
	lon: textOrNumber.nullish(),
	lat: textOrNumber.nullish(),
	timezone_id: z.string().nullish(),
	utc_offset: z.string().nullish(),
});

const conditions = z.object({ location, current });
const days = z
	.record(date, forecastDay)
	.refine((days) => Object.keys(days).length > 0);
const marineDays = z
	.record(date, marineForecastDay)
	.refine((days) => Object.keys(days).length > 0);
const historical = z.object({
	location,
	current: current.optional(),
	historical: days,
});

const operations = {
	'weather.current': operation(
		'weather.current',
		'GET',
		'/current',
		land,
		conditions,
		'Read current conditions for one location.',
	),
	'locations.search': operation(
		'locations.search',
		'GET',
		'/autocomplete',
		z.strictObject({
			query,
			results: z.int().min(1).max(200).optional(),
			major: flag,
		}),
		z.object({ results: z.array(autocompleteResult) }),
		'Find matching locations by name, postal code or coordinates.',
	),
	'weather.forecast': operation(
		'weather.forecast',
		'GET',
		'/forecast',
		land.extend({
			...hourly,
			forecast_days: z.int().min(1).max(14).optional(),
		}),
		conditions.extend({ forecast: days }),
		'Read up to fourteen forecast days, optionally with hourly conditions.',
	),
	'weather.historical': operation(
		'weather.historical',
		'GET',
		'/historical',
		history.extend({ historical_date: date }),
		historical,
		'Read historical weather for one date.',
	),
	'weather.historyRange': operation(
		'weather.historyRange',
		'GET',
		'/historical',
		history.extend(range).refine(withinLimit, windowMessage),
		historical,
		'Read historical weather for an inclusive date range.',
	),
	'marine.forecast': operation(
		'marine.forecast',
		'GET',
		'/marine',
		marine,
		z.object({ forecast: z.array(marineForecastDay).min(1) }),
		'Get marine conditions and optional tide predictions by coordinates.',
	),
	'marine.history': operation(
		'marine.history',
		'GET',
		'/past-marine',
		marine.extend(range).refine(withinLimit, windowMessage),
		z.object({ historical: marineDays }),
		'Read historical marine conditions for one day or a date range.',
	),
};
export const weatherstackEndpoints = {
	weather: {
		current: operations['weather.current'].endpoint,
		forecast: operations['weather.forecast'].endpoint,
		historical: operations['weather.historical'].endpoint,
		historyRange: operations['weather.historyRange'].endpoint,
	},
	locations: { search: operations['locations.search'].endpoint },
	marine: {
		forecast: operations['marine.forecast'].endpoint,
		history: operations['marine.history'].endpoint,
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
export const weatherstackEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([name, { input, output }]) => [
		name,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const weatherstackEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([name, { riskLevel, description }]) => [
		name,
		{ riskLevel, description },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'riskLevel' | 'description'> };
export const weatherstackEndpointInputSchemas = project('input');
export const weatherstackEndpointOutputSchemas = project('output');
