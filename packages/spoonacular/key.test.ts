import { createCorsair } from 'corsair/core';
import { spoonacular } from './index';

const saved = 'fixture-key';
function sdk(key: string | undefined = saved) {
	return createCorsair({
		plugins: [spoonacular({ key, permissions: { mode: 'open' } })],
	}).spoonacular.api;
}
function answer(body: object, status = 200) {
	return jest
		.spyOn(globalThis, 'fetch')
		.mockImplementation(async () => Response.json(body, { status }));
}
const url = (sent: jest.SpyInstance) =>
	new URL(String(sent.mock.lastCall?.[0]));
const page = { offset: 0, number: 10, results: [], totalResults: 0 };
afterEach(() => jest.restoreAllMocks());

it('sends the key in a header, never in the address', async () => {
	const sent = answer({ text: 'x' });
	await sdk().food.getRandomTrivia({});
	const { headers } = sent.mock.lastCall?.[1] ?? {};
	expect(new Headers(headers).get('x-api-key')).toBe(saved);
	expect(url(sent).href).not.toContain(saved);
});
it.each(['', 'short', 'bad key here', 'fixture-key\nX-Other: 1'])(
	'makes no call with the key %j',
	async (key) => {
		const sent = answer({ text: 'x' });
		await expect(sdk(key).food.getRandomTrivia({})).rejects.toThrow();
		expect(sent).not.toHaveBeenCalled();
	},
);
it.each([
	[401, 401, 'key was not accepted'],
	[402, 402, 'used up'],
	[404, 404, 'Nothing was found'],
	// It reports that it found nothing inside a 200, too.
	[200, 404, 'Nothing was found'],
])('explains a failure inside a %s', async (sent, status, hint) => {
	answer({ status: 'failure', code: 1, message: `no SECRET1 ${saved}` }, sent);
	const error = await sdk()
		.ingredients.listSubstitutes({ name: 'SECRET1' })
		.catch((e: Error) => e);
	expect(error).toMatchObject({
		status,
		message: expect.stringContaining(hint),
	});
	const text = `${error} ${JSON.stringify(error)}`;
	expect(text).not.toContain('SECRET1');
	expect(text).not.toContain(saved);
});
it('turns limits for nutrients and lists into inputs of the API', async () => {
	const sent = answer(page);
	await sdk().recipes.search({
		cuisines: ['thai', 'indian'],
		nutrients: { Protein: { min: 20 }, VitaminC: { min: 1, max: 90 } },
		max_minutes: 30,
		limit: 5,
		offset: 10,
	});
	expect(Object.fromEntries(url(sent).searchParams)).toEqual({
		cuisine: 'thai,indian',
		minProtein: '20',
		minVitaminC: '1',
		maxVitaminC: '90',
		maxReadyTime: '30',
		number: '5',
		offset: '10',
	});
});
it('takes the instructions of a recipe as a list or as an object', async () => {
	const parts = [{ name: '', steps: [{ number: 1, step: 'Stir.' }] }];
	for (const body of [parts, { parsedInstructions: parts }]) {
		jest.restoreAllMocks();
		answer(body);
		await expect(
			sdk().recipes.getInstructions({ recipe_id: 1 }),
		).resolves.toEqual(body);
	}
});
it('refuses limits that a search of groceries does not have', async () => {
	const sent = answer({ products: [] });
	await sdk().products.search({ text: 'soup', nutrients: { Fat: { max: 5 } } });
	expect(String(sent.mock.lastCall?.[0])).toContain('maxFat=5');
	const sodium: object = { Sodium: { max: 200 } };
	await expect(
		sdk().products.search({ text: 'soup', nutrients: sodium }),
	).rejects.toThrow('at nutrients');
	expect(sent).toHaveBeenCalledTimes(1);
});
it('names the goal of a search by ingredients', async () => {
	const sent = answer([]);
	await sdk().recipes.findByIngredients({
		ingredients: ['eggs'],
		prefer: 'miss less',
	});
	expect(url(sent).searchParams.get('ranking')).toBe('2');
});
it('puts each ingredient on its own line of the form', async () => {
	const sent = answer([]);
	await sdk().recipes.parseIngredients({
		ingredients: ['1 cup tea', '2 eggs & salt'],
		include_nutrition: false,
	});
	const [, init] = sent.mock.lastCall ?? [];
	expect(new Headers(init?.headers).get('content-type')).toBe(
		'application/x-www-form-urlencoded',
	);
	expect(Object.fromEntries(new URLSearchParams(String(init?.body)))).toEqual({
		ingredientList: '1 cup tea\n2 eggs & salt',
		servings: '1',
		includeNutrition: 'false',
	});
});
it('refuses inputs that the API would misread', async () => {
	const sent = answer(page);
	const { recipes } = sdk();
	await expect(
		recipes.search({ with_ingredients: ['salt, pepper'] }),
	).rejects.toThrow('without commas');
	await expect(recipes.search({ limit: 101 })).rejects.toThrow('limit');
	await expect(
		recipes.extract({ page_url: 'file:///etc/passwd' }),
	).rejects.toThrow('page_url');
	expect(sent).not.toHaveBeenCalled();
});
