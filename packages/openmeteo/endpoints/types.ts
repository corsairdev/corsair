import { z } from 'zod';

const latitude = z.number().min(-90).max(90);
const longitude = z.number().min(-180).max(180);
const point = { latitude, longitude };
const language = z
	.string()
	.regex(/^[a-z]{2,3}$/)
	.optional();
const search = z.strictObject({
	name: z.string().trim().min(2).max(200),
	count: z.int().min(1).max(100).optional(),
	language,
	countryCode: z
		.string()
		.regex(/^[A-Za-z]{2}$/)
		.optional(),
});
const elevation = z
	.strictObject({
		latitude: z.array(latitude).min(1).max(100),
		longitude: z.array(longitude).min(1).max(100),
	})
	.refine((v) => v.latitude.length === v.longitude.length);
const heights = z.looseObject({
	elevation: z.array(z.number().nullable()).min(1),
});
const text = z.string(),
	num = z.number();
const place = z.looseObject({
	id: z.int(),
	name: text,
	...point,
	elevation: num.nullish(),
	feature_code: text.optional(),
	country_code: text.optional(),
	country: text.optional(),
	country_id: z.int().optional(),
	timezone: text.optional(),
	population: z.int().optional(),
	postcodes: z.array(text).optional(),
	admin1: text.optional(),
	admin2: text.optional(),
	admin3: text.optional(),
	admin4: text.optional(),
	admin1_id: z.int().optional(),
	admin2_id: z.int().optional(),
	admin3_id: z.int().optional(),
	admin4_id: z.int().optional(),
});
const places = z
	.looseObject({
		results: z.array(place).optional(),
		generationtime_ms: num.optional(),
	})
	.refine((v) => v.results !== undefined || v.generationtime_ms !== undefined);

const names = z
	.array(z.string().regex(/^[A-Za-z][A-Za-z0-9_]{0,95}$/))
	.min(1)
	.max(100);
const timeformat = z.enum(['iso8601', 'unixtime']).optional();
const timezone = z
	.string()
	.max(100)
	.regex(/^[A-Za-z][A-Za-z0-9_+\/-]*$/)
	.optional();
const cell_selection = z.enum(['land', 'sea', 'nearest']).optional();
const units = {
	temperature_unit: z.enum(['celsius', 'fahrenheit']).optional(),
	wind_speed_unit: z.enum(['kmh', 'ms', 'mph', 'kn']).optional(),
	precipitation_unit: z.enum(['mm', 'inch']).optional(),
};
const range = { start_date: z.iso.date(), end_date: z.iso.date() };
const options = { ...point, timeformat, timezone, cell_selection };
const windows = (max: number) => ({
	...options,
	start_date: range.start_date.optional(),
	end_date: range.end_date.optional(),
	past_days: z.int().min(0).max(92).optional(),
	forecast_days: z.int().min(0).max(max).optional(),
});
const hours = {
	past_hours: z.int().positive().optional(),
	forecast_hours: z.int().positive().optional(),
};
const intervals = {
	current: names.optional(),
	hourly: names.optional(),
	daily: names.optional(),
};
function validWindow(a: {
	start_date?: string;
	end_date?: string;
	forecast_days?: number;
	past_days?: number;
	forecast_hours?: number;
	past_hours?: number;
}) {
	if (!a.start_date && !a.end_date) return true;
	return (
		!!a.start_date &&
		!!a.end_date &&
		a.start_date <= a.end_date &&
		a.forecast_days === undefined &&
		a.past_days === undefined &&
		a.forecast_hours === undefined &&
		a.past_hours === undefined
	);
}
const forecast = z
	.strictObject({
		...windows(16),
		...hours,
		...units,
		...intervals,
		minutely_15: names.optional(),
		models: names.optional(),
		elevation: num.optional(),
	})
	.refine(validWindow)
	.refine((v) => !!(v.current || v.hourly || v.daily || v.minutely_15));
const archive = z
	.strictObject({
		...options,
		...range,
		...units,
		hourly: names.optional(),
		daily: names.optional(),
		models: names.optional(),
		elevation: num.optional(),
	})
	.refine(validWindow)
	.refine((v) => !!(v.hourly || v.daily));
const air = z
	.strictObject({
		...windows(7),
		...hours,
		current: names.optional(),
		hourly: names.optional(),
		domains: z.enum(['auto', 'cams_europe', 'cams_global']).optional(),
	})
	.refine(validWindow)
	.refine((v) => !!(v.current || v.hourly));
const marine = z
	.strictObject({
		...windows(8),
		...hours,
		...intervals,
		length_unit: z.enum(['metric', 'imperial']).optional(),
	})
	.refine(validWindow)
	.refine((v) => !!(v.current || v.hourly || v.daily));
const flood = z
	.strictObject({
		...windows(210),
		daily: names,
		ensemble: z.boolean().optional(),
	})
	.refine(validWindow);
const ensemble = z
	.strictObject({
		...windows(35),
		...units,
		hourly: names,
		models: names,
		elevation: num.optional(),
	})
	.refine(validWindow);
const climate = z
	.strictObject({
		...point,
		...range,
		...units,
		timeformat,
		daily: names,
		models: names,
		disable_bias_correction: z.boolean().optional(),
	})
	.refine(validWindow);

const stamp = z.union([text, num]);
const series = z
	.object({ time: z.array(stamp) })
	.catchall(z.array(stamp.nullable()))
	.refine((group) =>
		Object.values(group).every((column) => column.length === group.time.length),
	);
const current = z
	.object({ time: stamp, interval: num.optional() })
	.catchall(stamp.nullable());
const unitMap = z.record(text, text);
const model = z.looseObject({
	...point,
	generationtime_ms: num.optional(),
	utc_offset_seconds: num.optional(),
	timezone: text.optional(),
	timezone_abbreviation: text.optional(),
	elevation: num.nullish(),
});
const periods = {
	hourly: series.optional(),
	hourly_units: unitMap.optional(),
	daily: series.optional(),
	daily_units: unitMap.optional(),
};
const now = { current: current.optional(), current_units: unitMap.optional() };
const conditions = model
	.extend({
		...periods,
		...now,
		minutely_15: series.optional(),
		minutely_15_units: unitMap.optional(),
	})
	.refine((v) => !!(v.current || v.hourly || v.daily || v.minutely_15));
const history = model.extend(periods).refine((v) => !!(v.hourly || v.daily));
const marineData = model
	.extend({ ...periods, ...now })
	.refine((v) => !!(v.current || v.hourly || v.daily));
const airData = model
	.extend({
		...now,
		hourly: series.optional(),
		hourly_units: unitMap.optional(),
	})
	.refine((v) => !!(v.current || v.hourly));
const hourlyData = model.extend({
	hourly: series,
	hourly_units: unitMap.optional(),
});
const dailyData = model.extend({
	daily: series,
	daily_units: unitMap.optional(),
});

export const OpenMeteoEndpointInputSchemas = {
	'weather.forecast': forecast,
	'weather.historical': archive,
	'airQuality.forecast': air,
	'marine.forecast': marine,
	'floods.discharge': flood,
	'weather.ensemble': ensemble,
	'climate.projections': climate,
	'places.search': search,
	'places.get': z.strictObject({ id: z.int().positive(), language }),
	'elevation.get': elevation,
} as const;
export const OpenMeteoEndpointOutputSchemas = {
	'weather.forecast': conditions,
	'weather.historical': history,
	'airQuality.forecast': airData,
	'marine.forecast': marineData,
	'floods.discharge': dailyData,
	'weather.ensemble': hourlyData,
	'climate.projections': dailyData,
	'places.search': places,
	'places.get': place,
	'elevation.get': heights,
} as const satisfies Record<
	keyof typeof OpenMeteoEndpointInputSchemas,
	z.ZodType
>;
export type OpenMeteoOperation = keyof typeof OpenMeteoEndpointInputSchemas;
export type OpenMeteoEndpointInputs = {
	[K in OpenMeteoOperation]: z.input<(typeof OpenMeteoEndpointInputSchemas)[K]>;
};
export type OpenMeteoEndpointOutputs = {
	[K in OpenMeteoOperation]: z.output<
		(typeof OpenMeteoEndpointOutputSchemas)[K]
	>;
};
