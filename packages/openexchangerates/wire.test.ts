import { createCorsair } from 'corsair/core';
import { openexchangerates } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [openexchangerates({ key })] })
	.openexchangerates.api;

it('rates.getLatest sends the documented GET request', async () => {
	const fixture = {
		base: 'USD',
		timestamp: 1449885661,
		rates: { EUR: 0.91, GBP: 0.66 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.rates.getLatest({ symbols: 'EUR,GBP' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://openexchangerates.org/api/latest.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('app_id')).toEqual([key]);
	url.searchParams.delete('app_id');
	expect(Object.fromEntries(url.searchParams)).toEqual({ symbols: 'EUR,GBP' });
	expect(init?.body).toBeUndefined();
});

it('rates.getHistorical sends the documented GET request', async () => {
	const fixture = {
		base: 'USD',
		timestamp: 1449885661,
		rates: { EUR: 0.91, GBP: 0.66 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.getHistorical({
			date: '2015-12-11',
			base: 'USD',
			symbols: 'EUR,GBP',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://openexchangerates.org/api/historical/2015-12-11.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('app_id')).toEqual([key]);
	url.searchParams.delete('app_id');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		base: 'USD',
		symbols: 'EUR,GBP',
	});
	expect(init?.body).toBeUndefined();
});

it('rates.getSeries sends the documented GET request', async () => {
	const fixture = {
		start_date: '2012-01-01',
		end_date: '2012-01-02',
		base: 'USD',
		rates: { '2012-01-01': { EUR: 0.77 }, '2012-01-02': { EUR: 0.78 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.getSeries({
			start: '2012-01-01',
			end: '2012-01-02',
			symbols: 'EUR',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://openexchangerates.org/api/time-series.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('app_id')).toEqual([key]);
	url.searchParams.delete('app_id');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		start: '2012-01-01',
		end: '2012-01-02',
		symbols: 'EUR',
	});
	expect(init?.body).toBeUndefined();
});

it('currencies.list sends the documented GET request', async () => {
	const fixture = {
		USD: 'United States Dollar',
		GBP: 'British Pound Sterling',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.currencies.list({ show_inactive: false })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://openexchangerates.org/api/currencies.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('app_id')).toEqual([key]);
	url.searchParams.delete('app_id');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		show_inactive: 'false',
	});
	expect(init?.body).toBeUndefined();
});

it('rates.convert sends the documented GET request', async () => {
	const fixture = {
		request: { amount: 19999.95, from: 'GBP', to: 'EUR' },
		meta: { timestamp: 1449885661, rate: 1.383702 },
		response: 27673.975864,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.convert({ value: 19999.95, from: 'GBP', to: 'EUR' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://openexchangerates.org/api/convert/19999.95/GBP/EUR',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('app_id')).toEqual([key]);
	url.searchParams.delete('app_id');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});

it('account.getUsage sends the documented GET request', async () => {
	const fixture = {
		status: 200,
		data: {
			status: 'active',
			plan: { name: 'Enterprise' },
			usage: {
				requests: 54524,
				requests_quota: 100000,
				requests_remaining: 45476,
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.getUsage({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://openexchangerates.org/api/usage.json',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('app_id')).toEqual([key]);
	url.searchParams.delete('app_id');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
