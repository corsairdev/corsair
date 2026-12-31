import { createCorsair } from 'corsair/core';
import { encodeCredential } from './client';
import {
	walmartEndpointMeta,
	walmartEndpointsNested,
} from './endpoints/catalog';
import { walmartOperations } from './endpoints/manifest';
import { getWalmartInputSchema } from './endpoints/openapi-schema';
import type { WalmartContext } from './index';
import { walmart } from './index';

const docs = require('./plugin-docs.yaml') as {
	// Example arguments come from the docs JSON and differ per operation, so their values stay unknown.
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
// Recorded Walmart replies: each operation's shape differs, and the output schema under test is what checks them.
const examples: Record<string, unknown> = require('./response-examples.json');
const merchantToken = 'mock-walmart-access-token';
const reportId = '2ae33c9d-fdf7-40e3-9123-9a73fec09adb';
const context = {
	key: encodeCredential({ accessToken: merchantToken }),
	options: {},
} as WalmartContext;

function endpointFor(id: string) {
	// Walked by a dotted operation id at runtime, so the nesting has no static type until the leaf is reached.
	let endpoint: unknown = walmartEndpointsNested;
	for (const part of id.split('.'))
		endpoint = (endpoint as Record<string, unknown>)[part];
	return endpoint as (ctx: WalmartContext, input: unknown) => Promise<unknown>;
}

describe('Walmart Marketplace contract', () => {
	afterEach(() => jest.restoreAllMocks());

	it.each(
		walmartOperations.map((operation) => [operation.id, operation] as const),
	)(
		'%s sends the documented method, path, and credential',
		async (id, operation) => {
			const fetchMock = jest.spyOn(globalThis, 'fetch');
			if (id === 'reports.download') {
				fetchMock.mockResolvedValueOnce(
					Response.json({
						downloadURL:
							'https://marketplace.walmartapis.com/v3/reports/getReport/inventory/spec.zip?signature=mock-signature',
					}),
				);
			}
			if (operation.response === 'file') {
				fetchMock.mockResolvedValueOnce(
					new Response(new Uint8Array([80, 75, 3, 4]), {
						headers: { 'content-type': 'application/zip' },
					}),
				);
			} else {
				const fixtures: Record<string, object> = {
					'inventory.get': {
						sku: 'MUG',
						quantity: { unit: 'EACH', amount: 1 },
					},
					'inventory.update': {
						sku: 'MUG',
						quantity: { unit: 'EACH', amount: 1 },
					},
					'items.getTaxonomy': { itemTaxonomy: {} },
					'items.list': { ItemResponse: [] },
					'items.retire': { sku: 'MUG' },
					'orders.get': {
						purchaseOrderId: 'mock-order',
						orderLines: {},
						shippingInfo: {},
					},
					'returns.list': {
						meta: { limit: 10, nextCursor: '', totalCount: 0 },
						returnOrders: [],
					},
				};
				fetchMock.mockResolvedValueOnce(
					Response.json(examples[id] ?? fixtures[id] ?? {}),
				);
			}
			const args = docs.apiExamples[id]?.args ?? {};
			const simulation = id.startsWith('simulations.');
			const result = await endpointFor(id)(
				simulation
					? {
							...context,
							key: encodeCredential({
								accessToken: merchantToken,
								sandbox: true,
							}),
						}
					: context,
				args,
			);
			if (examples[id] !== undefined) expect(result).toEqual(examples[id]);
			expect(result).toBeDefined();
			expect(fetchMock).toHaveBeenCalledTimes(
				id === 'reports.download' ? 2 : 1,
			);
			const [raw, init] = fetchMock.mock.calls[0] ?? [];
			const url = new URL(String(raw));
			const path = operation.path.replace(/\{([^}]+)\}/g, (_, field: string) =>
				encodeURIComponent(String(args[field])),
			);
			expect(url.hostname).toBe(
				simulation ? 'sandbox.walmartapis.com' : 'marketplace.walmartapis.com',
			);
			const headers = new Headers(init?.headers);
			if (simulation) expect(headers.get('WM_SANDBOX')).toBe('v2');
			for (const [key, value] of Object.entries(operation.fixedQuery ?? {}))
				expect(url.searchParams.get(key)).toBe(value);
			for (const [key, value] of Object.entries(operation.fixedHeaders ?? {}))
				expect(headers.get(key)).toBe(value);
			const properties = operation.input.properties as Record<
				string,
				Record<string, string>
			>;
			// Body fields vary by operation; the operation's input schema validates them.
			const body: Record<string, unknown> = {};
			for (const [key, value] of Object.entries(args)) {
				const field = properties[key] ?? {};
				const name = field['x-corsair-name'] ?? key;
				switch (field['x-corsair-in']) {
					case 'query':
						expect(url.searchParams.get(name)).toBe(String(value));
						break;
					case 'header':
						expect(headers.get(field['x-corsair-header'] ?? name)).toBe(
							String(value),
						);
						break;
					case 'path':
					case 'rawBody':
						break;
					default:
						body[name] = value;
				}
			}
			if (
				operation.request === 'json' &&
				!['orders.refundLines', 'inventory.update'].includes(id)
			) {
				expect(JSON.parse(String(init?.body))).toEqual(
					operation.bodyField ? args[operation.bodyField] : body,
				);
			}
			if (operation.request === 'multipart') {
				expect(init?.body).toBeInstanceOf(FormData);
				for (const key of Object.keys(body))
					expect((init?.body as FormData).has(key)).toBe(true);
			}
			expect(url.pathname).toBe(path);
			expect(init?.method).toBe(operation.method);
			expect(new Headers(init?.headers).get('WM_SEC.ACCESS_TOKEN')).toBe(
				merchantToken,
			);
		},
	);

	it.each(['', ' ', '-'])(
		'preserves machine code and diagnostic text for punctuation-only SKU %j',
		async (sku) => {
			const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
				Response.json(
					{
						error: [
							{ code: 'INVALID_SKU', description: 'A valid SKU is required.' },
						],
					},
					{ status: 400 },
				),
			);
			const c = createCorsair({
				plugins: [walmart({ accessToken: merchantToken })],
			});
			await expect(c.walmart.api.inventory.get({ sku })).rejects.toMatchObject({
				status: 400,
				message: 'Walmart 400: INVALID_SKU: A valid SKU is required.',
			});
			expect(
				new URL(String(fetchMock.mock.calls[0]?.[0])).searchParams.get('sku'),
			).toBe(sku);
		},
	);

	it('copies one inventory SKU into the query and the JSON body', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json({ sku: 'MUG / Blue' }));
		const c = createCorsair({
			plugins: [walmart({ accessToken: merchantToken })],
		});
		await c.walmart.api.inventory.update({
			sku: 'MUG / Blue',
			quantity: { amount: 7, unit: 'EACH' },
		});
		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(new URL(String(url)).searchParams.get('sku')).toBe('MUG / Blue');
		expect(JSON.parse(String(init?.body))).toEqual({
			sku: 'MUG / Blue',
			quantity: { amount: 7, unit: 'EACH' },
		});
	});

	it('downloads report bytes without forwarding the API token or returning the signed URL', async () => {
		const target =
			'https://marketplace.walmartapis.com/v3/reports/getReport/catalog/items.csv?signature=mock-signature';
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ downloadURL: target, requestStatus: 'READY' }),
			)
			.mockResolvedValueOnce(
				new Response('sku,price\nMUG-BLUE,10\n', {
					headers: { 'content-type': 'text/csv' },
				}),
			);
		const c = createCorsair({
			plugins: [walmart({ accessToken: merchantToken })],
		});
		const file = await c.walmart.api.reports.download({ requestId: reportId });
		expect(file).toMatchObject({ contentType: 'text/csv', byteLength: 22 });
		expect(JSON.stringify(file)).not.toContain('mock-signature');
		expect(String(fetchMock.mock.calls[1]?.[0])).toBe(target);
		expect(
			new Headers(fetchMock.mock.calls[1]?.[1]?.headers).has(
				'WM_SEC.ACCESS_TOKEN',
			),
		).toBe(false);
	});

	it('rejects a report URL outside the current Walmart environment before a second fetch', async () => {
		const fetchMock = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json({
				downloadURL:
					'https://marketplace.walmartapis.com/v3/reports/getReport/catalog/items.csv',
			}),
		);
		const c = createCorsair({
			plugins: [walmart({ accessToken: merchantToken, sandbox: true })],
		});
		await expect(
			c.walmart.api.reports.download({ requestId: reportId }),
		).rejects.toThrow('outside the Marketplace report service');
		expect(fetchMock).toHaveBeenCalledTimes(1);
	});

	it('keeps refund operations destructive', () => {
		expect(walmartEndpointMeta['orders.refundLines'].riskLevel).toBe(
			'destructive',
		);
		expect(walmartEndpointMeta['returns.issueRefund'].riskLevel).toBe(
			'destructive',
		);
	});

	it('masks a malformed write answer and preserves successful completion', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response(`unexpected payload ${merchantToken}`, { status: 202 }),
			);
		const c = createCorsair({
			plugins: [walmart({ accessToken: merchantToken })],
		});
		await expect(
			c.walmart.api.orders.acknowledge({ purchaseOrderId: '2802123876439' }),
		).resolves.toEqual({
			success: true,
			status: 202,
			body: 'unexpected payload [REDACTED]',
		});
	});
});

it.each([
	'inventory.listWfs',
	'inventory.listLegacyWfs',
	'wfs.getInventoryLog',
	'wfs.listShipmentErrors',
	'wfs.listShipmentItems',
	'wfs.listShipments',
])('keeps only documented numeric pagination headers for %s', async (id) => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			headers: {
				totalCount: '27',
				limit: 10,
				offset: 20,
				authorization: 'mock-sensitive',
			},
			payload: { inventory: [] },
		}),
	);
	await expect(
		endpointFor(id)(context, docs.apiExamples[id]?.args),
	).resolves.toEqual({
		headers: { totalCount: '27', limit: 10, offset: 20 },
		payload: { inventory: [] },
	});
});

it('requires one tracking form while validating shipment status fields', () => {
	const schema = getWalmartInputSchema('orders.shipLines');
	const input = docs.apiExamples['orders.shipLines']?.args as {
		orderShipment: {
			orderLines: {
				orderLine: [
					{ orderLineStatuses: { orderLineStatus: [Record<string, unknown>] } },
				];
			};
		};
	};
	expect(schema.safeParse(input).success).toBe(true);
	const edited = structuredClone(input);
	const status =
		edited.orderShipment.orderLines.orderLine[0].orderLineStatuses
			.orderLineStatus[0];
	status.trackingPackages = [];
	expect(schema.safeParse(edited).success).toBe(false);
	status.trackingPackages = undefined;
	status.trackingInfo = undefined;
	expect(schema.safeParse(edited).success).toBe(false);
});

it('retains the fulfillment address on an authenticated order read', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			purchaseOrderId: 'mock-order-123',
			shippingInfo: { postalAddress: { address1: 'Mock fulfillment address' } },
		}),
	);
	const c = createCorsair({
		plugins: [walmart({ accessToken: merchantToken })],
	});
	await expect(
		c.walmart.api.orders.get({ purchaseOrderId: 'mock-order-123' }),
	).resolves.toMatchObject({
		shippingInfo: { postalAddress: { address1: 'Mock fulfillment address' } },
	});
});

it.each(['items.getSpec', 'items.searchCatalog', 'prices.getInsights'])(
	'rejects an HTML reply from read-only POST %s',
	async (id) => {
		expect(
			walmartEndpointMeta[id as keyof typeof walmartEndpointMeta].riskLevel,
		).toBe('read');
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response('<html>Unavailable</html>'));
		await expect(
			endpointFor(id)(context, docs.apiExamples[id]?.args),
		).rejects.toThrow('response did not match its documented schema');
	},
);

it('downloads a report from Walmart’s sandbox asset service without forwarding credentials', async () => {
	const target =
		'https://sandbox-assets.walmartapis.com/reports/mock-report.csv';
	const fetch = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ downloadUrl: target }))
		.mockResolvedValueOnce(
			new Response('sku\nMUG\n', { headers: { 'content-type': 'text/csv' } }),
		);
	const corsair = createCorsair({
		plugins: [walmart({ accessToken: merchantToken, sandbox: true })],
	});
	await expect(
		corsair.walmart.api.reports.download({ requestId: reportId }),
	).resolves.toMatchObject({
		contentType: 'text/csv',
	});
	expect(String(fetch.mock.calls[1]?.[0])).toBe(target);
	expect(
		new Headers(fetch.mock.calls[1]?.[1]?.headers).has('WM_SEC.ACCESS_TOKEN'),
	).toBe(false);
});

it('blocks sandbox simulations on production accounts before sending a request', async () => {
	const fetchMock = jest.spyOn(globalThis, 'fetch');
	await expect(
		endpointFor('simulations.listItems')(context, {}),
	).rejects.toThrow('sandbox credentials');
	expect(fetchMock).not.toHaveBeenCalled();
});

it('keeps credentials out of a drifted response', async () => {
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
		Response.json({
			ItemResponse: { sku: 'MUG', password: 'hidden', note: merchantToken },
		}),
	);
	await expect(endpointFor('items.list')(context, {})).resolves.toEqual({
		ItemResponse: { sku: 'MUG', note: '[REDACTED]' },
	});
});

/** JSON as it stands inside a text, and inside a text in that one. */
const inside = (text: string, times: number): string =>
	times ? inside(JSON.stringify(text).slice(1, -1), times - 1) : text;
const outside = (text: string, times: number): string =>
	times ? outside(JSON.parse(`"${text}"`), times - 1) : text;
async function hide(note: string) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ ItemResponse: { note } }));
	const reply = await endpointFor('items.list')(context, {});
	return String(Object(reply).ItemResponse.note);
}

describe.each([0, 1, 2])('JSON escaped %i times', (times) => {
	it.each([
		'open sesame',
		'prefix,SecretTail9',
		'a"SECRETTAIL',
		"a'SECRETTAIL",
		'ends\\',
		'',
		'[REDACTED]',
	])('hides all of the password %j and nothing else', async (password) => {
		const record = { user: 'bob', password, id: 1 };
		const shown = await hide(inside(JSON.stringify(record), times));
		expect(JSON.parse(outside(shown, times))).toEqual({
			...record,
			password: '[REDACTED]',
		});
		expect(await hide(shown)).toBe(shown);
	});
});

it('routes shipping migration and Walmart+ enrollment to distinct program feeds', async () => {
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json({ feedId: 'queued' }));
	for (const [id, requestType] of [
		['simplifiedShipping.migrateOffers', 'SHIPPING_CONFIG'],
		['walmartPlus.enroll', 'WALMART_PLUS_SFF'],
	] as const) {
		await endpointFor(id)(context, docs.apiExamples[id]?.args);
		const url = new URL(String(fetchMock.mock.calls.at(-1)?.[0]));
		expect(url.pathname).toBe('/v3/feeds');
		expect(Object.fromEntries(url.searchParams)).toEqual({
			feedType: 'PROGRAM_ACTIONS',
			requestType,
		});
	}
});
