import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { FORTNOX_API_BASE, fortnoxErrorMessage } from './client';
import { fortnoxEndpointsNested } from './endpoints/catalog';
import { fortnoxDefinitions, fortnoxOperations } from './endpoints/manifest';
import { getFortnoxInputSchema } from './endpoints/openapi-schema';
import { queryValue } from './endpoints/operations';
import type { FortnoxContext } from './index';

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

const KEY = 'mock-fortnox-key';

function ctx(options: Record<string, string> = {}): FortnoxContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as FortnoxContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: FortnoxContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = fortnoxEndpointsNested;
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
		current = fortnoxDefinitions[current.$ref];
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
	it.each(fortnoxOperations.map((o) => [o.id, o] as const))(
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
				expect(result).toEqual({ success: true, status: 204 });
			}
			const url = new URL(String(calls[0]?.url));
			const base = new URL(FORTNOX_API_BASE);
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
	it('rejects bad input before sending anything', async () => {
		const operation = fortnoxOperations.find(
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

describe('errors', () => {
	it('keeps the status and reason and drops the request data', async () => {
		const operation = fortnoxOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Fortnox 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(fortnoxErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Fortnox 404: gone',
		);
		expect(fortnoxErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Fortnox 400: nope',
		);
		expect(
			fortnoxErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Fortnox 400: nested');
		expect(
			fortnoxErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Fortnox 422: name: field required');
		expect(fortnoxErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Fortnox 502: Bad Gateway',
		);
	});
});

it('sends an article price patch without requiring the original description', async () => {
	reply(200, { Article: { ArticleNumber: '001', SalesPrice: 12 } });
	await endpointFor('articles.update')(ctx(), {
		ArticleNumber: '001',
		Article: { SalesPrice: 12 },
	});
	expect(JSON.parse(String(calls.at(-1)?.body))).toEqual({
		Article: { SalesPrice: 12 },
	});
});

it('checks quantities only when bundle price adjustment is requested', () => {
	const schema = getFortnoxInputSchema('articles.calculateBundlePrices');
	const standard = {
		BundleSubItem: { AmountInBundle: 2, SalesPriceInBundle: 0 },
	};
	const adjustment = { Quantity: 1, BundleSubItem: { PriceAdjustment: true } };
	const data = (subRows: unknown[]) => ({
		BundlePriceCalculation: {
			Rows: [{ Price: 12, Bundle: { SubRows: subRows } }],
		},
	});
	expect(schema.safeParse(data([standard])).success).toBe(true);
	expect(schema.safeParse(data([standard, adjustment])).success).toBe(false);
	expect(schema.safeParse(data([{ BundleSubItem: {} }])).success).toBe(false);
});

it('keeps the provider reason when a diagnostic path contains an object', () => {
	expect(
		fortnoxErrorMessage(429, 'Too Many Requests', {
			detail: [
				{ loc: ['body', { toString: null }, 'Price'], msg: 'Try again' },
			],
		}),
	).toContain('Price: Try again');
});

it('keeps the bundle quantities sent as strings by Fortnox', async () => {
	reply(200, {
		Article: {
			ArticleNumber: '001',
			Bundle: { SubItems: [{ ArticleNumber: '002', Quantity: '2' }] },
		},
	});
	await expect(
		endpointFor('articles.get')(ctx(), { ArticleNumber: '001' }),
	).resolves.toMatchObject({
		Article: { Bundle: { SubItems: [{ Quantity: '2' }] } },
	});
});

it('takes a manual subitem price only when the price is present', () => {
	const schema = getFortnoxInputSchema('articles.calculateBundlePrices');
	const BundleSubItem = {
		AmountInBundle: 2,
		SalesPriceInBundle: 150,
		UserPrice: true,
	};
	const args = (row: Record<string, unknown>) => ({
		BundlePriceCalculation: {
			Rows: [{ Price: 1100, Bundle: { SubRows: [{ ...row, BundleSubItem }] } }],
		},
	});
	expect(schema.safeParse(args({ Price: 150 })).success).toBe(true);
	expect(schema.safeParse(args({})).success).toBe(false);
});
