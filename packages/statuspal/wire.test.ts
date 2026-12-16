import { createCorsair } from 'corsair/core';
import { statuspal } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [statuspal({ key })] }).statuspal.api;

it('pages.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				name: 'Demo',
				subdomain: 'demo',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.pages.list({ page: 1, per_page: 10 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		per_page: '10',
	});
	expect(init?.body).toBeUndefined();
});
it('pages.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.pages.list({ page: 1, per_page: 10 })).rejects.toThrow(
		/response/,
	);
});

it('pages.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: '12345678-1234-4123-8123-123456789012',
			name: 'Demo',
			subdomain: 'demo',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.pages.get({ subdomain: 'demo' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('pages.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.pages.get({ subdomain: 'demo' })).rejects.toThrow(
		/response/,
	);
});

it('services.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				name: 'Search',
				slug: 'search',
				status: 'ok',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.services.list({ subdomain: 'demo' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo/services',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('services.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.services.list({ subdomain: 'demo' })).rejects.toThrow(
		/response/,
	);
});

it('services.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: '12345678-1234-4123-8123-123456789012',
			name: 'Search',
			slug: 'search',
			status: 'ok',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.services.get({ subdomain: 'demo', service_slug: 'search' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo/services/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('services.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.services.get({ subdomain: 'demo', service_slug: 'search' }),
	).rejects.toThrow(/response/);
});

it('groups.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				name: 'Search',
				slug: 'search',
				status: 'ok',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.groups.list({ subdomain: 'demo' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo/service_groups',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('groups.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.groups.list({ subdomain: 'demo' })).rejects.toThrow(
		/response/,
	);
});

it('groups.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: '12345678-1234-4123-8123-123456789012',
			name: 'Search',
			slug: 'search',
			status: 'ok',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.groups.get({ subdomain: 'demo', service_group_slug: 'search' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo/service_groups/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('groups.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.groups.get({ subdomain: 'demo', service_group_slug: 'search' }),
	).rejects.toThrow(/response/);
});

it('containers.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				name: 'Search',
				slug: 'search',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.containers.list({ subdomain: 'demo' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo/containers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('containers.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.containers.list({ subdomain: 'demo' })).rejects.toThrow(
		/response/,
	);
});

it('containers.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: '12345678-1234-4123-8123-123456789012',
			name: 'Search',
			slug: 'search',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.containers.get({ subdomain: 'demo', container_slug: 'search' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo/containers/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('containers.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.containers.get({ subdomain: 'demo', container_slug: 'search' }),
	).rejects.toThrow(/response/);
});

it('maintenance.list sends the documented GET request', async () => {
	const fixture = {
		data: [{ id: '12345678-1234-4123-8123-123456789012', paused: false }],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.maintenance.list({ subdomain: 'demo' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo/recurring_maintenances',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('maintenance.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.maintenance.list({ subdomain: 'demo' })).rejects.toThrow(
		/response/,
	);
});

it('maintenance.get sends the documented GET request', async () => {
	const fixture = {
		data: { id: '12345678-1234-4123-8123-123456789012', paused: false },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.maintenance.get({
			subdomain: 'demo',
			recurring_maintenance_id: '12345678-1234-4123-8123-123456789012',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo/recurring_maintenances/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('maintenance.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.maintenance.get({
			subdomain: 'demo',
			recurring_maintenance_id: '12345678-1234-4123-8123-123456789012',
		}),
	).rejects.toThrow(/response/);
});

it('notices.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: '12345678-1234-4123-8123-123456789012',
				title: 'Search delay',
				status: 'investigating',
				notice_type: 'incident',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.notices.list({
			subdomain: 'demo',
			page: 1,
			per_page: 10,
			notice_type: 'incident',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo/notices',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		page: '1',
		per_page: '10',
		notice_type: 'incident',
	});
	expect(init?.body).toBeUndefined();
});
it('notices.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.notices.list({
			subdomain: 'demo',
			page: 1,
			per_page: 10,
			notice_type: 'incident',
		}),
	).rejects.toThrow(/response/);
});

it('notices.get sends the documented GET request', async () => {
	const fixture = {
		data: {
			id: '12345678-1234-4123-8123-123456789012',
			title: 'Search delay',
			status: 'investigating',
			notice_type: 'incident',
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.notices.get({
			subdomain: 'demo',
			notice_id: '12345678-1234-4123-8123-123456789012',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://next.statuspal.io/api/v1/status_pages/demo/notices/12345678-1234-4123-8123-123456789012',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('notices.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.notices.get({
			subdomain: 'demo',
			notice_id: '12345678-1234-4123-8123-123456789012',
		}),
	).rejects.toThrow(/response/);
});
