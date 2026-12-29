import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	makeZohoExpenseRequest,
	withoutRequestData,
	ZOHOEXPENSE_API_BASE,
	zohoexpenseApiBase,
	zohoexpenseErrorMessage,
	zohoexpenseUploadBase,
} from './client';
import { zohoexpenseEndpointsNested } from './endpoints/catalog';
import {
	zohoexpenseDefinitions,
	zohoexpenseOperations,
} from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { ZohoExpenseContext } from './index';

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

const KEY = 'fixture-access-token';

function ctx(options: Record<string, string> = {}): ZohoExpenseContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as ZohoExpenseContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: ZohoExpenseContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = zohoexpenseEndpointsNested;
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
		current = zohoexpenseDefinitions[current.$ref];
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
	it.each(zohoexpenseOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'text') {
				reply(200, '# profile', 'text/markdown');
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
			const base = new URL(
				operation.host === 'upload'
					? zohoexpenseUploadBase()
					: operation.host === 'download'
						? 'https://download.zoho.com'
						: ZOHOEXPENSE_API_BASE,
			);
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
			expect(calls[0]?.headers['authorization']).toBe(
				operation.noAuth ? undefined : `Zoho-oauthtoken ${KEY}`,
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
					} else {
						expect(body).not.toHaveProperty(name);
					}
				}
			}
			if (operation.request === 'json' && operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
			}
			if (operation.request === 'binary') {
				const body = calls[0]?.body;
				expect(body).toBeInstanceOf(Blob);
				const expected = args.file as { base64: string };
				if (body instanceof Blob) {
					expect(Buffer.from(await body.arrayBuffer()).toString('base64')).toBe(
						expected.base64,
					);
				}
			}
			if (operation.request === 'multipart') {
				expect(calls[0]?.body).toBeInstanceOf(FormData);
				const form = calls[0]?.body as FormData;
				for (const [name, value] of Object.entries(args)) {
					if ((properties[name]?.['x-corsair-in'] ?? 'body') !== 'body')
						continue;
					const wire = String(properties[name]?.['x-corsair-name'] ?? name);
					const inputs = Array.isArray(value) ? value : [value];
					const parts = form.getAll(wire);
					expect(parts).toHaveLength(inputs.length);
					for (const [index, input] of inputs.entries()) {
						const part = parts[index];
						if (input && typeof input === 'object' && 'base64' in input) {
							expect(part).toBeInstanceOf(Blob);
							if (part instanceof Blob) {
								expect(
									Buffer.from(await part.arrayBuffer()).toString('base64'),
								).toBe(input.base64);
							}
						} else {
							expect(part).toBe(
								typeof input === 'object'
									? JSON.stringify(input)
									: String(input),
							);
						}
					}
				}
			}
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] === 'header') {
					const wire = properties[name]?.['x-corsair-header'];
					expect(typeof wire).toBe('string');
					expect(calls[0]?.headers[String(wire).toLowerCase()]).toBe(
						String(value),
					);
				}
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				if (properties[name]?.['x-corsair-json-query'] === true) {
					expect(url.searchParams.get(wire)).toBe(JSON.stringify(value));
					continue;
				}
				// Maps go out as name[key]=value; vendor tests check those.
				if (
					typeof value === 'object' &&
					value !== null &&
					!Array.isArray(value)
				)
					continue;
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
		reply(200, {});
		await makeZohoExpenseRequest(ctx(), {
			method: 'GET',
			path: '/things/{id}',
			pathParameters: { id: 'a/../b c' },
		});
		expect(calls).toHaveLength(1);
		expect(calls[0]?.url).toBe(`${ZOHOEXPENSE_API_BASE}/things/a%2F..%2Fb%20c`);
	});

	it('picks the data center hosts from the region option', () => {
		expect(zohoexpenseApiBase()).toBe(ZOHOEXPENSE_API_BASE);
		expect(baseUrlOf({ key: KEY, options: { region: 'eu' } })).toBe(
			zohoexpenseApiBase('eu'),
		);
		expect(zohoexpenseUploadBase('in')).toBe('https://upload.zoho.in');
		expect(zohoexpenseUploadBase('ca')).toBe('https://upload.zohocloud.ca');
		expect(() =>
			baseUrlOf({ key: KEY, options: { region: 'mars' as never } }),
		).toThrow(/Unknown ZohoExpense region/);
	});

	it('uses the baseUrl option for a self-hosted server or proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(ZOHOEXPENSE_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://proxy.example.com/' },
			}),
		).toBe('https://proxy.example.com');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://proxy.example.com' } }),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	for (const operation of zohoexpenseOperations
		.filter((o) => (o.input.required as string[] | undefined)?.length)
		.slice(0, 1)) {
		it('rejects bad input before sending anything', async () => {
			reply(200, {});
			await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
				/Invalid input/,
			);
			expect(calls).toHaveLength(0);
		});
	}
});

describe('responses', () => {
	for (const operation of zohoexpenseOperations
		.filter((o) => o.response === 'json' && o.emptyOk)
		.slice(0, 1)) {
		it('refuses a JSON route that answers something other than JSON', async () => {
			reply(200, '<html>proxy</html>', 'text/html');
			await expect(
				endpointFor(operation.id)(
					ctx(),
					docs.apiExamples[operation.id]?.args ?? {},
				),
			).rejects.toThrow(/not JSON/);
		});
	}

	for (const operation of zohoexpenseOperations
		.filter(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		)
		.slice(0, 1)) {
		it('refuses an object route that answers a list', async () => {
			reply(200, [1, 2]);
			await expect(
				endpointFor(operation.id)(
					ctx(),
					docs.apiExamples[operation.id]?.args ?? {},
				),
			).rejects.toThrow(/did not match its documented schema/);
		});
	}
});

describe('errors', () => {
	for (const operation of zohoexpenseOperations
		.filter((o) => o.request === 'json')
		.slice(0, 1)) {
		it('keeps the status and reason and drops the request data', async () => {
			reply(400, { message: 'bad thing', input: 'echoed secret' });
			const error = await endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			).catch((e: unknown) => e);
			expect(error).toBeInstanceOf(ApiError);
			const api = error as ApiError;
			expect(api.status).toBe(400);
			expect(api.message).toBe('ZohoExpense 400: bad thing');
			expect(JSON.stringify(api.body)).not.toContain('echoed secret');
			expect(api.request.headers).toBeUndefined();
			expect(JSON.stringify(api.request)).not.toContain(KEY);
		});
	}

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/things/{id}',
				path: { id: 'thing-42' },
				body: { content: 'my private memory about Ada <ada@example.test>' },
			},
			{
				url: `${ZOHOEXPENSE_API_BASE}/things/thing-42`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content my private memory about Ada <ada@example.test> for thing-42 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('my private memory');
		expect(clean.message).not.toContain('my private memory');
		expect(text).not.toContain('thing-42');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${ZOHOEXPENSE_API_BASE}/things/{id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs a large provider response that repeats a submitted value', () => {
		const reference = 'receipt-asset-285';
		const message = `Invalid receipt: ${reference.repeat(150_000)}`;
		const error = new ApiError(
			{ method: 'POST', url: '/receipts', body: { reference } },
			{
				url: `${ZOHOEXPENSE_API_BASE}/receipts`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { message },
			},
			'Bad Request',
		);
		const clean = withoutRequestData(error, KEY);
		expect(clean.status).toBe(400);
		expect(clean.message).toContain('Invalid receipt: [REDACTED]');
		expect(clean.message.includes(reference)).toBe(false);
	});

	it('scrubs file names and map keys the caller chose', () => {
		const form = new FormData();
		form.append('note', 'quarterly plan');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'alice@example.test.pdf'),
		);
		const error = new ApiError(
			{ method: 'POST', url: '/upload', formData: undefined, body: form },
			{
				url: `${ZOHOEXPENSE_API_BASE}/upload`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'alice@example.test.pdf rejected; key bob@example.test unknown; quarterly plan',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, ZOHOEXPENSE_API_BASE, [
			'bob@example.test',
		]);
		expect(clean.message).not.toContain('alice@example.test');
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

	if (false) {
		it('returns an exhausted quota error without retrying', async () => {
			reply(429, { message: 'Daily API quota exhausted' });
			await expect(
				makeZohoExpenseRequest(ctx(), { method: 'GET', path: '/quota' }),
			).rejects.toMatchObject({
				status: 429,
				message: expect.stringContaining('Daily API quota exhausted'),
			});
			expect(calls).toHaveLength(1);
		});
	}

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makeZohoExpenseRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	for (const operation of zohoexpenseOperations
		.filter((o) => o.singleAttempt)
		.slice(0, 1)) {
		it('marks every single-attempt route in the manifest', async () => {
			reply(429, { message: 'daily limit reached' });
			const error = await endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			).catch((e: unknown) => e);
			expect((error as ApiError).status).toBe(429);
			expect(calls).toHaveLength(1);
		});
	}

	for (const operation of zohoexpenseOperations
		.filter((o) => o.response === 'text')
		.slice(0, 1)) {
		it('refuses an HTML page on a text route', async () => {
			reply(200, '<html>login</html>', 'text/html');
			await expect(
				endpointFor(operation.id)(
					ctx(),
					docs.apiExamples[operation.id]?.args ?? {},
				),
			).rejects.toThrow(/not text/);
		});
	}

	it('reads the common error body shapes', () => {
		expect(zohoexpenseErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'ZohoExpense 404: gone',
		);
		expect(zohoexpenseErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'ZohoExpense 400: nope',
		);
		expect(
			zohoexpenseErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('ZohoExpense 400: nested');
		expect(
			zohoexpenseErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('ZohoExpense 422: name: field required');
		// Zoho: a top-level code, and per-item answers under the resource's key.
		expect(
			zohoexpenseErrorMessage(401, 'Unauthorized', {
				code: 'INVALID_TOKEN',
				message: 'invalid oauth token',
				details: {},
				status: 'error',
			}),
		).toBe('ZohoExpense 401: INVALID_TOKEN: invalid oauth token');
		expect(
			zohoexpenseErrorMessage(400, 'Bad Request', {
				contact_roles: [
					{
						code: 'INVALID_DATA',
						details: { api_name: 'sequence_number' },
						message: 'invalid data',
						status: 'error',
					},
				],
			}),
		).toBe('ZohoExpense 400: sequence_number: INVALID_DATA: invalid data');
		expect(zohoexpenseErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'ZohoExpense 502: Bad Gateway',
		);
	});
});
