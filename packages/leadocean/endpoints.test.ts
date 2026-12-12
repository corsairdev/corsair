import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import {
	LEADOCEAN_API_BASE,
	leadoceanErrorMessage,
	withoutRequestData,
} from './client';
import { leadoceanEndpointsNested } from './endpoints/catalog';
import {
	leadoceanDefinitions,
	leadoceanOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { LeadoceanContext } from './index';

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

const KEY = 'mock-leadocean-key';

function ctx(options: Record<string, string> = {}): LeadoceanContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as LeadoceanContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: LeadoceanContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = leadoceanEndpointsNested;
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
		current = leadoceanDefinitions[current.$ref];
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
	it.each(leadoceanOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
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
			const url = new URL(String(calls[0]?.url));
			const base = new URL(LEADOCEAN_API_BASE);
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
		for (const o of leadoceanOperations) {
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
		const operation = leadoceanOperations.find(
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
		const operation = leadoceanOperations.find(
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
		const operation = leadoceanOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('LeadOcean 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(leadoceanErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'LeadOcean 404: gone',
		);
		expect(leadoceanErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'LeadOcean 400: nope',
		);
		expect(
			leadoceanErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('LeadOcean 400: nested');
		expect(
			leadoceanErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('LeadOcean 422: name: field required');
		expect(leadoceanErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'LeadOcean 502: Bad Gateway',
		);
	});
});

const exportId = '45ab3ae7-e8f9-4bac-9db1-107035946e42';
const exportReady = { id: exportId, status: 'done', rows: 2, billed: 2 };
const searchPage = {
	success: true,
	data: [],
	meta: { count: 0, limit: 25, total: 26, nextCursor: 'next-page' },
};

it('sends a free count with the two values required by the vendor', async () => {
	reply(200, {
		success: true,
		data: [],
		meta: { total: 312, countOnly: true },
	});
	await expect(
		leadoceanEndpointsNested.people.count(ctx(), {
			title: ['Sales'],
			country: ['US'],
		}),
	).resolves.toMatchObject({ data: [], meta: { total: 312, countOnly: true } });
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'https://api.leadocean.io/v1/search',
		headers: { 'x-api-key': KEY },
		body: '{"title":["Sales"],"country":["US"],"count":true,"limit":1}',
	});
});

it('follows the people search cursor with the same filters and order', async () => {
	const input: Parameters<typeof leadoceanEndpointsNested.people.search>[1] = {
		title: ['Sales'],
		country: ['US'],
		order: 'stable' as const,
		limit: 25,
	};
	reply(200, searchPage);
	const first = await leadoceanEndpointsNested.people.search(ctx(), input);
	expect(first.meta?.nextCursor).toBe('next-page');
	reply(200, { ...searchPage, meta: { ...searchPage.meta, nextCursor: null } });
	await expect(
		leadoceanEndpointsNested.people.search(ctx(), {
			...input,
			cursor: first.meta?.nextCursor ?? undefined,
		}),
	).resolves.toMatchObject({ meta: { nextCursor: null } });
	expect(calls).toHaveLength(2);
	expect(calls[1]).toMatchObject({
		url: 'https://api.leadocean.io/v1/people/search',
		method: 'POST',
	});
	expect(JSON.parse(String(calls[1]?.body))).toEqual({
		...input,
		cursor: 'next-page',
	});
});

it('submits, reads, downloads and cancels exports through the authenticated API', async () => {
	const filters = { title: ['Sales'], country: ['US'] };
	reply(202, {
		success: true,
		data: { id: exportId, status: 'queued', requested: 25 },
	});
	await expect(
		leadoceanEndpointsNested.exports.start(ctx(), { filters, limit: 25 }),
	).resolves.toMatchObject({ data: { id: exportId } });
	expect(calls[0]).toMatchObject({
		method: 'POST',
		url: 'https://api.leadocean.io/v1/exports',
		body: '{"filters":{"title":["Sales"],"country":["US"]},"limit":25}',
	});
	reply(200, {
		success: true,
		data: {
			...exportReady,
			downloadUrl: `https://api.leadocean.io/v1/exports/${exportId}/download?t=private-download-token`,
		},
	});
	const ready = await leadoceanEndpointsNested.exports.get(ctx(), {
		id: exportId,
	});
	expect(ready.data).toEqual(exportReady);
	const csv = 'title,company\nVP Sales,Acme\n';
	reply(200, csv, 'text/csv');
	const file = await leadoceanEndpointsNested.exports.download(ctx(), {
		id: exportId,
	});
	expect(file).toEqual(
		expect.objectContaining({ contentType: 'text/csv', text: csv }),
	);
	expect(calls[2]).toMatchObject({
		url: `https://api.leadocean.io/v1/exports/${exportId}/download`,
		method: 'GET',
		headers: { 'x-api-key': KEY },
	});
	reply(200, { success: true, data: { id: exportId, status: 'cancelled' } });
	await expect(
		leadoceanEndpointsNested.exports.cancel(ctx(), { id: exportId }),
	).resolves.toMatchObject({ data: { status: 'cancelled' } });
	expect(calls[3]).toMatchObject({
		method: 'DELETE',
		url: `https://api.leadocean.io/v1/exports/${exportId}`,
	});
});

it('preserves a vendor quota code and returns without replaying the request', async () => {
	reply(429, {
		success: false,
		error: {
			code: 'key_quota',
			message: 'This key reached its period quota.',
			details: { resetsAt: '2026-12-13T00:00:00Z' },
		},
	});
	await expect(
		leadoceanEndpointsNested.account.get(ctx(), {}),
	).rejects.toMatchObject({
		status: 429,
		message: expect.stringContaining(
			'This key reached its period quota. (key_quota)',
		),
	});
	expect(calls).toHaveLength(1);
});

it.each([
	'export_limit_daily',
	'export_limit_monthly',
	'export_limit_week',
	'limit_reached',
])(
	'stops after a quota rejection of an export submission (%s)',
	async (code) => {
		reply(429, {
			success: false,
			error: { code, message: 'Export quota exhausted.' },
		});
		await expect(
			leadoceanEndpointsNested.exports.start(ctx(), {
				filters: { title: ['Engineer'] },
				limit: 1,
			}),
		).rejects.toMatchObject({ status: 429 });
		expect(calls).toHaveLength(1);
	},
);

it.each(['25', '?!-'])(
	'masks the whole key in provider error text while keeping the reason',
	async (key) => {
		reply(400, {
			success: false,
			error: { code: 'invalid_request', message: `Key ${key} was rejected.` },
		});
		await expect(
			leadoceanEndpointsNested.account.get({ ...ctx(), key }, {}),
		).rejects.toMatchObject({
			status: 400,
			message: 'LeadOcean 400: Key [REDACTED] was rejected. (invalid_request)',
		});
	},
);

it('preserves parsed numeric quota counters and fails when a documented read has no body', async () => {
	reply(200, { success: true, data: { remaining: 25 } });
	await expect(
		leadoceanEndpointsNested.account.get({ ...ctx(), key: '25' }, {}),
	).resolves.toMatchObject({ data: { remaining: 25 } });
	reply(200, undefined);
	await expect(leadoceanEndpointsNested.account.get(ctx(), {})).rejects.toThrow(
		/empty or unreadable JSON response/,
	);
});

it('leaves empty sent text and an empty credential unmarked in the provider reason', () => {
	const error = new ApiError(
		{
			method: 'POST',
			url: '/v1/people/search',
			headers: { 'x-api-key': '' },
			body: { q: '' },
		},
		{
			url: 'https://api.leadocean.io/v1/people/search',
			ok: false,
			status: 400,
			statusText: '',
			body: { error: { message: 'Check the filter.' } },
		},
		'HTTP 400',
	);
	expect(withoutRequestData(error).message).toBe(
		'LeadOcean 400: Check the filter.',
	);
});

it('rejects invalid API key header characters before constructing request headers', async () => {
	const operation = leadoceanOperations[0]!;
	await expect(
		endpointFor(operation.id)(
			{ ...ctx(), key: 'bad\nkey' },
			docs.apiExamples[operation.id]?.args ?? {},
		),
	).rejects.toThrow(/^API key contains invalid header characters$/);
	expect(calls).toHaveLength(0);
});

it('normalizes permitted surrounding key whitespace without exposing it', async () => {
	const operation = leadoceanOperations[0]!;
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
