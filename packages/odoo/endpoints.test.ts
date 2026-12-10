import { ApiError } from 'corsair/http';
import { odooErrorMessage, targetOf, withoutRequestData } from './client';
import { odooEndpointsNested } from './endpoints/catalog';
import { odooDefinitions, odooOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import type { OdooContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is the JSON string fetch received.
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
			typeof body === 'string' && contentType !== 'application/json'
				? body
				: JSON.stringify(body);
		return new Response(payload, {
			status,
			headers: { 'content-type': contentType },
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'test-odoo-api-key';
const BASE = 'https://corsair-test.odoo.com';
const DATABASE = 'corsair-test';

function ctx(options: Record<string, string> = {}): OdooContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		tenantId: 'acme',
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_url: () => Promise.resolve(BASE),
			get_database: () => Promise.resolve(DATABASE),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as OdooContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: OdooContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = odooEndpointsNested;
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
		current = odooDefinitions[current.$ref];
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
	it.each(odooOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			reply(
				200,
				output.type === 'array'
					? []
					: output.type === 'integer'
						? 1
						: output.type === 'boolean'
							? true
							: output.type === 'object'
								? {}
								: null,
			);
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(BASE);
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
			expect(calls[0]?.headers['authorization']).toBe(`bearer ${KEY}`);
			expect(calls[0]?.headers['x-odoo-database']).toBe(DATABASE);
			expect(calls[0]?.headers['content-type']).toBe('application/json');
			expect(url.search).toBe('');
			const body = JSON.parse(String(calls[0]?.body));
			for (const [name, value] of Object.entries(args)) {
				const where = properties[name]?.['x-corsair-in'] ?? 'body';
				if (where === 'body') {
					// Every body field of the example goes out as sent.
					expect([name, body[name]]).toEqual([name, value]);
				} else {
					expect(body).not.toHaveProperty(name);
				}
			}
		},
	);
});

describe('requests', () => {
	it('uses the stored address and database, the options only for the default tenant', async () => {
		const stored = {
			get_url: () => Promise.resolve('acme.odoo.com'),
			get_database: () => Promise.resolve(null),
		};
		expect(await targetOf({ key: KEY, options: {}, keys: stored })).toEqual({
			origin: 'https://acme.odoo.com',
			database: undefined,
		});
		// A link copied from the browser keeps only the scheme and host.
		expect(
			await targetOf({
				key: KEY,
				options: {
					url: 'https://erp.example.com:8443/odoo/contacts?debug=1',
					database: 'erp_prod',
				},
			}),
		).toEqual({ origin: 'https://erp.example.com:8443', database: 'erp_prod' });
		// Another tenant never falls back to the plugin-level options.
		await expect(
			targetOf({
				key: KEY,
				tenantId: 'other',
				options: { url: 'https://acme.odoo.com' },
				keys: { get_url: () => Promise.resolve(null) },
			}),
		).rejects.toThrow('Odoo address');
		// A stored value that disagrees with an option is refused, not guessed.
		await expect(
			targetOf({
				key: KEY,
				options: { url: 'https://other.odoo.com' },
				keys: stored,
			}),
		).rejects.toThrow('different server');
	});

	it('sends the key only over https (plain http only to localhost)', async () => {
		for (const url of [
			'http://acme.odoo.com',
			'file:///etc/passwd',
			'ftp://acme.odoo.com',
			'https://admin:secret@acme.odoo.com',
		]) {
			await expect(targetOf({ key: KEY, options: { url } })).rejects.toThrow(
				/Odoo address/,
			);
		}
		expect(
			await targetOf({ key: KEY, options: { url: 'http://localhost:8069/' } }),
		).toEqual({ origin: 'http://localhost:8069', database: undefined });
	});

	it('refuses a database name Odoo would not accept', async () => {
		await expect(
			targetOf({
				key: KEY,
				options: { url: BASE, database: 'prod\r\nX-Evil: 1' },
			}),
		).rejects.toThrow('database name');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = odooOperations.find(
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
	it('refuses an HTML page (a login or proxy page) as an answer', async () => {
		reply(200, '<!DOCTYPE html><html>Odoo login</html>', 'text/html');
		await expect(
			endpointFor('contacts.count')(ctx(), { domain: [] }),
		).rejects.toThrow(/HTML page/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = odooOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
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
	it('keeps the status and reason and drops the request data', async () => {
		const operation = odooOperations.find((o) => o.request === 'json');
		if (!operation) throw new Error('no route for this check');
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Odoo 400: bad thing');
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
				url: `${BASE}/records/rec-4242`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content notes from the Q3 planning call for rec-4242 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BASE);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('notes from the Q3');
		expect(text).not.toContain('rec-4242');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${BASE}/records/{id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs map keys the caller chose unless they are field names', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/json/2/res.partner/write',
				body: { ids: [7], vals: { comment: 'quarterly plan' } },
			},
			{
				url: `${BASE}/json/2/res.partner/write`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable Content',
				body: {
					name: 'odoo.exceptions.ValidationError',
					message: 'comment: quarterly plan rejected; key Bob Smith unknown',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BASE, [
			'comment',
			'Bob Smith',
		]);
		expect(clean.message).toBe(
			'Odoo 422 ValidationError: comment: [REDACTED] rejected; key [REDACTED] unknown',
		);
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

	it('keeps field names, operators and the model, and scrubs the values compared', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/json/2/{model}/search_read',
				path: { model: 'res.partner' },
				body: {
					domain: [
						'|',
						['email', '=ilike', 'dana@example.test'],
						['name', 'ilike', 'Dana'],
					],
					fields: ['emial'],
					order: 'name asc',
				},
			},
			{
				url: `${BASE}/json/2/res.partner/search_read`,
				ok: false,
				status: 500,
				statusText: 'Internal Server Error',
				body: {
					name: 'builtins.ValueError',
					message:
						"Invalid field 'emial' on model 'res.partner' (email =ilike dana@example.test, name ilike Dana)",
					arguments: ['dana@example.test'],
					context: { uid: 2, lang: 'en_US' },
					debug: 'Traceback ... dana@example.test',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BASE, ['email', 'lang']);
		expect(clean.message).toBe(
			"Odoo 500 ValueError: Invalid field 'emial' on model 'res.partner' (email =ilike [REDACTED], name ilike [REDACTED])",
		);
		expect(clean.body).toEqual({
			name: 'builtins.ValueError',
			message: expect.any(String),
		});
		expect(clean.url).toBe(`${BASE}/json/2/{model}/search_read`);
	});

	it('reads the Odoo error body', () => {
		expect(
			odooErrorMessage(404, 'Not Found', {
				name: 'odoo.exceptions.MissingError',
				message: 'Record does not exist or has been deleted.',
			}),
		).toBe('Odoo 404 MissingError: Record does not exist or has been deleted.');
		expect(odooErrorMessage(400, 'Bad Request', { message: 'nope' })).toBe(
			'Odoo 400: nope',
		);
		expect(odooErrorMessage(400, 'Bad Request', 'plain reason')).toBe(
			'Odoo 400: plain reason',
		);
		expect(odooErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Odoo 502: Bad Gateway',
		);
	});
});

describe('error scrubbing (shared runtime fix, X64)', () => {
	function forbidden(body: unknown, status = 403) {
		return new ApiError(
			{ method: 'GET', url: '/x' },
			{
				url: `${BASE}/x`,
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
			BASE,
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
			BASE,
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
			BASE,
		);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('sam@acme.test');
	});

	it('masks thousands of keys that hold a sent value without rescanning the body', () => {
		const fields: Record<string, number> = {};
		for (let i = 0; i < 20_000; i += 1) fields[`k${i}-${KEY}`] = i;
		const clean = withoutRequestData(forbidden({ fields }, 400), KEY, BASE);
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
				url: `${BASE}/x`,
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
			BASE,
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
			BASE,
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
			BASE,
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
			BASE,
		);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});
});
