import { ApiError } from 'corsair/http';
import { cloudflareErrorMessage, withoutRequestData } from './client';
import { cloudflareEndpointsNested } from './endpoints/catalog';
import { cloudflareFullManifest } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { CloudflareContext } from './index';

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

const KEY = 'cf_test_token_value';
/** The connected account's stored id. */
const ACCOUNT = '023e105f4ecef8ad9ca31a8372d0c353';
const manifest = cloudflareFullManifest();
const cloudflareOperations = manifest.operations;
const cloudflareDefinitions = manifest.definitions;
/** The plugin options every case runs with (the site the key belongs to). */
const OPTIONS = {};
/** Where those options send calls. */
const BASE = 'https://api.cloudflare.com/client/v4';

function ctx(options: Record<string, string> = OPTIONS): CloudflareContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_account_id: () => Promise.resolve(ACCOUNT),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as CloudflareContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: CloudflareContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = cloudflareEndpointsNested;
	for (const part of id.split('.')) {
		node = (node as Record<string, unknown>)[part];
	}
	if (typeof node !== 'function') throw new Error(`no endpoint ${id}`);
	return node as AnyEndpoint;
}

// `unknown` because the schema is raw JSON Schema from the manifest.
function resolveSchema(schema: unknown): Record<string, unknown> {
	let current = schema as Record<string, unknown> | undefined;
	for (let i = 0; i < 10; i++) {
		if (typeof current?.$ref === 'string') {
			current = cloudflareDefinitions[current.$ref];
		} else if (Array.isArray(current?.allOf) && current.allOf.length === 1) {
			current = current.allOf[0] as Record<string, unknown>;
		} else break;
	}
	return current ?? {};
}

/** A value the documented schema accepts, shallow: what the mock answers with. */
// `unknown` because the answer is any JSON value.
function sampleFor(schema: unknown): unknown {
	const documented = resolveSchema(schema);
	const union = documented.anyOf ?? documented.oneOf;
	const resolved = Array.isArray(union)
		? resolveSchema(union.find((m) => resolveSchema(m).type !== 'null'))
		: documented;
	const type = Array.isArray(resolved.type)
		? resolved.type.find((t) => t !== 'null')
		: resolved.type;
	if (type === 'array') return [];
	if (type === 'string') return 'ok';
	if (type === 'integer' || type === 'number') return 1;
	if (type === 'boolean') return true;
	return {};
}

/** Cloudflare's envelope around a result, as the API sends it. */
// `unknown` because the result is any JSON value.
function envelope(result: unknown, resultInfo?: unknown) {
	return {
		success: true,
		errors: [],
		messages: [],
		result,
		...(resultInfo === undefined ? {} : { result_info: resultInfo }),
	};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(cloudflareOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			// What Cloudflare sends back, and what the endpoint should return.
			// `unknown` because each answer is the operation's own JSON.
			let expected: unknown;
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'text') {
				const type =
					operation.textTypes?.find((t) => !t.includes('html')) ?? 'text/plain';
				reply(200, 'line one', type);
			} else if (operation.response === 'empty') {
				reply(204, undefined);
				// A route whose answer is in headers also returns them (null when absent).
				expected = operation.responseHeaders
					? {
							success: true,
							...Object.fromEntries(
								Object.values(operation.responseHeaders).map((f) => [f, null]),
							),
						}
					: { success: true };
			} else if (operation.envelope === 'paged') {
				const documented = resolveSchema(operation.output);
				const shape = Array.isArray(documented.anyOf)
					? resolveSchema(documented.anyOf[0])
					: documented;
				const properties = (shape.properties ?? {}) as Record<string, unknown>;
				const result = sampleFor(properties.result);
				reply(200, envelope(result, {}));
				expected = { result, result_info: {} };
			} else if (operation.envelope === 'success') {
				reply(200, envelope(null));
				expected = { success: true };
			} else if (operation.envelope === 'result') {
				const result = sampleFor(operation.output);
				reply(200, envelope(result));
				expected = result;
			} else {
				expected = sampleFor(operation.output);
				reply(200, expected);
			}
			const args = docs.apiExamples[id]?.args ?? {};
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			if (expected !== undefined) expect(result).toEqual(expected);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(
				operation.host
					? `https://${operation.host.replace('{stream_id}', String(args.stream_id))}`
					: BASE,
			);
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
			const values: Record<string, unknown> = {
				// The examples leave account_id out: the connected account fills it.
				account_id: ACCOUNT,
				account_or_zone: args.zone_id ? 'zones' : 'accounts',
				account_or_zone_id: args.zone_id ?? args.account_id ?? ACCOUNT,
				...args,
			};
			const route = operation.path.replace(/\{([^}]+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(values[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers.authorization).toBe(
				`Bearer ${operation.authField ? String(args[operation.authField]) : KEY}`,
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
				const sent = calls[0]?.body;
				expect(
					sent === undefined ? undefined : JSON.parse(String(sent)),
				).toEqual(args[operation.bodyField]);
			}
			if (operation.request === 'text') {
				expect(calls[0]?.body).toBeInstanceOf(Blob);
				await expect((calls[0]?.body as Blob).text()).resolves.toBe(
					String(args.body),
				);
				expect(calls[0]?.headers['content-type']).toBe(operation.bodyMediaType);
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
		for (const o of cloudflareOperations) {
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
		if (!found) return;
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = cloudflareOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		if (!operation) return;
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = cloudflareOperations.find(
			(o) => o.response === 'json' && o.emptyOk,
		);
		if (!operation) return;
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = cloudflareOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				o.envelope === 'result' &&
				resolveSchema(o.output).type === 'object',
		);
		if (!operation) return;
		reply(200, envelope([1, 2]));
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
		const operation = cloudflareOperations.find((o) => o.request === 'json');
		if (!operation) return;
		reply(400, {
			success: false,
			errors: [{ code: 1004, message: 'bad thing' }],
			messages: [],
			input: 'echoed secret',
		});
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Cloudflare 400: [1004] bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/things/{id}',
				path: { id: 'thing-42' },
				body: { content: 'my private memory about Ada' },
			},
			{
				url: `${BASE}/things/thing-42`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content my private memory about Ada for thing-42 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BASE);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('my private memory');
		expect(text).not.toContain('thing-42');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${BASE}/things/{id}`);
		expect(clean.status).toBe(422);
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
				url: `${BASE}/upload`,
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
		const clean = withoutRequestData(error, KEY, BASE, ['bob@example.test']);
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

	it('refuses an HTML page on a text route', async () => {
		const operation = cloudflareOperations.find(
			(o) =>
				o.response === 'text' &&
				!(o.textTypes ?? []).some((t) => t.includes('html')),
		);
		if (!operation) return;
		reply(200, '<html>login</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not text/);
	});

	it('reads the common error body shapes', () => {
		expect(cloudflareErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Cloudflare 404: gone',
		);
		expect(cloudflareErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Cloudflare 400: nope',
		);
		expect(
			cloudflareErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Cloudflare 400: nested');
		expect(
			cloudflareErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Cloudflare 422: name: field required');
		expect(cloudflareErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Cloudflare 502: Bad Gateway',
		);
	});
});
