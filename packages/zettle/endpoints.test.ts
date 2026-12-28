import { createCorsair } from 'corsair/core';
import { zettleEndpointsNested } from './endpoints/catalog';
import { zettleDefinitions, zettleOperations } from './endpoints/manifest';
import type { ZettleContext } from './index';
import { zettle } from './index';

const docs = require('./plugin-docs.yaml') as {
	apiExamples: Record<string, { args: Record<string, unknown> }>;
};
const mockKey = 'mock-pos-access-token';
const product = '65314d7e-5f0f-11ec-bf63-0242ac130002';
const variant = '78194842-5f0f-11ec-bf63-0242ac130002';
const context = { key: mockKey, options: {} } as ZettleContext;
const hosts: Record<string, string> = {
	account: 'oauth.zettle.com',
	finance: 'finance.izettle.com',
	inventory: 'inventory.izettle.com',
	products: 'products.izettle.com',
	purchases: 'purchase.izettle.com',
	subscriptions: 'pusher.izettle.com',
};

function endpointFor(id: string) {
	let endpoint: unknown = zettleEndpointsNested;
	for (const part of id.split('.'))
		endpoint = (endpoint as Record<string, unknown>)[part];
	return endpoint as (ctx: ZettleContext, input: unknown) => Promise<unknown>;
}

function responseOf(output?: Record<string, unknown>): unknown {
	if (typeof output?.$ref === 'string')
		return responseOf(
			(zettleDefinitions as Record<string, Record<string, unknown>>)[
				output.$ref
			],
		);
	const properties = output?.properties as Record<string, unknown> | undefined;
	if (properties?.stock || properties?.productUuids) return [];
	if (output?.type === 'array') return [];
	if (output?.type === 'number' || output?.type === 'integer') return 0;
	if (output?.type === 'string') return 'ok';
	return {};
}

describe('PayPal Point of Sale contract', () => {
	afterEach(() => jest.restoreAllMocks());

	it.each(zettleOperations.map((op) => [op.id, op] as const))(
		'%s uses its documented service and route',
		async (id, op) => {
			const response =
				op.response === 'empty'
					? new Response(null, { status: 204 })
					: Response.json(responseOf(op.output));
			const fetchMock = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(response);
			const args = docs.apiExamples[id]?.args ?? {};
			await endpointFor(id)(context, args);
			const [raw, init] = fetchMock.mock.calls[0] ?? [];
			const url = new URL(String(raw));
			const path = op.path.replace(/\{([^}]+)\}/g, (_, field: string) =>
				encodeURIComponent(String(args[field])),
			);
			expect(url.hostname).toBe(hosts[id.split('.')[0] ?? '']);
			expect(url.pathname).toBe(path);
			expect(init?.method).toBe(op.method);
			expect(new Headers(init?.headers).get('Authorization')).toBe(
				`Bearer ${mockKey}`,
			);
		},
	);

	it.each(['', ' ', '-'])(
		'keeps the provider reason intact for punctuation-only product name %j',
		async (name) => {
			jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValueOnce(
					Response.json(
						{ message: 'Product name is required.' },
						{ status: 400 },
					),
				);
			const c = createCorsair({ plugins: [zettle({ accessToken: mockKey })] });
			await expect(
				c.zettle.api.products.create({
					uuid: product,
					name,
					variants: [{ uuid: variant }],
				}),
			).rejects.toMatchObject({
				status: 400,
				message: 'Zettle 400: Product name is required.',
			});
		},
	);

	it('masks subscription signing keys in reads and preserves opaque purchase cursors', async () => {
		const cursor = 'cursor+/==';
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json([{ signingKey: 'mock-exposed-key', status: 'ACTIVE' }]),
			)
			.mockResolvedValueOnce(
				Response.json({ lastPurchaseHash: cursor, purchases: [] }),
			);
		const c = createCorsair({ plugins: [zettle({ accessToken: mockKey })] });
		await expect(c.zettle.api.subscriptions.list({})).resolves.toEqual([
			{ signingKey: '[REDACTED]', status: 'ACTIVE' },
		]);
		await expect(
			c.zettle.api.purchases.list({ lastPurchaseHash: cursor }),
		).resolves.toMatchObject({ lastPurchaseHash: cursor });
		expect(
			new URL(String(fetchMock.mock.calls[1]?.[0])).searchParams.get(
				'lastPurchaseHash',
			),
		).toBe(cursor);
	});

	it('exposes the same-route inventory cursor and sends selected products as a raw array', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json([], {
					headers: {
						Link: `<https://inventory.izettle.com/v3/stock?cursor=${variant}&limit=100>; rel="next"`,
					},
				}),
			)
			.mockResolvedValueOnce(Response.json([]));
		const c = createCorsair({ plugins: [zettle({ accessToken: mockKey })] });
		await expect(
			c.zettle.api.inventory.listStock({ limit: 100 }),
		).resolves.toEqual({ stock: [], nextCursor: variant });
		await expect(
			c.zettle.api.inventory.getSelectedBalances({
				inventoryUuid: variant,
				productUuids: [product],
			}),
		).resolves.toEqual([]);
		expect(fetchMock.mock.calls[1]?.[1]?.body).toBe(JSON.stringify([product]));
	});

	it('sends the product ETag and returns the updated product', async () => {
		const fetchMock = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				Response.json({ uuid: product, description: 'Updated' }),
			);
		const c = createCorsair({ plugins: [zettle({ accessToken: mockKey })] });
		await expect(
			c.zettle.api.products.update({
				productUuid: product,
				ifNoneMatch: '"previous"',
				description: 'Updated',
			}),
		).resolves.toEqual({ uuid: product, description: 'Updated' });
		const sent = fetchMock.mock.calls[0]?.[1];
		expect(new Headers(sent?.headers).get('If-None-Match')).toBe('"previous"');
		expect(JSON.parse(String(sent?.body))).toEqual({
			uuid: product,
			description: 'Updated',
		});
	});

	it('returns the successful write status and masks the raw answer', async () => {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				new Response('unrecognized response ' + mockKey, { status: 202 }),
			);
		const c = createCorsair({ plugins: [zettle({ accessToken: mockKey })] });
		await expect(
			c.zettle.api.products.update({ productUuid: product, description: null }),
		).resolves.toEqual({
			success: true,
			status: 202,
			body: 'unrecognized response [REDACTED]',
		});
	});
});

/** JSON as it stands inside a text, and inside a text in that one. */
const inside = (text: string, times: number): string =>
	times ? inside(JSON.stringify(text).slice(1, -1), times - 1) : text;
const outside = (text: string, times: number): string =>
	times ? outside(JSON.parse(`"${text}"`), times - 1) : text;
/** With a word in front, because JSON alone comes back as a record. */
async function hide(body: string) {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(`said ${body}`, { status: 202 }));
	const c = createCorsair({ plugins: [zettle({ accessToken: mockKey })] });
	const reply = await c.zettle.api.products.update({
		productUuid: product,
		description: null,
	});
	return String(Object(reply).body).slice(5);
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

it('preserves next-page cursors for product stock and tracking pages', async () => {
	const ret = (path: string, body: unknown) =>
		Response.json(body, {
			headers: {
				Link: `<https://inventory.izettle.com${path}?cursor=${variant}&limit=10>; rel="next"`,
			},
		});
	const fetchMock = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(ret(`/v3/stock/${variant}/products/${product}`, []))
		.mockResolvedValueOnce(ret('/v3/products', [product]));
	const c = createCorsair({ plugins: [zettle({ accessToken: mockKey })] });
	await expect(
		c.zettle.api.inventory.getProductBalance({
			inventoryUuid: variant,
			productUuid: product,
			cursor: product,
		}),
	).resolves.toEqual({ stock: [], nextCursor: variant });
	await expect(
		c.zettle.api.inventory.listTrackedProducts({ limit: 10 }),
	).resolves.toEqual({ productUuids: [product], nextCursor: variant });
	expect(
		new URL(String(fetchMock.mock.calls[0]?.[0])).searchParams.get('cursor'),
	).toBe(product);
});
