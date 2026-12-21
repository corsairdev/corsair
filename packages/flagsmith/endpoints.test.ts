// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { flagsmith } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const webhookSecret = randomBytes(32).toString('hex');
const plugin = flagsmith({
	key,
	webhookSecret,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).flagsmith.api;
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
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			'https://api.flagsmith.com' + c.path,
		);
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
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Api-Key ' + key);

		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'organisations.list') =>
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
		await expect(plugin.keyBuilder!(s as never, 'webhook')).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it('uses the stored webhook signature before the implicit default fallback', async () => {
	const build = plugin.keyBuilder!;
	const saved = randomBytes(24).toString('hex');
	const resolve = (hasExplicitAccount: boolean, signature: string | null) => {
		// The webhook path only reads account scope and the signing secret getter.
		const ctx = {
			tenantId: 'default',
			hasExplicitAccount,
			keys: { get_webhook_signature: async () => signature },
		};
		return build(ctx as Parameters<typeof build>[0], 'webhook');
	};
	await expect(resolve(false, null)).resolves.toBe(webhookSecret);
	await expect(resolve(false, saved)).resolves.toBe(saved);
	await expect(resolve(true, saved)).resolves.toBe(saved);
	await expect(resolve(true, null)).rejects.toThrow();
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
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects a malformed envelope and omits nested credentials from results', async () => {
	const c = cases.find((x) => x.id === 'organisations.list')!;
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

it('drops webhook URLs, secrets and environment credentials from read output', async () => {
	mock.mockResolvedValueOnce(
		reply(
			{ id: 3, url: 'https://example.org/' + key, secret: key, enabled: true },
			200,
		),
	);
	expect(await call('auditHooks.get', { organisation_pk: 1, id: 3 })).toEqual({
		id: 3,
		enabled: true,
	});
	mock.mockResolvedValueOnce(
		reply(
			{
				results: [{ id: 1, name: 'Sample', api_key: key, project: 5 }],
				count: 1,
			},
			200,
		),
	);
	const value = await call('environments.list', { project: 5, page: 1 });
	expect(JSON.stringify(value)).not.toContain(key);
});

it('requires a project and a version UUID before transport', async () => {
	await expect(call('environments.list', { page: 1 })).rejects.toThrow(
		'Invalid',
	);
	await expect(
		call('versionStates.list', {
			environment_pk: 1,
			feature_pk: 2,
			environment_feature_version_pk: '1',
		}),
	).rejects.toThrow('Invalid');
	expect(mock).not.toHaveBeenCalled();
});
it.each([
	'overrides.all',
	'organisations.projects',
	'projects.environments',
	'organisations.usage',
	'features.evaluations',
	'segments.features',
	'environments.permissionDefinitions',
	'projects.permissionDefinitions',
] as const)('retains populated and empty %s lists', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	for (const rows of [c.response, []]) {
		mock.mockResolvedValueOnce(Response.json(rows));
		await expect(call(id, c.args)).resolves.toEqual(rows);
	}
});
it('validates environment pages, identity overrides and evaluated features separately', () => {
	const page = {
		count: 1,
		next: null,
		previous: null,
		results: [{ feature: 1, identity: null }],
	};
	expect(endpointSchemas['environmentFlags.list'].output.parse(page)).toEqual(
		page,
	);
	expect(endpointSchemas['overrides.list'].output.safeParse(page).success).toBe(
		false,
	);
	expect(
		endpointSchemas['overrides.all'].output.safeParse([{ feature: 1 }]).success,
	).toBe(false);
	expect(
		endpointSchemas['environments.changes'].output.safeParse({
			count: 0,
			results: [],
			next: null,
			previous: null,
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['environments.changes'].output.safeParse({ id: 1 }).success,
	).toBe(false);
});
