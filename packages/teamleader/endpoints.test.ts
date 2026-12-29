import { ApiError } from 'corsair/http';
import {
	routeUrl,
	TEAMLEADER_API_BASE,
	teamleaderErrorMessage,
	withoutRequestData,
} from './client';
import { teamleaderEndpointsNested } from './endpoints/catalog';
import {
	teamleaderDefinitions,
	teamleaderOperations,
} from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import type { TeamleaderContext } from './index';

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
			body === undefined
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

function ctx(): TeamleaderContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options: {},
		keys: {},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as TeamleaderContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: TeamleaderContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = teamleaderEndpointsNested;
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
		current = teamleaderDefinitions[current.$ref];
	}
	return current ?? {};
}

function argsOf(id: string): Record<string, unknown> {
	return docs.apiExamples[id]?.args ?? {};
}

beforeEach(() => {
	calls = [];
});

afterEach(() => {
	jest.restoreAllMocks();
});

describe('every operation', () => {
	it.each(teamleaderOperations.map((o) => [o.id, o] as const))(
		'%s posts its example as JSON to its method route',
		async (id, operation) => {
			if (operation.response === 'empty') {
				reply(204, undefined);
			} else {
				const output = resolveSchema(operation.output);
				reply(
					operation.id.endsWith('.create') ? 201 : 200,
					output.type === 'array' ? [] : {},
				);
			}
			const args = argsOf(id);
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			if (operation.response === 'empty') {
				expect(result).toEqual({ success: true });
			}
			// `POST https://api.focus.teamleader.eu/<resource>.<action>`, nothing in the query.
			expect(calls[0]?.url).toBe(`${TEAMLEADER_API_BASE}${operation.path}`);
			expect(calls[0]?.method).toBe('POST');
			expect(calls[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
			expect(calls[0]?.headers['content-type']).toBe('application/json');
			// Every field of the example goes out in the body as given.
			expect(JSON.parse(String(calls[0]?.body))).toEqual(args);
		},
	);
});

describe('requests', () => {
	it('sends {} to a method that takes no fields, and refuses a field there', async () => {
		const operation = teamleaderOperations.find((o) => o.request === 'none');
		if (!operation) throw new Error('no method without fields');
		reply(
			operation.response === 'empty' ? 204 : 200,
			operation.response === 'empty' ? undefined : {},
		);
		await endpointFor(operation.id)(ctx(), undefined);
		expect(JSON.parse(String(calls[0]?.body))).toEqual({});
		await expect(
			endpointFor(operation.id)(ctx(), { stray: 'x' }),
		).rejects.toThrow(
			/1 unknown field \(<key>\); this operation takes no fields/,
		);
		expect(calls).toHaveLength(1);
	});

	it('rejects bad input before sending anything', async () => {
		const operation = teamleaderOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		if (!operation) throw new Error('no operation with a required input');
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});

	it('asks for a connection when there is no token', async () => {
		reply(200, {});
		await expect(
			endpointFor('users.getMe')(
				{ ...ctx(), key: '' } as TeamleaderContext,
				{},
			),
		).rejects.toThrow(/teamleader/);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('answers { success: true } for a 204 on a route documented with no body', async () => {
		const operation = teamleaderOperations.find((o) => o.emptyOk);
		if (!operation) throw new Error('no route for this check');
		reply(204, undefined);
		await expect(
			endpointFor(operation.id)(ctx(), argsOf(operation.id)),
		).resolves.toEqual({ success: true });
	});

	it('refuses a JSON route that answers with no body', async () => {
		reply(204, undefined);
		await expect(endpointFor('users.getMe')(ctx(), {})).rejects.toThrow(
			/without a valid JSON body/,
		);
	});

	it('refuses an HTML page (a proxy or login page)', async () => {
		reply(200, '<!doctype html><html>sign in</html>', 'text/html');
		await expect(endpointFor('users.getMe')(ctx(), {})).rejects.toThrow(
			/HTML page, not JSON/,
		);
	});

	it('refuses an object route that answers a list', async () => {
		reply(200, [1, 2]);
		await expect(endpointFor('users.getMe')(ctx(), {})).rejects.toThrow(
			/did not match its documented schema/,
		);
	});
});

describe('errors', () => {
	it("keeps the status and Teamleader's reason and drops the request data", async () => {
		reply(400, {
			errors: [{ code: 0, title: 'Invalid email address', status: 400 }],
			input: 'echoed value',
		});
		const args = {
			first_name: 'Erlich',
			last_name: 'Bachman',
			emails: [{ type: 'primary', email: 'erlich@example.test' }],
		};
		const error = await endpointFor('contacts.create')(ctx(), args).catch(
			(e: unknown) => e,
		);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Teamleader 400: Invalid email address');
		expect(api.url).toBe(`${TEAMLEADER_API_BASE}/contacts.add`);
		expect(api.request.body).toBe('[REDACTED]');
		expect(api.request.headers).toBeUndefined();
		const text = JSON.stringify({ request: api.request, body: api.body });
		expect(text).not.toContain('echoed value');
		expect(text).not.toContain('erlich@example.test');
		expect(text).not.toContain(KEY);
	});

	it('scrubs sent strings and the token from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/notes.create',
				body: {
					subject: { type: 'deal', id: 'cb8da52a' },
					content: 'notes from the Q3 planning call',
				},
			},
			{
				url: `${TEAMLEADER_API_BASE}/notes.create`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					errors: [
						{
							title: `bad content notes from the Q3 planning call for cb8da52a with ${KEY}`,
						},
					],
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body) + clean.message;
		expect(text).not.toContain('notes from the Q3');
		expect(text).not.toContain('cb8da52a');
		expect(text).not.toContain(KEY);
		expect(clean.message).toBe(
			'Teamleader 422: bad content [REDACTED] for [REDACTED] with [REDACTED]',
		);
		expect(clean.status).toBe(422);
	});

	it('scrubs short values under personal keys and map keys the caller chose', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/contacts.update',
				body: { telephones: [{ type: 'phone', number: '42' }] },
			},
			{
				url: `${TEAMLEADER_API_BASE}/contacts.update`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					errors: [{ title: 'number 42 invalid; key bob@example.test' }],
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, ['bob@example.test']);
		expect(clean.message).toBe(
			'Teamleader 400: number [REDACTED] invalid; key [REDACTED]',
		);
	});

	it('keeps rate-limit fields for core and the error handlers', () => {
		const error = new ApiError(
			{ method: 'POST', url: '/deals.list', body: {} },
			{
				url: `${TEAMLEADER_API_BASE}/deals.list`,
				ok: false,
				status: 429,
				statusText: 'Too Many Requests',
				body: { errors: [{ title: 'Too many requests' }] },
			},
			'x',
			{ retryAfter: 5, rateLimitRemaining: 0, rateLimitLimit: 200 },
		);
		const clean = withoutRequestData(error, KEY);
		expect(clean.retryAfter).toBe(5);
		expect(clean.rateLimitRemaining).toBe(0);
		expect(clean.rateLimitLimit).toBe(200);
		expect(clean.message).toBe('Teamleader 429: Too many requests');
	});

	it('names the method route, never a query string', () => {
		expect(routeUrl(`${TEAMLEADER_API_BASE}/deals.list`, '/deals.list')).toBe(
			`${TEAMLEADER_API_BASE}/deals.list`,
		);
		expect(routeUrl('https://example.test/x?token=abc', undefined)).toBe(
			'https://example.test/x?[REDACTED]',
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

	it('reads the error body shapes', () => {
		expect(
			teamleaderErrorMessage(404, 'Not Found', {
				errors: [{ code: 0, title: 'Contact not found', status: 404 }],
			}),
		).toBe('Teamleader 404: Contact not found');
		expect(
			teamleaderErrorMessage(400, 'Bad', {
				errors: [{ title: 'first' }, { title: 'second' }],
			}),
		).toBe('Teamleader 400: first; second');
		expect(teamleaderErrorMessage(400, 'Bad', { message: 'nope' })).toBe(
			'Teamleader 400: nope',
		);
		expect(
			teamleaderErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Teamleader 400: nested');
		expect(teamleaderErrorMessage(503, 'Unavailable', 'try later')).toBe(
			'Teamleader 503: try later',
		);
		expect(teamleaderErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Teamleader 502: Bad Gateway',
		);
	});
});

describe('error scrubbing (shared runtime fix, X64)', () => {
	function forbidden(body: unknown, status = 403) {
		return new ApiError(
			{ method: 'GET', url: '/x' },
			{
				url: 'https://api.example.test/x',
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
		);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('sam@acme.test');
	});

	it('masks thousands of keys that hold a sent value without rescanning the body', () => {
		const fields: Record<string, number> = {};
		for (let i = 0; i < 20_000; i += 1) fields[`k${i}-${KEY}`] = i;
		const clean = withoutRequestData(forbidden({ fields }, 400), KEY);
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
				url: 'https://api.example.test/x',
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
		const clean = withoutRequestData(failed(`${noise} "sam"@acme.test`), KEY);
		expect(JSON.stringify(clean.body)).toContain('[email]');
		expect(JSON.stringify(clean.body)).not.toContain('acme.test');
	});

	it('skips escaped quotes and keeps an apostrophe inside a local part, not one around the address', () => {
		const clean = withoutRequestData(
			failed(
				'Contact "sam\\"smith"@acme.test, owned by "Alice \\"Jones"@acme.test or samantha.o\'connor@acme.test; \'ops@acme.test\' and key=\'ops@acme.test\' stay quoted.',
			),
			KEY,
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
		const clean = withoutRequestData(failed(`${noise} "sam"@acme.test`), KEY);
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
