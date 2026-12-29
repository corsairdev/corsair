import { createCorsair } from 'corsair/core';
import { coinlayer } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [coinlayer({ key })] }).coinlayer.api;

it('rates.live sends the documented GET request', async () => {
	const fixture = {
		success: true,
		target: 'USD',
		timestamp: 1525132744,
		rates: { BTC: 6903.11 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.rates.live({ symbols: 'BTC', target: 'USD' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.coinlayer.com/live');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		symbols: 'BTC',
		target: 'USD',
	});
	expect(init?.body).toBeUndefined();
});
it('rates.live rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rates.live({ symbols: 'BTC', target: 'USD' }),
	).rejects.toThrow(/response/);
});

it('rates.historical sends the documented GET request', async () => {
	const fixture = {
		success: true,
		target: 'USD',
		timestamp: 1525132744,
		rates: { BTC: 6903.11 },
		historical: true,
		date: '2018-04-30',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.historical({ date: '2018-04-30', symbols: 'BTC' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.coinlayer.com/2018-04-30',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ symbols: 'BTC' });
	expect(init?.body).toBeUndefined();
});
it('rates.historical rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rates.historical({ date: '2018-04-30', symbols: 'BTC' }),
	).rejects.toThrow(/response/);
});

it('currencies.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		crypto: { '611': { name: 'SixEleven', symbol: '611', max_supply: 611000 } },
		fiat: { USD: 'United States Dollar' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.currencies.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.coinlayer.com/list');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('currencies.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.currencies.list({})).rejects.toThrow(/response/);
});

it('rates.convert sends the documented GET request', async () => {
	const fixture = {
		success: true,
		query: { from: 'BTC', to: 'USD', amount: 2 },
		info: { timestamp: 1525132744, rate: 6903.11 },
		result: 13806.22,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.convert({ from: 'BTC', to: 'USD', amount: 2 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.coinlayer.com/convert');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		from: 'BTC',
		to: 'USD',
		amount: '2',
	});
	expect(init?.body).toBeUndefined();
});
it('rates.convert rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rates.convert({ from: 'BTC', to: 'USD', amount: 2 }),
	).rejects.toThrow(/response/);
});

it('rates.timeframe sends the documented GET request', async () => {
	const fixture = {
		start_date: '2018-04-29',
		end_date: '2018-04-30',
		success: true,
		target: 'USD',
		timeframe: true,
		rates: { '2018-04-29': { BTC: 7100 }, '2018-04-30': { BTC: 6903.11 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.timeframe({
			start_date: '2018-04-29',
			end_date: '2018-04-30',
			symbols: 'BTC',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.coinlayer.com/timeframe');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		start_date: '2018-04-29',
		end_date: '2018-04-30',
		symbols: 'BTC',
	});
	expect(init?.body).toBeUndefined();
});
it('rates.timeframe rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rates.timeframe({
			start_date: '2018-04-29',
			end_date: '2018-04-30',
			symbols: 'BTC',
		}),
	).rejects.toThrow(/response/);
});

it('rates.change sends the documented GET request', async () => {
	const fixture = {
		start_date: '2018-04-29',
		end_date: '2018-04-30',
		success: true,
		target: 'USD',
		change: true,
		rates: {
			BTC: {
				start_rate: 7100,
				end_rate: 6903.11,
				change: -196.89,
				change_pct: -2.77,
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.change({
			start_date: '2018-04-29',
			end_date: '2018-04-30',
			symbols: 'BTC',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.coinlayer.com/change');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		start_date: '2018-04-29',
		end_date: '2018-04-30',
		symbols: 'BTC',
	});
	expect(init?.body).toBeUndefined();
});
it('rates.change rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rates.change({
			start_date: '2018-04-29',
			end_date: '2018-04-30',
			symbols: 'BTC',
		}),
	).rejects.toThrow(/response/);
});
