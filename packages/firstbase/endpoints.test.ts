import assert from 'node:assert/strict';
import { ApiError } from 'corsair/http';
import { baseUrlOf, FIRSTBASE_API_BASE, firstbaseErrorMessage } from './client';
import { firstbaseEndpointsNested } from './endpoints/catalog';
import {
	firstbaseDefinitions,
	firstbaseOperations,
} from './endpoints/manifest';
import { queryValue } from './endpoints/operations';
import type { FirstbaseContext } from './index';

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

const KEY = 'mock-firstbase-key';

function ctx(options: Record<string, string> = {}): FirstbaseContext {
	return {
		endpoints: {},
		$getAccountId: () => Promise.resolve('test-account'),
		key: KEY,
		options,
		keys: { get_api_key: () => Promise.resolve(KEY) },
		db: {},
		// `unknown` because a test context fills only the fields the endpoints read.
	} as unknown as FirstbaseContext;
}

// `unknown` because the endpoint tree holds functions of many input types.
type AnyEndpoint = (ctx: FirstbaseContext, input: unknown) => Promise<unknown>;

function endpointFor(id: string): AnyEndpoint {
	// `unknown` because the walk goes through nested groups of endpoints.
	let node: unknown = firstbaseEndpointsNested;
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
		current = firstbaseDefinitions[current.$ref];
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
	it.each(firstbaseOperations.map((o) => [o.id, o] as const))(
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
			const base = new URL(FIRSTBASE_API_BASE);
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
			expect(calls[0]?.headers['authorization']).toBe(`ApiKey ${KEY}`);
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
		for (const o of firstbaseOperations) {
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

	it('uses the baseUrl option for a proxy', async () => {
		expect(baseUrlOf({ key: KEY, options: {} })).toBe(FIRSTBASE_API_BASE);
		expect(
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'https://egress-proxy.acme-support.dev/' },
			}),
		).toBe('https://egress-proxy.acme-support.dev');
		expect(() =>
			baseUrlOf({ key: KEY, options: { baseUrl: 'file:///etc/passwd' } }),
		).toThrow('https URL');
		// The key goes in a header: never over plain http to another host.
		expect(() =>
			baseUrlOf({
				key: KEY,
				options: { baseUrl: 'http://egress-proxy.acme-support.dev' },
			}),
		).toThrow('https URL');
		expect(
			baseUrlOf({ key: KEY, options: { baseUrl: 'http://localhost:8283/' } }),
		).toBe('http://localhost:8283');
	});

	it('rejects bad input before sending anything', async () => {
		const operation = firstbaseOperations.find(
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
		const operation = firstbaseOperations.find(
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
		const operation = firstbaseOperations.find((o) => o.request === 'json');
		assert.ok(operation);
		reply(400, { message: 'bad thing', input: 'echoed secret' });
		const error = await endpointFor(operation.id)(
			ctx(),
			docs.apiExamples[operation.id]?.args ?? {},
		).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		const api = error as ApiError;
		expect(api.status).toBe(400);
		expect(api.message).toBe('Firstbase 400: bad thing');
		expect(JSON.stringify(api.body)).not.toContain('echoed secret');
		expect(api.request.headers).toBeUndefined();
		expect(JSON.stringify(api.request)).not.toContain(KEY);
	});

	it('reads the common error body shapes', () => {
		expect(firstbaseErrorMessage(404, 'Not Found', { message: 'gone' })).toBe(
			'Firstbase 404: gone',
		);
		expect(firstbaseErrorMessage(400, 'Bad', { error: 'nope' })).toBe(
			'Firstbase 400: nope',
		);
		expect(
			firstbaseErrorMessage(400, 'Bad', { error: { message: 'nested' } }),
		).toBe('Firstbase 400: nested');
		expect(
			firstbaseErrorMessage(422, 'Bad', {
				detail: [{ loc: ['body', 'name'], msg: 'field required' }],
			}),
		).toBe('Firstbase 422: name: field required');
		expect(firstbaseErrorMessage(502, 'Bad Gateway', '<html></html>')).toBe(
			'Firstbase 502: Bad Gateway',
		);
	});
});

it('round-trips the public SCIM media type and pagination', async () => {
	const result = {
		schemas: ['urn:ietf:params:scim:api:messages:2.0:ListResponse'],
		totalResults: 0,
		startIndex: 3,
		itemsPerPage: 10,
		Resources: [],
	};
	reply(200, result, 'application/scim+json');
	await expect(
		firstbaseEndpointsNested.people.list(ctx(), {
			startIndex: 3,
			count: 10,
			filter: 'userName eq "synthetic@example.test"',
		}),
	).resolves.toEqual(result);
	expect(calls[0]?.headers.accept).toBe('application/scim+json');
	const url = new URL(calls[0]?.url ?? '');
	expect(url.searchParams.get('startIndex')).toBe('3');
	expect(url.searchParams.get('filter')).toBe(
		'userName eq "synthetic@example.test"',
	);
});

it('sends SCIM create payload as JSON with the SCIM content type', async () => {
	const args = docs.apiExamples['people.create']?.args ?? {};
	const body = { ...args, id: 'b9dcd49e-56fd-4d30-9bcd-d3dbae8c85c1' };
	const response = { ...body };
	reply(201, response, 'application/scim+json');
	await expect(endpointFor('people.create')(ctx(), args)).resolves.toEqual(
		response,
	);
	expect(calls[0]?.headers['content-type']).toBe('application/scim+json');
	expect(JSON.parse(String(calls[0]?.body))).toEqual(args);
});

it('fails a read with a successful HTTP status and no JSON body', async () => {
	reply(200, undefined);
	await expect(
		firstbaseEndpointsNested.regions.list(ctx(), {}),
	).rejects.toThrow('Expected a valid JSON response');
});

it('preserves enum-backed list filters as arrays including the documented kit status', async () => {
	reply(200, []);
	await firstbaseEndpointsNested.returns.list(ctx(), {
		status: ['PENDING', 'RETURN_KIT_SENT'],
	});
	const url = new URL(calls[0]?.url ?? '');
	expect(url.searchParams.getAll('status')).toEqual([
		'PENDING',
		'RETURN_KIT_SENT',
	]);
});

it.each([
	[
		'packages.update',
		{
			slug: 'equipment-package',
			rules: { package: { approvalRequired: true } },
		},
		{ rules: { package: { approvalRequired: true } } },
	],
	[
		'inventoryOrders.update',
		{
			inventoryOrderId: '9c3efafb-101b-4279-a080-74d9ca231598',
			items: [{ id: '9c3efafb-101b-4279-a080-74d9ca231598', delete: true }],
		},
		{ items: [{ id: '9c3efafb-101b-4279-a080-74d9ca231598', delete: true }] },
	],
	[
		'shipmentNotices.update',
		{
			shipmentNoticeId: '9c3efafb-101b-4279-a080-74d9ca231598',
			shipmentNoticePackages: [
				{ id: '9c3efafb-101b-4279-a080-74d9ca231598', delete: true },
			],
		},
		{
			shipmentNoticePackages: [
				{ id: '9c3efafb-101b-4279-a080-74d9ca231598', delete: true },
			],
		},
	],
])(
	'%s sends only the supplied conditional update fields',
	async (id, args, json) => {
		reply(200, {});
		await endpointFor(id)(ctx(), args);
		expect(JSON.parse(String(calls[0]?.body))).toEqual(json);
	},
);

it('sends an ID-only cancellation and preserves explicit null delivery targets', async () => {
	const id = '9c3efafb-101b-4279-a080-74d9ca231598';
	reply(200, {});
	await firstbaseEndpointsNested.orders.update(ctx(), {
		orderId: id,
		products: [{ id, cancelled: true }],
		deliverToPersonId: null,
	});
	expect(JSON.parse(String(calls[0]?.body))).toEqual({
		products: [{ id, cancelled: true }],
		deliverToPersonId: null,
	});
});

it('normalizes inventory deletion details and preserves an explicit null non-delete flag', async () => {
	const id = '9c3efafb-101b-4279-a080-74d9ca231598';
	reply(200, {});
	await firstbaseEndpointsNested.inventoryOrders.update(ctx(), {
		inventoryOrderId: id,
		items: [
			{ id, delete: true, skuId: id, pricingId: id, quantity: 4 },
			{ skuId: id, pricingId: id, quantity: 1, delete: null },
		],
	});
	expect(JSON.parse(String(calls[0]?.body))).toEqual({
		items: [
			{ id, delete: true },
			{ skuId: id, pricingId: id, quantity: 1, delete: null },
		],
	});
});

it.each([
	['orders.update', { orderId: 'order', status: null }],
	[
		'orders.update',
		{
			orderId: 'order',
			deliverToPersonId: 'person',
			deliverToOfficeId: 'office',
		},
	],
	['orders.update', { orderId: 'order', products: [{ vendorSku: 'sku' }] }],
	['packages.update', { slug: 'package', rules: { package: {} } }],
	[
		'inventoryOrders.update',
		{ inventoryOrderId: 'order', items: [{ id: null, delete: true }] },
	],
	[
		'inventoryOrders.update',
		{ inventoryOrderId: 'order', items: [{ id: 'item', quantity: 0 }] },
	],
	[
		'shipmentNotices.update',
		{
			shipmentNoticeId: 'shipment',
			shipmentNoticePackages: [{ id: 'package', shippingCarrier: 'UPS' }],
		},
	],
])('rejects invalid %s updates before fetching', async (id, args) => {
	const fetch = jest.spyOn(globalThis, 'fetch');
	await expect(endpointFor(id)(ctx(), args)).rejects.toThrow();
	expect(fetch).not.toHaveBeenCalled();
});
