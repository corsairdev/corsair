import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { SURFE_API_BASE, surfeErrorMessage } from './client';
import { surfeEndpointsNested } from './endpoints/catalog';
import { surfeDefinitions, surfeOperations } from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { SurfeContext } from './index';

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
	jest
		.spyOn(globalThis, 'fetch')
		.mockImplementationOnce(async (input, init) => {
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

const KEY = 'mock-surfe-key';

function ctx(options: Record<string, string> = {}): SurfeContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as SurfeContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: SurfeContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = surfeEndpointsNested;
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
		current = surfeDefinitions[current.$ref];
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
	it.each(surfeOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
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
			const args = docs.apiExamples[id]?.args ?? {};
			const result = await endpointFor(id)(ctx(), args);
			expect(calls).toHaveLength(1);
			const url = new URL(String(calls[0]?.url));
			const base = new URL(SURFE_API_BASE);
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
		for (const o of surfeOperations) {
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
		assert.ok(found);
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = surfeOperations.find(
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
		const operation = surfeOperations.find(
			(o) => o.response === 'json' && resolveSchema(o.output).type === 'object',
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
		const operation = surfeOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Surfe 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(surfeErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Surfe 404: gone',
		);
		expect(surfeErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Surfe 400: nope',
		);
		expect(
			surfeErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Surfe 400: nested');
		expect(
			surfeErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Surfe 422: name: field required');
		expect(surfeErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Surfe 502: Bad Gateway',
		);
	});
});

it('submits and polls the documented job routes with Bearer authorization', async () => {
	const id = '0195be44-1a0d-718a-967b-042c9d17ffd7';
	reply(202, {
		enrichmentID: id,
		enrichmentCallbackURL: `https://api.surfe.com/v2/people/enrich/${id}`,
	});
	const start = await surfeEndpointsNested.people.startEnrichment(ctx(), {
		include: { email: true },
		people: [
			{ firstName: 'Ada', lastName: 'Smith', companyDomain: 'example.com' },
		],
		requestOrigin: 'corsair',
	});
	expect(start.enrichmentID).toBe(id);
	expect(calls[0]).toMatchObject({
		url: 'https://api.surfe.com/v2/people/enrich',
		method: 'POST',
		headers: { authorization: `Bearer ${KEY}`, 'x-request-origin': 'corsair' },
		body: '{"include":{"email":true},"people":[{"companyDomain":"example.com","firstName":"Ada","lastName":"Smith"}]}',
	});
	reply(200, { enrichmentID: id, status: 'COMPLETED', people: [] });
	await expect(
		surfeEndpointsNested.people.getEnrichment(ctx(), { id }),
	).resolves.toMatchObject({ enrichmentID: id, people: [] });
	expect(calls[1]).toMatchObject({
		url: `https://api.surfe.com/v2/people/enrich/${id}`,
		method: 'GET',
	});
});

it('paginates company search by an opaque token without resending filters', async () => {
	reply(200, { companies: [], nextPageToken: null });
	await expect(
		surfeEndpointsNested.companies.search(ctx(), {
			pageToken: 'opaque-token',
			limit: 1,
		}),
	).resolves.toMatchObject({ companies: [], nextPageToken: null });
	expect(calls[0]).toMatchObject({
		url: 'https://api.surfe.com/v2/companies/search',
		body: '{"limit":1,"pageToken":"opaque-token"}',
	});
});

it('rejects a company job above the vendor batch limit', async () => {
	await expect(
		surfeEndpointsNested.companies.startEnrichment(ctx(), {
			companies: Array.from({ length: 501 }, () => ({ domain: 'example.com' })),
		}),
	).rejects.toThrow('Invalid input');
	expect(calls).toHaveLength(0);
});

it.each(['25', '?!-'])(
	'masks a digit or punctuation credential and keeps the vendor error',
	async (key) => {
		reply(402, { message: `Key ${key} has no remaining credits.` });
		await expect(
			surfeEndpointsNested.credits.getBalance({ ...ctx(), key }, {}),
		).rejects.toMatchObject({
			status: 402,
			message: expect.stringContaining(
				'Key [REDACTED] has no remaining credits.',
			),
		});
	},
);

it('preserves a numeric balance matching the key and rejects an empty read', async () => {
	reply(200, { totalEmail: 25, totalMobile: 0, totalSearch: 250 });
	await expect(
		surfeEndpointsNested.credits.getBalance({ ...ctx(), key: '25' }, {}),
	).resolves.toMatchObject({ totalEmail: 25 });
	reply(200, undefined);
	await expect(
		surfeEndpointsNested.credits.getBalance(ctx(), {}),
	).rejects.toThrow(/empty or unreadable JSON response/i);
});

it('preserves diagnostics when optional caller text is empty', async () => {
	reply(400, { message: 'Invalid recommendation pagination.' });
	await expect(
		surfeEndpointsNested.recommendations.list(ctx(), {
			externalUserId: '',
			pagination: { from: 0, to: 2 },
		}),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Invalid recommendation pagination.'),
	});
});

it('rejects a malformed API key with a fixed diagnostic before creating a header', async () => {
	await expect(
		surfeEndpointsNested.credits.getBalance(
			{ ...ctx(), key: 'secret\nfragment' },
			{},
		),
	).rejects.toThrow(/^Surfe API key contains invalid header characters$/);
	expect(calls).toHaveLength(0);
});

it('redacts caller-owned map keys from validation errors', async () => {
	reply(400, { message: 'Mapping for private.example.org is invalid.' });
	await expect(
		surfeEndpointsNested.people.search(ctx(), {
			companies: { domains: ['example.org'] },
			organizationIDMappings: { 'private.example.org': 'crm-id' },
		}),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Mapping for [REDACTED] is invalid.'),
	});
});

it('preserves explicit null recommendation filters', async () => {
	reply(200, {});
	await surfeEndpointsNested.recommendations.saveProfile(ctx(), {
		companies: { employeeCount: null },
		people: { jobTitles: null },
	});
	expect(JSON.parse(String(calls[0]?.body))).toEqual({
		companies: { employeeCount: null },
		people: { jobTitles: null },
	});
});

it('rejects a per-company limit above the documented maximum', async () => {
	await expect(
		surfeEndpointsNested.people.search(ctx(), {
			companies: { domains: ['example.org'] },
			peoplePerCompany: 41,
		}),
	).rejects.toThrow('Invalid input');
	expect(calls).toHaveLength(0);
});

it('keeps opaque external IDs in authenticated enrichment responses', async () => {
	const id = '0195be44-1a0d-718a-967b-042c9d17ffd7';
	const externalID = 'https://example.org/record?token=campaign';
	reply(200, { enrichmentID: id, people: [{ externalID }] });
	await expect(
		surfeEndpointsNested.people.getEnrichment(ctx(), { id }),
	).resolves.toMatchObject({
		people: [{ externalID }],
	});
});

it('normalizes permitted surrounding key whitespace without exposing it', async () => {
	const operation = surfeOperations[0]!;
	reply(400, { message: 'Key fixture-key was rejected.' });
	await expect(
		endpointFor(operation.id)(
			{ ...ctx(), key: '  fixture-key  ' },
			docs.apiExamples[operation.id]?.args ?? {},
		),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining('Key [REDACTED] was rejected.'),
	});
	expect(calls).toHaveLength(1);
});
