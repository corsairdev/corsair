// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { heroku } from './index';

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
const plugin = heroku({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).heroku.api;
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
// The session, build and release APIs return different unvalidated envelopes.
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
		const log = ['build.getLog', 'release.getOutput', 'app.getLogs'].includes(
			c.id,
		);
		if (log) mock.mockResolvedValueOnce(new Response('output'));
		const result = await call(c.id, c.args);
		if (log) {
			if (c.id === 'app.getLogs') expect(result).toBe('output');
			else expect(result).toEqual({ output: 'output', incomplete: false });
			const request = mock.mock.calls[1]![1];
			expect(request?.redirect).toBe('error');
			expect(new Headers(request?.headers).get('Authorization')).toBeNull();
			expect(new Headers(request?.headers).get('Accept')).toBe('text/plain');
		}

		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		const [target, init] = mock.mock.calls[0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe('https://api.heroku.com' + c.path);
		// Identify path variables from the template, independent of the query
		// the transport sent. The full path is checked against the fixture above.
		const pathNames = new Set(
			Array.from(routes[c.id].path.matchAll(/\{(\w+)\}/g), (match) => match[1]),
		);
		const expected = new URLSearchParams();
		for (const [name, value] of Object.entries(c.args)) {
			if (
				name === 'range' ||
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
		expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Content-Type')).toBe(
			c.args.body === undefined ? null : 'application/json',
		);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
		expect(h.get('Accept')).toBe(
			c.id.startsWith('appWebhook.')
				? 'application/vnd.heroku+json; version=3.webhooks'
				: 'application/vnd.heroku+json; version=3',
		);
		expect(h.get('Range')).toBe(c.args.range ?? null);
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (c.status !== 204 && c.response !== null) {
			mock.mockResolvedValueOnce(new Response('invalid JSON'));
			await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		}
	},
);
it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'account.get') =>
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
	expect(
		endpointSchemas[c.id].output.parse(
			Array.isArray(c.response) ? { items: c.response } : c.response,
		),
	).toBeDefined();
});
it('rejects empty reads and preserves customer-defined field names', async () => {
	const c = cases.find((item) => item.id === 'account.get')!;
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

it.each(cases.filter((item) => item.response === null))(
	'accepts a documented empty $id reply',
	async (c) => {
		mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		expect(await call(c.id, c.args)).toBeNull();
	},
);

it('passes through the machine code without echoing the error message', async () => {
	const change = cases.find(
		(x) =>
			x.risk === 'destructive' && x.args.body && !/upload|deploy/i.test(x.id),
	)!;
	mock.mockResolvedValueOnce(
		Response.json({ id: 'NOT_ALLOWED', message: key }, { status: 400 }),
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

it('round-trips customer text that contains a reset link and a verification code', async () => {
	const content = JSON.stringify({
		secret: 'secret label',
		token: 'token label',
		authorization: 'approved',
		webhook_url:
			'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456',
	});
	const source = cases.find((x) => x.id === 'pipeline.get')!;
	const save = cases.find((x) => x.id === 'pipeline.update')!;
	mock
		.mockResolvedValueOnce(
			reply({ ...(source.response as object), name: content }, source.status),
		)
		.mockResolvedValueOnce(reply(save.response, save.status));
	const result = (await call(source.id, source.args)) as { name: string };
	const value = result.name!;
	expect(value).toBe(content);
	await call(save.id, { ...save.args, body: { name: value } });
	expect(JSON.parse(String(mock.mock.calls[1]![1]?.body)).name).toBe(content);
});

it('hides callback passwords on webhook reads but leaves customer text alone', async () => {
	const c = cases.find((x) => x.id === 'appWebhook.get')!;
	const link = 'https://user:example@example.org/hook';
	mock.mockResolvedValueOnce(
		Response.json({ ...(c.response as object), url: link, note: link }),
	);
	expect(await call(c.id, c.args)).toMatchObject({
		url: 'https://user:***@example.org/hook',
		note: link,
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

it('carries a partial page range to the next call', async () => {
	const range = 'id 123..; max=10';
	mock
		.mockResolvedValueOnce(
			Response.json([], { status: 206, headers: { 'Next-Range': range } }),
		)
		.mockResolvedValueOnce(Response.json([]));
	const page = await api.release.list({ app_id_or_name: 'app' });
	expect(page.items).toEqual([]);
	await api.release.list({ app_id_or_name: 'app', range: page.nextRange });
	expect(new Headers(mock.mock.calls[1]![1]?.headers).get('Range')).toBe(range);
});
it('never forwards an untrusted stream link or returns a source signature', async () => {
	const item = cases.find((x) => x.id === 'build.get')!;
	const value = {
		...(item.response as object),
		source_blob: { url: 'https://example.org/project.tgz?sig=' + key },
		output_stream_url: 'https://build-output.heroku.com.example.org/streams/a',
	};
	mock
		.mockResolvedValueOnce(Response.json(value))
		.mockResolvedValueOnce(Response.json(value));
	await expect(call('build.getLog', item.args)).rejects.toThrow('log output');
	expect(await call(item.id, item.args)).toMatchObject({
		source_blob: { url: 'https://example.org/project.tgz' },
	});
	expect(mock).toHaveBeenCalledTimes(2);
});
it('only returns variable names after reads and partial edits', async () => {
	mock
		.mockResolvedValueOnce(Response.json({ SECRET: key }))
		.mockResolvedValueOnce(Response.json({ SECRET: key }));
	expect(await api.configVar.listNames({ app_id_or_name: 'app' })).toEqual({
		names: ['SECRET'],
	});
	expect(
		await api.configVar.update({ app_id_or_name: 'app', body: { OLD: null } }),
	).toEqual({ names: ['OLD'] });
});

// Regional hosts from the Heroku SDK log-session client and heroku/cli issues 718 and 1454.
it.each([
	'https://virginia.sessions.logs.heroku.com/stream?session=example',
	'https://dublin.sessions.logs.heroku.com/stream?session=example',
	'https://va.logs.heroku.com/stream/example',
])('reads %s without forwarding credentials', async (logplex_url) => {
	mock
		.mockResolvedValueOnce(Response.json({ logplex_url }, { status: 201 }))
		.mockResolvedValueOnce(new Response('runtime'));
	expect(
		await api.app.getLogs({ app_id_or_name: 'app', body: { lines: 10 } }),
	).toBe('runtime');
	const [url, init] = mock.mock.calls[1]!;
	expect(String(url)).toBe(logplex_url);
	expect(init).toMatchObject({ redirect: 'error', credentials: 'omit' });
	expect(new Headers(init?.headers).has('authorization')).toBe(false);
});
it.each([
	'https://x.logs.heroku.com.evil.com/stream',
	'https://evillogs.heroku.com/stream',
	'http://x.logs.heroku.com/stream',
	'https://user@x.logs.heroku.com/stream',
	'https://x.logs.heroku.com:8443/stream',
	'https://x.logs.heroku.com/other',
])('rejects %s without a second request', async (logplex_url) => {
	mock.mockResolvedValueOnce(Response.json({ logplex_url }, { status: 201 }));
	await expect(
		api.app.getLogs({ app_id_or_name: 'app', body: { lines: 10 } }),
	).rejects.toThrow('log output');
	expect(mock).toHaveBeenCalledTimes(1);
});
it.each(['release.getOutput', 'build.getLog'] as const)(
	'keeps partial %s output after timeout',
	async (id) => {
		const fixture = cases.find((x) => x.id === id)!;
		let sent = false;
		const stream = new ReadableStream<Uint8Array>({
			pull(controller) {
				if (sent)
					controller.error(new DOMException('Timed out', 'TimeoutError'));
				else {
					controller.enqueue(new TextEncoder().encode('starting'));
					sent = true;
				}
			},
		});
		mock
			.mockResolvedValueOnce(Response.json(fixture.response))
			.mockResolvedValueOnce(new Response(stream));
		expect(await call(id, fixture.args)).toEqual({
			output: 'starting',
			incomplete: true,
		});
	},
);
it('requires an explicit signing secret and keeps its whitespace', async () => {
	const fixture = cases.find((x) => x.id === 'appWebhook.create')!;
	await expect(
		call(fixture.id, {
			...fixture.args,
			body: { ...(fixture.args.body as object), secret: undefined },
		}),
	).rejects.toThrow('secret');
	expect(mock).not.toHaveBeenCalled();
	const secret = ' ' + key + ' ';
	expect(
		await plugin.keyBuilder!(
			{ keys: { get_webhook_signature: async () => secret } } as never,
			'webhook',
		),
	).toBe(secret);
});
