import { send, server } from './client';
import type { routes } from './endpoints/routes';
import {
	mealieEndpointInputSchemas as inputs,
	mealieEndpointOutputSchemas as outputs,
} from './index';

const ORIGIN = 'https://mealie.example.org';
const options = JSON.stringify({ baseUrl: ORIGIN, key: 'fixture' });
type Id = keyof typeof routes;
// Each test checks its own body.
let calls: { method?: string; url: string; body: unknown }[];
let replies: Response[];
// Some replies are broken on purpose.
const json = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), { status });
const done = () => new Response(null, { status: 204 });
const failure = async (call: Promise<unknown>): Promise<Error> =>
	call.then(
		() => {
			throw new Error('The call was expected to fail');
		},
		(error) => error,
	);
const run = (id: Id, args: object) => send(options, id, { ...args });

beforeEach(() => {
	calls = [];
	replies = [];
	jest.spyOn(globalThis, 'fetch').mockImplementation(async (url, init) => {
		const { body } = init ?? {};
		let read: unknown = body;
		if (typeof body === 'string')
			try {
				read = JSON.parse(body);
			} catch {}
		calls.push({
			method: init?.method,
			url: String(url).replace(ORIGIN, ''),
			body: read,
		});
		return replies.shift() ?? Promise.reject(new Error('offline'));
	});
});
afterEach(() => jest.restoreAllMocks());

const A = '5b0d3c1e-8f0a-4c57-9d2b-6a1f3e7c9b10';
const B = 'c2a7f4d8-3b6e-4f19-8a5d-0e9b7c1d2f34';
const query = (url: string) =>
	Object.fromEntries(new URL(url, ORIGIN).searchParams);
const place = (url: string) => new URL(url, ORIGIN).pathname;
const said = () => calls.map(({ method, url }) => `${method} ${place(url)}`);
const missing = () =>
	json({ detail: { message: 'Not found.', error: true } }, 404);

test.each([
	['https://mealie.example.org', 'https://mealie.example.org'],
	['mealie.example.org/', 'https://mealie.example.org'],
	[
		'https://mealie.example.org/g/home/r/pancakes',
		'https://mealie.example.org',
	],
	[
		'https://mealie.example.org/user/profile/api-tokens',
		'https://mealie.example.org',
	],
	['https://example.org/mealie/api/', 'https://example.org/mealie'],
	['http://localhost:9925', 'http://localhost:9925'],
])('reads the server address %s', (raw, expected) => {
	expect(server(raw)).toBe(expected);
});

test.each([
	'http://mealie.example.org',
	'https://user:pass@mealie.example.org',
	'https://mealie.example.org\\@evil.example',
	'ftp://mealie.example.org',
	'https://',
])('refuses the server address %s', (raw) => {
	expect(() => server(raw)).toThrow('Invalid server URL');
});

// One call each: what the agent gives, and what the server gets.
const plain: [Id, object, string, object, unknown][] = [
	[
		'recipes.createFromUrls',
		{ urls: ['https://example.org/a', 'https://example.org/b'] },
		'POST /api/recipes/create/url/bulk',
		{},
		{
			imports: [
				{ url: 'https://example.org/a' },
				{ url: 'https://example.org/b' },
			],
		},
	],
	[
		'recipes.setNotes',
		{ recipe: 'pancakes', notes: [] },
		'PATCH /api/recipes/pancakes',
		{},
		{ notes: [] },
	],
	[
		'recipes.setInstructions',
		{
			recipe: 'pancakes',
			instructions: [{ text: 'Mix.', ingredientReferenceIds: [A] }],
		},
		'PATCH /api/recipes/pancakes',
		{},
		{
			recipeInstructions: [
				{
					text: 'Mix.',
					ingredientReferences: [{ referenceId: A }],
					noteReferences: [],
				},
			],
		},
	],
	[
		'recipes.update',
		{ recipe: 'pancakes', description: '' },
		'PATCH /api/recipes/pancakes',
		{},
		{ description: '' },
	],
	[
		'recipes.update',
		{ recipe: 'pancakes', prepTime: '15 minutes' },
		'PATCH /api/recipes/pancakes',
		{},
		{ prepTime: '15 minutes', prepTimeSeconds: null },
	],
	[
		'recipes.update',
		{ recipe: 'pancakes', totalTimeSeconds: 60 },
		'PATCH /api/recipes/pancakes',
		{},
		{ totalTimeSeconds: 60, totalTime: null },
	],
	[
		'recipes.update',
		{ recipe: 'pancakes', performTime: '1 minute', performTimeSeconds: 60 },
		'PATCH /api/recipes/pancakes',
		{},
		{ performTime: '1 minute', performTimeSeconds: 60 },
	],
	[
		'comments.listForRecipe',
		{ recipe: 'pancakes' },
		'GET /api/recipes/pancakes/comments',
		{},
		undefined,
	],
	[
		'comments.update',
		{ commentId: A, text: 'Good' },
		`PUT /api/comments/${A}`,
		{},
		{ id: A, text: 'Good' },
	],
	[
		'timeline.create',
		{ recipeId: A, subject: 'Cooked' },
		'POST /api/recipes/timeline/events',
		{},
		{ recipeId: A, subject: 'Cooked', eventType: 'comment' },
	],
	[
		'timeline.list',
		{ recipeId: A, perPage: 5 },
		'GET /api/recipes/timeline/events',
		{ perPage: '5', queryFilter: `recipe_id = "${A}"` },
		undefined,
	],
	['timeline.list', {}, 'GET /api/recipes/timeline/events', {}, undefined],
	[
		'shoppingItems.list',
		{ shoppingListId: A, checked: false },
		'GET /api/households/shopping/items',
		{ queryFilter: `shopping_list_id = "${A}" AND checked = false` },
		undefined,
	],
	[
		'shoppingItems.list',
		{ shoppingListId: A },
		'GET /api/households/shopping/items',
		{ queryFilter: `shopping_list_id = "${A}"` },
		undefined,
	],
	[
		'shoppingItems.create',
		{ shoppingListId: A, items: [{ note: 'Salt' }] },
		'POST /api/households/shopping/items/create-bulk',
		{},
		[{ note: 'Salt', shoppingListId: A }],
	],
	[
		'foods.create',
		{ name: 'flour', aliases: ['plain flour'] },
		'POST /api/foods',
		{},
		{ name: 'flour', aliases: [{ name: 'plain flour' }] },
	],
	['units.create', { name: 'gram' }, 'POST /api/units', {}, { name: 'gram' }],
	[
		'shoppingItems.delete',
		{ ids: [A, B] },
		'DELETE /api/households/shopping/items',
		{ ids: B },
		undefined,
	],
	[
		'cookbooks.create',
		{ name: 'Quick', queryFilterString: 'tags.name = "Quick"' },
		'POST /api/households/cookbooks',
		{},
		{ name: 'Quick', queryFilterString: 'tags.name = "Quick"' },
	],
	[
		'mealPlanRules.create',
		{ day: 'friday', entryType: 'side', queryFilterString: 'rating > 3' },
		'POST /api/households/mealplans/rules',
		{},
		{ day: 'friday', entryType: 'side', queryFilterString: 'rating > 3' },
	],
	[
		'mealPlans.reorder',
		{ date: '2027-01-08', entryIds: [2, 1] },
		'PUT /api/households/mealplans/reorder',
		{},
		[{ date: '2027-01-08', entryIds: [2, 1], endDate: null }],
	],
	[
		'mealPlans.reorder',
		{ date: '2027-01-08', wholeWeek: true, entryIds: [2, 1] },
		'PUT /api/households/mealplans/reorder',
		{},
		[{ date: '2027-01-08', entryIds: [2, 1], endDate: '2027-01-14' }],
	],
	[
		'mealPlans.create',
		{ date: '2027-02-26', wholeWeek: true, entryType: 'side', title: 'Bread' },
		'POST /api/households/mealplans',
		{},
		{
			date: '2027-02-26',
			endDate: '2027-03-04',
			entryType: 'side',
			title: 'Bread',
		},
	],
	[
		'mealPlans.createRandom',
		{ date: '2027-01-08', entryType: 'side' },
		'POST /api/households/mealplans/random',
		{},
		{ date: '2027-01-08', endDate: null, entryType: 'side' },
	],
	[
		'mealPlans.list',
		{ start_date: '2027-01-04' },
		'GET /api/households/mealplans',
		{ start_date: '2027-01-04', include_week_entries: 'true' },
		undefined,
	],
	[
		'mealPlans.list',
		{ include_week_entries: false },
		'GET /api/households/mealplans',
		{ include_week_entries: 'false' },
		undefined,
	],
];
test('the list of plain calls is filled', () =>
	expect(plain.length).toBeGreaterThan(15));
const page = {
	page: 1,
	per_page: 50,
	total: 1,
	total_pages: 1,
	items: [{ id: A, name: 'one' }],
};
const REPLIES: Partial<Record<Id, unknown>> = {
	'recipes.createFromUrls': { reportId: A },
	'comments.listForRecipe': [{ id: A, text: 'Good' }],
	'mealPlans.reorder': null,
	'shoppingItems.delete': { message: '', error: false },
	'mealPlans.list': {
		...page,
		items: [{ id: 12, date: '2027-01-08', entryType: 'side' }],
	},
	'mealPlans.create': {
		id: 12,
		date: '2027-02-26',
		entryType: 'side',
		title: 'Bread',
	},
	'mealPlans.createRandom': {
		id: 12,
		date: '2027-01-08',
		entryType: 'side',
		recipeId: A,
	},
	'timeline.list': page,
	'shoppingItems.list': page,
	'shoppingItems.create': {
		createdItems: [{ id: A, note: 'Salt' }],
		updatedItems: [],
		deletedItems: [],
	},
};
test.each(plain)('%s sends %j', async (id, args, sent, search, body) => {
	replies = [
		json(
			id in REPLIES ? REPLIES[id] : { id: A, slug: 'pancakes', name: 'one' },
		),
	];
	expect(
		outputs[id].safeParse(await run(id, inputs[id].parse(args))).error,
	).toBeUndefined();
	expect(calls).toHaveLength(1);
	expect(said()).toEqual([sent]);
	expect(query(calls[0]!.url)).toEqual(search);
	expect(calls[0]!.body).toEqual(body);
});

test.each([
	['recipes.getImage', { recipeId: A, file: 'original.webp' }],
	['recipes.getAsset', { recipeId: A, file: 'scan.pdf' }],
	['recipes.exportPdf', { recipe: 'pancakes' }],
	['cookbooks.exportPdf', { cookbookId: A }],
] as const)('%s gives the file', async (id, args) => {
	replies = [
		new Response('file', { headers: { 'Content-Type': 'application/pdf' } }),
	];
	expect(await run(id, inputs[id].parse(args))).toMatchObject({
		byteLength: 4,
	});
	expect(calls).toHaveLength(1);
});

test('an id becomes the slug where the server only takes that', async () => {
	replies = [json({ id: A, slug: 'pancakes' }), json([])];
	await run('comments.listForRecipe', { recipe: A });
	expect(said()).toEqual([
		`GET /api/recipes/${A}`,
		'GET /api/recipes/pancakes/comments',
	]);
	const short = A.replaceAll('-', '');
	replies = [json({ id: A, slug: 'pancakes' }), json([])];
	await run('comments.listForRecipe', { recipe: short });
	expect(said().slice(2)).toEqual([
		`GET /api/recipes/${short}`,
		'GET /api/recipes/pancakes/comments',
	]);
});

// The record the server has, the change, and what goes back: all of it, as the server would put a default in each gap.
const food = {
	id: A,
	groupId: B,
	name: 'flour',
	pluralName: null,
	description: 'Wheat',
	labelId: B,
	aliases: [{ name: 'plain' }],
	substitutions: [],
	householdsWithIngredientFood: ['family'],
	extras: { shop: '1' },
};
const book = {
	id: A,
	name: 'Quick',
	description: 'Fast',
	position: 3,
	public: true,
	queryFilterString: 'tags.name = "Quick"',
};
const entry = {
	id: 12,
	groupId: A,
	userId: B,
	date: '2027-01-08',
	endDate: null,
	entryType: 'dinner',
	title: '',
	text: '',
	recipeId: A,
	recipeScale: 2,
};
const updates: [Id, object, object, object][] = [
	[
		'foods.update',
		{ foodId: A, description: '' },
		{ ...food, recipeCount: 3 },
		{ ...food, id: undefined, groupId: undefined, description: '' },
	],
	[
		'foods.update',
		{ foodId: A, aliases: [] },
		food,
		{ ...food, id: undefined, groupId: undefined, aliases: [] },
	],
	[
		'units.update',
		{ unitId: A, name: 'g' },
		{
			id: A,
			name: 'gram',
			fraction: false,
			useAbbreviation: true,
			abbreviation: 'g',
			standardQuantity: 1,
		},
		{
			name: 'g',
			fraction: false,
			useAbbreviation: true,
			abbreviation: 'g',
			standardQuantity: 1,
		},
	],
	[
		'labels.update',
		{ labelId: A, name: 'Bread' },
		{ id: A, groupId: B, name: 'Bakery', color: '#112233' },
		{ id: A, groupId: B, name: 'Bread', color: '#112233' },
	],
	[
		'tools.update',
		{ toolId: A, name: 'Mixer' },
		{ id: A, slug: 'blender', name: 'Blender', householdsWithTool: ['family'] },
		{ name: 'Mixer', householdsWithTool: ['family'] },
	],
	[
		'cookbooks.update',
		{ cookbookId: A, position: 1 },
		book,
		{ ...book, id: undefined, position: 1 },
	],
	[
		'cookbooks.setPublic',
		{ cookbookId: A, public: false },
		book,
		{ ...book, id: undefined, public: false },
	],
	[
		'mealPlans.update',
		{ entryId: 12, date: '2027-01-09' },
		{ ...entry, position: 4, recipe: {} },
		{ ...entry, date: '2027-01-09' },
	],
	[
		'mealPlans.update',
		{ entryId: 12, date: '2027-01-09' },
		{ ...entry, endDate: '2027-01-14' },
		{ ...entry, date: '2027-01-09', endDate: '2027-01-15' },
	],
	[
		'mealPlans.update',
		{ entryId: 12, wholeWeek: false },
		{ ...entry, endDate: '2027-01-14' },
		entry,
	],
	[
		'mealPlanRules.update',
		{ ruleId: A, day: 'unset' },
		{
			id: A,
			day: 'friday',
			entryType: 'side',
			queryFilterString: 'rating > 3',
		},
		{ day: 'unset', entryType: 'side', queryFilterString: 'rating > 3' },
	],
	[
		'timeline.update',
		{ eventId: A, eventMessage: 'Good' },
		{ id: A, subject: 'Cooked', eventMessage: '' },
		{ subject: 'Cooked', eventMessage: 'Good' },
	],
];
test('the list of updates is filled', () =>
	expect(updates.length).toBeGreaterThan(8));
test.each(updates)(
	'%s keeps what is left out of %j',
	async (id, args, old, sent) => {
		replies = [
			json(old),
			json({ ...sent, id: A, queryFilter: { parts: [{}] } }),
		];
		await run(id, inputs[id].parse(args));
		expect(calls.map(({ method }) => method)).toEqual(['GET', 'PUT']);
		expect(calls[1]!.body).toEqual(JSON.parse(JSON.stringify(sent)));
	},
);
test.each(updates)(
	'%s stops when another record comes back',
	async (id, args) => {
		replies = [json({ id: 'other' })];
		expect((await failure(run(id, args))).message).toContain(
			'Nothing was changed',
		);
		expect(calls).toHaveLength(1);
	},
);

test('household preferences left out stay', async () => {
	replies = [
		json({ id: A, privateHousehold: true, firstDayOfWeek: 0 }),
		json({ id: A, privateHousehold: true, firstDayOfWeek: 1, token: 'x' }),
	];
	expect(
		await run('household.updatePreferences', { firstDayOfWeek: 1 }),
	).toEqual({ privateHousehold: true, firstDayOfWeek: 1 });
	expect(calls[1]!.body).toEqual({
		id: A,
		privateHousehold: true,
		firstDayOfWeek: 1,
	});
	replies = [json({})];
	expect(
		(await failure(run('household.updatePreferences', { firstDayOfWeek: 1 })))
			.message,
	).toContain('Nothing was changed');
});

test('nobody is told that something is hidden when the answer does not show it', async () => {
	const settings = { public: true, locked: false };
	const cases: [Id, object, object, string][] = [
		[
			'household.updatePreferences',
			{ privateHousehold: true, firstDayOfWeek: 1 },
			{ id: A, privateHousehold: false, firstDayOfWeek: 1 },
			'privateHousehold',
		],
		[
			'recipes.setSettings',
			{ recipe: 'pancakes', public: false },
			{ id: A, slug: 'pancakes', settings },
			'public',
		],
		[
			'cookbooks.setPublic',
			{ cookbookId: A, public: false },
			{ ...book, public: true },
			'public',
		],
	];
	for (const [id, args, old, name] of cases)
		for (const reply of [
			old,
			{},
			{ status: 'rejected' },
			{ message: 'Not saved' },
			null,
		]) {
			replies = [json(old), json(reply)];
			const { message } = await failure(run(id, args));
			expect(message).toContain('the answer does not show');
			expect(message).toContain(name);
		}
});
test('a change without its result is not taken for done', async () => {
	const file = {
		base64: 'SGVsbG8=',
		filename: 'scan.png',
		contentType: 'image/png',
	};
	const old = json({ id: A, shoppingListId: B, note: 'x' });
	const cases: [Id, object, Response[]][] = [
		[
			'shoppingItems.create',
			{ shoppingListId: A, items: [{ note: 'Salt' }] },
			[],
		],
		['shoppingItems.update', { itemId: A, quantity: 3 }, [old]],
		['shoppingItems.setChecked', { ids: [A], checked: true }, [old]],
		['recipes.addAsset', { recipe: 'pancakes', name: 'Scan', file }, []],
		[
			'recipes.addAssetFromUrl',
			{ recipe: 'pancakes', url: 'https://example.org/a.pdf' },
			[],
		],
	];
	for (const [id, args, before] of cases)
		for (const odd of [{}, { status: 'rejected' }, { message: 'Not saved' }]) {
			replies = [...before.map((one) => one.clone()), json(odd)];
			expect(outputs[id].safeParse(await run(id, args)).success).toBe(false);
		}
});

test('nutrition and settings of a recipe are filled up from what it has', async () => {
	const old = {
		id: A,
		slug: 'pancakes',
		nutrition: { calories: '1', fatContent: '2' },
		settings: { public: true, locked: false },
	};
	replies = [json(old), json(old)];
	await run('recipes.update', {
		recipe: 'pancakes',
		nutrition: { fatContent: '3' },
	});
	expect(calls[1]!.body).toEqual({
		nutrition: { calories: '1', fatContent: '3' },
	});
	calls = [];
	replies = [
		json(old),
		json({ ...old, settings: { public: true, locked: true } }),
	];
	await run('recipes.setSettings', { recipe: 'pancakes', locked: true });
	expect(calls[1]!.body).toEqual({ settings: { public: true, locked: true } });
	replies = [json({ id: A, slug: 'pancakes' })];
	expect(
		(
			await failure(
				run('recipes.setSettings', { recipe: 'pancakes', locked: true }),
			)
		).message,
	).toContain('Nothing was changed');
});

test('a list keeps its items when it gets a new name', async () => {
	const old = {
		id: A,
		name: 'Week',
		groupId: B,
		userId: B,
		listItems: [{ id: B, note: 'Salt' }],
	};
	replies = [json(old), json(old)];
	await run('shoppingLists.rename', { shoppingListId: A, name: 'Weekend' });
	expect(calls[1]).toMatchObject({
		method: 'PUT',
		body: { ...old, name: 'Weekend' },
	});
	replies = [json({ id: A, name: 'Week' })];
	expect(
		(
			await failure(
				run('shoppingLists.rename', { shoppingListId: A, name: 'x' }),
			)
		).message,
	).toContain('Nothing was changed');
	expect(calls).toHaveLength(3);
});

test('ingredients take the real foods, units and recipes', async () => {
	const C = 'a1a7f4d8-3b6e-4f19-8a5d-0e9b7c1d2f99';
	replies = [
		json({ id: A, name: 'flour' }),
		json({ id: B, name: 'gram' }),
		json({ id: C, slug: 'sauce' }),
		json({ id: B, slug: 'pancakes' }),
		json({ id: B }),
	];
	await run('recipes.setIngredients', {
		recipe: 'pancakes',
		ingredients: [
			{ quantity: 2, foodId: A, unitId: B, note: 'x' },
			{ recipeId: C },
			{ note: 'salt' },
		],
	});
	expect(said()).toEqual([
		`GET /api/foods/${A}`,
		`GET /api/units/${B}`,
		`GET /api/recipes/${C}`,
		'GET /api/recipes/pancakes',
		'PATCH /api/recipes/pancakes',
	]);
	// Without the id the server would let a recipe be an ingredient of itself.
	expect(calls[4]!.body).toEqual({
		id: B,
		recipeIngredient: [
			{
				quantity: 2,
				note: 'x',
				food: { id: A, name: 'flour' },
				unit: { id: B, name: 'gram' },
				referencedRecipe: null,
			},
			{
				quantity: 0,
				food: null,
				unit: null,
				referencedRecipe: { id: C, slug: 'sauce' },
			},
			{
				quantity: 0,
				note: 'salt',
				food: null,
				unit: null,
				referencedRecipe: null,
			},
		],
	});
});
test.each([
	[
		'recipes.setIngredients',
		{ recipe: 'pancakes', ingredients: [{ foodId: A }] },
	],
	['shoppingItems.create', { shoppingListId: A, items: [{ foodId: A }] }],
	[
		'shoppingLists.addRecipes',
		{ shoppingListId: A, recipes: [{ recipeId: A }] },
	],
	['shoppingItems.setChecked', { ids: [A], checked: true }],
] as const)(
	'%s changes nothing with an id the server does not know',
	async (id, args) => {
		replies = [missing()];
		expect((await failure(run(id, args))).message).toMatch(
			/there is nothing with the id .* Nothing was changed/,
		);
		expect(calls).toHaveLength(1);
	},
);

test('the recipes of a list are looked up first', async () => {
	replies = [
		json({ id: A, slug: 'pancakes' }),
		json({ id: B, name: 'Week', listItems: [] }),
	];
	const args = {
		shoppingListId: B,
		recipes: [{ recipeId: A, recipeIncrementQuantity: 2 }],
	};
	expect(
		outputs['shoppingLists.addRecipes'].safeParse(
			await run(
				'shoppingLists.addRecipes',
				inputs['shoppingLists.addRecipes'].parse(args),
			),
		).error,
	).toBeUndefined();
	expect(said()).toEqual([
		`GET /api/recipes/${A}`,
		`POST /api/households/shopping/lists/${B}/recipe`,
	]);
	expect(calls[1]!.body).toEqual(args.recipes);
});

test('tags are sent as the server has them, and unknown ones are refused', async () => {
	const tag = { id: A, name: 'Quick', slug: 'quick' };
	replies = [json({ items: [tag] }), json({ id: B })];
	await run('recipes.setOrganizers', {
		recipe: 'pancakes',
		tagIds: [A],
		toolIds: [],
	});
	expect(calls[0]!.url).toBe('/api/organizers/tags?perPage=-1');
	expect(calls[1]!.body).toEqual({ tags: [tag], tools: [] });
	replies = [json({ items: [tag] })];
	expect(
		(
			await failure(
				run('recipes.setOrganizers', { recipe: 'pancakes', categoryIds: [B] }),
			)
		).message,
	).toContain('Nothing was changed');
	expect(calls).toHaveLength(3);
});

test('adding tags says which recipes did not take them', async () => {
	const tag = { id: A, name: 'Quick' };
	replies = [
		json({ items: [tag] }),
		json({ id: A, slug: 'one' }),
		json({ id: B, slug: 'two' }),
		json(null),
		json({ id: A, slug: 'one', tags: [tag] }),
		json({ id: B, slug: 'two', tags: [] }),
	];
	expect(
		await run('recipes.addTags', { recipes: ['one', B], tagIds: [A] }),
	).toEqual({ changed: ['one'], notChanged: ['two'] });
	expect(calls[3]!.body).toEqual({ recipes: ['one', 'two'], tags: [tag] });
	replies = [
		json({ items: [tag] }),
		json({ id: A, slug: 'one' }),
		json(null),
		json({ id: A, slug: 'one', recipeCategory: [tag] }),
	];
	expect(
		await run('recipes.addCategories', { recipes: ['one'], categoryIds: [A] }),
	).toEqual({ changed: ['one'], notChanged: [] });
});

test('deleting several recipes stops before the first when one is missing', async () => {
	replies = [json({ id: A, slug: 'one' }), missing()];
	await failure(run('recipes.deleteMany', { recipes: ['one', 'two'] }));
	expect(calls.map(({ method }) => method)).toEqual(['GET', 'GET']);
	replies = [json({ id: A, slug: 'one' }), json(null)];
	await run('recipes.deleteMany', { recipes: [A] });
	expect(calls.at(-1)!.body).toEqual({ recipes: ['one'] });
});

test('a whole recipe goes as schema.org data', async () => {
	replies = [json('pancakes', 201)];
	const args = {
		name: 'Pancakes',
		recipeInstructions: ['Mix.'],
		keywords: ['Quick', 'Sweet'],
		includeTags: true,
		url: 'https://example.org/a',
	};
	expect(
		await run(
			'recipes.createFromData',
			inputs['recipes.createFromData'].parse(args),
		),
	).toEqual({ slug: 'pancakes' });
	// The body of this call is JSON text in a field.
	const { data, ...rest } = calls[0]!.body as { data: string };
	expect(rest).toEqual({ includeTags: true, url: 'https://example.org/a' });
	expect(JSON.parse(data)).toEqual({
		'@context': 'https://schema.org',
		'@type': 'Recipe',
		name: 'Pancakes',
		url: 'https://example.org/a',
		keywords: 'Quick, Sweet',
		recipeInstructions: [{ '@type': 'HowToStep', text: 'Mix.' }],
	});
});

test('a page without a recipe is said to have none', async () => {
	replies = [
		json('recipe_scrapers was unable to scrape this URL'),
		json({ detail: { message: 'BAD_RECIPE_DATA' } }, 400),
	];
	expect(
		(await failure(run('recipes.previewUrl', { url: 'https://example.org' })))
			.message,
	).toContain('no recipe was found');
	expect(
		(
			await failure(
				run('recipes.createFromUrl', { url: 'https://example.org' }),
			)
		).message,
	).toContain('no recipe was found');
	replies = [json({ name: 'Pancakes' })];
	expect(
		await run('recipes.previewUrl', { url: 'https://example.org' }),
	).toEqual({ name: 'Pancakes' });
});

test('files go with the ending of their name', async () => {
	replies = [
		json({ image: 'x' }),
		json({ name: 'Scan', fileName: 'scan.png' }),
	];
	const file = {
		base64: 'SGVsbG8=',
		filename: 'Scan.PNG',
		contentType: 'image/png',
	};
	await run('recipes.uploadImage', { recipe: 'pancakes', image: file });
	await run('recipes.addAsset', { recipe: 'pancakes', name: 'Scan', file });
	const [picture, asset] = calls.map(({ body }) =>
		body instanceof FormData
			? [...body.entries()].map(([name, value]) => [
					name,
					typeof value === 'string' ? value : value.name,
				])
			: [],
	);
	expect(picture).toEqual(
		expect.arrayContaining([
			['extension', 'png'],
			['image', 'Scan.PNG'],
		]),
	);
	expect(asset).toEqual(
		expect.arrayContaining([
			['extension', 'png'],
			['icon', 'mdi-file'],
			['name', 'Scan'],
			['file', 'Scan.PNG'],
		]),
	);
	expect(
		(
			await failure(
				run('recipes.uploadImage', {
					recipe: 'pancakes',
					image: { ...file, filename: 'scan' },
				}),
			)
		).message,
	).toContain('needs a name with an ending');
	expect(calls).toHaveLength(2);
});

test('stars and favourites go to the user of the token', async () => {
	const sent: [Id, object, string][] = [
		['ratings.set', { rating: 4 }, `POST /api/users/${B}/ratings/pancakes`],
		['favorites.add', {}, `POST /api/users/${B}/favorites/pancakes`],
		['favorites.remove', {}, `DELETE /api/users/${B}/favorites/pancakes`],
	];
	for (const [id, args, call] of sent) {
		calls = [];
		replies = [json({ id: B }), json(null)];
		await run(id, { recipe: 'pancakes', ...args });
		expect(said()).toEqual(['GET /api/users/self', call]);
	}
	calls = [];
	replies = [json({})];
	await failure(run('ratings.set', { recipe: 'pancakes', rating: 4 }));
	expect(calls).toHaveLength(1);
});

test('an item keeps what is left out, and a new food takes the place of the old one', async () => {
	const items = {
		createdItems: [],
		updatedItems: [{ id: A, note: 'x' }],
		deletedItems: [],
	};
	const old = {
		id: A,
		shoppingListId: B,
		quantity: 2,
		note: 'x',
		foodId: A,
		food: { id: A, name: 'milk' },
		recipeReferences: [{ recipeId: B }],
	};
	replies = [json(old), json(items)];
	await run('shoppingItems.update', { itemId: A, quantity: 3 });
	expect(calls[1]!.body).toEqual({ ...old, quantity: 3 });
	calls = [];
	replies = [json(old), json({ id: B }), json(items)];
	await run('shoppingItems.update', { itemId: A, foodId: B });
	expect(calls[2]!.body).toEqual({ ...old, foodId: B, food: null });
	calls = [];
	replies = [json(old), json(items)];
	await run('shoppingItems.setChecked', { ids: [A], checked: true });
	expect(calls[1]!.body).toEqual([{ ...old, checked: true }]);
});

test('a filter the server did not understand is reported', async () => {
	replies = [json({ id: A, queryFilter: { parts: [] } }, 201)];
	const { message } = await failure(
		run('cookbooks.create', {
			name: 'Quick',
			queryFilterString: 'tags.name = Quick',
		}),
	);
	expect(message).toContain(A);
	expect(message).toContain('finds every recipe');
	for (const bad of ['rubbish', 'quick dinners', ''])
		expect(
			inputs['cookbooks.create'].safeParse({
				name: 'x',
				queryFilterString: bad,
			}).success,
		).toBe(false);
	for (const good of [
		'tags.name = "Quick"',
		'recipeCategory.id IN ["a"]',
		'tags.name CONTAINS ALL ["a", "b"]',
		'(rating >= 4 OR last_made IS NONE)',
		'name NOT LIKE "%x%"',
	])
		expect(
			inputs['cookbooks.create'].safeParse({
				name: 'x',
				queryFilterString: good,
			}).success,
		).toBe(true);
});

test('accounts and households show no tokens, webhooks or addresses', async () => {
	const secret = 'made-up-secret';
	const user = {
		id: A,
		username: 'sam',
		tokens: [{ name: secret }],
		cacheKey: secret,
		later: secret,
	};
	replies = [
		json(user),
		json({
			id: A,
			name: 'Family',
			webhooks: [{ url: secret }],
			later: secret,
			users: [{ ...user, fullName: 'Sam' }],
			preferences: { privateHousehold: true, later: secret },
		}),
		json({
			page: 1,
			per_page: 50,
			total: 1,
			total_pages: 1,
			next: secret,
			items: [user],
		}),
		json({ id: A, name: 'Home', aiProviderSettings: { key: secret } }),
	];
	expect(await run('users.getMe', {})).toEqual({ id: A, username: 'sam' });
	expect(await run('household.get', {})).toEqual({
		id: A,
		name: 'Family',
		users: [{ id: A, fullName: 'Sam' }],
		preferences: { privateHousehold: true },
	});
	expect(await run('household.listMembers', {})).toEqual({
		page: 1,
		per_page: 50,
		total: 1,
		total_pages: 1,
		items: [{ id: A, username: 'sam' }],
	});
	expect(await run('group.get', {})).toEqual({ id: A, name: 'Home' });
});

test('records that come along are short', async () => {
	replies = [
		json({
			id: A,
			extras: { a: 'b' },
			tags: [{ id: B, name: 'Quick', slug: 'quick', recipeCount: 0 }],
			recipeIngredient: [
				{
					food: { id: B, name: 'flour', extras: {} },
					unit: null,
					referencedRecipe: {
						id: A,
						name: 'Sauce',
						slug: 'sauce',
						settings: {},
					},
				},
			],
		}),
	];
	expect(await run('recipes.get', { recipe: 'x' })).toEqual({
		id: A,
		tags: [{ id: B, name: 'Quick', slug: 'quick' }],
		recipeIngredient: [
			{
				food: { id: B, name: 'flour' },
				unit: null,
				referencedRecipe: { id: A, name: 'Sauce', slug: 'sauce' },
			},
		],
	});
});

test.each([
	[
		401,
		{ detail: 'Could not validate credentials' },
		'the credentials were refused',
	],
	[403, { detail: { message: 'x' } }, 'the user of this token may not do this'],
	[409, { detail: { message: 'This item already exists' } }, 'exists already'],
	[
		400,
		{ detail: "invalid attribute string: 'secret'" },
		'a field that does not exist here',
	],
	[404, { detail: 'secret' }, 'there is no such record'],
	[422, { detail: [{ loc: ['body', 'name'], msg: 'secret' }] }, 'Check name'],
])('a %s is told in our own words', async (status, body, words) => {
	replies = [json(body, status)];
	const { message } = await failure(run('foods.create', { name: 'x' }));
	expect(message).toContain(words);
	expect(message).not.toContain('secret');
});

const refused: [Id, object][] = [
	['recipes.get', { recipe: '../users/self' }],
	['recipes.list', { tags: ['quick'] }],
	['recipes.list', { perPage: -1 }],
	['recipes.update', { recipe: 'x' }],
	['recipes.update', { recipe: 'x', nutrition: {} }],
	['recipes.setIngredients', { recipe: 'x', ingredients: [{ quantity: 1 }] }],
	[
		'recipes.setIngredients',
		{ recipe: 'x', ingredients: [{ foodId: A, recipeId: B }] },
	],
	['recipes.createFromUrl', { url: 'http://example.org' }],
	['recipes.createFromData', { name: 'x' }],
	['recipes.suggest', { limit: 3 }],
	['foods.merge', { fromFood: A, toFood: A }],
	['foods.update', { foodId: A }],
	['mealPlans.create', { date: '2027-01-08', entryType: 'dinner' }],
	[
		'mealPlans.create',
		{ date: '2027-01-08', entryType: 'dinner', text: 'Eat out' },
	],
	['shoppingItems.create', { shoppingListId: A, items: [{ quantity: 1 }] }],
	['shoppingItems.delete', { ids: [] }],
	['household.updatePreferences', {}],
	['labels.create', { name: 'x', color: 'red' }],
];
test('the list of refused inputs is filled', () =>
	expect(refused.length).toBeGreaterThan(10));
test.each(refused)('%s refuses %j', (id, args) => {
	expect(inputs[id].safeParse(args).success).toBe(false);
});

test('a new item waits until the list has its new name', async () => {
	replies = [
		json({ id: A, name: 'Old', listItems: [] }),
		json({ id: A }),
		json({ createdItems: [] }),
	];
	const rename = run('shoppingLists.rename', {
		shoppingListId: A,
		name: 'New',
	});
	await Promise.all([
		rename,
		run('shoppingItems.create', {
			shoppingListId: A,
			items: [{ note: 'Salt' }],
		}),
	]);
	expect(calls.map(({ method }) => method)).toEqual(['GET', 'PUT', 'POST']);
});

test('changes of one recipe wait for each other, by slug and by id', async () => {
	const old = {
		id: A,
		slug: 'pancakes',
		settings: { public: true, locked: false },
	};
	replies = [
		json(old),
		json({ ...old, settings: { public: false, locked: false } }),
		json({ ...old, settings: { public: false, locked: false } }),
		json({ ...old, settings: { public: false, locked: true } }),
	];
	await Promise.all([
		run('recipes.setSettings', { recipe: 'pancakes', public: false }),
		run('recipes.setSettings', { recipe: A.toUpperCase(), locked: true }),
	]);
	expect(calls.map(({ method }) => method)).toEqual([
		'GET',
		'PATCH',
		'GET',
		'PATCH',
	]);
	expect(calls[3]!.body).toEqual({ settings: { public: false, locked: true } });
});
test('two changes of the preferences wait for each other', async () => {
	const old = { id: A, privateHousehold: true, firstDayOfWeek: 0 };
	replies = [
		json(old),
		json({ ...old, firstDayOfWeek: 1 }),
		json({ ...old, firstDayOfWeek: 1 }),
		json({ ...old, firstDayOfWeek: 1, privateHousehold: false }),
	];
	await Promise.all([
		run('household.updatePreferences', { firstDayOfWeek: 1 }),
		run('household.updatePreferences', { privateHousehold: false }),
	]);
	expect(calls.map(({ method }) => method)).toEqual([
		'GET',
		'PUT',
		'GET',
		'PUT',
	]);
	expect(calls[3]!.body).toEqual({
		...old,
		firstDayOfWeek: 1,
		privateHousehold: false,
	});
});

test('a delete is done with a message that is no error or with the record it was about', async () => {
	const deletes: [Id, object, unknown][] = [
		[
			'comments.delete',
			{ commentId: A },
			{ message: 'Comment deleted', error: false },
		],
		['cookbooks.delete', { cookbookId: A }, { id: A, name: 'Quick' }],
		['recipes.delete', { recipe: 'Pancakes' }, { id: B, slug: 'pancakes' }],
		[
			'recipes.delete',
			{ recipe: A.replaceAll('-', '') },
			{ id: A, slug: 'pancakes' },
		],
		['recipes.delete', { recipe: 'apple-pie' }, { id: B, slug: 'apple-pie' }],
		['tags.merge', { fromId: B, toId: A }, { id: A, name: 'Quick' }],
		['mealPlans.delete', { entryId: 4 }, { id: 4 }],
	];
	for (const [id, args, reply] of deletes) {
		replies = [json(reply)];
		expect(await run(id, args)).toBeNull();
		for (const odd of [
			{ message: 'Not saved' },
			{ id: 'other', slug: 'other' },
			{ status: 'rejected' },
			false,
		]) {
			replies = [json(odd)];
			// The schema for a change without a result takes nothing else.
			expect(outputs[id].safeParse(await run(id, args)).success).toBe(false);
		}
	}
});

test('an answer that is no record is not made into an empty one', async () => {
	for (const id of [
		'server.getInfo',
		'household.getPreferences',
		'users.getMe',
	] as const)
		for (const reply of [42, []]) {
			replies = [json(reply)];
			const shown = await run(id, {});
			expect([id, shown]).toEqual([id, reply]);
			expect(outputs[id].safeParse(shown).success).toBe(false);
		}
});

test('checks a long filter at once', () => {
	const start = Date.now();
	for (const queryFilter of [
		`a${' '.repeat(100_000)}!`,
		`${'a '.repeat(999)}!`,
		`${'NOT '.repeat(499)}!`,
		`a${' '.repeat(1990)}!`,
	])
		expect(inputs['recipes.list'].safeParse({ queryFilter }).success).toBe(
			false,
		);
	expect(Date.now() - start).toBeLessThan(1000);
	for (const queryFilter of [
		'tags.name = "Quick"',
		'rating >= 4 AND (tags.name IN ["a"])',
		'(name LIKE "%a%")',
		'tags.name NOT IN ["a"]',
		'lastMade IS NULL',
		'tags.name CONTAINS ALL ["a"]',
		'name="a"',
	])
		expect(
			inputs['recipes.list'].safeParse({ queryFilter }).error,
		).toBeUndefined();
});

test('an id can be written in capitals', async () => {
	const BIG = A.toUpperCase();
	replies = [
		json({ id: A, name: 'Milk' }),
		json({ id: A, name: 'Milk', description: 'x' }),
	];
	await run('foods.update', { foodId: BIG, description: 'x' });
	expect(calls.map(({ method }) => method)).toEqual(['GET', 'PUT']);
	calls = [];
	replies = [
		json({ id: A, name: 'Milk' }),
		json({ id: B, slug: 'pancakes' }),
		json({ id: B, slug: 'pancakes' }),
	];
	await run('recipes.setIngredients', {
		recipe: 'pancakes',
		ingredients: [{ foodId: BIG }, { foodId: A }],
	});
	expect(calls.at(-1)!.body).toMatchObject({
		recipeIngredient: [{ food: { name: 'Milk' } }, { food: { name: 'Milk' } }],
	});
	// One item in two spellings is read and sent once.
	calls = [];
	replies = [json({ id: A, checked: false }), json({ updatedItems: [] })];
	await run('shoppingItems.setChecked', { ids: [A, BIG], checked: true });
	expect(calls.map(({ method }) => method)).toEqual(['GET', 'PUT']);
	expect(calls[1]!.body).toEqual([{ id: A, checked: true }]);
});
