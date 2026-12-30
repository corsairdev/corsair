// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';

import { knock } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
	service: string;
	scheme: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');

const region = 'us';
const plugin = knock({
	key,
	region,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).knock.api;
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
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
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
		expect(url.origin + url.pathname).toBe('https://api.knock.app' + c.path);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const query = Object.entries(c.args)
			.filter(
				([k]) => k !== 'body' && !routes[c.id].path.includes('{' + k + '}'),
			)
			.flatMap(([k, v]) =>
				(Array.isArray(v) ? v : [v]).map((x) => [
					Array.isArray(v) ? k + '[]' : k,
					String(x),
				]),
			);
		expect([...url.searchParams]).toEqual(query);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		mock.mockResolvedValueOnce(new Response('invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'users.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, {
		get_api_key: async () => saved,
		get_region: async () => null,
	});
	expect(JSON.parse(stored)).toEqual({ key: saved, region });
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

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = (cases.find((x) => x.risk === 'destructive') ?? cases[0])!;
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
it('rejects empty success bodies', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
});
const published: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'response-examples.json'), 'utf8'),
);
it.each(published)(
	'accepts the published %s response',
	async (id, response) => {
		expect(endpointSchemas[id].output.parse(response)).toBeDefined();
		const c = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(reply(response, c.status));
		expect(await call(id, c.args)).toBeDefined();
	},
);
it('allows a user ID for schedule actors', () => {
	for (const c of cases.filter((c) =>
		['schedules.create', 'schedules.update'].includes(c.id),
	))
		expect(
			endpointSchemas[c.id].input.safeParse({
				body: { ...(c.args.body as object), actor: 'user123' },
			}).success,
		).toBe(true);
});
it('preserves customer-named preferences', async () => {
	const c = cases.find((x) => x.id === 'users.listPreferenceSets')!;
	const value = [
		{
			id: 'default',
			workflows: { 'reset-password': true, secret: true },
			categories: { token: false },
		},
	];
	mock.mockResolvedValueOnce(reply(value, 200));
	expect(await call(c.id, c.args)).toMatchObject(value);
});
it('surfaces partial success without replaying messages', async () => {
	const c = cases.find((x) => x.id === 'messages.markReadBatch')!;
	mock.mockResolvedValueOnce(
		new Response('[]', { headers: { 'x-ratelimited-message_ids': '2,4' } }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow('Partial batch');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('accepts nullable identify and schedule fields', () => {
	expect(
		endpointSchemas['users.identify'].input.safeParse({
			user_id: '123',
			body: { email: null },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['users.bulkIdentify'].input.safeParse({
			body: { users: [{ id: 'abc', email: null }] },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['schedules.update'].input.safeParse({
			body: { schedule_ids: ['abc'], ending_at: null },
		}).success,
	).toBe(true);
	expect(endpointMeta['audiences.listMembers'].riskLevel).toBe('read');
});
it('compares numeric batch IDs to header IDs as strings', async () => {
	const c = cases.find((c) => c.id === 'messages.markReadBatch')!;
	mock.mockResolvedValueOnce(
		new Response(JSON.stringify([{ id: 1 }, { id: 2 }]), {
			headers: { 'x-ratelimited-message_ids': '2' },
		}),
	);
	expect(await call(c.id, c.args)).toMatchObject({
		successful: [{ id: 1 }],
		failures: [{ id: '2', code: 'rate_limited' }],
	});
});
it('rejects missing response objects unless the API documents an empty success', () => {
	const allowed = new Set<string>([]);
	for (const { id } of cases)
		if (!allowed.has(id))
			expect({
				id,
				accepted: endpointSchemas[id].output.safeParse({}).success,
			}).toEqual({ id, accepted: false });
});
it('warns after a write loses its connection', async () => {
	const c = cases.find((x) => x.risk !== 'read' && x.method !== 'GET')!;
	mock.mockRejectedValueOnce(new Error('connection reset'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
it('encodes punctuation in a single resource ID', async () => {
	const c = cases.find((x) => x.id === 'objects.delete')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, collection: 'part%?#' });
	expect(String(mock.mock.calls[0]?.[0])).toContain('part%25%3F%23');
});
it('accepts an empty 200 on a no-content operation', async () => {
	const c = cases.find((x) => x.status === 204)!;
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	expect(await call(c.id, c.args)).toBeNull();
});
it('runs the Connect read with a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'knock');
		const account = createCorsair({
			plugins: [knock()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).knock;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_region(region);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(await account.api.users.list({ page_size: 1 })).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({
		plugins: [knock({ key: bad, region })],
	}).knock;
	const error = await account.api.users
		.list({ page_size: 1 })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('retains confirmed batch successes and failed IDs together', async () => {
	const c = cases.find((c) => c.id === 'messages.markReadBatch')!;
	mock.mockResolvedValueOnce(
		new Response(JSON.stringify([{ id: 'ok' }, { id: 'limited' }]), {
			headers: { 'x-ratelimited-message_ids': 'limited' },
		}),
	);
	expect(await call(c.id, c.args)).toMatchObject({
		successful: [{ id: 'ok' }],
		failures: [{ id: 'limited', code: 'rate_limited' }],
	});
});
it('reports only fixed provider error codes', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		reply({ code: 'bad_request', message: 'private customer' }, 400),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(String(error)).toContain('bad_request');
	expect(String(error)).not.toMatch(/private customer|Check the outcome/);
});
it('preserves customer text verbatim, including reset templates and codes', async () => {
	const c = cases.find((v) => v.id === 'users.list')!;
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), detail: text }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ detail: text });
});
it.each(['workflows.trigger'])(
	'passes the retry key for %s only as a header',
	async (id) => {
		const c = cases.find((c) => c.id === id)!;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		const retryKey = 'f4024057-8497-4c22-8c13-2dc96a604e7e';
		await call(c.id, { ...c.args, retryKey });
		const [url, init] = mock.mock.calls[0]!;
		expect(new Headers(init?.headers).get('Idempotency-Key')).toBe(retryKey);
		expect(String(url) + String(init?.body)).not.toContain(retryKey);
	},
);

it.each([
	'users.identify',
	'users.bulkIdentify',
	'objects.updatePreferenceSet',
	'users.updatePreferenceSet',
] as const)('R7 %s protects live preferences and workflow triggers', (id) => {
	expect(endpointMeta[id].riskLevel).toBe('destructive');
});
it.each([
	['messages.batchGetContents', 'message_ids'],
	['tenants.bulkDelete', 'tenant_ids'],
])('R7 sends %s lists with bracket suffixes', async (id, field) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { [field!]: ['one', 'two'] });
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.getAll(field + '[]'),
	).toEqual(['one', 'two']);
});
it('R7 retains a running bulk job on throttling', async () => {
	const c = cases.find((x) => x.id === 'users.bulkIdentify')!;
	mock.mockResolvedValueOnce(
		new Response(JSON.stringify(c.response), {
			headers: { 'x-ratelimited-user_ids': 'u2' },
		}),
	);
	expect(await call(c.id, c.args)).toMatchObject({
		id: (c.response as { id: string }).id,
		failures: [{ id: 'u2' }],
	});
});

it('R7 uses indexed fields for Knock subscription object filters', async () => {
	const c = cases.find((x) => x.id === 'objects.listSubscriptions')!;
	mock.mockResolvedValueOnce(reply(c.response, 200));
	await call(c.id, {
		...c.args,
		'objects[]': [{ collection: 'teams', id: 'east' }],
		'recipients[]': ['alex'],
	});
	const query = new URL(String(mock.mock.calls[0]![0])).searchParams;
	expect(query.get('objects[0][id]')).toBe('east');
	expect(query.get('objects[0][collection]')).toBe('teams');
	expect(query.getAll('recipients[]')).toEqual(['alex']);
});
it('reports the first invalid input path without echoing its value', async () => {
	const c = cases.find((x) =>
		Object.keys(x.args).some(
			(k) =>
				typeof x.args[k] === 'string' &&
				routes[x.id].path.includes('{' + k + '}'),
		),
	);
	if (!c) return;
	const field = Object.keys(c.args).find((k) =>
		routes[c.id].path.includes('{' + k + '}'),
	)!;
	const error = String(
		await call(c.id, { ...c.args, [field]: { label: 'hidden-value' } }).catch(
			(err: unknown) => err,
		),
	);
	expect(error).toContain(field);
	expect(error).not.toContain('hidden-value');
	expect(mock).not.toHaveBeenCalled();
});
const customerFields = {
	secret: 'spring',
	token: 'ticket',
	authorization: 'approved',
	webhook_url: 'https://customer.example.org',
};
it('retains customer-defined names in data maps', async () => {
	const c = cases.find(
		(x) =>
			x.risk === 'read' &&
			x.response &&
			typeof x.response === 'object' &&
			!Array.isArray(x.response) &&
			!x.id.includes('download'),
	)!;
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), metadata: customerFields }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ metadata: customerFields });
});
it('uses EU only when configured', async () => {
	const client = createCorsair({
		plugins: [knock({ key, region: 'eu' })],
	}).knock;
	mock.mockResolvedValueOnce(reply({ entries: [], page_info: {} }, 200));
	await client.api.users.list({});
	expect(new URL(String(mock.mock.calls[0]![0])).origin).toBe(
		'https://api.eu.knock.app',
	);
});
it.each(['users.get', 'objects.get'] as const)(
	'keeps custom root properties and omits channel credentials on %s',
	async (id) => {
		const c = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(
			reply(
				{
					...(c.response as object),
					...customerFields,
					channel_data: { token: key },
				},
				200,
			),
		);
		const result = await call(id, c.args);
		expect(result).toMatchObject(customerFields);
		expect(result).not.toHaveProperty('channel_data');
	},
);
it('keeps message data and removes incoming webhook credentials only', async () => {
	const c = cases.find((x) => x.id === 'messages.getContents')!;
	mock.mockResolvedValueOnce(
		reply(
			{
				...(c.response as object),
				data: { ...customerFields, connection: { incoming_webhook: key } },
			},
			200,
		),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({ data: customerFields });
	expect(result).not.toHaveProperty('data.connection.incoming_webhook');
});

// Provider JSON examples supply the body. The route fixture supplies path and query arguments.
const requests: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'request-examples.json'), 'utf8'),
);
it.each(requests)('accepts the documented %s request %#', (id, body) => {
	const c = cases.find((x) => x.id === id)!;
	expect(endpointSchemas[id].input.parse({ ...c.args, body })).toBeDefined();
});
