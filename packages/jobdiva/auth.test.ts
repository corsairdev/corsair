import { createCorsair } from 'corsair/core';
import { jobdivaEndpointsNested } from './endpoints/catalog';
import type { JobDivaContext } from './index';
import { jobdiva } from './index';

afterEach(() => jest.restoreAllMocks());

function token(value: string) {
	return Response.json({
		token: value,
		refreshtoken: 'synthetic-refresh-token',
	});
}

it('logs in with the version 2 JSON contract and reuses the returned Authorization token', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token('fixture-token'))
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(Response.json([]));
	const corsair = createCorsair({
		plugins: [
			jobdiva({ key: 'mock-password', clientId: 17, userName: 'mock-user' }),
		],
	});
	await corsair.jobdiva.api.divisions.getDivisions({});
	await corsair.jobdiva.api.divisions.getDivisions({});
	expect(mock).toHaveBeenCalledTimes(3);
	const [loginUrl, login] = mock.mock.calls[0] ?? [];
	expect(String(loginUrl)).toBe('https://api.jobdiva.com/apiv2/v2/login');
	expect(login?.method).toBe('POST');
	expect(JSON.parse(String(login?.body))).toEqual({
		clientId: 17,
		userName: 'mock-user',
		password: 'mock-password',
	});
	expect(
		new Headers(mock.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('fixture-token');
});

function context(tenantId: string, id: string): JobDivaContext {
	return {
		tenantId,
		key: 'same-password-for-test',
		options: { clientId: 1, userName: 'unused-option' },
		keys: {
			get_client_id: async () => id,
			get_user_name: async () => `mock-${tenantId}`,
		},
	} as unknown as JobDivaContext;
}

it('prefers stored account routing, drops a rejected token, and isolates the next tenant', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token('old-a'))
		.mockResolvedValueOnce(
			Response.json({ error: 'mock-sensitive' }, { status: 401 }),
		)
		.mockResolvedValueOnce(token('new-a'))
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(token('token-b'))
		.mockResolvedValueOnce(Response.json([]));
	const route = jobdivaEndpointsNested.divisions.getDivisions;
	const a = context('default', '5');
	await expect(route(a, {})).rejects.toThrow('HTTP 401');
	expect(mock).toHaveBeenCalledTimes(2);
	await route(a, {});
	await route(context('tenant-b', '7'), {});
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body))).toMatchObject({
		clientId: 5,
		userName: 'mock-default',
	});
	expect(JSON.parse(String(mock.mock.calls[4]?.[1]?.body))).toMatchObject({
		clientId: 7,
		userName: 'mock-tenant-b',
	});
	expect(
		new Headers(mock.mock.calls[3]?.[1]?.headers).get('authorization'),
	).toBe('new-a');
	expect(
		new Headers(mock.mock.calls[5]?.[1]?.headers).get('authorization'),
	).toBe('token-b');
});

it('does not leak vendor diagnostics from an 80k login error', async () => {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json({ error: 'z'.repeat(80_000) }, { status: 403 }),
		);
	const start = performance.now();
	await expect(
		jobdivaEndpointsNested.divisions.getDivisions(context('tenant-c', '9'), {}),
	).rejects.toThrow('JobDiva login failed (HTTP 403)');
	expect(performance.now() - start).toBeLessThan(1_000);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('starts a new session when the credential changes for the same connection', async () => {
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(token('fixture-before-rotation'))
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(token('fixture-after-rotation'))
		.mockResolvedValueOnce(Response.json([]));
	const first = context('test-credential-rotation', '21');
	const second = { ...first, key: 'new-synthetic-credential' };
	const route = jobdivaEndpointsNested.divisions.getDivisions;
	await route(first, {});
	await route(second, {});
	expect(fetch).toHaveBeenCalledTimes(4);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).get('authorization'),
	).toBe('fixture-before-rotation');
	expect(
		new Headers(fetch.mock.calls[3]?.[1]?.headers).get('authorization'),
	).toBe('fixture-after-rotation');
});
