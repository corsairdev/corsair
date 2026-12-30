// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { AuthMissingError, createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { OpenMeteoOperation } from './index';
import { openmeteo, openmeteoEndpointSchemas } from './index';

const plugin = openmeteo({ key: 'fixture-only' });
const {
	openmeteo: { api },
} = createCorsair({ plugins: [plugin] });

// Geocoding and elevation examples from the provider's API documentation.
const berlin = {
	id: 2950159,
	name: 'Berlin',
	latitude: 52.52437,
	longitude: 13.41053,
	elevation: 74,
	feature_code: 'PPLC',
	country_code: 'DE',
	admin1_id: 2950157,
	admin2_id: 0,
	admin3_id: 6547383,
	admin4_id: 6547539,
	timezone: 'Europe/Berlin',
	population: 3426354,
	postcodes: ['10967', '13347'],
	country_id: 2921044,
	country: 'Deutschland',
	admin1: 'Berlin',
	admin2: '',
	admin3: 'Berlin, Stadt',
	admin4: 'Berlin',
};
const base = {
	latitude: 52.52,
	longitude: 13.419998,
	generationtime_ms: 0.13,
	utc_offset_seconds: 0,
	timezone: 'GMT',
	timezone_abbreviation: 'GMT',
	elevation: 38,
};
const forecast = {
	...base,
	current_units: {
		time: 'iso8601',
		temperature_2m: '°C',
		wind_speed_10m: 'km/h',
	},
	current: {
		time: '2024-06-01T00:00',
		interval: 900,
		temperature_2m: 14.2,
		wind_speed_10m: 2.4,
	},
};
const hours = ['2024-06-01T00:00', '2024-06-01T01:00'];
const days = ['2024-06-01', '2024-06-02'];
const archive = {
	...base,
	daily: { time: days, temperature_2m_max: [24.2, 25.7] },
};
const air = {
	...base,
	hourly: { time: hours, pm10: [2.3, null], pm2_5: [1.9, 2.4] },
};
const marine = {
	...base,
	latitude: 54.5,
	longitude: 10.9,
	hourly: { time: hours, wave_height: [0.2, 0.3] },
};
const flood = {
	...base,
	latitude: 48.85,
	longitude: 2.35,
	daily: { time: days, river_discharge: [98.3, 92.6] },
};
const ensemble = {
	...base,
	hourly: {
		time: hours,
		temperature_2m: [12, 14],
		temperature_2m_member01: [13, 13.2],
	},
};
const climate = {
	...base,
	daily: {
		time: ['2040-01-01', '2040-01-02'],
		temperature_2m_mean: [6.1, 4.7],
	},
};

const cases: {
	id: OpenMeteoOperation;
	args: object;
	path: string;
	reply: object | string | null;
	result: unknown;
}[] = [
	{
		id: 'weather.forecast',
		args: {
			latitude: 52.52,
			longitude: 13.41,
			forecast_days: 1,
			current: ['temperature_2m', 'wind_speed_10m'],
		},
		path: 'customer-api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&forecast_days=1&current=temperature_2m%2Cwind_speed_10m&apikey=fixture-only',
		reply: forecast,
		result: forecast,
	},
	{
		id: 'weather.historical',
		args: {
			latitude: 52.52,
			longitude: 13.41,
			start_date: '2024-06-01',
			end_date: '2024-06-02',
			daily: ['temperature_2m_max'],
		},
		path: 'customer-archive-api.open-meteo.com/v1/archive?latitude=52.52&longitude=13.41&start_date=2024-06-01&end_date=2024-06-02&daily=temperature_2m_max&apikey=fixture-only',
		reply: archive,
		result: archive,
	},
	{
		id: 'airQuality.forecast',
		args: {
			latitude: 52.52,
			longitude: 13.41,
			forecast_days: 1,
			hourly: ['pm10', 'pm2_5'],
		},
		path: 'customer-air-quality-api.open-meteo.com/v1/air-quality?latitude=52.52&longitude=13.41&forecast_days=1&hourly=pm10%2Cpm2_5&apikey=fixture-only',
		reply: air,
		result: air,
	},
	{
		id: 'marine.forecast',
		args: {
			latitude: 54.5,
			longitude: 10.9,
			forecast_days: 1,
			hourly: ['wave_height'],
		},
		path: 'customer-marine-api.open-meteo.com/v1/marine?latitude=54.5&longitude=10.9&forecast_days=1&hourly=wave_height&apikey=fixture-only',
		reply: marine,
		result: marine,
	},
	{
		id: 'floods.discharge',
		args: {
			latitude: 48.85,
			longitude: 2.35,
			forecast_days: 2,
			daily: ['river_discharge'],
		},
		path: 'customer-flood-api.open-meteo.com/v1/flood?latitude=48.85&longitude=2.35&forecast_days=2&daily=river_discharge&apikey=fixture-only',
		reply: flood,
		result: flood,
	},
	{
		id: 'weather.ensemble',
		args: {
			latitude: 52.52,
			longitude: 13.41,
			forecast_days: 1,
			hourly: ['temperature_2m'],
			models: ['icon_seamless'],
		},
		path: 'customer-ensemble-api.open-meteo.com/v1/ensemble?latitude=52.52&longitude=13.41&forecast_days=1&hourly=temperature_2m&models=icon_seamless&apikey=fixture-only',
		reply: ensemble,
		result: ensemble,
	},
	{
		id: 'climate.projections',
		args: {
			latitude: 52.52,
			longitude: 13.41,
			start_date: '2040-01-01',
			end_date: '2040-01-02',
			daily: ['temperature_2m_mean'],
			models: ['CMCC_CM2_VHR4'],
		},
		path: 'customer-climate-api.open-meteo.com/v1/climate?latitude=52.52&longitude=13.41&start_date=2040-01-01&end_date=2040-01-02&daily=temperature_2m_mean&models=CMCC_CM2_VHR4&apikey=fixture-only',
		reply: climate,
		result: climate,
	},
	{
		id: 'places.search',
		args: { name: 'Berlin', count: 1, language: 'de', countryCode: 'DE' },
		path: 'customer-geocoding-api.open-meteo.com/v1/search?name=Berlin&count=1&language=de&countryCode=DE&apikey=fixture-only',
		reply: { results: [berlin] },
		result: { results: [berlin] },
	},
	{
		id: 'places.get',
		args: { id: 2950159 },
		path: 'customer-geocoding-api.open-meteo.com/v1/get?id=2950159&apikey=fixture-only',
		reply: berlin,
		result: berlin,
	},
	{
		id: 'elevation.get',
		args: { latitude: [52.52], longitude: [13.41] },
		path: 'customer-api.open-meteo.com/v1/elevation?latitude=52.52&longitude=13.41&apikey=fixture-only',
		reply: { elevation: [38] },
		result: { elevation: [38] },
	},
];
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function request(id: OpenMeteoOperation, input: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(input);
}
function mock() {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('Unexpected request'));
}
afterEach(() => jest.restoreAllMocks());

it('covers every operation and validates every documentation example', () => {
	const names = Object.keys(openmeteoEndpointSchemas).sort();
	expect(cases.map((c) => c.id).sort()).toEqual(names);
	expect(plugin.authConfig).toEqual({ api_key: {} });
	const docs = require('./plugin-docs.yaml') as {
		apiExamples: Record<OpenMeteoOperation, { args: object }>;
	};
	expect(Object.keys(docs.apiExamples).sort()).toEqual(names);
	for (const id of names as OpenMeteoOperation[])
		expect(
			openmeteoEndpointSchemas[id].input.safeParse(docs.apiExamples[id].args)
				.success,
		).toBe(true);
});
it.each(cases)(
	'$id sends a bounded read and validates the reply',
	async (c) => {
		const response =
			typeof c.reply === 'string' || c.reply === null
				? new Response(c.reply)
				: Response.json(c.reply);
		const fetcher = mock().mockResolvedValueOnce(response);
		await expect(request(c.id, c.args)).resolves.toEqual(c.result);
		expect(fetcher).toHaveBeenCalledTimes(1);
		const [url, init] = fetcher.mock.calls[0]!;
		expect(url).toBe('https://' + c.path);
		expect(init).toMatchObject({
			method: 'GET',
			credentials: 'omit',
			redirect: 'manual',
		});
		expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe('read');
	},
);
it.each(cases)('$id refuses invalid payloads', async (c) => {
	mock().mockResolvedValueOnce(Response.json({ error: 'private message' }));
	await expect(request(c.id, c.args)).rejects.toThrow();
});
it.each([
	['weather.forecast', { latitude: 1, longitude: 1 }],
	['weather.forecast', { latitude: 1, longitude: 1, current: ['../'] }],
	['weather.forecast', { latitude: 90.5, longitude: 1, current: ['x'] }],
	[
		'weather.forecast',
		{
			latitude: 1,
			longitude: 1,
			hourly: ['temperature_2m'],
			apikey: 'injected',
		},
	],
	[
		'weather.forecast',
		{ latitude: 1, longitude: 1, hourly: ['x'], start_date: '2024-02-30' },
	],
	[
		'weather.forecast',
		{ latitude: 1, longitude: 1, daily: ['x'], start_date: '2024-01-01' },
	],
	[
		'weather.forecast',
		{
			latitude: 1,
			longitude: 1,
			daily: ['x'],
			start_date: '2024-01-02',
			end_date: '2024-01-01',
		},
	],
	[
		'weather.forecast',
		{ latitude: 1, longitude: 1, daily: ['x'], forecast_days: 17 },
	],
	['places.search', { name: 'a' }],
	['places.search', { name: 'Berlin', count: 101 }],
	['elevation.get', { latitude: [12, 45], longitude: [6] }],
	[
		'weather.ensemble',
		{ latitude: 52, longitude: 3, hourly: ['temperature_2m'] },
	],
] as const)('rejects invalid %s inputs before transport', async (id, args) => {
	const fetcher = mock();
	await expect(request(id, args)).rejects.toThrow();
	expect(fetcher).not.toHaveBeenCalled();
});
it.each([302, 401, 404, 429, 503])(
	'preserves status %i and retry delay without leaking raw errors',
	async (status) => {
		const fetcher = mock().mockResolvedValueOnce(
			new Response('private message', {
				status,
				statusText: 'private',
				headers: { 'Retry-After': '4', location: 'https://example.org' },
			}),
		);
		const c = cases[0]!;
		const error = await request(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 4000 });
		expect(JSON.stringify(error) + String(error)).not.toMatch(
			/private|fixture-only|latitude|apikey|example.org/,
		);
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('hides network failures and rejects malformed or missing JSON', async () => {
	mock()
		.mockRejectedValueOnce(new Error('private'))
		.mockResolvedValueOnce(new Response('private'))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	const c = cases[0]!;
	await expect(request(c.id, c.args)).rejects.toThrow('Could not reach');
	await expect(request(c.id, c.args)).rejects.toThrow('Invalid JSON');
	await expect(request(c.id, c.args)).rejects.toThrow('Missing');
});
const build = plugin.keyBuilder!;
function resolveKey(
	tenantId: string,
	hasExplicitAccount?: boolean,
	saved?: string,
) {
	return build(
		{
			// The key builder only reads the credential getters below. The test omits the
			// account manager's persistence methods because it has no backing database.
			options: plugin.options,
			authType: 'api_key',
			tenantId,
			hasExplicitAccount,
			keys: { get_api_key: async () => saved },
		} as Parameters<typeof build>[0],
		'endpoint',
	);
}
it('isolates fallback credentials and prioritizes stored keys', async () => {
	await expect(resolveKey('default', false)).resolves.toBe('fixture-only');
	await expect(resolveKey('default', false, 'stored')).resolves.toBe('stored');
	await expect(resolveKey('other', true, 'stored')).resolves.toBe('stored');
	await expect(resolveKey('other', false)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default', true)).rejects.toBeInstanceOf(
		AuthMissingError,
	);
	await expect(resolveKey('default')).rejects.toBeInstanceOf(AuthMissingError);
	await expect(resolveKey('default', false, ' ')).rejects.toBeInstanceOf(
		AuthMissingError,
	);
});
it('never falls back to public servers without a key', async () => {
	const f = mock();
	const unconfigured = createCorsair({ plugins: [openmeteo()] });
	await expect(
		unconfigured.openmeteo.api.places.get({ id: 2950159 }),
	).rejects.toThrow();
	expect(f).not.toHaveBeenCalled();
});
it('escapes query input and handles omitted geocoder results', async () => {
	const f = mock().mockResolvedValueOnce(
		Response.json({ generationtime_ms: 0.1 }),
	);
	await expect(
		api.places.search({ name: 'Berlin&apikey=test' }),
	).resolves.toEqual({ generationtime_ms: 0.1 });
	expect(f.mock.calls[0]?.[0]).toBe(
		'https://customer-geocoding-api.open-meteo.com/v1/search?name=Berlin%26apikey%3Dtest&apikey=fixture-only',
	);
});
it('checks requested intervals, aligned time series and elevation counts', async () => {
	mock()
		.mockResolvedValueOnce(Response.json(archive))
		.mockResolvedValueOnce(
			Response.json({ ...base, hourly: { time: hours, temperature_2m: [2] } }),
		)
		.mockResolvedValueOnce(Response.json({ elevation: [38] }));
	const point = { latitude: 0, longitude: 0 };
	await expect(
		api.weather.forecast({ ...point, current: ['temperature_2m'] }),
	).rejects.toThrow('Missing');
	await expect(
		api.weather.forecast({ ...point, hourly: ['temperature_2m'] }),
	).rejects.toThrow('Unexpected');
	await expect(
		api.elevation.get({ latitude: [0, 1], longitude: [1, 2] }),
	).rejects.toThrow('Unexpected');
});

// Truncated to the first three timestamps of the published JSON examples.
const sample = {
	latitude: 52.52,
	longitude: 13.419,
	generationtime_ms: 2.2119,
	timezone: 'Europe/Berlin',
	timezone_abbreviation: 'CEST',
};
const hourlySample = { ...sample, elevation: 44.812, utc_offset_seconds: 0 };
const time = ['2022-07-01T00:00', '2022-07-01T01:00', '2022-07-01T02:00'];
const hourlyWeather = {
	...hourlySample,
	hourly: { time, temperature_2m: [13, 12.7, 12.7] },
	hourly_units: { temperature_2m: '°C' },
};
it.each([
	['weather.forecast', hourlyWeather],
	['weather.historical', hourlyWeather],
	[
		'airQuality.forecast',
		{
			...hourlySample,
			hourly: { time, pm10: [1, 1.7, 1.7] },
			hourly_units: { pm10: 'μg/m³' },
		},
	],
	[
		'marine.forecast',
		{
			...sample,
			utc_offset_seconds: 0,
			hourly: { time, wave_height: [1, 1.7, 1.7] },
			hourly_units: { wave_height: 'm' },
		},
	],
	[
		'floods.discharge',
		{
			latitude: 59.9,
			longitude: 10.75,
			generationtime_ms: 0.0627040863037109,
			utc_offset_seconds: 0,
			timezone: 'GMT',
			timezone_abbreviation: 'GMT',
			daily_units: { river_discharge: 'm³/s' },
			daily: {
				time: ['2025-03-03', '2025-03-04', '2025-03-05'],
				river_discharge: [8.04, 8.75, 8.93],
			},
		},
	],
	[
		'climate.projections',
		{
			...sample,
			daily: {
				time: ['2022-07-01', '2022-07-01', '2022-07-01'],
				temperature_2m_max: [13, 12.7, 12.7],
			},
			daily_units: { temperature_2m: '°C' },
		},
	],
] as const)('accepts the documented %s response', (id, example) => {
	expect(openmeteoEndpointSchemas[id].output.parse(example)).toEqual(example);
});
it('does not return a credential echoed on an otherwise valid response', async () => {
	mock().mockResolvedValueOnce(
		Response.json({ ...forecast, request: '?apikey=fixture-only' }),
	);
	await expect(request(cases[0]!.id, cases[0]!.args)).rejects.toThrow(
		'Unexpected Open-Meteo response',
	);
});

it('rejects an escaped key in a successful JSON response', async () => {
	const data = JSON.stringify({
		...forecast,
		timezone: 'fixture-only',
	}).replace('fixture-only', 'fixture\\u002donly');
	expect(data).not.toContain('fixture-only');
	mock().mockResolvedValueOnce(new Response(data));
	await expect(request(cases[0]!.id, cases[0]!.args)).rejects.toThrow(
		'Unexpected Open-Meteo response',
	);
});
