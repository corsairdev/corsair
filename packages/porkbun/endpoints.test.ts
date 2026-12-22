// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { errorHandlers } from './error-handlers';
import { porkbun } from './index';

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
const plugin = porkbun({
	key,
	secretApiKey: 'example-secret',
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).porkbun.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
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
		expect(url.origin + url.pathname).toBe(
			'https://api.porkbun.com/api/json/v3' + c.path,
		);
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
			c.id === 'hosting.uploadWordPressMedia'
				? { data: 'SGk=', filename: 'note.txt' }
				: (c.args.body ?? (c.method === 'POST' ? {} : undefined)),
		);
		const h = new Headers(init?.headers);
		expect(h.get('Accept')).toBe('application/json');
		expect(h.get('Content-Type')).toBe(
			c.method === 'POST' ? 'application/json' : null,
		);
		expect(h.get('X-API-Key')).toBe('' + key);
		expect(h.get('X-Secret-API-Key')).toBe('example-secret');
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (c.status !== 204 && c.response !== null) {
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'domain.list') =>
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
	expect(endpointSchemas[c.id].output.parse(c.response)).toBeDefined();
});
it('rejects empty reads and preserves customer-defined field names', async () => {
	const c = cases.find((item) => item.id === 'domain.list')!;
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
it('combines the stored account key with individual default settings only when allowed', async () => {
	const saved = randomBytes(16).toString('hex');
	const keys = {
		get_api_key: async () => saved,
		get_secret_api_key: async () => null,
	};
	const connect = (selected: boolean) =>
		plugin.keyBuilder!(
			{ keys, tenantId: 'default', hasExplicitAccount: selected } as never,
			'endpoint',
		);
	expect(JSON.parse(await connect(false))).toEqual({
		key: saved,
		secretApiKey: 'example-secret',
	});
	await expect(connect(true)).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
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

it.each(examples)(
	'passes the published $id response through the client',
	async (ex) => {
		const c = cases.find((item) => item.id === ex.id)!;
		mock.mockResolvedValueOnce(reply(ex.response, c.status));
		const value = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
	},
);

it('uses the root-domain endpoint when no subdomain is supplied', async () => {
	const c = cases.find((c) => c.id === 'dns.listByNameType')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, { domain: 'example.com', type: 'A' });
	expect(new URL(String(mock.mock.calls[0]![0])).pathname).toBe(
		'/api/json/v3/dns/retrieveByNameType/example.com/A/',
	);
});
it('accepts a top-up amount without switching automatic payments on', () => {
	const input = endpointSchemas['account.setAutoTopUp'].input;
	expect(input.safeParse({ body: { amount: 1000 } }).success).toBe(true);
	expect(input.safeParse({ body: {} }).success).toBe(false);
});

it('returns a signing secret only for the new subscription', async () => {
	const data = {
		status: 'SUCCESS',
		endpoint: { id: 1, secret: key, url: 'https://example.org/hooks' },
	};
	for (const op of ['webhook.create', 'webhook.get'] as const) {
		const item = cases.find((x) => x.id === op)!;
		mock.mockResolvedValueOnce(Response.json(data));
		const result = await call(item.id, item.args);
		if (op === 'webhook.create') expect(result).toMatchObject(data);
		else expect(JSON.stringify(result)).not.toContain(key);
	}
});

it('limits short POST throttling retries to lookups', async () => {
	const problem = (url: string) =>
		new ApiError(
			{ method: 'POST', url },
			{
				url,
				status: 429,
				statusText: 'Too many requests',
				body: undefined,
				ok: false,
			},
			'Throttled',
			{ retryAfter: 200 },
		);
	expect(
		await errorHandlers.RATE_LIMIT.handler(problem('domain.check')),
	).toMatchObject({ maxRetries: 3 });
	expect(
		await errorHandlers.RATE_LIMIT.handler(problem('domain.register')),
	).toMatchObject({ maxRetries: 0 });
});

it('isolates linkinbio.addScheduledLink inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'linkinbio.addScheduledLink',
	)!.args;
	expect(
		endpointSchemas['linkinbio.addLink'].input.safeParse(args).success,
	).toBe(false);
	expect(endpointMeta['linkinbio.addScheduledLink'].riskLevel).toBe(
		'destructive',
	);
});

it('isolates linkinbio.setLinkVisibility inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'linkinbio.setLinkVisibility',
	)!.args;
	expect(
		endpointSchemas['linkinbio.updateLink'].input.safeParse(args).success,
	).toBe(false);
	expect(endpointMeta['linkinbio.setLinkVisibility'].riskLevel).toBe(
		'destructive',
	);
});

it('retains per-file errors and successful file bytes together', async () => {
	const c = cases.find((x) => x.id === 'hosting.getFile')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	expect(await call(c.id, c.args)).toMatchObject({
		files: [
			{ path: 'index.html', file: { byteLength: 5 } },
			{ path: 'style.css', error: 'File not found' },
		],
	});
});
it('encodes static file input and keeps partial deployment results', async () => {
	const data = {
		status: 'SUCCESS',
		deployed: ['a'],
		skipped: [{ path: 'b', reason: 'not supported' }],
	};
	mock.mockResolvedValueOnce(Response.json(data));
	expect(
		await call('hosting.deploy', {
			domain: 'example.org',
			body: {
				files: [
					{ path: 'a', file: { base64: 'SGk=' } },
					{ path: 'b', text: 'x' },
				],
			},
		}),
	).toEqual(data);
	expect(JSON.parse(String(mock.mock.calls[0]?.[1]?.body)).files[0]).toEqual({
		path: 'a',
		content: 'SGk=',
	});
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
		const value = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(value).success).toBe(true);
	},
);

it('treats manifest preparation and file downloads as reads', () => {
	expect(endpointMeta['hosting.buildManifest'].riskLevel).toBe('read');
	expect(endpointMeta['hosting.getFile'].riskLevel).toBe('read');
});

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
	'domain.listTransfers',
	'domain.list',
	'dns.listRecords',
	'dns.listByNameType',
	'closeout.search',
	'aftermarket.search',
	'hosting.listPlans',
	'hosting.listFiles',
	'email.listForwards',
	'email.listMailboxes',
	'marketplace.list',
	'account.listInvoices',
	'webhook.listEventTypes',
	'webhook.list',
	'webhook.listDeliveries',
	'hosting.listBackups',
	'ans.list',
	'ans.search',
	'ans.listCertificates',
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
	const source = cases.find((x) => x.id === 'dns.getRecord')!;
	const save = cases.find((x) => x.id === 'dns.updateRecord')!;
	mock
		.mockResolvedValueOnce(
			reply(
				{
					...(source.response as object),
					records: [{ id: '1', type: 'TXT', name: '@', content }],
				},
				source.status,
			),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = (await call(source.id, source.args)) as {
		records: Array<{ content: string }>;
	};
	const value = result.records![0]!.content!;
	expect(value).toBe(content);
	await call(save.id, { ...save.args, body: { content: value } });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).content).toBe(
		content,
	);
});

it('sends the retry key only as a header and accepts a pending registration without an order id', async () => {
	const buy = cases.find((c) => c.id === 'domain.register')!;
	mock.mockResolvedValueOnce(Response.json({ status: 'PENDING' }));
	const value = await call(buy.id, {
		...buy.args,
		idempotencyKey: 'purchase-87',
	});
	expect(value).toEqual({ status: 'PENDING' });
	const [url, init] = mock.mock.calls[0]!;
	expect(new Headers(init?.headers).get('Idempotency-Key')).toBe('purchase-87');
	expect(String(url)).not.toContain('purchase-87');
	expect(String(init?.body)).not.toContain('purchase-87');
});
it('recognizes provider failures even on a 200 reply', async () => {
	mock.mockResolvedValueOnce(
		Response.json({ status: 'ERROR', code: 'INVALID_API_KEY', message: key }),
	);
	const failure = await call('account.ping', {}).catch(
		// A promise can reject with a non-Error value.
		(error: unknown) => error,
	);
	expect(failure).toMatchObject({ status: 401 });
	expect(String(failure)).toContain('INVALID_API_KEY');
	expect(String(failure)).not.toContain(key);
});

it('masks passwords on webhook endpoints without changing other links', async () => {
	const get = cases.find((x) => x.id === 'webhook.get')!;
	mock.mockResolvedValueOnce(
		Response.json({
			status: 'SUCCESS',
			endpoint: { url: 'https://user:p%40ss@example.org/hook' },
		}),
	);
	await expect(call(get.id, get.args)).resolves.toMatchObject({
		endpoint: { url: 'https://user:***@example.org/hook' },
	});
	await expect(
		call('webhook.create', {
			body: { url: 'https://user:***@example.org/hook' },
		}),
	).rejects.toThrow('real callback password');
});

it('sends null to reset an individual appearance option', async () => {
	const c = cases.find((x) => x.id === 'linkinbio.updateAppearance')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, { ...c.args, body: { radius: null } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		radius: null,
	});
});
it('returns the checkout link only when starting the payment', async () => {
	const c = cases.find((x) => x.id === 'account.fundWithCrypto')!;
	const payUrl = 'https://example.org/checkout';
	mock.mockResolvedValueOnce(
		Response.json({ status: 'SUCCESS', payUrl, x402Url: null }),
	);
	expect(await call(c.id, c.args)).toMatchObject({ payUrl });
});
it('downloads a text file without changing embedded login links', async () => {
	const c = cases.find((x) => x.id === 'hosting.getFile')!;
	const text = 'https://example.org/login/help';
	mock.mockResolvedValueOnce(
		Response.json({ status: 'SUCCESS', files: [{ path: 'a.txt', text }] }),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject({
		files: [{ file: { byteLength: Buffer.byteLength(text) } }],
	});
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
	['domain.listTransfers', 'transfers'],
	['domain.list', 'domains'],
	['dns.listRecords', 'records'],
	['dns.listByNameType', 'records'],
	['hosting.listPlans', 'plans'],
	['hosting.listFiles', 'files'],
	['email.listForwards', 'forwards'],
	['email.listMailboxes', 'mailboxes'],
	['marketplace.list', 'domains'],
	['account.listInvoices', 'invoices'],
	['webhook.listEventTypes', 'eventTypes'],
	['webhook.list', 'endpoints'],
	['webhook.listDeliveries', 'deliveries'],
	['cloudflare.listRecords', 'records'],
	['hosting.listBackups', 'backups'],
	['ans.list', 'agents'],
	['ans.listCertificates', 'identityCertificates'],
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

it.each([
	[
		'linkinbio.get',
		'linkinbio.updateSocials',
		'linkInBio',
		'socials',
		'socials',
	],
	[
		'linkinbio.get',
		'linkinbio.updateSettings',
		'linkInBio',
		'analytics',
		'analytics',
	],
] as const)(
	'round-trips customer keys from %s through %s',
	async (read, edit, resource, field, argument) => {
		const load = cases.find((x) => x.id === read)!;
		const save = cases.find((x) => x.id === edit)!;
		const customer = {
			secret: 'one',
			token: 'two',
			authorization: 'three',
			webhook_url: 'four',
		};
		// Each fixture supplies the response shape for a different payment method.
		const payload: unknown =
			String(field) === 'tags'
				? Object.keys(customer)
				: String(field) === 'custom_labels'
					? JSON.stringify(customer)
					: customer;
		const data = structuredClone(load.response) as Record<
			string,
			// The test inspects only selected fields across different operation shapes.
			Record<string, unknown>
		>;
		const target = resource ? data[resource]! : data;
		Object.assign(target, { [field]: payload });
		mock
			.mockResolvedValueOnce(Response.json(data))
			.mockResolvedValueOnce(reply(save.response, save.status));
		const result = (await call(read, load.args)) as Record<
			string,
			// The test inspects only selected fields across different operation shapes.
			Record<string, unknown>
		>;
		const value = (resource ? result[resource]! : result)[field];
		expect(value).toEqual(payload);
		await call(edit, {
			...save.args,
			body: { ...(save.args.body as object), [argument]: value },
		});
		expect(JSON.parse(String(mock.mock.calls[1]![1]?.body))[argument]).toEqual(
			payload,
		);
	},
);

it.each(['INVALID_API_KEYS_001', 'API_KEY_REQUIRED'])(
	'maps %s to authentication failure on both vendor paths',
	async (code) => {
		for (const status of [200, 400]) {
			mock.mockResolvedValueOnce(
				Response.json({ status: 'ERROR', code }, { status }),
			);
			await expect(call('account.ping', {})).rejects.toMatchObject({
				status: 401,
			});
		}
	},
);
it.each(['card', 'usdc'])(
	'returns the %s payment handoff without retrying or charging',
	async (payWith) => {
		const request = cases.find((x) => x.id === 'domain.register')!;
		const checkout =
			payWith === 'card'
				? {
						payUrl: 'https://example.org/checkout',
						cardPaymentId: 'c1',
						expiresAt: null,
					}
				: {
						x402Url: 'https://example.org/x402',
						checkoutId: 'u1',
						expiresAt: null,
					};
		mock.mockResolvedValueOnce(
			Response.json(
				{ status: 'ERROR', code: 'PAYMENT_REQUIRED', ...checkout },
				{ status: 402 },
			),
		);
		expect(
			await call(request.id, {
				...request.args,
				body: { ...(request.args.body as object), payWith },
			}),
		).toMatchObject({
			status: 'PAYMENT_REQUIRED',
			charged: false,
			...checkout,
		});
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('returns header-only USDC terms for the caller to review', async () => {
	const request = cases.find((x) => x.id === 'domain.register')!;
	mock.mockResolvedValueOnce(
		new Response(null, {
			status: 402,
			headers: { 'PAYMENT-REQUIRED': 'example-terms' },
		}),
	);
	expect(
		await call(request.id, {
			...request.args,
			body: { ...(request.args.body as object), payWith: 'usdc' },
		}),
	).toMatchObject({
		status: 'PAYMENT_REQUIRED',
		charged: false,
		paymentRequired: 'example-terms',
	});
});
it.each(['dns.updateByNameType', 'dns.deleteByNameType'] as const)(
	'requires an explicit root or subdomain for %s',
	async (id) => {
		const c = cases.find((x) => x.id === id)!;
		await expect(call(id, { ...c.args, subdomain: undefined })).rejects.toThrow(
			'subdomain',
		);
		mock.mockResolvedValueOnce(reply(c.response, c.status));
		await call(id, { ...c.args, subdomain: '' });
		expect(new URL(String(mock.mock.calls[0]![0])).search).toBe('');
	},
);
it('normalizes numeric record fields and refuses an empty nameserver set', async () => {
	const c = cases.find((x) => x.id === 'dns.updateRecord')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, body: { ttl: '600', prio: '10' } });
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body))).toEqual({
		ttl: 600,
		prio: 10,
	});
	await expect(
		call('domain.updateNameservers', {
			domain: 'example.org',
			body: { ns: [] },
		}),
	).rejects.toThrow();
});

it.each([true, false])(
	'refuses markArtifacts=%s before reading a manifest',
	async (markArtifacts) => {
		const item = cases.find((x) => x.id === 'hosting.buildManifest')!;
		await expect(
			call(item.id, {
				...item.args,
				body: { ...(item.args.body as object), markArtifacts },
			}),
		).rejects.toThrow('Invalid Porkbun');
		expect(mock).not.toHaveBeenCalled();
	},
);
