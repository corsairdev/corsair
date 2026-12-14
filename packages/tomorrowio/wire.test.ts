import { createCorsair } from 'corsair/core';
import { tomorrowio } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [tomorrowio({ key })] }).tomorrowio.api;

it('weather.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			time: '2023-01-25T10:00:00Z',
			values: { cloudBase: null, temperature: 5.13, humidity: 85 },
		},
		location: { lat: 30.2711, lon: -97.7437, name: 'Austin' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.weather.get({ location: 'Austin', units: 'metric' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.tomorrow.io/v4/weather/realtime',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('apikey')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		location: 'Austin',
		units: 'metric',
	});
	expect(init?.body).toBeUndefined();
});

it('weather.getForecast sends the documented GET request', async () => {
	const fixture = {
		location: { lat: 30.2711, lon: -97.7437, name: 'Austin' },
		timelines: {
			daily: [
				{ time: '2025-02-09T08:00:00Z', values: { temperatureMax: 11.5 } },
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.weather.getForecast({
			location: '42.3478,-71.0466',
			timesteps: '1d',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.tomorrow.io/v4/weather/forecast',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('apikey')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		location: '42.3478,-71.0466',
		timesteps: '1d',
	});
	expect(init?.body).toBeUndefined();
});

it('weather.getRecentHistory sends the documented GET request', async () => {
	const fixture = {
		location: { lat: 30.2711, lon: -97.7437, name: 'Austin' },
		timelines: {
			hourly: [
				{
					time: '2023-01-25T10:00:00Z',
					values: { cloudBase: null, temperature: 5.13, humidity: 85 },
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.weather.getRecentHistory({
			location: 'Austin',
			timesteps: '1h',
			units: 'imperial',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.tomorrow.io/v4/weather/history/recent',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('apikey')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		location: 'Austin',
		timesteps: '1h',
		units: 'imperial',
	});
	expect(init?.body).toBeUndefined();
});

it('timelines.retrieve sends the documented POST request', async () => {
	const fixture = {
		data: {
			timelines: [
				{
					timestep: '1h',
					startTime: '2023-01-25T10:00:00Z',
					endTime: '2023-01-25T16:00:00Z',
					intervals: [
						{
							startTime: '2023-01-25T10:00:00Z',
							values: { temperature: 5.13 },
						},
					],
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.timelines.retrieve({
			location: '42.3478, -71.0466',
			fields: ['temperature'],
			timesteps: ['1h'],
			startTime: 'now',
			endTime: 'nowPlus6h',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.tomorrow.io/v4/timelines',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('apikey')).toBe(key);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		location: '42.3478, -71.0466',
		fields: ['temperature'],
		timesteps: ['1h'],
		startTime: 'now',
		endTime: 'nowPlus6h',
	});
});

it('requests a current timeline for selected fields without a time window', async () => {
	const wire = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			data: {
				timelines: [
					{
						timestep: 'current',
						startTime: '2026-12-13T04:00:00Z',
						endTime: '2026-12-13T04:00:00Z',
						intervals: [
							{ startTime: '2026-12-13T04:00:00Z', values: { humidity: 85 } },
						],
					},
				],
			},
		}),
	);
	const result = await api.timelines.retrieve({
		location: '42.3478, -71.0466',
		fields: ['humidity'],
		timesteps: ['current'],
	});
	expect(result.data.timelines[0]?.timestep).toBe('current');
	expect(wire).toHaveBeenCalledTimes(1);
	expect(JSON.parse(String(wire.mock.calls[0]?.[1]?.body))).toEqual({
		location: '42.3478, -71.0466',
		fields: ['humidity'],
		timesteps: ['current'],
	});
});
