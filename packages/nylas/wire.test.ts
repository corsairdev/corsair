import { createCorsair } from 'corsair/core';
import { nylasEndpointMeta } from './endpoints';
import { nylas } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [nylas({ key, permissions: { mode: 'open' } })],
}).nylas.api;
const readonly = createCorsair({
	plugins: [nylas({ key, permissions: { mode: 'readonly' } })],
}).nylas.api;
it('activity.getMessageSendEvents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.activity.getMessageSendEvents>[0] = {
		message_id: 'message_1',
	};
	const expected = { data: { message: { message_id: 'message_1' } } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['activity.getMessageSendEvents'].riskLevel).toBe(
		'read',
	);
	expect(await api.activity.getMessageSendEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/activity/send/messages/message_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('activity.getMessageTrackingEvents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.activity.getMessageTrackingEvents>[0] = {
		message_id: 'message_1',
	};
	const expected = { data: { message_id: 'message_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['activity.getMessageTrackingEvents'].riskLevel).toBe(
		'read',
	);
	expect(await api.activity.getMessageTrackingEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/activity/tracking/messages/message_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('activity.getSendEvent sends GET with read permissions', async () => {
	const args: Parameters<typeof api.activity.getSendEvent>[0] = {
		event_id: 'event_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['activity.getSendEvent'].riskLevel).toBe('read');
	expect(await api.activity.getSendEvent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/activity/send/event_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('activity.getTrackingEvent sends GET with read permissions', async () => {
	const args: Parameters<typeof api.activity.getTrackingEvent>[0] = {
		event_id: 'event_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['activity.getTrackingEvent'].riskLevel).toBe('read');
	expect(await api.activity.getTrackingEvent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/activity/tracking/event_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('activity.listSendEvents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.activity.listSendEvents>[0] = { limit: 1 };
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['activity.listSendEvents'].riskLevel).toBe('read');
	expect(await api.activity.listSendEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/activity/send',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('activity.listTrackingEvents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.activity.listTrackingEvents>[0] = {
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['activity.listTrackingEvents'].riskLevel).toBe(
		'read',
	);
	expect(await api.activity.listTrackingEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/activity/tracking',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('alerts.createSendAlertRule sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.alerts.createSendAlertRule>[0] = {
		body: { metric: 'bounce_rate', threshold: 1, window_hours: 1 },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(nylasEndpointMeta['alerts.createSendAlertRule'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.alerts.createSendAlertRule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.alerts.createSendAlertRule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/alerts/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('alerts.deleteSendAlertRule sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.alerts.deleteSendAlertRule>[0] = {
		rule_id: 'rule_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['alerts.deleteSendAlertRule'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.alerts.deleteSendAlertRule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.alerts.deleteSendAlertRule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/alerts/send/rule_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('alerts.getSendAlertRule sends GET with read permissions', async () => {
	const args: Parameters<typeof api.alerts.getSendAlertRule>[0] = {
		rule_id: 'rule_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['alerts.getSendAlertRule'].riskLevel).toBe('read');
	expect(await api.alerts.getSendAlertRule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/alerts/send/rule_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('alerts.listSendAlertRules sends GET with read permissions', async () => {
	const args: Parameters<typeof api.alerts.listSendAlertRules>[0] = {};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['alerts.listSendAlertRules'].riskLevel).toBe('read');
	expect(await api.alerts.listSendAlertRules(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/alerts/send',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('alerts.updateSendAlertRule sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.alerts.updateSendAlertRule>[0] = {
		rule_id: 'rule_1',
		body: { metric: 'bounce_rate' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['alerts.updateSendAlertRule'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.alerts.updateSendAlertRule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.alerts.updateSendAlertRule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/alerts/send/rule_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('appNotetakers.cancelStandaloneNotetaker sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.appNotetakers.cancelStandaloneNotetaker
	>[0] = { notetaker_id: 'notetaker_1' };
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.cancelStandaloneNotetaker'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.appNotetakers.cancelStandaloneNotetaker(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appNotetakers.cancelStandaloneNotetaker(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/notetaker_1/cancel',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appNotetakers.createNotetakerConfig sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.appNotetakers.createNotetakerConfig>[0] = {
		body: { application_id: 'application_1' },
	};
	const expected = { data: { config_id: 'config_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		nylasEndpointMeta['appNotetakers.createNotetakerConfig'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.appNotetakers.createNotetakerConfig(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appNotetakers.createNotetakerConfig(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/configs',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('appNotetakers.deleteNotetakerConfig sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.appNotetakers.deleteNotetakerConfig>[0] = {
		config_id: 'config_1',
	};
	const expected = { data: { message: 'message_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.deleteNotetakerConfig'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.appNotetakers.deleteNotetakerConfig(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appNotetakers.deleteNotetakerConfig(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/configs/config_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appNotetakers.deleteStandaloneNotetaker sends DELETE with destructive permissions', async () => {
	const args: Parameters<
		typeof api.appNotetakers.deleteStandaloneNotetaker
	>[0] = { notetaker_id: 'notetaker_1' };
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.deleteStandaloneNotetaker'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.appNotetakers.deleteStandaloneNotetaker(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appNotetakers.deleteStandaloneNotetaker(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/notetaker_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appNotetakers.getAllNotetakerConfigs sends GET with read permissions', async () => {
	const args: Parameters<typeof api.appNotetakers.getAllNotetakerConfigs>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.getAllNotetakerConfigs'].riskLevel,
	).toBe('read');
	expect(await api.appNotetakers.getAllNotetakerConfigs(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/configs',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appNotetakers.getAllStandaloneNotetakers sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.appNotetakers.getAllStandaloneNotetakers
	>[0] = { limit: 1 };
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.getAllStandaloneNotetakers'].riskLevel,
	).toBe('read');
	expect(await api.appNotetakers.getAllStandaloneNotetakers(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appNotetakers.getNotetakerConfig sends GET with read permissions', async () => {
	const args: Parameters<typeof api.appNotetakers.getNotetakerConfig>[0] = {
		config_id: 'config_1',
	};
	const expected = { data: { config_id: 'config_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['appNotetakers.getNotetakerConfig'].riskLevel).toBe(
		'read',
	);
	expect(await api.appNotetakers.getNotetakerConfig(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/configs/config_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appNotetakers.getStandaloneNotetaker sends GET with read permissions', async () => {
	const args: Parameters<typeof api.appNotetakers.getStandaloneNotetaker>[0] = {
		notetaker_id: 'notetaker_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.getStandaloneNotetaker'].riskLevel,
	).toBe('read');
	expect(await api.appNotetakers.getStandaloneNotetaker(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/notetaker_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appNotetakers.getStandaloneNotetakerHistory sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.appNotetakers.getStandaloneNotetakerHistory
	>[0] = { notetaker_id: 'notetaker_1' };
	const expected = { data: { events: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.getStandaloneNotetakerHistory'].riskLevel,
	).toBe('read');
	expect(await api.appNotetakers.getStandaloneNotetakerHistory(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/notetaker_1/history',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appNotetakers.getStandaloneNotetakerMedia sends GET with read permissions', async () => {
	const args: Parameters<
		typeof api.appNotetakers.getStandaloneNotetakerMedia
	>[0] = { notetaker_id: 'notetaker_1' };
	const expected = { data: { action_items: { name: 'Example' } } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.getStandaloneNotetakerMedia'].riskLevel,
	).toBe('read');
	expect(await api.appNotetakers.getStandaloneNotetakerMedia(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/notetaker_1/media',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appNotetakers.inviteStandaloneNotetaker sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.appNotetakers.inviteStandaloneNotetaker
	>[0] = { body: { meeting_link: 'meeting_link_1' } };
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(
		nylasEndpointMeta['appNotetakers.inviteStandaloneNotetaker'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.appNotetakers.inviteStandaloneNotetaker(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appNotetakers.inviteStandaloneNotetaker(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('appNotetakers.postStandaloneNotetakerLeave sends POST with destructive permissions', async () => {
	const args: Parameters<
		typeof api.appNotetakers.postStandaloneNotetakerLeave
	>[0] = { notetaker_id: 'notetaker_1' };
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.postStandaloneNotetakerLeave'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.appNotetakers.postStandaloneNotetakerLeave(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appNotetakers.postStandaloneNotetakerLeave(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/notetaker_1/leave',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appNotetakers.updateNotetakerConfig sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.appNotetakers.updateNotetakerConfig>[0] = {
		config_id: 'config_1',
		body: { display_name: 'display_name_1' },
	};
	const expected = { data: { config_id: 'config_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.updateNotetakerConfig'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.appNotetakers.updateNotetakerConfig(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appNotetakers.updateNotetakerConfig(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/configs/config_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('appNotetakers.updateStandaloneNotetaker sends PATCH with destructive permissions', async () => {
	const args: Parameters<
		typeof api.appNotetakers.updateStandaloneNotetaker
	>[0] = { notetaker_id: 'notetaker_1', body: { name: 'Example' } };
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appNotetakers.updateStandaloneNotetaker'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.appNotetakers.updateStandaloneNotetaker(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appNotetakers.updateStandaloneNotetaker(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/notetakers/notetaker_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('appTemplates.createAppLevelTemplate sends POST with write permissions', async () => {
	const args: Parameters<typeof api.appTemplates.createAppLevelTemplate>[0] = {
		body: { body: 'Example', name: 'Example', subject: 'subject_1' },
	};
	const expected = {
		request_id: 'request_1',
		data: {
			body: 'Example',
			created_at: 1,
			engine: 'handlebars',
			id: 'example_1',
			name: 'Example',
			object: 'object_1',
			subject: 'subject_1',
			updated_at: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appTemplates.createAppLevelTemplate'].riskLevel,
	).toBe('write');
	await expect(
		readonly.appTemplates.createAppLevelTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appTemplates.createAppLevelTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/templates',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('appTemplates.deleteAppLevelTemplate sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.appTemplates.deleteAppLevelTemplate>[0] = {
		template_id: 'template_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appTemplates.deleteAppLevelTemplate'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.appTemplates.deleteAppLevelTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appTemplates.deleteAppLevelTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/templates/template_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appTemplates.getAppLevelTemplate sends GET with read permissions', async () => {
	const args: Parameters<typeof api.appTemplates.getAppLevelTemplate>[0] = {
		template_id: 'template_1',
	};
	const expected = {
		request_id: 'request_1',
		data: {
			body: 'Example',
			created_at: 1,
			engine: 'handlebars',
			id: 'example_1',
			name: 'Example',
			object: 'object_1',
			subject: 'subject_1',
			updated_at: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['appTemplates.getAppLevelTemplate'].riskLevel).toBe(
		'read',
	);
	expect(await api.appTemplates.getAppLevelTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/templates/template_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appTemplates.listAppLevelTemplates sends GET with read permissions', async () => {
	const args: Parameters<typeof api.appTemplates.listAppLevelTemplates>[0] = {
		limit: 1,
	};
	const expected = {
		request_id: 'request_1',
		data: [],
		next_cursor: 'next_cursor_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appTemplates.listAppLevelTemplates'].riskLevel,
	).toBe('read');
	expect(await api.appTemplates.listAppLevelTemplates(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appTemplates.renderAppLevelTemplate sends POST with read permissions', async () => {
	const args: Parameters<typeof api.appTemplates.renderAppLevelTemplate>[0] = {
		template_id: 'template_1',
		body: { variables: {} },
	};
	const expected = {
		request_id: 'request_1',
		data: { body: 'Example', subject: 'subject_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appTemplates.renderAppLevelTemplate'].riskLevel,
	).toBe('read');
	expect(await api.appTemplates.renderAppLevelTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/templates/template_1/render',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('appTemplates.renderTemplateHtml sends POST with read permissions', async () => {
	const args: Parameters<typeof api.appTemplates.renderTemplateHtml>[0] = {
		body: { body: 'Example' },
	};
	const expected = {
		request_id: 'request_1',
		data: { body: 'Example' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['appTemplates.renderTemplateHtml'].riskLevel).toBe(
		'read',
	);
	expect(await api.appTemplates.renderTemplateHtml(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/templates/render',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('appTemplates.updateAppLevelTemplate sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.appTemplates.updateAppLevelTemplate>[0] = {
		template_id: 'template_1',
		body: { name: 'Example' },
	};
	const expected = {
		request_id: 'request_1',
		data: {
			body: 'Example',
			created_at: 1,
			engine: 'handlebars',
			id: 'example_1',
			name: 'Example',
			object: 'object_1',
			subject: 'subject_1',
			updated_at: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['appTemplates.updateAppLevelTemplate'].riskLevel,
	).toBe('write');
	await expect(
		readonly.appTemplates.updateAppLevelTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appTemplates.updateAppLevelTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/templates/template_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('appWorkflows.createWorkflow sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.appWorkflows.createWorkflow>[0] = {
		body: {
			name: 'Example',
			template_id: 'template_1',
			trigger_event: 'booking.cancelled',
		},
	};
	const expected = {
		request_id: 'request_1',
		data: {
			date_created: 1,
			delay: 1,
			id: 'example_1',
			is_enabled: false,
			name: 'Example',
			template_id: 'template_1',
			trigger_event: 'booking.cancelled',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['appWorkflows.createWorkflow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.appWorkflows.createWorkflow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appWorkflows.createWorkflow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workflows',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('appWorkflows.deleteWorkflow sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.appWorkflows.deleteWorkflow>[0] = {
		workflow_id: 'workflow_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['appWorkflows.deleteWorkflow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.appWorkflows.deleteWorkflow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appWorkflows.deleteWorkflow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workflows/workflow_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appWorkflows.getWorkflow sends GET with read permissions', async () => {
	const args: Parameters<typeof api.appWorkflows.getWorkflow>[0] = {
		workflow_id: 'workflow_1',
	};
	const expected = {
		request_id: 'request_1',
		data: {
			date_created: 1,
			delay: 1,
			id: 'example_1',
			is_enabled: false,
			name: 'Example',
			template_id: 'template_1',
			trigger_event: 'booking.cancelled',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['appWorkflows.getWorkflow'].riskLevel).toBe('read');
	expect(await api.appWorkflows.getWorkflow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workflows/workflow_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appWorkflows.listWorkflows sends GET with read permissions', async () => {
	const args: Parameters<typeof api.appWorkflows.listWorkflows>[0] = {
		limit: 1,
	};
	const expected = {
		request_id: 'request_1',
		data: [],
		next_cursor: 'next_cursor_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['appWorkflows.listWorkflows'].riskLevel).toBe(
		'read',
	);
	expect(await api.appWorkflows.listWorkflows(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workflows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('appWorkflows.updateWorkflow sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.appWorkflows.updateWorkflow>[0] = {
		workflow_id: 'workflow_1',
		body: { name: 'Example' },
	};
	const expected = {
		request_id: 'request_1',
		data: {
			date_created: 1,
			delay: 1,
			id: 'example_1',
			is_enabled: false,
			name: 'Example',
			template_id: 'template_1',
			trigger_event: 'booking.cancelled',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['appWorkflows.updateWorkflow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.appWorkflows.updateWorkflow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.appWorkflows.updateWorkflow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workflows/workflow_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('attachments.getAttachmentsId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.attachments.getAttachmentsId>[0] = {
		grant_id: 'grant_1',
		attachment_id: 'attachment_1',
		message_id: 'message_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['attachments.getAttachmentsId'].riskLevel).toBe(
		'read',
	);
	expect(await api.attachments.getAttachmentsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/attachments/attachment_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ message_id: ['message_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('calendars.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.calendars.create>[0] = {
		grant_id: 'grant_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['calendars.create'].riskLevel).toBe('write');
	await expect(readonly.calendars.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calendars.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/calendars',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calendars.deleteCalendarsId sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.calendars.deleteCalendarsId>[0] = {
		grant_id: 'grant_1',
		calendar_id: 'calendar_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['calendars.deleteCalendarsId'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.calendars.deleteCalendarsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calendars.deleteCalendarsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/calendars/calendar_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('calendars.getCalendarsId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calendars.getCalendarsId>[0] = {
		grant_id: 'grant_1',
		calendar_id: 'calendar_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['calendars.getCalendarsId'].riskLevel).toBe('read');
	expect(await api.calendars.getCalendarsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/calendars/calendar_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('calendars.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calendars.list>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['calendars.list'].riskLevel).toBe('read');
	expect(await api.calendars.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/calendars',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('calendars.postAvailability sends POST with read permissions', async () => {
	const args: Parameters<typeof api.calendars.postAvailability>[0] = {
		body: {
			duration_minutes: 1,
			end_time: 1,
			participants: [{ calendar_ids: ['calendars_1'] }],
			start_time: 1,
		},
	};
	const expected = { data: { order: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['calendars.postAvailability'].riskLevel).toBe(
		'read',
	);
	expect(await api.calendars.postAvailability(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/calendars/availability',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calendars.postCalendarsFreeBusy sends POST with read permissions', async () => {
	const args: Parameters<typeof api.calendars.postCalendarsFreeBusy>[0] = {
		grant_id: 'grant_1',
		body: { start_time: 1, end_time: 1, emails: ['member@example.com'] },
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['calendars.postCalendarsFreeBusy'].riskLevel).toBe(
		'read',
	);
	expect(await api.calendars.postCalendarsFreeBusy(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/calendars/free-busy',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calendars.putCalendarsId sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.calendars.putCalendarsId>[0] = {
		grant_id: 'grant_1',
		calendar_id: 'calendar_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['calendars.putCalendarsId'].riskLevel).toBe('write');
	await expect(readonly.calendars.putCalendarsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calendars.putCalendarsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/calendars/calendar_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.contacts.create>[0] = {
		grant_id: 'grant_1',
		body: { birthday: 'birthday_1' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['contacts.create'].riskLevel).toBe('write');
	await expect(readonly.contacts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/contacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('contacts.deleteContact sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.contacts.deleteContact>[0] = {
		grant_id: 'grant_1',
		contact_id: 'contact_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['contacts.deleteContact'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.contacts.deleteContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.deleteContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/contacts/contact_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('contacts.getContact sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.getContact>[0] = {
		grant_id: 'grant_1',
		contact_id: 'contact_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['contacts.getContact'].riskLevel).toBe('read');
	expect(await api.contacts.getContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/contacts/contact_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('contacts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.list>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['contacts.list'].riskLevel).toBe('read');
	expect(await api.contacts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/contacts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('contacts.listContactGroups sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.listContactGroups>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['contacts.listContactGroups'].riskLevel).toBe(
		'read',
	);
	expect(await api.contacts.listContactGroups(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/contacts/groups',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('contacts.putContact sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.contacts.putContact>[0] = {
		grant_id: 'grant_1',
		contact_id: 'contact_1',
		body: { birthday: 'birthday_1' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['contacts.putContact'].riskLevel).toBe('write');
	await expect(readonly.contacts.putContact(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.putContact(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/contacts/contact_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('domains.createDomain sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.domains.createDomain>[0] = {
		body: { name: 'Example', domain_address: 'domain_address_1' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['domains.createDomain'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.domains.createDomain(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.domains.createDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.us.nylas.com/v3/domains');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('domains.deleteDomain sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.domains.deleteDomain>[0] = {
		domain_id: 'domain_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['domains.deleteDomain'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.domains.deleteDomain(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.domains.deleteDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/domains/domain_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('domains.getDomain sends GET with read permissions', async () => {
	const args: Parameters<typeof api.domains.getDomain>[0] = {
		domain_id: 'domain_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['domains.getDomain'].riskLevel).toBe('read');
	expect(await api.domains.getDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/domains/domain_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('domains.getDomainInfo sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.domains.getDomainInfo>[0] = {
		domain_id: 'domain_1',
		body: { type: 'ownership' },
	};
	const expected = { data: { status: 'done' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['domains.getDomainInfo'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.domains.getDomainInfo(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.domains.getDomainInfo(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/domains/domain_1/info',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('domains.listDomains sends GET with read permissions', async () => {
	const args: Parameters<typeof api.domains.listDomains>[0] = { limit: 1 };
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['domains.listDomains'].riskLevel).toBe('read');
	expect(await api.domains.listDomains(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.us.nylas.com/v3/domains');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('domains.sendTransactionalEmail sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.domains.sendTransactionalEmail>[0] = {
		domain_name: 'domain_name_1',
		body: { from: { name: 'Example' } },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['domains.sendTransactionalEmail'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.domains.sendTransactionalEmail(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.domains.sendTransactionalEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/domains/domain_name_1/messages/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('domains.updateDomain sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.domains.updateDomain>[0] = {
		domain_id: 'domain_1',
		body: { name: 'Example' },
	};
	const expected = { data: { name: 'Example' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['domains.updateDomain'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.domains.updateDomain(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.domains.updateDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/domains/domain_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('domains.verifyDomain sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.domains.verifyDomain>[0] = {
		domain_id: 'domain_1',
		body: { type: 'ownership' },
	};
	const expected = { data: { status: 'done' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['domains.verifyDomain'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.domains.verifyDomain(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.domains.verifyDomain(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/domains/domain_1/verify',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('drafts.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.drafts.create>[0] = {
		grant_id: 'grant_1',
		body: { subject: 'Meeting', body: 'Confirm the meeting time.' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['drafts.create'].riskLevel).toBe('write');
	await expect(readonly.drafts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/drafts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('drafts.deleteDraftsId sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.drafts.deleteDraftsId>[0] = {
		grant_id: 'grant_1',
		draft_id: 'draft_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['drafts.deleteDraftsId'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.drafts.deleteDraftsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.deleteDraftsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/drafts/draft_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.getDraftId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.drafts.getDraftId>[0] = {
		grant_id: 'grant_1',
		draft_id: 'draft_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['drafts.getDraftId'].riskLevel).toBe('read');
	expect(await api.drafts.getDraftId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/drafts/draft_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.drafts.list>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['drafts.list'].riskLevel).toBe('read');
	expect(await api.drafts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/drafts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('drafts.putDraftsId sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.drafts.putDraftsId>[0] = {
		grant_id: 'grant_1',
		draft_id: 'draft_1',
		body: { bcc: [{ email: 'member@example.com' }] },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['drafts.putDraftsId'].riskLevel).toBe('write');
	await expect(readonly.drafts.putDraftsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.putDraftsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/drafts/draft_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('drafts.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.drafts.send>[0] = {
		grant_id: 'grant_1',
		draft_id: 'draft_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['drafts.send'].riskLevel).toBe('destructive');
	await expect(readonly.drafts.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.drafts.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/drafts/draft_1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('events.batchEvents sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.events.batchEvents>[0] = {
		grant_id: 'grant_1',
		calendar_id: 'calendar_1',
		body: { operations: [{ method: 'create' }] },
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['events.batchEvents'].riskLevel).toBe('destructive');
	await expect(readonly.events.batchEvents(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.events.batchEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/events/batch',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ calendar_id: ['calendar_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('events.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.events.create>[0] = {
		grant_id: 'grant_1',
		calendar_id: 'calendar_1',
		body: { when: { time: 1 } },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['events.create'].riskLevel).toBe('destructive');
	await expect(readonly.events.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.events.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/events',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ calendar_id: ['calendar_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('events.deleteEventsId sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.events.deleteEventsId>[0] = {
		grant_id: 'grant_1',
		event_id: 'event_1',
		calendar_id: 'calendar_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['events.deleteEventsId'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.events.deleteEventsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.events.deleteEventsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/events/event_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ calendar_id: ['calendar_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('events.getEventsId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.events.getEventsId>[0] = {
		grant_id: 'grant_1',
		event_id: 'event_1',
		calendar_id: 'calendar_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['events.getEventsId'].riskLevel).toBe('read');
	expect(await api.events.getEventsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/events/event_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ calendar_id: ['calendar_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('events.importEvents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.events.importEvents>[0] = {
		grant_id: 'grant_1',
		limit: 1,
		calendar_id: 'calendar_1',
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['events.importEvents'].riskLevel).toBe('read');
	expect(await api.events.importEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/events/import',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], calendar_id: ['calendar_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('events.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.events.list>[0] = {
		grant_id: 'grant_1',
		calendar_id: 'calendar_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['events.list'].riskLevel).toBe('read');
	expect(await api.events.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/events',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ calendar_id: ['calendar_1'], limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('events.putEventsId sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.events.putEventsId>[0] = {
		grant_id: 'grant_1',
		event_id: 'event_1',
		calendar_id: 'calendar_1',
		body: { busy: false },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['events.putEventsId'].riskLevel).toBe('destructive');
	await expect(readonly.events.putEventsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.events.putEventsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/events/event_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ calendar_id: ['calendar_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('events.sendRsvp sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.events.sendRsvp>[0] = {
		grant_id: 'grant_1',
		event_id: 'event_1',
		calendar_id: 'calendar_1',
		body: { status: 'yes' },
	};
	const expected = {
		data: { send_ics_error: { message: 'message_1' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['events.sendRsvp'].riskLevel).toBe('destructive');
	await expect(readonly.events.sendRsvp(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.events.sendRsvp(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/events/event_1/send-rsvp',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ calendar_id: ['calendar_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('folders.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.folders.create>[0] = {
		grant_id: 'grant_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['folders.create'].riskLevel).toBe('write');
	await expect(readonly.folders.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.folders.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/folders',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('folders.deleteFoldersId sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.folders.deleteFoldersId>[0] = {
		grant_id: 'grant_1',
		folder_id: 'folder_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['folders.deleteFoldersId'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.folders.deleteFoldersId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.folders.deleteFoldersId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/folders/folder_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('folders.getFoldersId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.folders.getFoldersId>[0] = {
		grant_id: 'grant_1',
		folder_id: 'folder_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['folders.getFoldersId'].riskLevel).toBe('read');
	expect(await api.folders.getFoldersId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/folders/folder_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('folders.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.folders.list>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['folders.list'].riskLevel).toBe('read');
	expect(await api.folders.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/folders',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('folders.putFoldersId sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.folders.putFoldersId>[0] = {
		grant_id: 'grant_1',
		folder_id: 'folder_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['folders.putFoldersId'].riskLevel).toBe('write');
	await expect(readonly.folders.putFoldersId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.folders.putFoldersId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/folders/folder_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('grants.deleteGrantById sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.grants.deleteGrantById>[0] = {
		grant_id: 'grant_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['grants.deleteGrantById'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.grants.deleteGrantById(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.grants.deleteGrantById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('grants.getGrantById sends GET with read permissions', async () => {
	const args: Parameters<typeof api.grants.getGrantById>[0] = {
		grant_id: 'grant_1',
	};
	const expected = {
		data: { created_at: 1, id: 'example_1', provider: 'ews' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['grants.getGrantById'].riskLevel).toBe('read');
	expect(await api.grants.getGrantById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('grants.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.grants.list>[0] = { limit: 1, offset: 1 };
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['grants.list'].riskLevel).toBe('read');
	expect(await api.grants.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.us.nylas.com/v3/grants');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('grants.patchGrantById sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.grants.patchGrantById>[0] = {
		grant_id: 'grant_1',
		body: { name: 'Example' },
	};
	const expected = {
		data: { created_at: 1, id: 'example_1', provider: 'ews' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['grants.patchGrantById'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.grants.patchGrantById(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.grants.patchGrantById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('lists.addListItems sends POST with write permissions', async () => {
	const args: Parameters<typeof api.lists.addListItems>[0] = {
		list_id: 'list_1',
		body: { items: ['items_1'] },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['lists.addListItems'].riskLevel).toBe('write');
	await expect(readonly.lists.addListItems(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.addListItems(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/lists/list_1/items',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('lists.createList sends POST with write permissions', async () => {
	const args: Parameters<typeof api.lists.createList>[0] = {
		body: { name: 'Example', type: 'domain' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(nylasEndpointMeta['lists.createList'].riskLevel).toBe('write');
	await expect(readonly.lists.createList(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.createList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.us.nylas.com/v3/lists');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('lists.deleteList sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.lists.deleteList>[0] = {
		list_id: 'list_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['lists.deleteList'].riskLevel).toBe('destructive');
	await expect(readonly.lists.deleteList(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.deleteList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/lists/list_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.getList sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lists.getList>[0] = { list_id: 'list_1' };
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['lists.getList'].riskLevel).toBe('read');
	expect(await api.lists.getList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/lists/list_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.listListItems sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lists.listListItems>[0] = {
		list_id: 'list_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['lists.listListItems'].riskLevel).toBe('read');
	expect(await api.lists.listListItems(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/lists/list_1/items',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.listLists sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lists.listLists>[0] = { limit: 1 };
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['lists.listLists'].riskLevel).toBe('read');
	expect(await api.lists.listLists(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.us.nylas.com/v3/lists');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('lists.removeListItems sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.lists.removeListItems>[0] = {
		list_id: 'list_1',
		body: { items: ['items_1'] },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['lists.removeListItems'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.lists.removeListItems(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.removeListItems(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/lists/list_1/items',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('lists.updateList sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.lists.updateList>[0] = {
		list_id: 'list_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['lists.updateList'].riskLevel).toBe('write');
	await expect(readonly.lists.updateList(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lists.updateList(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/lists/list_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('messages.cleanMessages sends PUT with read permissions', async () => {
	const args: Parameters<typeof api.messages.cleanMessages>[0] = {
		grant_id: 'grant_1',
		body: { message_id: ['message_1'] },
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['messages.cleanMessages'].riskLevel).toBe('read');
	expect(await api.messages.cleanMessages(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages/clean',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('messages.deleteAScheduledMessage sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.deleteAScheduledMessage>[0] = {
		grant_id: 'grant_1',
		scheduleId: 'scheduleid_1',
	};
	const expected = {
		request_id: 'request_1',
		data: { message: 'message_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 202 }));
	expect(nylasEndpointMeta['messages.deleteAScheduledMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(
		readonly.messages.deleteAScheduledMessage(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.deleteAScheduledMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages/schedules/scheduleid_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.deleteMessage sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.deleteMessage>[0] = {
		grant_id: 'grant_1',
		message_id: 'message_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['messages.deleteMessage'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.messages.deleteMessage(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.deleteMessage(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages/message_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.getMessagesId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.getMessagesId>[0] = {
		grant_id: 'grant_1',
		message_id: 'message_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['messages.getMessagesId'].riskLevel).toBe('read');
	expect(await api.messages.getMessagesId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages/message_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.getScheduleById sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.getScheduleById>[0] = {
		grant_id: 'grant_1',
		scheduleId: 'scheduleid_1',
	};
	const expected = {
		request_id: 'request_1',
		data: { schedule_id: 'schedule_1', status: { code: 'pending' } },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['messages.getScheduleById'].riskLevel).toBe('read');
	expect(await api.messages.getScheduleById(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages/schedules/scheduleid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.getSchedules sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.getSchedules>[0] = {
		grant_id: 'grant_1',
	};
	const expected = { request_id: 'request_1', data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['messages.getSchedules'].riskLevel).toBe('read');
	expect(await api.messages.getSchedules(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages/schedules',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.list>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['messages.list'].riskLevel).toBe('read');
	expect(await api.messages.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.postSmartCompose sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.postSmartCompose>[0] = {
		grant_id: 'grant_1',
		body: { prompt: 'prompt_1' },
	};
	const expected = { data: { suggestion: 'suggestion_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['messages.postSmartCompose'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.messages.postSmartCompose(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.postSmartCompose(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages/smart-compose',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('messages.postSmartComposeReply sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.postSmartComposeReply>[0] = {
		grant_id: 'grant_1',
		message_id: 'message_1',
		body: { prompt: 'prompt_1' },
	};
	const expected = { data: { suggestion: 'suggestion_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['messages.postSmartComposeReply'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.messages.postSmartComposeReply(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.postSmartComposeReply(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages/message_1/smart-compose',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('messages.putMessagesId sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.messages.putMessagesId>[0] = {
		grant_id: 'grant_1',
		message_id: 'message_1',
		body: { starred: false },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['messages.putMessagesId'].riskLevel).toBe('write');
	await expect(readonly.messages.putMessagesId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.putMessagesId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages/message_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('messages.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.send>[0] = {
		grant_id: 'grant_1',
		'Idempotency-Key': 'sample-send-1',
		body: {
			to: [{ email: 'reader@example.com' }],
			subject: 'Hello',
			body: 'Welcome',
		},
	};
	const expected = {
		request_id: 'request_1',
		data: { id: 'example_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['messages.send'].riskLevel).toBe('destructive');
	await expect(readonly.messages.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/messages/send',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(
		'sample-send-1',
	);
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('metrics.getSendBreakdown sends GET with read permissions', async () => {
	const args: Parameters<typeof api.metrics.getSendBreakdown>[0] = { limit: 1 };
	const expected = { data: { group_by: 'sending_domain' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['metrics.getSendBreakdown'].riskLevel).toBe('read');
	expect(await api.metrics.getSendBreakdown(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/metrics/send',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('metrics.getSendSummary sends GET with read permissions', async () => {
	const args: Parameters<typeof api.metrics.getSendSummary>[0] = {};
	const expected = { data: { health: { state: 'healthy' } } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['metrics.getSendSummary'].riskLevel).toBe('read');
	expect(await api.metrics.getSendSummary(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/metrics/send/summary',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('metrics.getSendTimeseries sends GET with read permissions', async () => {
	const args: Parameters<typeof api.metrics.getSendTimeseries>[0] = {};
	const expected = { data: { granularity: 'day' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['metrics.getSendTimeseries'].riskLevel).toBe('read');
	expect(await api.metrics.getSendTimeseries(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/metrics/send/timeseries',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('metrics.getTrackingBreakdown sends GET with read permissions', async () => {
	const args: Parameters<typeof api.metrics.getTrackingBreakdown>[0] = {
		limit: 1,
	};
	const expected = { data: { group_by: 'sending_domain' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['metrics.getTrackingBreakdown'].riskLevel).toBe(
		'read',
	);
	expect(await api.metrics.getTrackingBreakdown(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/metrics/tracking',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('metrics.getTrackingSummary sends GET with read permissions', async () => {
	const args: Parameters<typeof api.metrics.getTrackingSummary>[0] = {};
	const expected = { data: { totals: { tracked_opens: 1 } } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['metrics.getTrackingSummary'].riskLevel).toBe(
		'read',
	);
	expect(await api.metrics.getTrackingSummary(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/metrics/tracking/summary',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('metrics.getTrackingTimeseries sends GET with read permissions', async () => {
	const args: Parameters<typeof api.metrics.getTrackingTimeseries>[0] = {};
	const expected = { data: { granularity: 'day' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['metrics.getTrackingTimeseries'].riskLevel).toBe(
		'read',
	);
	expect(await api.metrics.getTrackingTimeseries(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/metrics/tracking/timeseries',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('notetakers.cancelNotetaker sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.notetakers.cancelNotetaker>[0] = {
		grant_id: 'grant_1',
		notetaker_id: 'notetaker_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['notetakers.cancelNotetaker'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.notetakers.cancelNotetaker(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.notetakers.cancelNotetaker(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/notetakers/notetaker_1/cancel',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('notetakers.deleteNotetaker sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.notetakers.deleteNotetaker>[0] = {
		grant_id: 'grant_1',
		notetaker_id: 'notetaker_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['notetakers.deleteNotetaker'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.notetakers.deleteNotetaker(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.notetakers.deleteNotetaker(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/notetakers/notetaker_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('notetakers.getAllNotetakers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.notetakers.getAllNotetakers>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['notetakers.getAllNotetakers'].riskLevel).toBe(
		'read',
	);
	expect(await api.notetakers.getAllNotetakers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/notetakers',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('notetakers.getNotetaker sends GET with read permissions', async () => {
	const args: Parameters<typeof api.notetakers.getNotetaker>[0] = {
		grant_id: 'grant_1',
		notetaker_id: 'notetaker_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['notetakers.getNotetaker'].riskLevel).toBe('read');
	expect(await api.notetakers.getNotetaker(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/notetakers/notetaker_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('notetakers.getNotetakerHistory sends GET with read permissions', async () => {
	const args: Parameters<typeof api.notetakers.getNotetakerHistory>[0] = {
		grant_id: 'grant_1',
		notetaker_id: 'notetaker_1',
	};
	const expected = { data: { events: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['notetakers.getNotetakerHistory'].riskLevel).toBe(
		'read',
	);
	expect(await api.notetakers.getNotetakerHistory(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/notetakers/notetaker_1/history',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('notetakers.getNotetakerMedia sends GET with read permissions', async () => {
	const args: Parameters<typeof api.notetakers.getNotetakerMedia>[0] = {
		grant_id: 'grant_1',
		notetaker_id: 'notetaker_1',
	};
	const expected = { data: { action_items: { name: 'Example' } } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['notetakers.getNotetakerMedia'].riskLevel).toBe(
		'read',
	);
	expect(await api.notetakers.getNotetakerMedia(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/notetakers/notetaker_1/media',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('notetakers.inviteNotetaker sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.notetakers.inviteNotetaker>[0] = {
		grant_id: 'grant_1',
		body: { meeting_link: 'meeting_link_1' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(nylasEndpointMeta['notetakers.inviteNotetaker'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.notetakers.inviteNotetaker(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.notetakers.inviteNotetaker(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/notetakers',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('notetakers.postNotetakerLeave sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.notetakers.postNotetakerLeave>[0] = {
		grant_id: 'grant_1',
		notetaker_id: 'notetaker_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['notetakers.postNotetakerLeave'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.notetakers.postNotetakerLeave(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.notetakers.postNotetakerLeave(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/notetakers/notetaker_1/leave',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('notetakers.updateNotetaker sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.notetakers.updateNotetaker>[0] = {
		grant_id: 'grant_1',
		notetaker_id: 'notetaker_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['notetakers.updateNotetaker'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.notetakers.updateNotetaker(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.notetakers.updateNotetaker(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/notetakers/notetaker_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('policies.createPolicy sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.policies.createPolicy>[0] = {
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['policies.createPolicy'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.policies.createPolicy(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.policies.createPolicy(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/policies',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('policies.deletePolicy sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.policies.deletePolicy>[0] = {
		policy_id: 'policy_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['policies.deletePolicy'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.policies.deletePolicy(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.policies.deletePolicy(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/policies/policy_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('policies.getPolicy sends GET with read permissions', async () => {
	const args: Parameters<typeof api.policies.getPolicy>[0] = {
		policy_id: 'policy_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['policies.getPolicy'].riskLevel).toBe('read');
	expect(await api.policies.getPolicy(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/policies/policy_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('policies.listPolicies sends GET with read permissions', async () => {
	const args: Parameters<typeof api.policies.listPolicies>[0] = { limit: 1 };
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['policies.listPolicies'].riskLevel).toBe('read');
	expect(await api.policies.listPolicies(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/policies',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('policies.updatePolicy sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.policies.updatePolicy>[0] = {
		policy_id: 'policy_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['policies.updatePolicy'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.policies.updatePolicy(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.policies.updatePolicy(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/policies/policy_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('providers.detectProviderByEmail sends POST with write permissions', async () => {
	const args: Parameters<typeof api.providers.detectProviderByEmail>[0] = {
		email: 'member@example.com',
	};
	const expected = {
		data: { email_address: 'member@example.com', detected: false },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['providers.detectProviderByEmail'].riskLevel).toBe(
		'write',
	);
	await expect(
		readonly.providers.detectProviderByEmail(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.providers.detectProviderByEmail(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/providers/detect',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ email: ['member@example.com'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('resources.listRoomResources sends GET with read permissions', async () => {
	const args: Parameters<typeof api.resources.listRoomResources>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['resources.listRoomResources'].riskLevel).toBe(
		'read',
	);
	expect(await api.resources.listRoomResources(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/resources',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('ruleEvaluations.listRuleEvaluations sends GET with read permissions', async () => {
	const args: Parameters<typeof api.ruleEvaluations.listRuleEvaluations>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['ruleEvaluations.listRuleEvaluations'].riskLevel,
	).toBe('read');
	expect(await api.ruleEvaluations.listRuleEvaluations(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/rule-evaluations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('rules.createRule sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.rules.createRule>[0] = {
		body: {
			name: 'Example',
			match: {
				conditions: [
					{ field: 'from.address', operator: 'is', value: 'value_1' },
				],
			},
			actions: [{ type: 'block' }],
		},
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(nylasEndpointMeta['rules.createRule'].riskLevel).toBe('destructive');
	await expect(readonly.rules.createRule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.rules.createRule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.us.nylas.com/v3/rules');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('rules.deleteRule sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.rules.deleteRule>[0] = {
		rule_id: 'rule_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['rules.deleteRule'].riskLevel).toBe('destructive');
	await expect(readonly.rules.deleteRule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.rules.deleteRule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/rules/rule_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('rules.getRule sends GET with read permissions', async () => {
	const args: Parameters<typeof api.rules.getRule>[0] = { rule_id: 'rule_1' };
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['rules.getRule'].riskLevel).toBe('read');
	expect(await api.rules.getRule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/rules/rule_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('rules.listRules sends GET with read permissions', async () => {
	const args: Parameters<typeof api.rules.listRules>[0] = { limit: 1 };
	const expected = { data: { items: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['rules.listRules'].riskLevel).toBe('read');
	expect(await api.rules.listRules(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://api.us.nylas.com/v3/rules');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('rules.updateRule sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.rules.updateRule>[0] = {
		rule_id: 'rule_1',
		body: { name: 'Example' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['rules.updateRule'].riskLevel).toBe('destructive');
	await expect(readonly.rules.updateRule(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.rules.updateRule(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/rules/rule_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('scheduling.createGroupEvent sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.scheduling.createGroupEvent>[0] = {
		grant_id: 'grant_1',
		configuration_id: 'configuration_1',
		body: {
			calendar_id: 'calendar_1',
			participants: [{ email: 'member@example.com' }],
			title: 'title_1',
			when: { start_time: 1 },
		},
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.createGroupEvent'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.scheduling.createGroupEvent(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.createGroupEvent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/scheduling/configurations/configuration_1/group-events',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('scheduling.deleteBookingsId sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.scheduling.deleteBookingsId>[0] = {
		booking_id: 'booking_1',
		body: { cancellation_reason: 'cancellation_reason_1' },
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.deleteBookingsId'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.scheduling.deleteBookingsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.deleteBookingsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/scheduling/bookings/booking_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('scheduling.deleteConfigurationsId sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.scheduling.deleteConfigurationsId>[0] = {
		grant_id: 'grant_1',
		configuration_id: 'configuration_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.deleteConfigurationsId'].riskLevel).toBe(
		'destructive',
	);
	await expect(
		readonly.scheduling.deleteConfigurationsId(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.deleteConfigurationsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/scheduling/configurations/configuration_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('scheduling.deleteGroupEvent sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.scheduling.deleteGroupEvent>[0] = {
		grant_id: 'grant_1',
		configuration_id: 'configuration_1',
		event_id: 'event_1',
		calendar_id: 'calendar_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.deleteGroupEvent'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.scheduling.deleteGroupEvent(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.deleteGroupEvent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/scheduling/configurations/configuration_1/group-events/event_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ calendar_id: ['calendar_1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('scheduling.getAvailability sends GET with read permissions', async () => {
	const args: Parameters<typeof api.scheduling.getAvailability>[0] = {
		start_time: 1,
		end_time: 1,
	};
	const expected = { data: { order: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.getAvailability'].riskLevel).toBe(
		'read',
	);
	expect(await api.scheduling.getAvailability(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/scheduling/availability',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ start_time: ['1'], end_time: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('scheduling.getBookingsId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.scheduling.getBookingsId>[0] = {
		booking_id: 'booking_1',
	};
	const expected = {
		data: {
			booking_id: 'booking_1',
			event_id: 'event_1',
			title: 'title_1',
			organizer: { name: 'Example' },
			status: 'booked',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.getBookingsId'].riskLevel).toBe('read');
	expect(await api.scheduling.getBookingsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/scheduling/bookings/booking_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('scheduling.getConfigurations sends GET with read permissions', async () => {
	const args: Parameters<typeof api.scheduling.getConfigurations>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = {
		data: [
			{
				availability: { duration_minutes: 30 },
				event_booking: { title: 'Meeting' },
				participants: [],
				scheduler: {
					additional_fields: {
						company: {
							label: 'Company',
							order: 1,
							type: 'text',
							required: true,
						},
					},
				},
			},
		],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.getConfigurations'].riskLevel).toBe(
		'read',
	);
	expect(await api.scheduling.getConfigurations(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/scheduling/configurations',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('scheduling.getConfigurationsId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.scheduling.getConfigurationsId>[0] = {
		grant_id: 'grant_1',
		configuration_id: 'configuration_1',
	};
	const expected = {
		request_id: 'request_1',
		data: {
			scheduler: {
				additional_fields: {
					company: { label: 'Company', order: 1, type: 'text', required: true },
				},
			},
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.getConfigurationsId'].riskLevel).toBe(
		'read',
	);
	expect(await api.scheduling.getConfigurationsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/scheduling/configurations/configuration_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('scheduling.getGroupEvents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.scheduling.getGroupEvents>[0] = {
		grant_id: 'grant_1',
		configuration_id: 'configuration_1',
		calendar_id: 'calendar_1',
		start_time: 1,
		end_time: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.getGroupEvents'].riskLevel).toBe('read');
	expect(await api.scheduling.getGroupEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/scheduling/configurations/configuration_1/group-events',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({
		calendar_id: ['calendar_1'],
		start_time: ['1'],
		end_time: ['1'],
	});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('scheduling.importGroupEvents sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.scheduling.importGroupEvents>[0] = {
		grant_id: 'grant_1',
		configuration_id: 'configuration_1',
		body: [{ calendar_id: 'calendar_1', capacity: 5, event_id: 'event_1' }],
	};
	const expected = { data: { imported_events: [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.importGroupEvents'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.scheduling.importGroupEvents(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.importGroupEvents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/scheduling/configurations/configuration_1/import-group-events',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('scheduling.patchBookingsId sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.scheduling.patchBookingsId>[0] = {
		booking_id: 'booking_1',
		body: { start_time: 1, end_time: 1 },
	};
	const expected = {
		data: {
			booking_id: 'booking_1',
			event_id: 'event_1',
			title: 'title_1',
			organizer: { name: 'Example' },
			status: 'booked',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.patchBookingsId'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.scheduling.patchBookingsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.patchBookingsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/scheduling/bookings/booking_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('scheduling.postBookings sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.scheduling.postBookings>[0] = {
		body: { start_time: 1, end_time: 1, guest: { name: 'Example' } },
	};
	const expected = {
		data: {
			booking_id: 'booking_1',
			event_id: 'event_1',
			title: 'title_1',
			organizer: { name: 'Example' },
			status: 'booked',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.postBookings'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.scheduling.postBookings(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.postBookings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/scheduling/bookings',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('scheduling.postConfigurations sends POST with write permissions', async () => {
	const args: Parameters<typeof api.scheduling.postConfigurations>[0] = {
		grant_id: 'grant_1',
		body: {
			appearance: { accent: 'blue' },
			availability: { duration_minutes: 1 },
			event_booking: { title: 'title_1' },
			participants: [
				{
					availability: { calendar_ids: ['calendars_1'] },
					booking: { calendar_id: 'calendar_1' },
					email: 'member@example.com',
				},
			],
		},
	};
	const expected = {
		request_id: 'request_1',
		data: {
			scheduler: {
				additional_fields: {
					company: { label: 'Company', order: 1, type: 'text', required: true },
				},
			},
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.postConfigurations'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.scheduling.postConfigurations(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.postConfigurations(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/scheduling/configurations',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('scheduling.putBookingsId sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.scheduling.putBookingsId>[0] = {
		booking_id: 'booking_1',
		body: { salt: 'salt_1', status: 'confirmed' },
	};
	const expected = {
		request_id: 'request_1',
		data: { status: 'booked' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.putBookingsId'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.scheduling.putBookingsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.putBookingsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/scheduling/bookings/booking_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('scheduling.putConfigurationsId sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.scheduling.putConfigurationsId>[0] = {
		grant_id: 'grant_1',
		configuration_id: 'configuration_1',
		body: { name: 'Example' },
	};
	const expected = {
		request_id: 'request_1',
		data: {
			scheduler: {
				additional_fields: {
					company: { label: 'Company', order: 1, type: 'text', required: true },
				},
			},
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.putConfigurationsId'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.scheduling.putConfigurationsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.putConfigurationsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/scheduling/configurations/configuration_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('scheduling.putGroupEvent sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.scheduling.putGroupEvent>[0] = {
		grant_id: 'grant_1',
		configuration_id: 'configuration_1',
		event_id: 'event_1',
		body: { calendar_id: 'calendar_1' },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.putGroupEvent'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.scheduling.putGroupEvent(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.scheduling.putGroupEvent(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/scheduling/configurations/configuration_1/group-events/event_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('scheduling.validateTimeSlot sends POST with read permissions', async () => {
	const args: Parameters<typeof api.scheduling.validateTimeSlot>[0] = {
		configuration_id: 'configuration_1',
		body: {
			calendar_id: 'calendar_1',
			end_time: 1,
			event_id: 'event_1',
			start_time: 1,
		},
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['scheduling.validateTimeSlot'].riskLevel).toBe(
		'read',
	);
	expect(await api.scheduling.validateTimeSlot(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/scheduling/configurations/configuration_1/group-events/validate-timeslot',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('settings.deleteGrantSetting sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.settings.deleteGrantSetting>[0] = {
		grant_id: 'grant_1',
		setting_name: 'synced-calendars',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['settings.deleteGrantSetting'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.settings.deleteGrantSetting(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.settings.deleteGrantSetting(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/settings/synced-calendars',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('settings.getGrantSetting sends GET with read permissions', async () => {
	const args: Parameters<typeof api.settings.getGrantSetting>[0] = {
		grant_id: 'grant_1',
		setting_name: 'synced-calendars',
	};
	const expected = { data: { 'synced-calendars': [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['settings.getGrantSetting'].riskLevel).toBe('read');
	expect(await api.settings.getGrantSetting(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/settings/synced-calendars',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('settings.getGrantSettings sends GET with read permissions', async () => {
	const args: Parameters<typeof api.settings.getGrantSettings>[0] = {
		grant_id: 'grant_1',
	};
	const expected = { data: { 'synced-calendars': [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['settings.getGrantSettings'].riskLevel).toBe('read');
	expect(await api.settings.getGrantSettings(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/settings',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('settings.putGrantSetting sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.settings.putGrantSetting>[0] = {
		grant_id: 'grant_1',
		setting_name: 'synced-calendars',
		body: { 'synced-calendars': ['synced-calendars_1'] },
	};
	const expected = { data: { 'synced-calendars': [] } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['settings.putGrantSetting'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.settings.putGrantSetting(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.settings.putGrantSetting(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/settings/synced-calendars',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('signatures.deleteSignature sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.signatures.deleteSignature>[0] = {
		grant_id: 'grant_1',
		signature_id: 'signature_1',
	};
	const expected = {
		request_id: 'request_1',
		data: { id: 'example_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['signatures.deleteSignature'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.signatures.deleteSignature(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.signatures.deleteSignature(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/signatures/signature_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('signatures.getSignature sends GET with read permissions', async () => {
	const args: Parameters<typeof api.signatures.getSignature>[0] = {
		grant_id: 'grant_1',
		signature_id: 'signature_1',
	};
	const expected = {
		data: {
			id: 'example_1',
			name: 'Example',
			body: 'Example',
			created_at: 1,
			updated_at: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['signatures.getSignature'].riskLevel).toBe('read');
	expect(await api.signatures.getSignature(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/signatures/signature_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('signatures.listSignatures sends GET with read permissions', async () => {
	const args: Parameters<typeof api.signatures.listSignatures>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['signatures.listSignatures'].riskLevel).toBe('read');
	expect(await api.signatures.listSignatures(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/signatures',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('signatures.postSignature sends POST with write permissions', async () => {
	const args: Parameters<typeof api.signatures.postSignature>[0] = {
		grant_id: 'grant_1',
		body: { name: 'Example', body: 'Example' },
	};
	const expected = {
		data: {
			id: 'example_1',
			name: 'Example',
			body: 'Example',
			created_at: 1,
			updated_at: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 201 }));
	expect(nylasEndpointMeta['signatures.postSignature'].riskLevel).toBe('write');
	await expect(readonly.signatures.postSignature(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.signatures.postSignature(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/signatures',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('signatures.putSignature sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.signatures.putSignature>[0] = {
		grant_id: 'grant_1',
		signature_id: 'signature_1',
		body: '_1',
	};
	const expected = {
		data: {
			id: 'example_1',
			name: 'Example',
			body: 'Example',
			created_at: 1,
			updated_at: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['signatures.putSignature'].riskLevel).toBe('write');
	await expect(readonly.signatures.putSignature(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.signatures.putSignature(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/signatures/signature_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('templates.createGrantLevelTemplate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.templates.createGrantLevelTemplate>[0] = {
		grant_id: 'grant_1',
		body: { body: 'Example', name: 'Example', subject: 'subject_1' },
	};
	const expected = {
		request_id: 'request_1',
		data: {
			body: 'Example',
			created_at: 1,
			engine: 'handlebars',
			id: 'example_1',
			name: 'Example',
			object: 'object_1',
			subject: 'subject_1',
			updated_at: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['templates.createGrantLevelTemplate'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.templates.createGrantLevelTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.createGrantLevelTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/templates',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('templates.deleteGrantLevelTemplate sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.templates.deleteGrantLevelTemplate>[0] = {
		grant_id: 'grant_1',
		template_id: 'template_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['templates.deleteGrantLevelTemplate'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.templates.deleteGrantLevelTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.deleteGrantLevelTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/templates/template_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.getGrantLevelTemplate sends GET with read permissions', async () => {
	const args: Parameters<typeof api.templates.getGrantLevelTemplate>[0] = {
		grant_id: 'grant_1',
		template_id: 'template_1',
	};
	const expected = {
		request_id: 'request_1',
		data: {
			body: 'Example',
			created_at: 1,
			engine: 'handlebars',
			id: 'example_1',
			name: 'Example',
			object: 'object_1',
			subject: 'subject_1',
			updated_at: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['templates.getGrantLevelTemplate'].riskLevel).toBe(
		'read',
	);
	expect(await api.templates.getGrantLevelTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/templates/template_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.getGrantLevelTemplates sends GET with read permissions', async () => {
	const args: Parameters<typeof api.templates.getGrantLevelTemplates>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = {
		request_id: 'request_1',
		data: [],
		next_cursor: 'next_cursor_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['templates.getGrantLevelTemplates'].riskLevel).toBe(
		'read',
	);
	expect(await api.templates.getGrantLevelTemplates(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('templates.renderGrantLevelTemplate sends POST with read permissions', async () => {
	const args: Parameters<typeof api.templates.renderGrantLevelTemplate>[0] = {
		grant_id: 'grant_1',
		template_id: 'template_1',
		body: { variables: {} },
	};
	const expected = {
		request_id: 'request_1',
		data: { body: 'Example', subject: 'subject_1' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['templates.renderGrantLevelTemplate'].riskLevel,
	).toBe('read');
	expect(await api.templates.renderGrantLevelTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/templates/template_1/render',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('templates.renderGrantLevelTemplateHtml sends POST with read permissions', async () => {
	const args: Parameters<typeof api.templates.renderGrantLevelTemplateHtml>[0] =
		{ grant_id: 'grant_1', body: { body: 'Example' } };
	const expected = {
		request_id: 'request_1',
		data: { body: 'Example' },
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['templates.renderGrantLevelTemplateHtml'].riskLevel,
	).toBe('read');
	expect(await api.templates.renderGrantLevelTemplateHtml(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/templates/render',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('templates.updateGrantLevelTemplate sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.templates.updateGrantLevelTemplate>[0] = {
		grant_id: 'grant_1',
		template_id: 'template_1',
		body: { name: 'Example' },
	};
	const expected = {
		request_id: 'request_1',
		data: {
			body: 'Example',
			created_at: 1,
			engine: 'handlebars',
			id: 'example_1',
			name: 'Example',
			object: 'object_1',
			subject: 'subject_1',
			updated_at: 1,
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['templates.updateGrantLevelTemplate'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.templates.updateGrantLevelTemplate(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.templates.updateGrantLevelTemplate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/templates/template_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('threads.deleteThreadsId sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.threads.deleteThreadsId>[0] = {
		grant_id: 'grant_1',
		thread_id: 'thread_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['threads.deleteThreadsId'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.threads.deleteThreadsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.threads.deleteThreadsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/threads/thread_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('threads.getThreadsId sends GET with read permissions', async () => {
	const args: Parameters<typeof api.threads.getThreadsId>[0] = {
		grant_id: 'grant_1',
		thread_id: 'thread_1',
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['threads.getThreadsId'].riskLevel).toBe('read');
	expect(await api.threads.getThreadsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/threads/thread_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('threads.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.threads.list>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['threads.list'].riskLevel).toBe('read');
	expect(await api.threads.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/threads',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('threads.putThreadsId sends PUT with write permissions', async () => {
	const args: Parameters<typeof api.threads.putThreadsId>[0] = {
		grant_id: 'grant_1',
		thread_id: 'thread_1',
		body: { starred: false },
	};
	const expected = { data: { id: 'example_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['threads.putThreadsId'].riskLevel).toBe('write');
	await expect(readonly.threads.putThreadsId(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.threads.putThreadsId(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/threads/thread_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workflows.createGrantWorkflow sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.workflows.createGrantWorkflow>[0] = {
		grant_id: 'grant_1',
		body: {
			name: 'Example',
			template_id: 'template_1',
			trigger_event: 'booking.cancelled',
		},
	};
	const expected = {
		request_id: 'request_1',
		data: {
			date_created: 1,
			delay: 1,
			id: 'example_1',
			is_enabled: false,
			name: 'Example',
			template_id: 'template_1',
			trigger_event: 'booking.cancelled',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workflows.createGrantWorkflow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.workflows.createGrantWorkflow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflows.createGrantWorkflow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/workflows',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workflows.deleteGrantWorkflow sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.workflows.deleteGrantWorkflow>[0] = {
		grant_id: 'grant_1',
		workflow_id: 'workflow_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workflows.deleteGrantWorkflow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.workflows.deleteGrantWorkflow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflows.deleteGrantWorkflow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/workflows/workflow_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('workflows.getGrantWorkflow sends GET with read permissions', async () => {
	const args: Parameters<typeof api.workflows.getGrantWorkflow>[0] = {
		grant_id: 'grant_1',
		workflow_id: 'workflow_1',
	};
	const expected = {
		request_id: 'request_1',
		data: {
			date_created: 1,
			delay: 1,
			id: 'example_1',
			is_enabled: false,
			name: 'Example',
			template_id: 'template_1',
			trigger_event: 'booking.cancelled',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workflows.getGrantWorkflow'].riskLevel).toBe(
		'read',
	);
	expect(await api.workflows.getGrantWorkflow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/workflows/workflow_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('workflows.listGrantWorkflows sends GET with read permissions', async () => {
	const args: Parameters<typeof api.workflows.listGrantWorkflows>[0] = {
		grant_id: 'grant_1',
		limit: 1,
	};
	const expected = {
		request_id: 'request_1',
		data: [],
		next_cursor: 'next_cursor_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workflows.listGrantWorkflows'].riskLevel).toBe(
		'read',
	);
	expect(await api.workflows.listGrantWorkflows(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/workflows',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('workflows.updateGrantWorkflow sends PUT with destructive permissions', async () => {
	const args: Parameters<typeof api.workflows.updateGrantWorkflow>[0] = {
		grant_id: 'grant_1',
		workflow_id: 'workflow_1',
		body: { name: 'Example' },
	};
	const expected = {
		request_id: 'request_1',
		data: {
			date_created: 1,
			delay: 1,
			id: 'example_1',
			is_enabled: false,
			name: 'Example',
			template_id: 'template_1',
			trigger_event: 'booking.cancelled',
		},
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workflows.updateGrantWorkflow'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.workflows.updateGrantWorkflow(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workflows.updateGrantWorkflow(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/grants/grant_1/workflows/workflow_1',
	);
	expect(init?.method).toBe('PUT');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workspaces.autogroupWorkspace sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.workspaces.autogroupWorkspace>[0] = {
		body: { after_created_at: 1 },
	};
	const expected = { data: { message: 'message_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workspaces.autogroupWorkspace'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.workspaces.autogroupWorkspace(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workspaces.autogroupWorkspace(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workspaces/auto-group',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workspaces.createWorkspace sends POST with write permissions', async () => {
	const args: Parameters<typeof api.workspaces.createWorkspace>[0] = {
		body: { name: 'Example' },
	};
	const expected = { data: { name: 'Example' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workspaces.createWorkspace'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.workspaces.createWorkspace(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workspaces.createWorkspace(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workspaces',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workspaces.deleteWorkspace sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.workspaces.deleteWorkspace>[0] = {
		workspace_id: 'workspace_1',
	};
	const expected = { request_id: 'request_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workspaces.deleteWorkspace'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.workspaces.deleteWorkspace(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workspaces.deleteWorkspace(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workspaces/workspace_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('workspaces.getAllWorkspaces sends GET with read permissions', async () => {
	const args: Parameters<typeof api.workspaces.getAllWorkspaces>[0] = {};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workspaces.getAllWorkspaces'].riskLevel).toBe(
		'read',
	);
	expect(await api.workspaces.getAllWorkspaces(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workspaces',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('workspaces.getWorkspace sends GET with read permissions', async () => {
	const args: Parameters<typeof api.workspaces.getWorkspace>[0] = {
		workspace_id: 'workspace_1',
	};
	const expected = { data: { name: 'Example' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workspaces.getWorkspace'].riskLevel).toBe('read');
	expect(await api.workspaces.getWorkspace(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workspaces/workspace_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(init?.body).toBeUndefined();
});
it('workspaces.manuallyAssignWorkspace sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.workspaces.manuallyAssignWorkspace>[0] = {
		workspace_id: 'workspace_1',
		body: { assign_grants: ['assign_grants_1'] },
	};
	const expected = { data: { application_id: 'application_1' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		nylasEndpointMeta['workspaces.manuallyAssignWorkspace'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.workspaces.manuallyAssignWorkspace(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workspaces.manuallyAssignWorkspace(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workspaces/workspace_1/manual-assign',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('workspaces.updateWorkspace sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.workspaces.updateWorkspace>[0] = {
		workspace_id: 'workspace_1',
		body: { name: 'Example' },
	};
	const expected = { data: { name: 'Example' } } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(nylasEndpointMeta['workspaces.updateWorkspace'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.workspaces.updateWorkspace(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.workspaces.updateWorkspace(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.us.nylas.com/v3/workspaces/workspace_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Bearer fixture',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});

it('accepts a request ID alone after a successful RSVP', async () => {
	const result = { request_id: 'request_1' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	expect(
		await api.events.sendRsvp({
			grant_id: 'me',
			event_id: 'event_1',
			calendar_id: 'calendar_1',
			body: { status: 'yes' },
		}),
	).toEqual(result);
	expect(wire).toHaveBeenCalledTimes(1);
});
