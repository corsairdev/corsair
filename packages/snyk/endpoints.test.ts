import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { SNYK_API_BASE, snykErrorMessage, withoutRequestData } from './client';
import { snykEndpointsNested } from './endpoints/catalog';
import { snykDefinitions, snykOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { SnykContext } from './index';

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
	extraHeaders: Record<string, string> = {},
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
			headers: {
				...(body === undefined ? {} : { 'content-type': contentType }),
				...extraHeaders,
			},
		});
	});
}

// jest-yaml-transform turns the yaml into a plain object.
const docs = require('./plugin-docs.yaml') as {
	// `unknown` because example args are free-form YAML values.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};

const KEY = 'snyk-test-token-5c1e9a';

/** How Snyk answers each async route (status and Location), from the spec. */
const ASYNC_ANSWERS: Record<string, [number, string]> = {
	'inventoryAssets.createSearch': [
		302,
		'/rest/orgs/b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f/inventory/assets/searches/0b9d7e3c-5a1f-4c2e-8d6b-3f4a5b6c7d8e/results?version=2026-09-09~beta',
	],
	'groups.inventoryAssets.createSearch': [
		302,
		'/rest/groups/b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f/inventory/assets/searches/0b9d7e3c-5a1f-4c2e-8d6b-3f4a5b6c7d8e/results?version=2026-09-09~beta',
	],
	'tenants.inventoryAssets.createSearch': [
		302,
		'/rest/tenants/b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f/inventory/assets/searches/0b9d7e3c-5a1f-4c2e-8d6b-3f4a5b6c7d8e/results?version=2026-09-09~beta',
	],
	'integrations.importTargets': [
		201,
		'https://api.snyk.io/api/v1/org/b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f/integrations/9c4e2b7a-1f3d-4a8e-b6c5-0d2f1e3a4b5c/import/2f6c1d9e-7b3a-4e8f-a5c2-6d1b9e0f3a7c',
	],
	'tests.getJob': [
		303,
		'/orgs/b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f/tests/5e8a2c7f-1d4b-4f9e-b3a6-0c7d2e9f4b1a?version=2026-09-09~beta',
	],
	'aiBoms.getJob': [
		303,
		'/orgs/b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f/ai_boms/8d2f6a1c-3e7b-4c9d-a5f0-2b6e8c1d4f7a?version=2026-09-09~beta',
	],
	'findingsDocuments.getJob': [
		303,
		'/orgs/b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f/documents/1a7c3e9f-5b2d-4f8a-9c6e-0d3b7f1a5e2c?version=2026-09-09~beta',
	],
	'groups.sastRuleExtensions.getTest': [
		303,
		'/groups/b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f/sast/rule_extensions/tests/6f3b9d2e-8a1c-4e7f-b5d0-3c9a6e2f8b1d/results?version=2026-09-09~beta',
	],
};

function ctx(options: Record<string, string> = {}): SnykContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: {
			get_api_key: () => Promise.resolve(KEY),
			get_webhook_signature: () => Promise.resolve('snyk-webhook-secret-5d1f'),
		},
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SnykContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: SnykContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = snykEndpointsNested;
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
		current = snykDefinitions[current.$ref];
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
	it.each(snykOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			const asyncAnswer = ASYNC_ANSWERS[id];
			if (asyncAnswer) {
				reply(asyncAnswer[0], undefined, 'application/json', {
					location: asyncAnswer[1],
				});
			} else if (operation.response === 'file') {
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
			const base = new URL(SNYK_API_BASE);
			const properties = (operation.input.properties ?? {}) as Record<
				string,
				// `unknown` because property schemas are raw JSON Schema documents.
				Record<string, unknown>
			>;
			const byWire = new Map(
				Object.entries(properties).map(([name, schema]) => [name, name]),
			);
			const route = operation.path.replace(/\{(\w+)\}/g, (_, wire: string) =>
				encodeURIComponent(String(args[byWire.get(wire) ?? wire])),
			);
			expect(url.host).toBe(base.host);
			expect(decodeURIComponent(url.pathname)).toBe(
				decodeURIComponent(`${base.pathname.replace(/\/$/, '')}${route}`),
			);
			expect(calls[0]?.method).toBe(operation.method);
			expect(calls[0]?.headers['authorization']).toBe(`token ${KEY}`);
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
			if (operation.request === 'multipart') {
				expect(calls[0]?.body).toBeInstanceOf(FormData);
			}
			// Every query field of the example reaches the URL.
			const queryArgs = Object.entries(args).filter(
				([name]) => properties[name]?.['x-corsair-in'] === 'query',
			);
			for (const [name, value] of queryArgs) {
				const join = properties[name]?.['x-corsair-join'] as string | undefined;
				// A map goes out as name[key]=value (deepObject).
				const pairs: Array<[string, unknown]> =
					typeof value === 'object' && value !== null && !Array.isArray(value)
						? Object.entries(value).map(([key, inner]) => [
								`${name}[${key}]`,
								inner,
							])
						: [[name, value]];
				for (const [wire, inner] of pairs) {
					const sent = queryValue(inner, join);
					expect([wire, url.searchParams.getAll(wire)]).toEqual([
						wire,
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
		for (const o of snykOperations) {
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
		const operation = snykOperations.find(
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
	it('refuses a JSON route that answers something other than JSON', async () => {
		const operation = snykOperations.find(
			(o) => o.method === 'GET' && o.response === 'json',
		);
		assert.ok(operation);
		reply(200, '<html>proxy</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not JSON/);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = snykOperations.find(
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
		const operation = snykOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Snyk 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/rest/orgs/{org_id}/ai_boms',
				path: { org_id: 'b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f' },
				body: { note: 'scan of payments-ledger before the March audit' },
			},
			{
				url: `${SNYK_API_BASE}/rest/orgs/b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f/ai_boms`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad note scan of payments-ledger before the March audit for b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('payments-ledger');
		expect(text).not.toContain('b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${SNYK_API_BASE}/rest/orgs/{org_id}/ai_boms`);
		expect(clean.status).toBe(422);
	});

	it('redacts an email that holds a sent value, and scans long text quickly', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/v1/org/{orgId}/invite',
				body: { email: 'new-hire@acmepay.example', isAdmin: false },
			},
			{
				url: `${SNYK_API_BASE}/v1/org/b3f1c2d4-7a9e-4c1b-9f2e-1a2b3c4d5e6f/invite`,
				ok: false,
				status: 400,
				statusText: 'Bad Request',
				body: {
					detail: 'platform.team@Acmepay.example is already a member',
					trace: 'a'.repeat(40_000),
				},
			},
			'x',
		);
		const started = Date.now();
		const clean = withoutRequestData(error, KEY);
		expect(Date.now() - started).toBeLessThan(process.env.CI ? 10_000 : 500);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('platform.team');
		expect(text).toContain('[email] is already a member');
	});

	it('scrubs file names and map keys the caller chose', () => {
		const form = new FormData();
		form.append('path', 'services/payments-ledger/handler.ts');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'appsec@acmepay.example.sarif'),
		);
		const error = new ApiError(
			{
				method: 'POST',
				url: '/rest/orgs/{org_id}/upload_revisions/{upload_revision_id}/files',
				formData: undefined,
				body: form,
			},
			{
				url: `${SNYK_API_BASE}/rest/orgs/{org_id}/upload_revisions/{upload_revision_id}/files`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'appsec@acmepay.example.sarif rejected; key ci@acmepay.example unknown; services/payments-ledger/handler.ts',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, SNYK_API_BASE, [
			'ci@acmepay.example',
		]);
		expect(clean.message).not.toContain('appsec@acmepay.example');
		expect(clean.message).not.toContain('ci@acmepay.example');
		expect(clean.message).not.toContain('payments-ledger');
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
				metadata: { 'owner@acmepay.example': 'y' },
			}),
		).toEqual(['owner@acmepay.example']);
	});

	it('reads the common error body shapes', () => {
		expect(snykErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Snyk 404: gone',
		);
		expect(snykErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Snyk 400: nope',
		);
		expect(snykErrorMessage(400, 'Bad', { error: { message: 'nested' } })).toBe(
			'Snyk 400: nested',
		);
		expect(
			snykErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Snyk 422: name: field required');
		expect(snykErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Snyk 502: Bad Gateway',
		);
	});
});

// `unknown` because the landed answer is checked field by field.
function noteOf(result: unknown): string {
	return String((result as { note?: unknown } | undefined)?.note);
}

describe('a landed write (Y90) and an empty answer (Y105)', () => {
	// Their own transport (redirect and Location answers) is tested on its own.
	const ownTransport = new Set([
		'inventoryAssets.createSearch',
		'groups.inventoryAssets.createSearch',
		'tenants.inventoryAssets.createSearch',
		'integrations.importTargets',
		'tests.getJob',
		'aiBoms.getJob',
		'findingsDocuments.getJob',
		'groups.sastRuleExtensions.getTest',
	]);
	// A write answered with a 2xx went through: an answer of another shape comes
	// back as it came, never as an error that invites sending it again.
	const write = snykOperations.find(
		(o) =>
			o.method !== 'GET' &&
			o.response === 'json' &&
			!ownTransport.has(o.id) &&
			!o.id.startsWith('webhook') &&
			resolveSchema(o.output).type === 'object',
	);
	const read = snykOperations.find(
		(o) =>
			o.method === 'GET' &&
			o.response === 'json' &&
			!ownTransport.has(o.id) &&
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
