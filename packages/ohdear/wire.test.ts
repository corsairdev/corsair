import { createCorsair } from 'corsair/core';
import { ohdear } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [ohdear({ key })] }).ohdear.api;

it('monitors.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 1,
				type: 'http',
				summarized_check_result: 'succeeded',
				checks: [
					{
						id: 10,
						type: 'uptime',
						enabled: true,
						latest_run_result: 'succeeded',
					},
				],
			},
		],
		meta: { current_page: 1, last_page: 1, per_page: 20, total: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.monitors.list({ page: 1, pageSize: 20 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://ohdear.app/api/monitors');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('monitors.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.monitors.list({ page: 1, pageSize: 20 })).rejects.toThrow(
		/response/,
	);
});

it('monitors.get sends the documented GET request', async () => {
	const fixture = {
		id: 1,
		type: 'http',
		summarized_check_result: 'succeeded',
		checks: [
			{ id: 10, type: 'uptime', enabled: true, latest_run_result: 'succeeded' },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.monitors.get({ monitorId: 1 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://ohdear.app/api/monitors/1');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('monitors.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.monitors.get({ monitorId: 1 })).rejects.toThrow(/response/);
});

it('checks.summary sends the documented GET request', async () => {
	const fixture = { result: 'succeeded' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.checks.summary({ monitorId: 1, checkType: 'uptime' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://ohdear.app/api/monitors/1/check-summary/uptime',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('checks.summary rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.checks.summary({ monitorId: 1, checkType: 'uptime' }),
	).rejects.toThrow(/response/);
});

it('checks.runs sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 11,
				check_id: 10,
				check_type: 'uptime',
				result: 'failed',
				started_at: null,
				ended_at: '2026-01-01T03:00:00Z',
			},
		],
		meta: { current_page: 1, last_page: 1, per_page: 20, total: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.checks.runs({
			monitorId: 1,
			checkType: 'uptime',
			result: 'failed',
			startedAfter: '20260101000000',
			page: 1,
			pageSize: 20,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://ohdear.app/api/monitors/1/checks/uptime/runs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'filter[result]': 'failed',
		'filter[started_after]': '20260101000000',
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('checks.runs rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.checks.runs({
			monitorId: 1,
			checkType: 'uptime',
			result: 'failed',
			startedAfter: '20260101000000',
			page: 1,
			pageSize: 20,
		}),
	).rejects.toThrow(/response/);
});

it('availability.uptime sends the documented GET request', async () => {
	const fixture = [
		{ datetime: '2026-01-01 03:00:00', uptime_percentage: 99.8 },
	];
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.availability.uptime({
			monitorId: 1,
			startedAt: '20260101000000',
			endedAt: '20260101235959',
			split: 'hour',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://ohdear.app/api/monitors/1/uptime',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'filter[started_at]': '20260101000000',
		'filter[ended_at]': '20260101235959',
		split: 'hour',
	});
	expect(init?.body).toBeUndefined();
});
it('availability.uptime rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.availability.uptime({
			monitorId: 1,
			startedAt: '20260101000000',
			endedAt: '20260101235959',
			split: 'hour',
		}),
	).rejects.toThrow(/response/);
});

it('availability.downtime sends the documented GET request', async () => {
	const fixture = {
		data: [{ id: 15, started_at: '2026-01-01 03:00:00', ended_at: null }],
		meta: { current_page: 1, last_page: 1, per_page: 20, total: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.availability.downtime({
			monitorId: 1,
			startedAt: '20260101000000',
			endedAt: '20260101235959',
			page: 1,
			pageSize: 20,
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://ohdear.app/api/monitors/1/downtime',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'filter[started_at]': '20260101000000',
		'filter[ended_at]': '20260101235959',
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('availability.downtime rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.availability.downtime({
			monitorId: 1,
			startedAt: '20260101000000',
			endedAt: '20260101235959',
			page: 1,
			pageSize: 20,
		}),
	).rejects.toThrow(/response/);
});

it('maintenance.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 12,
				monitor_id: 1,
				starts_at: '2026-01-01 03:00:00',
				ends_at: '2026-01-01 04:00:00',
			},
		],
		meta: { current_page: 1, last_page: 1, per_page: 20, total: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.maintenance.list({ monitorId: 1, page: 1, pageSize: 20 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://ohdear.app/api/monitors/1/maintenance-periods',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('maintenance.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.maintenance.list({ monitorId: 1, page: 1, pageSize: 20 }),
	).rejects.toThrow(/response/);
});

it('statusPages.list sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 2,
				title: 'Service status',
				summarized_status: 'up',
				updates: [
					{
						id: 3,
						title: 'Issue resolved',
						severity: 'resolved',
						time: '2026-01-01 03:00:00',
					},
				],
			},
		],
		meta: { current_page: 1, last_page: 1, per_page: 20, total: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.statusPages.list({ page: 1, pageSize: 20 })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://ohdear.app/api/status-pages');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('statusPages.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.statusPages.list({ page: 1, pageSize: 20 })).rejects.toThrow(
		/response/,
	);
});

it('statusPages.get sends the documented GET request', async () => {
	const fixture = {
		id: 2,
		title: 'Service status',
		summarized_status: 'up',
		updates: [
			{
				id: 3,
				title: 'Issue resolved',
				severity: 'resolved',
				time: '2026-01-01 03:00:00',
			},
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.statusPages.get({ statusPageId: 2, locale: 'en' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://ohdear.app/api/status-pages/2',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({ locale: 'en' });
	expect(init?.body).toBeUndefined();
});
it('statusPages.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.statusPages.get({ statusPageId: 2, locale: 'en' }),
	).rejects.toThrow(/response/);
});

it('statusPages.updates sends the documented GET request', async () => {
	const fixture = {
		data: [
			{
				id: 3,
				title: 'Issue resolved',
				severity: 'resolved',
				time: '2026-01-01 03:00:00',
			},
		],
		meta: { current_page: 1, last_page: 1, per_page: 20, total: 1 },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.statusPages.updates({ statusPageId: 2, page: 1, pageSize: 20 }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://ohdear.app/api/status-pages/2/updates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
	expect(url.toString()).not.toContain(encodeURIComponent(key));

	expect(Object.fromEntries(url.searchParams)).toEqual({
		'page[number]': '1',
		'page[size]': '20',
	});
	expect(init?.body).toBeUndefined();
});
it('statusPages.updates rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.statusPages.updates({ statusPageId: 2, page: 1, pageSize: 20 }),
	).rejects.toThrow(/response/);
});

it('excludes URL-derived labels and connection details from both monitor reads', async () => {
	const safe = { id: 1, type: 'http', tags: ['production'] };
	const address = 'user:secret@example.test/private?token=hidden';
	const monitor = {
		...safe,
		url: 'https://' + address,
		sort_url: address,
		label: address,
	};
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ data: [monitor] }))
		.mockResolvedValueOnce(Response.json(monitor));
	expect((await api.monitors.list({})).data).toEqual([safe]);
	expect(await api.monitors.get({ monitorId: 1 })).toEqual(safe);
});
