import { ApiError } from 'corsair/http';
import {
	baseUrlOf,
	makeTheirstackRequest,
	THEIRSTACK_API_BASE,
	withoutRequestData,
} from './client';
import { theirstackEndpointsNested } from './endpoints/catalog';
import {
	theirstackDefinitions,
	theirstackOperations,
} from './endpoints/manifest';
import { customerMapKeys } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { TheirstackContext } from './index';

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

const KEY = 'mock-theirstack-key';

function ctx(options: Record<string, string> = {}): TheirstackContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as TheirstackContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: TheirstackContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = theirstackEndpointsNested;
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
		current = theirstackDefinitions[current.$ref];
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
	it.each(theirstackOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(THEIRSTACK_API_BASE);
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
		reply(200, {});
		await makeTheirstackRequest(ctx(), {
			method: 'GET',
			path: '/v0/resources/{id}',
			pathParameters: { id: 'a/../b c' },
		});
		expect(calls[0]?.url).toBe(
			`${THEIRSTACK_API_BASE}/v0/resources/a%2F..%2Fb%20c`,
		);
	});

	it('sends a literal location search without double encoding', async () => {
		reply(200, []);
		await theirstackEndpointsNested.catalog.listLocations(ctx(), {
			name: 'New York / Queens',
		});
		expect(calls[0]?.method).toBe('GET');
		expect(new URL(calls[0]?.url ?? '').searchParams.get('name')).toBe(
			'New York / Queens',
		);
	});

	it('uses the baseUrl option for a self-hosted server or proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(THEIRSTACK_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://proxy.example.com/' },
			}),
		).toBe('https://proxy.example.com');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		expect(() =>
			baseUrlOf(ctx({ baseUrl: 'https://proxy.example.com/api?mode=vendor' })),
		).toThrow('query or fragment');
		expect(() =>
			baseUrlOf(ctx({ baseUrl: 'https://proxy.example.com/api#foo' })),
		).toThrow('query or fragment');
		expect(baseUrlOf(ctx({ baseUrl: 'https://proxy.example.com/api/' }))).toBe(
			'https://proxy.example.com/api',
		);
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://proxy.example.com' } }),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = theirstackOperations.find(
			(o) => (o.input.required as string[] | undefined)?.length,
		);
		if (!operation) return;
		reply(200, {});
		await expect(endpointFor(operation.id)(ctx(), {})).rejects.toThrow(
			/Invalid input/,
		);
		expect(calls).toHaveLength(0);
	});
});

describe('responses', () => {
	it('refuses a JSON route that answers something other than JSON', async () => {
		reply(200, new TextEncoder().encode('{malformed'));
		await expect(
			theirstackEndpointsNested.companyLists.delete(ctx(), { list_id: 12 }),
		).rejects.toThrow('valid JSON body');
		expect(calls).toHaveLength(1);
	});

	it('refuses an object route that answers a list', async () => {
		const operation = theirstackOperations.find(
			(o) =>
				o.response === 'json' &&
				!o.emptyOk &&
				resolveSchema(o.output).type === 'object',
		);
		if (!operation) return;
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
	it('omits provider data while preserving status and retry metadata', () => {
		const error = new ApiError(
			{
				method: 'POST',
				url: '/contacts/{id}',
				path: { id: 'customer-id' },
				query: { token: KEY },
				body: { email: 'input@example.test' },
			},
			{
				url: `${THEIRSTACK_API_BASE}/contacts/customer-id?token=${KEY}`,
				ok: false,
				status: 429,
				statusText: 'Result for returned@example.test',
				body: { email: 'returned@example.test' },
			},
			'input@example.test',
			{ retryAfter: 2000 },
		);
		const clean = withoutRequestData(error, THEIRSTACK_API_BASE);
		expect(clean).toBeInstanceOf(ApiError);
		expect(clean.status).toBe(429);
		expect(clean.retryAfter).toBe(2000);
		expect(clean.body).toBeUndefined();
		expect(clean.request).toEqual({ method: 'POST', url: '/contacts/{id}' });
		expect(clean.message).toBe('TheirStack HTTP 429: request failed');
		expect(clean.url).toBe(`${THEIRSTACK_API_BASE}/contacts/{id}?[REDACTED]`);
		expect(JSON.stringify(clean)).not.toMatch(
			/customer-id|example[.]test|mock-/,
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

	it('sends a single-attempt request once, even on a 429', async () => {
		reply(429, { message: 'daily limit reached' });
		const error = await makeTheirstackRequest(
			{ key: 'k', options: {} },
			{ method: 'GET', path: '/single-attempt', singleAttempt: true },
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('marks every single-attempt route in the manifest', async () => {
		const operation = theirstackOperations.find((o) => o.singleAttempt);
		if (!operation) return;
		reply(429, { message: 'daily limit reached' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect((error as ApiError).status).toBe(429);
		expect(calls).toHaveLength(1);
	});

	it('refuses an HTML page on a text route', async () => {
		const operation = theirstackOperations.find((o) => o.response === 'text');
		if (!operation) return;
		reply(200, '<html>login</html>', 'text/html');
		await expect(
			endpointFor(operation.id)(
				ctx(),
				docs.apiExamples[operation.id]?.args ?? {},
			),
		).rejects.toThrow(/not text/);
	});
});

it('surfaces a spent daily job quota immediately', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		new Response(JSON.stringify({ detail: 'Too Many Requests' }), {
			status: 429,
			headers: {
				'Content-Type': 'application/json',
				'Retry-After': '3600',
				RateLimit: '"per-minute";r=7;t=60, "per-day";r=0;t=3600',
			},
		}),
	);
	await expect(
		theirstackEndpointsNested.jobs.search(ctx(), {
			posted_at_max_age_days: 7,
		}),
	).rejects.toMatchObject({ status: 429, retryAfter: 3_600_000 });
	expect(fetchMock).toHaveBeenCalledTimes(1);
});

it('retries a short job search throttle', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(
			new Response(null, {
				status: 429,
				headers: {
					'Retry-After': '0',
					RateLimit: '"per-minute";r=0;t=1, "per-day";r=300;t=3600',
				},
			}),
		)
		.mockResolvedValueOnce(new Response(JSON.stringify({ data: [] })));
	await expect(
		theirstackEndpointsNested.jobs.search(ctx(), {
			posted_at_max_age_days: 7,
		}),
	).resolves.toEqual({ data: [] });
	expect(fetchMock).toHaveBeenCalledTimes(2);
});
