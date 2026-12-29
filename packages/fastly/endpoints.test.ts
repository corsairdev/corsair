// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { fastly } from './index';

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
const plugin = fastly({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).fastly.api;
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
		const rawVcl = c.id === 'vcl.download' || c.id === 'vcl.getBoilerplate';
		mock.mockResolvedValueOnce(
			rawVcl ? new Response(String(c.response)) : reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.fastly.com' + c.path);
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
				name === 'fastly_soft_purge' ||
				name === 'body' ||
				value == null ||
				pathNames.has(name)
			)
				continue;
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
		const jsonBody = [
			'aclEntry.create',
			'aclEntry.update',
			'responseObject.create',
			'responseObject.update',
			'purge.clearTags',
		].includes(c.id);
		if (jsonBody) expect(JSON.parse(String(init?.body))).toEqual(c.args.body);
		else
			expect(
				init?.body
					? Object.fromEntries(new URLSearchParams(String(init.body)))
					: undefined,
			).toEqual(
				c.args.body
					? Object.fromEntries(
							Object.entries(c.args.body as object).map(([k, v]) => [
								k,
								k === 'http_methods'
									? 'GET,POST'
									: k === 'client_key'
										? 'ip,user_agent'
										: k === 'backends'
											? 'one,two'
											: k === 'headers'
												? 'A: one,B: two'
												: String(v),
							]),
						)
					: undefined,
			);
		const h = new Headers(init?.headers);
		expect(h.get('Accept')).toBe(rawVcl ? 'text/plain' : 'application/json');
		expect(h.get('Content-Type')).toBe(
			c.args.body === undefined
				? null
				: jsonBody
					? 'application/json'
					: 'application/x-www-form-urlencoded',
		);
		expect(h.get('Fastly-Soft-Purge')).toBe(
			c.args.fastly_soft_purge ? '1' : null,
		);
		expect(h.get('Fastly-Key')).toBe('' + key);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (rawVcl) {
			expect(result).toBe(c.response);
			mock.mockResolvedValueOnce(new Response(''));
			await expect(call(c.id, c.args)).resolves.toBe('');
		} else if (c.status !== 204 && c.response !== null) {
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'service.list') =>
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
it('rejects empty reads and preserves customer-defined field names', async () => {
	const c = cases.find((item) => item.id === 'service.list')!;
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
it('encodes slashes inside condition names and omits undefined form fields', async () => {
	const c = cases.find((c) => c.id === 'condition.get')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, { ...c.args, condition_name: 'test/condition' });
	expect(String(mock.mock.calls[0]![0])).toContain('test%2Fcondition');
	const create = cases.find((c) => c.id === 'service.create')!;
	mock.mockResolvedValueOnce(Response.json(create.response));
	await call(create.id, { body: { name: 'site', comment: undefined } });
	expect(mock.mock.calls[1]![1]?.body).toBe('name=site');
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
		if (!id || id === 'cached_url' || typeof c.args[id] !== 'string') continue;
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

it('isolates version.changeState inputs from ordinary edits', () => {
	const args = cases.find((item) => item.id === 'version.changeState')!.args;
	expect(endpointSchemas['version.update'].input.safeParse(args).success).toBe(
		false,
	);
	expect(endpointMeta['version.changeState'].riskLevel).toBe('destructive');
});

it('isolates service.updateOwnership inputs from ordinary edits', () => {
	const args = cases.find(
		(item) => item.id === 'service.updateOwnership',
	)!.args;
	expect(endpointSchemas['service.update'].input.safeParse(args).success).toBe(
		false,
	);
	expect(endpointMeta['service.updateOwnership'].riskLevel).toBe('destructive');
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

it.each(['managedDomains.list'] as const)(
	'rejects a missing collection envelope for %s',
	async (id) => {
		const c = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(Response.json({}));
		await expect(call(id, c.args)).rejects.toThrow('Invalid or empty');
	},
);

it('round-trips customer text that contains a reset link and a verification code', async () => {
	const content = JSON.stringify({
		secret: 'secret label',
		token: 'token label',
		authorization: 'approved',
		webhook_url:
			'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456',
	});
	const source = cases.find((x) => x.id === 'snippet.get')!;
	const save = cases.find((x) => x.id === 'snippet.update')!;
	mock
		.mockResolvedValueOnce(
			reply({ ...(source.response as object), content }, source.status),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = endpointSchemas['snippet.get'].output.parse(
		await call(source.id, source.args),
	);
	const value: string = result.content!;
	expect(value).toBe(content);
	await call(save.id, { ...save.args, body: { content: value } });
	expect(
		new URLSearchParams(String(mock.mock.calls[1]![1]?.body)).get('content'),
	).toBe(content);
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

it.each([['managedDomains.list', 'data']] as const)(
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
	['vcl.get', 'vcl.update', 'content'],
	['header.get', 'header.update', 'src'],
	['healthcheck.get', 'healthcheck.update', 'headers'],
] as const)(
	'preserves customer settings through %s and %s',
	async (read, edit, field) => {
		const names = ['secret', 'token', 'authorization', 'webhook_url'];
		const payload =
			field === 'headers'
				? names.map((k) => k + ': demo')
				: JSON.stringify(Object.fromEntries(names.map((k) => [k, 'demo'])));
		const load = cases.find((x) => x.id === read)!;
		const save = cases.find((x) => x.id === edit)!;
		mock
			.mockResolvedValueOnce(
				Response.json({ ...(load.response as object), [field]: payload }),
			)
			.mockResolvedValueOnce(Response.json(save.response));
		// Each round trip uses a different response schema.
		const result = (await call(read, load.args)) as Record<string, unknown>;
		expect(result[field]).toEqual(payload);
		await call(edit, {
			...save.args,
			body: { ...(save.args.body as object), [field]: result[field] },
		});
		const form = new URLSearchParams(String(mock.mock.calls[1]![1]?.body));
		expect(form.get(field)).toBe(
			Array.isArray(payload) ? payload.join(',') : payload,
		);
	},
);
it('omits backend TLS keys but keeps a custom object with the same field', async () => {
	const item = cases.find((x) => x.id === 'backend.get')!;
	mock.mockResolvedValueOnce(
		Response.json({
			...(item.response as object),
			ssl_client_key: key,
			custom: { ssl_client_key: 'customer value' },
		}),
	);
	const received = await call(item.id, item.args);
	expect(received).toMatchObject({
		custom: { ssl_client_key: 'customer value' },
	});
	expect(JSON.stringify(received)).not.toContain(key);
});

it.each(['pool.get', 'pool.list', 'pool.create', 'pool.update'] as const)(
	'removes only the TLS key from %s',
	async (id) => {
		const c = cases.find((x) => x.id === id)!;
		const pool = {
			id: 'id',
			service_id: 'service',
			name: 'origin',
			created_at: '2025-03-02',
			tls_client_key: key,
			tls_client_cert: 'public',
			tls_ca_cert: 'ca',
			use_tls: '1',
			version: '1',
			shield: 'ams',
			metadata: { tls_client_key: 'customer' },
		};
		mock.mockResolvedValueOnce(
			Response.json(id === 'pool.list' ? [pool] : pool),
		);
		const value = await call(id, c.args);
		expect(JSON.stringify(value)).not.toContain(key);
		expect(JSON.stringify(value)).toContain('customer');
	},
);
it.each([
	['dictionaryItem.upsert', 'dictionary_item_key'],
	['purge.clearTag', 'surrogate_key'],
	['configStoreItem.get', 'config_store_item_key'],
] as const)('encodes path-like keys on %s', async (id, field) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, [field]: '/old/path' });
	expect(String(mock.mock.calls[0]![0])).toContain('%2Fold%2Fpath');
});
it('omits null form fields and gives a clone hint on locked versions', async () => {
	const c = cases.find((x) => x.id === 'backend.update')!;
	mock.mockResolvedValueOnce(new Response('locked', { status: 422 }));
	await expect(
		call(c.id, { ...c.args, body: { ssl_ca_cert: null, name: 'example' } }),
	).rejects.toThrow('version.clone');
	expect(String(mock.mock.calls[0]![1]?.body)).toBe('name=example');
});

it.each(['aclEntry.create', 'aclEntry.update'] as const)(
	'accepts the ACL read representation for %s',
	async (id) => {
		const fixture = cases.find((x) => x.id === id)!;
		for (const negated of ['0', '1']) {
			const entry = { ip: '192.0.2.7', negated, subnet: null };
			mock.mockResolvedValueOnce(Response.json({ id: 'rule', ...entry }));
			expect(await call(id, { ...fixture.args, body: entry })).toMatchObject(
				entry,
			);
			expect(JSON.parse(String(mock.mock.calls.at(-1)![1]?.body))).toEqual({
				ip: entry.ip,
				negated: Number(negated),
			});
		}
	},
);
it.each(['version.clone', 'version.activate'] as const)(
	'does not suggest cloning after a failed %s',
	async (id) => {
		const fixture = cases.find((x) => x.id === id)!;
		mock.mockResolvedValueOnce(new Response('locked', { status: 422 }));
		await expect(call(id, fixture.args)).rejects.toThrow(
			new Error('Fastly ' + id + ' failed (422)'),
		);
	},
);
