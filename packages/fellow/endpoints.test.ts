import { ApiError } from 'corsair/http';
import { baseUrlOf, fellowErrorMessage, withoutRequestData } from './client';
import { fellowEndpointsNested } from './endpoints/catalog';
import { fellowDefinitions, fellowOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { withoutMediaUrls } from './endpoints/operations';
import type { FellowContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or nothing.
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

const KEY = 'test-fellow-api-key';
const SUBDOMAIN = 'corsair-test';
const FELLOW_API_BASE = `https://${SUBDOMAIN}.fellow.app/api/v1`;

function ctx(options: Record<string, string> = {}): FellowContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_subdomain: () => Promise.resolve(SUBDOMAIN),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as FellowContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: FellowContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = fellowEndpointsNested;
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
		current = fellowDefinitions[current.$ref];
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
	it.each(fellowOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			// Every Fellow route answers JSON; an object is enough for the route check.
			expect(operation.response).toBe('json');
			reply(200, output.type === 'array' ? [] : {});
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args).catch(() => undefined);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(FELLOW_API_BASE);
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
			expect(calls[0]?.headers['x-api-key']).toBe(`${KEY}`);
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
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				const wire =
					(properties[name]?.['x-corsair-name'] as string | undefined) ?? name;
				expect([wire, url.searchParams.getAll(wire)]).toEqual([
					wire,
					[String(value)],
				]);
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// A GET whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of fellowOperations) {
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
		if (!found) throw new Error('no GET route with a free-text path value');
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('uses the stored subdomain, the subdomain option only for the default tenant', async () => {
		const stored = { get_subdomain: () => Promise.resolve('acme') };
		expect(await baseUrlOf({ key: KEY, options: {}, keys: stored })).toBe(
			'https://acme.fellow.app/api/v1',
		);
		expect(
			await baseUrlOf({
				key: KEY,
				options: { subdomain: 'https://acme.fellow.app/notes' },
			}),
		).toBe('https://acme.fellow.app/api/v1');
		expect(
			await baseUrlOf({ key: KEY, options: { subdomain: 'ACME.fellow.app' } }),
		).toBe('https://acme.fellow.app/api/v1');
		// Another tenant never falls back to the plugin-level option.
		await expect(
			baseUrlOf({
				key: KEY,
				tenantId: 'other',
				options: { subdomain: 'acme' },
				keys: { get_subdomain: () => Promise.resolve(null) },
			}),
		).rejects.toThrow('Fellow workspace subdomain');
		// The default tenant's option can't point a stored key at another workspace.
		await expect(
			baseUrlOf({ key: KEY, options: { subdomain: 'other' }, keys: stored }),
		).rejects.toThrow('different workspace');
		// The key goes in a header: only Fellow's own hosts.
		for (const subdomain of [
			'attacker.test',
			'acme.fellow.app.attacker.test',
			'http://acme.fellow.app',
			'ac me',
			'-acme',
		]) {
			await expect(
				baseUrlOf({ key: KEY, options: { subdomain } }),
			).rejects.toThrow('Fellow workspace subdomain');
		}
	});

	it('rejects bad input before sending anything', async () => {
		const operation = fellowOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		if (!operation) throw new Error('no operation with a required input');
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses an HTML page in place of JSON', async () => {
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(endpointFor('me.get')(ctx(), {})).rejects.toThrow(
			/HTML page, not JSON/,
		);
	});

	it('drops pre-signed media links from recording answers', () => {
		const one = { recording: { id: 'r1', media_url: 'https://signed.test/x' } };
		expect(withoutMediaUrls('recordings.get', one)).toEqual({
			recording: { id: 'r1' },
		});
		const page = {
			recordings: {
				page_info: { cursor: null, page_size: 20 },
				data: [{ id: 'r1', media_url: 'https://signed.test/x' }, { id: 'r2' }],
			},
		};
		expect(withoutMediaUrls('recordings.list', page)).toEqual({
			recordings: {
				page_info: { cursor: null, page_size: 20 },
				data: [{ id: 'r1' }, { id: 'r2' }],
			},
		});
	});

	it('leaves a malformed recording as sent, so the schema refuses it', async () => {
		expect(withoutMediaUrls('recordings.get', { recording: [] })).toEqual({
			recording: [],
		});
		expect(
			withoutMediaUrls('recordings.list', {
				recordings: { page_info: { cursor: null }, data: [[]] },
			}),
		).toEqual({ recordings: { page_info: { cursor: null }, data: [[]] } });
		reply(200, { recording: [] });
		await expect(
			endpointFor('recordings.get')(
				ctx(),
				docs.apiExamples['recordings.get']?.args ?? {},
			),
		).rejects.toThrow(/did not match its documented schema/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = fellowOperations.find(
			(o) => o.response === 'json' && resolveSchema(o.output).type === 'object',
		);
		if (!operation) throw new Error('no route for this check');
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
	it('uses the standard text for the status, never the reason phrase sent', () => {
		const error = new ApiError(
			{ method: 'GET', url: '/notes' },
			{
				url: 'https://corsair-test.fellow.app/api/v1/notes',
				ok: false,
				status: 404,
				statusText: 'No note for jane@acme.test',
				body: {},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		expect(clean.message).toBe('Fellow 404: Not Found');
		expect(clean.statusText).toBe('Not Found');
		expect(`${clean.message} ${clean.statusText}`).not.toContain('jane');
	});

	it('formats only string and number locations, and keeps the error when one is odd', () => {
		const odd = { toString: 5 };
		expect(
			fellowErrorMessage(422, 'x', {
				detail: [{ loc: ['body', odd], msg: 'bad value' }],
			}),
		).toBe('Fellow 422: [REDACTED]: bad value');
		expect(
			fellowErrorMessage(422, 'x', {
				detail: [{ loc: ['body', 'items', 0], msg: 'bad value' }],
			}),
		).toBe('Fellow 422: items.0: bad value');
		const error = new ApiError(
			{ method: 'POST', url: '/notes' },
			{
				url: 'https://corsair-test.fellow.app/api/v1/notes',
				ok: false,
				status: 503,
				statusText: 'Service Unavailable',
				body: { errors: [{ path: [odd], message: 'try later' }] },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		expect(clean).toBeInstanceOf(ApiError);
		expect(clean.status).toBe(503);
		expect(clean.message).toBe('Fellow 503: [REDACTED]: try later');
	});

	it('keeps the status and reason and drops the request data', async () => {
		const operation = fellowOperations.find((o) => o.request === 'json');
		if (!operation) throw new Error('no route for this check');
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Fellow 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/records/{id}',
				path: { id: 'rec-4242' },
				body: { content: 'notes from the Q3 planning call' },
			},
			{
				url: `${FELLOW_API_BASE}/records/rec-4242`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content notes from the Q3 planning call for rec-4242 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, FELLOW_API_BASE);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('notes from the Q3');
		expect(text).not.toContain('rec-4242');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${FELLOW_API_BASE}/records/{id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs map keys the caller chose', () => {
		const error = new ApiError(
			{ method: 'POST', url: '/notes', body: { title: 'quarterly plan' } },
			{
				url: `${FELLOW_API_BASE}/notes`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: { message: 'key bob@example.test unknown; quarterly plan' },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, FELLOW_API_BASE, [
			'bob@example.test',
		]);
		expect(clean.message).not.toContain('bob@example.test');
		expect(clean.message).not.toContain('quarterly plan');
	});

	it('replaces email addresses it never sent with [email], and numbers masked keys in order', () => {
		const fields: Record<string, string> = {
			'sam.k@acme.test': 'owner',
			'ops@acme.test': 'admin',
			plain: 'kept',
		};
		const error = new ApiError(
			{ method: 'GET', url: '/forms' },
			{
				url: `${FELLOW_API_BASE}/forms`,
				ok: false,
				status: 403,
				statusText: 'Forbidden',
				body: {
					detail: 'Owned by sam.k@acme.test (ask ops@acme.test.)',
					fields,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, FELLOW_API_BASE);
		expect(clean.message).toContain('Owned by [email] (ask [email].)');
		expect(`${clean.message} ${JSON.stringify(clean.body)}`).not.toContain(
			'acme.test',
		);
		expect((clean.body as { fields: unknown }).fields).toEqual({
			'[REDACTED]#0': 'owner',
			'[REDACTED]#1': 'admin',
			plain: 'kept',
		});
	});

	it('redacts an address next to punctuation or after a key= prefix, and keeps the punctuation', () => {
		const error = new ApiError(
			{ method: 'GET', url: '/forms' },
			{
				url: `${FELLOW_API_BASE}/forms`,
				ok: false,
				status: 403,
				statusText: 'Forbidden',
				body: {
					detail:
						'email=sam.k@acme.test! (ops@acme.test). Not x@y or z@@, but a@b.test.',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, FELLOW_API_BASE);
		expect(clean.message).toContain(
			'email=[email]! ([email]). Not x@y or z@@, but [email].',
		);
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});

	it('scans long text with many @ signs in one pass', () => {
		const noise = `${'a'.repeat(50_000)}${'@'.repeat(50_000)}${'b.'.repeat(50_000)}`;
		const error = new ApiError(
			{ method: 'GET', url: '/forms' },
			{
				url: `${FELLOW_API_BASE}/forms`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { detail: `${noise} sam@acme.test` },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, FELLOW_API_BASE);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('sam@acme.test');
	});

	it('masks thousands of keys that hold a sent value without rescanning the body', () => {
		const fields: Record<string, number> = {};
		for (let i = 0; i < 20_000; i += 1) fields[`k${i}-${KEY}`] = i;
		const error = new ApiError(
			{ method: 'GET', url: '/forms' },
			{
				url: `${FELLOW_API_BASE}/forms`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { fields },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, FELLOW_API_BASE);
		const masked = (clean.body as { fields: Record<string, number> }).fields;
		expect(Object.keys(masked)).toHaveLength(20_000);
		expect(masked['[REDACTED]#19999']).toBe(19_999);
		expect(JSON.stringify(masked)).not.toContain(KEY);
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

	it('reads the common error body shapes', () => {
		expect(fellowErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Fellow 404: gone',
		);
		expect(fellowErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Fellow 400: nope',
		);
		expect(
			fellowErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Fellow 400: nested');
		expect(
			fellowErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Fellow 422: name: field required');
		// Fellow's validation errors: a message plus `{ location, message }` entries.
		expect(
			fellowErrorMessage(422, 'Unprocessable', {
				message: 'Request could not be completed due to validation errors.',
				errors: [{ location: 'url', message: 'Field required' }],
			}),
		).toBe(
			'Fellow 422: Request could not be completed due to validation errors. (url: Field required)',
		);
		expect(fellowErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Fellow 502: Bad Gateway',
		);
	});
});

describe('map keys (CodeRabbit 12-09)', () => {
	it('collects the keys of a very wide map without spreading them as arguments', () => {
		const schema = {
			type: 'object',
			properties: {
				metadata: {
					type: 'object',
					additionalProperties: {
						type: 'object',
						additionalProperties: { type: 'string' },
					},
				},
			},
		};
		const inner: Record<string, string> = {};
		for (let i = 0; i < 200_000; i += 1) inner[`k${i}`] = 'v';
		const keys = customerMapKeys(schema, { metadata: { outer: inner } });
		expect(keys).toHaveLength(200_001);
		expect(keys[0]).toBe('outer');
		expect(keys[200_000]).toBe('k199999');
	});
});

describe('email scrubbing edge cases (CodeRabbit 12-09)', () => {
	function failed(message: string) {
		return new ApiError(
			{ method: 'GET', url: '/x' },
			{
				url: `${FELLOW_API_BASE}/x`,
				ok: false,
				status: 400,
				statusText: 'Error',
				body: { message },
			},
			'x',
		);
	}

	it('redacts a local part with !, a quoted local part, and an address before consecutive dots', () => {
		const clean = withoutRequestData(
			failed(
				'Contact sam!@acme.test, "sam smith"@acme.test or ops@acme.test...already exists. Not x@y, but a.b@c.test.',
			),
			KEY,
			FELLOW_API_BASE,
		);
		const text = JSON.stringify(clean.body);
		expect(text).toContain(
			'Contact [email], [email] or [email]...already exists. Not x@y, but [email].',
		);
		expect(`${clean.message} ${text}`).not.toContain('acme.test');
		expect(`${clean.message} ${text}`).not.toContain('sam');
	});

	it('scans long text with many quotes and @ signs in one pass', () => {
		const noise = `${'"x'.repeat(40_000)}${'"@'.repeat(40_000)}${'a.'.repeat(40_000)}`;
		const clean = withoutRequestData(
			failed(`${noise} "sam"@acme.test`),
			KEY,
			FELLOW_API_BASE,
		);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});

	it('skips escaped quotes and keeps an apostrophe inside a local part, not one around the address', () => {
		const clean = withoutRequestData(
			failed(
				'Contact "sam\\"smith"@acme.test, owned by "Alice \\"Jones"@acme.test or samantha.o\'connor@acme.test; \'ops@acme.test\' and key=\'ops@acme.test\' stay quoted.',
			),
			KEY,
			FELLOW_API_BASE,
		);
		const text = JSON.stringify(clean.body);
		expect(clean.body).toEqual({
			message:
				"Contact [email], owned by [email] or [email]; '[email]' and key='[email]' stay quoted.",
		});
		expect(`${clean.message} ${text}`).not.toContain('acme.test');
		for (const part of ['sam', 'Alice', 'Jones', 'samantha', 'connor']) {
			expect(`${clean.message} ${text}`).not.toContain(part);
		}
	});

	it('scans long text with many backslashes and quotes in one pass', () => {
		const noise = `${'\\"'.repeat(40_000)}${'\\\\"@'.repeat(20_000)}${"a'".repeat(40_000)}`;
		const clean = withoutRequestData(
			failed(`${noise} "sam"@acme.test`),
			KEY,
			FELLOW_API_BASE,
		);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});
});
