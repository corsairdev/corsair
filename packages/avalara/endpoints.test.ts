import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	AVALARA_API_BASE,
	avalaraErrorMessage,
	baseUrlOf,
	withoutRequestData,
} from './client';
import { avalaraEndpointsNested } from './endpoints/catalog';
import { avalaraDefinitions, avalaraOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { AvalaraContext } from './index';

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

const KEY = 'A1B2C3D4E5F60718';
const ACCOUNT_ID = '2001234567';
const BASIC = `Basic ${Buffer.from(`${ACCOUNT_ID}:${KEY}`).toString('base64')}`;

function ctx(
	options: Record<string, string> = { accountId: ACCOUNT_ID },
): AvalaraContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as AvalaraContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: AvalaraContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = avalaraEndpointsNested;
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
		current = avalaraDefinitions[current.$ref];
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
	it.each(avalaraOperations.map((o) => [o.id, o] as const))(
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
				expect(result).toEqual({ success: true });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(AVALARA_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties)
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
			expect(calls[0]?.headers['authorization']).toBe(BASIC);
			expect(calls[0]?.headers['x-avalara-client']).toBe(
				'Corsair; 0.1.0; @corsair-dev/avalara; 0.1.0',
			);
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
					} else if (properties[name]?.['x-corsair-body-copy']) {
						// Y99: a path field the body schema repeats goes in both.
						const copy = properties[name]?.['x-corsair-body-copy'] as string;
						expect([copy, body[copy]]).toEqual([copy, value]);
					} else if (
						// A body field renamed off this name (multiDocument.void `reason`) owns it.
						!Object.values(properties).some(
							(schema) => schema['x-corsair-name'] === name,
						)
					) {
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
		for (const o of avalaraOperations) {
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
		expect(calls[0]?.url).toContain('a_-ava2f-_.._-ava2f-_b%20c');
	});

	it('uses the baseUrl option for a proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(AVALARA_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://avatax-proxy.harborcoffee.co/' },
			}),
		).toBe('https://avatax-proxy.harborcoffee.co');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'http://avatax-proxy.harborcoffee.co' },
			}),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = avalaraOperations.find(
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
		const operation = avalaraOperations.find(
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
		const operation = avalaraOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Avalara 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/api/v2/companies/{companyId}/customers',
				path: { companyId: 'C-1042' },
				body: { name: 'Harbor Coffee Roasters' },
			},
			{
				url: `${AVALARA_API_BASE}/api/v2/companies/C-1042/customers`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `customer Harbor Coffee Roasters for C-1042 refused with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('Harbor Coffee Roasters');
		expect(text).not.toContain('C-1042');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(
			`${AVALARA_API_BASE}/api/v2/companies/{companyId}/customers`,
		);
		expect(clean.status).toBe(422);
	});

	it('redacts an email that holds a sent value, and scans long text quickly', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/api/v2/companies/{companyId}/contacts',
				body: { companyName: 'Northwind' },
			},
			{
				url: `${AVALARA_API_BASE}/api/v2/companies/12345/contacts`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: {
					detail: 'dana.okafor@Northwind.example is already a contact',
					trace: 'a'.repeat(40_000),
				},
			},
			'x',
		);
		const started = Date.now();
		const clean = withoutRequestData(error, KEY);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 500);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('dana.okafor');
		expect(text).toContain('[email] is already a contact');
	});

	it('scrubs file names and the account ID', () => {
		const form = new FormData();
		form.append('note', 'resale certificate for Harbor Coffee');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'ap@harborcoffee.co.pdf'),
		);
		const error = new ApiError(
			{
				method: 'POST',
				url: '/api/v2/companies/{companyId}/certificates/{id}/attachment',
				formData: undefined,
				body: form,
			},
			{
				url: `${AVALARA_API_BASE}/api/v2/companies/{companyId}/certificates/{id}/attachment`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'ap@harborcoffee.co.pdf rejected; account 2001234567 unknown; resale certificate for Harbor Coffee',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, AVALARA_API_BASE, [
			ACCOUNT_ID,
		]);
		expect(clean.message).not.toContain('ap@harborcoffee.co');
		expect(clean.message).not.toContain(ACCOUNT_ID);
		expect(clean.message).not.toContain('resale certificate');
	});

	it('finds the keys a caller chose inside map fields', () => {
		// ItemModel: `properties` holds keys the caller chose.
		const schema = {
			type: 'object',
			properties: {
				itemCode: { type: 'string' },
				properties: {
					type: 'object',
					additionalProperties: { type: 'string' },
				},
			},
		};
		expect(
			customerMapKeys(schema, {
				itemCode: 'CERMUG',
				properties: { color: 'white' },
			}),
		).toEqual(['color']);
	});

	it('reads the common error body shapes', () => {
		// AvaTax's answer to a call without a valid license key.
		expect(
			avalaraErrorMessage(401, 'Unauthorized', {
				error: {
					code: 'AuthenticationException',
					message: 'Authentication failed.',
					target: 'HttpRequestHeaders',
					details: [
						{
							code: 'AuthenticationException',
							number: 34,
							message: 'Authentication failed.',
							description:
								'Missing authentication or unable to authenticate the user or the account.',
							faultCode: 'Client',
							helpLink: '/avatax/errors/AuthenticationException',
							severity: 'Error',
						},
					],
				},
			}),
		).toBe(
			'Avalara 401: AuthenticationException: Authentication failed. (target HttpRequestHeaders); Missing authentication or unable to authenticate the user or the account.',
		);
		expect(avalaraErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Avalara 502: Bad Gateway',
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
	const write = avalaraOperations.find(
		(o) =>
			o.method !== 'GET' &&
			o.response === 'json' &&
			!o.id.startsWith('webhook') &&
			resolveSchema(o.output).type === 'object',
	);
	const read = avalaraOperations.find(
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

	it('returns a body sent on a write route documented without one', async () => {
		const operation = avalaraOperations.find(
			(o) =>
				o.method !== 'GET' &&
				o.response === 'empty' &&
				!o.id.startsWith('webhook'),
		);
		assert.ok(operation);
		const args = docs.apiExamples[operation.id]?.args ?? {};
		reply(200, { id: 'rec-7f3a2c', state: 'queued' });
		const json = await callLanded(operation.id, args);
		expect(json).toMatchObject({
			landed: true,
			status: '2xx',
			answer: { id: 'rec-7f3a2c', state: 'queued' },
		});
		expect(noteOf(json)).toMatch(/documented without one/);
		reply(200, 'queued for processing', 'text/plain');
		const text = await callLanded(operation.id, args);
		expect(text).toMatchObject({
			landed: true,
			answer: 'queued for processing',
		});
		expect(noteOf(text)).toMatch(/not JSON/);
	});
});
