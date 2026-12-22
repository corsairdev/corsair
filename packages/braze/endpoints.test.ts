import { ApiError } from 'corsair/http';
import {
	BRAZE_API_BASE,
	baseUrlOf,
	brazeErrorMessage,
	makeBrazeRequest,
	withoutRequestData,
} from './client';
import { brazeEndpointsNested } from './endpoints/catalog';
import { brazeDefinitions, brazeOperations } from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { BrazeContext } from './index';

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

const KEY = 'fixture-credential';

function ctx(options: Record<string, string> = {}): BrazeContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as BrazeContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: BrazeContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = brazeEndpointsNested;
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
		current = brazeDefinitions[current.$ref];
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
	it.each(brazeOperations.map((o) => [o.id, o] as const))(
		'%s sends its documented method, route and auth',
		async (id, operation) => {
			const output = resolveSchema(operation.output);
			if (operation.response === 'file') {
				reply(200, new Uint8Array([80, 75, 3, 4]), 'application/octet-stream');
			} else if (operation.response === 'text') {
				reply(200, '# profile', 'text/markdown');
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
			const base = new URL(BRAZE_API_BASE);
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
		for (const o of brazeOperations) {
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
		if (!found) return;
		const [id, field] = found;
		reply(200, {});
		const args = { ...(docs.apiExamples[id]?.args ?? {}) };
		args[field] = 'a/../b c';
		await endpointFor(id)(ctx(), args).catch(() => undefined);
		expect(calls[0]?.url).toContain('a%2F..%2Fb%20c');
	});

	it('uses the documented Braze REST instance for the default tenant', () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(BRAZE_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://rest.fra-02.braze.eu/' },
			}),
		).toBe('https://rest.fra-02.braze.eu');
		expect(
			baseUrlOf({
				key: KEY,
				tenantId: 'other-workspace',
				options: { baseUrl: 'https://rest.fra-02.braze.eu/' },
			}),
		).toBe(BRAZE_API_BASE);
	});

	it.each([
		'https://hooks.northwind.test',
		'https://rest.iad-01.braze.com.hooks.northwind.test',
		'http://rest.iad-01.braze.com',
		'https://rest.iad-01.braze.com:8443',
		'https://rest.iad-01.braze.com/alternative',
	])('rejects a non-REST origin %s', (baseUrl) => {
		expect(() => baseUrlOf({ key: KEY, options: { baseUrl } })).toThrow(
			'documented Braze REST instance',
		);
	});

	it('rejects bad input before sending anything', async () => {
		const operation = brazeOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		expect(operation).toBeDefined();
		if (!operation) throw new Error('Expected a matching operation');
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses an object route that answers a list', async () => {
		const operation = brazeOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		);
		expect(operation).toBeDefined();
		if (!operation) throw new Error('Expected a matching operation');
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
		const operation = brazeOperations.find((o) => o.request === 'json');
		expect(operation).toBeDefined();
		if (!operation) throw new Error('Expected a matching operation');
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Braze 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('scrubs sent strings and the key from the error body', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/things/{id}',
				path: { id: 'thing-42' },
				body: { content: 'my private memory about Ada' },
			},
			{
				url: `${BRAZE_API_BASE}/things/thing-42`,
				ok: false,
				status: 422,
				statusText: 'Unprocessable',
				body: {
					detail: `bad content my private memory about Ada for thing-42 with ${KEY}`,
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY);
		const text = JSON.stringify(clean.body);
		expect(text).not.toContain('my private memory');
		expect(text).not.toContain('thing-42');
		expect(text).not.toContain(KEY);
		expect(clean.url).toBe(`${BRAZE_API_BASE}/things/{id}`);
		expect(clean.status).toBe(422);
	});

	it('scrubs file names and map keys the caller chose', () => {
		const form = new FormData();
		form.append('note', 'quarterly plan');
		form.append(
			'file',
			new File([new Uint8Array([1])], 'alice@example.test.pdf'),
		);
		const error = new ApiError(
			{ method: 'POST', url: '/upload', formData: undefined, body: form },
			{
				url: `${BRAZE_API_BASE}/upload`,
				ok: false,
				status: 400,
				statusText: 'Bad',
				body: {
					message:
						'alice@example.test.pdf rejected; key bob@example.test unknown; quarterly plan',
				},
			},
			'x',
		);
		const clean = withoutRequestData(error, KEY, BRAZE_API_BASE, [
			'bob@example.test',
		]);
		expect(clean.message).not.toContain('alice@example.test');
		expect(clean.message).not.toContain('bob@example.test');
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
				metadata: { 'carol@example.test': 'y' },
			}),
		).toEqual(['carol@example.test']);
	});

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makeBrazeRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('reads the common error body shapes', () => {
		expect(brazeErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Braze 404: gone',
		);
		expect(brazeErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Braze 400: nope',
		);
		expect(
			brazeErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Braze 400: nested');
		expect(
			brazeErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Braze 422: name: field required');
		expect(brazeErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Braze 502: Bad Gateway',
		);
	});
});

it('exposes the next catalog cursor from the Link header', async () => {
	const list = brazeEndpointsNested.catalogItems.list;
	const first = { items: [{ id: 'sku-1', title: 'Mug' }], message: 'success' };
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			Response.json(first, {
				headers: {
					Link: '<https://rest.iad-01.braze.com/catalogs/products/items?cursor=page%2B2>; rel="next"',
				},
			}),
		)
		.mockResolvedValueOnce(Response.json({ items: [], message: 'success' }));
	const page = await list(ctx(), { catalog_name: 'products' });
	expect(page).toEqual({ ...first, nextCursor: 'page+2' });
	await expect(
		list(ctx(), {
			catalog_name: 'products',
			cursor: page.nextCursor ?? undefined,
		}),
	).resolves.toMatchObject({ items: [], nextCursor: null });
	expect(fetch.mock.calls.map(([url]) => String(url))).toEqual([
		'https://rest.iad-01.braze.com/catalogs/products/items',
		'https://rest.iad-01.braze.com/catalogs/products/items?cursor=page%2B2',
	]);
});

const integrationId = '7dc5aa07-e25c-40f0-a8e9-483958c982f5';
const linkPages = [
	{
		call: (cursor?: string) =>
			brazeEndpointsNested.events.listDetails(ctx(), { cursor }),
		path: '/events',
		body: { events: [{ name: 'purchase_completed' }], message: 'success' },
	},
	{
		call: (cursor?: string) =>
			brazeEndpointsNested.customAttributes.list(ctx(), { cursor }),
		path: '/custom_attributes',
		body: {
			attributes: [{ name: 'loyalty_tier', data_type: 'string' }],
			message: 'success',
		},
	},
	{
		call: (cursor?: string) =>
			brazeEndpointsNested.cdi.listIntegrations(ctx(), { cursor }),
		path: '/cdi/integrations',
		body: { results: [], message: 'success' },
	},
	{
		call: (cursor?: string) =>
			brazeEndpointsNested.cdi.listJobSyncStatuses(ctx(), {
				integration_id: integrationId,
				cursor,
			}),
		path: `/cdi/integrations/${integrationId}/job_sync_status`,
		body: {
			results: [{ job_status: 'success', rows_synced: 42 }],
			message: 'success',
		},
	},
];

it.each(linkPages)(
	'follows the documented Link cursor for $path',
	async ({ call, path, body }) => {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(body, {
					headers: {
						Link: `<${path}?cursor=c2tpcDoxMDA%3D>; rel="next"`,
					},
				}),
			)
			.mockResolvedValueOnce(
				Response.json(body, {
					headers: {
						Link: `<${path}?cursor=c2tpcDow>; rel="prev"`,
					},
				}),
			);
		const page = await call();
		expect(page).toEqual({ ...body, nextCursor: 'c2tpcDoxMDA=' });
		await expect(call(page.nextCursor ?? undefined)).resolves.toEqual({
			...body,
			nextCursor: null,
		});
		expect(
			fetch.mock.calls.map(([url, init]) => [String(url), init?.method]),
		).toEqual([
			[`https://rest.iad-01.braze.com${path}`, 'GET'],
			[`https://rest.iad-01.braze.com${path}?cursor=c2tpcDoxMDA%3D`, 'GET'],
		]);
	},
);

it('waits for the documented Braze reset timestamp on a header-paged read', async () => {
	const now = Date.UTC(2026, 11, 8, 9);
	jest.useFakeTimers({ now });
	try {
		const fetch = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json(
					{ message: 'Rate limit exceeded' },
					{
						status: 429,
						headers: { 'X-RateLimit-Reset': String(now / 1000 + 3) },
					},
				),
			)
			.mockResolvedValueOnce(Response.json({ events: [], message: 'success' }));
		const page = brazeEndpointsNested.events.listDetails(ctx(), {});
		await jest.advanceTimersByTimeAsync(2000);
		expect(fetch).toHaveBeenCalledTimes(1);
		await jest.advanceTimersByTimeAsync(1000);
		await expect(page).resolves.toMatchObject({ events: [], nextCursor: null });
		expect(fetch).toHaveBeenCalledTimes(2);
	} finally {
		jest.useRealTimers();
	}
});
