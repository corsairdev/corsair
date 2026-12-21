import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';

import { octopusdeploy } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
	query: Record<string, string>;
	form: boolean;
	location: string | null;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');
const settings = { baseUrl: 'https://deploy.example/octopus/app' };
const plugin = octopusdeploy({
	key,
	...settings,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).octopusdeploy.api;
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

function reply(c: Case) {
	return new Response(
		c.status === 204 || c.location ? null : JSON.stringify(c.response),
		{ status: c.status, headers: c.location ? { Location: c.location } : {} },
	);
}
it('covers every operation', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	));
it.each(cases)('$id checks wire format, risk and response', async (c) => {
	mock.mockResolvedValueOnce(reply(c));
	const result = await call(c.id, c.args);
	expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
	const [target, init] = mock.mock.calls.at(-1)!;
	const url = new URL(String(target));
	expect(url.origin + url.pathname).toBe(
		'https://deploy.example/octopus' + c.path,
	);
	expect(Object.fromEntries(url.searchParams)).toEqual(c.query);
	expect(init).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	expect(
		init?.body
			? c.form
				? Object.fromEntries(new URLSearchParams(String(init.body)))
				: JSON.parse(String(init.body))
			: undefined,
	).toEqual(c.args.body);
	expect(new Headers(init?.headers).get('X-Octopus-ApiKey')).toBe(key);
	expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
	mock.mockResolvedValueOnce(new Response('broken'));
	await expect(call(c.id, c.args)).rejects.toThrow();
});
it('resolves each field only in an implicit default scope', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object) =>
		plugin.keyBuilder!({ ...s, keys } as never, 'endpoint');
	const saved = randomBytes(24).toString('hex');
	const keys = {
		get_api_key: async () => saved,
		get_base_url: async () => null,
	};
	expect(JSON.parse(await resolve(scope, keys))).toEqual({
		...settings,
		key: saved,
	});
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
		await expect(
			resolve(s, { get_api_key: async () => null }),
		).rejects.toThrow();
	}
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i and hides the error body',
	async (status) => {
		const c = cases.find((c) => c.risk === 'destructive') ?? cases[0]!;

		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const err = await call(c.id, c.args).catch((e: unknown) => e);
		expect(err).toBeInstanceOf(ApiError);
		expect(err).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(err)).not.toContain(key);
		expect(
			mock.mock.calls.filter(([target]) => String(target).includes(c.path)),
		).toHaveLength(1);
	},
);

it.each([
	'http://outside.example',
	'https://name@host',
	'https://host?x',
	'https://host#fragment',
])('refuses %s before transport', async (baseUrl) => {
	const account = createCorsair({
		plugins: [octopusdeploy({ key, ...settings, baseUrl })],
	}).octopusdeploy;
	await expect(account.api.users.current({})).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

it('reads through a temporary stored account and fills missing default fields independently', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'octopusdeploy');
		const account = createCorsair({
			plugins: [
				octopusdeploy({ key: randomBytes(12).toString('hex'), ...settings }),
			],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).octopusdeploy;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);

		mock.mockResolvedValueOnce(reply(cases[0]!));
		expect(await account.api.users.current({})).toBeDefined();
		expect(
			new Headers(mock.mock.calls.at(-1)![1]?.headers).get('X-Octopus-ApiKey'),
		).toBe(key);
	} finally {
		cleanup();
	}
});
