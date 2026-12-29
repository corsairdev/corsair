import { createCorsair } from 'corsair/core';
import { currencylayer } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [currencylayer({ key })] }).currencylayer
	.api;

it('rates.live sends the documented GET request', async () => {
	const fixture = {
		success: true,
		source: 'USD',
		timestamp: 1735689600,
		quotes: { USDEUR: 0.96 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.rates.live({ currencies: 'EUR' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.currencylayer.com/live');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ currencies: 'EUR' });
	expect(init?.body).toBeUndefined();
});
it('rates.live rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.rates.live({ currencies: 'EUR' })).rejects.toThrow(
		/response/,
	);
});

it('rates.historical sends the documented GET request', async () => {
	const fixture = {
		success: true,
		source: 'USD',
		timestamp: 1735689600,
		quotes: { USDEUR: 0.96 },
		historical: true,
		date: '2025-01-01',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.historical({
			date: '2025-01-01',
			source: 'USD',
			currencies: 'EUR',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.currencylayer.com/historical',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		date: '2025-01-01',
		source: 'USD',
		currencies: 'EUR',
	});
	expect(init?.body).toBeUndefined();
});
it('rates.historical rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rates.historical({
			date: '2025-01-01',
			source: 'USD',
			currencies: 'EUR',
		}),
	).rejects.toThrow(/response/);
});

it('rates.timeframe sends the documented GET request', async () => {
	const fixture = {
		start_date: '2025-01-01',
		end_date: '2025-01-02',
		success: true,
		timeframe: true,
		source: 'USD',
		quotes: { '2025-01-01': { USDEUR: 0.96 }, '2025-01-02': { USDEUR: 0.95 } },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.timeframe({
			start_date: '2025-01-01',
			end_date: '2025-01-02',
			currencies: 'EUR',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.currencylayer.com/timeframe',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		start_date: '2025-01-01',
		end_date: '2025-01-02',
		currencies: 'EUR',
	});
	expect(init?.body).toBeUndefined();
});
it('rates.timeframe rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rates.timeframe({
			start_date: '2025-01-01',
			end_date: '2025-01-02',
			currencies: 'EUR',
		}),
	).rejects.toThrow(/response/);
});

it('rates.change sends the documented GET request', async () => {
	const fixture = {
		start_date: '2025-01-01',
		end_date: '2025-01-02',
		success: true,
		change: true,
		source: 'USD',
		quotes: {
			USDEUR: {
				start_rate: 0.96,
				end_rate: 0.95,
				change: -0.01,
				change_pct: -1.04,
			},
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.change({
			start_date: '2025-01-01',
			end_date: '2025-01-02',
			currencies: 'EUR',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.currencylayer.com/change',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		start_date: '2025-01-01',
		end_date: '2025-01-02',
		currencies: 'EUR',
	});
	expect(init?.body).toBeUndefined();
});
it('rates.change rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rates.change({
			start_date: '2025-01-01',
			end_date: '2025-01-02',
			currencies: 'EUR',
		}),
	).rejects.toThrow(/response/);
});

it('rates.convert sends the documented GET request', async () => {
	const fixture = {
		success: true,
		query: { from: 'USD', to: 'EUR', amount: 10 },
		info: { timestamp: 1735689600, quote: 0.96 },
		result: 9.6,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rates.convert({
			from: 'USD',
			to: 'EUR',
			amount: 10,
			date: '2025-01-01',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.currencylayer.com/convert',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		from: 'USD',
		to: 'EUR',
		amount: '10',
		date: '2025-01-01',
	});
	expect(init?.body).toBeUndefined();
});
it('rates.convert rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rates.convert({
			from: 'USD',
			to: 'EUR',
			amount: 10,
			date: '2025-01-01',
		}),
	).rejects.toThrow(/response/);
});
