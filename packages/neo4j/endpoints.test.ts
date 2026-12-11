import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { isNeo4jQueryOperation } from './auth';
import {
	makeNeo4jRequest,
	NEO4J_API_BASE,
	neo4jErrorMessage,
	withoutRequestData,
} from './client';
import { neo4jEndpointsNested } from './endpoints/catalog';
import { neo4jDefinitions, neo4jOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { Neo4jContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string, a FormData or a Blob.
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

const KEY = 'neo4j-test-token-7d2c4e';

function ctx(options: Record<string, string> = {}): Neo4jContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as Neo4jContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: Neo4jContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = neo4jEndpointsNested;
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
		current = neo4jDefinitions[current.$ref];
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
	const auraOperations = neo4jOperations.filter(
		(o) => !isNeo4jQueryOperation(o.id),
	);

	it('covers every Aura API operation', () => {
		expect(auraOperations).toHaveLength(144);
	});

	it.each(auraOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(NEO4J_API_BASE);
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
			if (operation.request === 'json') {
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
			// Every query field of the example reaches the URL.
			const queryArgs = Object.entries(args).filter(
				([name]) => properties[name]?.['x-corsair-in'] === 'query',
			);
			for (const [name, value] of queryArgs) {
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				// A map goes out as name[key]=value (deepObject).
				const pairs: Array<[string, unknown]> =
					typeof value === 'object' && value !== null && !Array.isArray(value)
						? Object.entries(value).map(([key, inner]) => [
								`${wire}[${key}]`,
								inner,
							])
						: [[wire, value]];
				for (const [sentAs, inner] of pairs) {
					const sent = queryValue(inner);
					expect([sentAs, url.searchParams.getAll(sentAs)]).toEqual([
						sentAs,
						(Array.isArray(sent) ? sent : [sent]).map(String),
					]);
				}
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// An operation whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of neo4jOperations) {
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

	it('rejects bad input before sending anything', async () => {
		const operation = neo4jOperations.find(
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
		const operation = neo4jOperations.find(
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
		const operation = neo4jOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Neo4j 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/v1beta5/instances/{instanceId}/data-apis/graphql',
				path: { instanceId: '2f49c2b3' },
				body: { type_definitions: 'type Order { customer: Customer }' },
			},
			{
				url: `${NEO4J_API_BASE}/v1beta5/instances/2f49c2b3/data-apis/graphql`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad type_definitions type Order { customer: Customer } for 2f49c2b3 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('type Order');
		expect(text).not.toContain('2f49c2b3');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(
			`${NEO4J_API_BASE}/v1beta5/instances/{instanceId}/data-apis/graphql`,
		);
		expect(clean.status).toBe(422);
	});

	it('redacts an email that holds a sent value, and scans long text quickly', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/v2beta1/organizations/{organization_id}/invites',
				body: { email: 'graph.team@acmegraph.example' },
			},
			{
				url: `${NEO4J_API_BASE}/v2beta1/organizations/c4ea09e5-44b2-418e-9aae-0c98c37d1f38/invites`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: {
					detail: 'ops.lead@Acmegraph.example is already a member',
					trace: 'a'.repeat(40_000),
				},
			},
			'x',
		);
		const started = Date.now();
		const clean = withoutRequestData(error, KEY);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 500);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('ops.lead');
		expect(text).toContain('[email] is already a member');
	});

	it('scrubs map keys the caller chose', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/v1/customer-managed-keys',
				body: { name: 'berlin-dc-graph' },
			},
			{
				url: `${NEO4J_API_BASE}/v1/customer-managed-keys`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: { message: 'key ci@acmegraph.example unknown; berlin-dc-graph' },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, NEO4J_API_BASE, [
			'ci@acmegraph.example',
		]);
		expect(clean.message).toBe('Neo4j 400: key [email] unknown; [REDACTED]');
	});

	it('finds the keys a caller chose inside map fields', () => {
		const schema = {
			type: 'object',
			properties: {
				name: { type: 'string' },
				metadata: { type: 'object', additionalProperties: { type: 'string' } },
			},
		};
		expect(
			customerMapKeys(schema, {
				name: 'x',
				metadata: { 'owner@acmegraph.example': 'y' },
			}),
		).toEqual(['owner@acmegraph.example']);
	});

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makeNeo4jRequest(
			{ key: 'k' },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('marks every single-attempt route in the manifest', async () => {
		const operation = neo4jOperations.find((o) => o.singleAttempt);
		assert.ok(operation);
		reply(429, { message: 'daily limit reached' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('reads the common error body shapes', () => {
		expect(neo4jErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Neo4j 404: gone',
		);
		expect(neo4jErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Neo4j 400: nope',
		);
		expect(
			neo4jErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Neo4j 400: nested');
		expect(
			neo4jErrorMessage(400, 'Bad Request', {
				errors: [
					{
						message: 'page_limit must be between 1 and 1000',
						reason: 'invalid_page_limit',
						field: 'page_limit',
					},
				],
			}),
		).toBe(
			'Neo4j 400: page_limit: page_limit must be between 1 and 1000 (invalid_page_limit)',
		);
		expect(
			neo4jErrorMessage(400, 'Bad Request', {
				error: 'Authorization field missing',
			}),
		).toBe('Neo4j 400: Authorization field missing');
		expect(neo4jErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Neo4j 502: Bad Gateway',
		);
	});
});

// `unknown` because the landed answer is checked field by field.
function noteOf(result: unknown): string {
	return String((result as { note?: unknown } | undefined)?.note);
}

describe('a landed write (Y90) and an empty answer (Y105)', () => {
	// A write answered with a 2xx went through: an answer of another shape comes
	// back as it came, never as an error that invites sending it again.
	const write = neo4jOperations.find(
		(o) =>
			o.method !== 'GET' &&
			o.response === 'json' &&
			!o.id.startsWith('webhook') &&
			resolveSchema(o.output).type === 'object',
	);
	const read = neo4jOperations.find(
		(o) =>
			o.method === 'GET' &&
			o.response === 'json' &&
			resolveSchema(o.output).type === 'object',
	);
	// `unknown` because each case answers its own body.
	const answers: [string, unknown, string, RegExp][] = [
		[
			'an HTML page',
			'<!doctype html><p>Saved</p>',
			'text/html',
			/an HTML page/,
		],
		['text', 'queued', 'text/plain', /not JSON/],
		[
			'a list where an object is documented',
			[1, 2],
			'application/json',
			/not the documented shape/,
		],
	];

	it.each(answers)(
		'returns %s on a write with the status and a note',
		async (_, body, contentType, why) => {
			assert.ok(write);
			reply(200, body, contentType);
			const result = await endpointFor(write.id)(
				ctx(),
				docs.apiExamples[write.id]?.args ?? {},
			);
			expect(calls).toHaveLength(1);
			expect(result).toMatchObject({
				landed: true,
				status: '2xx',
				answer: body,
			});
			expect(noteOf(result)).toMatch(why);
			expect(noteOf(result)).toMatch(/Don't send it again/);
		},
	);

	it.each([
		['a write', () => write],
		['a read', () => read],
	] as const)('takes an empty 2xx on %s as a success', async (_, pick) => {
		const operation = pick();
		assert.ok(operation);
		for (const status of [200, 204]) {
			reply(status, undefined);
			await expect(
				endpointFor(operation.id)(
					ctx(),
					docs.apiExamples[operation.id]?.args ?? {},
				),
			).resolves.toEqual({ success: true });
		}
	});

	it('still refuses an HTML page or a list on a read', async () => {
		assert.ok(read);
		const args = docs.apiExamples[read.id]?.args ?? {};
		reply(200, '<!doctype html><p>Sign in</p>', 'text/html');
		await expect(endpointFor(read.id)(ctx(), args)).rejects.toThrow(
			/HTML page/,
		);
		reply(200, [1, 2]);
		await expect(endpointFor(read.id)(ctx(), args)).rejects.toThrow(
			/did not match its documented schema/,
		);
	});
});
