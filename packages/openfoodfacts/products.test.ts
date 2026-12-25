import { createCorsair } from 'corsair/core';
import { openfoodfacts } from './index';

const page = { count: 0, products: [] };
const found = { status: 'success', product: {} };
function sdk(key?: string) {
	return createCorsair({
		plugins: [openfoodfacts({ key, permissions: { mode: 'open' } })],
	}).openfoodfacts.api;
}
const api = sdk('fixture@corsair.dev');
function answer(body: object, init?: ResponseInit) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(body, init));
}
const address = (sent: jest.SpyInstance, call = 0) =>
	new URL(String(sent.mock.calls[call]?.[0]));
afterEach(() => jest.restoreAllMocks());

describe('the contact address', () => {
	it.each([
		undefined,
		'',
		'no address',
		'a@corsair.dev) Mozilla/5.0 (',
		'a@corsair.dev\r\nX-Other: 1',
		'you@example.com',
		'you@mail.example.org',
		'you@example.net',
		'you@shop.example',
	])('makes no call with %j and says what to add', async (contact) => {
		const sent = answer(found);
		const error = await sdk(contact)
			.products.get({ barcode: '12345678' })
			.catch((e: Error) => e);
		expect(String(error)).toContain('Add your own email address');
		if (contact) expect(String(error)).not.toContain(contact);
		expect(sent).not.toHaveBeenCalled();
	});
	it.each([
		'fixture@example.corsair.dev',
		'example@corsair.dev',
		'fixture@corsair-example.com',
	])('can have the word example in it, as %s has', async (contact) => {
		answer(found);
		await expect(
			sdk(contact).products.get({ barcode: '12345678' }),
		).resolves.toEqual(found);
	});
	it('goes into the User-Agent and nowhere else', async () => {
		const sent = answer(found);
		await sdk(' fixture@corsair.dev ').products.get({ barcode: '12345678' });
		expect(address(sent).href).not.toContain('corsair.dev');
		const headers = new Headers(sent.mock.calls[0]?.[1]?.headers);
		expect(headers.get('user-agent')).toBe(
			'Corsair-OpenFoodFacts/0.1.0 (fixture@corsair.dev)',
		);
	});
});

describe('products.search', () => {
	it('sends tags and nutrition as filters', async () => {
		const sent = answer(page);
		await api.products.search({
			categories_tags: 'en:chocolates,-en:dark-chocolates',
			nutrition_grades_tags: 'a|b',
			nutrients: { sugars: '>8,<10', 'energy-kcal': '<=200' },
			sort_by: 'nutriscore_score',
			page: 2,
			page_size: 5,
		});
		const { pathname, searchParams } = address(sent);
		expect(pathname).toBe('/api/v2/search');
		expect(Object.fromEntries(searchParams)).toEqual({
			categories_tags: 'en:chocolates,-en:dark-chocolates',
			nutrition_grades_tags: 'a|b',
			sugars_100g: '>8,<10',
			'energy-kcal_100g': '<=200',
			fields:
				'code,product_name,brands,quantity,categories_tags,nutriscore_grade,nova_group,ecoscore_grade,nutriments',
			sort_by: 'nutriscore_score',
			page: '2',
			page_size: '5',
		});
	});
	it('looks for words at the address that knows them', async () => {
		const sent = answer(page);
		await api.products.search({ text: 'hazelnut spread', fields: ['code'] });
		const { pathname, searchParams } = address(sent);
		expect(pathname).toBe('/cgi/search.pl');
		expect(Object.fromEntries(searchParams)).toEqual({
			search_terms: 'hazelnut spread',
			action: 'process',
			json: '1',
			fields: 'code',
			page_size: '20',
		});
	});
	it('says what to check when nothing matches', async () => {
		// The reply to a tag that does not exist, as recorded by the server's own tests.
		answer({
			count: 0,
			page: 1,
			page_count: 0,
			page_size: 20,
			products: [],
			skip: 0,
		});
		await expect(
			api.products.search({ labels_tags: 'en:no-such-label' }),
		).resolves.toMatchObject({
			count: 0,
			note: expect.stringContaining(
				'A tag, barcode or nutrient that does not exist',
			),
		});
		answer({ count: 3, page: 2, products: [] });
		await expect(api.products.search({ page: 2 })).resolves.toMatchObject({
			note: expect.stringContaining('after the last product'),
		});
	});
	it.each([
		{ page: 11 },
		{ page_size: 101 },
		{ nutrients: { sugars: 'low' } },
		{ labels_tags: 'en:organic&user_id=1' },
	])('refuses %j before any call', async (input) => {
		const sent = answer(page);
		await expect(api.products.search(input)).rejects.toThrow('Invalid');
		expect(sent).not.toHaveBeenCalled();
	});
});

describe('products.get', () => {
	const redirect = (location: string) =>
		new Response(null, { status: 302, headers: { location } });
	it('follows a product to a sister database', async () => {
		const sent = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(
				redirect('https://world.openbeautyfacts.org/api/v3.6/product/12345678'),
			)
			.mockResolvedValueOnce(Response.json(found));
		await expect(
			api.products.get({ barcode: '12345678', product_type: 'all' }),
		).resolves.toEqual(found);
		expect(address(sent, 1).href).toBe(
			address(sent).href.replace('openfoodfacts', 'openbeautyfacts'),
		);
	});
	it.each([undefined, 'food' as const])(
		'stays with food when product_type is %s',
		async (product_type) => {
			const sent = jest
				.spyOn(globalThis, 'fetch')
				.mockResolvedValue(
					redirect(
						'https://world.openbeautyfacts.org/api/v3.6/product/12345678',
					),
				);
			await expect(
				api.products.get({ barcode: '12345678', product_type }),
			).rejects.toThrow('answered 302');
			expect(sent).toHaveBeenCalledTimes(1);
		},
	);
	it('follows no other redirect', async () => {
		const sent = jest
			.spyOn(globalThis, 'fetch')
			.mockImplementation(async () => redirect('https://example.com/api'));
		await expect(
			api.products.get({ barcode: '12345678', product_type: 'all' }),
		).rejects.toThrow('answered 302');
		expect(sent).toHaveBeenCalledTimes(1);
	});
	// The first is recorded, the others are written in the server's code.
	it.each([
		[404, 'product_not_found', 'With product_type all it also looks'],
		[400, 'invalid_code', 'not a valid barcode'],
		[
			404,
			'product_found_with_a_different_product_type',
			'Set product_type to all',
		],
	])('explains a %s %s', async (status, id, hint) => {
		const field = { id: 'code', value: '12345678' };
		answer({ errors: [{ field, message: { id } }] }, { status });
		const error = await api.products
			.get({ barcode: '12345678' })
			.catch((e: Error) => e);
		expect(error).toMatchObject({
			status,
			message: expect.stringContaining(hint),
		});
		expect(String(error)).not.toContain('12345678');
	});
});
it('says that a text is looked up in one language', async () => {
	// Recorded: fraise finds nothing without lc fr.
	answer({ status: 'success', errors: [], warnings: [], suggestions: [] });
	await expect(
		api.taxonomies.suggest({ list: 'categories', text: 'fraise' }),
	).resolves.toMatchObject({ note: expect.stringContaining('Set lc') });
});
it('names the lists when one does not exist', async () => {
	const error = {
		field: { id: 'tagtype', value: 'x' },
		message: { id: 'unrecognized_value' },
	};
	answer({ errors: [error] }, { status: 400 });
	await expect(api.taxonomies.suggest({ list: 'x' })).rejects.toThrow(
		'no list with this name',
	);
});
it.each([
	[{ nutrients: { 'a@example.com': '<5' } }, 'use an ID from nutrients.list'],
	[{ nutrients: { 'a@example.com': 'x' } }, 'nutrients: '],
	[{ 'a@example.com': 1 }, 'does not exist'],
])('never repeats a made-up name: %#', async (input, reason) => {
	const sent = jest.spyOn(globalThis, 'fetch');
	const error = await api.products
		.search(input as object)
		.catch((e: Error) => e);
	expect(String(error)).toContain(reason);
	expect(String(error)).not.toContain('example.com');
	expect(sent).not.toHaveBeenCalled();
});
it.each(["Côte d'Ivoire", 'St. Lucia', 'Åland', 'Cocos (Keeling) Islands'])(
	'looks up the country %s',
	async (text) => {
		const sent = answer({ ci: text });
		await expect(api.countries.list({ text })).resolves.toEqual({ ci: text });
		expect(address(sent).searchParams.get('term')).toBe(text);
	},
);
it('refuses what cannot be part of a country name', async () => {
	const sent = answer({});
	for (const text of ['<b>', 'Côte d’Ivoire', 'fr=1'])
		await expect(api.countries.list({ text })).rejects.toThrow(
			'straight apostrophe',
		);
	expect(sent).not.toHaveBeenCalled();
});
