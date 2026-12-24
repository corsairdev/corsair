import { AuthMissingError, createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { reason } from './client';
import { gelato, gelatoEndpointSchemas } from './index';

const key = 'mock-credential';
const plugin = gelato({ key: 'option' });
const { db, cleanup } = createTestDatabase();
const { gelato: account } = createCorsair({
	plugins: [plugin],
	database: db,
	kek: Buffer.alloc(32, 7).toString('base64'),
});
beforeAll(async () => {
	await createIntegrationAndAccount(db, 'gelato');
	await account.keys.issue_new_dek();

	await account.keys.set_api_key(key);
});
afterAll(cleanup);
type Fixture = {
	id: keyof typeof gelatoEndpointSchemas;
	args: Record<string, unknown>;
	method: string;
	path: string;
	body: object | null;
	response: object;
	status: number;
	risk: string;
};
const cases = require('./wire-cases.json') as Fixture[];
type Call = (args: object) => Promise<unknown>;
function invoke(test: Fixture) {
	const [group, name] = test.id.split('.');
	// Fixture names select different signatures at runtime. The cases check the wire request and result.
	const tree = account.api as unknown as Record<string, Record<string, Call>>;
	const call = group && name ? tree[group]?.[name] : undefined;
	if (!call) throw new Error('Unknown endpoint');
	return call(test.args);
}
const first = cases[0] as Fixture;
it('covers the complete API surface', () =>
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(gelatoEndpointSchemas).sort(),
	));
it.each(cases)('$id sends the documented request', async (c) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(c.response, { status: c.status }));
	await expect(invoke(c)).resolves.toEqual(c.response);
	expect(plugin.endpointMeta?.[c.id]?.riskLevel).toBe(c.risk);
	expect(fetcher).toHaveBeenCalledTimes(1);
	const [url, sent] = fetcher.mock.lastCall ?? [];
	const base = c.id.startsWith('orders.')
		? 'https://order.gelatoapis.com/v4'
		: c.id === 'shipping.methods'
			? 'https://shipment.gelatoapis.com/v1'
			: /^(stores|templates)\./.test(c.id)
				? 'https://ecommerce.gelatoapis.com/v1'
				: 'https://product.gelatoapis.com/v3';
	expect(url).toBe(base + c.path);
	expect(sent).toMatchObject({
		method: c.method,
		redirect: 'manual',
		credentials: 'omit',
	});
	const headers = new Headers({
		Accept: 'application/json',
		'X-API-KEY': '' + key,
	});
	if (c.body) headers.set('Content-Type', 'application/json');
	expect(Object.fromEntries(new Headers(sent?.headers))).toEqual(
		Object.fromEntries(headers),
	);
	expect(
		sent?.body === undefined ? null : JSON.parse(String(sent.body)),
	).toEqual(c.body);
});
it.each(cases)('$id rejects empty responses without replay', async (c) => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(new Response(null));
	await expect(invoke(c)).rejects.toThrow(/empty/);
	expect(fetcher).toHaveBeenCalledTimes(1);
});
it('rejects unknown inputs before transport', async () => {
	await expect(
		invoke({ ...first, args: { ...first.args, extra: '' } }),
	).rejects.toThrow(/Invalid/);
});
it.each([302, 429, 503])(
	'retains HTTP %i without leaking echoed data',
	async (status) => {
		const fetcher = jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
			Response.json(
				{ message: key + ' person@example.org' },
				{
					status,
					headers: { 'Retry-After': '90', Location: 'https://example.org' },
				},
			),
		);
		await expect(invoke(first)).rejects.toMatchObject({
			status,
			retryAfter: 90000,
			message: expect.not.stringMatching(/mock-credential|example/),
		});
		expect(fetcher).toHaveBeenCalledTimes(1);
	},
);
it('bounds read retries', async () => {
	const fetcher = jest.spyOn(globalThis, 'fetch');
	for (let i = 0; i < 4; i++)
		fetcher.mockResolvedValueOnce(
			new Response(null, { status: 429, headers: { 'Retry-After': '0' } }),
		);
	await expect(invoke(first)).rejects.toMatchObject({ status: 429 });
	expect(fetcher).toHaveBeenCalledTimes(4);
});
// Shapes recorded from a live Gelato account on 2026-12-23.
function reply(id: Fixture['id'], body: object) {
	const fixture = cases.find((c) => c.id === id);
	if (!fixture) throw new Error('Unknown fixture');
	jest.spyOn(globalThis, 'fetch').mockResolvedValueOnce(Response.json(body));
	return invoke(fixture);
}
it('reads the catalog list Gelato wraps in data', async () => {
	await expect(
		reply('catalogs.list', {
			data: [
				{
					catalogUid: 'acrylic',
					title: 'Acrylic Print',
					productAttributes: [],
				},
				{ catalogUid: 'apparel', title: 'Apparel', productAttributes: [] },
			],
			pagination: { total: 2, offset: 3 },
		}),
	).resolves.toEqual({
		data: [
			{ catalogUid: 'acrylic', title: 'Acrylic Print' },
			{ catalogUid: 'apparel', title: 'Apparel' },
		],
		pagination: { total: 2, offset: 3 },
	});
});
it('returns attribute values as a list when Gelato keys them by UID', async () => {
	const keyed = {
		productAttributeValueUid: 'apparel_product',
		title: 'apparel_product',
	};
	const untitled = { productAttributeValueUid: 'custom', title: '' };
	await expect(
		reply('catalogs.get', {
			catalogUid: 'baby-clothing',
			title: 'Baby clothing',
			productAttributes: [
				{
					productAttributeUid: 'ProductModel',
					title: 'ProductModel',
					values: { apparel_product: keyed },
				},
				{
					productAttributeUid: 'PagesCount',
					title: 'PagesCount',
					values: [untitled],
				},
			],
		}),
	).resolves.toMatchObject({
		productAttributes: [{ values: [keyed] }, { values: [untitled] }],
	});
});
// Recorded on 2026-12-24. 116 of 306 quotes over the whole catalog looked like this.
it('says a product is out of stock, and what printing it costs', async () => {
	const quote = {
		orderReferenceId: 'q1',
		quotes: [
			{
				id: '1acdf5d6-6654-4531-83ed-07b7e7d90a1b',
				itemReferenceIds: ['i1'],
				fulfillmentCountry: 'DE',
				products: [
					{
						itemReferenceId: 'i1',
						productUid: 'frame_and_poster_product',
						quantity: 1,
						price: 0,
						currency: 'EUR',
					},
				],
				shipmentMethods: [
					{
						shipmentMethodUid: 'api_out_of_stock',
						name: 'Standard delivery',
						type: null,
						price: null,
						currency: 'EUR',
						minDeliveryDays: 5,
						maxDeliveryDays: 10,
						isPrivate: true,
						isBusiness: true,
					},
				],
			},
		],
		errors: [],
	};
	await expect(reply('orders.quote', quote)).resolves.toEqual(quote);
});
it('keeps products whose weight Gelato leaves empty', async () => {
	const product = {
		productUid: 'wallpaper_product',
		attributes: { ProductStatus: 'activated' },
		weight: { value: null, measureUnit: null },
	};
	await expect(
		reply('products.search', { products: [product], hits: {} }),
	).resolves.toEqual({ products: [product] });
});
// Gelato's docs leave these out: fields that are empty until a product is
// published, and fields it sends without listing them.
it('keeps every field of a store product, documented or not', async () => {
	const unpublished = {
		id: '2c078c4b-434c-4d57-8afb-1b41780d97a3',
		externalId: null,
		title: 'Poster',
		status: 'created',
		publishedAt: null,
		isReadyToPublish: true,
		productImages: [],
		variants: [
			{ id: 'v1', title: 'A4', productUid: null, connectionStatus: 'ignored' },
		],
	};
	await expect(reply('stores.getProduct', unpublished)).resolves.toEqual(
		unpublished,
	);
	const products = [unpublished, { id: 'without-variants' }];
	await expect(reply('stores.listProducts', { products })).resolves.toEqual({
		products,
	});
	const stores = [
		{ id: 's1', name: 'My shop', platform: 'wix' },
		{ name: null },
	];
	await expect(reply('stores.list', { stores })).resolves.toEqual({ stores });
});
it('sends only the store paging the caller asked for', async () => {
	const fetcher = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ products: [] }));
	await expect(
		account.api.stores.listProducts({ storeId: 's1' }),
	).resolves.toEqual({ products: [] });
	expect(fetcher.mock.lastCall?.[0]).toBe(
		'https://ecommerce.gelatoapis.com/v1/stores/s1/products',
	);
});
it.each(['../x', 'a/b', 'a?b', '..', ''])(
	'refuses %p as a store or product ID before sending',
	async (bad) => {
		const wire = jest.spyOn(globalThis, 'fetch');
		for (const args of [
			{ storeId: bad, productId: 'p1' },
			{ storeId: 's1', productId: bad },
		])
			await expect(account.api.stores.getProduct(args)).rejects.toThrow(
				/Invalid Gelato/,
			);
		await expect(
			account.api.stores.listProducts({ storeId: bad }),
		).rejects.toThrow(/Invalid Gelato/);
		expect(wire).not.toHaveBeenCalled();
	},
);
it('returns the tracking of an order and none of the bookkeeping', async () => {
	const kept = {
		id: '37365096-6628-4538-a9c2-fbf9892deb85',
		orderReferenceId: 'print-51',
		orderType: 'order',
		fulfillmentStatus: 'shipped',
		refusalReason: null,
		storeId: '90365096-6628-4538-a9c2-fbf9892deb46',
		shipment: {
			shipmentMethodName: 'UPS Surepost',
			packages: [
				{
					id: '4a771ca0-7de4-4f0b-a7d4-9c952093af6c',
					orderItemIds: ['0549170c-bd7d-4d43-b7a1-34c855e6aefb'],
					trackingCode: '12345678990',
					trackingUrl: 'https://example.com/track/12345678990',
				},
			],
		},
	};
	await expect(
		reply('orders.get', {
			...kept,
			clientId: 'internal',
			processingLog: [{ note: 'internal' }],
		}),
	).resolves.toEqual(kept);
});
it('never places an order while editing one', async () => {
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const id of ['orders.updateDraft', 'orders.updateDraftItems'] as const) {
		const c = cases.find((c) => c.id === id)!;
		const body = (c.args.body ?? {}) as object;
		for (const args of [
			{ ...c.args, body: { ...body, orderType: 'order' } },
			{ ...c.args, orderType: 'order' },
		])
			await expect(invoke({ ...c, args })).rejects.toThrow(/Invalid Gelato/);
		wire.mockResolvedValueOnce(Response.json(c.response));
		await invoke(c);
		expect(JSON.parse(String(wire.mock.lastCall?.[1]?.body)).orderType).toBe(
			'draft',
		);
	}
	expect(wire).toHaveBeenCalledTimes(2);
});
it('does not take a product Gelato kept for deleted', async () => {
	const c = cases.find((c) => c.id === 'stores.deleteProduct')!;
	for (const body of ['Cant delete product.', { error: { code: 7 } }]) {
		jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(body, { status: 200 }));
		await expect(invoke(c)).rejects.toThrow(/Check the outcome/);
	}
});
it.each([
	['stores.updateProduct', 'externalId'],
	['stores.updateProduct', 'productVariantOptions'],
	['stores.updateProduct', 'description'],
	['stores.updateProduct', 'tags'],
	['stores.createProductFromTemplate', 'publishProduct'],
] as const)(
	'%s asks for %s, which Gelato would clear or decide',
	async (id, field) => {
		const c = cases.find((c) => c.id === id)!;
		const { [field]: _left, ...body } = c.args.body as Record<string, unknown>;
		const wire = jest.spyOn(globalThis, 'fetch');
		await expect(invoke({ ...c, args: { ...c.args, body } })).rejects.toThrow(
			/Invalid Gelato/,
		);
		expect(wire).not.toHaveBeenCalled();
	},
);
it('sends back the product fields this plugin does not name', async () => {
	const c = cases.find((c) => c.id === 'stores.updateProduct')!;
	const body = { ...(c.args.body as object), collectionsIds: ['c1'] };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(c.response));
	await invoke({ ...c, args: { ...c.args, body } });
	expect(JSON.parse(String(wire.mock.lastCall?.[1]?.body))).toEqual(body);
});
it('rejects malformed success', async () => {
	jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json({ error: 'failed' }));
	await expect(invoke(first)).rejects.toThrow(/Invalid/);
});
it.each(['', '123', '!!!'])(
	'bounds and filters error text, case %#',
	(value) => {
		const start = Date.now();
		expect(reason({ message: 'a'.repeat(80000) + value }, value, 400)).toBe(
			'Invalid request',
		);
		expect(reason({ message: 'Validation failed' }, value, 422)).toBe(
			'Validation failed',
		);
		expect(Date.now() - start).toBeLessThan(process.env.CI ? 10000 : 100);
	},
);
it.each([true, false])(
	'isolates selected, legacy and named accounts with storage %s',
	async (storage) => {
		// These fixtures deliberately omit SDK state to test missing storage and legacy account selection.
		const build = plugin.keyBuilder;
		if (!build) throw new Error('Missing key builder');
		type Context = Parameters<typeof build>[0];
		const scope = (tenantId: string, selected?: boolean, saved?: string) =>
			({
				tenantId,
				...(selected === undefined ? {} : { hasExplicitAccount: selected }),
				keys: storage ? { get_api_key: async () => saved ?? null } : undefined,
			}) as unknown as Context;
		for (const ctx of [
			scope('default', true),
			scope('default'),
			scope('other', false),
		])
			await expect(build(ctx, 'endpoint')).rejects.toBeInstanceOf(
				AuthMissingError,
			);
		await expect(build(scope('default', false), 'endpoint')).resolves.toBe(
			'option',
		);
		if (storage)
			await expect(
				build(scope('default', true, key), 'endpoint'),
			).resolves.toBe('' + key);
	},
);

it.each(['123', '!!!'])(
	'preserves numeric responses for unusual credentials, case %#',
	async (value) => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(Response.json(first.response));
		const { db, cleanup } = createTestDatabase();
		try {
			await createIntegrationAndAccount(db, 'gelato');
			const { gelato: account } = createCorsair({
				plugins: [gelato()],
				database: db,
				kek: Buffer.alloc(32, 4).toString('base64'),
			});
			await account.keys.issue_new_dek();

			await account.keys.set_api_key(value);
			const [group, name] = first.id.split('.');
			const tree = account.api as unknown as Record<
				string,
				Record<string, Call>
			>;
			const call = group && name ? tree[group]?.[name] : undefined;
			if (!call) throw new Error('Missing smoke operation');
			await expect(call(first.args)).resolves.toEqual(first.response);
			expect(
				new Headers(fetcher.mock.lastCall?.[1]?.headers).get('X-API-KEY'),
			).toBe('' + value);
		} finally {
			cleanup();
		}
	},
);
const mutation = cases.find((c) => c.risk !== 'read');
if (mutation)
	it('does not replay an ambiguous write failure', async () => {
		const fetcher = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response(null, { status: 503 }));
		await expect(invoke(mutation)).rejects.toMatchObject({ status: 503 });
		expect(fetcher).toHaveBeenCalledTimes(1);
	});

it.each(['orders.quote', 'orders.createDraft'] as const)(
	'validates Brazilian recipients before sending %s',
	async (id) => {
		const fixture = cases.find((c) => c.id === id)!;
		const field = id === 'orders.quote' ? 'recipient' : 'shippingAddress';
		const base = JSON.parse(JSON.stringify(fixture.args));
		const recipient = { ...base.body[field], country: 'BR', state: 'SP' };
		const send = (extra: object) =>
			invoke({
				...fixture,
				args: { body: { ...base.body, [field]: { ...recipient, ...extra } } },
			});
		const wire = jest.spyOn(globalThis, 'fetch');
		const personal = { federalTaxId: 'mock-cpf' };
		const business = {
			federalTaxId: 'mock-cnpj',
			isBusiness: true,
			stateTaxId: 'mock-ie',
			registrationStateCode: 'SP',
		};
		for (const input of [
			{},
			{ ...personal, isBusiness: true },
			{ ...business, stateTaxId: undefined },
			{ ...business, registrationStateCode: undefined },
			{ ...business, isBusiness: undefined },
		]) {
			await expect(send(input)).rejects.toThrow(/Invalid Gelato/);
		}
		expect(wire).not.toHaveBeenCalled();
		for (const input of [personal, business]) {
			wire.mockResolvedValueOnce(
				Response.json(fixture.response, { status: fixture.status }),
			);
			await expect(send(input)).resolves.toEqual(fixture.response);
			expect(
				JSON.parse(String(wire.mock.calls.at(-1)?.[1]?.body))[field],
			).toEqual({ ...recipient, ...input });
		}
	},
);
it('redacts invalid filter keys and malformed artwork URLs before transport', async () => {
	const secret = 'person@example.org';
	const wire = jest.spyOn(globalThis, 'fetch');
	for (const id of ['products.search', 'orders.quote', 'orders.createDraft']) {
		const fixture = cases.find((c) => c.id === id)!;
		const args = JSON.parse(JSON.stringify(fixture.args));
		if (id === 'products.search')
			args.body.attributeFilters = { [secret]: ['hor'] };
		else
			(args.body.products ?? args.body.items)[0].files[0].url =
				'not a URL ' + secret;
		const error = await invoke({ ...fixture, args }).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(Error);
		expect(String(error)).toContain('Invalid Gelato');
		expect(String(error) + JSON.stringify(error)).not.toContain(secret);
	}
	expect(wire).not.toHaveBeenCalled();
});
it('reports a saved but unplaced order without allowing that status as input', async () => {
	const c = cases.find((c) => c.id === 'orders.submit')!;
	const result = { ...c.response, orderType: 'not_connected' };
	const wire = jest
		.spyOn(globalThis, 'fetch')
		.mockResolvedValueOnce(Response.json(result));
	await expect(invoke(c)).resolves.toEqual(result);
	await expect(
		invoke({ ...c, args: { ...c.args, body: { orderType: 'not_connected' } } }),
	).rejects.toThrow(/Invalid/);
	expect(wire).toHaveBeenCalledTimes(1);
});
