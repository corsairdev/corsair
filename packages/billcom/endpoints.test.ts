import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import type { BillcomRouteAuth } from './auth';
import { BILLCOM_ROUTE_AUTH, billcomRouteAuth } from './auth';
import {
	BILLCOM_API_BASE,
	baseUrlOf,
	billcomErrorMessage,
	withoutRequestData,
} from './client';
import { billcomEndpointsNested } from './endpoints/catalog';
import { billcomDefinitions, billcomOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { BillcomContext } from './index';
import { billcom } from './index';

// Every call goes through the real client and core transport; only fetch is fake.

type Captured = {
	url: string;
	method: string;
	headers: Record<string, string>;
	// `unknown` because the sent body is a JSON string or an upload's raw bytes.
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
		const url = String(input);
		if (url === 'https://auth.bill.com/authx/token') {
			return Response.json({
				access_token: ACCESS_TOKEN,
				token_type: 'Bearer',
				expires_in: 3600,
			});
		}
		if (url === `${BILLCOM_API_BASE}/connect/v3/login`) {
			return Response.json({ sessionId: SESSION_ID, organizationId: ORG });
		}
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

const KEY = 'bill-test-token-5c1e9a';
const ACCESS_TOKEN = 'at-minted-3f9a7c2e1b';
const SESSION_ID = 'sess-signed-in-8d4e2a6c';
const DEV_KEY = 'dev-key-01ab5f7e9c';
const SPEND_TOKEN = 'se-token-6b2d8f4a1c';
const ORG = '00802DEVKGROHKDIY4zy';

/** Every credential kind stored on the account (Y65). */
function storedKeys() {
	const values: Record<string, string> = {
		get_environment: 'production',
		get_client_id: 'bill-client-7e5d',
		get_api_key: 'bill-client-secret-2c9a',
		get_dev_key: DEV_KEY,
		get_username: 'contact@paperlessband.org',
		get_password: 'sign-in-password-4f1e',
		get_organization_id: ORG,
		get_spend_api_token: SPEND_TOKEN,
	};
	return Object.fromEntries(
		Object.entries(values).map(([name, value]) => [
			name,
			() => Promise.resolve(value),
		]),
	);
}

/** The headers each kind of route sends, from BILL's reference pages. */
const HEADERS: Record<BillcomRouteAuth, Record<string, string | undefined>> = {
	oauth: {
		authorization: `Bearer ${ACCESS_TOKEN}`,
		sessionid: undefined,
		devkey: undefined,
		apitoken: undefined,
	},
	session: {
		authorization: undefined,
		sessionid: SESSION_ID,
		devkey: DEV_KEY,
		apitoken: undefined,
	},
	// AP/AR events by default: the sign-in is stored.
	events: {
		authorization: undefined,
		sessionid: SESSION_ID,
		devkey: DEV_KEY,
		apitoken: undefined,
	},
	none: {
		authorization: undefined,
		sessionid: undefined,
		devkey: undefined,
		apitoken: undefined,
	},
};

const keyBuilder = billcom().keyBuilder as (
	// `unknown` because a test context fills only the fields the key builder reads.
	ctx: unknown,
	source: 'endpoint' | 'webhook',
) => Promise<string>;

function ctx(options: Record<string, string> = {}): BillcomContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as BillcomContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: BillcomContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = billcomEndpointsNested;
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
		current = billcomDefinitions[current.$ref];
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
	// The two download operations fetch a record and then its link: requests.test.ts.
	it.each(
		billcomOperations
			.filter((o) => !o.path.startsWith('/corsair/'))
			.map((o) => [o.id, o] as const),
	)(
		'%s sends its documented method, route and credential',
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
			// The real key builder, with every credential kind stored (Y65).
			const keys = storedKeys();
			const key = await keyBuilder(
				{ keys, meteredOperationId: id },
				'endpoint',
			);
			const result = await endpointFor(id)(
				// `unknown` because a test context fills only the fields the endpoints read.
				{ ...ctx(), key, keys } as unknown as BillcomContext,
				args,
			);
			expect(calls).toHaveLength(1);
			if (operation.response === 'empty') {
				expect(result).toEqual({ success: true });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(BILLCOM_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			const headers = calls[0]?.headers ?? {};
			expect({
				authorization: headers.authorization,
				sessionid: headers.sessionid,
				devkey: headers.devkey,
				apitoken: headers.apitoken,
			}).toEqual(HEADERS[billcomRouteAuth(operation.method, operation.path)]);
			// `product` picks the credential; BILL never sees it.
			expect(new URL(String(calls[0]?.url)).searchParams.has('product')).toBe(
				false,
			);
			if (operation.request === 'json' && !operation.bodyField) {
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
			if (operation.request === 'json' && operation.bodyField) {
				const body = JSON.parse(String(calls[0]?.body ?? 'null'));
				expect(body).toEqual(args[operation.bodyField]);
			}
			// Every query field of the example reaches the URL.
			const queryArgs = Object.entries(args).filter(
				([name]) =>
					properties[name]?.['x-corsair-in'] === 'query' && name !== 'product',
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

describe('credentials per route (Y65)', () => {
	it('lists every webhooks API and sign-in route, so none falls back to OAuth', () => {
		const special = billcomOperations
			.filter(
				(o) =>
					o.path.startsWith('/connect-events/') ||
					o.path.startsWith('/connect/v3/login/') ||
					o.path.endsWith('/health'),
			)
			.map((o) => `${o.method} ${o.path}`)
			.sort();
		expect(special).toEqual(Object.keys(BILLCOM_ROUTE_AUTH).sort());
	});

	it('reads enterprise organizations with the Bearer token, never the session', () => {
		// "This endpoint requires an `Authorization` bearer token. It does not accept `sessionId` and `devKey`."
		expect(
			billcomRouteAuth('GET', '/connect/v3/login/enterprise-organizations'),
		).toBe('oauth');
		expect(billcomRouteAuth('GET', '/connect/v3/login/organizations')).toBe(
			'session',
		);
		expect(billcomRouteAuth('GET', '/connect-events/v3/health')).toBe('none');
	});
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// An operation whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of billcomOperations) {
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
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(BILLCOM_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://bill-proxy.harborcoffee.co/' },
			}),
		).toBe('https://bill-proxy.harborcoffee.co');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'http://bill-proxy.harborcoffee.co' },
			}),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = billcomOperations.find(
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
		const operation = billcomOperations.find(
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
		const operation = billcomOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('BILL 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/connect/v3/classifications/accounting-classes/{id}/archive',
				path: { id: 'rec-4821' },
				body: { note: 'renewal call with Dana Whitfield' },
			},
			{
				url: `${BILLCOM_API_BASE}/connect/v3/classifications/accounting-classes/rec-4821/archive`,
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
		expect(clean.url).toBe(
			`${BILLCOM_API_BASE}/connect/v3/classifications/accounting-classes/{id}/archive`,
		);
		expect(clean.status).toBe(422);
	});

	it('redacts an email that holds a sent value, and scans long text quickly', () => {
		const error = new ApiError(
			{ method: 'POST', url: '/v1/records', body: { company: 'Northwind' } },
			{
				url: `${BILLCOM_API_BASE}/v1/records`,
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
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 500);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('jane.doe');
		expect(text).toContain('[email] is already a member');
	});

	it('scrubs the credential secrets the call used', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/connect/v3/classifications/accounting-classes/bulk/archive',
				body: { note: 'quarterly plan' },
			},
			{
				url: `${BILLCOM_API_BASE}/connect/v3/classifications/accounting-classes/bulk/archive`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message: 'session sess-4b7e1d9c2a6f8053 refused; quarterly plan',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BILLCOM_API_BASE, [
			'sess-4b7e1d9c2a6f8053',
		]);
		expect(clean.message).toBe(
			'BILL 400: session [REDACTED] refused; [REDACTED]',
		);
	});

	it('reads the common error body shapes', () => {
		expect(billcomErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'BILL 404: gone',
		);
		expect(billcomErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'BILL 400: nope',
		);
		expect(
			billcomErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('BILL 400: nested');
		expect(
			billcomErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('BILL 422: name: field required');
		expect(billcomErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'BILL 502: Bad Gateway',
		);
	});
});

async function callLanded(id: string, args: Record<string, unknown>) {
	// The real key builder, with every credential kind stored (Y65).
	const keys = storedKeys();
	const key = await keyBuilder({ keys, meteredOperationId: id }, 'endpoint');
	return endpointFor(id)(
		// `unknown` because a test context fills only the fields the endpoints read.
		{ ...ctx(), key, keys } as unknown as BillcomContext,
		args,
	);
}

// `unknown` because the landed answer is checked field by field.
function noteOf(result: unknown): string {
	return String((result as { note?: unknown } | undefined)?.note);
}

describe('a landed write (Y90)', () => {
	// A write answered with a 2xx went through: an answer of another shape comes
	// back as it came, never as an error that invites sending it again.
	const write = billcomOperations.find(
		(o) =>
			o.method !== 'GET' &&
			o.response === 'json' &&
			!o.id.startsWith('webhook') &&
			resolveSchema(o.output).type === 'object',
	);
	const read = billcomOperations.find(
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
		const operation = billcomOperations.find(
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
