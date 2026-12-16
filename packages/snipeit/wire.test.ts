import { createCorsair } from 'corsair/core';
import { snipeit } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [snipeit({ key, subdomain: 'demo' })] })
	.snipeit.api;

it('assets.list sends the documented GET request', async () => {
	const fixture = {
		total: 1,
		rows: [
			{
				id: 1,
				asset_tag: 'DEVICE-1',
				name: 'Demo',
				serial: 'TEST-1',
				model: { id: 2, name: 'Laptop' },
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.assets.list({ offset: 0, limit: 10 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/hardware',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('assets.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.assets.list({ offset: 0, limit: 10 })).rejects.toThrow(
		/response/,
	);
});

it('assets.get sends the documented GET request', async () => {
	const fixture = {
		id: 1,
		asset_tag: 'DEVICE-1',
		name: 'Demo',
		serial: 'TEST-1',
		model: { id: 2, name: 'Laptop' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.assets.get({ id: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/hardware/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('assets.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.assets.get({ id: 1 })).rejects.toThrow(/response/);
});

it('models.list sends the documented GET request', async () => {
	const fixture = {
		total: 1,
		rows: [{ id: 2, name: 'Laptop', assets_count: 1 }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.models.list({ offset: 0, limit: 10, search: 'Laptop' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/models',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
		search: 'Laptop',
	});
	expect(init?.body).toBeUndefined();
});
it('models.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.models.list({ offset: 0, limit: 10, search: 'Laptop' }),
	).rejects.toThrow(/response/);
});

it('models.get sends the documented GET request', async () => {
	const fixture = { id: 2, name: 'Laptop', assets_count: 1 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.models.get({ id: 2 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/models/2',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('models.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.models.get({ id: 2 })).rejects.toThrow(/response/);
});

it('categories.list sends the documented GET request', async () => {
	const fixture = {
		total: 1,
		rows: [{ id: 3, name: 'Computers', require_acceptance: false }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.categories.list({ offset: 0, limit: 10, search: 'Computers' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/categories',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
		search: 'Computers',
	});
	expect(init?.body).toBeUndefined();
});
it('categories.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.categories.list({ offset: 0, limit: 10, search: 'Computers' }),
	).rejects.toThrow(/response/);
});

it('categories.get sends the documented GET request', async () => {
	const fixture = { id: 3, name: 'Computers', require_acceptance: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.categories.get({ id: 3 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/categories/3',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('categories.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.categories.get({ id: 3 })).rejects.toThrow(/response/);
});

it('locations.list sends the documented GET request', async () => {
	const fixture = { total: 1, rows: [{ id: 4, name: 'Office' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.locations.list({ offset: 0, limit: 10, search: 'Office' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/locations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
		search: 'Office',
	});
	expect(init?.body).toBeUndefined();
});
it('locations.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.locations.list({ offset: 0, limit: 10, search: 'Office' }),
	).rejects.toThrow(/response/);
});

it('locations.get sends the documented GET request', async () => {
	const fixture = { id: 4, name: 'Office' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.locations.get({ id: 4 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/locations/4',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('locations.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.locations.get({ id: 4 })).rejects.toThrow(/response/);
});

it('statuses.list sends the documented GET request', async () => {
	const fixture = {
		total: 1,
		rows: [{ id: 5, name: 'Ready', type: 'deployable' }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.statuses.list({ offset: 0, limit: 10, search: 'Ready' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/statuslabels',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
		search: 'Ready',
	});
	expect(init?.body).toBeUndefined();
});
it('statuses.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.statuses.list({ offset: 0, limit: 10, search: 'Ready' }),
	).rejects.toThrow(/response/);
});

it('statuses.get sends the documented GET request', async () => {
	const fixture = { id: 5, name: 'Ready', type: 'deployable' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.statuses.get({ id: 5 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/statuslabels/5',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('statuses.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.statuses.get({ id: 5 })).rejects.toThrow(/response/);
});

it('assets.byTag sends the documented GET request', async () => {
	const fixture = {
		id: 1,
		asset_tag: 'DEVICE-1',
		name: 'Demo',
		serial: 'TEST-1',
		model: { id: 2, name: 'Laptop' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.assets.byTag({ tag: 'DEVICE-1' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/hardware/bytag/DEVICE-1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('assets.byTag rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.assets.byTag({ tag: 'DEVICE-1' })).rejects.toThrow(
		/response/,
	);
});

it('assets.bySerial sends the documented GET request', async () => {
	const fixture = {
		total: 1,
		rows: [
			{
				id: 1,
				asset_tag: 'DEVICE-1',
				name: 'Demo',
				serial: 'TEST-1',
				model: { id: 2, name: 'Laptop' },
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.assets.bySerial({ serial: 'TEST-1', offset: 0, limit: 10 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://demo.snipe-it.io/api/v1/hardware/byserial/TEST-1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('Content-Type')).toBe(
		'application/json',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({
		offset: '0',
		limit: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('assets.bySerial rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.assets.bySerial({ serial: 'TEST-1', offset: 0, limit: 10 }),
	).rejects.toThrow(/response/);
});
