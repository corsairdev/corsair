import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	AWEBER_API_BASE,
	aweberErrorMessage,
	withoutRequestData,
} from './client';
import { aweberEndpointsNested } from './endpoints/catalog';
import { aweberDefinitions, aweberOperations } from './endpoints/manifest';
import { AWEBER_JSON_QUERY_FIELDS } from './endpoints/named';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { AWeberContext } from './index';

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

const KEY = 'aweber-test-token-7c2f';

function ctx(options: Record<string, string> = {}): AWeberContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AWeberContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: AWeberContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = aweberEndpointsNested;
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
		current = aweberDefinitions[current.$ref];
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
	it.each(aweberOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(AWEBER_API_BASE);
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
			// A named operation keeps `?ws.op=...` in its route: the rest is the path.
			const [routePath = '', fixedQuery = ''] = operation.path.split('?');
			const route = routePath.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			for (const [name, value] of new URLSearchParams(fixedQuery)) {
				expect([name, url.searchParams.get(name)]).toEqual([name, value]);
			}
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
			if (operation.request === 'form') {
				expect(calls[0]?.headers['content-type']).toBe(
					'application/x-www-form-urlencoded',
				);
				// Every body field of the example goes out in the form, lists and
				// objects as JSON.
				const form = new URLSearchParams(String(calls[0]?.body ?? ''));
				for (const [name, value] of Object.entries(args)) {
					if ((properties[name]?.['x-corsair-in'] ?? 'body') !== 'body') {
						continue;
					}
					const wire =
						(properties[name]?.['x-corsair-name'] as string | undefined) ??
						name;
					expect([wire, form.get(wire)]).toEqual([
						wire,
						typeof value === 'object' ? JSON.stringify(value) : String(value),
					]);
				}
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
				const sent = AWEBER_JSON_QUERY_FIELDS.has(wire)
					? JSON.stringify(value)
					: queryValue(value);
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
		for (const o of aweberOperations) {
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
		const operation = aweberOperations.find(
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
		const operation = aweberOperations.find(
			(o) => o.response === 'json' && resolveSchema(o.output).type === 'object',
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
		const operation = aweberOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('AWeber 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'GET',
				url: '/accounts/{accountId}',
				path: { accountId: 'rec-4821' },
				body: { note: 'renewal call with Dana Whitfield' },
			},
			{
				url: `${AWEBER_API_BASE}/accounts/rec-4821`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad note renewal call with Dana Whitfield for rec-4821 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('Dana Whitfield');
		expect(text).not.toContain('rec-4821');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${AWEBER_API_BASE}/accounts/{accountId}`);
		expect(clean.status).toBe(422);
	});

	it('redacts an email that holds a sent value, and scans long text quickly', () => {
		const error = new ApiError(
			{ method: 'POST', url: '/v1/records', body: { company: 'Northwind' } },
			{
				url: `${AWEBER_API_BASE}/v1/records`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: {
					detail: 'jane.doe@Northwind.example is already a member',
					trace: 'a'.repeat(40_000),
				},
			},
			'x',
		);
		const started = Date.now();
		const clean = withoutRequestData(error, KEY);
		expect(Date.now() - started).toBeLessThan(500);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('jane.doe');
		expect(text).toContain('[email] is already a member');
	});

	it('scrubs map keys the caller chose', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/accounts/{accountId}/lists/{listId}/broadcasts/{broadcastId}/cancel',
				body: { note: 'quarterly plan' },
			},
			{
				url: `${AWEBER_API_BASE}/accounts/{accountId}/lists/{listId}/broadcasts/{broadcastId}/cancel`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: { message: 'key bob@northwindlabs.co unknown; quarterly plan' },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, AWEBER_API_BASE, [
			'bob@northwindlabs.co',
		]);
		expect(clean.message).toBe('AWeber 400: key [email] unknown; [REDACTED]');
	});

	it('scrubs each value of a URL-encoded body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/accounts/{accountId}/lists/{listId}/broadcasts',
				mediaType: 'application/x-www-form-urlencoded',
				body: 'email=dana%40northwindlabs.co&tags=%5B%22vip-renewal%22%5D',
			},
			{
				url: `${AWEBER_API_BASE}/accounts/{accountId}/lists/{listId}/broadcasts`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: { message: 'dana@northwindlabs.co has no tag vip-renewal' },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, AWEBER_API_BASE);
		expect(clean.message).toBe('AWeber 400: [email] has no tag [REDACTED]');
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
				metadata: { 'carol@northwindlabs.co': 'y' },
			}),
		).toEqual(['carol@northwindlabs.co']);
	});

	it('reads the common error body shapes', () => {
		expect(aweberErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'AWeber 404: gone',
		);
		expect(aweberErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'AWeber 400: nope',
		);
		expect(
			aweberErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('AWeber 400: nested');
		expect(
			aweberErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('AWeber 422: name: field required');
		expect(aweberErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'AWeber 502: Bad Gateway',
		);
	});
});
