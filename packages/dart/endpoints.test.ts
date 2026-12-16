import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { baseUrlOf, DART_API_BASE, dartErrorMessage } from './client';
import { dartEndpointsNested } from './endpoints/catalog';
import { dartDefinitions, dartOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { DartContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string.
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

const KEY = 'mock-dart-key';

function ctx(options: Record<string, string> = {}): DartContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DartContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: DartContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = dartEndpointsNested;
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
		current = dartDefinitions[current.$ref];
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
	it.each(dartOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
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
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(DART_API_BASE);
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
						expect([wire, body[wire]]).toEqual([
							wire,
							operation.method === 'PUT' &&
							wire === 'item' &&
							value &&
							typeof value === 'object'
								? { ...value, id: args.id }
								: value,
						]);
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'json' && operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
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
	it('uses the baseUrl option for a proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(DART_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://egress-proxy.acme-support.dev/' },
			}),
		).toBe('https://egress-proxy.acme-support.dev');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'http://egress-proxy.acme-support.dev' },
			}),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = dartOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		assert.ok(operation);
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});

	it.each(['docs.updateText', 'tasks.updateDescription'])(
		'%s checks the required fields for each update kind',
		async (operation) => {
			const endpoint = endpointFor(operation);
			const id = 'drt00Example';
			for (const update of [
				{ type: 'replace', oldText: 'agenda' },
				{ type: 'insert_before', newText: 'agenda' },
				{ type: 'insert_after', anchorText: 'agenda' },
				{ type: 'delete', newText: 'agenda' },
			]) {
				await expect(
					endpoint(ctx(), { id, updates: [update] }),
				).rejects.toThrow('Invalid input');
			}
			expect(calls).toHaveLength(0);

			reply(200, {});
			const updates = [{ type: 'replace', oldText: 'agenda', newText: '' }];
			await endpoint(ctx(), { id, updates });
			expect(JSON.parse(String(calls[0]?.body))).toMatchObject({ updates });
		},
	);
});

describe('responses', () => {
	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = dartOperations.find(
			(o) => o.method === 'GET' && o.response === 'json' && o.emptyOk,
		);
		assert.ok(operation);
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/documented schema/);
	});
});

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = dartOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Dart 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('redacts echoed authorization values even when they are diagnostic keys', async () => {
		const authorization = 'Bearer mock-forwarding-secret';
		reply(422, {
			errors: {
				[authorization]: 'first reason',
				[`header ${authorization}`]: 'second reason',
				'[REDACTED]#0': 'other reason',
			},
		});
		const error = await endpointFor('agents.create')(ctx(), {
			item: {
				name: 'Example agent',
				forwarding: {
					url: 'https://example.com/webhook',
					headers: { Authorization: authorization },
				},
			},
		}).catch((error: unknown) => error);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).body).toEqual({
			errors: {
				'[REDACTED]#0': 'other reason',
				'[REDACTED]#1': 'first reason',
				'[REDACTED]#2': 'second reason',
			},
		});
	});

	it('reads the common error body shapes', () => {
		expect(dartErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Dart 404: gone',
		);
		expect(dartErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Dart 400: nope',
		);
		expect(dartErrorMessage(400, 'Bad', { error: { message: 'nested' } })).toBe(
			'Dart 400: nested',
		);
		expect(
			dartErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Dart 422: name: field required');
		expect(dartErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Dart 502: Bad Gateway',
		);
	});
});
