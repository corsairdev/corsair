import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	TIPALTI_API_BASE,
	tipaltiErrorMessage,
	withoutRequestData,
} from './client';
import { tipaltiEndpointsNested } from './endpoints/catalog';
import { tipaltiDefinitions, tipaltiOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { TipaltiContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string (no Tipalti route sends a file).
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

const KEY = 'tipalti-test-token-7d2e4b';

function ctx(options: Record<string, string> = {}): TipaltiContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as TipaltiContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: TipaltiContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = tipaltiEndpointsNested;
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
		current = tipaltiDefinitions[current.$ref];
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
	it.each(tipaltiOperations.map((o) => [o.id, o] as const))(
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
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			if (operation.response === 'empty') {
				expect(result).toEqual({ success: true });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(TIPALTI_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const route = operation.path.replace(/\{([\w-]+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[wire])),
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
					const wire = name;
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
		for (const o of tipaltiOperations) {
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

	it('uses the baseUrl option for a proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(TIPALTI_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://tipalti-proxy.example.com/' },
			}),
		).toBe('https://tipalti-proxy.example.com');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'http://tipalti-proxy.example.com' },
			}),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = tipaltiOperations.find(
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
		// A read: a write that landed returns its answer instead (Y90).
		const operation = tipaltiOperations.find(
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
		const operation = tipaltiOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Tipalti 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/api/v1/custom-fields/{id}/value-options',
				path: { id: '1111489550001234567890000' },
				body: { externalId: 'ExternalId1234', value: 'MyCustomFieldValue' },
			},
			{
				url: `${TIPALTI_API_BASE}/api/v1/custom-fields/1111489550001234567890000/value-options`,
				ok: false,
				status: 409,
				statusText: 'Conflict',
				body: {
					errors: [
						{
							code: 'GNRL-123456',
							message: `MyCustomFieldValue already exists on 1111489550001234567890000 (token ${KEY})`,
							docUrl: 'https://documentation.tipalti.com',
							parameter: 'value',
						},
					],
					traceId: 'ab12c3456d7890123efg4h56ijk789lm',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('MyCustomFieldValue');
		expect(text).not.toContain('1111489550001234567890000');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(
			`${TIPALTI_API_BASE}/api/v1/custom-fields/{id}/value-options`,
		);
		expect(clean.status).toBe(409);
	});

	it('redacts an email that holds a sent value, and scans long text quickly', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/api/v1/payees',
				body: { contactInformation: { lastName: 'Smith' } },
			},
			{
				url: `${TIPALTI_API_BASE}/api/v1/payees`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: {
					errors: [
						{
							code: 'GNRL-123456',
							message: 'James.Smith@example.com is already a payee',
							parameter: 'email',
						},
					],
					traceId: 'a'.repeat(40_000),
				},
			},
			'x',
		);
		const started = Date.now();
		const clean = withoutRequestData(error, KEY);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 500);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('James.Smith');
		expect(text).toContain('[email] is already a payee');
	});

	it('scrubs a sent string and an email from an error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/api/v1/invoice-batches',
				body: { invoices: [{ subject: 'Beverages for company meeting' }] },
			},
			{
				url: `${TIPALTI_API_BASE}/api/v1/invoice-batches`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					errors: [
						{
							code: 'GNRL-123456',
							message:
								'Approver james.smith@example.com unknown for Beverages for company meeting',
							parameter: 'approvers',
						},
					],
					traceId: 'ab12c3456d7890123efg4h56ijk789lm',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		expect(clean.message).toBe(
			'Tipalti 400: GNRL-123456: Approver [email] unknown for [REDACTED] (parameter approvers) (trace ab12c3456d7890123efg4h56ijk789lm)',
		);
	});

	it('reads the common error body shapes', () => {
		expect(tipaltiErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Tipalti 404: gone',
		);
		expect(tipaltiErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Tipalti 400: nope',
		);
		expect(
			tipaltiErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Tipalti 400: nested');
		expect(
			tipaltiErrorMessage(400, 'Bad', {
				errors: [
					{
						code: 'GNRL-123456',
						message: 'Error message',
						docUrl: 'https://documentation.tipalti.com',
						parameter: 'invalidParameterName',
					},
				],
				traceId: 'ab12c3456d7890123efg4h56ijk789lm',
			}),
		).toBe(
			'Tipalti 400: GNRL-123456: Error message (parameter invalidParameterName); see https://documentation.tipalti.com (trace ab12c3456d7890123efg4h56ijk789lm)',
		);
		expect(tipaltiErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Tipalti 502: Bad Gateway',
		);
	});
});

function callLanded(id: string, args: Record<string, unknown>) {
	return endpointFor(id)(ctx(), args);
}

// `unknown` because the landed answer is checked field by field.
function noteOf(result: unknown): string {
	return String((result as { note?: unknown } | undefined)?.note);
}

describe('a landed write (Y90)', () => {
	// A write answered with a 2xx went through: an answer of another shape comes
	// back as it came, never as an error that invites sending it again.
	const write = tipaltiOperations.find(
		(o) =>
			o.method !== 'GET' &&
			o.response === 'json' &&
			!o.id.startsWith('webhook') &&
			resolveSchema(o.output).type === 'object',
	);
	const read = tipaltiOperations.find(
		(o) =>
			o.method === 'GET' &&
			o.response === 'json' &&
			resolveSchema(o.output).type === 'object',
	);
	// `unknown` because each case answers its own body.
	const answers: [string, number, unknown, string, RegExp][] = [
		[
			'an HTML page',
			200,
			'<!doctype html><p>Saved</p>',
			'text/html',
			/an HTML page/,
		],
		[
			'a list where an object is documented',
			200,
			[1, 2],
			'application/json',
			/not the documented shape/,
		],
		['no body', 204, undefined, 'application/json', /no JSON body/],
	];

	it.each(answers)(
		'returns %s with the status and a note',
		async (_, status, body, contentType, why) => {
			assert.ok(write);
			reply(status, body, contentType);
			const result = await callLanded(
				write.id,
				docs.apiExamples[write.id]?.args ?? {},
			);
			expect(calls).toHaveLength(1);
			expect(result).toMatchObject({
				landed: true,
				status: '2xx',
				answer: body ?? null,
			});
			expect(noteOf(result)).toMatch(why);
			expect(noteOf(result)).toMatch(/Don't send it again/);
		},
	);

	it('still refuses an HTML page or a list on a read', async () => {
		assert.ok(read);
		const args = docs.apiExamples[read.id]?.args ?? {};
		reply(200, '<!doctype html><p>Sign in</p>', 'text/html');
		await expect(callLanded(read.id, args)).rejects.toThrow(/HTML page/);
		reply(200, [1, 2]);
		await expect(callLanded(read.id, args)).rejects.toThrow(
			/did not match its documented schema/,
		);
	});
});
