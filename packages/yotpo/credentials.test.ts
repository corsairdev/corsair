import { randomBytes } from 'node:crypto';
import { createCorsair } from 'corsair/core';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import type { YotpoPluginOptions } from './index';
import { yotpo } from './index';

const good = {
	products: [
		{
			yotpo_id: 12345,
			external_id: 'ex001',
			name: 'minimal surfboard',
			description: 'A great surfboard!',
			status: 'active',
			url: 'http://www.waverider.com/products/minimalsurfboard',
			is_valid_url_format: true,
			image_url:
				'http://www.waverider.com/products/minimalsurfboard/images/1.jpg',
			price: 750,
			compare_at_price: 800,
			currency: 'USD',
			inventory_quantity: 10,
			is_discontinued: false,
			group_name: 'surfboards',
			brand: 'Waverider',
			sku: 'xxxxx',
			mpn: 'xxxxx',
			gtins: [
				{ declared_type: 'UPC', value: '742833102466' },
				{ value: '5057913274083' },
			],
			custom_properties: { is_blocklisted: true, review_form_tag: 'surfboard' },
			created_at: '2020-09-08T08:43:27Z',
			updated_at: '2020-10-08T08:43:27Z',
			store_id: 'YOUR_STORE_ID',
		},
		{
			yotpo_id: 67890,
			external_id: 'ex002',
			name: 'longboard surfboard',
			description: 'Always catches the best waves!',
			url: 'http://www.waverider.com/products/longboard',
			is_valid_url_format: false,
			image_url: 'http://www.waverider.com/products/longboard/images/1.jpg',
			price: 9001,
			currency: 'USD',
			inventory_quantity: 0,
			is_discontinued: true,
			group_name: 'longboards',
			brand: 'Waverider',
			sku: 'xxxxx',
			mpn: 'xxxxx',
			gtins: [
				{ declared_type: 'UPC', value: '742833102466' },
				{ value: '5057913274083' },
			],
			custom_properties: { is_blocklisted: true, review_form_tag: 'surfboard' },
			created_at: '2020-09-08T08:43:27Z',
			updated_at: '2020-10-08T08:43:27Z',
			store_id: 'YOUR_STORE_ID',
		},
	],
	pagination: { next_page_info: null },
};
// The reply in the vendor's reference.
const token = (value: string) => Response.json({ access_token: value });
const mock = () => jest.spyOn(globalThis, 'fetch');
const isSignIn = (url: string | URL | Request) =>
	String(url).endsWith('/access_tokens');
const signIns = (spy: ReturnType<typeof mock>) =>
	spy.mock.calls.filter(([url]) => isSignIn(url));
const sent = (init?: RequestInit) =>
	new Headers(init?.headers).get('X-Yotpo-Token');
const refused = () => new Response('unauthorized', { status: 401 });
// Tokens are kept per store, so each test uses its own.
const client = (options: YotpoPluginOptions) =>
	createCorsair({ plugins: [yotpo(options)] }).yotpo.api;

it('signs in once for calls that arrive together and keeps the token', async () => {
	const spy = mock().mockImplementation(async (url) =>
		isSignIn(url) ? token('first') : Response.json(good),
	);
	const api = client({ storeId: 'shop-1', key: 'secret' });
	await Promise.all([api.products.list({}), api.products.list({})]);
	await api.products.list({});
	expect(signIns(spy)).toHaveLength(1);
	const [url, init] = signIns(spy)[0]!;
	expect(String(url)).toBe(
		'https://api.yotpo.com/core/v3/stores/shop-1/access_tokens',
	);
	expect(init?.method).toBe('POST');
	expect(init?.redirect).toBe('error');
	expect(JSON.parse(String(init?.body))).toEqual({ secret: 'secret' });
	expect(sent(spy.mock.calls.at(-1)![1])).toBe('first');
});
it('replaces a refused token once and gives up on the second refusal', async () => {
	let made = 0;
	const seen: (string | null)[] = [];
	mock().mockImplementation(async (url, init) => {
		if (isSignIn(url)) return token('t' + ++made);
		seen.push(sent(init));
		return sent(init) === 't2' ? new Response('') : refused();
	});
	const change = { yotpo_product_id: 1, body: { product: { price: 1 } } };
	await client({ storeId: 'shop-2', key: 'secret' }).products.update(change);
	expect(seen).toEqual(['t1', 't2']);
	await expect(
		client({ storeId: 'shop-3', key: 'secret' }).products.update(change),
	).rejects.toMatchObject({ status: 401 });
	expect(seen).toHaveLength(4);
});
it('does not call a deleted review a broken connection', async () => {
	mock().mockImplementation(async (url) =>
		isSignIn(url)
			? token('t')
			: Response.json({ status: { code: 401 } }, { status: 401 }),
	);
	const error = await client({ storeId: 'shop-4', key: 'secret' })
		.reviews.get({ review_id: 1 })
		.catch((e) => e);
	expect(error).toMatchObject({ status: 404 });
	expect(error.message).toContain('deleted');
});
it.each([
	[401, { errors: [{ message: 'private' }] }],
	[404, { status: 404, error: 'Not Found' }],
])(
	'reports %d on the sign-in as a wrong store ID or secret',
	async (status, body) => {
		mock().mockImplementation(async () => Response.json(body, { status }));
		const error = await client({ storeId: 'bad-' + status, key: 'hidden' })
			.products.list({})
			.catch((e) => e);
		expect(error).toMatchObject({ status: 401 });
		expect(error.message).toContain('Check the store ID and the API secret');
		expect(error.message).not.toMatch(/private|hidden|bad-/);
	},
);
it('keeps the wait of a throttled sign-in and says that nothing changed', async () => {
	mock().mockResolvedValueOnce(
		new Response('', { status: 429, headers: { 'Retry-After': '2' } }),
	);
	const error = await client({ storeId: 'slow', key: 'secret' })
		.collections.create({
			body: { collection: { external_id: 'a', name: 'b' } },
		})
		.catch((e) => e);
	expect(error).toMatchObject({ status: 429, retryAfter: 2000 });
	expect(error.message).toContain('Nothing was changed');
});
it('needs no secret for what the shop shows, and only the loyalty key for loyalty', async () => {
	const spy = mock()
		.mockResolvedValueOnce(Response.json([{ id: 1, name: 'Gold' }]))
		.mockResolvedValueOnce(Response.json({ 5: 2 }));
	const api = client({
		storeId: 'shop-5',
		key: 'secret',
		loyaltyGuid: 'guid',
		loyaltyApiKey: 'loyal',
	});
	await api.loyaltyTiers.list({});
	const headers = new Headers(spy.mock.calls[0]![1]?.headers);
	expect(headers.get('X-GUID')).toBe('guid');
	expect(headers.get('X-API-KEY')).toBe('loyal');
	expect(headers.get('X-Yotpo-Token')).toBeNull();
	await api.storefront.getStarDistribution({ productId: 'p1' });
	expect(
		[...new Headers(spy.mock.calls[1]![1]?.headers).keys()].sort(),
	).toEqual(['accept', 'user-agent']);
	expect(signIns(spy)).toHaveLength(0);
});
it('names what is missing or malformed before a request, without repeating it', async () => {
	const spy = mock();
	const cases: [YotpoPluginOptions, string][] = [
		[{ storeId: 'shop' }, 'api_key'],
		[{ key: 'secret' }, 'store_id'],
		[{ storeId: 'shop/../other', key: 'secret' }, 'store_id'],
		[{ storeId: 'shop', key: 'bad\nsecret' }, 'api_key'],
		[{ storeId: 'shop', key: 'secret', loyaltyApiKey: 'bad key' }, 'loyalty'],
	];
	for (const [options, name] of cases) {
		const error = await client(options)
			.products.list({})
			.catch((e) => e);
		expect(String(error)).toContain(name);
		expect(String(error)).not.toMatch(/bad|other/);
	}
	for (const half of [{}, { loyaltyGuid: 'guid' }, { loyaltyApiKey: 'loyal' }])
		await expect(
			client({ storeId: 'shop', key: 'secret', ...half }).loyaltyTiers.list({}),
		).rejects.toThrow('loyalty_api_key');
	expect(spy).not.toHaveBeenCalled();
});
it('uses no option beside a saved account', async () => {
	const db = createTestDatabase();
	const spy = mock().mockImplementation(async (url) =>
		isSignIn(url) ? token('mixed') : Response.json(good),
	);
	const signedIn = () => {
		const [url, init] = signIns(spy).at(-1)!;
		return [String(url).split('/').at(-2), JSON.parse(String(init?.body))];
	};
	try {
		await createIntegrationAndAccount(db.db, 'yotpo', 'default');
		const app = createCorsair({
			plugins: [yotpo({ key: 'option', storeId: 'from-options' })],
			database: db.db,
			kek: randomBytes(32).toString('base64'),
		});
		await app.keys.yotpo.issue_new_dek();
		const { keys, api } = app.yotpo;
		await keys.issue_new_dek();
		await api.products.list({});
		expect(signedIn()).toEqual(['from-options', { secret: 'option' }]);
		await keys.set_api_key('stored');
		await expect(api.products.list({})).rejects.toThrow('store_id');
		await keys.set_store_id('from-storage');
		await api.products.list({});
		expect(signedIn()).toEqual(['from-storage', { secret: 'stored' }]);
	} finally {
		db.cleanup();
	}
});
