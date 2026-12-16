import { createCorsair } from 'corsair/core';
import { quickbase } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [quickbase({ key, subdomain: 'example' })],
}).quickbase.api;

it('apps.get sends the documented GET request', async () => {
	const fixture = { id: 'bexample', name: 'Inventory' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.apps.get({ appId: 'bexample' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.quickbase.com/v1/apps/bexample',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'QB-USER-TOKEN ' + key,
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('QB-Realm-Hostname')).toBe(
		'example.quickbase.com',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('apps.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.apps.get({ appId: 'bexample' })).rejects.toThrow(/response/);
});

it('tables.list sends the documented GET request', async () => {
	const fixture = [{ id: 'borders', name: 'Orders', keyFieldId: 3 }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.tables.list({ appId: 'bexample' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.quickbase.com/v1/tables');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'QB-USER-TOKEN ' + key,
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('QB-Realm-Hostname')).toBe(
		'example.quickbase.com',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({ appId: 'bexample' });
	expect(init?.body).toBeUndefined();
});
it('tables.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.tables.list({ appId: 'bexample' })).rejects.toThrow(
		/response/,
	);
});

it('tables.get sends the documented GET request', async () => {
	const fixture = { id: 'borders', name: 'Orders', keyFieldId: 3 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.tables.get({ tableId: 'borders', appId: 'bexample' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.quickbase.com/v1/tables/borders',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'QB-USER-TOKEN ' + key,
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('QB-Realm-Hostname')).toBe(
		'example.quickbase.com',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({ appId: 'bexample' });
	expect(init?.body).toBeUndefined();
});
it('tables.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.tables.get({ tableId: 'borders', appId: 'bexample' }),
	).rejects.toThrow(/response/);
});

it('fields.list sends the documented GET request', async () => {
	const fixture = [{ id: 6, label: 'Quantity', fieldType: 'numeric' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.fields.list({ tableId: 'borders' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.quickbase.com/v1/fields');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'QB-USER-TOKEN ' + key,
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('QB-Realm-Hostname')).toBe(
		'example.quickbase.com',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({ tableId: 'borders' });
	expect(init?.body).toBeUndefined();
});
it('fields.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.fields.list({ tableId: 'borders' })).rejects.toThrow(
		/response/,
	);
});

it('fields.get sends the documented GET request', async () => {
	const fixture = { id: 6, label: 'Quantity', fieldType: 'numeric' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.fields.get({ tableId: 'borders', fieldId: 6 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.quickbase.com/v1/fields/6',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'QB-USER-TOKEN ' + key,
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('QB-Realm-Hostname')).toBe(
		'example.quickbase.com',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({ tableId: 'borders' });
	expect(init?.body).toBeUndefined();
});
it('fields.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.fields.get({ tableId: 'borders', fieldId: 6 }),
	).rejects.toThrow(/response/);
});

it('reports.list sends the documented GET request', async () => {
	const fixture = [{ id: '1', name: 'Open orders' }];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.reports.list({ tableId: 'borders' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.quickbase.com/v1/reports',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'QB-USER-TOKEN ' + key,
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('QB-Realm-Hostname')).toBe(
		'example.quickbase.com',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({ tableId: 'borders' });
	expect(init?.body).toBeUndefined();
});
it('reports.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.reports.list({ tableId: 'borders' })).rejects.toThrow(
		/response/,
	);
});

it('reports.get sends the documented GET request', async () => {
	const fixture = { id: '1', name: 'Open orders' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.reports.get({ tableId: 'borders', reportId: 1 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.quickbase.com/v1/reports/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'QB-USER-TOKEN ' + key,
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('QB-Realm-Hostname')).toBe(
		'example.quickbase.com',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({ tableId: 'borders' });
	expect(init?.body).toBeUndefined();
});
it('reports.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.reports.get({ tableId: 'borders', reportId: 1 }),
	).rejects.toThrow(/response/);
});

it('records.query sends the documented POST request', async () => {
	const fixture = {
		data: [{ '6': { value: 12 } }],
		fields: [{ id: 6, label: 'Quantity', type: 'numeric' }],
		metadata: { numRecords: 1, totalRecords: 6, skip: 5 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.records.query({
			from: 'borders',
			select: [6],
			where: '{6.GT.0}',
			options: { skip: 5, top: 5 },
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.quickbase.com/v1/records/query',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'QB-USER-TOKEN ' + key,
	);
	expect(url.toString()).not.toContain(encodeURIComponent(key));
	expect(new Headers(init?.headers).get('QB-Realm-Hostname')).toBe(
		'example.quickbase.com',
	);

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		from: 'borders',
		select: [6],
		where: '{6.GT.0}',
		options: { skip: 5, top: 5 },
	});
});
it('records.query rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.records.query({
			from: 'borders',
			select: [6],
			where: '{6.GT.0}',
			options: { skip: 5, top: 5 },
		}),
	).rejects.toThrow(/response/);
});
