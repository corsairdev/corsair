jest.mock('./oauth', () => ({
	access: async () => 'mock',
	invalidate: jest.fn(),
}));

import { createCorsair } from 'corsair/core';
import { sendpulseEndpointMeta } from './endpoints';
import { sendpulse } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [
		sendpulse({ key, secret: 'second', permissions: { mode: 'open' } }),
	],
}).sendpulse.api;
const readonly = createCorsair({
	plugins: [
		sendpulse({ key, secret: 'second', permissions: { mode: 'readonly' } }),
	],
}).sendpulse.api;
it('a360.autorespondersConversions sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.autorespondersConversions>[0] = {
		id: 1,
	};
	const expected = { data: { total_conversions: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.autorespondersConversions'].riskLevel,
	).toBe('read');
	expect(await api.a360.autorespondersConversions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/conversions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.autorespondersConversionsAll sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.autorespondersConversionsAll>[0] = {
		id: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.autorespondersConversionsAll'].riskLevel,
	).toBe('read');
	expect(await api.a360.autorespondersConversionsAll(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/conversions/list/all',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.autorespondersConversionsGoal sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.autorespondersConversionsGoal>[0] = {
		id: 1,
		goalId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.autorespondersConversionsGoal'].riskLevel,
	).toBe('read');
	expect(await api.a360.autorespondersConversionsGoal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/conversions/list/goal/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.autorespondersConversionsGoals sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.autorespondersConversionsGoals>[0] = {
		id: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.autorespondersConversionsGoals'].riskLevel,
	).toBe('read');
	expect(await api.a360.autorespondersConversionsGoals(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/conversions/list/goal',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.autorespondersConversionsGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.a360.autorespondersConversionsGroupStatFiltered
	>[0] = { id: 1, filter: 'filter_1', limit: 1, offset: 1 };
	const expected = { data: { total_conversions: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.autorespondersConversionsGroupStatFiltered']
			.riskLevel,
	).toBe('read');
	expect(
		await api.a360.autorespondersConversionsGroupStatFiltered(args),
	).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/conversions/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.autorespondersConversionsMainTrigger sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.a360.autorespondersConversionsMainTrigger
	>[0] = { id: 1, limit: 1, offset: 1 };
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.autorespondersConversionsMainTrigger']
			.riskLevel,
	).toBe('read');
	expect(await api.a360.autorespondersConversionsMainTrigger(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/conversions/list/maintrigger',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.autorespondersGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.autorespondersGroupStatFiltered>[0] = {
		id: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { autoresponder: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.autorespondersGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.autorespondersGroupStatFiltered(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.autorespondersIndex sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.autorespondersIndex>[0] = { id: 1 };
	const expected = { autoresponder: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.autorespondersIndex'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.autorespondersIndex(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.autorespondersList sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.autorespondersList>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.autorespondersList'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.autorespondersList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/list',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.autorespondersTotalStats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.autorespondersTotalStats>[0] = {
		id: 1,
	};
	const expected = { autoresponder: { id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.autorespondersTotalStats'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.autorespondersTotalStats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/total-stats',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.conversionsAllGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.conversionsAllGroupStatFiltered>[0] = {
		id: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.conversionsAllGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.conversionsAllGroupStatFiltered(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/conversions/list/all/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.conversionsGoalGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.conversionsGoalGroupStatFiltered>[0] =
		{ id: 1, goalId: 1, filter: 'filter_1', limit: 1, offset: 1 };
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.conversionsGoalGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.conversionsGoalGroupStatFiltered(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/conversions/list/goal/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.conversionsGoalsGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.conversionsGoalsGroupStatFiltered>[0] =
		{ id: 1, filter: 'filter_1', limit: 1, offset: 1 };
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.conversionsGoalsGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.conversionsGoalsGroupStatFiltered(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/conversions/list/goals/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.conversionsMainTriggerGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.a360.conversionsMainTriggerGroupStatFiltered
	>[0] = { id: 1, filter: 'filter_1', limit: 1, offset: 1 };
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.conversionsMainTriggerGroupStatFiltered']
			.riskLevel,
	).toBe('read');
	expect(await api.a360.conversionsMainTriggerGroupStatFiltered(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/autoresponders/1/conversions/list/maintrigger/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.eventsDeleteLog sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.a360.eventsDeleteLog>[0] = {
		body: { event_id: 'event_1' },
	};
	const expected = { message: 'message_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.eventsDeleteLog'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.a360.eventsDeleteLog(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.a360.eventsDeleteLog(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/events/delete-log',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('a360.statsActionGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsActionGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsActionGroupStat'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsActionGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/action/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsActionGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsActionGroupStatFiltered>[0] = {
		elementId: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { data: { executed: 'executed_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsActionGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsActionGroupStatFiltered(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/action/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsEmailAddresses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsEmailAddresses>[0] = {
		elementId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsEmailAddresses'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsEmailAddresses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/email/1/addresses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsEmailGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsEmailGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsEmailGroupStat'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsEmailGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/email/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsEmailGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsEmailGroupStatFiltered>[0] = {
		elementId: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { data: { sent: 'sent_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsEmailGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsEmailGroupStatFiltered(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/email/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsFilterGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsFilterGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsFilterGroupStat'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsFilterGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/filter/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsFilterGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsFilterGroupStatFiltered>[0] = {
		elementId: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { data: { executed: 'executed_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsFilterGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsFilterGroupStatFiltered(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/filter/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsFlowOperatorAddresses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsFlowOperatorAddresses>[0] = {
		elementId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsFlowOperatorAddresses'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsFlowOperatorAddresses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/flow-operator/1/addresses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsGoalGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsGoalGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsGoalGroupStat'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsGoalGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/goal/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsGoalGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsGoalGroupStatFiltered>[0] = {
		elementId: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { data: { executed: 'executed_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsGoalGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsGoalGroupStatFiltered(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/goal/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsMainTriggerAddresses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsMainTriggerAddresses>[0] = {
		elementId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsMainTriggerAddresses'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsMainTriggerAddresses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/main-trigger/1/addresses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsMainTriggerGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsMainTriggerGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsMainTriggerGroupStat'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsMainTriggerGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/main-trigger/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsMainTriggerGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsMainTriggerGroupStatFiltered>[0] =
		{ elementId: 1, filter: 'filter_1', limit: 1, offset: 1 };
	const expected = { data: { executed: 'executed_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsMainTriggerGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsMainTriggerGroupStatFiltered(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/main-trigger/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsMessengerAddresses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsMessengerAddresses>[0] = {
		elementId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsMessengerAddresses'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsMessengerAddresses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/messenger/1/addresses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsMessengerGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsMessengerGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsMessengerGroupStat'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsMessengerGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/messenger/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsMessengerGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsMessengerGroupStatFiltered>[0] = {
		elementId: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { data: { executed: 'executed_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsMessengerGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsMessengerGroupStatFiltered(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/messenger/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsPauseAddresses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsPauseAddresses>[0] = {
		elementId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsPauseAddresses'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsPauseAddresses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/pause/1/addresses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsPauseGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsPauseGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsPauseGroupStat'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsPauseGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/pause/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsPauseGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsPauseGroupStatFiltered>[0] = {
		elementId: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { data: { executed: 'executed_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsPauseGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsPauseGroupStatFiltered(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/pause/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsPushAddresses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsPushAddresses>[0] = {
		elementId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsPushAddresses'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsPushAddresses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/push/1/addresses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsPushGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsPushGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsPushGroupStat'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsPushGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/push/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsPushGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsPushGroupStatFiltered>[0] = {
		elementId: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { data: { sent: 'sent_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsPushGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsPushGroupStatFiltered(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/push/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsSmsAddresses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsSmsAddresses>[0] = {
		elementId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsSmsAddresses'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsSmsAddresses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/sms/1/addresses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsSmsGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsSmsGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsSmsGroupStat'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsSmsGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/sms/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsSmsGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsSmsGroupStatFiltered>[0] = {
		elementId: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { data: { executed: 'executed_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsSmsGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsSmsGroupStatFiltered(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/sms/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsTriggerGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsTriggerGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsTriggerGroupStat'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsTriggerGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/trigger/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsTriggerGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsTriggerGroupStatFiltered>[0] = {
		elementId: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { data: { executed: 'executed_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsTriggerGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsTriggerGroupStatFiltered(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/trigger/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsViberAddresses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsViberAddresses>[0] = {
		elementId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsViberAddresses'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsViberAddresses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/viber/1/addresses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsViberGroupStat sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsViberGroupStat>[0] = {
		elementId: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['a360.statsViberGroupStat'].riskLevel).toBe(
		'read',
	);
	expect(await api.a360.statsViberGroupStat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/viber/1/group-stat',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('a360.statsViberGroupStatFiltered sends GET with read permissions', async () => {
	const args: Parameters<typeof api.a360.statsViberGroupStatFiltered>[0] = {
		elementId: 1,
		filter: 'filter_1',
		limit: 1,
		offset: 1,
	};
	const expected = { data: { flow_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['a360.statsViberGroupStatFiltered'].riskLevel,
	).toBe('read');
	expect(await api.a360.statsViberGroupStatFiltered(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/a360/stats/viber/1/group-stat-filtered',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ filter: ['filter_1'], limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.assignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.assignContactOperator>[0] = {
		body: { contact_id: 'contact_1', operator_id: 1 },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.assignContactOperator'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bridge.assignContactOperator(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.assignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/operators/assign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.assignContactOperatorGroup sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.assignContactOperatorGroup>[0] = {
		body: { contact_id: 'contact_1', group_id: 'group_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bridge.assignContactOperatorGroup'].riskLevel,
	).toBe('write');
	await expect(
		readonly.bridge.assignContactOperatorGroup(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.assignContactOperatorGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/operators/assignGroup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.closeContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.closeContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.closeContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bridge.closeContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.closeContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/closeChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.createBot sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.createBot>[0] = {
		body: { internal_id: 'internal_1', name: 'Example', service: 1001 },
	};
	const expected = { success: false, data: { name: 'Example' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.createBot'].riskLevel).toBe('write');
	await expect(readonly.bridge.createBot(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.createBot(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/bots/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.createContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.createContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', text: 'Example' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.createContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bridge.createContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.createContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/createNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.createTestBot sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.createTestBot>[0] = {
		body: {
			internal_id: 'internal_1',
			name: 'Example',
			api_url: 'https://example.com/updates',
		},
	};
	const expected = { success: false, data: { name: 'Example' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.createTestBot'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.createTestBot(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.createTestBot(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/bots/create-test',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.deleteContact sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.deleteContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.deleteContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.deleteContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.deleteContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.deleteContactNote sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.deleteContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', note_id: 'note_1' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.deleteContactNote'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.deleteContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.deleteContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/deleteNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.deleteContactPauseAutomation sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.deleteContactPauseAutomation>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bridge.deleteContactPauseAutomation'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.bridge.deleteContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.deleteContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/deletePauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.deleteContactTag sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.deleteContactTag>[0] = {
		body: { contact_id: 'contact_1', tag: 'tag_1' },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.deleteContactTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.deleteContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.deleteContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/deleteTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.deleteContactVariable sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.deleteContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.deleteContactVariable'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.deleteContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.deleteContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/deleteVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.disableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.disableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.disableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bridge.disableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.disableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/disable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.enableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.enableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.enableContact'].riskLevel).toBe('write');
	await expect(readonly.bridge.enableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.enableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/enable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.getAccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getAccount>[0] = {};
	const expected = {
		success: false,
		data: { tariff: { code: '123456' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getAccount'].riskLevel).toBe('read');
	expect(await api.bridge.getAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getBots sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getBots>[0] = {};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getBots'].riskLevel).toBe('read');
	expect(await api.bridge.getBots(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/bots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getCampaignRecipients sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getCampaignRecipients>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getCampaignRecipients'].riskLevel).toBe(
		'read',
	);
	expect(await api.bridge.getCampaignRecipients(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/campaigns/recipients',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getCampaignReport sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getCampaignReport>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getCampaignReport'].riskLevel).toBe(
		'read',
	);
	expect(await api.bridge.getCampaignReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/campaigns/report',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getChatMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getChatMessages>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getChatMessages'].riskLevel).toBe(
		'read',
	);
	expect(await api.bridge.getChatMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/chats/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getChats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getChats>[0] = {};
	const expected = {
		success: false,
		data: { success: false, data: [], meta: { total: 1, limit: 1 } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getChats'].riskLevel).toBe('read');
	expect(await api.bridge.getChats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/chats',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getContact>[0] = { id: 'example_1' };
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getContact'].riskLevel).toBe('read');
	expect(await api.bridge.getContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/get',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getContactNotes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getContactNotes>[0] = {
		bot_id: 'bot_1',
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getContactNotes'].riskLevel).toBe(
		'read',
	);
	expect(await api.bridge.getContactNotes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/notes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'], contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getContactPauseAutomation sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getContactPauseAutomation>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bridge.getContactPauseAutomation'].riskLevel,
	).toBe('read');
	expect(await api.bridge.getContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/getPauseAutomation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getContacts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getContacts>[0] = {
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getContacts'].riskLevel).toBe('read');
	expect(await api.bridge.getContacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getFlows sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getFlows>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getFlows'].riskLevel).toBe('read');
	expect(await api.bridge.getFlows(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/flows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getOpenedChatsCount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getOpenedChatsCount>[0] = {};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getOpenedChatsCount'].riskLevel).toBe(
		'read',
	);
	expect(await api.bridge.getOpenedChatsCount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/bots/openedChatsCount',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getTags>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getTags'].riskLevel).toBe('read');
	expect(await api.bridge.getTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getTriggers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getTriggers>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getTriggers'].riskLevel).toBe('read');
	expect(await api.bridge.getTriggers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/triggers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.getVariables sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bridge.getVariables>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.getVariables'].riskLevel).toBe('read');
	expect(await api.bridge.getVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/variables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.markContactMessagesRead sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.bridge.markContactMessagesRead>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bridge.markContactMessagesRead'].riskLevel,
	).toBe('write');
	await expect(readonly.bridge.markContactMessagesRead(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.markContactMessagesRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/mark-read',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bridge.openContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.openContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.openContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bridge.openContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.openContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/openChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.runFlow sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.runFlow>[0] = {
		body: { contact_id: 'contact_1', flow_id: 'flow_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.runFlow'].riskLevel).toBe('destructive');
	await expect(readonly.bridge.runFlow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.runFlow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/flows/run',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.runFlowByTrigger sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.runFlowByTrigger>[0] = {
		body: { contact_id: 'contact_1', trigger_keyword: 'trigger_keyword_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.runFlowByTrigger'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.runFlowByTrigger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.runFlowByTrigger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/flows/runByTrigger',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.sendCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.sendCampaign>[0] = {
		body: { title: 'title_1', bot_id: 'bot_1', messages: [{ type: 'text' }] },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['bridge.sendCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.sendCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.sendCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/campaigns/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.sendMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.sendMessage>[0] = {
		body: { contact_id: 'contact_1', message: { type: 'text' } },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.sendMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.sendMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.sendMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.sendMessageByPhone sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.sendMessageByPhone>[0] = {
		body: { bot_id: 'bot_1', phone: '+12025550123', message: { type: 'text' } },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.sendMessageByPhone'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.sendMessageByPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.sendMessageByPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/send-by-phone',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.sendMessageByUsername sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.sendMessageByUsername>[0] = {
		body: {
			bot_id: 'bot_1',
			username: 'username_1',
			message: { type: 'text' },
		},
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.sendMessageByUsername'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.sendMessageByUsername(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.sendMessageByUsername(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/send-by-username',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.setContactPauseAutomation sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.setContactPauseAutomation>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bridge.setContactPauseAutomation'].riskLevel,
	).toBe('write');
	await expect(
		readonly.bridge.setContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.setContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/setPauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.setContactTags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.setContactTags>[0] = {
		body: { contact_id: 'contact_1', tags: ['tags_1'] },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.setContactTags'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bridge.setContactTags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.setContactTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/setTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.setContactVariable sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.setContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.setContactVariable'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bridge.setContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.setContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/setVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.unassignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.unassignContactOperator>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bridge.unassignContactOperator'].riskLevel,
	).toBe('write');
	await expect(readonly.bridge.unassignContactOperator(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.unassignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/operators/unAssign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.updateContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bridge.updateContactNote>[0] = {
		body: {
			contact_id: 'contact_1',
			bot_id: 'bot_1',
			text: 'Example',
			note_id: 'note_1',
		},
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.updateContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bridge.updateContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.updateContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/contacts/updateNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bridge.updateTestBot sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.bridge.updateTestBot>[0] = {
		body: {
			bot_id: 'bot_1',
			internal_id: 'internal_1',
			name: 'Example',
			api_url: 'https://example.com/updates',
		},
	};
	const expected = { success: false, data: { name: 'Example' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bridge.updateTestBot'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bridge.updateTestBot(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bridge.updateTestBot(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/bridge/bots/update-test',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.activateSender sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.activateSender>[0] = {
		email: 'member@example.com',
		body: { code: '123456' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.activateSender'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.activateSender(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.activateSender(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/senders/member%40example.com/code',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.addEmailsToMailingList sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.addEmailsToMailingList>[0] = {
		id: 1,
		body: { emails: ['member@example.com'] },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.addEmailsToMailingList'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.bulkEmail.addEmailsToMailingList(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.addEmailsToMailingList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/emails',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.addSender sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.addSender>[0] = {
		body: { email: 'member@example.com', name: 'Example' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.addSender'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.addSender(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.addSender(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/senders');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.addToBlacklist sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.addToBlacklist>[0] = {
		body: { emails: 'member@example.com' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.addToBlacklist'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.addToBlacklist(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.addToBlacklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/blacklist');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.cancelCampaign sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.cancelCampaign>[0] = { id: 1 };
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.cancelCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.cancelCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.cancelCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/campaigns/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.createCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.createCampaign>[0] = {
		body: {
			sender_name: 'sender_name_1',
			sender_email: 'member@example.com',
			subject: 'subject_1',
		},
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.createCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.createCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.createCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/campaigns');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.createMailingList sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.createMailingList>[0] = {
		body: { bookName: 'bookname_1' },
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.createMailingList'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bulkEmail.createMailingList(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.createMailingList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.createTag sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.createTag>[0] = {
		body: { name: 'Example', color: 'color_1' },
	};
	const expected = { code: '123456' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.createTag'].riskLevel).toBe('write');
	await expect(readonly.bulkEmail.createTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.createTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/tags');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.createTemplate sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.createTemplate>[0] = {
		body: { body: 'Example' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.createTemplate'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bulkEmail.createTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.createTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/template');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.deleteEmailGlobally sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.deleteEmailGlobally>[0] = {
		email: 'member@example.com',
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.deleteEmailGlobally'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.deleteEmailGlobally(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.deleteEmailGlobally(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/emails/member%40example.com',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.deleteEmailsFromMailingList sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.deleteEmailsFromMailingList>[0] =
		{ id: 1, body: { emails: ['member@example.com'] } };
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.deleteEmailsFromMailingList'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.bulkEmail.deleteEmailsFromMailingList(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.deleteEmailsFromMailingList(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/emails',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.deleteMailingList sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.deleteMailingList>[0] = { id: 1 };
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.deleteMailingList'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.deleteMailingList(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.deleteMailingList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.deleteSender sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.deleteSender>[0] = {
		body: { email: 'member@example.com' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.deleteSender'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.deleteSender(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.deleteSender(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/senders');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.deleteTag sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.deleteTag>[0] = { id: 1 };
	const expected = { code: '123456' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.deleteTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.deleteTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.deleteTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/tags/1');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getBalance sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getBalance>[0] = {};
	const expected = { currency: 'USD' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getBalance'].riskLevel).toBe('read');
	expect(await api.bulkEmail.getBalance(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/balance');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getBalanceByCurrency sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getBalanceByCurrency>[0] = {
		currency: 'USD',
	};
	const expected = { currency: 'USD' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getBalanceByCurrency'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getBalanceByCurrency(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/balance/USD',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getBlacklist sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getBlacklist>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getBlacklist'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getBlacklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/blacklist');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getCampaignById sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getCampaignById>[0] = { id: 1 };
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getCampaignById'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getCampaignById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/campaigns/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getCampaignCostByList sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getCampaignCostByList>[0] = {
		id: 1,
	};
	const expected = { cur: 'cur_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getCampaignCostByList'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getCampaignCostByList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/cost',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getCampaignCountryStats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getCampaignCountryStats>[0] = {
		id: 1,
	};
	const expected = {} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getCampaignCountryStats'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getCampaignCountryStats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/campaigns/1/countries',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getCampaignReferralStats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getCampaignReferralStats>[0] = {
		id: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getCampaignReferralStats'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getCampaignReferralStats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/campaigns/1/referrals',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getCampaigns sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getCampaigns>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getCampaigns'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getCampaigns(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/campaigns');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getCampaignsByList sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getCampaignsByList>[0] = {
		id: 1,
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getCampaignsByList'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getCampaignsByList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/campaigns',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getContactsByVariable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getContactsByVariable>[0] = {
		id: 1,
		variableName: 'variablename_1',
		searchValue: 'searchvalue_1',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getContactsByVariable'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getContactsByVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/variables/variablename_1/searchvalue_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getDetailedBalance sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getDetailedBalance>[0] = {};
	const expected = { balance: { main: 'main_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getDetailedBalance'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getDetailedBalance(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/user/balance/detail',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getEmailCampaignInfo sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getEmailCampaignInfo>[0] = {
		id: 1,
		email: 'member@example.com',
	};
	const expected = { sent_date: 'sent_date_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getEmailCampaignInfo'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getEmailCampaignInfo(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/campaigns/1/email/member%40example.com',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getEmailCampaignStats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getEmailCampaignStats>[0] = {
		email: 'member@example.com',
	};
	const expected = { statistic: {} } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getEmailCampaignStats'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getEmailCampaignStats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/emails/member%40example.com/campaigns',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getEmailDetails sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getEmailDetails>[0] = {
		email: 'member@example.com',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getEmailDetails'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getEmailDetails(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/emails/member%40example.com/details',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getEmailFromList sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getEmailFromList>[0] = {
		id: 1,
		email: 'member@example.com',
	};
	const expected = { status: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getEmailFromList'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getEmailFromList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/emails/member%40example.com',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getEmailInfo sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getEmailInfo>[0] = {
		email: 'member@example.com',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getEmailInfo'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getEmailInfo(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/emails/member%40example.com',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getEmailsFromMailingList sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getEmailsFromMailingList>[0] = {
		id: 1,
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getEmailsFromMailingList'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getEmailsFromMailingList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/emails',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getEmailsTotalCount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getEmailsTotalCount>[0] = {
		id: 1,
	};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getEmailsTotalCount'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getEmailsTotalCount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/emails/total',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getMailingListById sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getMailingListById>[0] = {
		id: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getMailingListById'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getMailingListById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getMailingListVariables sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getMailingListVariables>[0] = {
		id: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getMailingListVariables'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getMailingListVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/variables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getMailingLists sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getMailingLists>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getMailingLists'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getMailingLists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getMultipleEmailsCampaignStats sends POST with read permissions', async () => {
	const args: Parameters<
		typeof api.bulkEmail.getMultipleEmailsCampaignStats
	>[0] = { body: { emails: ['member@example.com'] } };
	const expected = {} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getMultipleEmailsCampaignStats'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getMultipleEmailsCampaignStats(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/emails/campaigns',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.getMultipleEmailsInfo sends POST with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getMultipleEmailsInfo>[0] = {
		body: { emails: ['member@example.com'] },
	};
	const expected = {} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.getMultipleEmailsInfo'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.getMultipleEmailsInfo(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/emails');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.getSenders sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getSenders>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getSenders'].riskLevel).toBe('read');
	expect(await api.bulkEmail.getSenders(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/senders');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getTags>[0] = {};
	const expected = { tags: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getTags'].riskLevel).toBe('read');
	expect(await api.bulkEmail.getTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/tags');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getTemplateById sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getTemplateById>[0] = {
		template_id: 'template_1',
	};
	const expected = { id: 'example_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getTemplateById'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getTemplateById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/template/template_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getTemplateBySlug sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getTemplateBySlug>[0] = {
		name_slug: 'name_slug_1',
	};
	const expected = { id: 'example_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getTemplateBySlug'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getTemplateBySlug(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/template/slug/name_slug_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.getTemplates sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.getTemplates>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.getTemplates'].riskLevel).toBe(
		'read',
	);
	expect(await api.bulkEmail.getTemplates(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/templates');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.pinTagToEmail sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.pinTagToEmail>[0] = {
		body: { email: 'member@example.com', tags: [1] },
	};
	const expected = { code: '123456' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.pinTagToEmail'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bulkEmail.pinTagToEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.pinTagToEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tags/pin/email',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.pinTagToPhone sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.pinTagToPhone>[0] = {
		body: { phone: '+12025550123', tags: [1] },
	};
	const expected = { code: '123456' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.pinTagToPhone'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bulkEmail.pinTagToPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.pinTagToPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tags/pin/phone',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.removeFromBlacklist sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.removeFromBlacklist>[0] = {
		body: { emails: 'member@example.com' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.removeFromBlacklist'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.removeFromBlacklist(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.removeFromBlacklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/blacklist');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.requestSenderActivationCode sends GET with read permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.requestSenderActivationCode>[0] =
		{ email: 'member@example.com' };
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.requestSenderActivationCode'].riskLevel,
	).toBe('read');
	expect(await api.bulkEmail.requestSenderActivationCode(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/senders/member%40example.com/code',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('bulkEmail.unpinTagFromEmail sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.unpinTagFromEmail>[0] = {
		body: { email: 'member@example.com', tags: [1] },
	};
	const expected = { code: '123456' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.unpinTagFromEmail'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bulkEmail.unpinTagFromEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.unpinTagFromEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tags/unpin/email',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.unpinTagFromPhone sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.unpinTagFromPhone>[0] = {
		body: { phone: '+12025550123', tags: [1] },
	};
	const expected = { code: '123456' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.unpinTagFromPhone'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bulkEmail.unpinTagFromPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.unpinTagFromPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tags/unpin/phone',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.unsubscribeEmailsFromMailingList sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.bulkEmail.unsubscribeEmailsFromMailingList
	>[0] = { id: 1, body: { emails: ['member@example.com'] } };
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.unsubscribeEmailsFromMailingList']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.bulkEmail.unsubscribeEmailsFromMailingList(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.unsubscribeEmailsFromMailingList(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/emails/unsubscribe',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.updateCampaign sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.updateCampaign>[0] = {
		id: 1,
		body: { name: 'Example' },
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.updateCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.bulkEmail.updateCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.updateCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/campaigns/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.updateContactPhone sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.updateContactPhone>[0] = {
		id: 1,
		body: { email: 'member@example.com', phone: '+12025550123' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.updateContactPhone'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bulkEmail.updateContactPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.updateContactPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/phone',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.updateContactVariables sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.updateContactVariables>[0] = {
		id: 1,
		body: {
			email: 'member@example.com',
			variables: [{ name: 'Example', value: 'value_1' }],
		},
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['bulkEmail.updateContactVariables'].riskLevel,
	).toBe('write');
	await expect(
		readonly.bulkEmail.updateContactVariables(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.updateContactVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/emails/variable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.updateMailingList sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.updateMailingList>[0] = {
		id: 1,
		body: { name: 'Example' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.updateMailingList'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bulkEmail.updateMailingList(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.updateMailingList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.updateTag sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.updateTag>[0] = {
		id: 1,
		body: { name: 'Example', color: 'color_1' },
	};
	const expected = { code: '123456' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.updateTag'].riskLevel).toBe('write');
	await expect(readonly.bulkEmail.updateTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.updateTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/tags/1');
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('bulkEmail.updateTemplate sends POST with write permissions', async () => {
	const args: Parameters<typeof api.bulkEmail.updateTemplate>[0] = {
		id: 1,
		body: { body: 'Example' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['bulkEmail.updateTemplate'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.bulkEmail.updateTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.bulkEmail.updateTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/template/edit/1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chatbots.addOperatorGroupMembers sends POST with write permissions', async () => {
	const args: Parameters<typeof api.chatbots.addOperatorGroupMembers>[0] = {
		operator_group: 'operator_group_1',
		body: { operator_ids: [1] },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['chatbots.addOperatorGroupMembers'].riskLevel,
	).toBe('write');
	await expect(
		readonly.chatbots.addOperatorGroupMembers(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chatbots.addOperatorGroupMembers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/operator-groups/operator_group_1/members',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chatbots.assignDialogLabels sends POST with write permissions', async () => {
	const args: Parameters<typeof api.chatbots.assignDialogLabels>[0] = {
		body: { dialog_id: 'dialog_1', label_ids: ['labels_1'] },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.assignDialogLabels'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.chatbots.assignDialogLabels(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chatbots.assignDialogLabels(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/dialog-labels/assign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chatbots.createDialogLabel sends POST with write permissions', async () => {
	const args: Parameters<typeof api.chatbots.createDialogLabel>[0] = {
		body: { emoji: 'emoji_1', name: 'Example' },
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.createDialogLabel'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.chatbots.createDialogLabel(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chatbots.createDialogLabel(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/dialog-labels',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chatbots.createOperatorGroup sends POST with write permissions', async () => {
	const args: Parameters<typeof api.chatbots.createOperatorGroup>[0] = {
		body: { name: 'Example' },
	};
	const expected = { success: false, data: { name: 'Example' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.createOperatorGroup'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.chatbots.createOperatorGroup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chatbots.createOperatorGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/operator-groups',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chatbots.deleteDialogLabel sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.chatbots.deleteDialogLabel>[0] = {
		dialog_label: 'dialog_label_1',
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.deleteDialogLabel'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.chatbots.deleteDialogLabel(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chatbots.deleteDialogLabel(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/dialog-labels/dialog_label_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.deleteOperatorGroup sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.chatbots.deleteOperatorGroup>[0] = {
		operator_group: 'operator_group_1',
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.deleteOperatorGroup'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.chatbots.deleteOperatorGroup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chatbots.deleteOperatorGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/operator-groups/operator_group_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.deleteOperatorGroupMember sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.chatbots.deleteOperatorGroupMember>[0] = {
		operator_group: 'operator_group_1',
		operator_group_member: 'operator_group_member_1',
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['chatbots.deleteOperatorGroupMember'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.chatbots.deleteOperatorGroupMember(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chatbots.deleteOperatorGroupMember(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/operator-groups/operator_group_1/members/operator_group_member_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.filterDialogs sends POST with read permissions', async () => {
	const args: Parameters<typeof api.chatbots.filterDialogs>[0] = {
		body: { filter: { type: 'and' } },
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.filterDialogs'].riskLevel).toBe(
		'read',
	);
	expect(await api.chatbots.filterDialogs(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/dialogs',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chatbots.getAccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chatbots.getAccount>[0] = {};
	const expected = {
		success: false,
		data: { tariff: { code: '123456' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.getAccount'].riskLevel).toBe('read');
	expect(await api.chatbots.getAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.getBots sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chatbots.getBots>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.getBots'].riskLevel).toBe('read');
	expect(await api.chatbots.getBots(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/bots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.getDialogLabels sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chatbots.getDialogLabels>[0] = {};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.getDialogLabels'].riskLevel).toBe(
		'read',
	);
	expect(await api.chatbots.getDialogLabels(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/dialog-labels',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.getDialogs sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chatbots.getDialogs>[0] = {};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.getDialogs'].riskLevel).toBe('read');
	expect(await api.chatbots.getDialogs(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/dialogs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.getOperatorCurrentStatistics sends POST with read permissions', async () => {
	const args: Parameters<typeof api.chatbots.getOperatorCurrentStatistics>[0] =
		{ operator: 1, body: { bot_ids: ['bots_1'] } };
	const expected = { success: false, data: { operator_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['chatbots.getOperatorCurrentStatistics'].riskLevel,
	).toBe('read');
	expect(await api.chatbots.getOperatorCurrentStatistics(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/operators/1/statistics/current',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chatbots.getOperatorGroupMembers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chatbots.getOperatorGroupMembers>[0] = {
		operator_group: 'operator_group_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['chatbots.getOperatorGroupMembers'].riskLevel,
	).toBe('read');
	expect(await api.chatbots.getOperatorGroupMembers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/operator-groups/operator_group_1/members',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.getOperatorGroups sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chatbots.getOperatorGroups>[0] = {};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.getOperatorGroups'].riskLevel).toBe(
		'read',
	);
	expect(await api.chatbots.getOperatorGroups(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/operator-groups',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.getOperatorPeriodStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chatbots.getOperatorPeriodStatistics>[0] = {
		operator: 1,
	};
	const expected = { success: false, data: { operator_id: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['chatbots.getOperatorPeriodStatistics'].riskLevel,
	).toBe('read');
	expect(await api.chatbots.getOperatorPeriodStatistics(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/operators/1/statistics/period',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.getOperators sends GET with read permissions', async () => {
	const args: Parameters<typeof api.chatbots.getOperators>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.getOperators'].riskLevel).toBe('read');
	expect(await api.chatbots.getOperators(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/operators',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('chatbots.updateDialogLabel sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.chatbots.updateDialogLabel>[0] = {
		dialog_label: 'dialog_label_1',
		body: { emoji: 'emoji_1', name: 'Example' },
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.updateDialogLabel'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.chatbots.updateDialogLabel(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chatbots.updateDialogLabel(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/dialog-labels/dialog_label_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('chatbots.updateOperatorGroup sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.chatbots.updateOperatorGroup>[0] = {
		operator_group: 'operator_group_1',
		body: { name: 'Example' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['chatbots.updateOperatorGroup'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.chatbots.updateOperatorGroup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.chatbots.updateOperatorGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/chatbots/operator-groups/operator_group_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.addCompanyEmail sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.addCompanyEmail>[0] = {
		companyId: 1,
		body: { email: 'member@example.com', isMain: false },
	};
	const expected = {
		id: 1,
		email: 'member@example.com',
		isMain: false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.addCompanyEmail'].riskLevel).toBe('write');
	await expect(readonly.crm.addCompanyEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.addCompanyEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/emails',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.addCompanyMessenger sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.addCompanyMessenger>[0] = {
		companyId: 1,
		body: { typeId: 1, login: 'login_1' },
	};
	const expected = {
		id: 1,
		typeId: 1,
		login: 'login_1',
		botId: 'botid_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.addCompanyMessenger'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.addCompanyMessenger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.addCompanyMessenger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/messengers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.addCompanyPhone sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.addCompanyPhone>[0] = {
		companyId: 1,
		body: { phone: '+12025550123', isMain: false },
	};
	const expected = { id: 1, phone: 1, isMain: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.addCompanyPhone'].riskLevel).toBe('write');
	await expect(readonly.crm.addCompanyPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.addCompanyPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/phones',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.addContactEmails sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.addContactEmails>[0] = {
		contactId: 1,
		body: { emails: [{ email: 'member@example.com', isMain: false }] },
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.addContactEmails'].riskLevel).toBe('write');
	await expect(readonly.crm.addContactEmails(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.addContactEmails(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/emails',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.addContactMessenger sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.addContactMessenger>[0] = {
		contactId: 1,
		body: { typeId: 1, login: 'login_1' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			typeId: 1,
			login: 'login_1',
			botId: 'botid_1',
			contactId: 'contactid_1',
			chatbotUrl: 'https://example.com/updates',
			isMainChatbot: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.addContactMessenger'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.addContactMessenger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.addContactMessenger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/messengers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.addContactPhone sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.addContactPhone>[0] = {
		contactId: 1,
		body: { phone: '+12025550123' },
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.addContactPhone'].riskLevel).toBe('write');
	await expect(readonly.crm.addContactPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.addContactPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/phones',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.addCustomTabAttributes sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.addCustomTabAttributes>[0] = {
		customTabId: 1,
		body: { entityType: 0, entityIds: [1] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.addCustomTabAttributes'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.addCustomTabAttributes(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.addCustomTabAttributes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/custom-tab/1/relation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.addProductSections sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.addProductSections>[0] = {
		productId: 1,
		body: { sections: [{ values: [{ status: 1 }] }] },
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.addProductSections'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.addProductSections(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.addProductSections(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/1/sections',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.addProductToDeal sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.addProductToDeal>[0] = {
		body: {
			productId: 1,
			dealId: 1,
			productPriceISO: 'pro',
			productPriceValue: 1,
		},
	};
	const expected = { status: 'success', data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.addProductToDeal'].riskLevel).toBe('write');
	await expect(readonly.crm.addProductToDeal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.addProductToDeal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/deals',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.approvePayment sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.approvePayment>[0] = { paymentId: 1 };
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.approvePayment'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.approvePayment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.approvePayment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/payments/1/approve',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.attachCallToDeal sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.attachCallToDeal>[0] = {
		dealId: 1,
		body: { callId: 1 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			integrationId: 1,
			integrationGroupId: 1,
			responsibleId: 1,
			externalCallId: 'externalcallid_1',
			phone: '+12025550123',
			callDuration: 1,
			callType: 0,
			state: 1,
			callRecordLink: 'callrecordlink_1',
			createdAt: '2026-01-02T00:00:00Z',
			contact: { id: 1, firstName: 'firstname_1', lastName: 'lastname_1' },
			deal: { id: 1, name: 'Example', sourceType: { id: 1, name: 'Example' } },
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.attachCallToDeal'].riskLevel).toBe('write');
	await expect(readonly.crm.attachCallToDeal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.attachCallToDeal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/attach-call',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.attachContactToCompany sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.attachContactToCompany>[0] = {
		contactId: 1,
		companyId: 1,
	};
	const expected = '_1' as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.attachContactToCompany'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.attachContactToCompany(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.attachContactToCompany(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/relation/1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.attachContactToDeal sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.attachContactToDeal>[0] = {
		dealId: 1,
		contactId: 1,
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.attachContactToDeal'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.attachContactToDeal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.attachContactToDeal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/contacts/1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.attachEntitiesToTask sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.attachEntitiesToTask>[0] = {
		taskId: 1,
		body: { connections: { dealIds: [1] } },
	};
	const expected = {
		success: false,
		data: { tasks: [], deals: [], contacts: [], subTasks: [] },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.attachEntitiesToTask'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.attachEntitiesToTask(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.attachEntitiesToTask(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/entity-attach',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.attachTagToContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.attachTagToContact>[0] = {
		tagId: 1,
		contactId: 1,
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.attachTagToContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.attachTagToContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.attachTagToContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contact-tags/1/contact/1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.batchAddCompanyEmails sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.batchAddCompanyEmails>[0] = {
		companyId: 1,
		body: { emails: [{ email: 'member@example.com', isMain: false }] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.batchAddCompanyEmails'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.batchAddCompanyEmails(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.batchAddCompanyEmails(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/emails/batch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.batchAddCompanyMessengers sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.batchAddCompanyMessengers>[0] = {
		companyId: 1,
		body: { messengers: [{ typeId: 1, login: 'login_1' }] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.batchAddCompanyMessengers'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.batchAddCompanyMessengers(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.batchAddCompanyMessengers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/messengers/batch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.batchAddCompanyPhones sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.batchAddCompanyPhones>[0] = {
		companyId: 1,
		body: { phones: [{ phone: '+12025550123', isMain: false }] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.batchAddCompanyPhones'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.batchAddCompanyPhones(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.batchAddCompanyPhones(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/phones/batch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.batchCreateAttachments sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.batchCreateAttachments>[0] = {
		body: {
			attachments: [{ link: 'link_1', entityType: 'task', entityId: 1 }],
		},
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.batchCreateAttachments'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.batchCreateAttachments(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.batchCreateAttachments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/attachments/batch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.batchDeleteCompanies sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.batchDeleteCompanies>[0] = {
		body: { companyIds: [1] },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.batchDeleteCompanies'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.batchDeleteCompanies(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.batchDeleteCompanies(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/batch-delete',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.batchSetCompanyAttributeValues sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.batchSetCompanyAttributeValues>[0] = {
		companyId: 1,
		body: { attributesValues: [{ attributeId: 1, value: 'value_1' }] },
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		sendpulseEndpointMeta['crm.batchSetCompanyAttributeValues'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.crm.batchSetCompanyAttributeValues(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.batchSetCompanyAttributeValues(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/attributes/batch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.batchSetContactAttributeValues sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.batchSetContactAttributeValues>[0] = {
		contactId: 1,
		body: { attributesValues: [{ attributeId: 1, value: 'value_1' }] },
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		sendpulseEndpointMeta['crm.batchSetContactAttributeValues'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.crm.batchSetContactAttributeValues(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.batchSetContactAttributeValues(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/attributes/batch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.cancelPayment sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.cancelPayment>[0] = { paymentId: 1 };
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.cancelPayment'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.cancelPayment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.cancelPayment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/payments/1/cancel',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.changeChecklistItemOrder sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.changeChecklistItemOrder>[0] = {
		checklistId: 1,
		itemId: 1,
		body: { order: 1 },
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.changeChecklistItemOrder'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.changeChecklistItemOrder(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.changeChecklistItemOrder(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/checklists/1/items/1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.changeDealPipeline sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.changeDealPipeline>[0] = {
		dealId: 1,
		body: { pipelineId: 1, stepId: 1 },
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.changeDealPipeline'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.changeDealPipeline(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.changeDealPipeline(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/change-pipeline',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.changeTaskOrder sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.changeTaskOrder>[0] = {
		taskId: 1,
		stepId: 1,
		body: { order: 1 },
	};
	const expected = { success: false, data: { order: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.changeTaskOrder'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.changeTaskOrder(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.changeTaskOrder(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/steps/1/order',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createAttachment sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createAttachment>[0] = {
		body: { link: 'link_1', entityType: 'task', entityId: 1 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			link: 'link_1',
			entityId: 1,
			entityType: 'task',
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createAttachment'].riskLevel).toBe('write');
	await expect(readonly.crm.createAttachment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createAttachment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/attachments',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createBoard sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createBoard>[0] = {
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			userId: 1,
			order: 1,
			steps: [],
			attributes: [],
			settings: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createBoard'].riskLevel).toBe('write');
	await expect(readonly.crm.createBoard(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createBoard(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/boards',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createBoardAttribute sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createBoardAttribute>[0] = {
		boardId: 1,
		body: { name: 'Example', type: 0, mandatory: false },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			type: 0,
			mandatory: false,
			options: [],
			status: 1,
			order: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createBoardAttribute'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createBoardAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createBoardAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/boards/1/attributes',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createBoardStep sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createBoardStep>[0] = {
		boardId: 1,
		body: { name: 'Example', color: 'color_1' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			color: 'color_1',
			order: 1,
			boardId: 1,
			addEndHours: 1,
			notifyIn: 'notifyin_1',
			description: 'Example',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createBoardStep'].riskLevel).toBe('write');
	await expect(readonly.crm.createBoardStep(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createBoardStep(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/boards/1/steps',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createChecklistItem sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createChecklistItem>[0] = {
		checklistId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: { id: 1, responsibleId: 1, name: 'Example', order: 1, isDone: false },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createChecklistItem'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createChecklistItem(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createChecklistItem(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/checklists/1/items',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createCompany sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createCompany>[0] = {
		body: { companyName: 'companyname_1' },
	};
	const expected = {
		id: 1,
		companyName: 'companyname_1',
		responsibleId: 1,
		address: 'address_1',
		annualBusinessVolume: 1,
		currency: 'USD',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createCompany'].riskLevel).toBe('write');
	await expect(readonly.crm.createCompany(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createCompany(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createCompanyAttribute sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createCompanyAttribute>[0] = {
		body: { name: 'Example', type: 0 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			status: 1,
			type: 0,
			order: 1,
			options: [],
			mandatory: false,
			default: false,
			contactCardShow: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createCompanyAttribute'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createCompanyAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createCompanyAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/attributes',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createCompanyComment sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createCompanyComment>[0] = {
		companyId: 1,
		body: { message: 'message_1' },
	};
	const expected = {
		id: 1,
		userId: 1,
		eventData: { text: 'Example' },
		eventTime: '2026-01-02T00:00:00Z',
		createdAt: '2026-01-02T00:00:00Z',
		updatedAt: '2026-01-02T00:00:00Z',
		attachments: [],
		parentId: 1,
		childCount: 1,
		childUsers: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createCompanyComment'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createCompanyComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createCompanyComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/comments',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createContact>[0] = {
		body: { firstName: 'firstname_1' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			userId: 1,
			responsibleId: 1,
			firstName: 'firstname_1',
			lastName: 'lastname_1',
			tags: [],
			phones: [],
			emails: [],
			messengers: [],
			attributes: [],
			contactSource: [],
			dealsQty: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			integration: {
				id: 1,
				name: 'Example',
				status: 1,
				groupKey: 'groupkey_1',
			},
			contactPopupSettings: [],
			attachments: [],
			tasks: [],
			nps: [],
			location: [],
			companies: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createContact'].riskLevel).toBe('write');
	await expect(readonly.crm.createContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createContactAttribute sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createContactAttribute>[0] = {
		body: { name: 'Example', type: 0 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			status: 1,
			type: 0,
			order: 1,
			options: [],
			mandatory: false,
			default: false,
			contactCardShow: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createContactAttribute'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createContactAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createContactAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/attributes',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createContactComment sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createContactComment>[0] = {
		contactId: 1,
		body: { message: 'message_1' },
	};
	const expected = {
		id: 1,
		userId: 1,
		eventData: { text: 'Example' },
		eventTime: '2026-01-02T00:00:00Z',
		createdAt: '2026-01-02T00:00:00Z',
		updatedAt: '2026-01-02T00:00:00Z',
		attachments: [],
		parentId: 1,
		childCount: 1,
		childUsers: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createContactComment'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createContactComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createContactComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/comments',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createContactLegacy sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createContactLegacy>[0] = {
		body: { firstName: 'firstname_1' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			userId: 1,
			responsibleId: 1,
			firstName: 'firstname_1',
			lastName: 'lastname_1',
			tags: [],
			phones: [],
			emails: [],
			messengers: [],
			attributes: [],
			contactSource: [],
			dealsQty: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			integration: {
				id: 1,
				name: 'Example',
				status: 1,
				groupKey: 'groupkey_1',
			},
			contactPopupSettings: [],
			attachments: [],
			tasks: [],
			nps: [],
			location: [],
			companies: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createContactLegacy'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createContactLegacy(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createContactLegacy(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createContactTag sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createContactTag>[0] = {
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			colorBackground: 'colorbackground_1',
			colorText: 'colortext_1',
			contactCount: 1,
			taskCount: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createContactTag'].riskLevel).toBe('write');
	await expect(readonly.crm.createContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contact-tags',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createCustomTab sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createCustomTab>[0] = {
		body: { entityType: 0, name: 'Example' },
	};
	const expected = {
		id: 1,
		userId: 1,
		name: 'Example',
		order: 1,
		isVisible: false,
		isDefault: false,
		type: 0,
		entityType: 0,
		entityId: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createCustomTab'].riskLevel).toBe('write');
	await expect(readonly.crm.createCustomTab(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createCustomTab(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/custom-tab',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createDeal sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createDeal>[0] = {
		body: { pipelineId: 1, stepId: 1 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			pipelineId: 1,
			status: 1,
			stepId: 1,
			name: 'Example',
			responsibleId: 1,
			number: 1,
			price: 1,
			currency: 'USD',
			sourceType: { id: 1, name: 'Example' },
			sourceId: 1,
			order: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			commentsCount: 1,
			integration: {
				id: 1,
				name: 'Example',
				status: 1,
				groupKey: 'groupkey_1',
			},
			isAutoUpdatePrice: false,
			hasExpense: false,
			profit: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createDeal'].riskLevel).toBe('write');
	await expect(readonly.crm.createDeal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createDeal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createDealAttribute sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createDealAttribute>[0] = {
		pipelineId: 1,
		body: { name: 'Example', type: 0 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			status: 1,
			type: 0,
			order: 1,
			options: [],
			mandatory: false,
			default: false,
			contactCardShow: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createDealAttribute'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createDealAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createDealAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/attributes',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createDealComment sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createDealComment>[0] = {
		dealId: 1,
		body: { message: 'message_1' },
	};
	const expected = {
		id: 1,
		userId: 1,
		eventData: { text: 'Example' },
		eventTime: '2026-01-02T00:00:00Z',
		createdAt: '2026-01-02T00:00:00Z',
		updatedAt: '2026-01-02T00:00:00Z',
		attachments: [],
		parentId: 1,
		childCount: 1,
		childUsers: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createDealComment'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createDealComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createDealComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/comments',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createDealExpense sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createDealExpense>[0] = {
		body: { deal_id: 1, name: 'Example', amount: 1 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			deal_id: 1,
			dealExpenseTypeId: 1,
			name: 'Example',
			amount: 1,
			currency: 'USD',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createDealExpense'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createDealExpense(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createDealExpense(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deal-expenses',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createFailReason sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createFailReason>[0] = {
		pipelineId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			pipelineId: 1,
			name: 'Example',
			isEnabled: false,
			order: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createFailReason'].riskLevel).toBe('write');
	await expect(readonly.crm.createFailReason(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createFailReason(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/fail-reasons',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createManagerSettings sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createManagerSettings>[0] = {
		body: { sectionId: 1 },
	};
	const expected = {
		id: 1,
		responsibleIds: [],
		sectionId: 1,
		userId: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createManagerSettings'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createManagerSettings(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createManagerSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/manager-settings',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createPayment sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.createPayment>[0] = {
		body: { contactId: 1, description: 'Example', price: 1, currency: 'USD' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			price: { amount: 1, currency: 'USD' },
			status: 100,
			paymentMethod: 'YooMoney',
			merchantUuid: 'merchantuuid_1',
			merchantName: 'merchantname_1',
			paymentDescription: 'paymentdescription_1',
			orderId: 'orderid_1',
			createdAt: '2026-01-02T00:00:00Z',
			promoCode: 'promocode_1',
			promoCodeDiscount: 1,
			promoCodeType: 'promocodetype_1',
			additionalData: {},
			originalService: 'messenger',
			items: [],
			contactId: 1,
			dealId: 1,
			userId: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.createPayment'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.createPayment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createPayment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/payments',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createPipeline sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createPipeline>[0] = {
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			userId: 1,
			name: 'Example',
			order: 1,
			steps: [],
			settings: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createPipeline'].riskLevel).toBe('write');
	await expect(readonly.crm.createPipeline(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createPipeline(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createPipelineStep sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createPipelineStep>[0] = {
		pipelineId: 1,
		body: { name: 'Example', order: 1, color: 'color_1' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			pipelineId: 1,
			name: 'Example',
			order: 1,
			color: 'color_1',
			addEndHours: 1,
			notifyIn: '15min',
			description: 'Example',
			productRequired: false,
			productSumMatchesDealSum: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createPipelineStep'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createPipelineStep(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createPipelineStep(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/steps',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createProduct sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createProduct>[0] = {
		body: {
			name: 'Example',
			type: 1,
			categoryId: 1,
			availability: 1,
			visible: 0,
		},
	};
	const expected = {
		status: 'success',
		data: {
			id: 1,
			name: 'Example',
			description: 'Example',
			shortDescription: 'shortdescription_1',
			images: [],
			vendorCode: 'vendorcode_1',
			type: 1,
			categoryId: 1,
			categoryName: 'categoryname_1',
			balance: { type: 1, value: 1 },
			availability: 1,
			visible: false,
			userId: 1,
			seo: { name: 'Example', description: 'Example', keys: 'keys_1' },
			prices: [],
			sections: [],
			categorySections: [],
			productType: 1,
			digitalInfo: {
				productLink: 'productlink_1',
				productLinkPreview: 'productlinkpreview_1',
				isProductLinkExternal: false,
				isProductLinkPreviewExternal: false,
			},
			dimensions: { weight: { value: 'value_1' } },
			attributes: [],
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createProduct'].riskLevel).toBe('write');
	await expect(readonly.crm.createProduct(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createProduct(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createProductCategory sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createProductCategory>[0] = {
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: { id: 1, userId: 1, name: 'Example', parentId: 1, sections: [] },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createProductCategory'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createProductCategory(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createProductCategory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/categories',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createTask sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createTask>[0] = {
		body: { boardId: 1, stepId: 1, priority: 0 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			responsibleId: 1,
			parentId: 1,
			boardId: 1,
			stepId: 1,
			priority: 0,
			sourceType: { id: 1, name: 'Example' },
			order: 1,
			alert: 'alert_1',
			type: 1,
			startAt: '2026-01-02T00:00:00Z',
			finishAt: '2026-01-02T00:00:00Z',
			repeat: 0,
			observers: [],
			checklists: { option: 'option_1', data: [] },
			attachments: [],
			tags: [],
			deals: [],
			tasks: [],
			subTasks: [],
			contacts: [],
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			endedAt: 'endedat_1',
			status: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createTask'].riskLevel).toBe('write');
	await expect(readonly.crm.createTask(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createTask(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createTaskChecklist sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createTaskChecklist>[0] = {
		taskId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: { id: 1, name: 'Example', taskId: 1, order: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createTaskChecklist'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createTaskChecklist(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createTaskChecklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/checklists/single',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createTaskChecklists sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createTaskChecklists>[0] = {
		taskId: 1,
		body: { checklists: [{ name: 'Example' }] },
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createTaskChecklists'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createTaskChecklists(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createTaskChecklists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/checklists',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createTaskComment sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createTaskComment>[0] = {
		taskId: 1,
		body: { message: 'message_1' },
	};
	const expected = {
		id: 1,
		userId: 1,
		eventData: { text: 'Example' },
		eventTime: '2026-01-02T00:00:00Z',
		createdAt: '2026-01-02T00:00:00Z',
		updatedAt: '2026-01-02T00:00:00Z',
		attachments: [],
		parentId: 1,
		childCount: 1,
		childUsers: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createTaskComment'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.createTaskComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createTaskComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/comments',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.createTaskTag sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.createTaskTag>[0] = {
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			colorBackground: 'colorbackground_1',
			colorText: 'colortext_1',
			contactCount: 1,
			taskCount: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.createTaskTag'].riskLevel).toBe('write');
	await expect(readonly.crm.createTaskTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.createTaskTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/task-tags',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.deleteAttachment sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteAttachment>[0] = {
		attachmentId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteAttachment'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteAttachment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteAttachment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/attachments/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteChecklistItem sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteChecklistItem>[0] = {
		checklistId: 1,
		itemId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteChecklistItem'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteChecklistItem(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteChecklistItem(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/checklists/1/items/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteCompany sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteCompany>[0] = { companyId: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteCompany'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteCompany(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteCompany(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteCompanyAttribute sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteCompanyAttribute>[0] = {
		attributeId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteCompanyAttribute'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteCompanyAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteCompanyAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/attributes/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteCompanyAttributeValue sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteCompanyAttributeValue>[0] = {
		companyId: 1,
		attributeId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		sendpulseEndpointMeta['crm.deleteCompanyAttributeValue'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.crm.deleteCompanyAttributeValue(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteCompanyAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/attributes/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteCompanyComment sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteCompanyComment>[0] = {
		companyId: 1,
		commentId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteCompanyComment'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteCompanyComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteCompanyComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/comments/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteCompanyEmail sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteCompanyEmail>[0] = {
		companyId: 1,
		emailId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteCompanyEmail'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteCompanyEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteCompanyEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/emails/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteCompanyMessenger sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteCompanyMessenger>[0] = {
		companyId: 1,
		messengerId: 1,
	};
	const expected = '_1' as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.deleteCompanyMessenger'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteCompanyMessenger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteCompanyMessenger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/messengers/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteCompanyPhone sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteCompanyPhone>[0] = {
		companyId: 1,
		phoneId: 1,
	};
	const expected = '_1' as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.deleteCompanyPhone'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteCompanyPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteCompanyPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/phones/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteContact sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteContact>[0] = { contactId: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteContactAttribute sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteContactAttribute>[0] = {
		attributeId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteContactAttribute'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteContactAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteContactAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/attributes/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteContactAttributeValue sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteContactAttributeValue>[0] = {
		contactId: 1,
		attributeId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		sendpulseEndpointMeta['crm.deleteContactAttributeValue'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.crm.deleteContactAttributeValue(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteContactAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/attributes/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteContactComment sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteContactComment>[0] = {
		contactId: 1,
		commentId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteContactComment'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteContactComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteContactComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/comments/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteContactEmail sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteContactEmail>[0] = {
		contactId: 1,
		emailId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteContactEmail'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteContactEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteContactEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/emails/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteContactMessenger sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteContactMessenger>[0] = {
		contactId: 1,
		messengerId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteContactMessenger'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteContactMessenger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteContactMessenger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/messengers/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteContactPhone sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteContactPhone>[0] = {
		contactId: 1,
		phoneId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteContactPhone'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteContactPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteContactPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/phones/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteContactTag sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteContactTag>[0] = { tagId: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteContactTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contact-tags/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteCustomTab sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteCustomTab>[0] = {
		customTabId: 1,
		body: { entityType: 0 },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteCustomTab'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteCustomTab(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteCustomTab(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/custom-tab/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.deleteDeal sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteDeal>[0] = { dealId: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteDeal'].riskLevel).toBe('destructive');
	await expect(readonly.crm.deleteDeal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteDeal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteDealAttribute sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteDealAttribute>[0] = {
		pipelineId: 1,
		attributeId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteDealAttribute'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteDealAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteDealAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/attributes/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteDealAttributeValue sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteDealAttributeValue>[0] = {
		dealId: 1,
		attributeId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteDealAttributeValue'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteDealAttributeValue(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteDealAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/attributes/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteDealComment sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteDealComment>[0] = {
		dealId: 1,
		commentId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteDealComment'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteDealComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteDealComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/comments/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteDealExpense sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteDealExpense>[0] = { id: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteDealExpense'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteDealExpense(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteDealExpense(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deal-expenses/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteDealExpiration sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteDealExpiration>[0] = {
		dealId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteDealExpiration'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteDealExpiration(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteDealExpiration(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/expiration',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteFailReason sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteFailReason>[0] = {
		pipelineId: 1,
		reasonId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteFailReason'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteFailReason(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteFailReason(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/fail-reasons/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteManagerSettings sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteManagerSettings>[0] = { id: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteManagerSettings'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteManagerSettings(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteManagerSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/manager-settings/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deletePipelineStep sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deletePipelineStep>[0] = {
		pipelineId: 1,
		stepId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deletePipelineStep'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deletePipelineStep(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deletePipelineStep(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/steps/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteProduct sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteProduct>[0] = { productId: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteProduct'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteProduct(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteProduct(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteProductCategory sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteProductCategory>[0] = {
		categoryId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteProductCategory'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteProductCategory(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteProductCategory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/categories/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteProductSection sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteProductSection>[0] = {
		productId: 1,
		sectionId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteProductSection'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteProductSection(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteProductSection(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/1/sections/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteTask sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteTask>[0] = { taskId: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteTask'].riskLevel).toBe('destructive');
	await expect(readonly.crm.deleteTask(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteTask(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteTaskAttributeValue sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteTaskAttributeValue>[0] = {
		boardId: 1,
		attributeId: 1,
		valueId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteTaskAttributeValue'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteTaskAttributeValue(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteTaskAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/1/attributes/1/values/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteTaskChecklist sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteTaskChecklist>[0] = {
		taskId: 1,
		checklistId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteTaskChecklist'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteTaskChecklist(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteTaskChecklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/checklists/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteTaskComment sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteTaskComment>[0] = {
		taskId: 1,
		commentId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteTaskComment'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteTaskComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteTaskComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/comments/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.deleteTaskTag sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.deleteTaskTag>[0] = { tagId: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.deleteTaskTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.deleteTaskTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.deleteTaskTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/task-tags/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.detachContactFromCompany sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.detachContactFromCompany>[0] = {
		contactId: 1,
		companyId: 1,
	};
	const expected = '_1' as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.detachContactFromCompany'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.detachContactFromCompany(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.detachContactFromCompany(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/relation/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.detachContactFromDeal sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.detachContactFromDeal>[0] = {
		dealId: 1,
		contactId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.detachContactFromDeal'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.detachContactFromDeal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.detachContactFromDeal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/contacts/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.detachContactFromTask sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.detachContactFromTask>[0] = {
		taskId: 1,
		contactId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.detachContactFromTask'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.detachContactFromTask(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.detachContactFromTask(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/task-contacts/1/contact/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.detachDealFromTask sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.detachDealFromTask>[0] = {
		taskId: 1,
		dealId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.detachDealFromTask'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.detachDealFromTask(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.detachDealFromTask(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/task-deals/1/deal/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.detachTagFromContact sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.detachTagFromContact>[0] = {
		tagId: 1,
		contactId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.detachTagFromContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.detachTagFromContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.detachTagFromContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contact-tags/1/contact/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.detachTagFromTask sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.detachTagFromTask>[0] = {
		tagId: 1,
		taskId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.detachTagFromTask'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.detachTagFromTask(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.detachTagFromTask(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/task-tags/1/task/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.detachTaskFromTask sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.detachTaskFromTask>[0] = {
		taskHeadId: 1,
		taskId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.detachTaskFromTask'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.detachTaskFromTask(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.detachTaskFromTask(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/task-to-task/1/task/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.generateContactPaymentLink sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.generateContactPaymentLink>[0] = {
		body: {
			paymentCategory: 1,
			paymentType: 'YooMoney',
			paymentId: 'paymentid_1',
			contactId: 1,
			pipelineId: 1,
			stepId: 1,
			price: 1,
			currency: 'USD',
			description: 'Example',
			untilDate: 'untildate_1',
		},
	};
	const expected = { success: false, data: { link: 'link_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['crm.generateContactPaymentLink'].riskLevel,
	).toBe('destructive');
	await expect(readonly.crm.generateContactPaymentLink(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.generateContactPaymentLink(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/payments/contact-generate-payment-link',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.generateDealPaymentLink sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.generateDealPaymentLink>[0] = {
		body: {
			paymentCategory: 1,
			paymentType: 'YooMoney',
			paymentId: 'paymentid_1',
			contactId: 1,
			pipelineId: 1,
			stepId: 1,
			price: 1,
			currency: 'USD',
			description: 'Example',
			untilDate: 'untildate_1',
		},
	};
	const expected = { success: false, data: { link: 'link_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.generateDealPaymentLink'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.generateDealPaymentLink(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.generateDealPaymentLink(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/payments/deal-generate-payment-link',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.getBoard sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getBoard>[0] = { boardId: 1 };
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			userId: 1,
			order: 1,
			steps: [],
			attributes: [],
			settings: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getBoard'].riskLevel).toBe('read');
	expect(await api.crm.getBoard(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/boards/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getCategoryProduct sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getCategoryProduct>[0] = {
		categoryId: 1,
		productId: 1,
	};
	const expected = {
		status: 'success',
		data: {
			id: 1,
			name: 'Example',
			description: 'Example',
			shortDescription: 'shortdescription_1',
			images: [],
			vendorCode: 'vendorcode_1',
			type: 1,
			categoryId: 1,
			categoryName: 'categoryname_1',
			balance: { type: 1, value: 1 },
			availability: 1,
			visible: false,
			userId: 1,
			seo: { name: 'Example', description: 'Example', keys: 'keys_1' },
			prices: [],
			sections: [],
			categorySections: [],
			productType: 1,
			digitalInfo: {
				productLink: 'productlink_1',
				productLinkPreview: 'productlinkpreview_1',
				isProductLinkExternal: false,
				isProductLinkPreviewExternal: false,
			},
			dimensions: { weight: { value: 'value_1' } },
			attributes: [],
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getCategoryProduct'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.getCategoryProduct(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/categories/1/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getCompany sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getCompany>[0] = { companyId: 1 };
	const expected = {
		id: 1,
		companyName: 'companyname_1',
		responsibleId: 1,
		address: 'address_1',
		annualBusinessVolume: 1,
		currency: 'USD',
		messengers: [],
		phones: [],
		emails: [],
		attributes: [],
		contacts: [],
		attachments: [],
		createdAt: '2026-01-02T00:00:00Z',
		updatedAt: '2026-01-02T00:00:00Z',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getCompany'].riskLevel).toBe('read');
	expect(await api.crm.getCompany(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getCompanyHistory sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getCompanyHistory>[0] = {
		companyId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getCompanyHistory'].riskLevel).toBe('read');
	expect(await api.crm.getCompanyHistory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/history',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getContact>[0] = { contactId: 1 };
	const expected = {
		success: false,
		data: {
			id: 1,
			userId: 1,
			responsibleId: 1,
			firstName: 'firstname_1',
			lastName: 'lastname_1',
			tags: [],
			phones: [],
			emails: [],
			messengers: [],
			attributes: [],
			contactSource: [],
			dealsQty: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			integration: {
				id: 1,
				name: 'Example',
				status: 1,
				groupKey: 'groupkey_1',
			},
			contactPopupSettings: [],
			attachments: [],
			tasks: [],
			nps: [],
			location: [],
			companies: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getContact'].riskLevel).toBe('read');
	expect(await api.crm.getContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getContactByExternalId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getContactByExternalId>[0] = {
		externalContactId: 'externalcontactid_1',
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			userId: 1,
			responsibleId: 1,
			firstName: 'firstname_1',
			lastName: 'lastname_1',
			tags: [],
			phones: [],
			emails: [],
			messengers: [],
			attributes: [],
			contactSource: [],
			dealsQty: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			integration: {
				id: 1,
				name: 'Example',
				status: 1,
				groupKey: 'groupkey_1',
			},
			contactPopupSettings: [],
			attachments: [],
			tasks: [],
			nps: [],
			location: [],
			companies: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getContactByExternalId'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.getContactByExternalId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/external/externalcontactid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getContactByMessengerContactId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getContactByMessengerContactId>[0] = {
		messengerContactId: 'messengercontactid_1',
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			userId: 1,
			responsibleId: 1,
			firstName: 'firstname_1',
			lastName: 'lastname_1',
			tags: [],
			phones: [],
			emails: [],
			messengers: [],
			attributes: [],
			contactSource: [],
			dealsQty: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			integration: {
				id: 1,
				name: 'Example',
				status: 1,
				groupKey: 'groupkey_1',
			},
			contactPopupSettings: [],
			attachments: [],
			tasks: [],
			nps: [],
			location: [],
			companies: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['crm.getContactByMessengerContactId'].riskLevel,
	).toBe('read');
	expect(await api.crm.getContactByMessengerContactId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/messenger-external/messengercontactid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getContactEduStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getContactEduStatistics>[0] = {
		contactId: 1,
	};
	const expected = {
		data: { schools: [], groups: [], responsible: [] },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getContactEduStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.getContactEduStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/edu-statistic',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getContactHistory sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getContactHistory>[0] = {
		contactId: 1,
		fromDate: 'fromdate_1',
		toDate: 'todate_1',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getContactHistory'].riskLevel).toBe('read');
	expect(await api.crm.getContactHistory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/history',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ fromDate: ['fromdate_1'], toDate: ['todate_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getDeal sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getDeal>[0] = { dealId: 1 };
	const expected = {
		success: false,
		data: {
			id: 1,
			pipelineId: 1,
			status: 1,
			stepId: 1,
			name: 'Example',
			responsibleId: 1,
			number: 1,
			price: 1,
			currency: 'USD',
			sourceType: { id: 1, name: 'Example' },
			sourceId: 1,
			order: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			commentsCount: 1,
			integration: {
				id: 1,
				name: 'Example',
				status: 1,
				groupKey: 'groupkey_1',
			},
			isAutoUpdatePrice: false,
			hasExpense: false,
			profit: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getDeal'].riskLevel).toBe('read');
	expect(await api.crm.getDeal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getDealExpense sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getDealExpense>[0] = { id: 1 };
	const expected = {
		success: false,
		data: {
			id: 1,
			deal_id: 1,
			dealExpenseTypeId: 1,
			name: 'Example',
			amount: 1,
			currency: 'USD',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getDealExpense'].riskLevel).toBe('read');
	expect(await api.crm.getDealExpense(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deal-expenses/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getDealHistory sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getDealHistory>[0] = {
		dealId: 1,
		fromDate: 'fromdate_1',
		toDate: 'todate_1',
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getDealHistory'].riskLevel).toBe('read');
	expect(await api.crm.getDealHistory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/history',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ fromDate: ['fromdate_1'], toDate: ['todate_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getManagerSettingsBySection sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getManagerSettingsBySection>[0] = {
		id: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['crm.getManagerSettingsBySection'].riskLevel,
	).toBe('read');
	expect(await api.crm.getManagerSettingsBySection(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/manager-settings/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getPipeline sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getPipeline>[0] = { pipelineId: 1 };
	const expected = {
		success: false,
		data: {
			id: 1,
			userId: 1,
			name: 'Example',
			order: 1,
			steps: [],
			settings: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getPipeline'].riskLevel).toBe('read');
	expect(await api.crm.getPipeline(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getProduct sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getProduct>[0] = { productId: 1 };
	const expected = {
		status: 'success',
		data: {
			id: 1,
			name: 'Example',
			description: 'Example',
			shortDescription: 'shortdescription_1',
			images: [],
			vendorCode: 'vendorcode_1',
			type: 1,
			categoryId: 1,
			categoryName: 'categoryname_1',
			balance: { type: 1, value: 1 },
			availability: 1,
			visible: false,
			userId: 1,
			seo: { name: 'Example', description: 'Example', keys: 'keys_1' },
			prices: [],
			sections: [],
			categorySections: [],
			productType: 1,
			digitalInfo: {
				productLink: 'productlink_1',
				productLinkPreview: 'productlinkpreview_1',
				isProductLinkExternal: false,
				isProductLinkPreviewExternal: false,
			},
			dimensions: { weight: { value: 'value_1' } },
			attributes: [],
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getProduct'].riskLevel).toBe('read');
	expect(await api.crm.getProduct(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getTask sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getTask>[0] = { taskId: 1 };
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			responsibleId: 1,
			parentId: 1,
			boardId: 1,
			stepId: 1,
			priority: 0,
			sourceType: { id: 1, name: 'Example' },
			order: 1,
			alert: 'alert_1',
			type: 1,
			startAt: '2026-01-02T00:00:00Z',
			finishAt: '2026-01-02T00:00:00Z',
			repeat: 0,
			observers: [],
			checklists: { option: 'option_1', data: [] },
			attachments: [],
			tags: [],
			deals: [],
			tasks: [],
			subTasks: [],
			contacts: [],
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			endedAt: 'endedat_1',
			status: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getTask'].riskLevel).toBe('read');
	expect(await api.crm.getTask(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.getTaskHistory sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.getTaskHistory>[0] = {
		taskId: 1,
		fromDate: 'fromdate_1',
		toDate: 'todate_1',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.getTaskHistory'].riskLevel).toBe('read');
	expect(await api.crm.getTaskHistory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/history',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ fromDate: ['fromdate_1'], toDate: ['todate_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listBoardAttributes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listBoardAttributes>[0] = {
		boardId: 1,
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listBoardAttributes'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listBoardAttributes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/boards/1/attributes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listBoards sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listBoards>[0] = {};
	const expected = { success: false, data: { data: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listBoards'].riskLevel).toBe('read');
	expect(await api.crm.listBoards(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/boards',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listCalls sends POST with read permissions', async () => {
	const args: Parameters<typeof api.crm.listCalls>[0] = {
		body: { from: '+12025550123' },
	};
	const expected = { success: false, data: { total: 1, list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listCalls'].riskLevel).toBe('read');
	expect(await api.crm.listCalls(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/telephony/calls/get-list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.listCompanyAttributeValues sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listCompanyAttributeValues>[0] = {
		companyId: 1,
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['crm.listCompanyAttributeValues'].riskLevel,
	).toBe('read');
	expect(await api.crm.listCompanyAttributeValues(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/attributes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listCompanyAttributes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listCompanyAttributes>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listCompanyAttributes'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listCompanyAttributes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/attributes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listCompanyComments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listCompanyComments>[0] = {
		companyId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listCompanyComments'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listCompanyComments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/comments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listCompanyEmails sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listCompanyEmails>[0] = {
		companyId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listCompanyEmails'].riskLevel).toBe('read');
	expect(await api.crm.listCompanyEmails(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/emails',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listCompanyMessengers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listCompanyMessengers>[0] = {
		companyId: 1,
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listCompanyMessengers'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listCompanyMessengers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/messengers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listCompanyPhones sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listCompanyPhones>[0] = {
		companyId: 1,
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listCompanyPhones'].riskLevel).toBe('read');
	expect(await api.crm.listCompanyPhones(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/phones',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listContactAttributeValues sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listContactAttributeValues>[0] = {
		contactId: 1,
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['crm.listContactAttributeValues'].riskLevel,
	).toBe('read');
	expect(await api.crm.listContactAttributeValues(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/attributes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listContactAttributes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listContactAttributes>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listContactAttributes'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listContactAttributes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/attributes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listContactCalls sends POST with read permissions', async () => {
	const args: Parameters<typeof api.crm.listContactCalls>[0] = {
		contactId: 1,
		body: { from: '+12025550123' },
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listContactCalls'].riskLevel).toBe('read');
	expect(await api.crm.listContactCalls(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/get-calls',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.listContactComments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listContactComments>[0] = {
		contactId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listContactComments'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listContactComments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/comments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listContactDealProducts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listContactDealProducts>[0] = {
		contactId: 1,
	};
	const expected = { status: 'success', data: {} } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listContactDealProducts'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listContactDealProducts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/contacts/1/deals',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listContactDeals sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listContactDeals>[0] = { contactId: 1 };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listContactDeals'].riskLevel).toBe('read');
	expect(await api.crm.listContactDeals(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/deals',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listContactEduPayments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listContactEduPayments>[0] = {
		contactId: 1,
	};
	const expected = { data: { list: [], total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listContactEduPayments'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listContactEduPayments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/edu-payments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listContactPayments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listContactPayments>[0] = {
		contactId: 1,
	};
	const expected = { success: false, data: { list: [], total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listContactPayments'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listContactPayments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/payments/contacts/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listContactTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listContactTags>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listContactTags'].riskLevel).toBe('read');
	expect(await api.crm.listContactTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contact-tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listCustomTabs sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listCustomTabs>[0] = {};
	const expected = {
		contact: [],
		pipeline: [],
		board: [],
		company: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listCustomTabs'].riskLevel).toBe('read');
	expect(await api.crm.listCustomTabs(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/custom-tab',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listDealAttributeValues sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listDealAttributeValues>[0] = {
		dealId: 1,
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listDealAttributeValues'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listDealAttributeValues(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/attributes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listDealAttributes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listDealAttributes>[0] = {
		pipelineId: 1,
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listDealAttributes'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listDealAttributes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/attributes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listDealAttributesByPipeline sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listDealAttributesByPipeline>[0] = {
		pipelineId: 1,
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['crm.listDealAttributesByPipeline'].riskLevel,
	).toBe('read');
	expect(await api.crm.listDealAttributesByPipeline(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/attributes/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listDealCalls sends POST with read permissions', async () => {
	const args: Parameters<typeof api.crm.listDealCalls>[0] = {
		dealId: 1,
		body: { from: '+12025550123' },
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listDealCalls'].riskLevel).toBe('read');
	expect(await api.crm.listDealCalls(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/get-calls',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.listDealComments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listDealComments>[0] = {
		dealId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listDealComments'].riskLevel).toBe('read');
	expect(await api.crm.listDealComments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/comments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listDealContacts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listDealContacts>[0] = { dealId: 1 };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listDealContacts'].riskLevel).toBe('read');
	expect(await api.crm.listDealContacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/contacts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listDealExpenses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listDealExpenses>[0] = { dealId: 1 };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listDealExpenses'].riskLevel).toBe('read');
	expect(await api.crm.listDealExpenses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deal-expenses/deal/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listDealFailReasonEntries sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listDealFailReasonEntries>[0] = {
		pipelineId: 1,
		dealId: 1,
		limit: 1,
		offset: 1,
		fromDate: 'fromdate_1',
		toDate: 'todate_1',
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listDealFailReasonEntries'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listDealFailReasonEntries(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/deals/1/fail-reasons',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({
		limit: ['1'],
		offset: ['1'],
		fromDate: ['fromdate_1'],
		toDate: ['todate_1'],
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listDealPayments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listDealPayments>[0] = { dealId: 1 };
	const expected = { success: false, data: { list: [], total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listDealPayments'].riskLevel).toBe('read');
	expect(await api.crm.listDealPayments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/payments/deals/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listDealProducts sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listDealProducts>[0] = { id: 1 };
	const expected = {
		status: 'success',
		data: {
			totalAmount: 1,
			totalDiscountAmount: 1,
			currency: 'USD',
			items: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listDealProducts'].riskLevel).toBe('read');
	expect(await api.crm.listDealProducts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/deals/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listFailReasons sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listFailReasons>[0] = { pipelineId: 1 };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listFailReasons'].riskLevel).toBe('read');
	expect(await api.crm.listFailReasons(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/fail-reasons',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listManagerSettingSections sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listManagerSettingSections>[0] = {};
	const expected = {
		mainSettings: 1,
		contactImport: 2,
		contactExport: 3,
		contactDuplicates: 4,
		dealExport: 5,
		dealDuplicates: 6,
		taskExport: 7,
		paymentExport: 8,
		productExport: 9,
		contactSettings: 12,
		boardSettings: 13,
		companySettings: 14,
		pipelineSettings: 15,
		productSettings: 16,
		subscriptionExport: 17,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['crm.listManagerSettingSections'].riskLevel,
	).toBe('read');
	expect(await api.crm.listManagerSettingSections(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/manager-settings/sections',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listManagerSettings sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listManagerSettings>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listManagerSettings'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listManagerSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/manager-settings/managers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listMessengerTypes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listMessengerTypes>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listMessengerTypes'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listMessengerTypes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/messenger-types',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listPaymentMethods sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listPaymentMethods>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listPaymentMethods'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listPaymentMethods(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/payments/user-payment-methods',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listPayments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listPayments>[0] = {};
	const expected = { success: false, data: [], total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listPayments'].riskLevel).toBe('read');
	expect(await api.crm.listPayments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/payments/all',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listPipelineSteps sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listPipelineSteps>[0] = {
		pipelineId: 1,
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listPipelineSteps'].riskLevel).toBe('read');
	expect(await api.crm.listPipelineSteps(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/steps',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listPipelines sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listPipelines>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listPipelines'].riskLevel).toBe('read');
	expect(await api.crm.listPipelines(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listProductCategories sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listProductCategories>[0] = {};
	const expected = { success: false, data: { tree: [], count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listProductCategories'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listProductCategories(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/categories',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listTaskChecklists sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listTaskChecklists>[0] = { taskId: 1 };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listTaskChecklists'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.listTaskChecklists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/checklists',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listTaskComments sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listTaskComments>[0] = {
		taskId: 1,
		limit: 1,
		offset: 1,
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listTaskComments'].riskLevel).toBe('read');
	expect(await api.crm.listTaskComments(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/comments',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listTaskTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listTaskTags>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listTaskTags'].riskLevel).toBe('read');
	expect(await api.crm.listTaskTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/task-tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.listUsers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.crm.listUsers>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.listUsers'].riskLevel).toBe('read');
	expect(await api.crm.listUsers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/users',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.removeCustomTabAttributes sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.removeCustomTabAttributes>[0] = {
		customTabId: 1,
		body: { entityType: 0, entityIds: [1] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.removeCustomTabAttributes'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.removeCustomTabAttributes(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.removeCustomTabAttributes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/custom-tab/1/relation',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.removeProductFromDeal sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.crm.removeProductFromDeal>[0] = {
		categoryId: 1,
		productId: 1,
		headId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.removeProductFromDeal'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.crm.removeProductFromDeal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.removeProductFromDeal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/categories/1/1/deals/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('crm.searchCompanies sends POST with read permissions', async () => {
	const args: Parameters<typeof api.crm.searchCompanies>[0] = {
		body: { companyName: 'companyname_1' },
	};
	const expected = {
		data: [],
		metadata: { total: 1, searchRequest: 'searchrequest_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.searchCompanies'].riskLevel).toBe('read');
	expect(await api.crm.searchCompanies(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.searchCompaniesShort sends POST with read permissions', async () => {
	const args: Parameters<typeof api.crm.searchCompaniesShort>[0] = {
		body: { companyName: 'companyname_1' },
	};
	const expected = {
		data: [],
		metadata: { total: 1, searchRequest: 'searchrequest_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.searchCompaniesShort'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.searchCompaniesShort(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/short-data',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.searchContacts sends POST with read permissions', async () => {
	const args: Parameters<typeof api.crm.searchContacts>[0] = {
		body: { limit: 1 },
	};
	const expected = {
		success: false,
		data: { list: [], total: 1, searchRequest: 'searchrequest_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.searchContacts'].riskLevel).toBe('read');
	expect(await api.crm.searchContacts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/get-list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.searchContactsByEmail sends POST with read permissions', async () => {
	const args: Parameters<typeof api.crm.searchContactsByEmail>[0] = {
		body: { email: 'member@example.com' },
	};
	const expected = {
		success: false,
		data: { list: [], total: 1, searchRequest: 'searchrequest_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.searchContactsByEmail'].riskLevel).toBe(
		'read',
	);
	expect(await api.crm.searchContactsByEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/get-list-by-email',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.searchDeals sends POST with read permissions', async () => {
	const args: Parameters<typeof api.crm.searchDeals>[0] = {
		body: { name: 'Example' },
	};
	const expected = { success: false, data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.searchDeals'].riskLevel).toBe('read');
	expect(await api.crm.searchDeals(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/get-list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.searchProducts sends POST with read permissions', async () => {
	const args: Parameters<typeof api.crm.searchProducts>[0] = {
		body: { limit: 1, offset: 1, orderBy: { fieldName: 'id' } },
	};
	const expected = {
		success: false,
		data: [],
		total: 1,
		totalSubscription: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.searchProducts'].riskLevel).toBe('read');
	expect(await api.crm.searchProducts(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/all',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.searchTasks sends POST with read permissions', async () => {
	const args: Parameters<typeof api.crm.searchTasks>[0] = {
		body: { boardId: 1 },
	};
	const expected = {
		data: [],
		meta: { total: 1, searchRequest: 'searchrequest_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.searchTasks'].riskLevel).toBe('read');
	expect(await api.crm.searchTasks(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.setCompanyAttributeValue sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.setCompanyAttributeValue>[0] = {
		companyId: 1,
		body: { attributeId: 1, value: 'value_1' },
	};
	const expected = { success: false, data: { value: 'value_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.setCompanyAttributeValue'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.setCompanyAttributeValue(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.setCompanyAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/attributes',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.setContactAttributeValue sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.setContactAttributeValue>[0] = {
		contactId: 1,
		body: { attributeId: 1, value: 'value_1' },
	};
	const expected = { success: false, data: { value: 'value_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.setContactAttributeValue'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.setContactAttributeValue(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.setContactAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/attributes',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.setDealAttributeValue sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.setDealAttributeValue>[0] = {
		dealId: 1,
		body: { attributeId: 1, value: 'value_1' },
	};
	const expected = { success: false, data: { value: 'value_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['crm.setDealAttributeValue'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.setDealAttributeValue(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.setDealAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/attributes',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.setDealExpiration sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.setDealExpiration>[0] = {
		dealId: 1,
		body: { date: 'date_1' },
	};
	const expected = {
		success: false,
		data: {
			dateTime: '2026-01-02T00:00:00Z',
			notificationEnabled: false,
			notifyIn: '0',
			expired: false,
			expires_within_day: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.setDealExpiration'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.setDealExpiration(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.setDealExpiration(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/expiration',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.setTaskAttributeValue sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.setTaskAttributeValue>[0] = {
		taskId: 1,
		body: { attributeId: 1, value: 'value_1' },
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.setTaskAttributeValue'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.setTaskAttributeValue(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.setTaskAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/attributes',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.setTaskParent sends POST with write permissions', async () => {
	const args: Parameters<typeof api.crm.setTaskParent>[0] = {
		taskId: 1,
		body: { parentId: 1 },
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.setTaskParent'].riskLevel).toBe('write');
	await expect(readonly.crm.setTaskParent(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.setTaskParent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/parent',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateAttachment sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateAttachment>[0] = {
		attachmentId: 1,
		body: { link: 'link_1' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			link: 'link_1',
			entityId: 1,
			entityType: 'task',
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateAttachment'].riskLevel).toBe('write');
	await expect(readonly.crm.updateAttachment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateAttachment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/attachments/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateBoard sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateBoard>[0] = {
		boardId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			userId: 1,
			order: 1,
			steps: [],
			attributes: [],
			settings: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateBoard'].riskLevel).toBe('write');
	await expect(readonly.crm.updateBoard(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateBoard(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/boards/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateBoardAttribute sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateBoardAttribute>[0] = {
		boardId: 1,
		attributeId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			type: 0,
			mandatory: false,
			options: [],
			status: 1,
			order: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateBoardAttribute'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateBoardAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateBoardAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/boards/1/attributes/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateBoardStep sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateBoardStep>[0] = {
		boardId: 1,
		stepId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			color: 'color_1',
			order: 1,
			boardId: 1,
			addEndHours: 1,
			notifyIn: 'notifyin_1',
			description: 'Example',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateBoardStep'].riskLevel).toBe('write');
	await expect(readonly.crm.updateBoardStep(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateBoardStep(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/boards/1/steps/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateChecklistItem sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateChecklistItem>[0] = {
		checklistId: 1,
		itemId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: { id: 1, responsibleId: 1, name: 'Example', order: 1, isDone: false },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateChecklistItem'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateChecklistItem(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateChecklistItem(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/checklists/1/items/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateCompany sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateCompany>[0] = {
		companyId: 1,
		body: { companyName: 'companyname_1', responsibleId: 1 },
	};
	const expected = {
		id: 1,
		companyName: 'companyname_1',
		responsibleId: 1,
		address: 'address_1',
		annualBusinessVolume: 1,
		currency: 'USD',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateCompany'].riskLevel).toBe('write');
	await expect(readonly.crm.updateCompany(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateCompany(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateCompanyAttribute sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateCompanyAttribute>[0] = {
		attributeId: 1,
		body: { name: 'Example', type: 0, status: 1, order: 1 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			status: 1,
			type: 0,
			order: 1,
			options: [],
			mandatory: false,
			default: false,
			contactCardShow: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateCompanyAttribute'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateCompanyAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateCompanyAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/attributes/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateCompanyAttributeValue sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateCompanyAttributeValue>[0] = {
		companyId: 1,
		attributeId: 1,
		body: { value: 'value_1' },
	};
	const expected = { success: false, data: { value: 'value_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['crm.updateCompanyAttributeValue'].riskLevel,
	).toBe('write');
	await expect(
		readonly.crm.updateCompanyAttributeValue(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateCompanyAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/attributes/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateCompanyComment sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateCompanyComment>[0] = {
		companyId: 1,
		commentId: 1,
		body: { message: 'message_1' },
	};
	const expected = {
		id: 1,
		userId: 1,
		eventData: { text: 'Example' },
		eventTime: '2026-01-02T00:00:00Z',
		createdAt: '2026-01-02T00:00:00Z',
		updatedAt: '2026-01-02T00:00:00Z',
		attachments: [],
		parentId: 1,
		childCount: 1,
		childUsers: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateCompanyComment'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateCompanyComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateCompanyComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/comments/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateCompanyEmail sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateCompanyEmail>[0] = {
		companyId: 1,
		emailId: 1,
		body: { email: 'member@example.com', isMain: false },
	};
	const expected = {
		id: 1,
		email: 'member@example.com',
		isMain: false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateCompanyEmail'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateCompanyEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateCompanyEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/emails/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateCompanyMessenger sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateCompanyMessenger>[0] = {
		companyId: 1,
		messengerId: 1,
		body: { login: 'login_1' },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['crm.updateCompanyMessenger'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateCompanyMessenger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateCompanyMessenger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/messengers/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateCompanyPhone sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateCompanyPhone>[0] = {
		companyId: 1,
		phoneId: 1,
		body: { phone: '+12025550123', isMain: false },
	};
	const expected = { id: 1, phone: 1, isMain: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateCompanyPhone'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateCompanyPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateCompanyPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/companies/1/phones/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateContact sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateContact>[0] = {
		contactId: 1,
		body: { firstName: 'firstname_1' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			userId: 1,
			responsibleId: 1,
			firstName: 'firstname_1',
			lastName: 'lastname_1',
			tags: [],
			phones: [],
			emails: [],
			messengers: [],
			attributes: [],
			contactSource: [],
			dealsQty: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			integration: {
				id: 1,
				name: 'Example',
				status: 1,
				groupKey: 'groupkey_1',
			},
			contactPopupSettings: [],
			attachments: [],
			tasks: [],
			nps: [],
			location: [],
			companies: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateContact'].riskLevel).toBe('write');
	await expect(readonly.crm.updateContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateContactAttribute sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateContactAttribute>[0] = {
		attributeId: 1,
		body: { name: 'Example', type: 0, status: 1, order: 1 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			status: 1,
			type: 0,
			order: 1,
			options: [],
			mandatory: false,
			default: false,
			contactCardShow: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateContactAttribute'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateContactAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateContactAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/attributes/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateContactAttributeValue sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateContactAttributeValue>[0] = {
		contactId: 1,
		attributeId: 1,
		body: { value: 'value_1' },
	};
	const expected = { success: false, data: { value: 'value_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['crm.updateContactAttributeValue'].riskLevel,
	).toBe('write');
	await expect(
		readonly.crm.updateContactAttributeValue(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateContactAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/attributes/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateContactComment sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateContactComment>[0] = {
		contactId: 1,
		commentId: 1,
		body: { message: 'message_1' },
	};
	const expected = {
		id: 1,
		userId: 1,
		eventData: { text: 'Example' },
		eventTime: '2026-01-02T00:00:00Z',
		createdAt: '2026-01-02T00:00:00Z',
		updatedAt: '2026-01-02T00:00:00Z',
		attachments: [],
		parentId: 1,
		childCount: 1,
		childUsers: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateContactComment'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateContactComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateContactComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/comments/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateContactEmail sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateContactEmail>[0] = {
		contactId: 1,
		emailId: 1,
		body: { email: 'member@example.com' },
	};
	const expected = {
		success: false,
		data: { id: 1, email: 'member@example.com', isMain: false },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateContactEmail'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateContactEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateContactEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/emails/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateContactMessenger sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateContactMessenger>[0] = {
		contactId: 1,
		messengerId: 1,
		body: { typeId: 1, login: 'login_1' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			typeId: 1,
			login: 'login_1',
			botId: 'botid_1',
			contactId: 'contactid_1',
			chatbotUrl: 'https://example.com/updates',
			isMainChatbot: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateContactMessenger'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateContactMessenger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateContactMessenger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/messengers/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateContactPhone sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateContactPhone>[0] = {
		contactId: 1,
		phoneId: 1,
		body: { phone: '+12025550123' },
	};
	const expected = {
		success: false,
		data: { id: 1, phone: '+12025550123', isMain: false },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateContactPhone'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateContactPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateContactPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contacts/1/phones/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateContactTag sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateContactTag>[0] = {
		tagId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			colorBackground: 'colorbackground_1',
			colorText: 'colortext_1',
			contactCount: 1,
			taskCount: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateContactTag'].riskLevel).toBe('write');
	await expect(readonly.crm.updateContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/contact-tags/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateCustomTab sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateCustomTab>[0] = {
		customTabId: 1,
		body: { entityType: 0 },
	};
	const expected = {
		id: 1,
		userId: 1,
		name: 'Example',
		order: 1,
		isVisible: false,
		isDefault: false,
		type: 0,
		entityType: 0,
		entityId: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateCustomTab'].riskLevel).toBe('write');
	await expect(readonly.crm.updateCustomTab(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateCustomTab(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/custom-tab/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateDeal sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateDeal>[0] = {
		dealId: 1,
		body: {
			pipelineId: 1,
			stepId: 1,
			status: 1,
			name: 'Example',
			price: 1,
			currency: 'USD',
		},
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			pipelineId: 1,
			status: 1,
			stepId: 1,
			name: 'Example',
			responsibleId: 1,
			number: 1,
			price: 1,
			currency: 'USD',
			sourceType: { id: 1, name: 'Example' },
			sourceId: 1,
			order: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			commentsCount: 1,
			integration: {
				id: 1,
				name: 'Example',
				status: 1,
				groupKey: 'groupkey_1',
			},
			isAutoUpdatePrice: false,
			hasExpense: false,
			profit: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateDeal'].riskLevel).toBe('write');
	await expect(readonly.crm.updateDeal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateDeal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateDealAttribute sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateDealAttribute>[0] = {
		pipelineId: 1,
		attributeId: 1,
		body: { name: 'Example', type: 0, status: 1, order: 1 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			status: 1,
			type: 0,
			order: 1,
			options: [],
			mandatory: false,
			default: false,
			contactCardShow: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateDealAttribute'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateDealAttribute(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateDealAttribute(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/attributes/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateDealAttributeValue sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateDealAttributeValue>[0] = {
		dealId: 1,
		attributeId: 1,
		body: { value: 'value_1' },
	};
	const expected = { success: false, data: { value: 'value_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateDealAttributeValue'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateDealAttributeValue(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateDealAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/attributes/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateDealComment sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateDealComment>[0] = {
		dealId: 1,
		commentId: 1,
		body: { message: 'message_1' },
	};
	const expected = {
		id: 1,
		userId: 1,
		eventData: { text: 'Example' },
		eventTime: '2026-01-02T00:00:00Z',
		createdAt: '2026-01-02T00:00:00Z',
		updatedAt: '2026-01-02T00:00:00Z',
		attachments: [],
		parentId: 1,
		childCount: 1,
		childUsers: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateDealComment'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateDealComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateDealComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deals/1/comments/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateDealExpense sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateDealExpense>[0] = {
		id: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			deal_id: 1,
			dealExpenseTypeId: 1,
			name: 'Example',
			amount: 1,
			currency: 'USD',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateDealExpense'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateDealExpense(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateDealExpense(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/deal-expenses/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateDealProduct sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateDealProduct>[0] = {
		id: 1,
		body: { quantity: 1 },
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateDealProduct'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateDealProduct(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateDealProduct(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/deals/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateFailReason sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateFailReason>[0] = {
		pipelineId: 1,
		reasonId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			pipelineId: 1,
			name: 'Example',
			isEnabled: false,
			order: 1,
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateFailReason'].riskLevel).toBe('write');
	await expect(readonly.crm.updateFailReason(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateFailReason(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/fail-reasons/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateManagerSettings sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateManagerSettings>[0] = {
		id: 1,
		body: { responsibleIds: [1] },
	};
	const expected = {
		id: 1,
		responsibleIds: [],
		sectionId: 1,
		userId: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateManagerSettings'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateManagerSettings(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateManagerSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/manager-settings/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updatePipeline sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updatePipeline>[0] = {
		pipelineId: 1,
		body: { name: 'Example', order: 1 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			userId: 1,
			name: 'Example',
			order: 1,
			steps: [],
			settings: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updatePipeline'].riskLevel).toBe('write');
	await expect(readonly.crm.updatePipeline(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updatePipeline(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updatePipelineStep sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updatePipelineStep>[0] = {
		pipelineId: 1,
		stepId: 1,
		body: { name: 'Example', order: 1, color: 'color_1' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			pipelineId: 1,
			name: 'Example',
			order: 1,
			color: 'color_1',
			addEndHours: 1,
			notifyIn: '15min',
			description: 'Example',
			productRequired: false,
			productSumMatchesDealSum: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updatePipelineStep'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updatePipelineStep(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updatePipelineStep(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/pipelines/1/steps/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateProduct sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateProduct>[0] = {
		productId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		status: 'success',
		data: {
			id: 1,
			name: 'Example',
			description: 'Example',
			shortDescription: 'shortdescription_1',
			images: [],
			vendorCode: 'vendorcode_1',
			type: 1,
			categoryId: 1,
			categoryName: 'categoryname_1',
			balance: { type: 1, value: 1 },
			availability: 1,
			visible: false,
			userId: 1,
			seo: { name: 'Example', description: 'Example', keys: 'keys_1' },
			prices: [],
			sections: [],
			categorySections: [],
			productType: 1,
			digitalInfo: {
				productLink: 'productlink_1',
				productLinkPreview: 'productlinkpreview_1',
				isProductLinkExternal: false,
				isProductLinkPreviewExternal: false,
			},
			dimensions: { weight: { value: 'value_1' } },
			attributes: [],
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateProduct'].riskLevel).toBe('write');
	await expect(readonly.crm.updateProduct(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateProduct(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateProductCategory sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateProductCategory>[0] = {
		categoryId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: { id: 1, userId: 1, name: 'Example', parentId: 1, sections: [] },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateProductCategory'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateProductCategory(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateProductCategory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/categories/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateProductPrices sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateProductPrices>[0] = {
		productId: 1,
		body: { prices: [{ id: 1, currency: 'USD', value: 1, isDefault: false }] },
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateProductPrices'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateProductPrices(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateProductPrices(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/1/prices',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateProductSections sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateProductSections>[0] = {
		productId: 1,
		body: { sections: [{ id: 1, values: [{ id: 1 }] }] },
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateProductSections'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateProductSections(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateProductSections(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/products/1/sections',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateTask sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateTask>[0] = {
		taskId: 1,
		body: { boardId: 1, stepId: 1 },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			responsibleId: 1,
			parentId: 1,
			boardId: 1,
			stepId: 1,
			priority: 0,
			sourceType: { id: 1, name: 'Example' },
			order: 1,
			alert: 'alert_1',
			type: 1,
			startAt: '2026-01-02T00:00:00Z',
			finishAt: '2026-01-02T00:00:00Z',
			repeat: 0,
			observers: [],
			checklists: { option: 'option_1', data: [] },
			attachments: [],
			tags: [],
			deals: [],
			tasks: [],
			subTasks: [],
			contacts: [],
			createdAt: '2026-01-02T00:00:00Z',
			updatedAt: '2026-01-02T00:00:00Z',
			endedAt: 'endedat_1',
			status: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateTask'].riskLevel).toBe('write');
	await expect(readonly.crm.updateTask(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateTask(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateTaskAttributeValue sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateTaskAttributeValue>[0] = {
		boardId: 1,
		attributeId: 1,
		valueId: 1,
		body: { value: 'value_1' },
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateTaskAttributeValue'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateTaskAttributeValue(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateTaskAttributeValue(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/1/attributes/1/values/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateTaskChecklist sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateTaskChecklist>[0] = {
		taskId: 1,
		checklistId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: { id: 1, name: 'Example', taskId: 1, order: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateTaskChecklist'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateTaskChecklist(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateTaskChecklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/checklists/1/single',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateTaskChecklists sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateTaskChecklists>[0] = {
		taskId: 1,
		body: { checklists: [{ id: 1 }] },
	};
	const expected = { success: false, data: null } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateTaskChecklists'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateTaskChecklists(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateTaskChecklists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/checklists',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateTaskComment sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateTaskComment>[0] = {
		taskId: 1,
		commentId: 1,
		body: { message: 'message_1' },
	};
	const expected = {
		id: 1,
		userId: 1,
		eventData: { text: 'Example' },
		eventTime: '2026-01-02T00:00:00Z',
		createdAt: '2026-01-02T00:00:00Z',
		updatedAt: '2026-01-02T00:00:00Z',
		attachments: [],
		parentId: 1,
		childCount: 1,
		childUsers: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateTaskComment'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.crm.updateTaskComment(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateTaskComment(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/tasks/1/comments/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('crm.updateTaskTag sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.crm.updateTaskTag>[0] = {
		tagId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		success: false,
		data: {
			id: 1,
			name: 'Example',
			colorBackground: 'colorbackground_1',
			colorText: 'colortext_1',
			contactCount: 1,
			taskCount: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['crm.updateTaskTag'].riskLevel).toBe('write');
	await expect(readonly.crm.updateTaskTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.crm.updateTaskTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/crm/v1/task-tags/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.batchCopyCourseContent sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.batchCopyCourseContent>[0] = {
		courseId: 1,
		body: { newCourseId: 1 },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.batchCopyCourseContent'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.batchCopyCourseContent(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.batchCopyCourseContent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/batch/copy',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.batchDeleteCourseContent sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.batchDeleteCourseContent>[0] = {
		courseId: 1,
		body: { sectionsIds: [1] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.batchDeleteCourseContent'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.batchDeleteCourseContent(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.batchDeleteCourseContent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/batch/delete',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.batchUpdateCourseContentAccess sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.batchUpdateCourseContentAccess>[0] = {
		courseId: 1,
		body: { sections: { status: 'closed' } },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['edu.batchUpdateCourseContentAccess'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.edu.batchUpdateCourseContentAccess(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.batchUpdateCourseContentAccess(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/batch/access',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.changeStudentCourseProgress sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.changeStudentCourseProgress>[0] = {
		courseId: 1,
		body: { studentId: 1 },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		sendpulseEndpointMeta['edu.changeStudentCourseProgress'].riskLevel,
	).toBe('write');
	await expect(
		readonly.edu.changeStudentCourseProgress(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.changeStudentCourseProgress(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/students/1/change-progress',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.changeStudentCourseStatus sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.changeStudentCourseStatus>[0] = {
		courseId: 1,
		body: { studentId: 1, status: 'registered' },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.changeStudentCourseStatus'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.changeStudentCourseStatus(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.changeStudentCourseStatus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/students/1/change-status',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.checkSubdomainName sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.checkSubdomainName>[0] = {
		name: 'Example',
		systemDomainId: 1,
	};
	const expected = { isSubdomainFree: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.checkSubdomainName'].riskLevel).toBe(
		'read',
	);
	expect(await api.edu.checkSubdomainName(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/domains/Example/1/check',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.createCertificateSection sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.createCertificateSection>[0] = {
		schoolId: 1,
		courseId: 1,
		body: {
			courseId: 1,
			sectionId: 1,
			order: 1,
			name: 'Example',
			content: [{}],
			status: 'inactive',
		},
	};
	const expected = {
		data: {
			id: 1,
			userId: 1,
			courseId: 1,
			sectionId: 1,
			certificateId: 1,
			certificatePath: 'certificatepath_1',
			order: 1,
			status: 'inactive',
			name: 'Example',
			content: [],
			startDate: '2026-01-02T00:00:00Z',
			timezone: 'timezone_1',
			uuid: 'uuid_1',
			isAchieved: false,
			isFavorite: false,
			availableOnTariffs: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['edu.createCertificateSection'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.createCertificateSection(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createCertificateSection(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/certificate-section',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createCourse sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.createCourse>[0] = {
		body: { name: 'Example', schoolId: 1 },
	};
	const expected = {
		id: 1,
		schoolId: 1,
		userId: 1,
		status: 'inProgress',
		domainId: 1,
		landingId: 1,
		pageId: 1,
		name: 'Example',
		slug: 'slug_1',
		landingImage: 'landingimage_1',
		coverImage: 'coverimage_1',
		startDate: '2026-01-02T00:00:00Z',
		endDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
		passingScore: 1,
		isLinear: false,
		completionCriterion: 'none',
		createdAt: '2026-01-02T00:00:00Z',
		wasStarted: false,
		needRegeneration: false,
		redirectUrl: 'https://example.com/updates',
		failedRedirectUrl: 'https://example.com/updates',
		studentCount: 1,
		isCourseHasCertifiedStudents: false,
		categoriesIds: [],
		isCertificate: false,
		hasPaidTariffs: false,
		groupId: 1,
		courseSettings: {
			id: 1,
			courseId: 1,
			theme: 'theme_1',
			language: 'language_1',
			showFeedbacksInCourse: 'none',
			showFeedbacksOnLanding: 'none',
			recommendedCourses: [],
			isRecommend: false,
			recommendInAllCoursePage: false,
			isLms: false,
			hideOrder: false,
			pathToCertificateDirectory: 'pathtocertificatedirectory_1',
			collectFeedbacks: false,
			unfolded: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.createCourse'].riskLevel).toBe('write');
	await expect(readonly.edu.createCourse(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createCourse(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createCourseTariff sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.createCourseTariff>[0] = {
		schoolId: 1,
		courseId: 1,
		body: { name: 'Example', isMain: false, pricingType: 1, status: 'active' },
	};
	const expected = {
		id: 1,
		courseId: 1,
		status: 'active',
		name: 'Example',
		isPaid: false,
		isMain: false,
		pricingType: 1,
		wasStarted: false,
		succeedRedirectUrl: 'https://example.com/updates',
		failedRedirectUrl: 'https://example.com/updates',
		order: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['edu.createCourseTariff'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.createCourseTariff(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createCourseTariff(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createForm sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.createForm>[0] = {
		schoolId: 1,
		courseId: 1,
		body: {
			sectionId: 1,
			order: 1,
			status: 'inactive',
			isStopForm: false,
			showAllQuestions: false,
			name: 'Example',
		},
	};
	const expected = {
		data: {
			id: 1,
			userId: 1,
			courseId: 1,
			sectionId: 1,
			order: 1,
			status: 'inactive',
			isStopForm: false,
			showAllQuestions: false,
			startDate: '2026-01-02T00:00:00Z',
			timezone: 'timezone_1',
			name: 'Example',
			description: 'Example',
			questions: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['edu.createForm'].riskLevel).toBe('write');
	await expect(readonly.edu.createForm(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createForm(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/form',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createHomework sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.createHomework>[0] = {
		schoolId: 1,
		body: {
			name: 'Example',
			autoAccept: false,
			courseId: 1,
			lessonId: 1,
			content: [{}],
		},
	};
	const expected = {
		id: 1,
		name: 'Example',
		userId: 1,
		autoAccept: false,
		autoAcceptTime: 1,
		lessonId: 1,
		courseId: 1,
		schoolId: 1,
		content: [],
		filesPaths: [],
		homeworkStudent: null,
		lessonName: 'lessonname_1',
		attachmentsRequired: false,
		disablePaste: false,
		isOptional: false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['edu.createHomework'].riskLevel).toBe('write');
	await expect(readonly.edu.createHomework(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createHomework(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/homework/1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createLesson sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.createLesson>[0] = {
		schoolId: 1,
		courseId: 1,
		body: { name: 'Example', sectionId: 1, order: 1, content: [{}] },
	};
	const expected = {
		id: 1,
		name: 'Example',
		userId: 1,
		order: 1,
		courseId: 1,
		sectionId: 1,
		content: [],
		startDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
		status: 'closed',
		preview: 'preview_1',
		isStopLesson: false,
		minCompletionTime: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.createLesson'].riskLevel).toBe('write');
	await expect(readonly.edu.createLesson(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createLesson(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/lesson',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createPaymentMethod sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.createPaymentMethod>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		body: { paymentId: 'paymentid_1', price: 1 },
	};
	const expected = {
		id: 1,
		name: 'Example',
		price: 1,
		currency: 'USD',
		paymentId: 'paymentid_1',
		paymentType: 'paymenttype_1',
		recurringMode: 'daily',
		rro: 'rro_1',
		paymentDescription: 'paymentdescription_1',
		products: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['edu.createPaymentMethod'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.createPaymentMethod(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createPaymentMethod(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/payment-method',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createSchool sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.createSchool>[0] = {
		body: {
			name: 'Example',
			systemDomainId: 1,
			domainName: 'domainname_1',
			isLms: false,
		},
	};
	const expected = {
		id: 1,
		userId: 1,
		domainId: 1,
		landingId: 1,
		pageId: 1,
		name: 'Example',
		studentsName: 'studentsname_1',
		isLms: false,
		status: 'inactive',
		order: 1,
		iconUrl: 'https://example.com/updates',
		coursesCount: 1,
		gamificationEnabled: false,
		groups: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.createSchool'].riskLevel).toBe('write');
	await expect(readonly.edu.createSchool(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createSchool(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/schools',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createSection sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.createSection>[0] = {
		schoolId: 1,
		courseId: 1,
		body: { name: 'Example', order: 1, duration: 1 },
	};
	const expected = {
		id: 1,
		name: 'Example',
		userId: 1,
		courseId: 1,
		order: 1,
		description: 'Example',
		duration: 1,
		status: 'closed',
		startDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
		intervalDate: 1,
		preview: 'preview_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.createSection'].riskLevel).toBe('write');
	await expect(readonly.edu.createSection(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createSection(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/section',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createStudent sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.createStudent>[0] = {
		body: { courseId: 1, email: 'member@example.com', language: 'uk_UA' },
	};
	const expected = {
		id: 1,
		uuid: 'uuid_1',
		firstName: 'firstname_1',
		lastName: 'lastname_1',
		status: 'active',
		responsibleId: 1,
		email: 'member@example.com',
		domainId: 1,
		language: 'language_1',
		avatar: 'avatar_1',
		schoolId: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['edu.createStudent'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.createStudent(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createStudent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/students',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createTariffRenewal sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.createTariffRenewal>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		body: { name: 'Example', status: 'active', days: 1 },
	};
	const expected = {
		id: 1,
		name: 'Example',
		status: 'active',
		days: 1,
		amount: 1,
		succeedRedirectUrl: 'https://example.com/updates',
		failedRedirectUrl: 'https://example.com/updates',
		dealCreation: {
			pipelineId: 1,
			stepId: 1,
			dealName: 'dealname_1',
			createDealOnPayment: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['edu.createTariffRenewal'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.createTariffRenewal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createTariffRenewal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/tariff-renewal',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.createTest sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.createTest>[0] = {
		schoolId: 1,
		courseId: 1,
		body: {
			name: 'Example',
			relatedEntityType: 'course',
			relatedEntityId: 1,
			scorePerQuestion: 1,
			tries: 1,
			minimumScoreToSuccess: 1,
			showAnswers: false,
			status: 'blocked',
		},
	};
	const expected = {
		id: 1,
		userId: 1,
		status: 'blocked',
		name: 'Example',
		courseId: 1,
		relatedEntityType: 'course',
		relatedEntityId: 1,
		order: 1,
		minimumScoreToSuccess: 1,
		scorePerQuestion: 1,
		tries: 1,
		showAnswers: false,
		showExplanations: false,
		showAnswersAfterCompletion: false,
		startDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
		questions: [],
		createdAt: '2026-01-02T00:00:00Z',
		questionCount: 1,
		description: 'Example',
		intervalDate: 1,
		randomDirection: false,
		randomAnswersDirection: false,
		questionsLimit: 1,
		preview: 'preview_1',
		isStopTest: false,
		saveBestResult: false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.createTest'].riskLevel).toBe('destructive');
	await expect(readonly.edu.createTest(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.createTest(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/tests',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.deleteCertificateSection sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteCertificateSection>[0] = {
		schoolId: 1,
		courseId: 1,
		certificateSectionId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteCertificateSection'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.deleteCertificateSection(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteCertificateSection(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/certificate-section/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deleteCourse sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteCourse>[0] = {
		schoolId: 1,
		courseId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteCourse'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.deleteCourse(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteCourse(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deleteCourseTariff sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteCourseTariff>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		body: { courseTariffIdTo: 1 },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteCourseTariff'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.deleteCourseTariff(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteCourseTariff(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.deleteForm sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteForm>[0] = {
		schoolId: 1,
		courseId: 1,
		formId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteForm'].riskLevel).toBe('destructive');
	await expect(readonly.edu.deleteForm(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteForm(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/form/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deleteHomework sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteHomework>[0] = {
		schoolId: 1,
		courseId: 1,
		homeworkId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteHomework'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.deleteHomework(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteHomework(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/homework/1/1/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deleteLesson sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteLesson>[0] = {
		schoolId: 1,
		courseId: 1,
		lessonId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteLesson'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.deleteLesson(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteLesson(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/lesson/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deletePaymentMethod sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deletePaymentMethod>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		paymentId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deletePaymentMethod'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.deletePaymentMethod(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deletePaymentMethod(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/payment-method/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deleteSchool sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteSchool>[0] = { schoolId: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteSchool'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.deleteSchool(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteSchool(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/schools/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deleteSection sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteSection>[0] = {
		schoolId: 1,
		courseId: 1,
		sectionId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteSection'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.deleteSection(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteSection(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/section/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deleteStudent sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteStudent>[0] = { studentId: 1 };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteStudent'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.deleteStudent(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteStudent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/students/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deleteTariffAdvertisingText sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteTariffAdvertisingText>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		sendpulseEndpointMeta['edu.deleteTariffAdvertisingText'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.edu.deleteTariffAdvertisingText(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteTariffAdvertisingText(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/advertising-text',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deleteTariffRenewal sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteTariffRenewal>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		id: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteTariffRenewal'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.deleteTariffRenewal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteTariffRenewal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/tariff-renewal/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.deleteTest sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.deleteTest>[0] = {
		schoolId: 1,
		courseId: 1,
		testId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.deleteTest'].riskLevel).toBe('destructive');
	await expect(readonly.edu.deleteTest(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.deleteTest(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/tests/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.duplicateCourse sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.duplicateCourse>[0] = {
		schoolId: 1,
		courseId: 1,
		body: { name: 'Example', copyPage: false },
	};
	const expected = {
		id: 1,
		schoolId: 1,
		userId: 1,
		status: 'inProgress',
		domainId: 1,
		landingId: 1,
		pageId: 1,
		name: 'Example',
		slug: 'slug_1',
		landingImage: 'landingimage_1',
		coverImage: 'coverimage_1',
		startDate: '2026-01-02T00:00:00Z',
		endDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
		passingScore: 1,
		isLinear: false,
		completionCriterion: 'none',
		createdAt: '2026-01-02T00:00:00Z',
		wasStarted: false,
		needRegeneration: false,
		redirectUrl: 'https://example.com/updates',
		failedRedirectUrl: 'https://example.com/updates',
		studentCount: 1,
		isCourseHasCertifiedStudents: false,
		categoriesIds: [],
		isCertificate: false,
		hasPaidTariffs: false,
		groupId: 1,
		courseSettings: {
			id: 1,
			courseId: 1,
			theme: 'theme_1',
			language: 'language_1',
			showFeedbacksInCourse: 'none',
			showFeedbacksOnLanding: 'none',
			recommendedCourses: [],
			isRecommend: false,
			recommendInAllCoursePage: false,
			isLms: false,
			hideOrder: false,
			pathToCertificateDirectory: 'pathtocertificatedirectory_1',
			collectFeedbacks: false,
			unfolded: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.duplicateCourse'].riskLevel).toBe('write');
	await expect(readonly.edu.duplicateCourse(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.duplicateCourse(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/duplicate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.duplicateCourseTariff sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.duplicateCourseTariff>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
	};
	const expected = {
		id: 1,
		courseId: 1,
		status: 'active',
		name: 'Example',
		isPaid: false,
		isMain: false,
		pricingType: 1,
		wasStarted: false,
		succeedRedirectUrl: 'https://example.com/updates',
		failedRedirectUrl: 'https://example.com/updates',
		order: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['edu.duplicateCourseTariff'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.duplicateCourseTariff(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.duplicateCourseTariff(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/duplicate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.getStudentCourseStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.getStudentCourseStatistics>[0] = {
		studentId: 1,
	};
	const expected = {
		data: { schools: [], groups: [], responsible: [] },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['edu.getStudentCourseStatistics'].riskLevel,
	).toBe('read');
	expect(await api.edu.getStudentCourseStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/students/course-statistics/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.getStudentHomework sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.getStudentHomework>[0] = {
		studentHomeworkId: 1,
	};
	const expected = {
		data: {
			homework: {
				id: 1,
				name: 'Example',
				lessonId: 1,
				content: 'Example',
				filesPaths: [],
			},
			answer: { message: 'message_1', filesPaths: [] },
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.getStudentHomework'].riskLevel).toBe(
		'read',
	);
	expect(await api.edu.getStudentHomework(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/homeworks/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listCourseGroups sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listCourseGroups>[0] = { courseId: 1 };
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.listCourseGroups'].riskLevel).toBe('read');
	expect(await api.edu.listCourseGroups(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/groups/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listCourseLessonsContent sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listCourseLessonsContent>[0] = {
		schoolId: 1,
		courseId: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.listCourseLessonsContent'].riskLevel).toBe(
		'read',
	);
	expect(await api.edu.listCourseLessonsContent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/lessons/content',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listCourseSectionsWithLessons sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listCourseSectionsWithLessons>[0] = {
		schoolId: 1,
		courseId: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['edu.listCourseSectionsWithLessons'].riskLevel,
	).toBe('read');
	expect(await api.edu.listCourseSectionsWithLessons(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/lessons',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listCourseTariffs sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listCourseTariffs>[0] = {
		courseId: 1,
		'ids[]': [1, 2],
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.listCourseTariffs'].riskLevel).toBe('read');
	expect(await api.edu.listCourseTariffs(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/tariffs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ 'ids[]': ['1', '2'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listCourses sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listCourses>[0] = {};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.listCourses'].riskLevel).toBe('read');
	expect(await api.edu.listCourses(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listDomains sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listDomains>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.listDomains'].riskLevel).toBe('read');
	expect(await api.edu.listDomains(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/domains',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listHomeworksForChecking sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listHomeworksForChecking>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.listHomeworksForChecking'].riskLevel).toBe(
		'read',
	);
	expect(await api.edu.listHomeworksForChecking(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/homeworks/list/checking',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listSchools sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listSchools>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.listSchools'].riskLevel).toBe('read');
	expect(await api.edu.listSchools(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/schools',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listSections sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listSections>[0] = {
		schoolId: 1,
		courseId: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.listSections'].riskLevel).toBe('read');
	expect(await api.edu.listSections(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/section',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listSystemDomains sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listSystemDomains>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.listSystemDomains'].riskLevel).toBe('read');
	expect(await api.edu.listSystemDomains(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/domains/available',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.listTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.edu.listTags>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.listTags'].riskLevel).toBe('read');
	expect(await api.edu.listTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.markStudentsAsPaid sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.markStudentsAsPaid>[0] = {
		courseId: 1,
		body: { ids: [1] },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.markStudentsAsPaid'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.markStudentsAsPaid(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.markStudentsAsPaid(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/students/1/mark-as-paid',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.rateStudentHomework sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.rateStudentHomework>[0] = {
		studentHomeworkId: 1,
		body: { status: 'accepted' },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.rateStudentHomework'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.rateStudentHomework(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.rateStudentHomework(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/homeworks/1/rate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.removeStudentFromCourse sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.removeStudentFromCourse>[0] = {
		studentId: 1,
		courseId: 1,
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['edu.removeStudentFromCourse'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.removeStudentFromCourse(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.removeStudentFromCourse(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/students/1/1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('edu.reorderCourseTariffs sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.reorderCourseTariffs>[0] = {
		schoolId: 1,
		courseId: 1,
		body: { tariffs: [1] },
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.reorderCourseTariffs'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.reorderCourseTariffs(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.reorderCourseTariffs(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/order',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.reorderSchools sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.reorderSchools>[0] = {
		body: { order: [{ id: 1, position: 1 }] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.reorderSchools'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.reorderSchools(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.reorderSchools(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/schools/order',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.saveFormQuestions sends POST with write permissions', async () => {
	const args: Parameters<typeof api.edu.saveFormQuestions>[0] = {
		schoolId: 1,
		courseId: 1,
		formId: 1,
		body: {
			questions: [
				{
					content: [{}],
					required: false,
					isMultiple: false,
					order: 1,
					answerType: 'variant',
					saveToCrm: false,
				},
			],
		},
	};
	const expected = { questions: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.saveFormQuestions'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.saveFormQuestions(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.saveFormQuestions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/form/1/questions',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.saveTestQuestions sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.saveTestQuestions>[0] = {
		schoolId: 1,
		courseId: 1,
		testId: 1,
		body: {
			questions: [
				{
					isMultiple: false,
					content: [{}],
					variants: [{ text: 'Example', isCorrect: false }],
				},
			],
		},
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.saveTestQuestions'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.saveTestQuestions(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.saveTestQuestions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/tests/1/questions',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.searchAuditory sends POST with read permissions', async () => {
	const args: Parameters<typeof api.edu.searchAuditory>[0] = {
		body: { offset: 1 },
	};
	const expected = { data: [], meta: { total: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.searchAuditory'].riskLevel).toBe('read');
	expect(await api.edu.searchAuditory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/students/auditory',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.searchCourseStudents sends POST with read permissions', async () => {
	const args: Parameters<typeof api.edu.searchCourseStudents>[0] = {
		courseId: 1,
		body: { offset: 1 },
	};
	const expected = {
		data: [],
		meta: { searchString: 'searchstring_1', total: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.searchCourseStudents'].riskLevel).toBe(
		'read',
	);
	expect(await api.edu.searchCourseStudents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/students/by-course/1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateCertificateSection sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateCertificateSection>[0] = {
		schoolId: 1,
		courseId: 1,
		body: {
			courseId: 1,
			sectionId: 1,
			order: 1,
			name: 'Example',
			content: [{}],
			status: 'inactive',
			id: 1,
		},
	};
	const expected = {
		data: {
			id: 1,
			userId: 1,
			courseId: 1,
			sectionId: 1,
			certificateId: 1,
			certificatePath: 'certificatepath_1',
			order: 1,
			status: 'inactive',
			name: 'Example',
			content: [],
			startDate: '2026-01-02T00:00:00Z',
			timezone: 'timezone_1',
			uuid: 'uuid_1',
			isAchieved: false,
			isFavorite: false,
			availableOnTariffs: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateCertificateSection'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.updateCertificateSection(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateCertificateSection(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/certificate-section',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateCourse sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateCourse>[0] = {
		schoolId: 1,
		courseId: 1,
		body: { name: 'Example', status: 'inProgress' },
	};
	const expected = {
		id: 1,
		schoolId: 1,
		userId: 1,
		status: 'inProgress',
		domainId: 1,
		landingId: 1,
		pageId: 1,
		name: 'Example',
		slug: 'slug_1',
		landingImage: 'landingimage_1',
		coverImage: 'coverimage_1',
		startDate: '2026-01-02T00:00:00Z',
		endDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
		passingScore: 1,
		isLinear: false,
		completionCriterion: 'none',
		createdAt: '2026-01-02T00:00:00Z',
		wasStarted: false,
		needRegeneration: false,
		redirectUrl: 'https://example.com/updates',
		failedRedirectUrl: 'https://example.com/updates',
		studentCount: 1,
		isCourseHasCertifiedStudents: false,
		categoriesIds: [],
		isCertificate: false,
		hasPaidTariffs: false,
		groupId: 1,
		courseSettings: {
			id: 1,
			courseId: 1,
			theme: 'theme_1',
			language: 'language_1',
			showFeedbacksInCourse: 'none',
			showFeedbacksOnLanding: 'none',
			recommendedCourses: [],
			isRecommend: false,
			recommendInAllCoursePage: false,
			isLms: false,
			hideOrder: false,
			pathToCertificateDirectory: 'pathtocertificatedirectory_1',
			collectFeedbacks: false,
			unfolded: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateCourse'].riskLevel).toBe('write');
	await expect(readonly.edu.updateCourse(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateCourse(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateCourseTariff sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateCourseTariff>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		body: { name: 'Example', isMain: false, pricingType: 1, status: 'active' },
	};
	const expected = {
		id: 1,
		courseId: 1,
		status: 'active',
		name: 'Example',
		isPaid: false,
		isMain: false,
		pricingType: 1,
		wasStarted: false,
		succeedRedirectUrl: 'https://example.com/updates',
		failedRedirectUrl: 'https://example.com/updates',
		order: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateCourseTariff'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.updateCourseTariff(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateCourseTariff(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateCourseTariffSettings sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateCourseTariffSettings>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		body: { contentShow: false },
	};
	const expected = {
		startDate: '2026-01-02T00:00:00Z',
		endDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
		contentShow: false,
		quota: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['edu.updateCourseTariffSettings'].riskLevel,
	).toBe('write');
	await expect(readonly.edu.updateCourseTariffSettings(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateCourseTariffSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/settings',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateForm sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateForm>[0] = {
		schoolId: 1,
		courseId: 1,
		formId: 1,
		body: {
			sectionId: 1,
			order: 1,
			status: 'inactive',
			isStopForm: false,
			showAllQuestions: false,
			name: 'Example',
		},
	};
	const expected = {
		data: {
			id: 1,
			userId: 1,
			courseId: 1,
			sectionId: 1,
			order: 1,
			status: 'inactive',
			isStopForm: false,
			showAllQuestions: false,
			startDate: '2026-01-02T00:00:00Z',
			timezone: 'timezone_1',
			name: 'Example',
			description: 'Example',
			questions: [],
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateForm'].riskLevel).toBe('write');
	await expect(readonly.edu.updateForm(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateForm(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/form/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateHomework sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateHomework>[0] = {
		schoolId: 1,
		homeworkId: 1,
		body: { name: 'Example', autoAccept: false, courseId: 1, content: [{}] },
	};
	const expected = {
		id: 1,
		name: 'Example',
		userId: 1,
		autoAccept: false,
		autoAcceptTime: 1,
		lessonId: 1,
		courseId: 1,
		schoolId: 1,
		content: [],
		filesPaths: [],
		homeworkStudent: null,
		lessonName: 'lessonname_1',
		attachmentsRequired: false,
		disablePaste: false,
		isOptional: false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateHomework'].riskLevel).toBe('write');
	await expect(readonly.edu.updateHomework(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateHomework(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/homework/1/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateLesson sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateLesson>[0] = {
		schoolId: 1,
		courseId: 1,
		lessonId: 1,
		body: {
			name: 'Example',
			sectionId: 1,
			order: 1,
			content: [{}],
			isStopLesson: false,
		},
	};
	const expected = {
		id: 1,
		name: 'Example',
		userId: 1,
		order: 1,
		courseId: 1,
		sectionId: 1,
		content: [],
		startDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
		status: 'closed',
		preview: 'preview_1',
		isStopLesson: false,
		minCompletionTime: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateLesson'].riskLevel).toBe('write');
	await expect(readonly.edu.updateLesson(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateLesson(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/lesson/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updatePaymentMethod sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.updatePaymentMethod>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		paymentId: 1,
		body: { paymentId: 'paymentid_1' },
	};
	const expected = {
		id: 1,
		name: 'Example',
		price: 1,
		currency: 'USD',
		paymentId: 'paymentid_1',
		paymentType: 'paymenttype_1',
		recurringMode: 'daily',
		rro: 'rro_1',
		paymentDescription: 'paymentdescription_1',
		products: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updatePaymentMethod'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.edu.updatePaymentMethod(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updatePaymentMethod(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/payment-method/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateSchool sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateSchool>[0] = {
		schoolId: 1,
		body: { name: 'Example' },
	};
	const expected = {
		id: 1,
		userId: 1,
		domainId: 1,
		landingId: 1,
		pageId: 1,
		name: 'Example',
		studentsName: 'studentsname_1',
		isLms: false,
		status: 'inactive',
		order: 1,
		iconUrl: 'https://example.com/updates',
		coursesCount: 1,
		gamificationEnabled: false,
		groups: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateSchool'].riskLevel).toBe('write');
	await expect(readonly.edu.updateSchool(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateSchool(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/schools/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateSection sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateSection>[0] = {
		schoolId: 1,
		courseId: 1,
		sectionId: 1,
		body: { name: 'Example', courseId: 1, order: 1, duration: 1 },
	};
	const expected = {
		id: 1,
		name: 'Example',
		userId: 1,
		courseId: 1,
		order: 1,
		description: 'Example',
		duration: 1,
		status: 'closed',
		startDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
		intervalDate: 1,
		preview: 'preview_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateSection'].riskLevel).toBe('write');
	await expect(readonly.edu.updateSection(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateSection(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/section/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateStudentsAvailabilityDate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.updateStudentsAvailabilityDate>[0] = {
		courseId: 1,
		body: { ids: [1] },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(
		sendpulseEndpointMeta['edu.updateStudentsAvailabilityDate'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.edu.updateStudentsAvailabilityDate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateStudentsAvailabilityDate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/students/1/update-availability-date',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateTariffAccessRestriction sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateTariffAccessRestriction>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		body: { restrictedDays: 1 },
	};
	const expected = {
		restrictedDays: 1,
		restrictedToDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['edu.updateTariffAccessRestriction'].riskLevel,
	).toBe('write');
	await expect(
		readonly.edu.updateTariffAccessRestriction(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateTariffAccessRestriction(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/access-restriction-settings',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateTariffContentAccess sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateTariffContentAccess>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		body: { data: [{ contentType: 'section', entityId: 1 }] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateTariffContentAccess'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.updateTariffContentAccess(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateTariffContentAccess(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/accesses/contents/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateTariffFunctionalityAccess sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateTariffFunctionalityAccess>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		body: { data: [{ type: 'chat' }] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['edu.updateTariffFunctionalityAccess'].riskLevel,
	).toBe('write');
	await expect(
		readonly.edu.updateTariffFunctionalityAccess(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateTariffFunctionalityAccess(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/accesses/functionality/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateTariffRenewal sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateTariffRenewal>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		id: 1,
		body: { name: 'Example', status: 'active', days: 1 },
	};
	const expected = {
		id: 1,
		name: 'Example',
		status: 'active',
		days: 1,
		amount: 1,
		succeedRedirectUrl: 'https://example.com/updates',
		failedRedirectUrl: 'https://example.com/updates',
		dealCreation: {
			pipelineId: 1,
			stepId: 1,
			dealName: 'dealname_1',
			createDealOnPayment: false,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateTariffRenewal'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.updateTariffRenewal(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateTariffRenewal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/tariff-renewal/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateTariffsEntityAccess sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.updateTariffsEntityAccess>[0] = {
		schoolId: 1,
		courseId: 1,
		body: {
			data: [
				{ tariffId: 1, entities: [{ entityId: 1, entityType: 'section' }] },
			],
		},
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateTariffsEntityAccess'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.edu.updateTariffsEntityAccess(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateTariffsEntityAccess(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/accesses/entities',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.updateTest sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.edu.updateTest>[0] = {
		schoolId: 1,
		courseId: 1,
		testId: 1,
		body: {
			name: 'Example',
			relatedEntityType: 'course',
			relatedEntityId: 1,
			scorePerQuestion: 1,
			tries: 1,
			minimumScoreToSuccess: 1,
			showAnswers: false,
			status: 'blocked',
			isStopTest: false,
		},
	};
	const expected = {
		id: 1,
		userId: 1,
		status: 'blocked',
		name: 'Example',
		courseId: 1,
		relatedEntityType: 'course',
		relatedEntityId: 1,
		order: 1,
		minimumScoreToSuccess: 1,
		scorePerQuestion: 1,
		tries: 1,
		showAnswers: false,
		showExplanations: false,
		showAnswersAfterCompletion: false,
		startDate: '2026-01-02T00:00:00Z',
		timezone: 'timezone_1',
		questions: [],
		createdAt: '2026-01-02T00:00:00Z',
		questionCount: 1,
		description: 'Example',
		intervalDate: 1,
		randomDirection: false,
		randomAnswersDirection: false,
		questionsLimit: 1,
		preview: 'preview_1',
		isStopTest: false,
		saveBestResult: false,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['edu.updateTest'].riskLevel).toBe('destructive');
	await expect(readonly.edu.updateTest(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.updateTest(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/1/1/tests/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('edu.upsertTariffAdvertisingText sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.edu.upsertTariffAdvertisingText>[0] = {
		schoolId: 1,
		courseId: 1,
		courseTariffId: 1,
		body: { text: 'Example' },
	};
	const expected = { text: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['edu.upsertTariffAdvertisingText'].riskLevel,
	).toBe('write');
	await expect(
		readonly.edu.upsertTariffAdvertisingText(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.edu.upsertTariffAdvertisingText(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/edu/public/v1/courses/1/1/tariffs/1/advertising-text',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.assignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.assignContactOperator>[0] = {
		body: { contact_id: 'contact_1', operator_id: 1 },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.assignContactOperator'].riskLevel,
	).toBe('write');
	await expect(readonly.facebook.assignContactOperator(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.assignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/operators/assign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.assignContactOperatorGroup sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.assignContactOperatorGroup>[0] = {
		body: { contact_id: 'contact_1', group_id: 'group_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.assignContactOperatorGroup'].riskLevel,
	).toBe('write');
	await expect(
		readonly.facebook.assignContactOperatorGroup(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.assignContactOperatorGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/operators/assignGroup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.closeContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.closeContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.closeContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.facebook.closeContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.closeContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/closeChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.createContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.createContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', text: 'Example' },
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.createContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.facebook.createContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.createContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/createNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.createTemplate sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.createTemplate>[0] = {
		body: {
			bot_id: 'bot_1',
			name: 'Example',
			language: 'language_1',
			components: [{}],
		},
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.createTemplate'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.facebook.createTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.createTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/templates',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.deleteContact sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.deleteContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.deleteContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.deleteContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.deleteContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.deleteContactNote sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.deleteContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', note_id: 'note_1' },
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.deleteContactNote'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.deleteContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.deleteContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/deleteNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.deleteContactPauseAutomation sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.deleteContactPauseAutomation>[0] =
		{ body: { contact_id: 'contact_1' } };
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.deleteContactPauseAutomation'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.facebook.deleteContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.deleteContactPauseAutomation(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/deletePauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.deleteContactTag sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.deleteContactTag>[0] = {
		body: { contact_id: 'contact_1', tag: 'tag_1' },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.deleteContactTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.deleteContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.deleteContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/deleteTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.deleteContactVariable sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.deleteContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.deleteContactVariable'].riskLevel,
	).toBe('destructive');
	await expect(readonly.facebook.deleteContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.deleteContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/deleteVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.deleteTemplate sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.deleteTemplate>[0] = {
		id: 'example_1',
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.deleteTemplate'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.deleteTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.deleteTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/templates/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.disableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.disableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.disableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.facebook.disableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.disableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/disable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.enableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.enableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.enableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.facebook.enableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.enableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/enable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.getAccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getAccount>[0] = {};
	const expected = {
		success: false,
		data: { tariff: { code: '123456' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getAccount'].riskLevel).toBe('read');
	expect(await api.facebook.getAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getBotStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getBotStatistics>[0] = {
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: { subscribed_total_count: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getBotStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.facebook.getBotStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/bots/statistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getBots sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getBots>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getBots'].riskLevel).toBe('read');
	expect(await api.facebook.getBots(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/bots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getCampaignRecipients sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getCampaignRecipients>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.getCampaignRecipients'].riskLevel,
	).toBe('read');
	expect(await api.facebook.getCampaignRecipients(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/campaigns/recipients',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getCampaignReport sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getCampaignReport>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getCampaignReport'].riskLevel).toBe(
		'read',
	);
	expect(await api.facebook.getCampaignReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/campaigns/report',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getChatMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getChatMessages>[0] = {
		contact_id: 'contact_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getChatMessages'].riskLevel).toBe(
		'read',
	);
	expect(await api.facebook.getChatMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/chats/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getChats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getChats>[0] = {};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getChats'].riskLevel).toBe('read');
	expect(await api.facebook.getChats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/chats',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getContact>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getContact'].riskLevel).toBe('read');
	expect(await api.facebook.getContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/get',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getContactNotes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getContactNotes>[0] = {
		bot_id: 'bot_1',
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getContactNotes'].riskLevel).toBe(
		'read',
	);
	expect(await api.facebook.getContactNotes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/notes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'], contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getContactPauseAutomation sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getContactPauseAutomation>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.getContactPauseAutomation'].riskLevel,
	).toBe('read');
	expect(await api.facebook.getContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/getPauseAutomation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getContactsByTag sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getContactsByTag>[0] = {
		tag: 'tag_1',
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getContactsByTag'].riskLevel).toBe(
		'read',
	);
	expect(await api.facebook.getContactsByTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/getByTag',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ tag: ['tag_1'], bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getContactsByVariable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getContactsByVariable>[0] = {
		variable_value: 'variable_value_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.getContactsByVariable'].riskLevel,
	).toBe('read');
	expect(await api.facebook.getContactsByVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/getByVariable',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ variable_value: ['variable_value_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getFlows sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getFlows>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getFlows'].riskLevel).toBe('read');
	expect(await api.facebook.getFlows(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/flows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getTags>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getTags'].riskLevel).toBe('read');
	expect(await api.facebook.getTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getTemplates sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getTemplates>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getTemplates'].riskLevel).toBe('read');
	expect(await api.facebook.getTemplates(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getTriggers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getTriggers>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getTriggers'].riskLevel).toBe('read');
	expect(await api.facebook.getTriggers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/triggers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.getVariables sends GET with read permissions', async () => {
	const args: Parameters<typeof api.facebook.getVariables>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.getVariables'].riskLevel).toBe('read');
	expect(await api.facebook.getVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/variables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.markContactMessagesRead sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.facebook.markContactMessagesRead>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.markContactMessagesRead'].riskLevel,
	).toBe('write');
	await expect(
		readonly.facebook.markContactMessagesRead(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.markContactMessagesRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/mark-read',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.markContactMessagesUnread sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.facebook.markContactMessagesUnread>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.markContactMessagesUnread'].riskLevel,
	).toBe('write');
	await expect(
		readonly.facebook.markContactMessagesUnread(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.markContactMessagesUnread(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/mark-unread',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('facebook.openContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.openContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.openContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.facebook.openContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.openContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/openChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.reactToMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.reactToMessage>[0] = {
		body: { contact_id: 'contact_1', message_id: 'message_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.reactToMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.reactToMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.reactToMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/react',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.runFlow sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.runFlow>[0] = {
		body: { contact_id: 'contact_1', flow_id: 'flow_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.runFlow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.runFlow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.runFlow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/flows/run',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.runFlowByTrigger sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.runFlowByTrigger>[0] = {
		body: { contact_id: 'contact_1', trigger_keyword: 'trigger_keyword_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.runFlowByTrigger'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.runFlowByTrigger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.runFlowByTrigger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/flows/runByTrigger',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.sendCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.sendCampaign>[0] = {
		body: { title: 'title_1', bot_id: 'bot_1', messages: [{ type: 'type_1' }] },
	};
	const expected = { success: false, data: { uuid: 'uuid_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.sendCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.sendCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.sendCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/campaigns/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.sendMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.sendMessage>[0] = {
		body: {
			contact_id: 'contact_1',
			message: { type: 'RESPONSE', content_type: 'message' },
		},
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.sendMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.sendMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.sendMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.sendTextMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.sendTextMessage>[0] = {
		body: {
			contact_id: 'contact_1',
			message_type: 'MESSAGE_TAG',
			text: 'Example',
		},
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.sendTextMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.sendTextMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.sendTextMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/sendText',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.sendTyping sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.facebook.sendTyping>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.sendTyping'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.facebook.sendTyping(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.sendTyping(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/sendTyping',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.setContactPauseAutomation sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.setContactPauseAutomation>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.setContactPauseAutomation'].riskLevel,
	).toBe('write');
	await expect(
		readonly.facebook.setContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.setContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/setPauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.setContactTags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.setContactTags>[0] = {
		body: { contact_id: 'contact_1', tags: ['tags_1'] },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.setContactTags'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.facebook.setContactTags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.setContactTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/setTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.setContactVariable sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.setContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.setContactVariable'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.facebook.setContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.setContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/setVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.unassignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.unassignContactOperator>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['facebook.unassignContactOperator'].riskLevel,
	).toBe('write');
	await expect(
		readonly.facebook.unassignContactOperator(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.unassignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/operators/unAssign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('facebook.updateContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.facebook.updateContactNote>[0] = {
		body: {
			contact_id: 'contact_1',
			bot_id: 'bot_1',
			text: 'Example',
			note_id: 'note_1',
		},
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['facebook.updateContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.facebook.updateContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.facebook.updateContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/messenger/contacts/updateNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('fileManager.checkFileExists sends POST with write permissions', async () => {
	const args: Parameters<typeof api.fileManager.checkFileExists>[0] = {
		body: { path: 'path_1' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['fileManager.checkFileExists'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.fileManager.checkFileExists(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.fileManager.checkFileExists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/fm/public/v1/file/exist',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('fileManager.createDirectory sends POST with write permissions', async () => {
	const args: Parameters<typeof api.fileManager.createDirectory>[0] = {
		body: { pathToStore: 'pathtostore_1', name: 'Example' },
	};
	const expected = {
		name: 'Example',
		path: 'path_1',
		isFolder: false,
		size: 1,
		filesCount: 1,
		children: [],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(sendpulseEndpointMeta['fileManager.createDirectory'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.fileManager.createDirectory(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.fileManager.createDirectory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/fm/public/v1/directory',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('fileManager.deleteFile sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.fileManager.deleteFile>[0] = {
		body: { path: 'path_1' },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(sendpulseEndpointMeta['fileManager.deleteFile'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.fileManager.deleteFile(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.fileManager.deleteFile(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/fm/public/v1/file',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('fileManager.filterFiles sends POST with read permissions', async () => {
	const args: Parameters<typeof api.fileManager.filterFiles>[0] = {
		body: { path: 'path_1' },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['fileManager.filterFiles'].riskLevel).toBe(
		'read',
	);
	expect(await api.fileManager.filterFiles(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/fm/public/v1/file/filter',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('fileManager.getDirectoryContents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.fileManager.getDirectoryContents>[0] = {
		path: 'path_1',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['fileManager.getDirectoryContents'].riskLevel,
	).toBe('read');
	expect(await api.fileManager.getDirectoryContents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/fm/public/v1/directory/path_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('fileManager.getDirectoryTree sends GET with read permissions', async () => {
	const args: Parameters<typeof api.fileManager.getDirectoryTree>[0] = {};
	const expected = [{ path: 'path_1', name: 'Example', children: [] }] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['fileManager.getDirectoryTree'].riskLevel).toBe(
		'read',
	);
	expect(await api.fileManager.getDirectoryTree(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/fm/public/v1/directory',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('fileManager.getStorageStats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.fileManager.getStorageStats>[0] = {};
	const expected = {
		fileCount: 1,
		directoryCount: 1,
		usedSpace: 1,
		tariffStorageSpace: 1,
		availableSpace: 1,
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['fileManager.getStorageStats'].riskLevel).toBe(
		'read',
	);
	expect(await api.fileManager.getStorageStats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/fm/public/v1/directory/size',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('fileManager.searchFiles sends GET with read permissions', async () => {
	const args: Parameters<typeof api.fileManager.searchFiles>[0] = {
		search: 'search_1',
		path: 'path_1',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['fileManager.searchFiles'].riskLevel).toBe(
		'read',
	);
	expect(await api.fileManager.searchFiles(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/fm/public/v1/directory/find',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ search: ['search_1'], path: ['path_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.assignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.assignContactOperator>[0] = {
		body: { contact_id: 'contact_1', operator_id: 1 },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.assignContactOperator'].riskLevel,
	).toBe('write');
	await expect(
		readonly.instagram.assignContactOperator(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.assignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/operators/assign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.assignContactOperatorGroup sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.assignContactOperatorGroup>[0] = {
		body: { contact_id: 'contact_1', group_id: 'group_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.assignContactOperatorGroup'].riskLevel,
	).toBe('write');
	await expect(
		readonly.instagram.assignContactOperatorGroup(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.assignContactOperatorGroup(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/operators/assignGroup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.closeContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.closeContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.closeContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.instagram.closeContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.closeContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/closeChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.createContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.createContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', text: 'Example' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.createContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.instagram.createContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.createContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/createNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.deleteContact sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.instagram.deleteContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.deleteContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.instagram.deleteContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.deleteContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.deleteContactNote sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.instagram.deleteContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', note_id: 'note_1' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.deleteContactNote'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.instagram.deleteContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.deleteContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/deleteNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.deleteContactPauseAutomation sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.instagram.deleteContactPauseAutomation>[0] =
		{ body: { contact_id: 'contact_1' } };
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.deleteContactPauseAutomation'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.instagram.deleteContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.deleteContactPauseAutomation(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/deletePauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.deleteContactTag sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.instagram.deleteContactTag>[0] = {
		body: { contact_id: 'contact_1', tag: 'tag_1' },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.deleteContactTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.instagram.deleteContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.deleteContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/deleteTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.deleteContactVariable sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.instagram.deleteContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.deleteContactVariable'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.instagram.deleteContactVariable(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.deleteContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/deleteVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.disableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.disableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.disableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.instagram.disableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.disableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/disable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.enableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.enableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.enableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.instagram.enableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.enableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/enable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.getAccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getAccount>[0] = {};
	const expected = {
		success: false,
		data: { tariff: { code: '123456' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getAccount'].riskLevel).toBe('read');
	expect(await api.instagram.getAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getBotStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getBotStatistics>[0] = {
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: { subscribed_total_count: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getBotStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.instagram.getBotStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/bots/statistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getBots sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getBots>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getBots'].riskLevel).toBe('read');
	expect(await api.instagram.getBots(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/bots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getCampaignRecipients sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getCampaignRecipients>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.getCampaignRecipients'].riskLevel,
	).toBe('read');
	expect(await api.instagram.getCampaignRecipients(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/campaigns/recipients',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getCampaignReport sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getCampaignReport>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getCampaignReport'].riskLevel).toBe(
		'read',
	);
	expect(await api.instagram.getCampaignReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/campaigns/report',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getChatMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getChatMessages>[0] = {
		contact_id: 'contact_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getChatMessages'].riskLevel).toBe(
		'read',
	);
	expect(await api.instagram.getChatMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/chats/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getChats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getChats>[0] = {};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getChats'].riskLevel).toBe('read');
	expect(await api.instagram.getChats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/chats',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getContact>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getContact'].riskLevel).toBe('read');
	expect(await api.instagram.getContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/get',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getContactNotes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getContactNotes>[0] = {
		bot_id: 'bot_1',
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getContactNotes'].riskLevel).toBe(
		'read',
	);
	expect(await api.instagram.getContactNotes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/notes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'], contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getContactPauseAutomation sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getContactPauseAutomation>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.getContactPauseAutomation'].riskLevel,
	).toBe('read');
	expect(await api.instagram.getContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/getPauseAutomation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getContactsByTag sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getContactsByTag>[0] = {
		tag: 'tag_1',
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getContactsByTag'].riskLevel).toBe(
		'read',
	);
	expect(await api.instagram.getContactsByTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/getByTag',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ tag: ['tag_1'], bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getContactsByVariable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getContactsByVariable>[0] = {
		variable_value: 'variable_value_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.getContactsByVariable'].riskLevel,
	).toBe('read');
	expect(await api.instagram.getContactsByVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/getByVariable',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ variable_value: ['variable_value_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getFlows sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getFlows>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getFlows'].riskLevel).toBe('read');
	expect(await api.instagram.getFlows(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/flows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getTags>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getTags'].riskLevel).toBe('read');
	expect(await api.instagram.getTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getTriggers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getTriggers>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getTriggers'].riskLevel).toBe('read');
	expect(await api.instagram.getTriggers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/triggers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.getVariables sends GET with read permissions', async () => {
	const args: Parameters<typeof api.instagram.getVariables>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.getVariables'].riskLevel).toBe(
		'read',
	);
	expect(await api.instagram.getVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/variables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.markContactMessagesRead sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.instagram.markContactMessagesRead>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.markContactMessagesRead'].riskLevel,
	).toBe('write');
	await expect(
		readonly.instagram.markContactMessagesRead(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.markContactMessagesRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/mark-read',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.markContactMessagesUnread sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.instagram.markContactMessagesUnread>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.markContactMessagesUnread'].riskLevel,
	).toBe('write');
	await expect(
		readonly.instagram.markContactMessagesUnread(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.markContactMessagesUnread(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/mark-unread',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('instagram.openContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.openContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.openContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.instagram.openContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.openContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/openChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.reactToMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.instagram.reactToMessage>[0] = {
		body: { contact_id: 'contact_1', message_id: 'message_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.reactToMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.instagram.reactToMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.reactToMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/react',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.runFlow sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.instagram.runFlow>[0] = {
		body: { contact_id: 'contact_1', flow_id: 'flow_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.runFlow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.instagram.runFlow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.runFlow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/flows/run',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.runFlowByTrigger sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.instagram.runFlowByTrigger>[0] = {
		body: { contact_id: 'contact_1', trigger_keyword: 'trigger_keyword_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.runFlowByTrigger'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.instagram.runFlowByTrigger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.runFlowByTrigger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/flows/runByTrigger',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.sendCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.instagram.sendCampaign>[0] = {
		body: {
			title: 'title_1',
			bot_id: 'bot_1',
			messages: [{ type: 'text', message: { text: 'Example' } }],
		},
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.sendCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.instagram.sendCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.sendCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/campaigns/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.sendMessages sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.instagram.sendMessages>[0] = {
		body: {
			contact_id: 'contact_1',
			messages: [{ type: 'text', message: { text: 'Example' } }],
		},
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.sendMessages'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.instagram.sendMessages(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.sendMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.setContactPauseAutomation sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.setContactPauseAutomation>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.setContactPauseAutomation'].riskLevel,
	).toBe('write');
	await expect(
		readonly.instagram.setContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.setContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/setPauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.setContactTags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.setContactTags>[0] = {
		body: { contact_id: 'contact_1', tags: ['tags_1'] },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.setContactTags'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.instagram.setContactTags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.setContactTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/setTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.setContactVariable sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.setContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.setContactVariable'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.instagram.setContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.setContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/setVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.unassignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.unassignContactOperator>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['instagram.unassignContactOperator'].riskLevel,
	).toBe('write');
	await expect(
		readonly.instagram.unassignContactOperator(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.unassignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/operators/unAssign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('instagram.updateContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.instagram.updateContactNote>[0] = {
		body: {
			contact_id: 'contact_1',
			bot_id: 'bot_1',
			text: 'Example',
			note_id: 'note_1',
		},
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['instagram.updateContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.instagram.updateContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.instagram.updateContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/instagram/contacts/updateNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.assignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.assignContactOperator>[0] = {
		body: { contact_id: 'contact_1', operator_id: 1 },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['liveChat.assignContactOperator'].riskLevel,
	).toBe('write');
	await expect(readonly.liveChat.assignContactOperator(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.assignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/operators/assign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.assignContactOperatorGroup sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.assignContactOperatorGroup>[0] = {
		body: { contact_id: 'contact_1', group_id: 'group_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['liveChat.assignContactOperatorGroup'].riskLevel,
	).toBe('write');
	await expect(
		readonly.liveChat.assignContactOperatorGroup(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.assignContactOperatorGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/operators/assignGroup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.closeContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.closeContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.closeContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.liveChat.closeContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.closeContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/closeChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.createContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.createContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', text: 'Example' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.createContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.liveChat.createContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.createContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/createNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.deleteContact sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.liveChat.deleteContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.deleteContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.liveChat.deleteContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.deleteContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.deleteContactNote sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.liveChat.deleteContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', note_id: 'note_1' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.deleteContactNote'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.liveChat.deleteContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.deleteContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/deleteNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.deleteContactPauseAutomation sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.liveChat.deleteContactPauseAutomation>[0] =
		{ body: { contact_id: 'contact_1' } };
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['liveChat.deleteContactPauseAutomation'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.liveChat.deleteContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.deleteContactPauseAutomation(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/deletePauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.deleteContactTag sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.liveChat.deleteContactTag>[0] = {
		body: { contact_id: 'contact_1', tag: 'tag_1' },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.deleteContactTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.liveChat.deleteContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.deleteContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/deleteTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.deleteContactVariable sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.liveChat.deleteContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['liveChat.deleteContactVariable'].riskLevel,
	).toBe('destructive');
	await expect(readonly.liveChat.deleteContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.deleteContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/deleteVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.disableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.disableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.disableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.liveChat.disableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.disableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/disable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.enableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.enableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.enableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.liveChat.enableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.enableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/enable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.getAccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getAccount>[0] = {};
	const expected = {
		success: false,
		data: { tariff: { code: '123456' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getAccount'].riskLevel).toBe('read');
	expect(await api.liveChat.getAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getBotStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getBotStatistics>[0] = {
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: { subscribed_total_count: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getBotStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.liveChat.getBotStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/bots/statistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getBots sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getBots>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getBots'].riskLevel).toBe('read');
	expect(await api.liveChat.getBots(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/bots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getChatMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getChatMessages>[0] = {
		contact_id: 'contact_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getChatMessages'].riskLevel).toBe(
		'read',
	);
	expect(await api.liveChat.getChatMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/chats/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getChats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getChats>[0] = {};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getChats'].riskLevel).toBe('read');
	expect(await api.liveChat.getChats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/chats',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getContact>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getContact'].riskLevel).toBe('read');
	expect(await api.liveChat.getContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/get',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getContactNotes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getContactNotes>[0] = {
		bot_id: 'bot_1',
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getContactNotes'].riskLevel).toBe(
		'read',
	);
	expect(await api.liveChat.getContactNotes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/notes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'], contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getContactPauseAutomation sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getContactPauseAutomation>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['liveChat.getContactPauseAutomation'].riskLevel,
	).toBe('read');
	expect(await api.liveChat.getContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/getPauseAutomation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getContactsByTag sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getContactsByTag>[0] = {
		tag: 'tag_1',
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getContactsByTag'].riskLevel).toBe(
		'read',
	);
	expect(await api.liveChat.getContactsByTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/getByTag',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ tag: ['tag_1'], bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getContactsByVariable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getContactsByVariable>[0] = {
		variable_value: 'variable_value_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['liveChat.getContactsByVariable'].riskLevel,
	).toBe('read');
	expect(await api.liveChat.getContactsByVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/getByVariable',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ variable_value: ['variable_value_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getFlows sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getFlows>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getFlows'].riskLevel).toBe('read');
	expect(await api.liveChat.getFlows(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/flows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getTags>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getTags'].riskLevel).toBe('read');
	expect(await api.liveChat.getTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getTriggers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getTriggers>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getTriggers'].riskLevel).toBe('read');
	expect(await api.liveChat.getTriggers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/triggers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.getVariables sends GET with read permissions', async () => {
	const args: Parameters<typeof api.liveChat.getVariables>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.getVariables'].riskLevel).toBe('read');
	expect(await api.liveChat.getVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/variables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.markContactMessagesRead sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.markContactMessagesRead>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['liveChat.markContactMessagesRead'].riskLevel,
	).toBe('write');
	await expect(
		readonly.liveChat.markContactMessagesRead(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.markContactMessagesRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/mark-read',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.markContactMessagesUnread sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.markContactMessagesUnread>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['liveChat.markContactMessagesUnread'].riskLevel,
	).toBe('write');
	await expect(
		readonly.liveChat.markContactMessagesUnread(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.markContactMessagesUnread(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/mark-unread',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('liveChat.openContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.openContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.openContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.liveChat.openContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.openContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/openChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.runFlow sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.liveChat.runFlow>[0] = {
		body: { contact_id: 'contact_1', flow_id: 'flow_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.runFlow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.liveChat.runFlow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.runFlow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/flows/run',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.runFlowByTrigger sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.liveChat.runFlowByTrigger>[0] = {
		body: { contact_id: 'contact_1', trigger_keyword: 'trigger_keyword_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.runFlowByTrigger'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.liveChat.runFlowByTrigger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.runFlowByTrigger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/flows/runByTrigger',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.sendMessages sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.liveChat.sendMessages>[0] = {
		body: { contact_id: 'contact_1', messages: [{ type: 'text' }] },
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.sendMessages'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.liveChat.sendMessages(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.sendMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.setContactName sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.setContactName>[0] = {
		body: { contact_id: 'contact_1', name: 'Example' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.setContactName'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.liveChat.setContactName(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.setContactName(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/setName',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.setContactPauseAutomation sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.setContactPauseAutomation>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['liveChat.setContactPauseAutomation'].riskLevel,
	).toBe('write');
	await expect(
		readonly.liveChat.setContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.setContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/setPauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.setContactTags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.setContactTags>[0] = {
		body: { contact_id: 'contact_1', tags: ['tags_1'] },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.setContactTags'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.liveChat.setContactTags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.setContactTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/setTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.setContactVariable sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.setContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.setContactVariable'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.liveChat.setContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.setContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/setVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.unassignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.unassignContactOperator>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['liveChat.unassignContactOperator'].riskLevel,
	).toBe('write');
	await expect(
		readonly.liveChat.unassignContactOperator(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.unassignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/operators/unAssign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('liveChat.updateContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.liveChat.updateContactNote>[0] = {
		body: {
			contact_id: 'contact_1',
			bot_id: 'bot_1',
			text: 'Example',
			note_id: 'note_1',
		},
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['liveChat.updateContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.liveChat.updateContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.liveChat.updateContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/live-chat/contacts/updateNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('popups.createProject sends POST with write permissions', async () => {
	const args: Parameters<typeof api.popups.createProject>[0] = {
		body: { name: 'Example', url: 'https://example.com/updates' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.createProject'].riskLevel).toBe('write');
	await expect(readonly.popups.createProject(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.popups.createProject(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/widgets',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('popups.deletePopup sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.popups.deletePopup>[0] = {
		popupId: 'popupid_1',
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.deletePopup'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.popups.deletePopup(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.popups.deletePopup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/popups/popupid_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.getAggregatedNpsStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.getAggregatedNpsStatistics>[0] = {
		popupId: 'popupid_1',
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['popups.getAggregatedNpsStatistics'].riskLevel,
	).toBe('read');
	expect(await api.popups.getAggregatedNpsStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/statistics/nps/popupid_1/aggregated',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.getNpsStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.getNpsStatistics>[0] = {
		popupId: 'popupid_1',
		offset: 1,
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.getNpsStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.popups.getNpsStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/statistics/nps/popupid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.getPopupStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.getPopupStatistics>[0] = {
		popupId: 'popupid_1',
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.getPopupStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.popups.getPopupStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/statistics/popup/popupid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.getProjectStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.getProjectStatistics>[0] = {
		projectId: 'projectid_1',
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.getProjectStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.popups.getProjectStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/statistics/widget/projectid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.getSubscriber sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.getSubscriber>[0] = {
		subscriberId: 1,
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.getSubscriber'].riskLevel).toBe('read');
	expect(await api.popups.getSubscriber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/subscribers/get/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.getTariffLimits sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.getTariffLimits>[0] = {};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.getTariffLimits'].riskLevel).toBe(
		'read',
	);
	expect(await api.popups.getTariffLimits(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/tariff/limits',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.listPopupConditions sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.listPopupConditions>[0] = {};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.listPopupConditions'].riskLevel).toBe(
		'read',
	);
	expect(await api.popups.listPopupConditions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/popups/conditions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.listPopups sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.listPopups>[0] = {
		projectId: 'projectid_1',
		offset: 1,
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.listPopups'].riskLevel).toBe('read');
	expect(await api.popups.listPopups(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/popups/list/projectid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.listProjects sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.listProjects>[0] = { offset: 1 };
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.listProjects'].riskLevel).toBe('read');
	expect(await api.popups.listProjects(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/widgets/list',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.listQuizPopups sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.listQuizPopups>[0] = {
		projectId: 'projectid_1',
		offset: 1,
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.listQuizPopups'].riskLevel).toBe('read');
	expect(await api.popups.listQuizPopups(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/popups/list/quiz/projectid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.listSubscribersByPopup sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.listSubscribersByPopup>[0] = {
		popupId: 'popupid_1',
		offset: 1,
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.listSubscribersByPopup'].riskLevel).toBe(
		'read',
	);
	expect(await api.popups.listSubscribersByPopup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/subscribers/by-popup/popupid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.listSubscribersByProject sends GET with read permissions', async () => {
	const args: Parameters<typeof api.popups.listSubscribersByProject>[0] = {
		projectId: 'projectid_1',
		offset: 1,
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['popups.listSubscribersByProject'].riskLevel,
	).toBe('read');
	expect(await api.popups.listSubscribersByProject(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/subscribers/by-project/projectid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('popups.setPopupState sends POST with write permissions', async () => {
	const args: Parameters<typeof api.popups.setPopupState>[0] = {
		popupId: 'popupid_1',
		body: { is_enabled: false },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['popups.setPopupState'].riskLevel).toBe('write');
	await expect(readonly.popups.setPopupState(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.popups.setPopupState(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/pop-ups/popups/popupid_1/set-state',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.addSmsBlacklist sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.addSmsBlacklist>[0] = {
		body: { phones: ['phones_1'], description: 'Example' },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.addSmsBlacklist'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.addSmsBlacklist(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.addSmsBlacklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/black_list',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.addSmsNumbers sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.addSmsNumbers>[0] = {
		body: { addressBookId: 1, phones: ['phones_1'] },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.addSmsNumbers'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.addSmsNumbers(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.addSmsNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/numbers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.addSmsNumbersWithVariables sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.addSmsNumbersWithVariables>[0] = {
		body: { addressBookId: 1, phones: {} },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['sms.addSmsNumbersWithVariables'].riskLevel,
	).toBe('destructive');
	await expect(readonly.sms.addSmsNumbersWithVariables(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.addSmsNumbersWithVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/numbers/variables',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.cancelSmsCampaign sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.cancelSmsCampaign>[0] = { id: 1 };
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.cancelSmsCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.cancelSmsCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.cancelSmsCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/campaigns/cancel/1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('sms.createSmsCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.createSmsCampaign>[0] = {
		body: { sender: 'sender_1', addressBookId: 1, body: 'Example' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.createSmsCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.createSmsCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.createSmsCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/campaigns',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.deleteSmsCampaign sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.deleteSmsCampaign>[0] = {
		body: { id: 1 },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.deleteSmsCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.deleteSmsCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.deleteSmsCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/campaigns',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.getSmsBlacklist sends GET with read permissions', async () => {
	const args: Parameters<typeof api.sms.getSmsBlacklist>[0] = {};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.getSmsBlacklist'].riskLevel).toBe('read');
	expect(await api.sms.getSmsBlacklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/black_list',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('sms.getSmsCampaignInfo sends GET with read permissions', async () => {
	const args: Parameters<typeof api.sms.getSmsCampaignInfo>[0] = { id: 1 };
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.getSmsCampaignInfo'].riskLevel).toBe(
		'read',
	);
	expect(await api.sms.getSmsCampaignInfo(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/campaigns/info/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('sms.getSmsCampaigns sends GET with read permissions', async () => {
	const args: Parameters<typeof api.sms.getSmsCampaigns>[0] = {};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.getSmsCampaigns'].riskLevel).toBe('read');
	expect(await api.sms.getSmsCampaigns(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/campaigns/list',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('sms.getSmsNumberInfo sends GET with read permissions', async () => {
	const args: Parameters<typeof api.sms.getSmsNumberInfo>[0] = {
		addressBookId: 1,
		phoneNumber: 'phonenumber_1',
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.getSmsNumberInfo'].riskLevel).toBe('read');
	expect(await api.sms.getSmsNumberInfo(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/numbers/info/1/phonenumber_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('sms.getSmsSenders sends GET with read permissions', async () => {
	const args: Parameters<typeof api.sms.getSmsSenders>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.getSmsSenders'].riskLevel).toBe('read');
	expect(await api.sms.getSmsSenders(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/senders',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('sms.removeSmsBlacklist sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.removeSmsBlacklist>[0] = {
		body: { phones: ['phones_1'] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.removeSmsBlacklist'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.removeSmsBlacklist(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.removeSmsBlacklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/black_list',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.removeSmsNumbers sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.removeSmsNumbers>[0] = {
		body: { addressBookId: 1, phones: ['phones_1'] },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.removeSmsNumbers'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.removeSmsNumbers(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.removeSmsNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/numbers',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.sendSmsToNumbers sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.sendSmsToNumbers>[0] = {
		body: { sender: 'sender_1', phones: ['phones_1'], body: 'Example' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.sendSmsToNumbers'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.sendSmsToNumbers(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.sendSmsToNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/sms/send');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.updateContactPhone sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.sms.updateContactPhone>[0] = {
		id: 1,
		body: { email: 'member@example.com', phone: '+12025550123' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.updateContactPhone'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.sms.updateContactPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.updateContactPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/phone',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.updateSmsVariablesBatch sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.updateSmsVariablesBatch>[0] = {
		body: {
			addressBookId: 1,
			phones: ['phones_1'],
			variables: [{ name: 'Example', type: 'string', value: 'value_1' }],
		},
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.updateSmsVariablesBatch'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.sms.updateSmsVariablesBatch(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.updateSmsVariablesBatch(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/sms/numbers',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('sms.updateSmsVariablesSingle sends POST with write permissions', async () => {
	const args: Parameters<typeof api.sms.updateSmsVariablesSingle>[0] = {
		id: 1,
		body: {
			phone: '+12025550123',
			variables: [{ name: 'Example', value: 'value_1' }],
		},
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['sms.updateSmsVariablesSingle'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.sms.updateSmsVariablesSingle(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.updateSmsVariablesSingle(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/addressbooks/1/phones/variable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('smtp.addSmtpDomain sends POST with write permissions', async () => {
	const args: Parameters<typeof api.smtp.addSmtpDomain>[0] = {
		domain: 'domain_1',
	};
	const expected = { data: { result: false } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.addSmtpDomain'].riskLevel).toBe('write');
	await expect(readonly.smtp.addSmtpDomain(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.smtp.addSmtpDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/email-service/smtp/sender_domains/domain_1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.addSmtpSender sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.smtp.addSmtpSender>[0] = {
		body: { email: 'member@example.com', name: 'Example' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.addSmtpSender'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.smtp.addSmtpSender(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.smtp.addSmtpSender(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/senders');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('smtp.getSmtpAllowedDomains sends GET with read permissions', async () => {
	const args: Parameters<typeof api.smtp.getSmtpAllowedDomains>[0] = {};
	const expected = { data: { result: false } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.getSmtpAllowedDomains'].riskLevel).toBe(
		'read',
	);
	expect(await api.smtp.getSmtpAllowedDomains(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/email-service/smtp/sender_domains',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.getSmtpBouncesDay sends GET with read permissions', async () => {
	const args: Parameters<typeof api.smtp.getSmtpBouncesDay>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.getSmtpBouncesDay'].riskLevel).toBe(
		'read',
	);
	expect(await api.smtp.getSmtpBouncesDay(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/bounces/day',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.getSmtpBouncesTotal sends GET with read permissions', async () => {
	const args: Parameters<typeof api.smtp.getSmtpBouncesTotal>[0] = {};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.getSmtpBouncesTotal'].riskLevel).toBe(
		'read',
	);
	expect(await api.smtp.getSmtpBouncesTotal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/bounces/day/total',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.getSmtpEmailInfo sends GET with read permissions', async () => {
	const args: Parameters<typeof api.smtp.getSmtpEmailInfo>[0] = {
		id: 'example_1',
	};
	const expected = { id: 'example_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.getSmtpEmailInfo'].riskLevel).toBe('read');
	expect(await api.smtp.getSmtpEmailInfo(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/emails/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.getSmtpEmails sends GET with read permissions', async () => {
	const args: Parameters<typeof api.smtp.getSmtpEmails>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.getSmtpEmails'].riskLevel).toBe('read');
	expect(await api.smtp.getSmtpEmails(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/emails',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.getSmtpEmailsBatchInfo sends POST with read permissions', async () => {
	const args: Parameters<typeof api.smtp.getSmtpEmailsBatchInfo>[0] = {
		body: { emails: ['member@example.com'] },
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.getSmtpEmailsBatchInfo'].riskLevel).toBe(
		'read',
	);
	expect(await api.smtp.getSmtpEmailsBatchInfo(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/emails/info',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('smtp.getSmtpEmailsTotal sends GET with read permissions', async () => {
	const args: Parameters<typeof api.smtp.getSmtpEmailsTotal>[0] = {};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.getSmtpEmailsTotal'].riskLevel).toBe(
		'read',
	);
	expect(await api.smtp.getSmtpEmailsTotal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/emails/total',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.getSmtpIps sends GET with read permissions', async () => {
	const args: Parameters<typeof api.smtp.getSmtpIps>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.getSmtpIps'].riskLevel).toBe('read');
	expect(await api.smtp.getSmtpIps(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/smtp/ips');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.getSmtpSenders sends GET with read permissions', async () => {
	const args: Parameters<typeof api.smtp.getSmtpSenders>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.getSmtpSenders'].riskLevel).toBe('read');
	expect(await api.smtp.getSmtpSenders(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/senders',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.getSmtpUnsubscribed sends GET with read permissions', async () => {
	const args: Parameters<typeof api.smtp.getSmtpUnsubscribed>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.getSmtpUnsubscribed'].riskLevel).toBe(
		'read',
	);
	expect(await api.smtp.getSmtpUnsubscribed(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/unsubscribe',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.removeSmtpUnsubscribe sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.smtp.removeSmtpUnsubscribe>[0] = {
		body: ['_1'],
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.removeSmtpUnsubscribe'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.smtp.removeSmtpUnsubscribe(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.smtp.removeSmtpUnsubscribe(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/unsubscribe',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('smtp.resubscribeSmtpRecipient sends POST with write permissions', async () => {
	const args: Parameters<typeof api.smtp.resubscribeSmtpRecipient>[0] = {
		body: { email: 'member@example.com', sender: 'sender_1' },
	};
	const expected = { id: 'example_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.resubscribeSmtpRecipient'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.smtp.resubscribeSmtpRecipient(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.smtp.resubscribeSmtpRecipient(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/resubscribe',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('smtp.searchSmtpUnsubscribe sends GET with read permissions', async () => {
	const args: Parameters<typeof api.smtp.searchSmtpUnsubscribe>[0] = {
		email: 'member@example.com',
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.searchSmtpUnsubscribe'].riskLevel).toBe(
		'read',
	);
	expect(await api.smtp.searchSmtpUnsubscribe(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/unsubscribe/search',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ email: ['member@example.com'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('smtp.sendSmtpEmail sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.smtp.sendSmtpEmail>[0] = {
		body: {
			email: {
				from: { name: 'Sender', email: 'sender@example.com' },
				to: [{ email: 'reader@example.com' }],
				subject: 'Hello',
				html: 'SGVsbG8=',
				text: 'Hello',
			},
		},
	};
	const expected = { id: 'example_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['smtp.sendSmtpEmail'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.smtp.sendSmtpEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.smtp.sendSmtpEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/emails',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('smtp.unsubscribeSmtpRecipients sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.smtp.unsubscribeSmtpRecipients>[0] = {
		body: [{ email: 'member@example.com' }],
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['smtp.unsubscribeSmtpRecipients'].riskLevel,
	).toBe('destructive');
	await expect(readonly.smtp.unsubscribeSmtpRecipients(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.smtp.unsubscribeSmtpRecipients(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/smtp/unsubscribe',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.assignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.assignContactOperator>[0] = {
		body: { contact_id: 'contact_1', operator_id: 1 },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.assignContactOperator'].riskLevel,
	).toBe('write');
	await expect(readonly.telegram.assignContactOperator(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.assignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/operators/assign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.assignContactOperatorGroup sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.assignContactOperatorGroup>[0] = {
		body: { contact_id: 'contact_1', group_id: 'group_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.assignContactOperatorGroup'].riskLevel,
	).toBe('write');
	await expect(
		readonly.telegram.assignContactOperatorGroup(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.assignContactOperatorGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/operators/assignGroup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.closeContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.closeContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.closeContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.telegram.closeContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.closeContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/closeChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.createContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.createContact>[0] = {
		body: { telegram_id: 1, bot_id: 'bot_1' },
	};
	const expected = { id: 'example_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.createContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.telegram.createContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.createContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.createContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.createContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', text: 'Example' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.createContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.telegram.createContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.createContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/createNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.deleteContact sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.deleteContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.deleteContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.telegram.deleteContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.deleteContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.deleteContactNote sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.deleteContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', note_id: 'note_1' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.deleteContactNote'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.telegram.deleteContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.deleteContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/deleteNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.deleteContactPauseAutomation sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.deleteContactPauseAutomation>[0] =
		{ body: { contact_id: 'contact_1' } };
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.deleteContactPauseAutomation'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.telegram.deleteContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.deleteContactPauseAutomation(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/deletePauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.deleteContactTag sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.deleteContactTag>[0] = {
		body: { contact_id: 'contact_1', tag: 'tag_1' },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.deleteContactTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.telegram.deleteContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.deleteContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/deleteTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.deleteContactVariable sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.deleteContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.deleteContactVariable'].riskLevel,
	).toBe('destructive');
	await expect(readonly.telegram.deleteContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.deleteContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/deleteVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.disableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.disableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.disableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.telegram.disableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.disableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/disable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.enableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.enableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.enableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.telegram.enableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.enableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/enable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.getAccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getAccount>[0] = {};
	const expected = {
		success: false,
		data: { tariff: { code: '123456' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getAccount'].riskLevel).toBe('read');
	expect(await api.telegram.getAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getBotStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getBotStatistics>[0] = {
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: { subscribed_total_count: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getBotStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.telegram.getBotStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/bots/statistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getBots sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getBots>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getBots'].riskLevel).toBe('read');
	expect(await api.telegram.getBots(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/bots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getCampaignRecipients sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getCampaignRecipients>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.getCampaignRecipients'].riskLevel,
	).toBe('read');
	expect(await api.telegram.getCampaignRecipients(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/campaigns/recipients',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getCampaignReport sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getCampaignReport>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getCampaignReport'].riskLevel).toBe(
		'read',
	);
	expect(await api.telegram.getCampaignReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/campaigns/report',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getChatMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getChatMessages>[0] = {
		contact_id: 'contact_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getChatMessages'].riskLevel).toBe(
		'read',
	);
	expect(await api.telegram.getChatMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/chats/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getChats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getChats>[0] = {};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getChats'].riskLevel).toBe('read');
	expect(await api.telegram.getChats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/chats',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getContact>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getContact'].riskLevel).toBe('read');
	expect(await api.telegram.getContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/get',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getContactByTelegramId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getContactByTelegramId>[0] = {
		bot_id: 'bot_1',
		telegram_id: 1,
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.getContactByTelegramId'].riskLevel,
	).toBe('read');
	expect(await api.telegram.getContactByTelegramId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/getByTelegramId',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'], telegram_id: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getContactNotes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getContactNotes>[0] = {
		bot_id: 'bot_1',
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getContactNotes'].riskLevel).toBe(
		'read',
	);
	expect(await api.telegram.getContactNotes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/notes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'], contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getContactPauseAutomation sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getContactPauseAutomation>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.getContactPauseAutomation'].riskLevel,
	).toBe('read');
	expect(await api.telegram.getContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/getPauseAutomation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getContactsByTag sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getContactsByTag>[0] = {
		tag: 'tag_1',
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getContactsByTag'].riskLevel).toBe(
		'read',
	);
	expect(await api.telegram.getContactsByTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/getByTag',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ tag: ['tag_1'], bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getContactsByVariable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getContactsByVariable>[0] = {
		variable_value: 'variable_value_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.getContactsByVariable'].riskLevel,
	).toBe('read');
	expect(await api.telegram.getContactsByVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/getByVariable',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ variable_value: ['variable_value_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getFlows sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getFlows>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getFlows'].riskLevel).toBe('read');
	expect(await api.telegram.getFlows(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/flows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getTags>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getTags'].riskLevel).toBe('read');
	expect(await api.telegram.getTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getTriggers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getTriggers>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getTriggers'].riskLevel).toBe('read');
	expect(await api.telegram.getTriggers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/triggers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.getVariables sends GET with read permissions', async () => {
	const args: Parameters<typeof api.telegram.getVariables>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.getVariables'].riskLevel).toBe('read');
	expect(await api.telegram.getVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/variables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.markContactMessagesRead sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.telegram.markContactMessagesRead>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.markContactMessagesRead'].riskLevel,
	).toBe('write');
	await expect(
		readonly.telegram.markContactMessagesRead(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.markContactMessagesRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/mark-read',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.markContactMessagesUnread sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.telegram.markContactMessagesUnread>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.markContactMessagesUnread'].riskLevel,
	).toBe('write');
	await expect(
		readonly.telegram.markContactMessagesUnread(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.markContactMessagesUnread(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/mark-unread',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('telegram.openContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.openContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.openContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.telegram.openContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.openContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/openChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.reactToMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.reactToMessage>[0] = {
		body: { contact_id: 'contact_1', message_id: 'message_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.reactToMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.telegram.reactToMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.reactToMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/react',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.runFlow sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.runFlow>[0] = {
		body: { contact_id: 'contact_1', flow_id: 'flow_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.runFlow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.telegram.runFlow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.runFlow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/flows/run',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.runFlowByTrigger sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.runFlowByTrigger>[0] = {
		body: { contact_id: 'contact_1', trigger_keyword: 'trigger_keyword_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.runFlowByTrigger'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.telegram.runFlowByTrigger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.runFlowByTrigger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/flows/runByTrigger',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.sendCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.sendCampaign>[0] = {
		body: {
			title: 'title_1',
			bot_id: 'bot_1',
			messages: [{ type: 'type_1', message: { text: 'Example' } }],
		},
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.sendCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.telegram.sendCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.sendCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/campaigns/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.sendMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.sendMessage>[0] = {
		body: { contact_id: 'contact_1', message: { type: 'text' } },
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.sendMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.telegram.sendMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.sendMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.sendTextMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.telegram.sendTextMessage>[0] = {
		body: { contact_id: 'contact_1', text: 'Example' },
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.sendTextMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.telegram.sendTextMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.sendTextMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/sendText',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.setContactPauseAutomation sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.setContactPauseAutomation>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.setContactPauseAutomation'].riskLevel,
	).toBe('write');
	await expect(
		readonly.telegram.setContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.setContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/setPauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.setContactTags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.setContactTags>[0] = {
		body: { contact_id: 'contact_1', tags: ['tags_1'] },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.setContactTags'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.telegram.setContactTags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.setContactTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/setTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.setContactVariable sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.setContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.setContactVariable'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.telegram.setContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.setContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/setVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.unassignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.unassignContactOperator>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['telegram.unassignContactOperator'].riskLevel,
	).toBe('write');
	await expect(
		readonly.telegram.unassignContactOperator(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.unassignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/operators/unAssign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('telegram.updateContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.telegram.updateContactNote>[0] = {
		body: {
			contact_id: 'contact_1',
			bot_id: 'bot_1',
			text: 'Example',
			note_id: 'note_1',
		},
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['telegram.updateContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.telegram.updateContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.telegram.updateContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/telegram/contacts/updateNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.assignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.assignContactOperator>[0] = {
		body: { contact_id: 'contact_1', operator_id: 1 },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.assignContactOperator'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.tiktok.assignContactOperator(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.assignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/operators/assign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.assignContactOperatorGroup sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.assignContactOperatorGroup>[0] = {
		body: { contact_id: 'contact_1', group_id: 'group_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['tiktok.assignContactOperatorGroup'].riskLevel,
	).toBe('write');
	await expect(
		readonly.tiktok.assignContactOperatorGroup(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.assignContactOperatorGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/operators/assignGroup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.closeContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.closeContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.closeContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.tiktok.closeContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.closeContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/closeChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.createContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.createContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', text: 'Example' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.createContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.tiktok.createContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.createContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/createNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.deleteContact sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tiktok.deleteContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.deleteContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tiktok.deleteContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.deleteContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.deleteContactNote sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tiktok.deleteContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', note_id: 'note_1' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.deleteContactNote'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tiktok.deleteContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.deleteContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/deleteNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.deleteContactPauseAutomation sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tiktok.deleteContactPauseAutomation>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['tiktok.deleteContactPauseAutomation'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.tiktok.deleteContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.deleteContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/deletePauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.deleteContactTag sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tiktok.deleteContactTag>[0] = {
		body: { contact_id: 'contact_1', tag: 'tag_1' },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.deleteContactTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tiktok.deleteContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.deleteContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/deleteTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.deleteContactVariable sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tiktok.deleteContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.deleteContactVariable'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tiktok.deleteContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.deleteContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/deleteVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.disableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.disableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.disableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.tiktok.disableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.disableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/disable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.enableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.enableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.enableContact'].riskLevel).toBe('write');
	await expect(readonly.tiktok.enableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.enableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/enable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.getAccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getAccount>[0] = {};
	const expected = {
		success: false,
		data: { tariff: { code: '123456' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getAccount'].riskLevel).toBe('read');
	expect(await api.tiktok.getAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getBotStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getBotStatistics>[0] = {
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: { subscribed_total_count: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getBotStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.tiktok.getBotStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/bots/statistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getBots sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getBots>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getBots'].riskLevel).toBe('read');
	expect(await api.tiktok.getBots(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/bots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getCampaignRecipients sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getCampaignRecipients>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getCampaignRecipients'].riskLevel).toBe(
		'read',
	);
	expect(await api.tiktok.getCampaignRecipients(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/campaigns/recipients',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getCampaignReport sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getCampaignReport>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getCampaignReport'].riskLevel).toBe(
		'read',
	);
	expect(await api.tiktok.getCampaignReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/campaigns/report',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getChatMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getChatMessages>[0] = {
		contact_id: 'contact_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getChatMessages'].riskLevel).toBe(
		'read',
	);
	expect(await api.tiktok.getChatMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/chats/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getChats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getChats>[0] = {};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getChats'].riskLevel).toBe('read');
	expect(await api.tiktok.getChats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/chats',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getContact>[0] = { id: 'example_1' };
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getContact'].riskLevel).toBe('read');
	expect(await api.tiktok.getContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/get',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getContactNotes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getContactNotes>[0] = {
		bot_id: 'bot_1',
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getContactNotes'].riskLevel).toBe(
		'read',
	);
	expect(await api.tiktok.getContactNotes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/notes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'], contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getContactPauseAutomation sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getContactPauseAutomation>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['tiktok.getContactPauseAutomation'].riskLevel,
	).toBe('read');
	expect(await api.tiktok.getContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/getPauseAutomation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getContactsByTag sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getContactsByTag>[0] = {
		tag: 'tag_1',
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getContactsByTag'].riskLevel).toBe(
		'read',
	);
	expect(await api.tiktok.getContactsByTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/getByTag',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ tag: ['tag_1'], bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getContactsByVariable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getContactsByVariable>[0] = {
		variable_value: 'variable_value_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getContactsByVariable'].riskLevel).toBe(
		'read',
	);
	expect(await api.tiktok.getContactsByVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/getByVariable',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ variable_value: ['variable_value_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getFlows sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getFlows>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getFlows'].riskLevel).toBe('read');
	expect(await api.tiktok.getFlows(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/flows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getTags>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getTags'].riskLevel).toBe('read');
	expect(await api.tiktok.getTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getTriggers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getTriggers>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getTriggers'].riskLevel).toBe('read');
	expect(await api.tiktok.getTriggers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/triggers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.getVariables sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tiktok.getVariables>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.getVariables'].riskLevel).toBe('read');
	expect(await api.tiktok.getVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/variables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.markContactMessagesRead sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.markContactMessagesRead>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['tiktok.markContactMessagesRead'].riskLevel,
	).toBe('write');
	await expect(readonly.tiktok.markContactMessagesRead(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.markContactMessagesRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/mark-read',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.markContactMessagesUnread sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.markContactMessagesUnread>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['tiktok.markContactMessagesUnread'].riskLevel,
	).toBe('write');
	await expect(
		readonly.tiktok.markContactMessagesUnread(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.markContactMessagesUnread(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/mark-unread',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('tiktok.openContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.openContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.openContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.tiktok.openContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.openContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/openChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.runFlow sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tiktok.runFlow>[0] = {
		body: { contact_id: 'contact_1', flow_id: 'flow_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.runFlow'].riskLevel).toBe('destructive');
	await expect(readonly.tiktok.runFlow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.runFlow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/flows/run',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.runFlowByTrigger sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tiktok.runFlowByTrigger>[0] = {
		body: { contact_id: 'contact_1', trigger_keyword: 'trigger_keyword_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.runFlowByTrigger'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tiktok.runFlowByTrigger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.runFlowByTrigger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/flows/runByTrigger',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.sendCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tiktok.sendCampaign>[0] = {
		body: { title: 'title_1', bot_id: 'bot_1', messages: [{ type: 'text' }] },
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.sendCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tiktok.sendCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.sendCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/campaigns/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.sendMessages sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tiktok.sendMessages>[0] = {
		body: {
			contact_id: 'contact_1',
			messages: [{ type: 'text', text: { text: 'Example' } }],
		},
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.sendMessages'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.tiktok.sendMessages(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.sendMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.setContactPauseAutomation sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.setContactPauseAutomation>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['tiktok.setContactPauseAutomation'].riskLevel,
	).toBe('write');
	await expect(
		readonly.tiktok.setContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.setContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/setPauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.setContactTags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.setContactTags>[0] = {
		body: { contact_id: 'contact_1', tags: ['tags_1'] },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.setContactTags'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.tiktok.setContactTags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.setContactTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/setTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.setContactVariable sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.setContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.setContactVariable'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.tiktok.setContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.setContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/setVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.unassignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.unassignContactOperator>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['tiktok.unassignContactOperator'].riskLevel,
	).toBe('write');
	await expect(readonly.tiktok.unassignContactOperator(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.unassignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/operators/unAssign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tiktok.updateContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.tiktok.updateContactNote>[0] = {
		body: {
			contact_id: 'contact_1',
			bot_id: 'bot_1',
			text: 'Example',
			note_id: 'note_1',
		},
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['tiktok.updateContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.tiktok.updateContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tiktok.updateContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/tiktok/contacts/updateNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('verifier.createVerificationReport sends POST with write permissions', async () => {
	const args: Parameters<typeof api.verifier.createVerificationReport>[0] = {
		body: { id: 1 },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['verifier.createVerificationReport'].riskLevel,
	).toBe('write');
	await expect(
		readonly.verifier.createVerificationReport(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.verifier.createVerificationReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/verifier-service/make-report',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('verifier.downloadVerificationReport sends GET with read permissions', async () => {
	const args: Parameters<typeof api.verifier.downloadVerificationReport>[0] = {
		id: 1,
	};
	const expected = '_1' as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['verifier.downloadVerificationReport'].riskLevel,
	).toBe('read');
	expect(await api.verifier.downloadVerificationReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/verifier-service/get-report',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('verifier.getSingleVerificationResult sends GET with read permissions', async () => {
	const args: Parameters<typeof api.verifier.getSingleVerificationResult>[0] = {
		email: 'member@example.com',
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['verifier.getSingleVerificationResult'].riskLevel,
	).toBe('read');
	expect(await api.verifier.getSingleVerificationResult(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/verifier-service/get-single-result',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ email: ['member@example.com'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('verifier.getVerificationProgress sends GET with read permissions', async () => {
	const args: Parameters<typeof api.verifier.getVerificationProgress>[0] = {
		id: 1,
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['verifier.getVerificationProgress'].riskLevel,
	).toBe('read');
	expect(await api.verifier.getVerificationProgress(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/verifier-service/get-progress',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('verifier.getVerificationResults sends GET with read permissions', async () => {
	const args: Parameters<typeof api.verifier.getVerificationResults>[0] = {
		id: 1,
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['verifier.getVerificationResults'].riskLevel,
	).toBe('read');
	expect(await api.verifier.getVerificationResults(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/verifier-service/check',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('verifier.getVerifiedLists sends GET with read permissions', async () => {
	const args: Parameters<typeof api.verifier.getVerifiedLists>[0] = {};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['verifier.getVerifiedLists'].riskLevel).toBe(
		'read',
	);
	expect(await api.verifier.getVerifiedLists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/verifier-service/check-list',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('verifier.verifyMailingList sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.verifier.verifyMailingList>[0] = {
		body: { id: 1 },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['verifier.verifyMailingList'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.verifier.verifyMailingList(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.verifier.verifyMailingList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/verifier-service/send-list-to-verify',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('verifier.verifySingleEmail sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.verifier.verifySingleEmail>[0] = {
		body: { email: 'member@example.com' },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['verifier.verifySingleEmail'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.verifier.verifySingleEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.verifier.verifySingleEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/verifier-service/send-single-to-verify',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('verifier.viewVerificationReport sends GET with read permissions', async () => {
	const args: Parameters<typeof api.verifier.viewVerificationReport>[0] = {
		id: 1,
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['verifier.viewVerificationReport'].riskLevel,
	).toBe('read');
	expect(await api.verifier.viewVerificationReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/verifier-service/check-report',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viber.addViberBlacklist sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.viber.addViberBlacklist>[0] = {
		body: { phones: ['phones_1'] },
	};
	const expected = {} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viber.addViberBlacklist'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.viber.addViberBlacklist(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viber.addViberBlacklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/viber-service/phone-exception',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viber.createViberCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.viber.createViberCampaign>[0] = {
		body: {
			message_type: 2,
			sender_id: 1,
			message_live_time: 600,
			send_date: 'now',
			recipients: [12025550123],
			message: 'Hello',
		},
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viber.createViberCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.viber.createViberCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viber.createViberCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.sendpulse.com/viber');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viber.getViberBlacklist sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viber.getViberBlacklist>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { data: {} } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viber.getViberBlacklist'].riskLevel).toBe(
		'read',
	);
	expect(await api.viber.getViberBlacklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/viber-service/phone-exception',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viber.getViberCampaignStats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viber.getViberCampaignStats>[0] = { id: 1 };
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viber.getViberCampaignStats'].riskLevel).toBe(
		'read',
	);
	expect(await api.viber.getViberCampaignStats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/task/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viber.getViberCampaigns sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viber.getViberCampaigns>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viber.getViberCampaigns'].riskLevel).toBe(
		'read',
	);
	expect(await api.viber.getViberCampaigns(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/task',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viber.getViberRecipients sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viber.getViberRecipients>[0] = { id: 1 };
	const expected = { task_id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viber.getViberRecipients'].riskLevel).toBe(
		'read',
	);
	expect(await api.viber.getViberRecipients(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/task/1/recipients',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viber.getViberSenderProfile sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viber.getViberSenderProfile>[0] = { id: 1 };
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viber.getViberSenderProfile'].riskLevel).toBe(
		'read',
	);
	expect(await api.viber.getViberSenderProfile(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/senders/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viber.getViberSenders sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viber.getViberSenders>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viber.getViberSenders'].riskLevel).toBe('read');
	expect(await api.viber.getViberSenders(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/senders',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viber.removeViberBlacklist sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.viber.removeViberBlacklist>[0] = {
		body: { phones: ['phones_1'] },
	};
	const expected = {} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viber.removeViberBlacklist'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.viber.removeViberBlacklist(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viber.removeViberBlacklist(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/v2/viber-service/phone-exception',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.assignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.assignContactOperator>[0] = {
		body: { contact_id: 'contact_1', operator_id: 1 },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.assignContactOperator'].riskLevel,
	).toBe('write');
	await expect(
		readonly.viberChatbot.assignContactOperator(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.assignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/operators/assign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.assignContactOperatorGroup sends POST with write permissions', async () => {
	const args: Parameters<
		typeof api.viberChatbot.assignContactOperatorGroup
	>[0] = { body: { contact_id: 'contact_1', group_id: 'group_1' } };
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.assignContactOperatorGroup'].riskLevel,
	).toBe('write');
	await expect(
		readonly.viberChatbot.assignContactOperatorGroup(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.assignContactOperatorGroup(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/operators/assignGroup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.closeContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.closeContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.closeContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.viberChatbot.closeContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.closeContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/closeChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.createContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.createContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', text: 'Example' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.createContactNote'].riskLevel,
	).toBe('write');
	await expect(readonly.viberChatbot.createContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.createContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/createNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.deleteContact sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.deleteContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.deleteContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.viberChatbot.deleteContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.deleteContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.deleteContactNote sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.deleteContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', note_id: 'note_1' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.deleteContactNote'].riskLevel,
	).toBe('destructive');
	await expect(readonly.viberChatbot.deleteContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.deleteContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/deleteNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.deleteContactPauseAutomation sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.viberChatbot.deleteContactPauseAutomation
	>[0] = { body: { contact_id: 'contact_1' } };
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.deleteContactPauseAutomation']
			.riskLevel,
	).toBe('destructive');
	await expect(
		readonly.viberChatbot.deleteContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.deleteContactPauseAutomation(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/deletePauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.deleteContactTag sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.deleteContactTag>[0] = {
		body: { contact_id: 'contact_1', tag: 'tag_1' },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.deleteContactTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.viberChatbot.deleteContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.deleteContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/deleteTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.deleteContactVariable sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.deleteContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.deleteContactVariable'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.viberChatbot.deleteContactVariable(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.deleteContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/deleteVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.disableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.disableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.disableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.viberChatbot.disableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.disableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/disable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.enableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.enableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.enableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.viberChatbot.enableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.enableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/enable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.getAccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getAccount>[0] = {};
	const expected = {
		success: false,
		data: { tariff: { code: '123456' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getAccount'].riskLevel).toBe(
		'read',
	);
	expect(await api.viberChatbot.getAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getBotStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getBotStatistics>[0] = {
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: { subscribed_total_count: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getBotStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.viberChatbot.getBotStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/bots/statistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getBots sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getBots>[0] = {};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getBots'].riskLevel).toBe('read');
	expect(await api.viberChatbot.getBots(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/bots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getCampaignRecipients sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getCampaignRecipients>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.getCampaignRecipients'].riskLevel,
	).toBe('read');
	expect(await api.viberChatbot.getCampaignRecipients(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/campaigns/recipients',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getCampaignReport sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getCampaignReport>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.getCampaignReport'].riskLevel,
	).toBe('read');
	expect(await api.viberChatbot.getCampaignReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/campaigns/report',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getChatMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getChatMessages>[0] = {
		contact_id: 'contact_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getChatMessages'].riskLevel).toBe(
		'read',
	);
	expect(await api.viberChatbot.getChatMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/chats/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getChats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getChats>[0] = {};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getChats'].riskLevel).toBe('read');
	expect(await api.viberChatbot.getChats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/chats',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getContact>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getContact'].riskLevel).toBe(
		'read',
	);
	expect(await api.viberChatbot.getContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/get',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getContactNotes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getContactNotes>[0] = {
		bot_id: 'bot_1',
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getContactNotes'].riskLevel).toBe(
		'read',
	);
	expect(await api.viberChatbot.getContactNotes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/notes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'], contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getContactPauseAutomation sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getContactPauseAutomation>[0] =
		{ contact_id: 'contact_1' };
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.getContactPauseAutomation'].riskLevel,
	).toBe('read');
	expect(await api.viberChatbot.getContactPauseAutomation(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/getPauseAutomation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getContactsByTag sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getContactsByTag>[0] = {
		tag: 'tag_1',
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getContactsByTag'].riskLevel).toBe(
		'read',
	);
	expect(await api.viberChatbot.getContactsByTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/getByTag',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ tag: ['tag_1'], bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getContactsByVariable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getContactsByVariable>[0] = {
		variable_value: 'variable_value_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.getContactsByVariable'].riskLevel,
	).toBe('read');
	expect(await api.viberChatbot.getContactsByVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/getByVariable',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ variable_value: ['variable_value_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getFlows sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getFlows>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getFlows'].riskLevel).toBe('read');
	expect(await api.viberChatbot.getFlows(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/flows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getTags>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getTags'].riskLevel).toBe('read');
	expect(await api.viberChatbot.getTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getTriggers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getTriggers>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getTriggers'].riskLevel).toBe(
		'read',
	);
	expect(await api.viberChatbot.getTriggers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/triggers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.getVariables sends GET with read permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.getVariables>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.getVariables'].riskLevel).toBe(
		'read',
	);
	expect(await api.viberChatbot.getVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/variables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.markContactMessagesRead sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.markContactMessagesRead>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.markContactMessagesRead'].riskLevel,
	).toBe('write');
	await expect(
		readonly.viberChatbot.markContactMessagesRead(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.markContactMessagesRead(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/mark-read',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.markContactMessagesUnread sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.markContactMessagesUnread>[0] =
		{ contact_id: 'contact_1' };
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.markContactMessagesUnread'].riskLevel,
	).toBe('write');
	await expect(
		readonly.viberChatbot.markContactMessagesUnread(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.markContactMessagesUnread(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/mark-unread',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('viberChatbot.openContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.openContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.openContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.viberChatbot.openContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.openContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/openChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.runFlow sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.runFlow>[0] = {
		body: { contact_id: 'contact_1', flow_id: 'flow_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.runFlow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.viberChatbot.runFlow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.runFlow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/flows/run',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.runFlowByTrigger sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.runFlowByTrigger>[0] = {
		body: { contact_id: 'contact_1', trigger_keyword: 'trigger_keyword_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.runFlowByTrigger'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.viberChatbot.runFlowByTrigger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.runFlowByTrigger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/flows/runByTrigger',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.sendCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.sendCampaign>[0] = {
		body: { title: 'title_1', bot_id: 'bot_1', messages: [{ type: 'text' }] },
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.sendCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.viberChatbot.sendCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.sendCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/campaigns/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.sendMessages sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.sendMessages>[0] = {
		body: { contact_id: 'contact_1', messages: [{ type: 'text' }] },
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.sendMessages'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.viberChatbot.sendMessages(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.sendMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.setContactPauseAutomation sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.setContactPauseAutomation>[0] =
		{ body: { contact_id: 'contact_1' } };
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.setContactPauseAutomation'].riskLevel,
	).toBe('write');
	await expect(
		readonly.viberChatbot.setContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.setContactPauseAutomation(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/setPauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.setContactTags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.setContactTags>[0] = {
		body: { contact_id: 'contact_1', tags: ['tags_1'] },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['viberChatbot.setContactTags'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.viberChatbot.setContactTags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.setContactTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/setTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.setContactVariable sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.setContactVariable>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.setContactVariable'].riskLevel,
	).toBe('write');
	await expect(
		readonly.viberChatbot.setContactVariable(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.setContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/setVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.unassignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.unassignContactOperator>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.unassignContactOperator'].riskLevel,
	).toBe('write');
	await expect(
		readonly.viberChatbot.unassignContactOperator(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.unassignContactOperator(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/operators/unAssign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('viberChatbot.updateContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.viberChatbot.updateContactNote>[0] = {
		body: {
			contact_id: 'contact_1',
			bot_id: 'bot_1',
			text: 'Example',
			note_id: 'note_1',
		},
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['viberChatbot.updateContactNote'].riskLevel,
	).toBe('write');
	await expect(readonly.viberChatbot.updateContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.viberChatbot.updateContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/viber/chatbots/contacts/updateNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('webPush.createWebPushCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.webPush.createWebPushCampaign>[0] = {
		body: { title: 'title_1', website_id: 1, body: 'Example', ttl: 1 },
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['webPush.createWebPushCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.webPush.createWebPushCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.webPush.createWebPushCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/tasks',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('webPush.getWebPushCampaignStats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webPush.getWebPushCampaignStats>[0] = {
		id: 1,
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['webPush.getWebPushCampaignStats'].riskLevel,
	).toBe('read');
	expect(await api.webPush.getWebPushCampaignStats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/tasks/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('webPush.getWebPushCampaigns sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webPush.getWebPushCampaigns>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['webPush.getWebPushCampaigns'].riskLevel).toBe(
		'read',
	);
	expect(await api.webPush.getWebPushCampaigns(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/tasks',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('webPush.getWebPushCode sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webPush.getWebPushCode>[0] = { id: 1 };
	const expected = { script_url: 'https://example.com/updates' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['webPush.getWebPushCode'].riskLevel).toBe(
		'read',
	);
	expect(await api.webPush.getWebPushCode(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/websites/1/code',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('webPush.getWebPushSubscribersTotal sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webPush.getWebPushSubscribersTotal>[0] = {
		id: 1,
	};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['webPush.getWebPushSubscribersTotal'].riskLevel,
	).toBe('read');
	expect(await api.webPush.getWebPushSubscribersTotal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/websites/1/subscriptions/total',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('webPush.getWebPushSubscriptions sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webPush.getWebPushSubscriptions>[0] = {
		id: 1,
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['webPush.getWebPushSubscriptions'].riskLevel,
	).toBe('read');
	expect(await api.webPush.getWebPushSubscriptions(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/websites/1/subscriptions',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('webPush.getWebPushVariables sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webPush.getWebPushVariables>[0] = { id: 1 };
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['webPush.getWebPushVariables'].riskLevel).toBe(
		'read',
	);
	expect(await api.webPush.getWebPushVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/websites/1/variables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('webPush.getWebPushWebsiteInfo sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webPush.getWebPushWebsiteInfo>[0] = {
		id: 1,
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['webPush.getWebPushWebsiteInfo'].riskLevel).toBe(
		'read',
	);
	expect(await api.webPush.getWebPushWebsiteInfo(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/websites/info/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('webPush.getWebPushWebsites sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webPush.getWebPushWebsites>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['webPush.getWebPushWebsites'].riskLevel).toBe(
		'read',
	);
	expect(await api.webPush.getWebPushWebsites(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/websites',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('webPush.getWebPushWebsitesTotal sends GET with read permissions', async () => {
	const args: Parameters<typeof api.webPush.getWebPushWebsitesTotal>[0] = {};
	const expected = { total: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['webPush.getWebPushWebsitesTotal'].riskLevel,
	).toBe('read');
	expect(await api.webPush.getWebPushWebsitesTotal(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/websites/total',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('webPush.setWebPushSubscriberState sends POST with write permissions', async () => {
	const args: Parameters<typeof api.webPush.setWebPushSubscriberState>[0] = {
		body: { id: 1, state: 0 },
	};
	const expected = { result: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['webPush.setWebPushSubscriberState'].riskLevel,
	).toBe('write');
	await expect(
		readonly.webPush.setWebPushSubscriberState(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.webPush.setWebPushSubscriberState(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/push/subscriptions/state',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.assignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.assignContactOperator>[0] = {
		body: { contact_id: 'contact_1', operator_id: 1 },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.assignContactOperator'].riskLevel,
	).toBe('write');
	await expect(readonly.whatsapp.assignContactOperator(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.assignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/operators/assign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.assignContactOperatorGroup sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.assignContactOperatorGroup>[0] = {
		body: { contact_id: 'contact_1', group_id: 'group_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.assignContactOperatorGroup'].riskLevel,
	).toBe('write');
	await expect(
		readonly.whatsapp.assignContactOperatorGroup(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.assignContactOperatorGroup(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/operators/assignGroup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.closeContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.closeContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.closeContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.closeContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.closeContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/closeChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.createContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.createContact>[0] = {
		body: { phone: '+12025550123', bot_id: 'bot_1' },
	};
	const expected = { id: 'example_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.createContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.createContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.createContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.createContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.createContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', text: 'Example' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.createContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.createContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.createContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/createNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.createTemplate sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.createTemplate>[0] = {
		body: {
			bot_id: 'bot_1',
			category: 'AUTHENTICATION',
			name: 'Example',
			language: 'language_1',
			components: [{}],
		},
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.createTemplate'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.createTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.createTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/templates',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.deleteContact sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.deleteContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.deleteContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.deleteContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.deleteContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.deleteContactNote sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.deleteContactNote>[0] = {
		body: { contact_id: 'contact_1', bot_id: 'bot_1', note_id: 'note_1' },
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.deleteContactNote'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.deleteContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.deleteContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/deleteNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.deleteContactPauseAutomation sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.deleteContactPauseAutomation>[0] =
		{ body: { contact_id: 'contact_1' } };
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.deleteContactPauseAutomation'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.whatsapp.deleteContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.deleteContactPauseAutomation(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/deletePauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.deleteContactTag sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.deleteContactTag>[0] = {
		body: { contact_id: 'contact_1', tag: 'tag_1' },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.deleteContactTag'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.deleteContactTag(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.deleteContactTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/deleteTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.deleteContactVariable sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.deleteContactVariable>[0] = {
		body: { contact_id: 'contact_1', variable_names: ['age'] },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.deleteContactVariable'].riskLevel,
	).toBe('destructive');
	await expect(readonly.whatsapp.deleteContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.deleteContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/deleteVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.deleteTemplate sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.deleteTemplate>[0] = {
		id: 'example_1',
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.deleteTemplate'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.deleteTemplate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.deleteTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/templates/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.disableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.disableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.disableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.disableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.disableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/disable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.enableContact sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.enableContact>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.enableContact'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.enableContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.enableContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/enable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.getAccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getAccount>[0] = {};
	const expected = {
		success: false,
		data: { tariff: { code: '123456' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getAccount'].riskLevel).toBe('read');
	expect(await api.whatsapp.getAccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/account',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getBotStatistics sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getBotStatistics>[0] = {
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: { subscribed_total_count: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getBotStatistics'].riskLevel).toBe(
		'read',
	);
	expect(await api.whatsapp.getBotStatistics(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/bots/statistics',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getBots sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getBots>[0] = { with_stats: true };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getBots'].riskLevel).toBe('read');
	expect(await api.whatsapp.getBots(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/bots',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ with_stats: ['true'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getCampaignRecipients sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getCampaignRecipients>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { list: [], sort: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.getCampaignRecipients'].riskLevel,
	).toBe('read');
	expect(await api.whatsapp.getCampaignRecipients(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/campaigns/recipients',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getCampaignReport sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getCampaignReport>[0] = {
		id: 'example_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getCampaignReport'].riskLevel).toBe(
		'read',
	);
	expect(await api.whatsapp.getCampaignReport(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/campaigns/report',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getChatMessages sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getChatMessages>[0] = {
		contact_id: 'contact_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getChatMessages'].riskLevel).toBe(
		'read',
	);
	expect(await api.whatsapp.getChatMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/chats/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getChats sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getChats>[0] = {};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getChats'].riskLevel).toBe('read');
	expect(await api.whatsapp.getChats(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/chats',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getContact>[0] = {
		id: 'example_1',
	};
	const expected = {
		success: false,
		data: { id: 'example_1', variables: [] },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getContact'].riskLevel).toBe('read');
	expect(await api.whatsapp.getContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/get',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ id: ['example_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getContactByPhone sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getContactByPhone>[0] = {
		phone: '+12025550123',
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getContactByPhone'].riskLevel).toBe(
		'read',
	);
	expect(await api.whatsapp.getContactByPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/getByPhone',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ phone: ['+12025550123'], bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getContactNotes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getContactNotes>[0] = {
		bot_id: 'bot_1',
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { list: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getContactNotes'].riskLevel).toBe(
		'read',
	);
	expect(await api.whatsapp.getContactNotes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/notes',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'], contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getContactPauseAutomation sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getContactPauseAutomation>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.getContactPauseAutomation'].riskLevel,
	).toBe('read');
	expect(await api.whatsapp.getContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/getPauseAutomation',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getContactsByTag sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getContactsByTag>[0] = {
		tag: 'tag_1',
		bot_id: 'bot_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getContactsByTag'].riskLevel).toBe(
		'read',
	);
	expect(await api.whatsapp.getContactsByTag(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/getByTag',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ tag: ['tag_1'], bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getContactsByVariable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getContactsByVariable>[0] = {
		variable_id: 'id_1',
		variable_value: 'variable_value_1',
	};
	const expected = {
		success: false,
		data: [],
		meta: { total: 1, limit: 1 },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.getContactsByVariable'].riskLevel,
	).toBe('read');
	expect(await api.whatsapp.getContactsByVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/getByVariable',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ variable_id: ['id_1'], variable_value: ['variable_value_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getFlows sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getFlows>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getFlows'].riskLevel).toBe('read');
	expect(await api.whatsapp.getFlows(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/flows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getTags sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getTags>[0] = { bot_id: 'bot_1' };
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getTags'].riskLevel).toBe('read');
	expect(await api.whatsapp.getTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/tags',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getTemplates sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getTemplates>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getTemplates'].riskLevel).toBe('read');
	expect(await api.whatsapp.getTemplates(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getTriggers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getTriggers>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getTriggers'].riskLevel).toBe('read');
	expect(await api.whatsapp.getTriggers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/triggers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.getVariables sends GET with read permissions', async () => {
	const args: Parameters<typeof api.whatsapp.getVariables>[0] = {
		bot_id: 'bot_1',
	};
	const expected = { success: false, data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.getVariables'].riskLevel).toBe('read');
	expect(await api.whatsapp.getVariables(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/variables',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ bot_id: ['bot_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.markContactMessagesRead sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.markContactMessagesRead>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.markContactMessagesRead'].riskLevel,
	).toBe('write');
	await expect(
		readonly.whatsapp.markContactMessagesRead(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.markContactMessagesRead(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/mark-read',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.markContactMessagesUnread sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.markContactMessagesUnread>[0] = {
		contact_id: 'contact_1',
	};
	const expected = { success: false, data: { count: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.markContactMessagesUnread'].riskLevel,
	).toBe('write');
	await expect(
		readonly.whatsapp.markContactMessagesUnread(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.markContactMessagesUnread(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/mark-unread',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ contact_id: ['contact_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(init?.body).toBeUndefined();
});
it('whatsapp.openContactChat sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.openContactChat>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.openContactChat'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.openContactChat(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.openContactChat(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/openChat',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.reactToMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.reactToMessage>[0] = {
		body: { contact_id: 'contact_1', message_id: 'message_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.reactToMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.reactToMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.reactToMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/react',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.runFlow sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.runFlow>[0] = {
		body: { contact_id: 'contact_1', flow_id: 'flow_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.runFlow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.runFlow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.runFlow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/flows/run',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.runFlowByTrigger sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.runFlowByTrigger>[0] = {
		body: { contact_id: 'contact_1', trigger_keyword: 'trigger_keyword_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.runFlowByTrigger'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.runFlowByTrigger(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.runFlowByTrigger(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/flows/runByTrigger',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.sendCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendCampaign>[0] = {
		body: { title: 'title_1', bot_id: 'bot_1', messages: [{ type: 'text' }] },
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.sendCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.sendCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/campaigns/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.sendMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendMessage>[0] = {
		body: {
			contact_id: 'contact_1',
			message: { type: 'text', text: { body: 'Hello' } },
		},
	};
	const expected = {
		success: true,
		data: { data: { text: 'Hello' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.sendMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.sendMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.sendMessageByPhone sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendMessageByPhone>[0] = {
		body: { bot_id: 'bot_1', phone: '+12025550123', message: { type: 'text' } },
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.sendMessageByPhone'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.sendMessageByPhone(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendMessageByPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/sendByPhone',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.sendTemplateCampaign sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendTemplateCampaign>[0] = {
		body: {
			title: 'title_1',
			bot_id: 'bot_1',
			template: { name: 'Example', language: { code: '123456' } },
		},
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.sendTemplateCampaign'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.sendTemplateCampaign(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendTemplateCampaign(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/campaigns/sendTemplate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.sendTemplateMessage sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendTemplateMessage>[0] = {
		body: {
			contact_id: 'contact_1',
			template: { name: 'welcome', language: { code: 'en_US' } },
		},
	};
	const expected = {
		success: false,
		data: false,
		message: 'Internal error',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.sendTemplateMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.sendTemplateMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendTemplateMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/sendTemplate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.sendTemplateMessageByPhone sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendTemplateMessageByPhone>[0] = {
		body: {
			bot_id: 'bot_1',
			phone: '+12025550123',
			template: { name: 'Example', language: { code: '123456' } },
		},
	};
	const expected = { success: false, data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.sendTemplateMessageByPhone'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.whatsapp.sendTemplateMessageByPhone(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendTemplateMessageByPhone(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/sendTemplateByPhone',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.sendTyping sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.whatsapp.sendTyping>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.sendTyping'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.whatsapp.sendTyping(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.sendTyping(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/sendTyping',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.setContactName sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.setContactName>[0] = {
		body: { contact_id: 'contact_1', name: 'Example' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.setContactName'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.setContactName(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.setContactName(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/setName',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.setContactPauseAutomation sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.setContactPauseAutomation>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: '2026-01-02T00:00:00Z' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.setContactPauseAutomation'].riskLevel,
	).toBe('write');
	await expect(
		readonly.whatsapp.setContactPauseAutomation(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.setContactPauseAutomation(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/setPauseAutomation',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.setContactTags sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.setContactTags>[0] = {
		body: { contact_id: 'contact_1', tags: ['tags_1'] },
	};
	const expected = { success: false, data: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.setContactTags'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.setContactTags(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.setContactTags(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/setTag',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.setContactVariable sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.setContactVariable>[0] = {
		body: {
			contact_id: 'contact_1',
			variables: [{ variable_name: 'age', variable_value: 25 }],
		},
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.setContactVariable'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.setContactVariable(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.setContactVariable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/setVariable',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.unassignContactOperator sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.unassignContactOperator>[0] = {
		body: { contact_id: 'contact_1' },
	};
	const expected = { success: false, data: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sendpulseEndpointMeta['whatsapp.unassignContactOperator'].riskLevel,
	).toBe('write');
	await expect(
		readonly.whatsapp.unassignContactOperator(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.unassignContactOperator(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/operators/unAssign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('whatsapp.updateContactNote sends POST with write permissions', async () => {
	const args: Parameters<typeof api.whatsapp.updateContactNote>[0] = {
		body: {
			contact_id: 'contact_1',
			bot_id: 'bot_1',
			text: 'Example',
			note_id: 'note_1',
		},
	};
	const expected = { success: false, data: { status: 1 } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sendpulseEndpointMeta['whatsapp.updateContactNote'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.whatsapp.updateContactNote(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.whatsapp.updateContactNote(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.sendpulse.com/whatsapp/contacts/updateNote',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer mock');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
