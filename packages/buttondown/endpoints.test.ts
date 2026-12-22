// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { buttondown } from './index';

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
const plugin = buttondown({
	key,
	webhookSecret: key,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).buttondown.api;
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
			'https://api.buttondown.com/v1' + c.path,
		);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (name === 'body' || value == null || pathNames.has(name)) continue;
			for (const item of Array.isArray(value) ? value : [value])
				expected.append(
					name,
					typeof item === 'object' ? JSON.stringify(item) : String(item),
				);
		}
		expected.sort();
		url.searchParams.sort();
		expect([...url.searchParams]).toEqual([...expected]);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe(
			c.id === 'archives.list' ? null : 'Token ' + key,
		);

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
	const resolve = (s: object, keys?: object, op = 'subscribers.list') =>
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
	const c = cases.find((x) => x.id === 'subscribers.list')!;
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

it('keeps public archive reads credential-free but requires a key for ping', async () => {
	const client = createCorsair({ plugins: [buttondown()] }).buttondown.api;
	mock.mockResolvedValueOnce(Response.json({ results: [], count: 0 }));
	await client.archives.list({ username: 'buttondown', page: 1 });
	expect(
		new Headers(mock.mock.calls[0]?.[1]?.headers).has('Authorization'),
	).toBe(false);
	await expect(client.service.ping({})).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('validates subscriber filters at every depth in both segments and email audiences', () => {
	const leaf = {
		filters: [
			{ field: 'subscriber.status', operator: 'equals', value: 'regular' },
		],
		groups: [],
		predicate: 'and',
	};
	for (const child of [
		leaf,
		null,
		{ ...leaf, filters: [null] },
		{ ...leaf, groups: [null] },
		{ ...leaf, predicate: 'xor' },
	]) {
		const filters = { ...leaf, groups: [{ ...leaf, groups: [child] }] };
		expect(
			endpointSchemas['segments.create'].input.safeParse({
				body: { name: 'Audience', filters },
			}).success,
		).toBe(child === leaf);
		expect(
			endpointSchemas['emails.create'].input.safeParse({
				body: { subject: 'News', filters },
			}).success,
		).toBe(child === leaf);
	}
});
it('supports substring queries and metadata ordering without weakening email writes', async () => {
	for (const email_address of ['@example.org', ['@example.org', 'reader']]) {
		mock.mockResolvedValueOnce(Response.json({ count: 0, results: [] }));
		await api.subscribers.list({ email_address, ordering: '-metadata:role' });
		const params = new URL(String(mock.mock.calls.at(-1)?.[0])).searchParams;
		expect(params.getAll('email_address')).toEqual([email_address].flat());
		expect(params.get('ordering')).toBe('-metadata:role');
	}
	for (const ordering of [{}, true, 1, 'metadata:', 'bogus']) {
		expect(
			endpointSchemas['subscribers.list'].input.safeParse({ ordering }).success,
		).toBe(false);
	}
	const body = { email_address: '@example.org' };
	expect(
		endpointSchemas['subscribers.create'].input.safeParse({ body }).success,
	).toBe(false);
	expect(
		endpointSchemas['subscribers.update'].input.safeParse({
			body,
			id_or_email: 'sub_1',
		}).success,
	).toBe(false);
});
it.each([
	'subscribers.get',
	'subscribers.update',
	'subscribers.remove',
] as const)(
	'encodes email punctuation as a single path segment for %s',
	async (id) => {
		const c = cases.find((item) => item.id === id)!;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		await call(id, { ...c.args, id_or_email: 'reader#news@example.org' });
		expect(mock.mock.calls[0]?.[0]).toBe(
			'https://api.buttondown.com/v1/subscribers/reader%23news%40example.org',
		);
	},
);
it('returns webhook destinations without signing keys or URL credentials', async () => {
	for (const id of ['webhooks.list', 'webhooks.get'] as const) {
		const c = cases.find((item) => item.id === id)!;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const receiver = { url: 'https://my.api/webhook' };
		expect(await call(id, c.args)).toMatchObject(
			id === 'webhooks.list' ? { results: [receiver] } : receiver,
		);
	}
	mock.mockResolvedValueOnce(
		Response.json({
			id: 'web_1',
			url: 'https://user:pass@my.api/webhook?secret=value#fragment',
			signing_key: key,
		}),
	);
	await expect(api.webhooks.get({ id: 'web_1' })).resolves.toEqual({
		id: 'web_1',
		url: 'https://my.api/webhook',
	});
});
it('reports import failure reasons without exposing raw email content or credentials', async () => {
	const item = {
		id: 'import_1',
		type: 'archive_import',
		status: 'failed',
		error_message: 'Invalid CSV header: reader@example.org ' + key,
	};
	mock
		.mockResolvedValueOnce(Response.json(item))
		.mockResolvedValueOnce(Response.json({ count: 1, results: [item] }));
	const expected = { error_message: 'Invalid CSV header: [redacted]' };
	await expect(api.imports.get({ id: item.id })).resolves.toMatchObject(
		expected,
	);
	await expect(api.imports.list({})).resolves.toMatchObject({
		results: [expected],
	});
});

it('requires a valid email or parent comment before posting', async () => {
	const input = endpointSchemas['comments.create'].input;
	const uuid = '612f5150-0652-4036-af81-ce72e5a17c10';
	for (const target of [
		{ email_id: uuid },
		{ email_id: 'em_' + uuid },
		{ parent_id: 'com_01h8xg4j3k2m1n0p9q8r7s6t5v' },
		{ parent_id: uuid, email_id: null },
	]) {
		const body = { text: 'Reply', ...target };
		expect(input.parse({ body })).toEqual({ body });
	}
	for (const target of [
		{},
		{ email_id: null, parent_id: null },
		{ parent_id: 'em_' + uuid },
		{ email_id: 'weekly' },
	]) {
		await expect(
			api.comments.create({ body: { text: 'Reply', ...target } }),
		).rejects.toThrow('Invalid Buttondown');
	}
	expect(mock).not.toHaveBeenCalled();
});
it.each(['emails.create', 'emails.update', 'emails.publish'] as const)(
	'%s accepts attachment IDs and rejects labels before a request',
	async (id) => {
		const uuid = '612f5150-0652-4036-af81-ce72e5a17c10';
		const args = (attachments: string[]) =>
			id === 'emails.create'
				? { body: { subject: 'News', attachments } }
				: { id: uuid, body: { attachments } };
		const input = args([uuid, 'att_' + uuid, 'att_01h8xg4j3k2m1n0p9q8r7s6t5v']);
		expect(endpointSchemas[id].input.parse(input)).toEqual(input);
		for (const invalid of ['weekly', 'em_' + uuid, 'att_123']) {
			await expect(call(id, args([invalid]))).rejects.toThrow(
				'Invalid Buttondown',
			);
		}
		expect(mock).not.toHaveBeenCalled();
	},
);

it('validates and forwards each attachment ID when filtering emails', async () => {
	const attachments = [
		'612f5150-0652-4036-af81-ce72e5a17c10',
		'att_01h8xg4j3k2m1n0p9q8r7s6t5v',
	];
	const c = cases.find((item) => item.id === 'emails.list')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await api.emails.list({ attachments });
	const url = new URL(String(mock.mock.calls[0]?.[0]));
	expect(url.searchParams.getAll('attachments')).toEqual(attachments);
	await expect(api.emails.list({ attachments: ['weekly'] })).rejects.toThrow(
		'Invalid Buttondown',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it('limits direct webhook removal on Hub clients to explicitly listed manual receivers', async () => {
	const options = { key, manualWebhookIds: ['web_manual'] };
	const hub = {
		projectApiKey: 'ck_prod_' + randomBytes(24).toString('hex'),
		signingSecret: randomBytes(32).toString('hex'),
	};
	const connected = createCorsair({ plugins: [buttondown(options)], hub })
		.buttondown.api;
	const remove = connected.webhooks.remove;
	await expect(remove({ id: 'web_hub' })).rejects.toThrow(/through Hub/);
	const standard = createCorsair({ plugins: [buttondown({ key })], hub })
		.buttondown.api;
	await expect(standard.webhooks.remove({ id: 'web_manual' })).rejects.toThrow(
		/through Hub/,
	);
	expect(mock).not.toHaveBeenCalled();
	mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await expect(remove({ id: 'web_manual' })).resolves.toBeNull();
	expect(
		mock.mock.calls.filter(([, init]) => init?.method === 'DELETE'),
	).toHaveLength(1);
});
