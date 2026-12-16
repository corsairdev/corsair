import { createCorsair } from 'corsair/core';
import { positionstack } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [positionstack({ key })] }).positionstack
	.api;

it('geocoding.forward sends the documented GET request', async () => {
	const fixture = {
		data: {
			results: [
				{
					latitude: 51.5,
					longitude: -0.12,
					name: 'London',
					region: null,
					timezone_module: { name: 'Europe/London', offset_sec: 0 },
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.geocoding.forward({
			query: 'London',
			country: 'GB',
			limit: 1,
			timezone_module: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.positionstack.com/v1/forward',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: 'London',
		country: 'GB',
		limit: '1',
		timezone_module: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('geocoding.forward rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.geocoding.forward({
			query: 'London',
			country: 'GB',
			limit: 1,
			timezone_module: 1,
		}),
	).rejects.toThrow(/response/);
});

it('geocoding.forwardBatch sends the documented POST request', async () => {
	const fixture = {
		data: [
			{
				results: [
					{ latitude: 51.5, longitude: -0.12, name: 'London', region: null },
				],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.geocoding.forwardBatch({
			batch: [{ query: 'London', country: 'GB', limit: 1 }],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.positionstack.com/v1/forward',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		batch: [{ query: 'London', country: 'GB', limit: 1 }],
	});
});
it('geocoding.forwardBatch rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.geocoding.forwardBatch({
			batch: [{ query: 'London', country: 'GB', limit: 1 }],
		}),
	).rejects.toThrow(/response/);
});

it('geocoding.reverse sends the documented GET request', async () => {
	const fixture = {
		data: {
			results: [
				{
					latitude: 51.5,
					longitude: -0.12,
					name: 'London',
					region: null,
					timezone_module: { name: 'Europe/London', offset_sec: 0 },
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.geocoding.reverse({
			query: '51.5,-0.12',
			limit: 1,
			timezone_module: 1,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.positionstack.com/v1/reverse',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		query: '51.5,-0.12',
		limit: '1',
		timezone_module: '1',
	});
	expect(init?.body).toBeUndefined();
});
it('geocoding.reverse rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.geocoding.reverse({
			query: '51.5,-0.12',
			limit: 1,
			timezone_module: 1,
		}),
	).rejects.toThrow(/response/);
});

it('geocoding.reverseBatch sends the documented POST request', async () => {
	const fixture = {
		data: [
			{
				results: [
					{ latitude: 51.5, longitude: -0.12, name: 'London', region: null },
				],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.geocoding.reverseBatch({
			batch: [{ query: '51.5,-0.12', limit: 1 }],
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.positionstack.com/v1/reverse',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('access_key')).toEqual([key]);
	url.searchParams.delete('access_key');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		batch: [{ query: '51.5,-0.12', limit: 1 }],
	});
});
it('geocoding.reverseBatch rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.geocoding.reverseBatch({ batch: [{ query: '51.5,-0.12', limit: 1 }] }),
	).rejects.toThrow(/response/);
});
