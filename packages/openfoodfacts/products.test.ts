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
/** What the search index says about names, as it answered on 2027-01-01. */
const tags: Record<string, object[]> = {
	'allergens peanut': [{ id: 'en:peanuts', text: 'peanut' }],
	'allergens milk': [{ id: 'en:milk', text: 'Milk' }],
	'labels organic': [{ id: 'en:organic', text: 'Organic' }],
	'labels vegan': [{ id: 'en:vegan', text: 'Vegan' }],
	'labels gluten-free': [
		{ id: 'en:gluten-free-oats', text: 'Gluten-free oats' },
		{ id: 'en:no-gluten', text: 'Gluten free' },
	],
	'categories chocolates': [{ id: 'en:chocolates', text: 'Chocolates' }],
	'categories chocolate': [{ id: 'en:chocolates', text: 'Chocolates' }],
	'categories spreads': [{ id: 'en:spreads', text: 'Spreads' }],
};
/** The spellings of brands and shops in the index, next to others that look alike. */
const spelled = {
	brands: ["xx:Côte d'Or", 'xx:cote-d-or', 'xx:Cadbury', '--other--'],
	stores: ["Trader Joe's", 'trader-joe-s', 'Trader Vics'],
};
/** The search index: those names, and this reply to a search. */
const index = (hits: object[], more = {}) =>
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (sent) => {
		const { pathname, searchParams } = new URL(String(sent));
		const name = `${searchParams.get('taxonomy_names')} ${searchParams.get('q')}`;
		if (searchParams.has('facets'))
			return Response.json({
				facets: Object.fromEntries(
					Object.entries(spelled).map(([field, keys]) => [
						field,
						{ items: keys.map((key) => ({ key, count: 1 })) },
					]),
				),
			});
		return Response.json(
			pathname === '/autocomplete'
				? { options: tags[name] ?? [] }
				: { count: hits.length, page: 1, page_size: 20, hits, ...more },
		);
	});
/** The search that was sent, after the questions about names. */
const searched = (sent: jest.SpyInstance) =>
	sent.mock.calls
		.map(([url]) => new URL(String(url)))
		.filter(
			({ pathname, searchParams }) =>
				pathname !== '/autocomplete' && !searchParams.has('facets'),
		);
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
	it('sends every filter to the server when the index lacks one', async () => {
		const sent = answer(page);
		await api.products.search({
			packaging_tags: 'en:glass,-en:plastic',
			nutrition_grades_tags: 'a|b',
			nutrients: { sugars: '>8,<10', 'energy-kcal': '<=200' },
			sort_by: 'nutriscore_score',
			page: 2,
			page_size: 5,
		});
		const [url] = searched(sent);
		expect(url?.pathname).toBe('/api/v2/search');
		expect(Object.fromEntries(url?.searchParams ?? [])).toEqual({
			packaging_tags: 'en:glass,-en:plastic',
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
	it.each([
		['the index', {}, 'https://search.openfoodfacts.org'],
		[
			'the server',
			{ packaging_tags: 'en:glass' },
			'https://world.openfoodfacts.org',
		],
	])(
		'asks %s for as many products as barcodes',
		async (_name, filter, origin) => {
			const sent = index([]);
			const barcodes = Array.from(
				{ length: 25 },
				(_, i) => `30176204220${i + 10}`,
			);
			const sizes: (string | null | undefined)[] = [];
			for (const more of [
				{},
				{ page_size: 5 },
				{ barcodes: ['3017620422003'] },
			]) {
				sent.mockClear();
				await api.products
					.search({ barcodes, ...filter, ...more })
					.catch(() => undefined);
				const url = searched(sent).find((u) => u.origin === origin);
				sizes.push(url?.searchParams.get('page_size'));
			}
			expect(sizes).toEqual(['25', '5', '20']);
		},
	);
	it("looks for words in the search index, in the language asked for and each product's own", async () => {
		const sent = index([
			{
				code: '1',
				product_name: 'Hazelnut spread',
				product_name_fr: 'Pâte à tartiner',
				brands: ['xx:ferrero', 'xx:Nutella'],
				categories: ['en:spreads'],
			},
			{ code: '2', product_name_en: 'Only in English' },
		]);
		const reply = await api.products.search({
			text: 'hazelnut (spread) AND "nuts": -light',
			lc: 'fr',
			fields: [
				'product_name',
				'brands',
				'brands_tags',
				'categories_tags',
				'url',
			],
		});
		const { origin, pathname, searchParams } = address(sent);
		expect(origin + pathname).toBe('https://search.openfoodfacts.org/search');
		expect(Object.fromEntries(searchParams)).toEqual({
			// Signs and words that are commands there are only words here.
			q: 'hazelnut spread and nuts light',
			langs: 'fr,en,main',
			fields:
				'code,product_name,product_name_en,product_name_fr,brands,categories',
			sort_by: '-popularity_key',
			page_size: '20',
		});
		expect(reply.products).toEqual([
			{
				product_name: 'Pâte à tartiner',
				brands: 'ferrero, Nutella',
				brands_tags: ['ferrero', 'Nutella'],
				categories_tags: ['en:spreads'],
				url: 'https://world.openfoodfacts.org/product/1',
			},
			{
				product_name: 'Only in English',
				url: 'https://world.openfoodfacts.org/product/2',
			},
		]);
		expect(sent).toHaveBeenCalledTimes(1);
	});
	it.each([
		[{ nova_groups_tags: '-4' }, 'NOT nova_group:("4")'],
		// The index has 13 digits, or 8 for a short one, and finds nothing for other lengths.
		[
			{ barcodes: ['3017620422003', '049000028911', '0000020000004', '1234'] },
			'code:("3017620422003" OR "0049000028911" OR "20000004" OR "00001234")',
		],
		[
			{ nutrients: { sugars: '>8,<=10', 'energy-kcal': '100' } },
			'nutriments.sugars_100g:{8 TO *} nutriments.sugars_100g:[* TO 10] nutriments.energy-kcal_100g:[100 TO 100]',
		],
		[
			{ text: 'bar', labels_tags: 'organic|en:vegan,-en:gluten-free' },
			'bar labels:("en:organic" OR "en:vegan") NOT labels:("en:no-gluten")',
		],
	])('writes %j as the index does', async (input, q) => {
		const sent = index([{ code: '1' }]);
		await api.products.search(input);
		expect(searched(sent)).toHaveLength(1);
		expect(searched(sent)[0]?.searchParams.get('q')).toBe(q);
	});
	it('looks for every spelling of a brand that the index has', async () => {
		const sent = index([{ code: '1' }]);
		await api.products.search({ brands_tags: 'cote-d-or' });
		expect(address(sent).searchParams.get('q')).toBe(
			'brands:(xx\\:c?t?*d*?r OR xx\\:C?t?*d*?r OR xx\\:C?t?*D*?r OR xx\\:C?T?*D*?R)',
		);
		const q = searched(sent)[0]?.searchParams.get('q');
		for (const spelling of ["Côte d'Or", 'cote-d-or', 'Cote D Or', 'COTE-D-OR'])
			expect(q).toContain(`"xx:${spelling}"`);
		expect(q).not.toMatch(/Cadbury|other/);
	});
	it('looks for the spellings of several shops', async () => {
		const sent = index([{ code: '1' }]);
		await api.products.search({ stores_tags: 'Lidl|trader-joe-s' });
		expect(searched(sent)).toHaveLength(1);
		expect(searched(sent)[0]?.searchParams.get('q')).toBe(
			'stores:("Lidl" OR "lidl" OR "LIDL" OR "trader-joe-s" OR "Trader-joe-s" OR "Trader-Joe-s" OR "TRADER-JOE-S" OR "trader joe s" OR "Trader joe s" OR "Trader Joe s" OR "TRADER JOE S" OR "Trader Joe\'s")',
		);
	});
	it('leaves a brand to the server when the index does not say how it is spelled', async () => {
		const sent = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(new Response('', { status: 503 }))
			.mockResolvedValueOnce(Response.json(page));
		await api.products.search({ brands_tags: 'oats' });
		expect(address(sent, 1).href).toContain(
			'world.openfoodfacts.org/api/v2/search?brands_tags=oats',
		);
		expect(sent).toHaveBeenCalledTimes(2);
	});
	it('gives names in English unless asked, then in the language of the product', async () => {
		index([
			{ code: '1', product_name: 'Schokolade', product_name_en: 'Chocolate' },
			{ code: '2', product_name: 'Hafer' },
		]);
		const { products } = await api.products.search({ text: 'food' });
		expect(products?.map((item) => item.product_name)).toEqual([
			'Chocolate',
			'Hafer',
		]);
	});
	// The index finds nothing for en:peanut, so it would let every peanut through.
	it('leaves out the real tag behind a synonym', async () => {
		const sent = index([{ code: '1' }]);
		await api.products.search({
			categories_tags: 'en:chocolates',
			allergens_tags: '-en:peanut,-milk',
		});
		expect(searched(sent)[0]?.searchParams.get('q')).toBe(
			'categories:("en:chocolates") NOT allergens:("en:peanuts") NOT allergens:("en:milk")',
		);
		expect(address(sent).search).toBe(
			'?q=chocolates&taxonomy_names=categories&langs=en&size=20',
		);
	});
	it('puts the best match first when asked, and says when the count stops', async () => {
		const sent = index([{ code: '1' }], {
			count: 10000,
			is_count_exact: false,
		});
		await expect(
			api.products.search({ text: 'oats', sort_by: 'nothing' }),
		).resolves.toMatchObject({
			count: 10000,
			note: 'More than 10000 products match. It counts no further.',
		});
		expect(address(sent).searchParams.has('sort_by')).toBe(false);
	});
	it.each([
		// Neither a tag nor a synonym that the index has, so only the server can tell.
		[{ allergens_tags: '-en:nutty' }, '/api/v2/search'],
		[{ categories_tags: 'en:chocolate' }, '/api/v2/search'],
		// The index has Chobani and chobani as two brands.
		[{ brands_tags: '-chobani' }, '/api/v2/search'],
		[{ nutrients: { caffeine: '>0' } }, '/api/v2/search'],
		[{ text: 'bar', fields: ['knowledge_panels'] }, '/cgi/search.pl'],
		[{ text: 'bar', sort_by: 'product_name' as const }, '/cgi/search.pl'],
		[{ text: '"*"' }, '/cgi/search.pl'],
	])('leaves %j to the server alone', async (input, path) => {
		const sent = index([], { products: [{ code: '1' }] });
		await api.products.search(input);
		expect(searched(sent)).toHaveLength(1);
		expect(searched(sent)[0]?.origin).toBe('https://world.openfoodfacts.org');
		expect(searched(sent)[0]?.pathname).toBe(path);
	});
	it.each([
		['fails', { text: 'oats' }, () => new Response('', { status: 400 })],
		['sends something else', { text: 'oats' }, () => Response.json({})],
		[
			'runs out of time',
			{ text: 'oats' },
			() =>
				Response.json({
					count: 0,
					page: 1,
					page_size: 20,
					timed_out: true,
					hits: [],
				}),
		],
		[
			'sends a product with a bad field',
			{ text: 'oats' },
			() =>
				Response.json({
					count: 1,
					page: 1,
					page_size: 20,
					hits: [{ code: '1', product_name: 42 }],
				}),
		],
	])('asks the server when the index %s', async (_name, input, first) => {
		const sent = jest
			.spyOn(globalThis, 'fetch')
			.mockResolvedValueOnce(first())
			.mockResolvedValueOnce(
				Response.json({ count: 1, products: [{ code: '1' }] }),
			);
		await expect(
			api.products.search({ ...input, fields: ['code', 'product_name'] }),
		).resolves.toEqual({ count: 1, products: [{ code: '1' }] });
		expect(address(sent, 1).origin).toBe('https://world.openfoodfacts.org');
		expect(sent).toHaveBeenCalledTimes(2);
	});
	it('never says that there is no such brand when only the server could know', async () => {
		const sent = index([]);
		const indexed = sent.getMockImplementation();
		sent.mockImplementation(async (url, init) =>
			indexed && !String(url).includes('//world.')
				? indexed(url, init)
				: new Response('', { status: 500 }),
		);
		await expect(api.products.search({ brands_tags: 'oats' })).rejects.toThrow(
			'answered 500',
		);
		expect(searched(sent)).toHaveLength(2);
	});
	it.each([{ text: 'no such food' }, { categories_tags: 'en:spreads' }])(
		'takes the word of the index that there is no %j',
		async (input) => {
			const sent = index([]);
			await expect(api.products.search(input)).resolves.toMatchObject({
				count: 0,
				products: [],
				note: expect.stringContaining('No food matches every input'),
			});
			expect(searched(sent)).toHaveLength(1);
		},
	);
	it('does not ask twice for a page after the last one', async () => {
		const sent = index([], { count: 3, page: 2 });
		await expect(
			api.products.search({ brands_tags: 'oats', page: 2 }),
		).resolves.toMatchObject({
			count: 3,
			note: expect.stringContaining('after the last product'),
		});
		expect(searched(sent)).toHaveLength(1);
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
