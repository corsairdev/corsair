import { createCorsair } from 'corsair/core';
import { sevenioEndpointMeta } from './endpoints';
import { sevenio } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [sevenio({ key, permissions: { mode: 'open' } })],
}).sevenio.api;
const readonly = createCorsair({
	plugins: [sevenio({ key, permissions: { mode: 'readonly' } })],
}).sevenio.api;
it('account.balance sends GET with read permissions', async () => {
	const args: Parameters<typeof api.account.balance>[0] = {};
	const expected = { amount: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['account.balance'].riskLevel).toBe('read');
	expect(await api.account.balance(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/balance',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('account.pricing sends GET with read permissions', async () => {
	const args: Parameters<typeof api.account.pricing>[0] = {};
	const expected = { countCountries: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['account.pricing'].riskLevel).toBe('read');
	expect(await api.account.pricing(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/pricing',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('account.status sends GET with read permissions', async () => {
	const args: Parameters<typeof api.account.status>[0] = { msg_id: 'msg_1' };
	const expected = [{ id: '123', status: 'DELIVERED' }] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['account.status'].riskLevel).toBe('read');
	expect(await api.account.status(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://gateway.seven.io/api/status');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ msg_id: ['msg_1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('analytics.byCountry sends GET with read permissions', async () => {
	const args: Parameters<typeof api.analytics.byCountry>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['analytics.byCountry'].riskLevel).toBe('read');
	expect(await api.analytics.byCountry(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/analytics/country',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('analytics.byDate sends GET with read permissions', async () => {
	const args: Parameters<typeof api.analytics.byDate>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['analytics.byDate'].riskLevel).toBe('read');
	expect(await api.analytics.byDate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/analytics/date',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('analytics.byLabel sends GET with read permissions', async () => {
	const args: Parameters<typeof api.analytics.byLabel>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['analytics.byLabel'].riskLevel).toBe('read');
	expect(await api.analytics.byLabel(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/analytics/label',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('analytics.bySubaccount sends GET with read permissions', async () => {
	const args: Parameters<typeof api.analytics.bySubaccount>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['analytics.bySubaccount'].riskLevel).toBe('read');
	expect(await api.analytics.bySubaccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/analytics/subaccount',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.contacts.create>[0] = {
		body: { address: 'address_1' },
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['contacts.create'].riskLevel).toBe('write');
	await expect(readonly.contacts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/contacts',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		address: 'address_1',
	});
});
it('contacts.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.contacts.delete>[0] = { id: 'example_1' };
	const expected = { error: 'error_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['contacts.delete'].riskLevel).toBe('destructive');
	await expect(readonly.contacts.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/contacts/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.get>[0] = { id: 'example_1' };
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['contacts.get'].riskLevel).toBe('read');
	expect(await api.contacts.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/contacts/example_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.contacts.list>[0] = {
		limit: 30,
		offset: 1,
	};
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['contacts.list'].riskLevel).toBe('read');
	expect(await api.contacts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/contacts',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['30'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('contacts.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.contacts.update>[0] = {
		id: 'example_1',
		body: { address: 'address_1' },
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['contacts.update'].riskLevel).toBe('write');
	await expect(readonly.contacts.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.contacts.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/contacts/example_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		address: 'address_1',
	});
});
it('groups.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.groups.create>[0] = {
		body: { name: 'Example' },
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['groups.create'].riskLevel).toBe('write');
	await expect(readonly.groups.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.groups.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://gateway.seven.io/api/groups');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
	});
});
it('groups.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.groups.delete>[0] = {
		id: 'example_1',
		body: { delete_contacts: false },
	};
	const expected = { success: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['groups.delete'].riskLevel).toBe('destructive');
	await expect(readonly.groups.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.groups.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/groups/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		delete_contacts: 'false',
	});
});
it('groups.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.groups.get>[0] = { id: 1 };
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['groups.get'].riskLevel).toBe('read');
	expect(await api.groups.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/groups/1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('groups.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.groups.list>[0] = { limit: 30, offset: 10 };
	const expected = { data: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['groups.list'].riskLevel).toBe('read');
	expect(await api.groups.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://gateway.seven.io/api/groups');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['30'], offset: ['10'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('groups.update sends PATCH with write permissions', async () => {
	const args: Parameters<typeof api.groups.update>[0] = {
		id: 1,
		body: { name: 'Example' },
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['groups.update'].riskLevel).toBe('write');
	await expect(readonly.groups.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.groups.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/groups/1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
	});
});
it('hooks.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.hooks.create>[0] = {
		body: { target_url: 'https://example.com/updates', event_type: 'all' },
	};
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['hooks.create'].riskLevel).toBe('write');
	await expect(readonly.hooks.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hooks.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://gateway.seven.io/api/hooks');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		target_url: 'https://example.com/updates',
		event_type: 'all',
	});
});
it('hooks.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.hooks.delete>[0] = { body: { id: 1 } };
	const expected = { id: 1 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['hooks.delete'].riskLevel).toBe('destructive');
	await expect(readonly.hooks.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.hooks.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://gateway.seven.io/api/hooks');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		id: '1',
	});
});
it('hooks.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.hooks.list>[0] = {};
	const expected = {
		success: true,
		code: null,
		hooks: [
			{ id: '124', event_type: 'wa_mo', event_filter: null },
			{ id: '125', event_type: 'hlr' },
			{ id: '123', event_type: 'dlr', request_method: 'JSON', enabled: true },
		],
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['hooks.list'].riskLevel).toBe('read');
	expect(await api.hooks.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://gateway.seven.io/api/hooks');
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('journal.inbound sends GET with read permissions', async () => {
	const args: Parameters<typeof api.journal.inbound>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['journal.inbound'].riskLevel).toBe('read');
	expect(await api.journal.inbound(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/journal/inbound',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('journal.outbound sends GET with read permissions', async () => {
	const args: Parameters<typeof api.journal.outbound>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['journal.outbound'].riskLevel).toBe('read');
	expect(await api.journal.outbound(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/journal/outbound',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('journal.replies sends GET with read permissions', async () => {
	const args: Parameters<typeof api.journal.replies>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['journal.replies'].riskLevel).toBe('read');
	expect(await api.journal.replies(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/journal/replies',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('journal.voice sends GET with read permissions', async () => {
	const args: Parameters<typeof api.journal.voice>[0] = { limit: 1, offset: 1 };
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['journal.voice'].riskLevel).toBe('read');
	expect(await api.journal.voice(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/journal/voice',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('lookup.cnam sends GET with destructive permissions', async () => {
	const args: Parameters<typeof api.lookup.cnam>[0] = {
		number: '+12025550123',
	};
	const expected = { name: 'Example' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['lookup.cnam'].riskLevel).toBe('destructive');
	await expect(readonly.lookup.cnam(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lookup.cnam(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/lookup/cnam',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ number: ['+12025550123'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('lookup.format sends GET with read permissions', async () => {
	const args: Parameters<typeof api.lookup.format>[0] = {
		number: '+12025550123',
	};
	const expected = { success: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['lookup.format'].riskLevel).toBe('read');
	expect(await api.lookup.format(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/lookup/format',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ number: ['+12025550123'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('lookup.hlr sends GET with destructive permissions', async () => {
	const args: Parameters<typeof api.lookup.hlr>[0] = { number: '+12025550123' };
	const expected = {
		international_formatted: 'international_formatted_1',
	} as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['lookup.hlr'].riskLevel).toBe('destructive');
	await expect(readonly.lookup.hlr(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lookup.hlr(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/lookup/hlr',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ number: ['+12025550123'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('lookup.mnp sends GET with destructive permissions', async () => {
	const args: Parameters<typeof api.lookup.mnp>[0] = { number: '+12025550123' };
	const expected = { code: 100 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['lookup.mnp'].riskLevel).toBe('destructive');
	await expect(readonly.lookup.mnp(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.lookup.mnp(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/lookup/mnp',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ number: ['+12025550123'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('numbers.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.numbers.delete>[0] = {
		number: '+12025550123',
		body: { delete_immediately: false },
	};
	const expected = { success: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['numbers.delete'].riskLevel).toBe('destructive');
	await expect(readonly.numbers.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numbers.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/numbers/active/%2B12025550123',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		delete_immediately: 'false',
	});
});
it('numbers.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.get>[0] = {
		number: '+12025550123',
	};
	const expected = { number: '+12025550123' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['numbers.get'].riskLevel).toBe('read');
	expect(await api.numbers.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/numbers/active/%2B12025550123',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('numbers.listActive sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.listActive>[0] = {};
	const expected = { activeNumbers: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['numbers.listActive'].riskLevel).toBe('read');
	expect(await api.numbers.listActive(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/numbers/active',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('numbers.listAvailable sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.listAvailable>[0] = {};
	const expected = { availableNumbers: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['numbers.listAvailable'].riskLevel).toBe('read');
	expect(await api.numbers.listAvailable(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/numbers/available',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('numbers.order sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.numbers.order>[0] = {
		body: { number: '+12025550123' },
	};
	const expected = { error: 'error_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['numbers.order'].riskLevel).toBe('destructive');
	await expect(readonly.numbers.order(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numbers.order(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/numbers/order',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		number: '+12025550123',
	});
});
it('numbers.reactivate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.numbers.reactivate>[0] = {
		body: { number: '+12025550123' },
	};
	const expected = { success: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['numbers.reactivate'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.numbers.reactivate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numbers.reactivate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/numbers/reactivate',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		number: '+12025550123',
	});
});
it('numbers.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.numbers.update>[0] = {
		number: '+12025550123',
		body: { friendly_name: 'friendly_name_1' },
	};
	const expected = { number: '+12025550123' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['numbers.update'].riskLevel).toBe('destructive');
	await expect(readonly.numbers.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numbers.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/numbers/active/%2B12025550123',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		friendly_name: 'friendly_name_1',
	});
});
it('rcs.agents sends GET with read permissions', async () => {
	const args: Parameters<typeof api.rcs.agents>[0] = {};
	const expected = { agents: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['rcs.agents'].riskLevel).toBe('read');
	expect(await api.rcs.agents(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/rcs/agents',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('rcs.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.rcs.delete>[0] = { id: 'example_1' };
	const expected = { success: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['rcs.delete'].riskLevel).toBe('destructive');
	await expect(readonly.rcs.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.rcs.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/rcs/messages/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('rcs.dispatch sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.rcs.dispatch>[0] = {
		body: { text: 'Example', to: '+12025550123' },
	};
	const expected = { success: 'success_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['rcs.dispatch'].riskLevel).toBe('destructive');
	await expect(readonly.rcs.dispatch(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.rcs.dispatch(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/rcs/messages',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		text: 'Example',
		to: '+12025550123',
	});
});
it('rcs.event sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.rcs.event>[0] = {
		body: { event: 'IS_TYPING' },
	};
	const expected = { success: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['rcs.event'].riskLevel).toBe('destructive');
	await expect(readonly.rcs.event(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.rcs.event(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/rcs/events',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		event: 'IS_TYPING',
	});
});
it('sms.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.delete>[0] = { body: { ids: [1] } };
	const expected = { deleted: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['sms.delete'].riskLevel).toBe('destructive');
	await expect(readonly.sms.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://gateway.seven.io/api/sms');
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		ids: '1',
	});
});
it('sms.dispatch sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.sms.dispatch>[0] = {
		body: { text: 'Example', to: '+12025550123' },
	};
	const expected = { success: 'success_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['sms.dispatch'].riskLevel).toBe('destructive');
	await expect(readonly.sms.dispatch(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.sms.dispatch(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://gateway.seven.io/api/sms');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		text: 'Example',
		to: '+12025550123',
	});
});
it('subaccounts.automaticBalanceTransfer sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subaccounts.automaticBalanceTransfer>[0] = {
		body: { id: 'example_1', threshold: 1, amount: 1 },
	};
	const expected = { error: 'error_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sevenioEndpointMeta['subaccounts.automaticBalanceTransfer'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subaccounts.automaticBalanceTransfer(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subaccounts.automaticBalanceTransfer(args)).toEqual(
		expected,
	);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/subaccounts/update',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		id: 'example_1',
		threshold: '1',
		amount: '1',
	});
});
it('subaccounts.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subaccounts.create>[0] = {
		body: { name: 'Example', email: 'member@example.com' },
	};
	const expected = { error: 'error_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['subaccounts.create'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subaccounts.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subaccounts.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/subaccounts/create',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		name: 'Example',
		email: 'member@example.com',
	});
});
it('subaccounts.deleteSubaccount sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subaccounts.deleteSubaccount>[0] = {
		body: { id: 'example_1' },
	};
	const expected = { error: 'error_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['subaccounts.deleteSubaccount'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.subaccounts.deleteSubaccount(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subaccounts.deleteSubaccount(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/subaccounts/delete',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		id: 'example_1',
	});
});
it('subaccounts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.subaccounts.list>[0] = {};
	const expected = [] as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['subaccounts.list'].riskLevel).toBe('read');
	expect(await api.subaccounts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/subaccounts/list',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('subaccounts.manualBalanceTransfer sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.subaccounts.manualBalanceTransfer>[0] = {
		body: { id: 'example_1', amount: 1 },
	};
	const expected = { error: 'error_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		sevenioEndpointMeta['subaccounts.manualBalanceTransfer'].riskLevel,
	).toBe('destructive');
	await expect(
		readonly.subaccounts.manualBalanceTransfer(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subaccounts.manualBalanceTransfer(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/subaccounts/transfer_credits',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		id: 'example_1',
		amount: '1',
	});
});
it('voice.callEnd sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.voice.callEnd>[0] = { call_id: 'call_1' };
	const expected = { error: 'error_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['voice.callEnd'].riskLevel).toBe('destructive');
	await expect(readonly.voice.callEnd(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.voice.callEnd(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/voice/call_1/hangup',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('voice.dispatch sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.voice.dispatch>[0] = {
		body: { to: '+12025550123', text: 'Example' },
	};
	const expected = { success: 'success_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['voice.dispatch'].riskLevel).toBe('destructive');
	await expect(readonly.voice.dispatch(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.voice.dispatch(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe('https://gateway.seven.io/api/voice');
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		to: '+12025550123',
		text: 'Example',
	});
});
it('waba.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.waba.delete>[0] = { id: 'example_1' };
	const expected = { success: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['waba.delete'].riskLevel).toBe('destructive');
	await expect(readonly.waba.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.waba.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/waba/messages/example_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
it('waba.dispatch sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.waba.dispatch>[0] = {
		body: { from: '+12025550123', to: '+12025550123' },
	};
	const expected = { success: 'success_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['waba.dispatch'].riskLevel).toBe('destructive');
	await expect(readonly.waba.dispatch(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.waba.dispatch(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/waba/messages',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('waba.event sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.waba.event>[0] = {
		body: { event: 'read' },
	};
	const expected = { success: false } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['waba.event'].riskLevel).toBe('destructive');
	await expect(readonly.waba.event(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.waba.event(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/waba/events',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('waba.templates sends GET with read permissions', async () => {
	const args: Parameters<typeof api.waba.templates>[0] = {
		from: '+12025550123',
	};
	const expected = { templates: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(sevenioEndpointMeta['waba.templates'].riskLevel).toBe('read');
	expect(await api.waba.templates(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://gateway.seven.io/api/waba/templates',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ from: ['+12025550123'] });
	expect(new Headers(init?.headers).get('X-Api-Key')).toBe('fixture');
	expect(init?.body).toBeUndefined();
});
