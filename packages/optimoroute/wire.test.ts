import { createCorsair } from 'corsair/core';
import { optimoroute } from './index';

const key = 'mock +/?&';
const api = createCorsair({ plugins: [optimoroute({ key })] }).optimoroute.api;

it('dispatch.get sends the documented GET request', async () => {
	const fixture = {
		success: true,
		date: '2026-01-02',
		live: true,
		routes: { state: 'sent' },
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.dispatch.get({})).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.optimoroute.com/v1/get_dispatch_status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(init?.body).toBeUndefined();
});
it('dispatch.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.dispatch.get({})).rejects.toThrow(/response/);
});

it('routes.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		routes: [
			{ driverSerial: '011', stops: [{ stopNumber: 1, orderNo: 'ORD001' }] },
		],
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.routes.list({ date: '2026-01-02', driverSerial: '011' }),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.optimoroute.com/v1/get_routes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({
		date: '2026-01-02',
		driverSerial: '011',
	});
	expect(init?.body).toBeUndefined();
});
it('routes.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.routes.list({ date: '2026-01-02', driverSerial: '011' }),
	).rejects.toThrow(/response/);
});

it('planning.get sends the documented GET request', async () => {
	const fixture = { success: true, status: 'R', percentageComplete: 23 };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.planning.get({ planningId: 82 })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.optimoroute.com/v1/get_planning_status',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ planningId: '82' });
	expect(init?.body).toBeUndefined();
});
it('planning.get rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.planning.get({ planningId: 82 })).rejects.toThrow(
		/response/,
	);
});

it('orders.getSchedule sends the documented GET request', async () => {
	const fixture = { success: true, orderScheduled: false };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.orders.getSchedule({ orderNo: 'ORD/1' })).toMatchObject(
		fixture,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.optimoroute.com/v1/get_scheduling_info',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ orderNo: 'ORD/1' });
	expect(init?.body).toBeUndefined();
});
it('orders.getSchedule rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.orders.getSchedule({ orderNo: 'ORD/1' })).rejects.toThrow(
		/response/,
	);
});

it('orders.search sends the documented POST request', async () => {
	const fixture = {
		success: true,
		orders: [{ id: 'ref1', data: { orderNo: 'ORD001', date: '2026-01-02' } }],
		after_tag: 'next',
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(
		await api.orders.search({
			dateRange: { from: '2026-01-02', to: '2026-01-02' },
			includeOrderData: true,
			after_tag: 'page+/=',
		}),
	).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.optimoroute.com/v1/search_orders',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({});
	expect(JSON.parse(String(init?.body))).toEqual({
		dateRange: { from: '2026-01-02', to: '2026-01-02' },
		includeOrderData: true,
		after_tag: 'page+/=',
	});
});
it('orders.search rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(
		api.orders.search({
			dateRange: { from: '2026-01-02', to: '2026-01-02' },
			includeOrderData: true,
			after_tag: 'page+/=',
		}),
	).rejects.toThrow(/response/);
});

it('events.list sends the documented GET request', async () => {
	const fixture = {
		success: true,
		events: [],
		tag: 'next',
		remainingEvents: 0,
	};
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(fixture));
	expect(await api.events.list({ after_tag: '' })).toMatchObject(fixture);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.optimoroute.com/v1/get_events',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(url.searchParams.getAll('key')).toEqual([key]);
	url.searchParams.delete('key');
	expect(Object.fromEntries(url.searchParams)).toEqual({ after_tag: '' });
	expect(init?.body).toBeUndefined();
});
it('events.list rejects a response with no result fields', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json({}));
	await expect(api.events.list({ after_tag: '' })).rejects.toThrow(/response/);
});
