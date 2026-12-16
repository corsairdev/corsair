import { createCorsair } from 'corsair/core';
import { weatherstack } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [weatherstack({ key })] }).weatherstack
	.api;

it('weather.current sends the documented GET request', async () => {
	const fixture = {
		location: { name: 'London', lat: '51.52', lon: '-0.11' },
		current: {
			temperature: 7,
			weather_code: 113,
			weather_descriptions: ['Clear'],
			is_day: 'yes',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.weather.current({ query: 'London', units: 'm' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherstack.com/current',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'London',
		units: 'm',
	});
	expect(init?.body).toBeUndefined();
});
it('weather.current rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.weather.current({ query: 'London', units: 'm' }),
	).rejects.toThrow(/response/);
});

it('locations.search sends the documented GET request', async () => {
	const fixture = { results: [{ name: 'London', lat: '51.52', lon: '-0.11' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.locations.search({ query: 'Lond', results: 5, major: 1 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherstack.com/autocomplete',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'Lond',
		results: '5',
		major: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('locations.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.locations.search({ query: 'Lond', results: 5, major: 1 }),
	).rejects.toThrow(/response/);
});

it('weather.forecast sends the documented GET request', async () => {
	const fixture = {
		location: { name: 'London', lat: '51.52', lon: '-0.11' },
		current: {
			temperature: 7,
			weather_code: 113,
			weather_descriptions: ['Clear'],
			is_day: 'yes',
		},
		forecast: {
			'2025-01-01': {
				date: '2025-01-01',
				maxtemp: 8,
				mintemp: 1,
				hourly: [{ time: '0', temperature: 1 }],
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.weather.forecast({
			query: 'London',
			forecast_days: 1,
			hourly: 1,
			interval: 3,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherstack.com/forecast',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'London',
		forecast_days: '1',
		hourly: '1',
		interval: '3',
	});
	expect(init?.body).toBeUndefined();
});
it('weather.forecast rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.weather.forecast({
			query: 'London',
			forecast_days: 1,
			hourly: 1,
			interval: 3,
		}),
	).rejects.toThrow(/response/);
});

it('weather.historical sends the documented GET request', async () => {
	const fixture = {
		location: { name: 'London', lat: '51.52', lon: '-0.11' },
		historical: {
			'2025-01-01': {
				date: '2025-01-01',
				maxtemp: 8,
				mintemp: 1,
				hourly: [{ time: '0', temperature: 1 }],
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.weather.historical({
			query: 'London',
			historical_date: '2025-01-01',
			hourly: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherstack.com/historical',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'London',
		historical_date: '2025-01-01',
		hourly: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('weather.historical rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.weather.historical({
			query: 'London',
			historical_date: '2025-01-01',
			hourly: 1,
		}),
	).rejects.toThrow(/response/);
});

it('weather.historyRange sends the documented GET request', async () => {
	const fixture = {
		location: { name: 'London', lat: '51.52', lon: '-0.11' },
		historical: {
			'2025-01-01': {
				date: '2025-01-01',
				maxtemp: 8,
				mintemp: 1,
				hourly: [{ time: '0', temperature: 1 }],
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.weather.historyRange({
			query: 'London',
			historical_date_start: '2025-01-01',
			historical_date_end: '2025-01-01',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherstack.com/historical',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'London',
		historical_date_start: '2025-01-01',
		historical_date_end: '2025-01-01',
	});
	expect(init?.body).toBeUndefined();
});
it('weather.historyRange rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.weather.historyRange({
			query: 'London',
			historical_date_start: '2025-01-01',
			historical_date_end: '2025-01-01',
		}),
	).rejects.toThrow(/response/);
});

it('marine.forecast sends the documented GET request', async () => {
	const fixture = {
		forecast: [
			{
				date: '2025-01-01',
				tides: [
					{ tideTime: '05:00 AM', tideHeight_mt: '3.2', tide_type: 'HIGH' },
				],
				hourly: [{ time: '0', water_temp: 8 }],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.marine.forecast({
			latitude: 50.4,
			longitude: -1.3,
			tide: 'yes',
			hourly: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.weatherstack.com/marine');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		latitude: '50.4',
		longitude: '-1.3',
		tide: 'yes',
		hourly: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('marine.forecast rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.marine.forecast({
			latitude: 50.4,
			longitude: -1.3,
			tide: 'yes',
			hourly: 1,
		}),
	).rejects.toThrow(/response/);
});

it('marine.history sends the documented GET request', async () => {
	const fixture = {
		historical: {
			'2025-01-01': {
				date: '2025-01-01',
				tides: [
					{ tideTime: '05:00 AM', tideHeight_mt: '3.2', tide_type: 'HIGH' },
				],
				hourly: [{ time: '0', water_temp: 8 }],
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.marine.history({
			latitude: 50.4,
			longitude: -1.3,
			historical_date_start: '2025-01-01',
			historical_date_end: '2025-01-01',
			tide: 'yes',
			hourly: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherstack.com/past-marine',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		latitude: '50.4',
		longitude: '-1.3',
		historical_date_start: '2025-01-01',
		historical_date_end: '2025-01-01',
		tide: 'yes',
		hourly: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('marine.history rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.marine.history({
			latitude: 50.4,
			longitude: -1.3,
			historical_date_start: '2025-01-01',
			historical_date_end: '2025-01-01',
			tide: 'yes',
			hourly: 1,
		}),
	).rejects.toThrow(/response/);
});
