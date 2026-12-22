// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';
import { vultr } from './index';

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
const plugin = vultr({
	key,

	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).vultr.api;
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
		expect(url.origin + url.pathname).toBe('https://api.vultr.com/v2' + c.path);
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
			c.args.body,
		);
		const h = new Headers(init?.headers);
		expect(h.get('Authorization')).toBe('Bearer ' + key);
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
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
const examples: { id: Id; response: unknown }[] = JSON.parse(
	readFileSync(join(__dirname, 'reference-examples.json'), 'utf8'),
);
it.each(examples)('accepts the published $id response', (c) => {
	if (c.id !== 'tickets.getReplyAttachment')
		expect(endpointSchemas[c.id].output.parse(c.response)).toBeDefined();
});
it('rejects empty reads and removes nested credentials', async () => {
	const c = cases.find((item) => item.id === 'account.get')!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow();
	const data = structuredClone(c.response);
	const item = Array.isArray(data) ? data[0] : data;
	if (item && typeof item === 'object')
		Object.assign(item, {
			labels: { env: 'prod', token: 'label' },
			root_password: key,
			api_key: key,
			nested: { private_key: key },
		});
	mock.mockResolvedValueOnce(reply(data, c.status));
	const received = JSON.stringify(await call(c.id, c.args));
	expect(received).not.toContain(key);
	if (item && typeof item === 'object')
		expect(received).toContain('"env":"prod"');
});
it('returns a generated password only on provisioning', async () => {
	const c = cases.find((x) => x.id === 'instances.create')!;
	const data = structuredClone(c.response) as Record<string, unknown>;
	const target = data.instance as Record<string, unknown>;
	target.default_password = key;
	mock.mockResolvedValueOnce(Response.json(data));
	expect(JSON.stringify(await call(c.id, c.args))).toContain(key);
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

it('marks CDN purges destructive and hides Kafka access keys', async () => {
	expect(endpointMeta['cdns.purgePullZone'].riskLevel).toBe('destructive');
	const c = cases.find((x) => x.id === 'databases.get')!;
	const data = structuredClone(c.response) as {
		database: Record<string, unknown>;
	};
	data.database.access_key = key;
	mock.mockResolvedValueOnce(Response.json(data));
	expect(JSON.stringify(await call(c.id, c.args))).not.toContain(key);
});

it.each(cases.filter((item) => item.response === null))(
	'accepts a documented empty $id reply',
	async (c) => {
		mock.mockResolvedValueOnce(new Response(null, { status: 204 }));
		expect(await call(c.id, c.args)).toBeNull();
	},
);

it('keeps ordinary messages and removes signed URLs and one-time codes', async () => {
	const c = cases.find(
		(x) =>
			x.risk === 'read' &&
			x.response &&
			typeof x.response === 'object' &&
			!Array.isArray(x.response),
	)!;
	const data = {
		...(c.response as object),
		extraNote: 'normal notice',
		guide: 'See https://example.org/docs/auth/guide',
		repeated: 'https://'.repeat(12000),
		privateLink: 'https://example.org/file?X-Amz-Signature=' + key,
		notice: 'Your transfer code is ' + key,
	};
	mock.mockResolvedValueOnce(reply(data, c.status));
	const result = JSON.stringify(await call(c.id, c.args));
	expect(result).toContain('normal notice');
	expect(result).toContain('/docs/auth/guide');
	expect(result).toContain('https://'.repeat(12000));
	expect(result).not.toContain(key);
});

it('encodes support files and returns attachment bytes through the shared file format', async () => {
	const c = cases.find((x) => x.id === 'tickets.create')!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(c.id, {
		body: {
			subject: 'Issue',
			description: 'Details',
			attachments: [{ file: { base64: 'SGk=', filename: 'note.txt' } }],
		},
	});
	expect(JSON.parse(String(mock.mock.calls[0]![1]?.body)).attachments).toEqual([
		{ filename: 'note.txt', file: 'SGk=' },
	]);
	const get = cases.find((x) => x.id === 'tickets.getReplyAttachment')!;
	mock.mockResolvedValueOnce(
		Response.json({
			attachment: [
				{ file: 'SGk=', filename: 'note.txt', content_type: 'text/plain' },
			],
		}),
	);
	expect(await call(get.id, get.args)).toMatchObject({
		attachment: [{ file: { byteLength: 2, filename: 'note.txt' } }],
	});
});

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

it.each([
	'vpcs.listNatGateways',
	'vpcs.listNatGatewayFirewallRules',
	'vpcs.listNatGatewayPortForwardingRules',
	'vpcs.listNatGatewayVirtualIps',
	'vpcs.listNatGatewayDnsOverrides',
] as const)('sends the cursor and page size for %s', async (id) => {
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(Response.json(c.response));
	await call(id, { ...c.args, per_page: 5, cursor: 'next' });
	const q = new URL(String(mock.mock.calls[0]![0])).searchParams;
	expect(q.get('cursor')).toBe('next');
	expect(q.get('per_page')).toBe('5');
});
it('accepts Kafka REST and registry URI strings', async () => {
	const c = cases.find((x) => x.id === 'databases.get')!;
	const data = structuredClone(c.response) as {
		database: Record<string, unknown>;
	};
	data.database.kafka_rest_uri = 'https://kafka.example.org';
	data.database.schema_registry_uri = 'https://registry.example.org';
	mock.mockResolvedValueOnce(Response.json(data));
	expect(await call(c.id, c.args)).toMatchObject({
		database: { kafka_rest_uri: 'https://kafka.example.org' },
	});
});
