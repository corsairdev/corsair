import { createCorsair } from 'corsair/core';
import { seatable } from './index';

const key = 'mock +/?&';
const exchange = {
	dtable_uuid: 'a86f97d2-1f43-42a9-b33e-dcee8a38666f',
	access_token: 'temporary',
	dtable_server: 'https://example.invalid',
};
const api = createCorsair({ plugins: [seatable({ key })] }).seatable.api;

it('base.get sends the documented GET request', async () => {
	const fixture = {
		dtable_uuid: 'a86f97d2-1f43-42a9-b33e-dcee8a38666f',
		dtable_name: 'Inventory',
		workspace_id: 7,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.base.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.seatable.io/api/v2.1/dtable/app-access-token/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('base.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.base.get({})).rejects.toThrow(/response/);
});

it('base.getMetadata sends the documented GET request', async () => {
	const fixture = {
		metadata: {
			tables: [
				{
					_id: '0000',
					name: 'Orders',
					columns: [{ key: '0000', name: 'Name', type: 'text' }],
				},
			],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(exchange))
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.base.getMetadata({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(2);
	const [first, options] = wire.mock.calls[0]!;
	expect(String(first)).toBe(
		'https://cloud.seatable.io/api/v2.1/dtable/app-access-token/',
	);
	expect(options?.method).toBe('GET');
	expect(options?.redirect).toBe('manual');
	expect(new Headers(options?.headers).get('Authorization')).toBe(
		'Bearer ' + key,
	);
	const [target, init] = wire.mock.calls[1]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.seatable.io/api-gateway/api/v2/dtables/a86f97d2-1f43-42a9-b33e-dcee8a38666f/metadata/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer temporary',
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('base.getMetadata rejects a response with no result fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(exchange))
		.mockResolvedValueOnce(Response.json({}));
	await expect(api.base.getMetadata({})).rejects.toThrow(/response/);
});

it('views.list sends the documented GET request', async () => {
	const fixture = { views: [{ _id: '0000', name: 'Open' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(exchange))
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.views.list({ table_name: 'Orders' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(2);
	const [first, options] = wire.mock.calls[0]!;
	expect(String(first)).toBe(
		'https://cloud.seatable.io/api/v2.1/dtable/app-access-token/',
	);
	expect(options?.method).toBe('GET');
	expect(options?.redirect).toBe('manual');
	expect(new Headers(options?.headers).get('Authorization')).toBe(
		'Bearer ' + key,
	);
	const [target, init] = wire.mock.calls[1]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.seatable.io/api-gateway/api/v2/dtables/a86f97d2-1f43-42a9-b33e-dcee8a38666f/views/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer temporary',
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		table_name: 'Orders',
	});
	expect(init?.body).toBeUndefined();
});
it('views.list rejects a response with no result fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(exchange))
		.mockResolvedValueOnce(Response.json({}));
	await expect(api.views.list({ table_name: 'Orders' })).rejects.toThrow(
		/response/,
	);
});

it('columns.list sends the documented GET request', async () => {
	const fixture = { columns: [{ key: '0000', name: 'Name', type: 'text' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(exchange))
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.columns.list({ table_name: 'Orders', view_name: 'Open' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(2);
	const [first, options] = wire.mock.calls[0]!;
	expect(String(first)).toBe(
		'https://cloud.seatable.io/api/v2.1/dtable/app-access-token/',
	);
	expect(options?.method).toBe('GET');
	expect(options?.redirect).toBe('manual');
	expect(new Headers(options?.headers).get('Authorization')).toBe(
		'Bearer ' + key,
	);
	const [target, init] = wire.mock.calls[1]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.seatable.io/api-gateway/api/v2/dtables/a86f97d2-1f43-42a9-b33e-dcee8a38666f/columns/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer temporary',
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		table_name: 'Orders',
		view_name: 'Open',
	});
	expect(init?.body).toBeUndefined();
});
it('columns.list rejects a response with no result fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(exchange))
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		api.columns.list({ table_name: 'Orders', view_name: 'Open' }),
	).rejects.toThrow(/response/);
});

it('rows.list sends the documented GET request', async () => {
	const fixture = { rows: [{ _id: 'Bko1e60YT-egit2SljWSZA', Name: 'Widget' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(exchange))
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rows.list({
			table_name: 'Open orders',
			start: 10,
			limit: 10,
			convert_keys: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(2);
	const [first, options] = wire.mock.calls[0]!;
	expect(String(first)).toBe(
		'https://cloud.seatable.io/api/v2.1/dtable/app-access-token/',
	);
	expect(options?.method).toBe('GET');
	expect(options?.redirect).toBe('manual');
	expect(new Headers(options?.headers).get('Authorization')).toBe(
		'Bearer ' + key,
	);
	const [target, init] = wire.mock.calls[1]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.seatable.io/api-gateway/api/v2/dtables/a86f97d2-1f43-42a9-b33e-dcee8a38666f/rows/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer temporary',
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		table_name: 'Open orders',
		start: '10',
		limit: '10',
		convert_keys: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('rows.list rejects a response with no result fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(exchange))
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.list({
			table_name: 'Open orders',
			start: 10,
			limit: 10,
			convert_keys: true,
		}),
	).rejects.toThrow(/response/);
});

it('rows.get sends the documented GET request', async () => {
	const fixture = { _id: 'Bko1e60YT-egit2SljWSZA', Name: 'Widget' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(exchange))
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.rows.get({
			table_name: 'Orders',
			row_id: 'Bko1e60YT-egit2SljWSZA',
			convert_keys: true,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(2);
	const [first, options] = wire.mock.calls[0]!;
	expect(String(first)).toBe(
		'https://cloud.seatable.io/api/v2.1/dtable/app-access-token/',
	);
	expect(options?.method).toBe('GET');
	expect(options?.redirect).toBe('manual');
	expect(new Headers(options?.headers).get('Authorization')).toBe(
		'Bearer ' + key,
	);
	const [target, init] = wire.mock.calls[1]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://cloud.seatable.io/api-gateway/api/v2/dtables/a86f97d2-1f43-42a9-b33e-dcee8a38666f/rows/Bko1e60YT-egit2SljWSZA/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer temporary',
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		table_name: 'Orders',
		convert_keys: 'true',
	});
	expect(init?.body).toBeUndefined();
});
it('rows.get rejects a response with no result fields', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(exchange))
		.mockResolvedValueOnce(Response.json({}));
	await expect(
		api.rows.get({
			table_name: 'Orders',
			row_id: 'Bko1e60YT-egit2SljWSZA',
			convert_keys: true,
		}),
	).rejects.toThrow(/response/);
});
