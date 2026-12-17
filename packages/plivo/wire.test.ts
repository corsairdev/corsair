import { createCorsair } from 'corsair/core';
import { plivoEndpointMeta } from './endpoints';
import { plivo } from './index';

const key = 'fixture';
const api = createCorsair({
	plugins: [plivo({ key, secret: 'second', permissions: { mode: 'open' } })],
}).plivo.api;
const readonly = createCorsair({
	plugins: [
		plivo({ key, secret: 'second', permissions: { mode: 'readonly' } }),
	],
}).plivo.api;
it('account.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.account.get>[0] = {};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['account.get'].riskLevel).toBe('read');
	expect(await api.account.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('account.update sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.account.update>[0] = {
		body: { name: 'Example' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['account.update'].riskLevel).toBe('destructive');
	await expect(readonly.account.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.account.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('applications.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.applications.create>[0] = {
		body: { app_name: 'app_name_1', answer_url: 'https://example.com/updates' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['applications.create'].riskLevel).toBe('write');
	await expect(readonly.applications.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.applications.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Application/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('applications.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.applications.delete>[0] = {
		app_id: 'app_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['applications.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.applications.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.applications.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Application/app_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('applications.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.applications.get>[0] = { app_id: 'app_1' };
	const expected = { answer_method: 'answer_method_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['applications.get'].riskLevel).toBe('read');
	expect(await api.applications.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Application/app_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('applications.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.applications.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['applications.list'].riskLevel).toBe('read');
	expect(await api.applications.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Application/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('applications.update sends POST with write permissions', async () => {
	const args: Parameters<typeof api.applications.update>[0] = {
		app_id: 'app_1',
		body: { answer_url: 'https://example.com/updates' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['applications.update'].riskLevel).toBe('write');
	await expect(readonly.applications.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.applications.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Application/app_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('brands.authplus sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.brands.authplus>[0] = {
		brand_id: 'brand_1',
		body: { business_contact_email: 'member@example.com' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['brands.authplus'].riskLevel).toBe('destructive');
	await expect(readonly.brands.authplus(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.brands.authplus(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Brand/brand_1/authplus/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('brands.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.brands.create>[0] = {
		body: { profile_uuid: 'profile_uuid_1', brand_alias: 'brand_alias_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['brands.create'].riskLevel).toBe('destructive');
	await expect(readonly.brands.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.brands.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Brand/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('brands.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.brands.delete>[0] = { brand_id: 'brand_1' };
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['brands.delete'].riskLevel).toBe('destructive');
	await expect(readonly.brands.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.brands.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Brand/brand_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('brands.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.brands.get>[0] = { brand_id: 'brand_1' };
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['brands.get'].riskLevel).toBe('read');
	expect(await api.brands.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Brand/brand_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('brands.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.brands.list>[0] = { limit: 1, offset: 1 };
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['brands.list'].riskLevel).toBe('read');
	expect(await api.brands.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Brand/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('brands.usecases sends GET with read permissions', async () => {
	const args: Parameters<typeof api.brands.usecases>[0] = {
		brand_id: 'brand_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['brands.usecases'].riskLevel).toBe('read');
	expect(await api.brands.usecases(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Brand/brand_1/usecases/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('calls.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.create>[0] = {
		body: {
			from: '+12025550111',
			to: '+12025550112',
			answer_url: 'https://example.com/answer',
		},
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['calls.create'].riskLevel).toBe('destructive');
	await expect(readonly.calls.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calls.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.delete>[0] = {
		call_uuid: 'call_uuid_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['calls.delete'].riskLevel).toBe('destructive');
	await expect(readonly.calls.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/call_uuid_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('calls.dtmf sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.dtmf>[0] = {
		call_uuid: 'call_uuid_1',
		body: { digits: 'digits_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['calls.dtmf'].riskLevel).toBe('destructive');
	await expect(readonly.calls.dtmf(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.dtmf(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/call_uuid_1/DTMF/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('calls.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.get>[0] = {
		call_uuid: 'call_uuid_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['calls.get'].riskLevel).toBe('read');
	expect(await api.calls.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/call_uuid_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('calls.getLive sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.getLive>[0] = {
		call_uuid: 'call_uuid_1',
		status: 'live',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['calls.getLive'].riskLevel).toBe('read');
	expect(await api.calls.getLive(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/call_uuid_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ status: ['live'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('calls.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.list>[0] = { limit: 1, offset: 1 };
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['calls.list'].riskLevel).toBe('read');
	expect(await api.calls.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('calls.listLive sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.listLive>[0] = { status: 'live' };
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['calls.listLive'].riskLevel).toBe('read');
	expect(await api.calls.listLive(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ status: ['live'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('calls.listQueued sends GET with read permissions', async () => {
	const args: Parameters<typeof api.calls.listQueued>[0] = { status: 'queued' };
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['calls.listQueued'].riskLevel).toBe('read');
	expect(await api.calls.listQueued(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ status: ['queued'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('calls.transfer sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.calls.transfer>[0] = {
		call_uuid: 'call_uuid_1',
		body: { legs: 'legs_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['calls.transfer'].riskLevel).toBe('destructive');
	await expect(readonly.calls.transfer(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.calls.transfer(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/call_uuid_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaignNumbers.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.campaignNumbers.create>[0] = {
		campaign_id: 'campaign_1',
		body: { numbers: ['numbers_1'] },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['campaignNumbers.create'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.campaignNumbers.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaignNumbers.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Campaign/campaign_1/Number/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaignNumbers.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.campaignNumbers.delete>[0] = {
		campaign_id: 'campaign_1',
		number: '+12025550123',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['campaignNumbers.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.campaignNumbers.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaignNumbers.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Campaign/campaign_1/Number/%2B12025550123/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaignNumbers.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaignNumbers.get>[0] = {
		campaign_id: 'campaign_1',
		number: '+12025550123',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['campaignNumbers.get'].riskLevel).toBe('read');
	expect(await api.campaignNumbers.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Campaign/campaign_1/Number/%2B12025550123/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaignNumbers.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaignNumbers.list>[0] = {
		campaign_id: 'campaign_1',
		limit: 1,
		offset: 1,
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['campaignNumbers.list'].riskLevel).toBe('read');
	expect(await api.campaignNumbers.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Campaign/campaign_1/Number/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.create>[0] = {
		body: {
			campaign_alias: 'campaign_alias_1',
			brand_id: 'brand_1',
			vertical: 'vertical_1',
			description: 'Example',
			usecase: 'usecase_1',
			sample1: 'sample1_1',
			sample2: 'sample2_1',
			subscriber_optin: false,
			subscriber_optout: false,
			subscriber_help: false,
			direct_lending: false,
			embedded_link: false,
			embedded_phone: false,
			age_gated: false,
			affiliate_marketing: false,
			message_flow: 'message_flow_1',
			help_message: 'help_message_1',
			optout_message: 'optout_message_1',
		},
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['campaigns.create'].riskLevel).toBe('destructive');
	await expect(readonly.campaigns.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Campaign/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.delete>[0] = {
		campaign_id: 'campaign_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['campaigns.delete'].riskLevel).toBe('destructive');
	await expect(readonly.campaigns.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Campaign/campaign_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.get>[0] = {
		campaign_id: 'campaign_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['campaigns.get'].riskLevel).toBe('read');
	expect(await api.campaigns.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Campaign/campaign_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.import sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.import>[0] = {
		body: { campaign_alias: 'campaign_alias_1', campaign_id: 'campaign_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['campaigns.import'].riskLevel).toBe('destructive');
	await expect(readonly.campaigns.import(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.import(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Campaign/Import/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('campaigns.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.campaigns.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['campaigns.list'].riskLevel).toBe('read');
	expect(await api.campaigns.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Campaign/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('campaigns.update sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.campaigns.update>[0] = {
		campaign_id: 'campaign_1',
		body: { campaign_alias: 'campaign_alias_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['campaigns.update'].riskLevel).toBe('destructive');
	await expect(readonly.campaigns.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.campaigns.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/10dlc/Campaign/campaign_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('compliance.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.compliance.create>[0] = {};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['compliance.create'].riskLevel).toBe('destructive');
	await expect(readonly.compliance.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.compliance.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/PhoneNumber/Compliance/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('compliance.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.compliance.delete>[0] = {
		compliance_id: 'compliance_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['compliance.delete'].riskLevel).toBe('destructive');
	await expect(readonly.compliance.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.compliance.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/PhoneNumber/Compliance/compliance_1',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('compliance.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.compliance.get>[0] = {
		compliance_id: 'compliance_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['compliance.get'].riskLevel).toBe('read');
	expect(await api.compliance.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/PhoneNumber/Compliance/compliance_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('compliance.link sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.compliance.link>[0] = {};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['compliance.link'].riskLevel).toBe('destructive');
	await expect(readonly.compliance.link(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.compliance.link(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/PhoneNumber/Compliance/Link/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('compliance.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.compliance.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['compliance.list'].riskLevel).toBe('read');
	expect(await api.compliance.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/PhoneNumber/Compliance/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('compliance.requirements sends GET with read permissions', async () => {
	const args: Parameters<typeof api.compliance.requirements>[0] = {};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['compliance.requirements'].riskLevel).toBe('read');
	expect(await api.compliance.requirements(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/PhoneNumber/Compliance/Requirements',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('compliance.update sends PATCH with destructive permissions', async () => {
	const args: Parameters<typeof api.compliance.update>[0] = {
		compliance_id: 'compliance_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['compliance.update'].riskLevel).toBe('destructive');
	await expect(readonly.compliance.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.compliance.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/PhoneNumber/Compliance/compliance_1',
	);
	expect(init?.method).toBe('PATCH');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('conferences.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.conferences.delete>[0] = {
		conference_name: 'conference_name_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['conferences.delete'].riskLevel).toBe('destructive');
	await expect(readonly.conferences.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.conferences.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Conference/conference_name_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('conferences.deleteAll sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.conferences.deleteAll>[0] = {};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['conferences.deleteAll'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.conferences.deleteAll(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.conferences.deleteAll(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Conference/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('conferences.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.conferences.get>[0] = {
		conference_name: 'conference_name_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['conferences.get'].riskLevel).toBe('read');
	expect(await api.conferences.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Conference/conference_name_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('conferences.kick sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.conferences.kick>[0] = {
		conference_name: 'conference_name_1',
		member_id: 'member_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['conferences.kick'].riskLevel).toBe('destructive');
	await expect(readonly.conferences.kick(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.conferences.kick(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Conference/conference_name_1/Member/member_1/Kick/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('conferences.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.conferences.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['conferences.list'].riskLevel).toBe('read');
	expect(await api.conferences.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Conference/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('endpoints.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.endpoints.create>[0] = {
		body: { username: 'username_1', password: 'password_1', alias: 'alias_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['endpoints.create'].riskLevel).toBe('write');
	await expect(readonly.endpoints.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.endpoints.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Endpoint/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('endpoints.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.endpoints.delete>[0] = {
		endpoint_id: 'endpoint_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['endpoints.delete'].riskLevel).toBe('destructive');
	await expect(readonly.endpoints.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.endpoints.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Endpoint/endpoint_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('endpoints.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.endpoints.get>[0] = {
		endpoint_id: 'endpoint_1',
	};
	const expected = { alias: 'alias_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['endpoints.get'].riskLevel).toBe('read');
	expect(await api.endpoints.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Endpoint/endpoint_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('endpoints.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.endpoints.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['endpoints.list'].riskLevel).toBe('read');
	expect(await api.endpoints.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Endpoint/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('endpoints.update sends POST with write permissions', async () => {
	const args: Parameters<typeof api.endpoints.update>[0] = {
		endpoint_id: 'endpoint_1',
		body: { alias: 'alias_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['endpoints.update'].riskLevel).toBe('write');
	await expect(readonly.endpoints.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.endpoints.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Endpoint/endpoint_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('inventory.buy sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.inventory.buy>[0] = {
		number: '+12025550123',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['inventory.buy'].riskLevel).toBe('destructive');
	await expect(readonly.inventory.buy(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.inventory.buy(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/PhoneNumber/%2B12025550123/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('inventory.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.inventory.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['inventory.list'].riskLevel).toBe('read');
	expect(await api.inventory.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/PhoneNumber/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('masking.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.masking.create>[0] = {
		body: { first_party: 'first_party_1', second_party: 'second_party_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['masking.create'].riskLevel).toBe('destructive');
	await expect(readonly.masking.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.masking.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Masking/Session',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('masking.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.masking.get>[0] = {
		session_uuid: 'session_uuid_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['masking.get'].riskLevel).toBe('read');
	expect(await api.masking.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Masking/Session/session_uuid_1',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('masking.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.masking.list>[0] = { limit: 1, offset: 1 };
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['masking.list'].riskLevel).toBe('read');
	expect(await api.masking.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Masking/Session',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('masking.update sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.masking.update>[0] = {
		session_uuid: 'session_uuid_1',
		body: { session_expiry: 1 },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['masking.update'].riskLevel).toBe('destructive');
	await expect(readonly.masking.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.masking.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Masking/Session/session_uuid_1',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('messages.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.get>[0] = {
		message_uuid: 'message_uuid_1',
	};
	const expected = { message_uuid: 'message_uuid_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['messages.get'].riskLevel).toBe('read');
	expect(await api.messages.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Message/message_uuid_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.list>[0] = { limit: 1, offset: 1 };
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['messages.list'].riskLevel).toBe('read');
	expect(await api.messages.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Message/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.media sends GET with read permissions', async () => {
	const args: Parameters<typeof api.messages.media>[0] = {
		message_uuid: 'message_uuid_1',
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['messages.media'].riskLevel).toBe('read');
	expect(await api.messages.media(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Message/message_uuid_1/Media/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('messages.send sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.messages.send>[0] = {
		body: { src: '+12025550111', dst: '+12025550112', text: 'Hello' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['messages.send'].riskLevel).toBe('destructive');
	await expect(readonly.messages.send(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.messages.send(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Message/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('multiparty.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.multiparty.delete>[0] = {
		mpc_name: 'mpc_name_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['multiparty.delete'].riskLevel).toBe('destructive');
	await expect(readonly.multiparty.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.multiparty.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/MultiPartyCall/name_mpc_name_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('multiparty.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.multiparty.get>[0] = {
		mpc_name: 'mpc_name_1',
	};
	const expected = { status: 'status_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['multiparty.get'].riskLevel).toBe('read');
	expect(await api.multiparty.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/MultiPartyCall/name_mpc_name_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('multiparty.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.multiparty.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['multiparty.list'].riskLevel).toBe('read');
	expect(await api.multiparty.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/MultiPartyCall/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('multiparty.update sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.multiparty.update>[0] = {
		mpc_name: 'mpc_name_1',
		body: { status: 'Active' },
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['multiparty.update'].riskLevel).toBe('destructive');
	await expect(readonly.multiparty.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.multiparty.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/MultiPartyCall/name_mpc_name_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('numberPool.addANumber sends POST with write permissions', async () => {
	const args: Parameters<typeof api.numberPool.addANumber>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
		number: '+12025550123',
		body: { service: 'service_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numberPool.addANumber'].riskLevel).toBe('write');
	await expect(readonly.numberPool.addANumber(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numberPool.addANumber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Number/%2B12025550123/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('numberPool.addATollFreeNumber sends POST with write permissions', async () => {
	const args: Parameters<typeof api.numberPool.addATollFreeNumber>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
		toll_free_number: 'toll_free_number_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numberPool.addATollFreeNumber'].riskLevel).toBe(
		'write',
	);
	await expect(readonly.numberPool.addATollFreeNumber(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numberPool.addATollFreeNumber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Tollfree/toll_free_number_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numberPool.listAllNumbers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numberPool.listAllNumbers>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
		limit: 1,
		offset: 1,
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numberPool.listAllNumbers'].riskLevel).toBe('read');
	expect(await api.numberPool.listAllNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Number/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numberPool.listAllShortcodes sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numberPool.listAllShortcodes>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numberPool.listAllShortcodes'].riskLevel).toBe(
		'read',
	);
	expect(await api.numberPool.listAllShortcodes(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Shortcode/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numberPool.listAllTollFreeNumbers sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numberPool.listAllTollFreeNumbers>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numberPool.listAllTollFreeNumbers'].riskLevel).toBe(
		'read',
	);
	expect(await api.numberPool.listAllTollFreeNumbers(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Tollfree/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numberPool.removeANumber sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.numberPool.removeANumber>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
		number: '+12025550123',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numberPool.removeANumber'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.numberPool.removeANumber(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numberPool.removeANumber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Number/%2B12025550123/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numberPool.removeAShortcode sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.numberPool.removeAShortcode>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
		shortcode: 'shortcode_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numberPool.removeAShortcode'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.numberPool.removeAShortcode(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numberPool.removeAShortcode(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Shortcode/shortcode_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numberPool.removeATollFreeNumber sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.numberPool.removeATollFreeNumber>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
		tollfree_number: 'tollfree_number_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numberPool.removeATollFreeNumber'].riskLevel).toBe(
		'destructive',
	);
	await expect(
		readonly.numberPool.removeATollFreeNumber(args),
	).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numberPool.removeATollFreeNumber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Tollfree/tollfree_number_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numberPool.retrieveANumber sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numberPool.retrieveANumber>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
		number: '+12025550123',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numberPool.retrieveANumber'].riskLevel).toBe(
		'read',
	);
	expect(await api.numberPool.retrieveANumber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Number/%2B12025550123/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numberPool.retrieveAShortcode sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numberPool.retrieveAShortcode>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
		shortcode: 'shortcode_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numberPool.retrieveAShortcode'].riskLevel).toBe(
		'read',
	);
	expect(await api.numberPool.retrieveAShortcode(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Shortcode/shortcode_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numberPool.retrieveATollFreeNumber sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numberPool.retrieveATollFreeNumber>[0] = {
		number_pool_uuid: 'number_pool_uuid_1',
		toll_free_number: 'toll_free_number_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(
		plivoEndpointMeta['numberPool.retrieveATollFreeNumber'].riskLevel,
	).toBe('read');
	expect(await api.numberPool.retrieveATollFreeNumber(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/NumberPool/number_pool_uuid_1/Tollfree/toll_free_number_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numbers.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.numbers.delete>[0] = {
		number: '+12025550123',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['numbers.delete'].riskLevel).toBe('destructive');
	await expect(readonly.numbers.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numbers.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Number/%2B12025550123/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numbers.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.get>[0] = {
		number: '+12025550123',
	};
	const expected = { number: '+12025550123' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numbers.get'].riskLevel).toBe('read');
	expect(await api.numbers.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Number/%2B12025550123/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numbers.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.numbers.list>[0] = { limit: 1, offset: 1 };
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numbers.list'].riskLevel).toBe('read');
	expect(await api.numbers.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Number/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('numbers.update sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.numbers.update>[0] = {
		number: '+12025550123',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['numbers.update'].riskLevel).toBe('destructive');
	await expect(readonly.numbers.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.numbers.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Number/%2B12025550123/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('participants.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.participants.delete>[0] = {
		mpc_name: 'mpc_name_1',
		member_id: 'member_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['participants.delete'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.participants.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.participants.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/MultiPartyCall/name_mpc_name_1/Participant/member_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('participants.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.participants.get>[0] = {
		mpc_name: 'mpc_name_1',
		member_id: 'member_1',
	};
	const expected = { member_id: 'member_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['participants.get'].riskLevel).toBe('read');
	expect(await api.participants.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/MultiPartyCall/name_mpc_name_1/Participant/member_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('participants.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.participants.list>[0] = {
		mpc_name: 'mpc_name_1',
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['participants.list'].riskLevel).toBe('read');
	expect(await api.participants.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/MultiPartyCall/name_mpc_name_1/Participant/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('participants.update sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.participants.update>[0] = {
		mpc_name: 'mpc_name_1',
		member_id: 'member_1',
		body: { mute: false },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['participants.update'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.participants.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.participants.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/MultiPartyCall/name_mpc_name_1/Participant/member_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('powerpacks.create sends POST with write permissions', async () => {
	const args: Parameters<typeof api.powerpacks.create>[0] = {
		body: { name: 'Example' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['powerpacks.create'].riskLevel).toBe('write');
	await expect(readonly.powerpacks.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.powerpacks.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Powerpack/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('powerpacks.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.powerpacks.delete>[0] = {
		powerpack_uuid: 'powerpack_uuid_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['powerpacks.delete'].riskLevel).toBe('destructive');
	await expect(readonly.powerpacks.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.powerpacks.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Powerpack/powerpack_uuid_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('powerpacks.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.powerpacks.get>[0] = {
		powerpack_uuid: 'powerpack_uuid_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['powerpacks.get'].riskLevel).toBe('read');
	expect(await api.powerpacks.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Powerpack/powerpack_uuid_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('powerpacks.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.powerpacks.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['powerpacks.list'].riskLevel).toBe('read');
	expect(await api.powerpacks.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Powerpack/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('powerpacks.update sends POST with write permissions', async () => {
	const args: Parameters<typeof api.powerpacks.update>[0] = {
		powerpack_uuid: 'powerpack_uuid_1',
		body: { name: 'Example' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['powerpacks.update'].riskLevel).toBe('write');
	await expect(readonly.powerpacks.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.powerpacks.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Powerpack/powerpack_uuid_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('recordings.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.recordings.delete>[0] = {
		recording_id: 'recording_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['recordings.delete'].riskLevel).toBe('destructive');
	await expect(readonly.recordings.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.recordings.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Recording/recording_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('recordings.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.recordings.get>[0] = {
		recording_id: 'recording_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['recordings.get'].riskLevel).toBe('read');
	expect(await api.recordings.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Recording/recording_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('recordings.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.recordings.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['recordings.list'].riskLevel).toBe('read');
	expect(await api.recordings.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Recording/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('requests.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.requests.delete>[0] = {
		request_uuid: 'request_uuid_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['requests.delete'].riskLevel).toBe('destructive');
	await expect(readonly.requests.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.requests.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Request/request_uuid_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('streams.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.streams.create>[0] = {
		call_uuid: 'call_uuid_1',
		body: { service_url: 'wss://example.com/stream' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['streams.create'].riskLevel).toBe('destructive');
	await expect(readonly.streams.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.streams.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/call_uuid_1/Stream/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('streams.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.streams.delete>[0] = {
		call_uuid: 'call_uuid_1',
		stream_id: 'stream_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['streams.delete'].riskLevel).toBe('destructive');
	await expect(readonly.streams.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.streams.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/call_uuid_1/Stream/stream_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('streams.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.streams.get>[0] = {
		call_uuid: 'call_uuid_1',
		stream_id: 'stream_1',
	};
	const expected = { stream_id: 'stream_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['streams.get'].riskLevel).toBe('read');
	expect(await api.streams.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/call_uuid_1/Stream/stream_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('streams.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.streams.list>[0] = {
		call_uuid: 'call_uuid_1',
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['streams.list'].riskLevel).toBe('read');
	expect(await api.streams.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Call/call_uuid_1/Stream/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subaccounts.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.subaccounts.delete>[0] = {
		subauth_id: 'subauth_1',
	};
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['subaccounts.delete'].riskLevel).toBe('destructive');
	await expect(readonly.subaccounts.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subaccounts.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Subaccount/subauth_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subaccounts.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.subaccounts.get>[0] = {
		subauth_id: 'subauth_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['subaccounts.get'].riskLevel).toBe('read');
	expect(await api.subaccounts.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Subaccount/subauth_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subaccounts.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.subaccounts.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['subaccounts.list'].riskLevel).toBe('read');
	expect(await api.subaccounts.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Subaccount/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('subaccounts.update sends POST with write permissions', async () => {
	const args: Parameters<typeof api.subaccounts.update>[0] = {
		subauth_id: 'subauth_1',
		body: { name: 'Example' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['subaccounts.update'].riskLevel).toBe('write');
	await expect(readonly.subaccounts.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.subaccounts.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Subaccount/subauth_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tollFree.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tollFree.create>[0] = {
		body: {
			profile_uuid: 'profile_uuid_1',
			number: '+12025550123',
			usecase: 'usecase_1',
			usecase_summary: 'usecase_summary_1',
			message_sample: 'message_sample_1',
			optin_image_url: 'https://example.com/updates',
			optin_type: 'optin_type_1',
			volume: 'volume_1',
			terms_and_conditions_link: 'terms_and_conditions_link_1',
			privacy_policy_link: 'privacy_policy_link_1',
		},
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['tollFree.create'].riskLevel).toBe('destructive');
	await expect(readonly.tollFree.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tollFree.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/TollfreeVerification/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('tollFree.delete sends DELETE with destructive permissions', async () => {
	const args: Parameters<typeof api.tollFree.delete>[0] = { uuid: 'uuid_1' };
	const expected = { status: 204 } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	expect(plivoEndpointMeta['tollFree.delete'].riskLevel).toBe('destructive');
	await expect(readonly.tollFree.delete(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tollFree.delete(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/TollfreeVerification/uuid_1/',
	);
	expect(init?.method).toBe('DELETE');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('tollFree.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tollFree.get>[0] = { uuid: 'uuid_1' };
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['tollFree.get'].riskLevel).toBe('read');
	expect(await api.tollFree.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/TollfreeVerification/uuid_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('tollFree.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.tollFree.list>[0] = { limit: 1, offset: 1 };
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['tollFree.list'].riskLevel).toBe('read');
	expect(await api.tollFree.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/TollfreeVerification/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('tollFree.update sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.tollFree.update>[0] = {
		uuid: 'uuid_1',
		body: { profile_uuid: 'profile_uuid_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['tollFree.update'].riskLevel).toBe('destructive');
	await expect(readonly.tollFree.update(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.tollFree.update(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/TollfreeVerification/uuid_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('trunkCalls.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.trunkCalls.get>[0] = {
		call_uuid: 'call_uuid_1',
	};
	const expected = { call_uuid: 'call_uuid_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['trunkCalls.get'].riskLevel).toBe('read');
	expect(await api.trunkCalls.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Zentrunk/Call/call_uuid_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('trunkCalls.insights sends GET with read permissions', async () => {
	const args: Parameters<typeof api.trunkCalls.insights>[0] = {
		call_uuid: 'call_uuid_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['trunkCalls.insights'].riskLevel).toBe('read');
	expect(await api.trunkCalls.insights(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Zentrunk/Call/call_uuid_1/Insights/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('trunkCalls.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.trunkCalls.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['trunkCalls.list'].riskLevel).toBe('read');
	expect(await api.trunkCalls.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Zentrunk/Call/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('verification.create sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.verification.create>[0] = {
		body: { recipient: 'recipient_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['verification.create'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.verification.create(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.verification.create(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Verify/Session/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
it('verification.get sends GET with read permissions', async () => {
	const args: Parameters<typeof api.verification.get>[0] = {
		session_uuid: 'session_uuid_1',
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['verification.get'].riskLevel).toBe('read');
	expect(await api.verification.get(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Verify/Session/session_uuid_1/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('verification.list sends GET with read permissions', async () => {
	const args: Parameters<typeof api.verification.list>[0] = {
		limit: 1,
		offset: 1,
	};
	const expected = { objects: [] } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['verification.list'].riskLevel).toBe('read');
	expect(await api.verification.list(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Verify/Session/',
	);
	expect(init?.method).toBe('GET');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({ limit: ['1'], offset: ['1'] });
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(init?.body).toBeUndefined();
});
it('verification.validate sends POST with destructive permissions', async () => {
	const args: Parameters<typeof api.verification.validate>[0] = {
		session_uuid: 'session_uuid_1',
		body: { otp: 'otp_1' },
	};
	const expected = { api_id: 'api_1' } as const;
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(expected, { status: 200 }));
	expect(plivoEndpointMeta['verification.validate'].riskLevel).toBe(
		'destructive',
	);
	await expect(readonly.verification.validate(args)).rejects.toThrow();
	expect(wire).not.toHaveBeenCalled();
	expect(await api.verification.validate(args)).toEqual(expected);
	expect(wire).toHaveBeenCalledTimes(1);
	const [target, init] = wire.mock.calls[0]!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://api.plivo.com/v1/Account/fixture/Verify/Session/session_uuid_1/',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('manual');
	expect(
		Object.fromEntries(
			[...url.searchParams.keys()].map((k) => [k, url.searchParams.getAll(k)]),
		),
	).toEqual({});
	expect(new Headers(init?.headers).get('Authorization')).toBe(
		'Basic Zml4dHVyZTpzZWNvbmQ=',
	);
	expect(JSON.parse(String(init?.body))).toEqual(args.body);
});
