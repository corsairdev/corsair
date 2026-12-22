import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { baseUrlOf, gleanErrorMessage } from './client';
import { gleanEndpointsNested } from './endpoints/catalog';
import { gleanDefinitions, gleanOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { GleanContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or a FormData.
	body: unknown;
};

let calls: Captured[] = [];

function reply(
	status: number,
	// `unknown` because each case answers its own JSON body.
	body: unknown,
	contentType = 'application/json',
) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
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

const KEY = 'mock-glean-key';
const SERVER_URL = 'https://acme-be.glean.com';

function ctx(options: Record<string, string> = {}): GleanContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options: { serverUrl: SERVER_URL, ...options },
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_server_url: () => Promise.resolve(null),
			get_auth_issuer: () => Promise.resolve(null),
			get_act_as: () => Promise.resolve(null),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as GleanContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: GleanContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = gleanEndpointsNested;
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
		current = gleanDefinitions[current.$ref];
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
	it.each(gleanOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'empty') {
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
				expect(result).toEqual({ success: true, status: 204 });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(SERVER_URL);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [
					(schema['x-corsair-name'] as string | undefined) ?? name,
					name,
				]),
			);
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
			if (operation.request === 'json' && !operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? '{}'));
				for (const [name, value] of Object.entries(args)) {
					const where = properties[name]?.['x-corsair-in'] ?? 'body';
					const wire =
						(properties[name]?.['x-corsair-name'] as string | undefined) ??
						name;
					if (where === 'body') {
						// Every body field of the example goes out as sent.
						expect([wire, body[wire]]).toEqual([wire, value]);
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'json' && operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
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
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				const join = properties[name]?.['x-corsair-join'] as string | undefined;
				const sent = queryValue(value, join);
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
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of gleanOperations) {
			if (o.method !== 'GET') continue;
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

	it('keeps the configured Glean backend scoped to the default tenant', async () => {
		await expect(baseUrlOf(ctx())).resolves.toBe(SERVER_URL);
		await expect(
			baseUrlOf(ctx({ serverUrl: 'https://acme-be.glean.com.evil.net' })),
		).rejects.toThrow('Glean backend HTTPS origin');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = gleanOperations.find(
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
	it('refuses an object route that answers a list', async () => {
		const operation = gleanOperations.find(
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

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = gleanOperations.find((o) => o.id === 'documents.search');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Glean 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(gleanErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Glean 404: gone',
		);
		expect(gleanErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Glean 400: nope',
		);
		expect(
			gleanErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Glean 400: nested');
		expect(
			gleanErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Glean 422: name: field required');
		expect(gleanErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Glean 502: Bad Gateway',
		);
	});
});

it('uses the configured backend when a stored bearer has no stored URL', async () => {
	const { createCorsair } = await import('corsair/core');
	const { createIntegrationAndAccount, createTestDatabase } = await import(
		'corsair/tests'
	);
	const { glean } = await import('./index');
	const testDb = createTestDatabase();
	let overrideKey = false;
	try {
		await createIntegrationAndAccount(testDb.db, 'glean', 'default');
		const client = createCorsair({
			plugins: [
				glean({
					key: 'mock-options-token',
					serverUrl: SERVER_URL,
					hooks: {
						searchFilters: {
							list: {
								before: (ctx, args) => ({
									ctx: {
										...ctx,
										key: overrideKey ? 'mock-hook-credential' : ctx.key,
									},
									args,
									continue: true,
								}),
							},
						},
					},
				}),
			],
			database: testDb.db,
			kek: '0123456789abcdef0123456789abcdef',
		});
		const keys = client.glean.keys;
		await keys.issue_new_dek();
		await keys.set_act_as('mock-stored-actor');
		await keys.set_auth_issuer('external');
		reply(200, {});
		await client.glean.api.searchFilters.list({});
		await keys.set_api_key('mock-stored-token');
		reply(200, {});
		await client.glean.api.searchFilters.list({});
		await keys.set_server_url('https://other-be.glean.com');
		reply(200, {});
		await client.glean.api.searchFilters.list({});
		overrideKey = true;
		reply(200, {});
		await client.glean.api.searchFilters.list({});
		expect(
			calls.map((call) => [
				new URL(call.url).origin,
				call.headers.authorization,
			]),
		).toEqual([
			[SERVER_URL, 'Bearer mock-options-token'],
			[SERVER_URL, 'Bearer mock-stored-token'],
			['https://other-be.glean.com', 'Bearer mock-stored-token'],
			['https://other-be.glean.com', 'Bearer mock-hook-credential'],
		]);
		expect(calls[0]?.headers['x-glean-actas']).toBeUndefined();
		expect(calls[0]?.headers['x-glean-auth-type']).toBeUndefined();
		expect(calls[1]?.headers['x-glean-actas']).toBe('mock-stored-actor');
		expect(calls[1]?.headers['x-glean-auth-type']).toBe('OAUTH');
		expect(calls[3]?.headers['x-glean-actas']).toBeUndefined();
		expect(calls[3]?.headers['x-glean-auth-type']).toBeUndefined();
	} finally {
		testDb.cleanup();
	}
});

it('preserves notification threshold fields on a single admin usage write', async () => {
	reply(200, {});
	const input = {
		...(docs.apiExamples['adminUsageLimits.upsert']?.args ?? {}),
		actions: [{ type: 'NOTIFY', at_percent: 80 }],
	};
	await endpointFor('adminUsageLimits.upsert')(ctx(), input);
	expect(JSON.parse(String(calls[0]?.body)).actions).toEqual(input.actions);
});

it('does not use an old stored bearer with the configured backend after a disconnect', async () => {
	const old = ctx({ key: 'mock-configured-token' });
	const stale = {
		...old,
		database: {} as GleanContext['database'],
		keys: {
			...old.keys,
			get_api_key: async () => null,
		},
	};
	await expect(endpointFor('searchFilters.list')(stale, {})).rejects.toThrow(
		/credential changed/,
	);
	expect(calls).toHaveLength(0);
});

it('reads the backend from a key manager without a database', async () => {
	const client = ctx();
	const server = 'https://other-be.glean.com';
	await expect(
		baseUrlOf({
			...client,
			tenantId: 'check',
			keys: { ...client.keys, get_server_url: async () => server },
		}),
	).resolves.toBe(server);
});
