import assert from 'node:assert/strict';
import { AuthMissingError } from 'corsair/core';
import { BTCPAY_API_BASE, baseUrlOf } from './client';
import { btcpayEndpointsNested } from './endpoints/catalog';
import { btcpayDefinitions, btcpayOperations } from './endpoints/manifest';
import { schemaFromOpenApi } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { BtcpayContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is whatever fetch was given (a JSON string).
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (input, init) => {
		const headers: Record<string, string> = {};
		new Headers(init?.headers).forEach((value, key) => {
			headers[key] = value;
		});
		calls.push({
			url: String(input),
			method: init?.method ?? 'GET',
			headers,
			body: init?.body,
		});
		const payload =
			body instanceof Uint8Array
				? body
				: body === undefined
					? null
					: typeof body === 'string' && contentType !== 'application/json'
						? body
						: JSON.stringify(body);
		return new Response(payload, {
			status,
			headers: body === undefined ? {} : { 'content-type': contentType },
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'b7c2e9a41d0f3c58e6a1b9d24f7c0e3a5b8d1f46';

function ctx(
	options: Record<string, string> = { serverUrl: BTCPAY_API_BASE },
): BtcpayContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as BtcpayContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: BtcpayContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = btcpayEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10 && typeof current?.$ref === 'string'; i++) {
		current = btcpayDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(btcpayOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'empty') {
				reply(204, undefined);
			} else {
				reply(
					200,
					output.type === 'array'
						? []
						: output.type === 'string'
							? 'ok'
							: output.type === 'integer' || output.type === 'number'
								? 1
								: output.type === 'boolean'
									? true
									: {},
				);
			}
			const args = docs.apiExamples[id]?.args ?? {};
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			if (operation.response === 'empty') {
				expect(result).toEqual({ success: true });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(BTCPAY_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [name, name]),
			);
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`token ${KEY}`);
			if (operation.request === 'json') {
				const body = JSON.parse(String(calls[0]?.body ?? '{}'));
				for (const [name, value] of Object.entries(args)) {
					const where = properties[name]?.['x-corsair-in'] ?? 'body';
					const wire = name;
					if (where === 'body') {
						// Every body field of the example goes out as sent.
						expect([wire, body[wire]]).toEqual([wire, value]);
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'multipart') {
				expect(calls[0]?.body).toBeInstanceOf(FormData);
			}
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				// Maps go out as name[key]=value; vendor tests check those.
				if (
					typeof value === 'object' &&
					value !== null &&
					!Array.isArray(value)
				)
					continue;
				const wire = name;
				const sent = queryValue(value);
				expect([wire, url.searchParams.getAll(wire)]).toEqual([
					wire,
					(Array.isArray(sent) ? sent : [sent]).map(String),
				]);
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// An operation whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of btcpayOperations) {
			const free = Object.entries(
				(o.input.properties ?? {}) as Record<
					string,
					// `unknown` because property schemas are raw JSON Schema documents.
					Record<string, unknown>
				>,
			).find(
				([, schema]) =>
					schema['x-corsair-in'] === 'path' &&
					schema.type === 'string' &&
					!schema.pattern &&
					!schema.format &&
					!schema.enum,
			);
			if (free) {
				found = [o.id, free[0]];
				break;
			}
		}
		assert.ok(found);
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it("sends each call to the account's own server", async () => {
		const stored = (url: string | null) => ({
			get_server_url: () => Promise.resolve(url),
		});
		await expect(
			baseUrlOf({
				key: KEY,
				options: {},
				keys: stored('https://pay.example.org/'),
			}),
		).resolves.toBe('https://pay.example.org');
		// A server under a path keeps it; a pasted /api/v1 goes.
		await expect(
			baseUrlOf({
				key: KEY,
				options: {},
				keys: stored('https://example.org/btcpay/api/v1/'),
			}),
		).resolves.toBe('https://example.org/btcpay');
		// The default tenant's option wins; other tenants use what they stored.
		await expect(
			baseUrlOf({
				key: KEY,
				options: { serverUrl: 'https://own.example.org' },
				keys: stored('https://pay.example.org'),
			}),
		).resolves.toBe('https://own.example.org');
		await expect(
			baseUrlOf({
				key: KEY,
				tenantId: 'tenant-2',
				options: { serverUrl: 'https://own.example.org' },
				keys: stored('https://pay.example.org'),
			}),
		).resolves.toBe('https://pay.example.org');
		// Nowhere to go: the tenant is asked to connect.
		await expect(
			baseUrlOf({ key: KEY, options: {}, keys: stored(null) }),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			baseUrlOf({
				key: KEY,
				options: {},
				keys: {
					get_server_url: () => Promise.reject(new Error('No DEK found')),
				},
			}),
		).rejects.toBeInstanceOf(AuthMissingError);
		await expect(
			baseUrlOf({ key: KEY, options: { serverUrl: 'file:///etc/passwd' } }),
		).rejects.toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		await expect(
			baseUrlOf({ key: KEY, options: { serverUrl: 'http://pay.example.org' } }),
		).rejects.toThrow('https URL');
		await expect(
			baseUrlOf({
				key: KEY,
				options: { serverUrl: 'https://user:pass@pay.example.org' },
			}),
		).rejects.toThrow('user name or password');
		await expect(
			baseUrlOf({
				key: KEY,
				options: { serverUrl: 'http://localhost:23001/' },
			}),
		).resolves.toBe('http://localhost:23001');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = btcpayOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		assert.ok(operation);
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it("hands back a landed write's answer of an unexpected shape (Y90)", async () => {
		const write = btcpayOperations.find(
			(o) =>
				o.method !== 'GET' &&
				o.response === 'json' &&
				resolveSchema(o.output).type === 'object',
		);
		assert.ok(write);
		reply(200, [1, 2]);
		await expect(
			endpointFor(write.id)(ctx(), docs.apiExamples[write.id]?.args ?? {}),
		).resolves.toEqual([1, 2]);
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(write.id)(ctx(), docs.apiExamples[write.id]?.args ?? {}),
		).resolves.toBe('<html>proxy</html>');
		const removal = btcpayOperations.find(
			(o) => o.method !== 'GET' && o.response === 'empty',
		);
		if (removal) {
			reply(200, { id: 'x1' });
			await expect(
				endpointFor(removal.id)(
					ctx(),
					docs.apiExamples[removal.id]?.args ?? {},
				),
			).resolves.toEqual({ success: true, body: { id: 'x1' } });
		}
	});

	it('refuses an object route that answers a list', async () => {
		const operation = btcpayOperations.find(
			(o) =>
				o.method === 'GET' &&
				o.response === 'json' &&
				resolveSchema(o.output).type === 'object',
		);
		assert.ok(operation);
		reply(200, [1, 2]);
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/did not match its documented schema/);
	});
});

describe('allOf', () => {
	it('folds a member that only lists required fields into the object (Y95)', () => {
		const schema = schemaFromOpenApi(
			{
				allOf: [
					{ type: 'object', properties: { label: { type: 'string' } } },
					{ required: ['label'], description: 'The label is required.' },
				],
			},
			'request',
			new Map(),
		);
		expect(schema.safeParse({}).success).toBe(false);
		expect(schema.safeParse({ label: 'a', lable: 'b' }).success).toBe(false);
		expect(schema.safeParse({ label: 'a' }).success).toBe(true);
	});
});
