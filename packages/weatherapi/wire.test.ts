import { createCorsair } from 'corsair/core';
import { weatherapi } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [weatherapi({ key })] }).weatherapi.api;

it('current.get sends the documented GET request', async () => {
	const fixture = {
		location: {
			name: 'London',
			lat: 51.52,
			lon: -0.11,
			country: 'United Kingdom',
		},
		current: { temp_c: 12.3, humidity: 76 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.current.get({ q: 'London', aqi: 'no' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherapi.com/v1/current.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: 'London',
		aqi: 'no',
	});
	expect(init?.body).toBeUndefined();
});

it('locations.list sends the documented GET request', async () => {
	const fixture = [
		{
			name: 'London',
			lat: 51.52,
			lon: -0.11,
			country: 'United Kingdom',
			id: 2801268,
		},
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.locations.list({ q: 'London' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherapi.com/v1/search.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ q: 'London' });
	expect(init?.body).toBeUndefined();
});

it('forecast.get sends the documented GET request', async () => {
	const fixture = {
		location: {
			name: 'London',
			lat: 51.52,
			lon: -0.11,
			country: 'United Kingdom',
		},
		forecast: {
			forecastday: [{ date: '2026-01-01', day: { maxtemp_c: 9.2 } }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.forecast.get({ q: 'London', days: 3, alerts: 'yes' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherapi.com/v1/forecast.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: 'London',
		days: '3',
		alerts: 'yes',
	});
	expect(init?.body).toBeUndefined();
});

it('history.get sends the documented GET request', async () => {
	const fixture = {
		location: {
			name: 'London',
			lat: 51.52,
			lon: -0.11,
			country: 'United Kingdom',
		},
		forecast: {
			forecastday: [{ date: '2026-01-01', day: { maxtemp_c: 9.2 } }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.history.get({ q: 'London', dt: '2026-01-01', hour: 0 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherapi.com/v1/history.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: 'London',
		dt: '2026-01-01',
		hour: '0',
	});
	expect(init?.body).toBeUndefined();
});

it('future.get sends the documented GET request', async () => {
	const fixture = {
		location: {
			name: 'London',
			lat: 51.52,
			lon: -0.11,
			country: 'United Kingdom',
		},
		forecast: {
			forecastday: [{ date: '2026-01-01', day: { maxtemp_c: 9.2 } }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.future.get({ q: 'London', dt: '2027-03-01' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherapi.com/v1/future.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: 'London',
		dt: '2027-03-01',
	});
	expect(init?.body).toBeUndefined();
});

it('marine.get sends the documented GET request', async () => {
	const fixture = {
		location: {
			name: 'London',
			lat: 51.52,
			lon: -0.11,
			country: 'United Kingdom',
		},
		forecast: {
			forecastday: [{ date: '2026-01-01', day: { maxtemp_c: 9.2 } }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.marine.get({ q: '50.1,-5.2', days: 2, tides: 'yes' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherapi.com/v1/marine.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: '50.1,-5.2',
		days: '2',
		tides: 'yes',
	});
	expect(init?.body).toBeUndefined();
});

it('astronomy.get sends the documented GET request', async () => {
	const fixture = {
		location: {
			name: 'London',
			lat: 51.52,
			lon: -0.11,
			country: 'United Kingdom',
		},
		astronomy: { astro: { sunrise: '08:06 AM', sunset: '04:02 PM' } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.astronomy.get({ q: 'London', dt: '2026-01-01' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherapi.com/v1/astronomy.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		q: 'London',
		dt: '2026-01-01',
	});
	expect(init?.body).toBeUndefined();
});

it('timezone.get sends the documented GET request', async () => {
	const fixture = {
		location: {
			name: 'London',
			lat: 51.52,
			lon: -0.11,
			country: 'United Kingdom',
			tz_id: 'Europe/London',
			localtime: '2026-01-01 12:30',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.timezone.get({ q: 'London' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherapi.com/v1/timezone.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ q: 'London' });
	expect(init?.body).toBeUndefined();
});

it('alerts.list sends the documented GET request', async () => {
	const fixture = {
		location: {
			name: 'London',
			lat: 51.52,
			lon: -0.11,
			country: 'United Kingdom',
		},
		alerts: { alert: [] },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.alerts.list({ q: 'London' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.weatherapi.com/v1/alerts.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ q: 'London' });
	expect(init?.body).toBeUndefined();
});
