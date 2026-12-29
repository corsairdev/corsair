// Fixtures span different operations and include invalid payloads. Each case checks its own schema or expected result.
// A promise may reject with any value. Check the failure before inspecting its fields.
import { randomBytes } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { createCorsair } from 'corsair/core';
import { ApiError } from 'corsair/http';
import { createIntegrationAndAccount, createTestDatabase } from 'corsair/tests';
import { endpointMeta, endpointSchemas } from './endpoints';
import { routes } from './endpoints/routes';

import { adobecommerce } from './index';

type Id = keyof typeof endpointMeta;
type Case = {
	id: Id;
	args: Record<string, unknown>;
	response: unknown;
	path: string;
	method: string;
	status: number;
	risk: string;
	service: string;
	scheme: string;
};
const cases: Case[] = JSON.parse(
	readFileSync(join(__dirname, 'wire-cases.json'), 'utf8'),
);
const key = randomBytes(24).toString('hex');

const baseUrl = 'https://shop.example.org/sub/';
const consumerKey = randomBytes(12).toString('hex');
const consumerSecret = randomBytes(12).toString('hex');
const tokenSecret = randomBytes(12).toString('hex');
const storeCode = 'default';
const plugin = adobecommerce({
	key,
	baseUrl,
	consumerKey,
	consumerSecret,
	tokenSecret,
	storeCode,
	permissions: { mode: 'open' },
});
const api = createCorsair({ plugins: [plugin] }).adobecommerce.api;
// Fixtures include deliberately malformed inputs. Resolve the public operation
// at runtime and let its own schema validate the values and response.
function call(id: Id, args: object): Promise<unknown> {
	const [group, action] = id.split('.');
	if (!group || !action || !Object.hasOwn(api, group))
		throw new Error('Missing fixture group');
	const resource: unknown = Reflect.get(api, group);
	if (
		!resource ||
		typeof resource !== 'object' ||
		!Object.hasOwn(resource, action)
	)
		throw new Error('Missing fixture operation');
	const method: unknown = Reflect.get(resource, action);
	if (typeof method !== 'function') throw new Error('Expected an endpoint');
	return method(args);
}
const mock = jest
	.spyOn(globalThis, 'fetch')
	.mockRejectedValue(new Error('Offline'));
afterEach(() => mock.mockReset().mockRejectedValue(new Error('Offline')));
afterAll(() => mock.mockRestore());
function reply(data: unknown, status: number) {
	return new Response(
		status === 204 || data === null ? null : JSON.stringify(data),
		{ status },
	);
}
it('has an independent transport case for every operation', () => {
	expect(cases.map((c) => c.id).sort()).toEqual(
		Object.keys(endpointMeta).sort(),
	);
});
it.each(cases)(
	'$id validates the response, parameters, authorization and risk level',
	async (c) => {
		const files: Record<string, string> = { 'images.download': 'image/png' };
		const mime = files[c.id];
		if (c.id === 'products.create') mock.mockResolvedValueOnce(reply({}, 404));
		mock.mockResolvedValueOnce(
			mime
				? new Response(new Uint8Array([1, 2, 3]), {
						headers: { 'Content-Type': mime },
					})
				: reply(c.response, c.status),
		);
		const result = await call(c.id, c.args);
		expect(endpointSchemas[c.id].output.safeParse(result).success).toBe(true);
		if (mime)
			expect(result).toMatchObject({
				contentBase64: 'AQID',
				contentType: mime,
				byteLength: 3,
			});
		const [target, init] = mock.mock.calls[c.id === 'products.create' ? 1 : 0]!;
		const url = new URL(String(target));
		expect(url.origin + url.pathname).toBe(
			(c.id === 'images.download'
				? 'https://shop.example.org/sub'
				: 'https://shop.example.org/sub/rest/default') + c.path,
		);
		expect(init).toMatchObject({
			method: c.method,
			redirect: 'manual',
			credentials: 'omit',
		});
		const h = new Headers(init?.headers);
		if (c.id !== 'images.download') {
			expect(h.get('Accept')).toBe('application/json');
			expect(h.get('Content-Type')).toBe('application/json');
		}
		if (c.id === 'images.download') expect(h.has('Authorization')).toBe(false);
		else expect(h.get('Authorization')).toMatch(/^OAuth /);
		if (c.id === 'images.upload') {
			expect(JSON.parse(String(init?.body))).toEqual({
				entry: {
					media_type: 'image',
					label: 'Front',
					position: 1,
					disabled: false,
					types: [],
					content: {
						base64_encoded_data: 'AQID',
						type: 'image/png',
						name: 'photo.png',
					},
				},
			});
			expect(url.search).toBe('');
		} else {
			expect(init?.body ? JSON.parse(String(init.body)) : undefined).toEqual(
				(endpointSchemas[c.id].input.parse(c.args) as { body?: unknown }).body,
			);
			const query = Object.entries(c.args)
				.filter(
					([k]) => k !== 'body' && !routes[c.id].path.includes('{' + k + '}'),
				)
				.flatMap(([k, v]) =>
					Array.isArray(v)
						? v.map((x, i) => [k + '[' + i + ']', String(x)])
						: [[k, String(v)]],
				);
			expect([...url.searchParams].sort()).toEqual(query.sort());
		}
		expect(endpointMeta[c.id].riskLevel).toBe(c.risk);
		if (c.id === 'products.create') mock.mockResolvedValueOnce(reply({}, 404));
		mock.mockResolvedValueOnce(new Response(mime ? null : 'invalid JSON'));
		await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
		expect(mock).toHaveBeenCalledTimes(c.id === 'products.create' ? 4 : 2);
	},
);

it('limits each credential fallback to an implicit default account', async () => {
	const scope = { tenantId: 'default', hasExplicitAccount: false };
	const resolve = (s: object, keys?: object, op = 'products.list') =>
		plugin.keyBuilder!(
			{ ...s, keys, meteredOperationId: op } as never,
			'endpoint',
		);
	const saved = randomBytes(24).toString('hex');
	const stored = await resolve(scope, {
		get_api_key: async () => saved,
		get_base_url: async () => null,
		get_consumer_key: async () => null,
		get_consumer_secret: async () => null,
		get_token_secret: async () => null,
		get_store_code: async () => null,
	});
	expect(JSON.parse(stored)).toEqual({
		key: saved,
		baseUrl,
		consumerKey,
		consumerSecret,
		tokenSecret,
		storeCode,
	});
	for (const s of [
		{},
		{ tenantId: 'default' },
		{ ...scope, tenantId: 'other' },
		{ ...scope, hasExplicitAccount: true },
	]) {
		await expect(resolve(s)).rejects.toThrow();
		await expect(
			resolve(s, { get_api_key: async () => null }),
		).rejects.toThrow();
	}

	expect(mock).not.toHaveBeenCalled();
});
it.each([301, 401, 403, 429, 500])(
	'preserves HTTP %i, hides echoed credentials and never repeats a mutation',
	async (status) => {
		const c = (cases.find((x) => x.risk === 'destructive') ?? cases[0])!;
		mock.mockResolvedValueOnce(
			new Response(key, { status, headers: { 'Retry-After': '120' } }),
		);
		const error = await call(c.id, c.args).catch((e: unknown) => e);
		expect(error).toBeInstanceOf(ApiError);
		expect(error).toMatchObject({ status, retryAfter: 120000 });
		expect(JSON.stringify(error)).not.toContain(key);
		expect(mock).toHaveBeenCalledTimes(1);
	},
);
it('rejects empty success bodies', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(new Response(''));
	await expect(call(c.id, c.args)).rejects.toThrow('Invalid or empty');
});
it.each([
	'http://shop.example.org',
	'https://user@shop.example.org',
	'file:///tmp/test',
])('refuses unsafe server %s', async (baseUrl) => {
	const account = createCorsair({
		plugins: [adobecommerce({ key, baseUrl })],
	}).adobecommerce;
	await expect(
		account.api.products.list({ 'searchCriteria[pageSize]': 1 }),
	).rejects.toThrow();
	expect(mock).not.toHaveBeenCalled();
});
it('supplies default search criteria for a product list', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(reply(c.response, 200));
	await call(c.id, {});
	expect(
		new URL(String(mock.mock.calls[0]?.[0])).searchParams.get(
			'searchCriteria[pageSize]',
		),
	).toBe('20');
});
it('allows multi-value product attributes', () => {
	expect(
		endpointSchemas['products.get'].output.safeParse({
			sku: 'A',
			custom_attributes: [
				{ attribute_code: 'category_ids', value: ['1', '2'] },
			],
		}).success,
	).toBe(true);
});
it('permits clearing CMS content and accepts Boolean capture results', () => {
	expect(
		endpointSchemas['cmsBlocks.update'].input.safeParse({
			id: '1',
			body: { block: { identifier: 'banner', content: '' } },
		}).success,
	).toBe(true);
	expect(
		endpointSchemas['invoices.capture'].output.safeParse(true).success,
	).toBe(true);
});
const vendorCases: [Id, unknown][] = JSON.parse(
	readFileSync(join(__dirname, 'vendor-samples.json'), 'utf8'),
);
it.each(vendorCases)(
	'checks the documented %s shape through transport',
	async (id, value) => {
		const c = cases.find((x) => x.id === id)!;
		if (id === 'products.create') mock.mockResolvedValueOnce(reply({}, 404));
		mock.mockResolvedValueOnce(reply(value, c.status));
		expect(await call(id, c.args)).toBeDefined();
	},
);
it('reports an oversized response explicitly', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		new Response('{}', { headers: { 'Content-Length': '999999999' } }),
	);
	await expect(call(c.id, c.args)).rejects.toThrow(/too large/);
});
it('rejects missing response objects unless the API documents an empty success', () => {
	const allowed = new Set<string>([]);
	for (const { id } of cases)
		if (!allowed.has(id))
			expect({
				id,
				accepted: endpointSchemas[id].output.safeParse({}).success,
			}).toEqual({ id, accepted: false });
});
it('warns after a write loses its connection', async () => {
	const c = cases.find((x) => x.risk !== 'read' && x.method !== 'GET')!;
	if (c.id === 'products.create') mock.mockResolvedValueOnce(reply({}, 404));
	mock.mockRejectedValueOnce(new Error('connection reset'));
	await expect(call(c.id, c.args)).rejects.toThrow(
		'Check the outcome before retrying',
	);
});
it('keeps vendor content and customer map keys while removing credential fields', async () => {
	const c = cases.find((x) => x.id === 'products.list')!;
	const content = {
		description: 'sample',
		request_body: 'request',
		headers: { title: 'test' },
		metadata: {
			token: 'label',
			'reset-password': 'notify',
			secret: 'preference',
		},
		flags: { password_hash: true },
	};
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), ...content, password_hash: key }, 200),
	);
	const result = await call(c.id, c.args);
	expect(result).toMatchObject(content);
	expect(JSON.stringify(result)).not.toContain(key);
});
it('encodes punctuation in a single resource ID', async () => {
	const c = cases.find((x) => x.id === 'attributeMetadata.getCustomerField')!;
	mock.mockResolvedValueOnce(reply(c.response, c.status));
	await call(c.id, { ...c.args, attributeCode: 'part%?#' });
	expect(String(mock.mock.calls[0]?.[0])).toContain('part%25%3F%23');
});
it.each(['/shop', '/shop/rest/default/V1?tab=1#section'])(
	'preserves the context of a pasted browser address',
	async (path) => {
		const c = cases[0]!;
		mock.mockResolvedValueOnce(reply(c.response, 200));
		const account = createCorsair({
			plugins: [
				adobecommerce({ key, baseUrl: 'https://shop.example.org' + path }),
			],
		}).adobecommerce;
		await account.api.products.list({ 'searchCriteria[pageSize]': 1 });
		expect(String(mock.mock.calls[0]?.[0])).toContain(
			'https://shop.example.org/shop/',
		);
		expect(String(mock.mock.calls[0]?.[0])).not.toMatch(/tab=|#section/);
	},
);
it('runs the Connect read with a temporary stored account', async () => {
	const { db, cleanup } = createTestDatabase();
	try {
		await createIntegrationAndAccount(db, 'adobecommerce');
		const account = createCorsair({
			plugins: [adobecommerce()],
			database: db,
			kek: randomBytes(32).toString('base64'),
		}).adobecommerce;
		await account.keys.issue_new_dek();
		await account.keys.set_api_key(key);
		await account.keys.set_base_url(baseUrl);
		await account.keys.set_consumer_key(consumerKey);
		await account.keys.set_consumer_secret(consumerSecret);
		await account.keys.set_token_secret(tokenSecret);
		await account.keys.set_store_code(storeCode);
		mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
		expect(
			await account.api.products.list({ 'searchCriteria[pageSize]': 1 }),
		).toBeDefined();
	} finally {
		cleanup();
	}
});
it('rejects a malformed credential without echoing it', async () => {
	const bad = key + '\ninvalid';
	const account = createCorsair({
		plugins: [
			adobecommerce({
				key: bad,
				baseUrl,
				consumerKey,
				consumerSecret,
				tokenSecret,
				storeCode,
			}),
		],
	}).adobecommerce;
	const error = await account.api.products
		.list({ 'searchCriteria[pageSize]': 1 })
		.catch((e: unknown) => e);
	expect(error).toBeInstanceOf(Error);
	expect(String(error)).not.toContain(key);
	expect(mock).not.toHaveBeenCalled();
});
it('reports only fixed provider error codes', async () => {
	const c = cases[0]!;
	mock.mockResolvedValueOnce(
		reply({ code: 'bad_request', message: 'private customer' }, 400),
	);
	const error = await call(c.id, c.args).catch((e: unknown) => e);
	expect(String(error)).toContain('bad_request');
	expect(String(error)).not.toMatch(/private customer|Check the outcome/);
});
it('preserves customer text verbatim, including reset templates and codes', async () => {
	const c = cases.find((v) => v.id === 'products.list')!;
	const text =
		'https://example.com/reset-password/{{token}}?token=abc your verification code is 123456';
	mock.mockResolvedValueOnce(
		reply({ ...(c.response as object), detail: text }, 200),
	);
	expect(await call(c.id, c.args)).toMatchObject({ detail: text });
});

import { createHmac } from 'node:crypto';

it.each(['fr', 'all'])('R9 uses the pasted store code %s', async (code) => {
	const account = createCorsair({
		plugins: [
			adobecommerce({
				key,
				baseUrl: 'https://shop.example.org/sub/rest/' + code + '/V1',
			}),
		],
	}).adobecommerce;
	mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
	await account.api.products.list({});
	const [url, init] = mock.mock.calls[0]!;
	expect(new URL(String(url)).pathname).toBe(
		'/sub/rest/' + code + '/V1/products',
	);
	expect(new Headers(init?.headers).get('Authorization')).toBe('Bearer ' + key);
});
it('R9 signs the final Magento request including encoded query fields', async () => {
	const config = {
		key,
		baseUrl,
		consumerKey: 'demo',
		consumerSecret: 'a/b',
		tokenSecret: 'x+y',
		storeCode: 'fr',
	};
	const app = createCorsair({ plugins: [adobecommerce(config)] }).adobecommerce;
	mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
	await app.api.products.list({ 'searchCriteria[pageSize]': 1 });
	const [url, init] = mock.mock.calls[0]!;
	const auth = new Headers(init?.headers).get('Authorization')!;
	expect(auth).toMatch(/^OAuth /);
	const signedValues = Object.fromEntries(
		[...auth.matchAll(/(oauth_\w+)="([^"]+)"/g)].map((m) => [
			m[1]!,
			decodeURIComponent(m[2]!),
		]),
	);
	const { oauth_signature: signature, ...values } = signedValues;
	expect(values.oauth_token).toBe(key);
	expect(new URL(String(url)).pathname).toBe('/sub/rest/fr/V1/products');
	const params = Object.entries({ ...values, 'searchCriteria[pageSize]': '1' })
		.sort()
		.map(([k, v]) => encodeURIComponent(k) + '=' + encodeURIComponent(v))
		.join('&');
	expect(signature).toBe(
		createHmac('sha256', 'a%2Fb&x%2By')
			.update(
				'GET&' +
					encodeURIComponent(
						'https://shop.example.org/sub/rest/fr/V1/products',
					) +
					'&' +
					encodeURIComponent(params),
			)
			.digest('base64'),
	);
});
it.each([
	['products.create', 'product', 'status', 2],
	['categories.create', 'category', 'is_active', false],
	['cmsPages.create', 'page', 'active', false],
	['cmsBlocks.create', 'block', 'active', false],
] as const)('R9 creates hidden %s', async (id, item, field, value) => {
	if (id === 'products.create') mock.mockResolvedValueOnce(reply({}, 404));
	const c = cases.find((x) => x.id === id)!;
	mock.mockResolvedValueOnce(reply(c.response, 200));
	await call(id, c.args);
	expect(
		JSON.parse(String(mock.mock.calls.at(-1)![1]?.body))[item][field],
	).toBe(value);
});
it.each([
	{ price: 3 },
	{ tier_prices: [] },
	{ extension_attributes: { website_ids: [1] } },
	{ extension_attributes: { stock_item: { qty: 10 } } },
	{ product_links: [] },
	{ options: [] },
	{ media_gallery_entries: [] },
	{ custom_attributes: [{ attribute_code: 'special_price', value: '5' }] },
])('R9 keeps price, stock and sets out of text edits %#', (field) => {
	for (const id of ['products.create', 'products.update'] as const) {
		if (id === 'products.create' && 'price' in field) continue;
		expect(
			endpointSchemas[id].input.safeParse({
				...cases.find((c) => c.id === id)!.args,
				body: { product: { sku: 'item', ...field } },
			}).success,
		).toBe(false);
	}
});
it('R9 blocks category visibility via custom attributes', () => {
	expect(
		endpointSchemas['categories.update'].input.safeParse({
			id: 1,
			body: {
				category: {
					custom_attributes: [{ attribute_code: 'is_anchor', value: '1' }],
				},
			},
		}).success,
	).toBe(false);
});
it('R9 omits the unsupported quote attachment operation', () =>
	expect(Object.keys(endpointMeta)).not.toContain(
		'negotiableQuote.getAttachment',
	));
it('R9 encodes multiple filter groups', async () => {
	mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
	await call('products.list', {
		filterGroups: [
			[{ field: 'sku', value: 'one' }],
			[{ field: 'price', value: 10, conditionType: 'gteq' }],
		],
	});
	expect(
		new URL(String(mock.mock.calls[0]![0])).searchParams.get(
			'searchCriteria[filterGroups][1][filters][0][conditionType]',
		),
	).toBe('gteq');
});
it('reports the first invalid input path without echoing its value', async () => {
	const c = cases.find((x) =>
		Object.keys(x.args).some(
			(k) =>
				typeof x.args[k] === 'string' &&
				routes[x.id].path.includes('{' + k + '}'),
		),
	);
	if (!c) return;
	const field = Object.keys(c.args).find((k) =>
		routes[c.id].path.includes('{' + k + '}'),
	)!;
	const error = String(
		await call(c.id, { ...c.args, [field]: { label: 'hidden-value' } }).catch(
			(err: unknown) => err,
		),
	);
	expect(error).toContain(field);
	expect(error).not.toContain('hidden-value');
	expect(mock).not.toHaveBeenCalled();
});
it.each([200, 403, 500])(
	'stops a SKU save if the lookup returns %i',
	async (status) => {
		mock.mockResolvedValueOnce(reply({}, status));
		await expect(
			call('products.create', { body: { product: { sku: 'mug', price: 15 } } }),
		).rejects.toThrow(status === 200 ? 'already exists' : 'Cannot verify');
		expect(mock).toHaveBeenCalledTimes(1);
		expect(mock.mock.calls[0]![1]?.method).toBe('GET');
	},
);
it('signs date and time filters without form-style plus signs', async () => {
	mock.mockResolvedValueOnce(reply(cases[0]!.response, 200));
	await call('products.list', {
		filterGroups: [
			[
				{
					field: 'created_at',
					conditionType: 'gteq',
					value: '2026-12-21 00:00:00+00',
				},
			],
		],
	});
	expect(String(mock.mock.calls[0]![0])).toContain(
		'2026-12-21%2000%3A00%3A00%2B00',
	);
});
it.each([
	['products.create', 'product'],
	['categories.create', 'category'],
	['cmsBlocks.create', 'block'],
	['cmsPages.create', 'page'],
] as const)('refuses existing IDs on %s', (id, item) => {
	const body = cases.find((x) => x.id === id)!.args.body as Record<
		string,
		object
	>;
	expect(
		endpointSchemas[id].input.safeParse({
			body: { [item]: { ...body[item], id: 1 } },
		}).success,
	).toBe(false);
});
it('guards camelCase pricing and accepts a nullable stock date', () => {
	expect(
		endpointSchemas['products.update'].input.safeParse({
			sku: 'mug',
			body: {
				product: {
					sku: 'mug',
					custom_attributes: [{ attributeCode: 'special_price', value: 1 }],
				},
			},
		}).success,
	).toBe(false);
	expect(
		endpointSchemas['products.updateStockItem'].input.safeParse({
			productSku: 'mug',
			itemId: 1,
			body: { stockItem: { qty: 1, low_stock_date: null } },
		}).success,
	).toBe(true);
});
it('checks two inventory lines', async () => {
	const c = cases.find((x) => x.id === 'inventory.checkRequestedQuantities')!;
	mock.mockResolvedValueOnce(reply(c.response, 200));
	await call(c.id, {
		stockId: 1,
		skuRequests: [
			{ sku: 'blue', qty: 2 },
			{ sku: 'red', qty: 3 },
		],
	});
	const params = new URL(String(mock.mock.calls[0]![0])).searchParams;
	expect(params.get('skuRequests[1][sku]')).toBe('red');
	expect(params.get('skuRequests[1][qty]')).toBe('3');
});
