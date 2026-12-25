import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta } from './endpoints';
import { routes } from './endpoints/routes';
import { temporalEndpointSchemas as schemas, temporal } from './index';

type Id = keyof typeof schemas;
// The fixtures span different operations. Each uses its own schema below.
type Sample = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	url: string;
	method: string;
	status: number;
	risk: string;
};
const wire: Sample[] = JSON.parse(
	readFileSync(join(__dirname, 'wire.json'), 'utf8'),
);
const opts = { key: 'fixture' };
const plugin = temporal({ ...opts, permissions: { mode: 'open' } });
const app = createCorsair({ plugins: [plugin] });
// Each operation has a distinct signature. Dynamic lookup is limited to the test harness.
const api = app.temporal.api as unknown as Record<
	string,
	Record<string, (args: object) => Promise<unknown>>
>;
function call(id: Id, args: object) {
	const [g, v] = id.split('.');
	return api[g!]![v!]!(args);
}
function intercept() {
	const mock = jest
		.spyOn(globalThis, 'fetch')
		.mockRejectedValue(new Error('unexpected request'));

	return mock;
}
it('covers each registered operation once', () =>
	expect(wire.map((t) => t.id).sort()).toEqual(Object.keys(schemas).sort()));
it.each(wire)('$id sends the documented request', async (t) => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		t.response === null
			? new Response(null, { status: t.status })
			: Response.json(t.response, { status: t.status }),
	);
	const result = await call(t.id, t.args);
	expect(result).toEqual(t.response);
	expect(endpointMeta[t.id].riskLevel).toBe(t.risk);
	const [url, init] = mock.mock.calls.at(-1)!;
	expect(String(url)).toBe(t.url);
	expect(init).toMatchObject({ method: t.method, redirect: 'error' });
	const headers = new Headers(init?.headers);
	expect(headers.get('accept')).toBe('application/json');
	expect(headers.get('content-type')).toBe(
		t.args.body === undefined ? null : 'application/json',
	);
	expect(headers.get('authorization')).toBe('Bearer fixture');
	expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
		t.args.body,
	);
});
const first = wire.find((t) => t.id === 'account.getIdentity')!;
it('does not turn malformed lists into empty accounts', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(first.id, {})).rejects.toThrow();
});
it('keeps the status and retry delay without echoing the error body', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 8, message: 'private' },
			{ status: 429, headers: { 'Retry-After': '90' } },
		),
	);
	const e = await call(first.id, {}).catch((err) => err);
	if (!(e instanceof ApiError)) throw new Error('Expected an ApiError');
	expect(e).toMatchObject({ status: 429, retryAfter: 90000 });
	expect(e.message).not.toContain('private');
});
it('does not replay or expose an ambiguous change', async () => {
	const mock = intercept();
	const t = wire.find((x) => x.risk !== 'read')!;
	mock.mockRejectedValueOnce(new Error('private'));
	await expect(call(t.id, t.args)).rejects.toThrow(
		/check the outcome before retrying/i,
	);
	expect(mock.mock.calls.filter(([url]) => String(url) === t.url)).toHaveLength(
		1,
	);
});
it('honors stored fields and permits per-field fallback only in confirmed default scope', async () => {
	const build = plugin.keyBuilder!;
	const keys = { get_api_key: async () => 'stored' };
	const ctx = {
		tenantId: 'default',
		hasExplicitAccount: false,
		keys,
		authType: 'api_key',
	};
	expect(JSON.parse(await build(ctx as never, 'endpoint'))).toMatchObject({
		...opts,
		key: 'stored',
	});
	for (const c of [
		{ tenantId: 'default' },
		{ tenantId: 'default', hasExplicitAccount: true },
		{ tenantId: 'other', hasExplicitAccount: false },
	]) {
		await expect(build(c as never, 'endpoint')).rejects.toThrow();
	}
	for (const key of ['', '\nprivate', 'é', 'has space']) {
		await expect(
			build(
				{ ...ctx, keys: { ...keys, get_api_key: async () => key } } as never,
				'endpoint',
			),
		).rejects.toThrow();
	}
});

it('reads a list Temporal leaves out as empty, but not an unknown reply', async () => {
	const mock = intercept();
	mock
		.mockResolvedValueOnce(Response.json({}))
		.mockResolvedValueOnce(Response.json({ nextPageToken: '' }))
		.mockResolvedValueOnce(Response.json({ code: 13, message: 'private' }));
	expect(await app.temporal.api.namespaces.list({})).toEqual({
		namespaces: [],
	});
	expect(await app.temporal.api.users.list({})).toEqual({
		users: [],
		nextPageToken: '',
	});
	await expect(app.temporal.api.namespaces.list({})).rejects.toThrow(
		'Invalid or empty',
	);
});
it('sends a whole spec back, with fields this plugin does not know', async () => {
	const spec = {
		name: 'orders',
		retentionDays: 30,
		regions: ['aws-us-west-2'],
		mtlsAuth: { enabled: true },
		apiKeyAuth: null,
		connectivityRuleIds: [],
		capacitySpec: null,
		lifecycle: null,
		addedLater: { x: 1 },
	};
	const mock = intercept();
	mock
		.mockResolvedValueOnce(
			Response.json({
				namespace: { namespace: 'orders.a1b2c', resourceVersion: 'v1', spec },
			}),
		)
		.mockResolvedValueOnce(
			Response.json({ asyncOperation: { id: 'op1', state: 'STATE_PENDING' } }),
		);
	const { namespace } = await app.temporal.api.namespaces.get({
		namespace: 'orders.a1b2c',
	});
	expect(namespace?.spec).toEqual(spec);
	await call('namespaces.update', {
		namespace: 'orders.a1b2c',
		body: {
			spec: namespace?.spec,
			resourceVersion: namespace?.resourceVersion,
		},
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		spec,
		resourceVersion: 'v1',
	});
});
it('takes a sink spec back with its name', async () => {
	const spec = {
			name: 'archive',
			enabled: false,
			s3: { bucketName: 'histories' },
		},
		audit = { name: 'archive', enabled: false, kinesisSink: { roleName: 'r' } };
	const mock = intercept();
	mock.mockImplementation(async () =>
		Response.json({ asyncOperation: { id: 'op1', state: 'STATE_PENDING' } }),
	);
	await call('exportSinks.update', {
		namespace: 'orders.a1b2c',
		name: 'archive',
		body: { spec, resourceVersion: 'v1' },
	});
	await call('auditSinks.update', {
		name: 'archive',
		body: { spec: audit, resourceVersion: 'v1' },
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body)).spec).toEqual(spec);
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).spec).toEqual(audit);
});
it('refuses half a spec, which would switch off what is missing', async () => {
	const mock = intercept();
	const updates = wire.filter(
		(t) =>
			/update$/i.test(t.id) && Object.hasOwn(t.args.body as object, 'spec'),
	);
	expect(updates).toHaveLength(12);
	for (const t of updates)
		for (const body of [
			{ resourceVersion: 'v1' },
			{ resourceVersion: 'v1', spec: {} },
		])
			await expect(call(t.id, { ...t.args, body })).rejects.toThrow(
				'Invalid Temporal ' + t.id,
			);
	const ns = wire.find((t) => t.id === 'namespaces.update')!,
		whole = (ns.args.body as { spec: Record<string, object> }).spec;
	for (const part of [
		'mtlsAuth',
		'apiKeyAuth',
		'connectivityRuleIds',
		'capacitySpec',
		'lifecycle',
	]) {
		const { [part]: _, ...spec } = whole;
		await expect(
			call('namespaces.update', {
				...ns.args,
				body: { resourceVersion: 'v1', spec },
			}),
		).rejects.toThrow(part);
	}
	await expect(
		call('namespaces.update', {
			...ns.args,
			body: {
				resourceVersion: 'v1',
				spec: { ...whole, mtlsAuth: null, apiKeyAuth: null },
			},
		}),
	).rejects.toThrow('nothing can sign in');
	await expect(
		call('apiKeys.update', {
			keyId: 'k1',
			body: { resourceVersion: 'v1', spec: { displayName: 'x' } },
		}),
	).rejects.toThrow('disabled');
	expect(mock).not.toHaveBeenCalled();
});
it('refuses a limit without a number, an unclear access and a move with two answers', async () => {
	const mock = intercept();
	const n = { namespace: 'orders.a1b2c' },
		v = { resourceVersion: 'v1' };
	for (const spec of [
		undefined,
		{},
		{ namespaceDefault: {} },
		{ namespaceLimit: { namespaceId: 'a' } },
		{
			namespaceDefault: { rps: 1 },
			namespaceLimit: { namespaceId: 'a', rps: 1 },
		},
	])
		await expect(
			call('rateLimits.create', { ...n, body: { spec } }),
		).rejects.toThrow('Invalid Temporal');
	for (const access of [
		undefined,
		{},
		{ permission: 'PERMISSION_UNSPECIFIED' },
	])
		await expect(
			call('namespaces.setUserAccess', {
				...n,
				userId: 'u1',
				body: { ...v, access },
			}),
		).rejects.toThrow('Invalid Temporal');
	await expect(
		call('projects.setUserAccess', { projectId: 'p1', userId: 'u1', body: v }),
	).rejects.toThrow('access');
	await expect(call('namespaces.failover', { ...n, body: {} })).rejects.toThrow(
		'region',
	);
	await expect(
		call('namespaces.move', {
			...n,
			body: {
				...v,
				destinationProjectId: 'p2',
				ruleIds: { connectivityRuleIds: ['r1'] },
				unrestricted: {},
			},
		}),
	).rejects.toThrow('not both');
	for (const ruleIds of [{}, { ids: ['r1'] }, { connectivityRuleIds: [] }])
		await expect(
			call('namespaces.move', {
				...n,
				body: { ...v, destinationProjectId: 'p2', ruleIds },
			}),
		).rejects.toThrow('ruleIds.connectivityRuleIds');
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(
		Response.json({ asyncOperation: { id: 'op1', state: 'STATE_PENDING' } }),
	);
	await call('projects.setUserAccess', {
		projectId: 'p1',
		userId: 'u1',
		body: { ...v, access: null },
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		...v,
		access: null,
	});
});
it('says what to do when the resource changed meanwhile', async () => {
	const mock = intercept();
	mock.mockResolvedValueOnce(
		Response.json({ code: 10, message: 'private' }, { status: 409 }),
	);
	await expect(
		call('projects.update', {
			projectId: 'p1',
			body: {
				spec: { displayName: 'x', lifecycle: null },
				resourceVersion: 'old',
			},
		}),
	).rejects.toThrow(/ABORTED.*new resourceVersion/);
});

it('reports a refused key on the connection check as 401, and an empty reply as a failure', async () => {
	const check = wire.find((t) => t.id === 'account.getIdentity')!;
	const mock = intercept();
	mock.mockResolvedValueOnce(Response.json('Jwt is missing', { status: 401 }));
	await expect(call(check.id, check.args)).rejects.toMatchObject({
		status: 401,
	});
	mock.mockResolvedValueOnce(new Response('', { status: 200 }));
	await expect(call(check.id, check.args)).rejects.toThrow('unreadable');
});

it('keeps a finished change apart from a failed one, whatever the reply looks like', async () => {
	const reply = async (t: Sample, body: string) => {
		const mock = intercept();

		mock.mockResolvedValueOnce(new Response(body, { status: 200 }));
		return call(t.id, t.args).finally(() => mock.mockRestore());
	};
	const writes = wire.filter((t) => t.risk !== 'read');
	// Cut off or not JSON: the change may have gone through.
	for (const t of writes)
		for (const body of ['<html>', '{"id":'])
			await expect(reply(t, body)).rejects.toThrow(
				/ accepted .+, but its reply couldn't be read\. Check the outcome before retrying/,
			);
	// Readable, but not what the reference describes.
	for (const t of writes.filter(
		(t) => !schemas[t.id].output.safeParse([[]]).success,
	))
		await expect(reply(t, '[[]]')).rejects.toThrow(
			/ accepted .+Check the outcome before retrying/,
		);
});

it('refuses an ID that could reach another address, whatever way it is written', async () => {
	const mock = intercept();
	let checked = 0;
	for (const t of wire)
		for (const [, name] of routes[t.id].path.matchAll(/\{([\w-]+)\}/g)) {
			if (!name || !(name in t.args)) continue;
			checked++;
			for (const bad of [
				'',
				'.',
				'..',
				'%2e%2e',
				'%252e%252e',
				'%2E.',
				'a/b',
				'../a',
				'a\\b',
				'a%2Fb',
				'a%252Fb',
				'a%5Cb',
				'a?b=1',
				'a#b',
				' ',
				'a\tb',
				'a\nb',
				' a',
			])
				await expect(call(t.id, { ...t.args, [name]: bad })).rejects.toThrow(
					'Invalid ',
				);
		}
	expect(checked).toBeGreaterThan(20);
	expect(mock).not.toHaveBeenCalled();
});
it("never names the customer's own keys in an error", async () => {
	// The fixtures mix records and lists, so each is walked as a tree.
	const spoil = (node: unknown, at: string[] = []): object[][] =>
		node && typeof node === 'object'
			? [
					[{ at }],
					...Object.entries(node).flatMap(([key, item]) =>
						spoil(item, [...at, key]),
					),
				]
			: [];
	const mock = intercept();
	let checked = 0;
	for (const t of wire)
		for (const [spot] of spoil(t.args)) {
			const args = structuredClone(t.args);
			const { at } = spot as { at: string[] };
			let node: object = args;
			for (const key of at) node = Reflect.get(node, key);
			// No JSON value, so an open field refuses it as well.
			Reflect.set(node, 'alice@example.org', Symbol('bad'));
			checked++;
			const said = await call(t.id, args).then(
				() => '',
				(err: Error) => err.message,
			);
			expect(said).not.toContain('alice');
		}
	expect(checked).toBeGreaterThan(wire.length);
	mock.mockRestore();
});
