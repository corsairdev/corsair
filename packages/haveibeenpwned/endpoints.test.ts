// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints/index.js';
import { routes } from './endpoints/routes.js';
import { haveibeenpwned } from './index.js';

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
const plugin = haveibeenpwned({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).haveibeenpwned.api;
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
		expect(url.origin + url.pathname).toBe(
			'https://haveibeenpwned.com/api/v3' + c.path,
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
		expect(h.get('hibp-api-key')).toBe(
			[
				'/breaches',
				'/latestbreach',
				'/dataclasses',
				'/dataclasses/descriptions',
			].includes(c.path) || c.path.startsWith('/breach/')
				? null
				: key,
		);
		expect(h.get('user-agent')).toContain('Corsair-HIBP');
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
	it('accepts the published examples for ' + id, async () => {
		for (const data of samples) {
			const c = cases.find((c) => c.id === id)!;
			mock.mockResolvedValueOnce(Response.json(data));

			const result = await call(c.id, c.args);
			expect(result).toBeDefined();
			expect(endpointSchemas[id as Id].output.safeParse(data).success).toBe(
				true,
			);
		}
	});
}

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'subscription.getStatus') =>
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
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and does not replay the request',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive') ?? cases[0]!;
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

it('rejects empty success bodies and malformed input before a second request', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	await expect(call(c.id, { ...c.args, unexpected: true })).rejects.toThrow();
	expect(mock).toHaveBeenCalledTimes(1);
});

it('rejects invalid path segments before sending credentials', async () => {
	const c = cases.find((c) => routes[c.id].path.includes('{'))!;
	const name = routes[c.id].path.match(/\{(\w+)\}/)![1]!;
	for (const value of ['..', '.', 'a/b', 'a\\b', 'a\u007f', ''])
		await expect(call(c.id, { ...c.args, [name]: value })).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});

import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';

it('checks the saved connection with the same read as the live suite', async () => {
	mock.mockResolvedValueOnce(
		Response.json({
			SubscriptionName: 'example',
			Description: 'example',
			SubscribedUntil: 'example',
			Rpm: 1,
			DomainSearchMaxBreachedAccounts: 1,
			MaxBreachedDomains: 1,
			IncludesStealerLogs: true,
			IncludesBulkDomainAdd: true,
			IncludesAutoSubdomainVerification: true,
			IncludesCustomerDomains: true,
			IncludesKAnon: true,
		}),
	);
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'haveibeenpwned');
		const { haveibeenpwned: account } = createCorsair({
			plugins: [haveibeenpwned()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		});
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		const result = await account.api.subscription.getStatus({});
		expect(result).toBeDefined();
	} finally {
		cleanup();
	}
});

it.each(['accounts.listBreaches', 'accounts.listPastes'] as const)(
	'escapes reserved mailbox characters in %s',
	async (id) => {
		mock.mockResolvedValueOnce(Response.json([]));
		await call(id, { account: 'person%tag+one@example.org' });
		expect(String(mock.mock.calls[0]![0])).toContain(
			'person%25tag%2Bone%40example.org',
		);
	},
);

it('preserves mailbox aliases in a verified domain response', async () => {
	const aliases = { api_key: ['Example'], txtRecordValue: ['Example'] };
	mock.mockResolvedValueOnce(Response.json(aliases));
	expect(await api.domains.listBreaches({ domain: 'example.org' })).toEqual(
		aliases,
	);
});
it.each(['accounts.listBreaches', 'accounts.listPastes'] as const)(
	'treats 404 as no hits for %s',
	async (id) => {
		mock.mockResolvedValueOnce(new Response(null, { status: 404 }));
		await expect(call(id, { account: 'user@example.org' })).resolves.toEqual(
			[],
		);
	},
);
it('retains the public TXT value and rejects unverified domains', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ txtRecordValue: 'public-record' }),
	);
	expect(
		await api.domains.generateDnsToken({ body: { DomainName: 'example.org' } }),
	).toEqual({ txtRecordValue: 'public-record' });
	mock.mockResolvedValueOnce(new Response(null, { status: 403 }));
	await expect(
		api.exposures.byEmailDomain({ domain: 'example.org' }),
	).rejects.toMatchObject({ status: 403 });
});

it.each(['accounts.listBreaches', 'accounts.listPastes'] as const)(
	'keeps a 404 result if the body stream has failed on %s',
	async (id) => {
		const body = new ReadableStream<Uint8Array>({
			start(controller) {
				controller.error(new Error('stream closed'));
			},
		});
		mock.mockResolvedValueOnce(new Response(body, { status: 404 }));
		await expect(call(id, { account: 'user@example.org' })).resolves.toEqual(
			[],
		);
	},
);

// Successful list shapes follow https://haveibeenpwned.com/API/v3
it('distinguishes a documented empty result from a missing list', () => {
	const allowed = new Set<string>(['domains.listBreaches']);
	for (const id of [
		'domains.list',
		'breaches.list',
		'dataClasses.list',
		'dataClasses.listDescriptions',
		'accounts.listBreaches',
		'accounts.listPastes',
		'domains.listBreaches',
		'accounts.searchRange',
	] as const) {
		const result = endpointSchemas[id].output.safeParse({});
		expect({ id, accepted: result.success }).toEqual({
			id,
			accepted: allowed.has(id),
		});
	}
});
it('warns after a dropped connection on a write but not a read', async () => {
	for (const id of ['domains.sendEmail', 'subscription.getStatus'] as const) {
		const c = cases.find((v) => v.id === id)!;
		mock.mockRejectedValueOnce(new TypeError('fetch failed'));
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(String(error)).toContain('connection failed');
		expect(String(error).includes('Check the outcome before retrying.')).toBe(
			id === 'domains.sendEmail',
		);
	}
});
it('drops nested access credentials without changing numeric values', async () => {
	const c = cases.find((c) => c.id === 'subscription.getStatus')!;
	const wire = {
		...(c.response as object),
		more: { count: 123, api_key: key },
	};
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(await call(c.id, c.args)).toMatchObject({ more: { count: 123 } });
	mock.mockResolvedValueOnce(Response.json(wire));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it.each([200, 201, 202, 204])(
	'accepts empty HTTP %i for a documented no-content operation',
	async (status) => {
		const c = cases.find((x) => x.id === 'domains.verifyDns')!;
		mock.mockResolvedValueOnce(new Response(null, { status }));
		expect(await call(c.id, c.args)).toBeNull();
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('encodes reserved characters exactly once in a path identifier', async () => {
	const c = cases.find((x) => x.id === 'breaches.get')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, name: 'x#?%' });
	expect(String(mock.mock.calls[0]![0])).toContain('x%23%3F%25');
});
it('refuses non-printable keys without echoing the value', async () => {
	const invalid = key + '\ninvalid';
	const client = createCorsair({
		plugins: [haveibeenpwned({ key: invalid })],
	}).haveibeenpwned;
	const error = await client.api.subscription
		.getStatus({})
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});

it('preserves customer map keys and content but strips credential fields', async () => {
	const c = cases.find((x) => x.id === 'subscription.getStatus')!;
	const metadata = { password: 'label', api_key: 'column', token: 'name' };
	const payload = {
		...(c.response as object),
		metadata,
		details: {
			api_key: key,
			body: 'content',
			has_password: true,
			headers: { count: 1 },
		},
	};
	mock.mockResolvedValueOnce(Response.json(payload));
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		metadata,
		details: { body: 'content', has_password: true, headers: { count: 1 } },
	});
	expect(JSON.stringify(result)).not.toContain(key);
});
it('returns only the fixed provider code and status on a rejected request', async () => {
	const c = cases.find((v) => v.id === 'subscription.getStatus')!;
	mock.mockResolvedValueOnce(
		Response.json(
			{ code: 'invalid_request', message: 'private ' + key },
			{ status: 400 },
		),
	);
	const failure = await call(c.id, c.args).catch((error: unknown) => error);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('invalid_request');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('Check the outcome');
});
it('names invalid fields without echoing their contents', async () => {
	const c = cases.find((c) => c.id === 'breaches.get')!;
	const error = await call(c.id, {
		...c.args,
		['name']: [false, { private: key }],
	}).catch((value: unknown) => value);
	expect(String(error)).toContain('name');
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
