import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { PIPEDREAM_TOKEN_URL } from './auth';
import {
	PIPEDREAM_API_BASE,
	pipedreamErrorMessage,
	withoutRequestData,
} from './client';
import { pipedreamEndpointsNested } from './endpoints/catalog';
import {
	pipedreamDefinitions,
	pipedreamOperations,
} from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { PipedreamContext } from './index';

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
		if (String(input) === PIPEDREAM_TOKEN_URL) {
			return new Response(
				JSON.stringify({
					access_token: TOKEN,
					token_type: 'Bearer',
					expires_in: 3600,
				}),
				{ status: 200, headers: { 'content-type': 'application/json' } },
			);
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

const CLIENT_SECRET = 'pd-secret-5b1e7a9c';
const KEY = JSON.stringify({
	clientId: 'pd-client-4f2a9c',
	clientSecret: CLIENT_SECRET,
	environment: 'production',
});
const TOKEN = 'pd-access-8d3e61f0';

function ctx(options: Record<string, string> = {}): PipedreamContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as PipedreamContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: PipedreamContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = pipedreamEndpointsNested;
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
		current = pipedreamDefinitions[current.$ref];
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
	it.each(pipedreamOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(PIPEDREAM_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [name, name]),
			);
			// A proxy route's `{url_64}` is the target URL with its query, base64.
			const target = () => {
				const params = args.params as Record<string, string> | undefined;
				const query = params ? `?${new URLSearchParams(params)}` : '';
				return Buffer.from(`${args.url}${query}`, 'utf8').toString('base64');
			};
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(
					wire === 'url_64' ? target() : String(args[byWire.get(wire) ?? wire]),
				),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`Bearer ${TOKEN}`);
			expect(calls[0]?.headers['x-pd-environment']).toBe('production');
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
				([name]) => properties[name]?.['x-corsair-in'] === 'query',
			);
			for (const [name, value] of queryArgs) {
				const wire = name;
				// A map goes out as name[key]=value (deepObject).
				const pairs: Array<[string, unknown]> =
					typeof value === 'object' && value !== null && !Array.isArray(value)
						? Object.entries(value).map(([key, inner]) => [
								`${wire}[${key}]`,
								inner,
							])
						: [[wire, value]];
				for (const [sentAs, inner] of pairs) {
					const sent = queryValue(inner);
					expect([sentAs, url.searchParams.getAll(sentAs)]).toEqual([
						sentAs,
						(Array.isArray(sent) ? sent : [sent]).map(String),
					]);
				}
			}
		},
	);
});

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// An operation whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of pipedreamOperations) {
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

	it('rejects bad input before sending anything', async () => {
		const operation = pipedreamOperations.find(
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
		const operation = pipedreamOperations.find(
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
		const operation = pipedreamOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Pipedream 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(CLIENT_SECRET);
		expect(JSON.stringify(api.request)).not.toContain(TOKEN);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/v1/connect/{project_id}/accounts',
				path: { project_id: 'proj_BgsRyvp' },
				body: { name: 'Sheets (finance team)' },
			},
			{
				url: `${PIPEDREAM_API_BASE}/v1/connect/proj_BgsRyvp/accounts`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad name Sheets (finance team) for proj_BgsRyvp with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('finance team');
		expect(text).not.toContain('proj_BgsRyvp');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(
			`${PIPEDREAM_API_BASE}/v1/connect/{project_id}/accounts`,
		);
		expect(clean.status).toBe(422);
	});

	it('redacts an email that holds a sent value, and scans long text quickly', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/v1/connect/{project_id}/tokens',
				body: { external_user_id: 'jane.doe@acme-ops.example' },
			},
			{
				url: `${PIPEDREAM_API_BASE}/v1/connect/proj_BgsRyvp/tokens`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: {
					detail: 'jane.doe@Acme-ops.example already has a pending token',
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
		expect(text).toContain('[email] already has a pending token');
	});

	it('scrubs map keys the caller chose', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/v1/connect/projects',
				body: { name: 'Acme assistant (EU)' },
			},
			{
				url: `${PIPEDREAM_API_BASE}/v1/connect/projects`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message: 'key bob@acme-ops.example unknown; Acme assistant (EU)',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, PIPEDREAM_API_BASE, [
			'bob@acme-ops.example',
		]);
		expect(clean.message).toBe(
			'Pipedream 400: key [email] unknown; [REDACTED]',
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
				metadata: { 'carol@acme-ops.example': 'y' },
			}),
		).toEqual(['carol@acme-ops.example']);
	});

	it('reads the common error body shapes', () => {
		expect(pipedreamErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Pipedream 404: gone',
		);
		expect(pipedreamErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Pipedream 400: nope',
		);
		expect(
			pipedreamErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Pipedream 400: nested');
		expect(
			pipedreamErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Pipedream 422: name: field required');
		expect(pipedreamErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Pipedream 502: Bad Gateway',
		);
	});
});

// `unknown` because the landed answer is checked field by field.
function noteOf(result: unknown): string {
	return String((result as { note?: unknown } | undefined)?.note);
}

describe('a landed write (Y90) and an empty answer (Y105)', () => {
	// A write answered with a 2xx went through: an answer of another shape comes
	// back as it came, never as an error that invites sending it again.
	const write = pipedreamOperations.find(
		(o) =>
			o.method !== 'GET' &&
			o.response === 'json' &&
			!o.id.startsWith('webhook') &&
			resolveSchema(o.output).type === 'object',
	);
	const read = pipedreamOperations.find(
		(o) =>
			o.method === 'GET' &&
			o.response === 'json' &&
			resolveSchema(o.output).type === 'object',
	);
	// `unknown` because each case answers its own body.
	const answers: [string, unknown, string, RegExp][] = [
		[
			'an HTML page',
			'<!doctype html><p>Saved</p>',
			'text/html',
			/an HTML page/,
		],
		['text', 'queued', 'text/plain', /not JSON/],
		[
			'a list where an object is documented',
			[1, 2],
			'application/json',
			/not the documented shape/,
		],
	];

	it.each(answers)(
		'returns %s on a write with the status and a note',
		async (_, body, contentType, why) => {
			assert.ok(write);
			reply(200, body, contentType);
			const result = await endpointFor(write.id)(
				ctx(),
				docs.apiExamples[write.id]?.args ?? {},
			);
			expect(calls).toHaveLength(1);
			expect(result).toMatchObject({
				landed: true,
				status: '2xx',
				answer: body,
			});
			expect(noteOf(result)).toMatch(why);
			expect(noteOf(result)).toMatch(/Don't send it again/);
		},
	);

	it.each([
		['a write', () => write],
		['a read', () => read],
	] as const)('takes an empty 2xx on %s as a success', async (_, pick) => {
		const operation = pick();
		assert.ok(operation);
		for (const status of [200, 204]) {
			reply(status, undefined);
			await expect(
				endpointFor(operation.id)(
					ctx(),
					docs.apiExamples[operation.id]?.args ?? {},
				),
			).resolves.toEqual({ success: true });
		}
	});

	it('still refuses an HTML page or a list on a read', async () => {
		assert.ok(read);
		const args = docs.apiExamples[read.id]?.args ?? {};
		reply(200, '<!doctype html><p>Sign in</p>', 'text/html');
		await expect(endpointFor(read.id)(ctx(), args)).rejects.toThrow(
			/HTML page/,
		);
		reply(200, [1, 2]);
		await expect(endpointFor(read.id)(ctx(), args)).rejects.toThrow(
			/did not match its documented schema/,
		);
	});
});
