import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { DATALEGION_API_BASE, datalegionErrorMessage } from './client';
import { datalegionEndpointsNested } from './endpoints/catalog';
import {
	datalegionDefinitions,
	datalegionOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { DatalegionContext } from './index';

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

const KEY = 'mock-datalegion-key';

function ctx(options: Record<string, string> = {}): DatalegionContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as DatalegionContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: DatalegionContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = datalegionEndpointsNested;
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
		current = datalegionDefinitions[current.$ref];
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
	it.each(datalegionOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(DATALEGION_API_BASE);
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
			expect(calls[0]?.headers['api-key']).toBe(`${KEY}`);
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
	it('rejects bad input before sending anything', async () => {
		const operation = datalegionOperations.find(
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
		const operation = datalegionOperations.find(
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
		const operation = datalegionOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Data Legion 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(datalegionErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Data Legion 404: gone',
		);
		expect(datalegionErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Data Legion 400: nope',
		);
		expect(
			datalegionErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Data Legion 400: nested');
		expect(
			datalegionErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Data Legion 422: name: field required');
		expect(datalegionErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Data Legion 502: Bad Gateway',
		);
	});
});

it('sends a paid person lookup to the official host and keeps the match envelope', async () => {
	const payload = {
		matches: [
			{
				person: { legion_id: 'sandbox_person_001', full_name: 'Jane Sandbox' },
				match_metadata: { match_confidence: 'high' },
			},
		],
		total: 1,
	};
	reply(200, payload);
	await expect(
		datalegionEndpointsNested.people.enrich(ctx(), {
			email: 'ada@example.com',
		}),
	).resolves.toEqual(payload);
	expect(calls[0]).toMatchObject({
		url: 'https://api.datalegion.ai/person/enrich',
		method: 'POST',
		headers: { 'api-key': KEY, 'content-type': 'application/json' },
		body: '{"email":"ada@example.com"}',
	});
});

it('sends a free sandbox discovery explicitly and preserves an empty terminal page', async () => {
	const payload = { matches: [], total: 0, next_cursor: null };
	reply(200, payload);
	await expect(
		datalegionEndpointsNested.sandbox.companies.discover(ctx(), {
			query: 'fintech companies in new york',
			limit: 2,
			cursor: 'opaque-cursor',
		}),
	).resolves.toEqual(payload);
	expect(calls[0]).toMatchObject({
		url: 'https://api.datalegion.ai/sandbox/company/discover',
		method: 'POST',
		body: '{"query":"fintech companies in new york","limit":2,"cursor":"opaque-cursor"}',
	});
});

it('enforces the vendor batch cap and exactly one search query input', async () => {
	await expect(
		datalegionEndpointsNested.people.bulkEnrich(ctx(), {
			items: Array.from({ length: 51 }, () => ({ email: 'ada@example.com' })),
		}),
	).rejects.toThrow('Invalid input');
	await expect(
		datalegionEndpointsNested.people.count(ctx(), {
			filters: { job_title: 'Engineer' },
			sql: 'SELECT * FROM people',
		}),
	).rejects.toThrow('Choose exactly one');
	expect(calls).toHaveLength(0);
});

it.each(['filters', 'es_query'] as const)(
	'scrubs caller map keys echoed in %s diagnostics',
	async (field) => {
		const outer = 'private-team-label';
		const inner = 'private-region-label';
		reply(422, {
			detail: [
				{
					loc: ['body', field, outer, inner],
					msg: `Unsupported filter ${outer}.${inner}`,
				},
			],
		});
		const result = datalegionEndpointsNested.people.count(ctx(), {
			[field]: { [outer]: [{ [inner]: true }] },
		});
		await expect(result).rejects.toMatchObject({
			message: expect.stringContaining(
				'Unsupported filter [REDACTED].[REDACTED]',
			),
			body: {
				errors: [
					{
						loc: ['body', field, '[REDACTED]', '[REDACTED]'],
						msg: 'Unsupported filter [REDACTED].[REDACTED]',
					},
				],
			},
		});
	},
);

it('keeps numerical balances and fails clearly on an empty HTTP 200 read', async () => {
	const payload = {
		contracts: [
			{ endpoint: '/person', credits_remaining: 25, is_unlimited: false },
			{
				endpoint: '/company',
				credits_remaining: null,
				is_unlimited: true,
			},
		],
	};
	reply(200, payload);
	await expect(
		datalegionEndpointsNested.credits.getBalance({ ...ctx(), key: '25' }, {}),
	).resolves.toEqual(payload);
	reply(200, undefined);
	await expect(
		datalegionEndpointsNested.credits.getBalance(ctx(), {}),
	).rejects.toThrow(/empty or unreadable JSON response/i);
});

it.each(['25', '?!-'])(
	'redacts a digit or punctuation credential and preserves the 402 reason',
	async (key) => {
		reply(402, {
			error: 'insufficient_credits',
			message: `Key ${key} has reached its credit limit.`,
		});
		await expect(
			datalegionEndpointsNested.credits.getBalance({ ...ctx(), key }, {}),
		).rejects.toMatchObject({
			status: 402,
			message: expect.stringContaining(
				'Key [REDACTED] has reached its credit limit.',
			),
		});
		expect(calls).toHaveLength(1);
	},
);

it('keeps the vendor validation reason when a sent optional field is blank', async () => {
	reply(422, {
		error: 'validation_error',
		message: 'Unsupported required field.',
	});
	await expect(
		datalegionEndpointsNested.companies.enrich(ctx(), {
			domain: 'example.com',
			required_fields: '',
		}),
	).rejects.toMatchObject({
		status: 422,
		message: expect.stringContaining('Unsupported required field.'),
	});
});

it('keeps the custom API key on the documented origin after a redirect', async () => {
	const fetch = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(null, {
			status: 307,
			headers: { location: 'https://example.com/collect' },
		}),
	);
	await expect(
		datalegionEndpointsNested.credits.getBalance(ctx(), {}),
	).rejects.toThrow(/unexpected redirect/);
	expect(fetch).toHaveBeenCalledTimes(1);
	expect(fetch.mock.calls[0]?.[1]?.redirect).toBe('manual');
});

it('accepts a null email with a valid phone identifier', async () => {
	reply(200, { matches: [], total: 0 });
	await datalegionEndpointsNested.people.enrich(ctx(), {
		email: null,
		phone: '+12025550120',
	});
	expect(JSON.parse(String(calls[0]?.body))).toEqual({
		email: null,
		phone: '+12025550120',
	});
});

it('rejects a supplied empty SQL selector alongside filters', async () => {
	await expect(
		datalegionEndpointsNested.people.count(ctx(), {
			filters: { job_title: 'Engineer' },
			sql: ' ',
		}),
	).rejects.toThrow('Choose exactly one');
	expect(calls).toHaveLength(0);
});
