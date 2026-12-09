import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	SMARTSHEET_API_BASE,
	smartsheetErrorMessage,
	withoutRequestData,
} from './client';
import { smartsheetEndpointsNested } from './endpoints/catalog';
import {
	smartsheetDefinitions,
	smartsheetOperations,
} from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { SmartsheetContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or the uploaded bytes.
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

const KEY = 'fixture-token';

function ctx(options: Record<string, string> = {}): SmartsheetContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SmartsheetContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: SmartsheetContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = smartsheetEndpointsNested;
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
		current = smartsheetDefinitions[current.$ref];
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
	it.each(smartsheetOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'text') {
				reply(200, '# profile', 'text/markdown');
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
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(SMARTSHEET_API_BASE);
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
		for (const o of smartsheetOperations) {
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
		expect(found).toBeDefined();
		if (!found) throw new Error('no free-text path field');
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('uses the default tenant region option, else the region stored on the account', async () => {
		expect(await baseUrlOf({ key: KEY, options: {} })).toBe(
			SMARTSHEET_API_BASE,
		);
		expect(await baseUrlOf({ key: KEY, options: { region: 'eu' } })).toBe(
			'https://api.smartsheet.eu/2.0',
		);
		// Another tenant never takes the plugin option: its stored region wins.
		expect(
			await baseUrlOf({
				key: KEY,
				tenantId: 'acme',
				options: { region: 'eu' },
				keys: { get_region: () => Promise.resolve('au') },
			}),
		).toBe('https://api.smartsheet.au/2.0');
		expect(
			await baseUrlOf({
				key: KEY,
				tenantId: 'acme',
				options: { region: 'eu' },
			}),
		).toBe(SMARTSHEET_API_BASE);
		await expect(
			baseUrlOf({ key: KEY, options: { region: 'attacker.example' } }),
		).rejects.toThrow('us, eu or au');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = smartsheetOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		expect(operation).toBeDefined();
		if (!operation) throw new Error('no operation of this kind');
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses an object route that answers a list', async () => {
		const operation = smartsheetOperations.find(
			(o) => o.response === 'json' && resolveSchema(o.output).type === 'object',
		);
		expect(operation).toBeDefined();
		if (!operation) throw new Error('no operation of this kind');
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
		const operation = smartsheetOperations.find((o) => o.request === 'json');
		expect(operation).toBeDefined();
		if (!operation) throw new Error('no operation of this kind');
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Smartsheet 400: bad thing');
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
				url: `${SMARTSHEET_API_BASE}/records/rec-4242`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content notes from the Q3 planning call for rec-4242 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('notes from the Q3');
		expect(text).not.toContain('rec-4242');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${SMARTSHEET_API_BASE}/records/{id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs the uploaded file name and map keys the caller chose', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/sheets/{sheetId}/attachments',
				path: { sheetId: '4583173393803140' },
				body: new Uint8Array([1]),
				query: { note: 'quarterly plan' },
			},
			{
				url: `${SMARTSHEET_API_BASE}/sheets/4583173393803140/attachments`,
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
		const clean = withoutRequestData(error, KEY, SMARTSHEET_API_BASE, [
			'alice@example.test.pdf',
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

	it('reads the common error body shapes', () => {
		expect(smartsheetErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Smartsheet 404: gone',
		);
		expect(smartsheetErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Smartsheet 400: nope',
		);
		expect(
			smartsheetErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Smartsheet 400: nested');
		expect(
			smartsheetErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Smartsheet 422: name: field required');
		expect(smartsheetErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Smartsheet 502: Bad Gateway',
		);
	});
});

describe('error scrubbing (shared runtime fix, X64)', () => {
	function forbidden(body: unknown, status = 403) {
		return new ApiError(
			{ method: 'GET', url: '/x' },
			{
				url: `${SMARTSHEET_API_BASE}/x`,
				ok: false,
				status,
				statusText: 'Error',
				body,
			},
			'x',
		);
	}

	it('replaces email addresses it never sent with [email], and numbers masked keys in order', () => {
		const fields: Record<string, string> = {
			'sam.k@acme.test': 'owner',
			'ops@acme.test': 'admin',
			plain: 'kept',
		};
		const clean = withoutRequestData(
			forbidden({
				message: 'Owned by sam.k@acme.test (ask ops@acme.test.)',
				fields,
			}),
			KEY,
			SMARTSHEET_API_BASE,
		);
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
		const clean = withoutRequestData(
			forbidden({
				message:
					'email=sam.k@acme.test! (ops@acme.test). Not x@y or z@@, but a@b.test.',
			}),
			KEY,
			SMARTSHEET_API_BASE,
		);
		expect(clean.message).toContain(
			'email=[email]! ([email]). Not x@y or z@@, but [email].',
		);
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});

	it('scans long text with many @ signs in one pass', () => {
		const noise = `${'a'.repeat(50_000)}${'@'.repeat(50_000)}${'b.'.repeat(50_000)}`;
		const clean = withoutRequestData(
			forbidden({ message: `${noise} sam@acme.test` }, 400),
			KEY,
			SMARTSHEET_API_BASE,
		);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('sam@acme.test');
	});

	it('masks thousands of keys that hold a sent value without rescanning the body', () => {
		const fields: Record<string, number> = {};
		for (let i = 0; i < 20_000; i += 1) fields[`k${i}-${KEY}`] = i;
		const clean = withoutRequestData(
			forbidden({ fields }, 400),
			KEY,
			SMARTSHEET_API_BASE,
		);
		const masked = (clean.body as { fields: Record<string, number> }).fields;
		expect(Object.keys(masked)).toHaveLength(20_000);
		expect(masked['[REDACTED]#19999']).toBe(19_999);
		expect(JSON.stringify(masked)).not.toContain(KEY);
	});
});

describe('email scrubbing edge cases (CodeRabbit 12-09)', () => {
	function failed(message: string) {
		return new ApiError(
			{ method: 'GET', url: '/x' },
			{
				url: `${SMARTSHEET_API_BASE}/x`,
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
			SMARTSHEET_API_BASE,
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
			SMARTSHEET_API_BASE,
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
			SMARTSHEET_API_BASE,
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
			SMARTSHEET_API_BASE,
		);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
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
