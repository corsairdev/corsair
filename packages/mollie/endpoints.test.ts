import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { z } from 'zod';
import {
	baseUrlOf,
	MOLLIE_API_BASE,
	mollieErrorMessage,
	withoutRequestData,
} from './client';
import { mollieEndpointsNested } from './endpoints/catalog';
import { mollieDefinitions, mollieOperations } from './endpoints/manifest';
import {
	customerMapKeys,
	getMollieInputSchema,
	mollieDocLinks,
} from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { MollieContext } from './index';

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

const KEY = 'test_dHar4XY7LxsDOtmnkVtjNVWXLSlXsM';

function ctx(options: Record<string, string> = {}): MollieContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as MollieContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: MollieContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = mollieEndpointsNested;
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
		current = mollieDefinitions[current.$ref];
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
	it.each(mollieOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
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
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const takesKey =
				'idempotencyKey' in
				((operation.input.properties ?? {}) as Record<string, unknown>);
			if (operation.response === 'empty') {
				expect(result).toEqual(
					takesKey
						? { success: true, idempotencyKey: expect.any(String) }
						: { success: true },
				);
			}
			// Y70: every write sends an Idempotency-Key and hands it back.
			if (takesKey) {
				const sent = calls[0]?.headers['idempotency-key'];
				expect(sent).toMatch(/^[0-9a-f-]{36}$/);
				if (operation.response === 'empty') {
					expect((result as { idempotencyKey?: string }).idempotencyKey).toBe(
						sent,
					);
				}
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(MOLLIE_API_BASE);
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
			expect(calls[0]?.headers['authorization']).toBe(`Bearer ${KEY}`);
			if (operation.request === 'json') {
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

describe('requests', () => {
	it('encodes path values so they stay one segment', async () => {
		// An operation whose path field takes free text (no pattern or format).
		let found: [string, string] | undefined;
		for (const o of mollieOperations) {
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

	it('uses the baseUrl option for a self-hosted server or proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(MOLLIE_API_BASE);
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

	it('rejects bad input before sending anything', async () => {
		const operation = mollieOperations.find(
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
		const operation = mollieOperations.find(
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
		const operation = mollieOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toMatch(
			/^Mollie 400: bad thing \(Idempotency-Key [0-9a-f-]{36}: to retry, send the same call with this idempotencyKey so Mollie does not do it twice\)$/,
		);
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/v2/payments/{paymentId}/captures',
				path: { paymentId: 'rec-4821' },
				body: { note: 'renewal call with Dana Whitfield' },
			},
			{
				url: `${MOLLIE_API_BASE}/v2/payments/rec-4821/captures`,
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
			`${MOLLIE_API_BASE}/v2/payments/{paymentId}/captures`,
		);
		expect(clean.status).toBe(422);
	});

	it('redacts an email that holds a sent value, and scans long text quickly', () => {
		const error = new ApiError(
			{ method: 'POST', url: '/v1/records', body: { company: 'Northwind' } },
			{
				url: `${MOLLIE_API_BASE}/v1/records`,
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

	it('scrubs file names and map keys the caller chose', () => {
		const form = new FormData();
		form.append('note', 'quarterly plan');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'alice@northwindlabs.co.pdf'),
		);
		const error = new ApiError(
			{
				method: 'POST',
				url: '/v2/files',
				formData: undefined,
				body: form,
			},
			{
				url: `${MOLLIE_API_BASE}/v2/files`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'alice@northwindlabs.co.pdf rejected; key bob@northwindlabs.co unknown; quarterly plan',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, MOLLIE_API_BASE, [
			'bob@northwindlabs.co',
		]);
		expect(clean.message).not.toContain('alice@northwindlabs.co');
		expect(clean.message).not.toContain('bob@northwindlabs.co');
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
				metadata: { 'carol@northwindlabs.co': 'y' },
			}),
		).toEqual(['carol@northwindlabs.co']);
	});

	it('reads the common error body shapes', () => {
		expect(mollieErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Mollie 404: gone',
		);
		expect(mollieErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Mollie 400: nope',
		);
		expect(
			mollieErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Mollie 400: nested');
		expect(
			mollieErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Mollie 422: name: field required');
		expect(mollieErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Mollie 502: Bad Gateway',
		);
	});
});

function callLanded(id: string, args: Record<string, unknown>) {
	return endpointFor(id)(ctx(), args);
}

// `unknown` because the landed answer is checked field by field.
function noteOf(result: unknown): string {
	return String((result as { note?: unknown } | undefined)?.note);
}

describe('a landed write (Y90)', () => {
	// A write answered with a 2xx went through: an answer of another shape comes
	// back as it came, never as an error that invites sending it again.
	const write = mollieOperations.find(
		(o) =>
			o.method !== 'GET' &&
			o.response === 'json' &&
			!o.id.startsWith('webhook') &&
			resolveSchema(o.output).type === 'object',
	);
	const read = mollieOperations.find(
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
		const operation = mollieOperations.find(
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

describe('review follow-ups (corsair#3354)', () => {
	beforeEach(() => {
		calls = [];
	});

	it("returns reports.create's 202 report, with the id reports.get takes", async () => {
		const report = {
			resource: 'report',
			id: 'rpt_XRAG3v9EUyCDcX99pJ2Vc',
			reportType: 'transaction-margin',
			fromDate: '2026-08-01',
			untilDate: '2026-08-31',
			status: 'pending',
			createdAt: '2026-09-01T10:00:00+00:00',
			_links: {
				self: {
					href: 'https://api.mollie.com/v2/reports/rpt_XRAG3v9EUyCDcX99pJ2Vc',
					type: 'application/hal+json',
				},
			},
		};
		reply(202, report, 'application/hal+json');
		const result = await callLanded(
			'reports.create',
			docs.apiExamples['reports.create']?.args ?? {},
		);
		expect(result).toMatchObject({
			id: 'rpt_XRAG3v9EUyCDcX99pJ2Vc',
			status: 'pending',
		});
		expect(result).not.toHaveProperty('landed');
	});

	it("keeps a field's own description beside its $ref", () => {
		const schema = getMollieInputSchema('chargebacks.listAll');
		assert.ok(schema instanceof z.ZodObject);
		const profileId = (schema.shape as Record<string, z.ZodType>).profileId;
		const description =
			profileId?.description ??
			(profileId instanceof z.ZodOptional
				? (profileId.unwrap() as z.ZodType).description
				: undefined);
		expect(description).toContain('omit the `profileId` parameter');
	});

	it('takes comma-separated values Mollie documents, each one checked', () => {
		const settlements = getMollieInputSchema('settlements.list');
		expect(settlements.safeParse({ currencies: 'EUR' }).success).toBe(true);
		expect(settlements.safeParse({ currencies: 'EUR,GBP' }).success).toBe(true);
		expect(settlements.safeParse({ currencies: 'EUR,XYZ' }).success).toBe(
			false,
		);
		const methods = getMollieInputSchema('methods.list');
		expect(
			methods.safeParse({
				orderLineCategories: 'eco,meal',
				includeWallets: 'applepay,googlepay',
			}).success,
		).toBe(true);
		const disputes = getMollieInputSchema('disputes.get');
		expect(
			disputes.safeParse({
				disputeId: 'dsp_5B8cwPMGnU6qLbRvo7qEZo',
				embed: 'evidence,resolution',
			}).success,
		).toBe(true);
		expect(
			disputes.safeParse({
				disputeId: 'dsp_5B8cwPMGnU6qLbRvo7qEZo',
				embed: 'evidence,payments',
			}).success,
		).toBe(false);
	});

	it('sends a comma-separated query value as given', async () => {
		reply(200, { count: 0, _embedded: { settlements: [] }, _links: {} });
		await callLanded('settlements.list', { currencies: 'EUR,GBP' });
		expect(new URL(calls[0]?.url ?? '').searchParams.get('currencies')).toBe(
			'EUR,GBP',
		);
	});

	it("points Mollie's relative doc links at docs.mollie.com", () => {
		expect(
			mollieDocLinks(
				'the [customer](get-customer), [terminals](ref:terminals-api), [office](common-data-types#legal-entity), [site](https://mollie.com) and [here](/plugins/mollie)',
			),
		).toBe(
			'the [customer](https://docs.mollie.com/reference/get-customer), [terminals](https://docs.mollie.com/reference/terminals-api), [office](https://docs.mollie.com/reference/common-data-types#legal-entity), [site](https://mollie.com) and [here](/plugins/mollie)',
		);
	});
});
