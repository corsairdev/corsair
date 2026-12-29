// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { umamiEndpointInputSchemas as inputs } from './endpoints/types';
import { umami } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	[K in keyof typeof inputs]: {
		id: K;
		args: z.input<(typeof inputs)[K]>;
		response: unknown;
		path: string;
		method: string;
		status: number;
		risk: string;
	};
}[keyof typeof inputs];
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const plugin = umami({ key, permissions: { mode: 'open' } });
const api = createCorsair({ plugins: [plugin] }).umami.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(status === 204 ? null : JSON.stringify(data), { status });
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		expect(inputs[c.id].safeParse(c.args).success).toBe(true);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.umami.is/v1' + c.path);
		for (const [name, value] of Object.entries(c.args)) {
			if (
				name === 'body' ||
				value == null ||
				routes[c.id].path.includes('{' + name + '}')
			)
				continue;
			expect(url.searchParams.getAll(name)).toEqual(
				(Array.isArray(value) ? value : [value]).map((item) =>
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				),
			);
		}
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			'body' in c.args ? c.args.body : undefined,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(h.get('x-umami-api-key')).toBe(key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);
// Verify all successful JSON examples supplied in the published specification.
const examples: Partial<Record<Id, unknown[]>> = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
for (const [id, samples] of Object.entries(examples)) {
	it('accepts the published examples for ' + id, () => {
		for (const data of samples)
			expect(endpointSchemas[id as Id].output.safeParse(data).success).toBe(
				true,
			);
	});
}

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'websites.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toBe(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toBe(saved);
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it('rejects an invalid route segment before transport', async () => {
	const c = cases.find(
		(item) => item.path.includes('612f5150') || item.path.includes('%40'),
	)!;
	const entry = Object.entries(c.args).find(
		([, v]) =>
			typeof v === 'string' && (v.includes('612f5150') || v.includes('@')),
	)!;
	for (const bad of ['..', '/path', '%2f', 'x?y', 'x#y'])
		await expect(call(c.id, { ...c.args, [entry[0]]: bad })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive')!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '7' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 7000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects a malformed envelope and omits nested credentials from results', async () => {
	const c = cases.find((x) => x.id === 'websites.list')!;
	mock.mockResolvedValueOnce(reply(false, 200));
	await expect(call(c.id, c.args)).rejects.toThrow();
	const wire = JSON.parse(JSON.stringify(c.response, (_k, x) => x));
	const add = (x: Record<string, unknown>) => {
		x.api_key = key;
		x.authorization = key;
		x.privateConfig = { signing_key: key };
	};
	if (Array.isArray(wire)) {
		if (wire[0]) add(wire[0]);
	} else add(wire);
	mock.mockResolvedValueOnce(reply(wire, 200));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it('accepts stored report objects as returned by the goal and funnel handlers', async () => {
	const report = {
		id: 'report-1',
		websiteId: 'site-2',
		name: 'Signups',
		type: 'goal',
		parameters: { type: 'event', value: 'signup' },
	};
	mock.mockResolvedValueOnce(reply(report, 200));
	expect(
		await api.goals.get({ websiteId: 'site-2', goalId: 'report-1' }),
	).toEqual(report);
	mock.mockResolvedValueOnce(reply({ ok: false }, 200));
	await expect(
		api.goals.remove({ websiteId: 'site-2', goalId: 'report-1' }),
	).rejects.toThrow();
});
it('encodes a date range, metric and time zone and redacts share credentials', async () => {
	mock.mockResolvedValueOnce(reply([{ x: 'US', y: 8 }], 200));
	await api.analytics.metrics({
		websiteId: 'site-2',
		type: 'country',
		startAt: 1767225600000,
		endAt: 1767311999999,
		timezone: 'America/New_York',
	});
	const url = new URL(String(mock.mock.calls[0]?.[0]));
	expect(url.searchParams.get('timezone')).toBe('America/New_York');
	expect(url.searchParams.get('startAt')).toBe('1767225600000');
	mock.mockResolvedValueOnce(
		reply(
			{ id: 'site-2', name: 'Store', domain: 'example.org', shareId: key },
			200,
		),
	);
	expect(await api.websites.get({ websiteId: 'site-2' })).not.toHaveProperty(
		'shareId',
	);
});
