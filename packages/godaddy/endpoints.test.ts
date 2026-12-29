// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { godaddy } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	// Each route has its own fields, validated by the corresponding input schema.
	args: Record<string, unknown>;
	// Fixtures span multiple response shapes and are validated by operation ID.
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
const plugin = godaddy({
	key,

	permissions: { mode: 'open' },
});
const certApi = createCorsair({
	plugins: [godaddy({ key: key + ':' + key, permissions: { mode: 'open' } })],
}).godaddy.api;
const primary = createCorsair({ plugins: [plugin] }).godaddy.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const api = id.startsWith('certificates.') ? certApi : primary;
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	// The fixture chooses the group at runtime, so check it before looking up a method.
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	// The method name comes from a fixture and must resolve to a callable.
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
// Fixtures include JSON, empty responses and provider error bodies.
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
		expect(url.origin + url.pathname).toBe('https://api.godaddy.com' + c.path);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(
				routes[c.id].path.matchAll(/\{([\w-]+)\}/g),
				(match) => match[1],
			),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (
				name === 'idempotencyKey' ||
				name === 'storeIdHeader' ||
				name === 'body' ||
				value == null ||
				pathNames.has(name)
			)
				continue;
			if (
				[
					'statuses',
					'lifecycleGroups',
					'includes',
					'statusGroups',
					'tlds',
					'sources',
					'types',
				].includes(name) &&
				Array.isArray(value)
			) {
				expected.set(name, value.join(','));
				continue;
			}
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
		expect(h.get('Accept')).toBe('application/json');
		expect(h.get('Content-Type')).toBe(
			c.args.body === undefined ? null : 'application/json',
		);
		expect(h.get('Authorization')).toBe(
			c.id.startsWith('certificates.')
				? 'sso-key ' + key + ':' + key
				: 'Bearer ' + key,
		);
		expect(h.get('Idempotency-Key')).toBe(c.args.idempotencyKey ?? null);
		if (c.id === 'orders.execute')
			expect(h.get('x-store-id')).toBe(c.args.storeIdHeader);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (c.status !== 204 && c.response !== null) {
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'domainsV1.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	expect(await resolve(scope)).toContain(key);
	expect(await resolve(scope, { get_api_key: async () => saved })).toContain(
		saved,
	);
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
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = cases.find((x) => x.risk === 'destructive')!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		// A promise can reject with a non-Error value.
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
// Fixtures span multiple response shapes and are validated by operation ID.
const examples: { id: Id; response: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
it.each(examples)('accepts the published $id response', (c) => {
	if (c.id !== 'certificates.download')
		expect(endpointSchemas[c.id].output.parse(c.response)).toBeDefined();
});
it('rejects empty reads and preserves customer-defined field names', async () => {
	const c = cases.find((item) => item.id === 'domainsV1.list')!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	const data = structuredClone(c.response);
	const item = Array.isArray(data) ? data[0] : data;
	const custom = {
		secret: 'red',
		token: 'label',
		authorization: 'approved',
		webhook_url: 'https://example.org/receiver',
	};
	if (!item || typeof item !== 'object')
		throw new Error('Expected a resource fixture');
	Object.assign(item, { custom });
	mock.mockResolvedValueOnce(reply(data, c.status));
	const result = await call(c.id, c.args);
	expect(Array.isArray(result) ? result[0] : result).toMatchObject({ custom });
});
it('requires between two and thirteen nameservers', () => {
	const c = cases.find((item) => item.id === 'domains.updateNameservers')!;
	for (const n of [0, 1, 14])
		expect(
			endpointSchemas['domains.updateNameservers'].input.safeParse({
				...c.args,
				body: Array(n).fill('ns.example.com'),
			}).success,
		).toBe(false);
});
it('rejects a malformed token without exposing its contents', async () => {
	const broken = key + '\ninvalid';
	const e = await Promise.resolve(
		plugin.keyBuilder!(
			{
				tenantId: 'default',
				hasExplicitAccount: false,
				keys: { get_api_key: async () => broken },
			} as never,
			'endpoint',
		),
		// A promise can reject with a non-Error value.
	).catch((error: unknown) => error);
	expect(e).toBeInstanceOf(Error);
	expect(String(e)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('accepts encoded punctuation in identifiers and rejects traversal', async () => {
	for (const c of cases) {
		const id = routes[c.id].path.match(/\{([\w-]+)\}/)?.[1];
		if (!id || typeof c.args[id] !== 'string') continue;
		const args = { ...c.args, [id]: 'ref%?#' };
		if (!endpointSchemas[c.id].input.safeParse(args).success) continue;
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		await call(c.id, args);
		expect(String(mock.mock.calls[0]![0])).toContain('ref%25%3F%23');
		for (const bad of ['.', '..', 'a\\b', 'a\nb'])
			await expect(call(c.id, { ...args, [id]: bad })).rejects.toThrow();
		expect(mock).toHaveBeenCalledTimes(1);
		return;
	}
	throw new Error('Expected an operation with a string identifier');
});
it('accepts any successful no-content response for documented empty routes', async () => {
	const c = cases.find((c) => c.response === null);
	if (!c) return;
	mock.mockResolvedValueOnce(new Response(null, { status: 200 }));
	await expect(call(c.id, c.args)).resolves.toBeNull();
});
it.each(examples)(
	'passes the published $id response through the client',
	async (ex) => {
		const c = cases.find((item) => item.id === ex.id)!;
		mock.mockResolvedValueOnce(reply(ex.response, c.status));
		const value = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
	},
);

it('keeps callback metadata but removes the authentication value', async () => {
	const c = cases.find((c) => c.id === 'payments.get')!;
	mock.mockResolvedValueOnce(
		Response.json({
			...(c.response as object),
			callbackConfig: { authentication: { type: 'HEADER', value: key } },
			metadata: { value: 'keep' },
		}),
	);
	const data = await call(c.id, c.args);
	expect(JSON.stringify(data)).not.toContain(key);
	expect(data).toMatchObject({ metadata: { value: 'keep' } });
});
it('uses one parameter for the v3 status filter', async () => {
	const c = cases.find((c) => c.id === 'domains.list')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, { statuses: ['ACTIVE', 'EXPIRED'] });
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.getAll('statuses'),
	).toEqual(['ACTIVE,EXPIRED']);
});

it('preserves a quote for the destructive registration request', async () => {
	const c = cases.find((c) => c.id === 'registrations.quote')!;
	mock.mockResolvedValueOnce(
		Response.json({ ...(c.response as object), quoteToken: key }),
	);
	expect(await call(c.id, c.args)).toMatchObject({ quoteToken: key });
	expect(endpointMeta['registrations.create'].riskLevel).toBe('destructive');
});

it('rejects nonboolean availability in a batch', () => {
	expect(
		endpointSchemas['domains.checkBulkAvailability'].output.safeParse({
			items: [{ domain: 'example.com', available: 'false' }],
		}).success,
	).toBe(false);
});

it.each(cases.filter((item) => item.response === null))(
	'accepts a documented empty $id reply',
	async (c) => {
		mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		expect(await call(c.id, c.args)).toBeNull();
	},
);

it('delivers PEMs as named Corsair files', async () => {
	const c = cases.find((c) => c.id === 'certificates.download')!;
	mock.mockResolvedValueOnce(
		Response.json({ pems: { certificate: 'PEM', privateKey: key } }),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		pems: { certificate: { filename: 'certificate.pem', byteLength: 3 } },
	});
	expect(JSON.stringify(result)).not.toContain(key);
});
it('keeps failed domain codes alongside successful availability results', async () => {
	const c = cases.find((x) => x.id === 'domains.checkBulkAvailability')!;
	const body = {
		items: [
			{ domain: 'example.org', available: false },
			{ domain: 'example.net', error: { code: 'UNAVAILABLE' } },
		],
	};
	mock.mockResolvedValueOnce(Response.json(body));
	expect(await call(c.id, c.args)).toEqual(body);
	mock.mockResolvedValueOnce(Response.json({ items: body.items.slice(1) }));
	await expect(call(c.id, c.args)).rejects.toThrow();
});

// Fixtures span multiple response shapes and are validated by operation ID.
const providerSamples: { id: Id; response: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'provider-samples.json'), 'utf8'),
);
it.each(providerSamples)(
	'accepts a sanitized provider sample for $id',
	async (example) => {
		const c = cases.find((x) => x.id === example.id)!;
		mock.mockResolvedValueOnce(reply(example.response, c.status));
		if (example.id === 'domains.checkBulkAvailability') {
			expect(
				endpointSchemas[c.id].output.safeParse(example.response).success,
			).toBe(true);
			await expect(call(c.id, c.args)).rejects.toThrow();
			return;
		}
		const value = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
	},
);

it('passes through the machine code without echoing the error message', async () => {
	const change = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockResolvedValueOnce(
		Response.json({ code: 'NOT_ALLOWED', message: key }, { status: 400 }),
	);
	const failure = await call(change.id, change.args).catch(
		// A promise can reject with a non-Error value.
		(error: unknown) => error,
	);
	expect(failure).toBeInstanceOf(ApiError);
	expect(String(failure)).toContain('NOT_ALLOWED');
	expect(String(failure)).not.toContain(key);
	expect(String(failure)).not.toContain('before retrying');
});

it.each([
	'domains.list',
	'zones.listRecords',
	'channels.list',
	'customers.list',
	'payments.list',
] as const)('rejects a missing collection envelope for %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(Response.json({}));
	await expect(call(id, c.args)).rejects.toThrow('Invalid or empty');
});

it('round-trips customer text that contains a reset link and a verification code', async () => {
	const content = JSON.stringify({
		secret: 'secret label',
		token: 'token label',
		authorization: 'approved',
		webhook_url:
			'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456',
	});
	const source = cases.find((x) => x.id === 'zones.listRecords')!;
	const save = cases.find((x) => x.id === 'zones.createRecord')!;
	mock
		.mockResolvedValueOnce(
			reply(
				{
					...(source.response as object),
					items: [
						{
							type: 'TXT',
							name: '@',
							data: content,
							ttl: 600,
							recordId: 'rec',
						},
					],
				},
				source.status,
			),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = (await call(source.id, source.args)) as {
		items: Array<{ data: string }>;
	};
	const value = result.items![0]!.data!;
	expect(value).toBe(content);
	await call(save.id, {
		...save.args,
		body: { name: '@', type: 'TXT', ttl: 600, data: value },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).data).toBe(content);
});

it('masks only the callback password and rejects the placeholder before sending', async () => {
	const c = cases.find((x) => x.id === 'payments.get')!;
	const link = 'https://account:example@example.org/hooks?target=2';
	mock.mockResolvedValueOnce(
		Response.json({
			...(c.response as object),
			callbackConfig: { url: link },
			info: link,
		}),
	);
	expect(await call(c.id, c.args)).toMatchObject({
		callbackConfig: { url: 'https://account:***@example.org/hooks?target=2' },
		info: link,
	});
	await expect(
		call('certificates.setCallback', {
			certificateId: '1',
			callbackUrl: 'https://account:***@example.org/hooks',
		}),
	).rejects.toThrow('real callback password');
	expect(mock).toHaveBeenCalledTimes(1);
});
it('returns a pending purchase without an order id and accepts the resulting domain for DNS', async () => {
	const buy = cases.find((x) => x.id === 'registrations.create')!;
	mock.mockResolvedValueOnce(
		Response.json({ status: 'PENDING' }, { status: 202 }),
	);
	await expect(call(buy.id, buy.args)).resolves.toMatchObject({
		status: 'PENDING',
	});
	const dns = cases.find((x) => x.id === 'zones.createRecord')!;
	mock.mockResolvedValueOnce(reply(dns.response, 201));
	await call(dns.id, { ...dns.args, zone: 'example.org' });
	expect(String(mock.mock.calls[1]![0])).toContain('example.org');
});

it('rejects an empty object in place of a resource or collection', () => {
	const acknowledgements: string[] = [];
	for (const c of cases) {
		if (acknowledgements.includes(c.id)) continue;
		if (endpointSchemas[c.id].output.safeParse({}).success)
			throw new Error(c.id + ' accepted an empty object');
	}
});
it('warns about an uncertain write after a connection reset', async () => {
	const c = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockRejectedValueOnce(new Error('ECONNRESET'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
	expect(mock).toHaveBeenCalledTimes(1);
});

it.each([
	['domains.list', 'items'],
	['zones.listRecords', 'items'],
	['channels.list', 'items'],
	['customers.list', 'customers'],
	['payments.list', 'items'],
] as const)(
	'requires the collection in %s but accepts an empty array',
	(id, field) => {
		const c = cases.find((x) => x.id === id)!;
		const schema = endpointSchemas[id].output;
		expect(schema.safeParse({ meta: {} }).success).toBe(false);
		expect(
			schema.safeParse({ ...(c.response as object), [field]: [] }).success,
		).toBe(true);
	},
);

// Each request example uses its own operation schema.
const requestExamples: { id: Id; body: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'request-examples.json'), 'utf8'),
);
it.each(requestExamples)(
	'accepts the provider request for $id',
	({ id, body }) => {
		const c = cases.find((x) => x.id === id)!;
		expect(endpointSchemas[id].input.parse({ ...c.args, body })).toBeDefined();
	},
);

it('requires contact and term on a new certificate and explains the key type', async () => {
	for (const id of ['certificates.create', 'certificates.validate'] as const) {
		const item = cases.find((x) => x.id === id)!;
		for (const k of ['productType', 'period', 'contact']) {
			const body = { ...(item.args.body as object), [k]: undefined };
			expect(endpointSchemas[id].input.safeParse({ body }).success).toBe(false);
		}
	}
	await expect(
		primary.certificates.get({ certificateId: 'cert' }),
	).rejects.toThrow('classic');
	expect(mock).not.toHaveBeenCalled();
});
it('looks up the customer ID with the includes query even when omitted', async () => {
	mock.mockResolvedValueOnce(Response.json({ customerId: 'customer' }));
	expect(await call('shoppers.getCustomerId', {})).toEqual({
		customerId: 'customer',
	});
	expect(String(mock.mock.calls[0]![0])).toBe(
		'https://api.godaddy.com/v1/shoppers/MY?includes=customerId',
	);
});
it('saves an edited DNS record without sending its server-generated ID in the body', async () => {
	const item = {
		name: '@',
		type: 'A',
		data: '192.0.2.1',
		ttl: 600,
		recordId: 'rr',
	};
	mock
		.mockResolvedValueOnce(Response.json({ items: [item] }))
		.mockResolvedValueOnce(Response.json(item));
	const page = await primary.zones.listRecords({ zone: 'example.org' });
	await call('zones.replaceRecord', {
		zone: 'example.org',
		recordId: 'rr',
		body: { ...page.items[0], data: '192.0.2.2' },
	});
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))).toEqual({
		name: '@',
		type: 'A',
		data: '192.0.2.2',
		ttl: 600,
	});
});

it('uses the token with a shopper number and the classic key with the default MY', async () => {
	for (const [api, args, shopper, auth] of [
		[primary, { shopperId: 123 }, '123', 'Bearer ' + key],
		[certApi, {}, 'MY', 'sso-key ' + key + ':' + key],
	] as const) {
		mock.mockResolvedValueOnce(Response.json({ customerId: 'customer' }));
		expect(await api.shoppers.getCustomerId(args)).toEqual({
			customerId: 'customer',
		});
		const [url, init] = mock.mock.calls.at(-1)!;
		expect(String(url)).toBe(
			'https://api.godaddy.com/v1/shoppers/' + shopper + '?includes=customerId',
		);
		expect(new Headers(init?.headers).get('Authorization')).toBe(auth);
	}
});
it('masks callback passwords inside payment lists without changing payment data', async () => {
	const c = cases.find((x) => x.id === 'payments.list')!;
	const url = 'https://user:password@example.org/hook';
	mock.mockResolvedValueOnce(
		Response.json({
			items: [
				{
					status: 'PAID',
					callbackConfig: { url, authentication: { value: key } },
				},
			],
		}),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		items: [
			{
				status: 'PAID',
				callbackConfig: { url: 'https://user:***@example.org/hook' },
			},
		],
	});
	expect(JSON.stringify(result)).not.toContain(key);
});

it('masks the complete callback password but keeps caller query settings intact', async () => {
	const fixture = cases.find((x) => x.id === 'payments.list')!;
	const query = '?target=account@example.org&signature=example';
	const values = [
		'https://user:a:b:c@example.org/hook' + query,
		'https://example.org/hook' + query,
		'https://' + 'a:'.repeat(10000) + 'a',
	];
	mock.mockResolvedValueOnce(
		Response.json({
			items: values.map((url) => ({ callbackConfig: { url } })),
		}),
	);
	expect(await call(fixture.id, fixture.args)).toMatchObject({
		items: [
			{ callbackConfig: { url: 'https://user:***@example.org/hook' + query } },
			{ callbackConfig: { url: values[1] } },
			{ callbackConfig: { url: values[2] } },
		],
	});
});
it('uses one comma-separated parameter for v1 statuses and v2 notification types', async () => {
	mock
		.mockResolvedValueOnce(Response.json([]))
		.mockResolvedValueOnce(new Response(null, { status: 204 }));
	await call('domainsV1.list', { statuses: ['ACTIVE', 'CANCELLED'] });
	await call('domainsV2.setNotificationPreferences', {
		customerId: '01234567-89ab-4cde-8123-456789abcdef',
		types: ['AUTO_RENEWAL', 'REGISTER'],
	});
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.getAll('statuses'),
	).toEqual(['ACTIVE,CANCELLED']);
	expect(
		new URL(String(mock.mock.calls[1]![0])).searchParams.getAll('types'),
	).toEqual(['AUTO_RENEWAL,REGISTER']);
});
