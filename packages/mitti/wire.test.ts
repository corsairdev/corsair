import { createCorsair } from 'corsair/core';
import { mitti } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [mitti({ key })] }).mitti.api;

it('assets.list sends the documented POST request', async () => {
	const fixture = {
		assets: [
			{
				id: 'asset_123',
				code: 'DEMO-123',
				state: 'ASSET_STATE_ACTIVE',
				site: null,
				type: { type_id: 'type_123', name: 'Pump' },
			},
		],
		next_page_token: 'cursor',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.assets.list({ page_size: 5 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mitti.com/assets/v1/assets/list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({ page_size: 5 });
});
it('assets.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.assets.list({ page_size: 5 })).rejects.toThrow(/response/);
});

it('assets.get sends the documented GET request', async () => {
	const fixture = {
		asset: {
			id: 'asset_123',
			code: 'DEMO-123',
			state: 'ASSET_STATE_ACTIVE',
			site: null,
			type: { type_id: 'type_123', name: 'Pump' },
		},
		sourced_from_external_system: false,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.assets.get({ id: 'asset_123' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mitti.com/assets/v1/assets/asset_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('assets.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.assets.get({ id: 'asset_123' })).rejects.toThrow(/response/);
});

it('assets.byCode sends the documented GET request', async () => {
	const fixture = {
		asset: {
			id: 'asset_123',
			code: 'DEMO-123',
			state: 'ASSET_STATE_ACTIVE',
			site: null,
			type: { type_id: 'type_123', name: 'Pump' },
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.assets.byCode({ code: 'DEMO-123' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mitti.com/assets/v1/assets:GetAssetByCode',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ code: 'DEMO-123' });
	expect(init?.body).toBeUndefined();
});
it('assets.byCode rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.assets.byCode({ code: 'DEMO-123' })).rejects.toThrow(
		/response/,
	);
});

it('types.list sends the documented POST request', async () => {
	const fixture = { type_list: [{ id: 'type_123', name: 'Pump' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.types.list({ page_size: 5, search: 'Pump' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mitti.com/assets/v1/types/list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		page_size: 5,
		search: 'Pump',
	});
});
it('types.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.types.list({ page_size: 5, search: 'Pump' }),
	).rejects.toThrow(/response/);
});

it('types.get sends the documented GET request', async () => {
	const fixture = { type: { id: 'type_123', name: 'Pump' } };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.types.get({ id: 'type_123' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mitti.com/assets/v1/types/type_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('types.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.types.get({ id: 'type_123' })).rejects.toThrow(/response/);
});

it('fields.list sends the documented POST request', async () => {
	const fixture = { result: [{ id: 'field_123', name: 'Serial' }] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.fields.list({ search: 'Serial' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mitti.com/assets/v1/fields/list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({ search: 'Serial' });
});
it('fields.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.fields.list({ search: 'Serial' })).rejects.toThrow(
		/response/,
	);
});

it('statusGroups.list sends the documented POST request', async () => {
	const fixture = {
		status_groups: [
			{
				id: 'group_123',
				name: 'Availability',
				options: [{ id: 'status_123', name: 'Available' }],
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.statusGroups.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mitti.com/assets/v1/status-groups/list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({});
});
it('statusGroups.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.statusGroups.list({})).rejects.toThrow(/response/);
});

it('statusGroups.get sends the documented GET request', async () => {
	const fixture = {
		status_group: {
			id: 'group_123',
			name: 'Availability',
			options: [{ id: 'status_123', name: 'Available' }],
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.statusGroups.get({ id: 'group_123' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.mitti.com/assets/v1/status-groups/group_123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('statusGroups.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.statusGroups.get({ id: 'group_123' })).rejects.toThrow(
		/response/,
	);
});
