import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	MILLIONPHONES_API_BASE,
	millionphonesErrorMessage,
	withoutRequestData,
} from './client';
import { millionphonesEndpointsNested } from './endpoints/catalog';
import {
	millionphonesDefinitions,
	millionphonesOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { MillionphonesContext } from './index';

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

const KEY = 'mock-millionphones-key';

function ctx(options: Record<string, string> = {}): MillionphonesContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as MillionphonesContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (
	ctx: MillionphonesContext,
	input: unknown,
) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = millionphonesEndpointsNested;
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
		current = millionphonesDefinitions[current.$ref];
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
	it.each(millionphonesOperations.map((o) => [o.id, o] as const))(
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
			if (operation.response === 'empty') {
				expect(result).toEqual({ success: true });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(MILLIONPHONES_API_BASE);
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
			expect(calls[0]?.headers['x-api-key']).toBe(`${KEY}`);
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
		for (const o of millionphonesOperations) {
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
		const operation = millionphonesOperations.find(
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
		const operation = millionphonesOperations.find(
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
		const operation = millionphonesOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('MillionPhones 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(
			millionphonesErrorMessage(404, 'Not Found', { message: 'gone' }),
		).toBe('MillionPhones 404: gone');
		expect(millionphonesErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'MillionPhones 400: nope',
		);
		expect(
			millionphonesErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('MillionPhones 400: nested');
		expect(
			millionphonesErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('MillionPhones 422: name: field required');
		expect(millionphonesErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'MillionPhones 502: Bad Gateway',
		);
	});
});

it('sends an individual phone lookup with the documented query and API key header', async () => {
	reply(200, {
		phone_numbers: [],
		candidates: [],
		total_matches: 0,
		credits_charged: 0,
	});
	await expect(
		millionphonesEndpointsNested.phones.find(ctx(), {
			social_url: 'williamhgates',
			verifiedOnly: true,
		}),
	).resolves.toMatchObject({ phone_numbers: [], credits_charged: 0 });
	expect(calls).toHaveLength(1);
	expect(calls[0]).toMatchObject({
		method: 'GET',
		url: 'https://millionphones.com/v1/phone?social_url=williamhgates&verifiedOnly=true',
		headers: { 'x-api-key': KEY },
	});
});

it('uses repeated query parameters and follows the returned people search cursor', async () => {
	reply(200, {
		results: [
			{ anonymous: true, title: 'VP of Engineering', company_name: 'Acme' },
		],
		page: 1,
		page_size: 25,
		total_results: 26,
		next_cursor: 'second-page',
	});
	const first = await millionphonesEndpointsNested.people.search(ctx(), {
		country: ['US', 'CA'],
		page_size: 25,
	});
	expect(first.results?.[0]?.anonymous).toBe(true);
	expect(first.next_cursor).toBe('second-page');
	reply(200, {
		results: [],
		page: 2,
		page_size: 25,
		total_results: 26,
		next_cursor: null,
	});
	await expect(
		millionphonesEndpointsNested.people.search(ctx(), {
			country: ['US', 'CA'],
			cursor: first.next_cursor ?? undefined,
			page_size: 25,
		}),
	).resolves.toMatchObject({ next_cursor: null });
	expect(calls.map(({ url, method }) => [method, url])).toEqual([
		[
			'GET',
			'https://millionphones.com/v1/search/people?country=US&country=CA&page_size=25',
		],
		[
			'GET',
			'https://millionphones.com/v1/search/people?country=US&country=CA&cursor=second-page&page_size=25',
		],
	]);
});

it('creates a table and deletes it with the documented methods', async () => {
	const table = { id: 'a1b2c3d4e5f6', name: 'Q3 fintech VPs' };
	reply(201, { table });
	await expect(
		millionphonesEndpointsNested.tables.create(ctx(), { name: table.name }),
	).resolves.toMatchObject({ table });
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'https://millionphones.com/v1/tables',
		body: '{"name":"Q3 fintech VPs"}',
	});
	reply(200, { deleted: true, table, rows_deleted: 1 });
	await expect(
		millionphonesEndpointsNested.tables.delete(ctx(), { id: table.id }),
	).resolves.toMatchObject({ deleted: true });
	expect(calls[1]).toMatchObject({
		method: 'DELETE',
		url: 'https://millionphones.com/v1/tables/a1b2c3d4e5f6',
	});
});

it('submits a background enrichment and obtains progress from the table', async () => {
	const job = {
		id: 'job-31',
		status: 'running',
		total_rows: 2,
		processed_rows: 0,
		unlocked_rows: 0,
		not_found_rows: 0,
		failed_rows: 0,
		pause_reason: null,
	};
	reply(202, { job });
	await expect(
		millionphonesEndpointsNested.tables.startEnrichment(ctx(), {
			id: 'a1b2c3d4e5f6',
		}),
	).resolves.toMatchObject({ job });
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'https://millionphones.com/v1/tables/a1b2c3d4e5f6/enrich',
	});
	reply(200, {
		table: {
			id: 'a1b2c3d4e5f6',
			name: 'Q3 fintech VPs',
			active_job: { ...job, status: 'done' },
		},
		rows: [],
		next_cursor: null,
	});
	await expect(
		millionphonesEndpointsNested.tables.get(ctx(), { id: 'a1b2c3d4e5f6' }),
	).resolves.toMatchObject({ table: { active_job: { status: 'done' } } });
});

it('preserves the documented error reason and code without reflecting an enum or exposing the key', async () => {
	const key = '!?-';
	reply(403, {
		error: {
			code: 'PAID_PLAN_REQUIRED',
			message: `Saving a search is available on paid plans. Key ${key}.`,
			billing_url: 'https://millionphones.com/billing',
		},
	});
	await expect(
		millionphonesEndpointsNested.people.saveSearch(
			{ ...ctx(), key },
			{ sort: 'seniority', direction: 'desc', limit: 25 },
		),
	).rejects.toMatchObject({
		status: 403,
		message: expect.stringContaining(
			'Saving a search is available on paid plans. Key [REDACTED]. (PAID_PLAN_REQUIRED)',
		),
	});
});

it('retains an ordinary numeric balance that equals a digit-only key', async () => {
	reply(200, { remaining: 487, used: 13, plan: 'free' });
	await expect(
		millionphonesEndpointsNested.credits.getBalance(
			{ ...ctx(), key: '487' },
			{},
		),
	).resolves.toEqual({ remaining: 487, used: 13, plan: 'free' });
});

it('rejects empty credit responses and preserves an error from an empty search cursor', async () => {
	reply(200, undefined);
	await expect(
		millionphonesEndpointsNested.credits.getBalance(ctx(), {}),
	).rejects.toThrow(/empty or unreadable JSON response/);
	reply(400, {
		error: { code: 'INVALID_CURSOR', message: 'Malformed cursor.' },
	});
	await expect(
		millionphonesEndpointsNested.people.search(ctx(), { cursor: '' }),
	).rejects.toThrow('MillionPhones 400: Malformed cursor. (INVALID_CURSOR)');
});

it('leaves the diagnostic intact when an empty credential field was echoed in request data', () => {
	const api = new ApiError(
		{ method: 'GET', url: '/credits', headers: { 'x-api-key': '' } },
		{
			url: 'https://millionphones.com/v1/credits',
			ok: false,
			status: 401,
			statusText: '',
			body: { error: 'Invalid key.' },
		},
		'HTTP 401',
	);
	expect(withoutRequestData(api).message).toBe(
		'MillionPhones 401: Invalid key.',
	);
});

it('rejects a missing lookup identity and an unknown filter before fetch', async () => {
	await expect(
		millionphonesEndpointsNested.phones.find(ctx(), {}),
	).rejects.toThrow(/Provide social_url/);
	await expect(
		millionphonesEndpointsNested.people.saveSearch(ctx(), {
			seniorities: ['VP'],
		} as never),
	).rejects.toThrow(/unknown field/);
	expect(calls).toHaveLength(0);
});

it('sends a scalar company name or domain', async () => {
	for (const [name, value] of [
		['name', 'Example Company'],
		['domain', 'example.org'],
	] as const) {
		reply(200, { results: [], domain_results: [] });
		await millionphonesEndpointsNested.companies.find(ctx(), { [name]: value });
		expect(new URL(calls.at(-1)?.url ?? '').searchParams.get(name)).toBe(value);
	}
});

it('redacts short personal names inside a vendor diagnostic', async () => {
	reply(400, {
		error: {
			code: 'INVALID_REQUEST',
			message: 'No match for Jo Li at example.org',
		},
	});
	await expect(
		millionphonesEndpointsNested.phones.find(ctx(), {
			first_name: 'Jo',
			last_name: 'Li',
			company_domain: 'example.org',
		}),
	).rejects.toMatchObject({
		status: 400,
		message: expect.stringContaining(
			'No match for [REDACTED] [REDACTED] at [REDACTED]',
		),
	});
});

it('does not retry after exhausting the daily feedback allowance', async () => {
	reply(429, {
		error: {
			code: 'FEEDBACK_LIMIT',
			message: 'Daily feedback allowance exhausted.',
		},
	});
	await expect(
		millionphonesEndpointsNested.phones.submitFeedback(
			ctx(),
			docs.apiExamples['phones.submitFeedback']!.args as never,
		),
	).rejects.toMatchObject({ status: 429 });
	expect(calls).toHaveLength(1);
});

it('rejects invalid API key header characters before constructing request headers', async () => {
	const operation = millionphonesOperations[0]!;
	await expect(
		endpointFor(operation.id)(
			{ ...ctx(), key: 'bad\nkey' },
			docs.apiExamples[operation.id]?.args ?? {},
		),
	).rejects.toThrow(/^API key contains invalid header characters$/);
	expect(calls).toHaveLength(0);
});

it('normalizes permitted surrounding key whitespace without exposing it', async () => {
	const operation = millionphonesOperations[0]!;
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
