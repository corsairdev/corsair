import { ApiError } from 'corsair/http';
import {
	axiomErrorMessage,
	makeAxiomRequest,
	withoutRequestData,
} from './client';
import { axiomEndpointsNested } from './endpoints/catalog';
import { axiomDefinitions, axiomOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { AxiomContext } from './index';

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

const KEY = 'xaat-0f3c2b1a-9d8e-4f7a-b6c5-d4e3f2a1b0c9';
/** The plugin options every case runs with. */
const OPTIONS = {};
/** Where those options send calls. */
const BASE = 'https://api.axiom.co';

function ctx(options: Record<string, string> = OPTIONS): AxiomContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AxiomContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: AxiomContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = axiomEndpointsNested;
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
		current = axiomDefinitions[current.$ref];
	}
	return current ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

/** A test's subject from the manifest: the test fails when there is none. */
function subject<T>(value: T | undefined): T {
	if (value === undefined)
		throw new Error('The manifest has no subject for this test.');
	return value;
}

describe('every operation', () => {
	it.each(axiomOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const documented = resolveSchema(operation.output);
			// A union answer (a count or the rows): the mock answers its first shape.
			const output = Array.isArray(documented.anyOf)
				? resolveSchema(documented.anyOf[0])
				: documented;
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
			const base = new URL(operation.host ? `https://${operation.host}` : BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties)
					// A body field may share a path parameter's wire name (a folder's new path).
					.filter(([, schema]) => schema['x-corsair-in'] === 'path')
					.map(([name, schema]) => [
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
				// An integer past 2^53 (a dashboard version) is read back as its
				// digits, so the check sees what went over the wire.
				const body = JSON.parse(
					String(calls[0]?.body ?? '{}'),
					(_key, value: unknown, context?: { source?: string }) =>
						typeof value === 'number' && !Number.isSafeInteger(value)
							? context?.source
							: value,
				);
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
				const sent = calls[0]?.body;
				const body = sent === undefined ? sent : JSON.parse(String(sent));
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
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of axiomOperations) {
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
		const [id, field] = subject(found);
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = subject(
			axiomOperations.find(
				(o) => (o.input.required as string[] | undefined)?.length,
			),
		);
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses an object route that answers a list', async () => {
		const operation = subject(
			axiomOperations.find(
				(o) =>
					o.response === 'json' && resolveSchema(o.output).type === 'object',
			),
		);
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
		const operation = subject(
			axiomOperations.find((o) => o.request === 'json'),
		);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Axiom 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'PUT',
				url: '/v2/datasets/{dataset_id}',
				path: { dataset_id: 'checkout-events' },
				body: { description: 'Checkout events from the payments service' },
			},
			{
				url: `${BASE}/v2/datasets/checkout-events`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad description Checkout events from the payments service for checkout-events with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BASE);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('Checkout events from the payments service');
		expect(text).not.toContain('checkout-events');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${BASE}/v2/datasets/{dataset_id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs map keys the caller chose', () => {
		const error = new ApiError(
			{
				method: 'PUT',
				url: '/v2/datasets/{dataset_id}',
				body: { description: 'quarterly plan' },
			},
			{
				url: `${BASE}/v2/datasets/checkout-events`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: { message: 'key bob@example.test unknown; quarterly plan' },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BASE, ['bob@example.test']);
		expect(clean.message).not.toContain('bob@example.test');
		expect(clean.message).not.toContain('quarterly plan');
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
				metadata: { 'carol@example.test': 'y' },
			}),
		).toEqual(['carol@example.test']);
	});

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makeAxiomRequest(
			{ key: KEY, options: OPTIONS },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	const SINGLE_ATTEMPT = ['datasets.ingest', 'query.runApl', 'query.runMpl'];

	it('marks exactly the ingest and query routes single-attempt', () => {
		expect(
			axiomOperations
				.filter((o) => o.singleAttempt)
				.map((o) => o.id)
				.sort(),
		).toEqual(SINGLE_ATTEMPT);
	});

	it.each(SINGLE_ATTEMPT)('sends %s once on a 429', async (id) => {
		const operation = subject(axiomOperations.find((o) => o.id === id));
		reply(429, { message: 'daily limit reached' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('collects map keys from a batch larger than push(...) takes as arguments', () => {
		const schema = {
			type: 'object',
			properties: {
				events: {
					type: 'array',
					items: { type: 'object', additionalProperties: true },
				},
			},
		};
		const events = Array.from({ length: 200_000 }, (_, i) => ({
			[`field_${i}`]: i,
			service: 'checkout',
		}));
		const keys = customerMapKeys(schema, { events });
		expect(keys).toHaveLength(200_001);
		expect(keys).toContain('field_199999');
	});

	it('reads the common error body shapes', () => {
		expect(axiomErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Axiom 404: gone',
		);
		expect(axiomErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Axiom 400: nope',
		);
		expect(
			axiomErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Axiom 400: nested');
		expect(
			axiomErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Axiom 422: name: field required');
		expect(axiomErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Axiom 502: Bad Gateway',
		);
	});
});
