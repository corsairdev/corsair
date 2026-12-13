import { createCorsair } from 'corsair/core';
import { screenshotbase } from './index';

const key = 'mock +/?&';
const api = createCorsair({
	plugins: [screenshotbase({ key, permissions: { mode: 'open' } })],
}).screenshotbase.api;

const defaultApi = createCorsair({ plugins: [screenshotbase({ key })] })
	.screenshotbase.api;

it('blocks jobs.createHosted before HTTP by default', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	await expect(
		defaultApi.jobs.createHosted({
			url: 'https://example.org/',
			format: 'png',
			full_page: true,
			viewport_device: 'iphone-15-pro',
			idempotencyKey: 'catalog-shot-1',
		}),
	).rejects.toThrow(/permission policy|approval/i);
	expect(wire).not.toHaveBeenCalled();
});

it('account.quota sends the documented GET request', async () => {
	const fixture = {
		quotas: { month: { total: 300, used: 72, remaining: 228 } },
		plan: { name: 'free', status: 'active' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.account.quota({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.screenshotbase.com/v1/status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('apikey')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('account.quota rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.account.quota({})).rejects.toThrow(/response/);
});

it('devices.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 'iphone-15-pro',
				name: 'iPhone 15 Pro',
				viewport_width: 393,
				viewport_height: 852,
				device_scale_factor: 3,
				mobile: true,
				has_touch: true,
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.devices.list({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.screenshotbase.com/v1/devices',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('apikey')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('devices.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.devices.list({})).rejects.toThrow(/response/);
});

it('jobs.createHosted sends the documented GET request', async () => {
	const fixture = {
		job_id: '631442883836252160',
		status: 'queued',
		format: 'png',
		sandbox: false,
		quota: { charged: 1, refunded: 0 },
		links: {
			self: 'https://api.screenshotbase.com/v1/jobs/631442883836252160',
			result: null,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.jobs.createHosted({
			url: 'https://example.org/',
			format: 'png',
			full_page: true,
			viewport_device: 'iphone-15-pro',
			idempotencyKey: 'catalog-shot-1',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.screenshotbase.com/v1/take',
	);
	expect(new Headers(init?.headers).get('idempotency-key')).toBe(
		'catalog-shot-1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('apikey')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		url: 'https://example.org/',
		format: 'png',
		full_page: 'true',
		viewport_device: 'iphone-15-pro',
		async: 'true',
		response_type: 'json',
	});
	expect(init?.body).toBeUndefined();
});
it('jobs.createHosted rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.createHosted({
			url: 'https://example.org/',
			format: 'png',
			full_page: true,
			viewport_device: 'iphone-15-pro',
			idempotencyKey: 'catalog-shot-1',
		}),
	).rejects.toThrow(/response/);
});

it('jobs.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				job_id: '631442883836252160',
				status: 'queued',
				format: 'png',
				sandbox: false,
				quota: { charged: 1, refunded: 0 },
				links: {
					self: 'https://api.screenshotbase.com/v1/jobs/631442883836252160',
					result: null,
				},
			},
		],
		has_more: false,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.jobs.list({
			before: '631442883836252161',
			limit: 10,
			status: 'queued',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.screenshotbase.com/v1/jobs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('apikey')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		before: '631442883836252161',
		limit: '10',
		status: 'queued',
	});
	expect(init?.body).toBeUndefined();
});
it('jobs.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.list({
			before: '631442883836252161',
			limit: 10,
			status: 'queued',
		}),
	).rejects.toThrow(/response/);
});

it('jobs.get sends the documented GET request', async () => {
	const fixture = {
		job_id: '631442883836252160',
		status: 'queued',
		format: 'png',
		sandbox: false,
		quota: { charged: 1, refunded: 0 },
		links: {
			self: 'https://api.screenshotbase.com/v1/jobs/631442883836252160',
			result: null,
		},
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.jobs.get({ job_id: '631442883836252160' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.screenshotbase.com/v1/jobs/631442883836252160',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('apikey')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('jobs.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.jobs.get({ job_id: '631442883836252160' })).rejects.toThrow(
		/response/,
	);
});

it('jobs.result sends the documented GET request', async () => {
	const fixture = {
		url: 'https://cache.screenshotbase.com/screenshots/1337/example.png',
		width: 393,
		height: 852,
		bytes: 48213,
		format: 'png',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.jobs.result({ job_id: '631442883836252160' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.screenshotbase.com/v1/jobs/631442883836252160/result',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('apikey')).toBe('' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('jobs.result rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.jobs.result({ job_id: '631442883836252160' }),
	).rejects.toThrow(/response/);
});

it('does not retry jobs.createHosted after an ambiguous error', async () => {
	expect(screenshotbase().endpointMeta?.['jobs.createHosted']?.riskLevel).toBe(
		'destructive',
	);
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 503 }));
	await expect(
		api.jobs.createHosted({
			url: 'https://example.org/',
			format: 'png',
			full_page: true,
			viewport_device: 'iphone-15-pro',
			idempotencyKey: 'catalog-shot-1',
		}),
	).rejects.toMatchObject({ status: 503 });
	expect(wire).toHaveBeenCalledTimes(1);
});
