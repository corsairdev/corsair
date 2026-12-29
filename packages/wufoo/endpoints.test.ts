import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	WUFOO_RATE_LIMIT_CONFIG,
	withoutRequestData,
	wufooErrorMessage,
} from './client';
import { wufooEndpointsNested } from './endpoints/catalog';
import { wufooDefinitions, wufooOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import type { WufooEntry } from './endpoints/operation-types';
import {
	entryForm,
	filterQuery,
	refusedSubmission,
	savedSubmission,
	withoutApiKeys,
} from './endpoints/operations';
import type { WufooContext } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a form-encoded string or nothing.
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
			body === undefined
				? null
				: typeof body === 'string'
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

const KEY = 'test-wufoo-api-key';
const SUBDOMAIN = 'fishbowl';
const WUFOO_API_BASE = `https://${SUBDOMAIN}.wufoo.com/api/v3`;
const BASIC = `Basic ${Buffer.from(`${KEY}:footastic`).toString('base64')}`;

function ctx(options: Record<string, string> = {}): WufooContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_subdomain: () => Promise.resolve(SUBDOMAIN),
			// webhooks.add sends the stored handshake key (X65).
			get_webhook_signature: () => Promise.resolve('secret123'),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as WufooContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: WufooContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = wufooEndpointsNested;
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
		current = wufooDefinitions[current.$ref];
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
	it.each(wufooOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			// Every Wufoo route answers JSON; an object is enough for the route check.
			expect(operation.response).toBe('json');
			reply(200, {});
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(ctx(), args).catch(() => undefined);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(WUFOO_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[wire])),
			);
			expect(url.host).toBe(base.host);
			expect(url.pathname).toBe(`${base.pathname}${route}`);
			expect(url.pathname.endsWith('.json')).toBe(true);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers.authorization).toBe(BASIC);
			if (operation.request === 'form') {
				expect(calls[0]?.headers['content-type']).toBe(
					'application/x-www-form-urlencoded',
				);
				const form = new URLSearchParams(String(calls[0]?.body));
				for (const [name, value] of Object.entries(args)) {
					if (properties[name]?.['x-corsair-in'] === 'path') {
						expect(form.has(name)).toBe(false);
					} else if (name === 'fields') {
						// entries.submit: one pair per API field id, as Wufoo reads them.
						for (const [field, inner] of Object.entries(
							value as Record<string, unknown>,
						)) {
							expect([field, form.get(field)]).toEqual([field, String(inner)]);
						}
					} else {
						expect([name, form.get(name)]).toEqual([name, String(value)]);
					}
				}
			} else {
				expect(calls[0]?.body).toBeUndefined();
			}
			// Every query field of the example reaches the URL.
			for (const [name, value] of Object.entries(args)) {
				if (properties[name]?.['x-corsair-in'] !== 'query') continue;
				if (name === 'filters') continue;
				expect([name, url.searchParams.getAll(name)]).toEqual([
					name,
					[String(value)],
				]);
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		reply(200, { Forms: [] });
		await endpointFor('forms.get')(ctx(), { identifier: 'a/../b c' }).catch(
			() => undefined,
		);
		expect(calls[0]?.url).toContain('/forms/a%2F..%2Fb%20c.json');
	});

	it('sends filters as Filter1, Filter2... with match, as the docs example', async () => {
		reply(200, { EntryCount: '3' });
		await endpointFor('entries.count')(ctx(), {
			identifier: 's1afea8b1vk0jf7',
			filters: [
				{ field: 'EntryId', operator: 'Is_greater_than', value: 1 },
				{ field: 'EntryId', operator: 'Is_less_than', value: 5 },
				{ field: 'Field4', operator: 'Is_not_NULL' },
			],
			match: 'AND',
		});
		const url = new URL(String(calls[0]?.url));
		expect(url.searchParams.get('Filter1')).toBe('EntryId Is_greater_than 1');
		expect(url.searchParams.get('Filter2')).toBe('EntryId Is_less_than 5');
		expect(url.searchParams.get('Filter3')).toBe('Field4 Is_not_NULL');
		expect(url.searchParams.get('match')).toBe('AND');
		expect(url.searchParams.has('filters')).toBe(false);
		expect(filterQuery(undefined)).toEqual({});
	});

	it('refuses a comparison filter without a value, keeps 0, and drops a value on Is_not_NULL', async () => {
		// null is refused by the schema already (a value is a string or number).
		for (const value of [undefined, '']) {
			await expect(
				endpointFor('entries.list')(ctx(), {
					identifier: 's1afea8b1vk0jf7',
					filters: [
						{ field: 'Field2', operator: 'Is_not_NULL' },
						{ field: 'Field1', operator: 'Is_equal_to', value },
					],
				} as never),
			).rejects.toThrow(
				'filters[1] needs a value for Is_equal_to (only Is_not_NULL takes none)',
			);
		}
		expect(calls).toHaveLength(0);
		expect(
			filterQuery([
				{ field: 'Field1', operator: 'Is_equal_to', value: 0 },
				{ field: 'Field2', operator: 'Is_not_NULL', value: 'x' },
			]),
		).toEqual({
			Filter1: 'Field1 Is_equal_to 0',
			Filter2: 'Field2 Is_not_NULL',
		});
	});

	it('refuses a filter operator or field id Wufoo does not have', async () => {
		reply(200, { Entries: [] });
		for (const filter of [
			{ field: 'EntryId', operator: 'Is_like', value: 1 },
			{ field: 'Entry Id&x=1', operator: 'Is_equal_to', value: 1 },
		]) {
			await expect(
				endpointFor('entries.list')(ctx(), {
					identifier: 's1afea8b1vk0jf7',
					filters: [filter],
				}),
			).rejects.toThrow(/Invalid input/);
		}
		expect(calls).toHaveLength(0);
	});

	it('sends `system` only as true: Wufoo adds the system fields for any value', async () => {
		reply(200, { Fields: [] });
		await expect(
			endpointFor('forms.listFields')(ctx(), {
				identifier: 's1afea8b1vk0jf7',
				system: false,
			}),
		).rejects.toThrow(/Invalid input/);
		await endpointFor('forms.listFields')(ctx(), {
			identifier: 's1afea8b1vk0jf7',
			system: true,
		});
		expect(new URL(String(calls[0]?.url)).searchParams.get('system')).toBe(
			'true',
		);
	});

	it('takes only API field ids as entries.submit keys, and at least one', () => {
		expect(
			entryForm('entries.submit', { Field1: 'Wufoo', Field106: 42 }).toString(),
		).toBe('Field1=Wufoo&Field106=42');
		for (const fields of [
			{},
			{ 'Field1&HandshakeKey': 'x' },
			{ EntryId: '5' },
			{ Field1: null },
		]) {
			expect(() => entryForm('entries.submit', fields)).toThrow(
				/Invalid input for wufoo entries.submit/,
			);
		}
	});

	it('uses the stored subdomain, the subdomain option only for the default tenant', async () => {
		const stored = { get_subdomain: () => Promise.resolve('acme') };
		expect(await baseUrlOf({ key: KEY, options: {}, keys: stored })).toBe(
			'https://acme.wufoo.com/api/v3',
		);
		expect(
			await baseUrlOf({
				key: KEY,
				options: { subdomain: 'https://acme.wufoo.com/forms' },
			}),
		).toBe('https://acme.wufoo.com/api/v3');
		expect(
			await baseUrlOf({ key: KEY, options: { subdomain: 'ACME.wufoo.com' } }),
		).toBe('https://acme.wufoo.com/api/v3');
		// Another tenant never falls back to the plugin-level option.
		await expect(
			baseUrlOf({
				key: KEY,
				tenantId: 'other',
				options: { subdomain: 'acme' },
				keys: { get_subdomain: () => Promise.resolve(null) },
			}),
		).rejects.toThrow('Wufoo account subdomain');
		// The default tenant's option can't point a stored key at another account.
		await expect(
			baseUrlOf({ key: KEY, options: { subdomain: 'other' }, keys: stored }),
		).rejects.toThrow('different account');
		// The key goes in a header: only Wufoo's own hosts.
		for (const subdomain of [
			'attacker.test',
			'acme.wufoo.com.attacker.test',
			'http://acme.wufoo.com',
			'ac me',
			'-acme',
		]) {
			await expect(
				baseUrlOf({ key: KEY, options: { subdomain } }),
			).rejects.toThrow('Wufoo account subdomain');
		}
	});

	it('rejects bad input before sending anything', async () => {
		reply(200, {});
		await expect(endpointFor('entries.submit')(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		await expect(
			endpointFor('webhooks.add')(ctx(), {
				identifier: 's1afea8b1vk0jf7',
				url: 'http://plain.test/hook',
			}),
		).rejects.toThrow(/Invalid input/);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses an HTML page in place of JSON', async () => {
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(endpointFor('forms.list')(ctx(), {})).rejects.toThrow(
			/HTML page, not JSON/,
		);
	});

	it('raises a refused submission with each field and its reason', async () => {
		// The docs' "failed" PostResponse (wufoo.github.io/docs, Failed Submissions).
		const refused = {
			Success: 0,
			ErrorText: 'Errors have been <b>highlighted</b> below.',
			FieldErrors: [
				{
					ID: 'Field105',
					ErrorText: 'This field is required. Please enter a value.',
				},
				{ ID: 'Field106', ErrorText: 'Please enter a numeric value.' },
			],
		};
		reply(200, refused);
		await expect(
			endpointFor('entries.submit')(ctx(), {
				identifier: 's1afea8b1vk0jf7',
				fields: { Field1: 'Wufoo', Field106: 'test' },
			}),
		).rejects.toThrow(
			'Wufoo entries.submit refused the entry: Errors have been highlighted below. (Field105: This field is required. Please enter a value.; Field106: Please enter a numeric value.)',
		);
		expect(
			refusedSubmission({ Success: 0, ErrorText: 'a <scr<b>ipt>x</b> b' }),
		).toBe('a iptx b');
		expect(
			refusedSubmission({ Success: 0, ErrorText: '<<<b>>>Bad <i>value</i>' }),
		).toBe('Bad value');
		expect(refusedSubmission({ Success: 1, EntryId: 5 })).toBeUndefined();
		expect(refusedSubmission({ Success: '0' })).toBe('the entry was refused');
	});

	it('types each Field## value of an entry', () => {
		const entry: WufooEntry = { EntryId: 1, Field1: 'Wufoo', Field2: 7 };
		expect([entry.Field1, entry.Field2, entry.Field3]).toEqual([
			'Wufoo',
			7,
			undefined,
		]);
	});

	it('reports an answer without Success: 1 as unconfirmed, apart from a refusal, and sends it once', async () => {
		for (const body of [{}, { Success: 2 }, { EntryId: 9 }]) {
			calls.length = 0;
			reply(200, body);
			await expect(
				endpointFor('entries.submit')(ctx(), {
					identifier: 's1afea8b1vk0jf7',
					fields: { Field1: 'Wufoo' },
				}),
			).rejects.toThrow(
				"Wufoo entries.submit answered without confirming the entry was saved (no Success: 1); check the form's entries before submitting again",
			);
			expect(calls).toHaveLength(1);
		}
		expect(savedSubmission({ Success: '1' })).toBe(true);
		expect(savedSubmission({ Success: 0 })).toBe(false);
	});

	it('drops every user API key from users.list', async () => {
		reply(200, {
			Users: [
				{
					User: 'fishbowl',
					Email: 'fishbowl@wufoo.test',
					ApiKey: 'AAAA-BBBB-CCCC-DDDD',
				},
				{ User: 'helper', ApiKey: 'EEEE-FFFF-GGGG-HHHH' },
			],
		});
		const result = await endpointFor('users.list')(ctx(), {});
		expect(JSON.stringify(result)).not.toContain('AAAA-BBBB');
		expect(JSON.stringify(result)).not.toContain('EEEE-FFFF');
		expect(result).toEqual({
			Users: [
				{ User: 'fishbowl', Email: 'fishbowl@wufoo.test' },
				{ User: 'helper' },
			],
		});
		expect(withoutApiKeys([1])).toEqual([1]);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = wufooOperations.find(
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
	it("reads Wufoo's { Text, HTTPCode } sent as text/html, and drops the request data", async () => {
		// Live (2026-12-08): an unknown form answers this, as text/html.
		reply(
			404,
			'{"Text":"Invalid identifier.","HTTPCode":404}',
			'text/html; charset=UTF-8',
		);
		const error = await endpointFor('forms.get')(ctx(), {
			identifier: 'nosuchform',
		}).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(404);
		expect(api.message).toBe('Wufoo 404: Invalid identifier.');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
		expect(api.url).toBe(`${WUFOO_API_BASE}/forms/{identifier}.json`);
	});

	it('names the plan, the daily limit and the submission limit', () => {
		expect(
			wufooErrorMessage(
				402,
				'Payment Required',
				'{"Text":"Payment Required.","HTTPCode":402}',
			),
		).toBe('Wufoo 402: Payment Required. (this needs a paid Wufoo plan)');
		expect(
			wufooErrorMessage(421, '', 'You have exceeded your daily API usage'),
		).toBe(
			"Wufoo 421: You have exceeded your daily API usage (the plan's daily API request limit is used up; it frees up over 24 hours)",
		);
		expect(wufooErrorMessage(429, 'Too Many Requests', 'Slow Down')).toContain(
			'Wufoo 429: Slow Down (too many requests (entries.submit: 50 per user in 5 minutes)',
		);
		// Live (2026-12-08): a wrong key answers plain text.
		expect(
			wufooErrorMessage(
				401,
				'Unauthorized',
				'You must authenticate to get at the goodies.',
			),
		).toBe(
			'Wufoo 401: You must authenticate to get at the goodies. (check the API key and the account subdomain)',
		);
		expect(wufooErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Wufoo 502: Bad Gateway',
		);
		expect(wufooErrorMessage(500, 'Server Error', '{broken')).toBe(
			'Wufoo 500: Server Error',
		);
	});

	it('does not retry a 429: Wufoo says to wait minutes', async () => {
		expect(WUFOO_RATE_LIMIT_CONFIG.maxRetries).toBe(0);
		reply(429, 'Slow Down', 'text/html');
		const error = await endpointFor('entries.submit')(ctx(), {
			identifier: 's1afea8b1vk0jf7',
			fields: { Field1: 'Wufoo' },
		}).catch((e: unknown) => e);
		expect(calls).toHaveLength(1);
		expect((error as ApiError).status).toBe(429);
	});

	it('scrubs sent form values and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/forms/{identifier}/entries.json',
				path: { identifier: 'secret-intake-form' },
				body: 'Field1=Jane%20Applicant&Field4=jane%40applicant.test',
				mediaType: 'application/x-www-form-urlencoded',
			},
			{
				url: `${WUFOO_API_BASE}/forms/secret-intake-form/entries.json`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: `{"Text":"Bad value Jane Applicant jane@applicant.test on secret-intake-form with ${KEY}","HTTPCode":400}`,
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, WUFOO_API_BASE);
		const text = `${clean.message} ${JSON.stringify(clean.body)}`;
		expect(text).not.toContain('Jane Applicant');
		expect(text).not.toContain('jane@applicant.test');
		expect(text).not.toContain('secret-intake-form');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${WUFOO_API_BASE}/forms/{identifier}/entries.json`);
		expect(clean.request.body).toBe('[REDACTED]');
	});

	it('replaces email addresses it never sent with [email], and numbers masked keys in order', () => {
		const fields: Record<string, string> = {
			'sam.k@acme.test': 'owner',
			'ops@acme.test': 'admin',
			plain: 'kept',
		};
		const error = new ApiError(
			{ method: 'GET', url: '/forms.json' },
			{
				url: `${WUFOO_API_BASE}/forms`,
				ok: false,
				status: 403,
				statusText: 'Forbidden',
				body: { Text: 'Owned by sam.k@acme.test (ask ops@acme.test.)', fields },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, WUFOO_API_BASE);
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
			{ method: 'GET', url: '/forms.json' },
			{
				url: `${WUFOO_API_BASE}/forms`,
				ok: false,
				status: 403,
				statusText: 'Forbidden',
				body: {
					Text: 'email=sam.k@acme.test! (ops@acme.test). Not x@y or z@@, but a@b.test.',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, WUFOO_API_BASE);
		expect(clean.message).toContain(
			'email=[email]! ([email]). Not x@y or z@@, but [email].',
		);
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});

	it('scans long text with many @ signs in one pass', () => {
		const noise = `${'a'.repeat(50_000)}${'@'.repeat(50_000)}${'b.'.repeat(50_000)}`;
		const error = new ApiError(
			{ method: 'GET', url: '/forms.json' },
			{
				url: `${WUFOO_API_BASE}/forms`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { Text: `${noise} sam@acme.test` },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, WUFOO_API_BASE);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('sam@acme.test');
	});

	it('masks thousands of keys that hold a sent value without rescanning the body', () => {
		const fields: Record<string, number> = {};
		for (let i = 0; i < 20_000; i += 1) fields[`k${i}-${KEY}`] = i;
		const error = new ApiError(
			{ method: 'GET', url: '/forms.json' },
			{
				url: `${WUFOO_API_BASE}/forms`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: { fields },
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, WUFOO_API_BASE);
		const masked = (clean.body as { fields: Record<string, number> }).fields;
		expect(Object.keys(masked)).toHaveLength(20_000);
		expect(masked['[REDACTED]#19999']).toBe(19_999);
		expect(JSON.stringify(masked)).not.toContain(KEY);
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
				url: `${WUFOO_API_BASE}/x`,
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
			WUFOO_API_BASE,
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
			WUFOO_API_BASE,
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
			WUFOO_API_BASE,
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
			WUFOO_API_BASE,
		);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});
});
