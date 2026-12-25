import type { FileInput } from 'corsair/http';
import { ApiError, resolveFileInput } from 'corsair/http';
import { routes } from './endpoints/routes';
import { record, shape } from './shapes';
import type { Problem, Raw, Route, Target } from './transport';
import { run } from './transport';
import { inTurn } from './turns';

/** Accepts the address as people copy it, and returns it without a trailing slash or the page they were on. */
export function server(raw: string) {
	let url: URL;
	try {
		url = new URL(raw.includes('://') ? raw : `https://${raw}`);
	} catch {
		throw new Error('Invalid server URL');
	}
	const local =
		url.protocol === 'http:' &&
		['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
	if (
		url.username ||
		url.password ||
		raw.includes('\\') ||
		(url.protocol !== 'https:' && !local)
	)
		throw new Error('Invalid server URL');
	return (
		url.origin +
		url.pathname
			.replace(
				/\/(api|docs|login|g|user|admin|household|group|shopping-lists)(\/.*)?$/,
				'',
			)
			.replace(/\/+$/, '')
	);
}

type Id = keyof typeof routes;
// Arguments and replies differ per operation; both are checked by its schemas.
type Loose = Record<string, Raw>;

// What the server says in words, and what it means here.
const SAYS: readonly [says: RegExp, meaning: string][] = [
	[
		/BAD_RECIPE_DATA|NO_RECIPE_DATA|No recipe was found|Unable to read any content/i,
		'no recipe was found there, or the server could not open the page. Use recipes.createFromData with what the page says',
	],
	[
		/CONNECTION_ERROR|Scraping Timed Out/i,
		'the server could not open the page',
	],
	[/already exists|must be unique/i, 'something with this name exists already'],
	[
		/Url is not from an allowed domain/i,
		'the server does not fetch from this address',
	],
	[
		/Url is not an image|not a valid image|Unsupported image file type/i,
		'this is no picture the server can read',
	],
	[
		/could not be downloaded/i,
		'the server could not fetch the file from this address',
	],
	[/Image is larger than/i, 'the file is larger than 5 MB'],
	[
		/Unsupported file extension|or extension .* not valid/i,
		'this kind of file is not accepted. Use a picture, video, sound, PDF, Office, text, CSV or JSON file',
	],
	[
		/Invalid query filter|invalid attribute string|Invalid order_by/i,
		'the filter or the order names a field that does not exist here',
	],
	[
		/No recipes match your rules/i,
		'no recipe matches the rules for this day and meal',
	],
	[
		/cannot reference itself|Recursive recipe/i,
		'a recipe cannot be an ingredient of itself, also not through another recipe',
	],
	[
		/has not rated this recipe/i,
		'the user of this token gave this recipe no stars',
	],
];

// The body of a failed reply can be anything.
function problem(status: number, body: Raw, id: string): Problem {
	const { detail } = Object(body);
	const list = Array.isArray(detail) ? detail.map(record) : [];
	const texts = [
		detail,
		record(detail).message,
		...list.map(({ msg }) => msg),
	].filter((value) => typeof value === 'string');
	return {
		text:
			SAYS.find(([says]) => texts.some((value) => says.test(value)))?.[1] ??
			(status === 401
				? 'the credentials were refused. Check the API token'
				: status === 403
					? 'the user of this token may not do this, or the recipe is locked'
					: status === 409 && id === 'mealPlans.reorder'
						? 'give every entry of each day and meal that is named, and no entry twice'
						: undefined),
		fields: list.map(({ loc }) =>
			Array.isArray(loc)
				? loc.filter((part) => part !== 'body' && part !== 'query').join('.')
				: undefined,
		),
	};
}

const given = (args: Loose) =>
	Object.fromEntries(
		Object.entries(args).filter(([, value]) => value !== undefined),
	);
const list = (value: Raw) => (Array.isArray(value) ? value.map(record) : []);
const strings = (value: Raw) => (value ?? []) as string[];
const quoted = (id: Raw) => JSON.stringify(id);
// The server reads an id without its dashes too.
const UUID = /^[0-9a-f]{8}(-?[0-9a-f]{4}){3}-?[0-9a-f]{12}$/i;
const plain = (value: Raw) => {
	const text = String(value).toLowerCase();
	return UUID.test(text) ? text.replaceAll('-', '') : text;
};
const MB = 1024 * 1024;

/**
 * The server puts its default in the place of a field that is left out, so these updates send the whole record.
 * One that is missing in what was read stops the change.
 */
const WHOLE: Partial<Record<Id, [get: Id, key: string, fields: string]>> = {
	'foods.update': [
		'foods.get',
		'foodId',
		'name pluralName description labelId aliases substitutions householdsWithIngredientFood extras',
	],
	'units.update': [
		'units.get',
		'unitId',
		'name pluralName description abbreviation pluralAbbreviation useAbbreviation fraction aliases standardQuantity standardUnit extras',
	],
	'labels.update': ['labels.get', 'labelId', 'id groupId name color'],
	'tools.update': ['tools.get', 'toolId', 'name householdsWithTool'],
	'cookbooks.update': [
		'cookbooks.get',
		'cookbookId',
		'name description position public queryFilterString',
	],
	'cookbooks.setPublic': [
		'cookbooks.get',
		'cookbookId',
		'name description position public queryFilterString',
	],
	'mealPlans.update': [
		'mealPlans.get',
		'entryId',
		'id groupId userId date endDate entryType title text recipeId recipeScale',
	],
	'mealPlanRules.update': [
		'mealPlanRules.get',
		'ruleId',
		'day entryType queryFilterString',
	],
	'timeline.update': ['timeline.get', 'eventId', 'subject eventMessage image'],
};
// The same for records that are sent back as they came.
const LIST = 'name extras groupId userId listItems';
const ITEM =
	'shoppingListId checked position quantity note foodId unitId labelId extras recipeReferences';
const SETTINGS =
	'public showNutrition showAssets landscapeView disableComments locked';
const PREFERENCES =
	'privateHousehold lockRecipeEditsFromOtherHouseholds firstDayOfWeek recipePublic recipeShowNutrition recipeShowAssets recipeLandscapeView recipeDisableComments';
const complete = (old: Loose, fields: string) =>
	fields.split(' ').every((name) => old[name] !== undefined);

export async function send(resolved: string, id: Id, args: Loose) {
	const { baseUrl, key } = JSON.parse(resolved);
	const target: Target = {
		base: `${server(baseUrl)}/api`,
		headers: { Authorization: `Bearer ${key}` },
		secrets: [key],
	};
	const call = (sent: Loose, route: Partial<Route> = {}) =>
		run(id, { ...routes[id], ...route }, target, sent, problem);
	const read = (from: Id, sent: Loose, route: Partial<Route> = {}) =>
		run(id, { ...routes[from], ...route }, target, sent, problem);
	const stop = (why: string): never => {
		throw new Error(`Mealie ${id}: ${why}. Nothing was changed.`);
	};
	/** Reads a record that a change depends on, and makes sure that it is the right one and all of it. */
	const before = async (from: Id, sent: Loose, want: Raw, fields = 'id') => {
		const found = record(await read(from, sent));
		// The server answers in small letters, however the id was written.
		if (plain(found.id) !== plain(want) || !complete(found, fields))
			stop('the current values could not be read');
		return found;
	};
	const tools = { call, before, read, stop };
	const names =
		routes[id].riskLevel === 'read' ? [] : await about(id, args, tools);
	const reply = await inTurn(
		names.map((name) => JSON.stringify([target.base, name])),
		() => perform(id, args, tools),
	);
	return shape(
		id,
		routes[id].riskLevel !== 'read' && 'empty' in routes[id]
			? quiet(args, reply)
			: reply,
	);
}

/** After a change without a result the server sends a message that is no error, or the record it was about. */
function quiet(args: Loose, reply: Raw) {
	const { error, message, id, slug } = record(reply);
	const about = Object.values(args).map(plain);
	return (error === false && typeof message === 'string') ||
		[id, slug].some(
			(value) => value !== undefined && about.includes(plain(value)),
		)
		? null
		: reply;
}

type Tools = {
	// The replies are checked by the output schema after `send`.
	call: (sent: Loose, route?: Partial<Route>) => Promise<Raw>;
	before: (from: Id, sent: Loose, want: Raw, fields?: string) => Promise<Loose>;
	// As above.
	read: (from: Id, sent: Loose, route?: Partial<Route>) => Promise<Raw>;
	stop: (why: string) => never;
};

/**
 * The records a change is about. Changes of the same one wait for each other, whoever asks for them, and no others do.
 * An item belongs to its list: the server empties a list that is sent back without its items, so a new item has to
 * wait for a rename.
 */
async function about(id: Id, args: Loose, { read, stop }: Tools) {
	const [kind = ''] = id.split('.');
	const named = (what: string, ids: Raw[]) => [
		...new Set(ids.map((one) => `${what} ${plain(one)}`)),
	];
	/** The id behind each of these. One that is gone keeps its name, and the change itself then says so. */
	const behind = async (from: Id, key: string, ids: Raw[], field: string) => {
		const one = async (sent: Raw) => {
			try {
				const found = record(await read(from, { [key]: sent }))[field];
				return typeof found === 'string'
					? found
					: stop('the current values could not be read');
			} catch (error) {
				if (error instanceof ApiError && error.status === 404) return sent;
				throw error;
			}
		};
		const open = [...new Map(ids.map((sent) => [plain(sent), sent])).values()];
		const found: Raw[] = [];
		while (open.length)
			found.push(...(await Promise.all(open.splice(0, 8).map(one))));
		return found;
	};
	if (args.shoppingListId !== undefined)
		return named('shoppingLists', [args.shoppingListId]);
	if (kind === 'shoppingItems')
		return named(
			'shoppingLists',
			await behind(
				'shoppingItems.get',
				'itemId',
				args.ids === undefined ? [args.itemId] : strings(args.ids),
				'shoppingListId',
			),
		);
	if (args.recipe !== undefined || args.recipes !== undefined) {
		// A recipe goes by its slug and by its id.
		const all =
			args.recipe === undefined ? strings(args.recipes) : [args.recipe];
		const slugs = all.filter((one) => !UUID.test(String(one)));
		return named('recipes', [
			...all.filter((one) => !slugs.includes(one)),
			...(await behind('recipes.get', 'recipe', slugs, 'id')),
		]);
	}
	if (id === 'household.updatePreferences') {
		const { id: household } = record(
			await read('household.getPreferences', {}),
		);
		return typeof household === 'string'
			? named(kind, [household])
			: stop('the current values could not be read');
	}
	if (id.endsWith('.merge')) return named(kind, Object.values(args));
	if (id === 'mealPlans.reorder') return named(kind, strings(args.entryIds));
	return named(
		kind,
		[...routes[id].path.matchAll(/\{(\w+)\}/g)].map(([, name]) => args[name!]),
	);
}

/** An entry is for one day, or for a week that the server wants to end six days later. */
const week = ({ wholeWeek, ...entry }: Loose): Loose => ({
	...entry,
	endDate: wholeWeek
		? new Date(Date.parse(String(entry.date)) + 6 * 86_400_000)
				.toISOString()
				.slice(0, 10)
		: null,
});
const ALL = { query: ['perPage'] };
const names = (value: Raw) => strings(value).map((name) => ({ name }));
const references = (value: Raw) =>
	strings(value).map((referenceId) => ({ referenceId }));

/** Reads a recipe by slug or id. */
async function recipeOf(args: Loose, { read, stop }: Tools) {
	const found = record(await read('recipes.get', { recipe: args.recipe }));
	if (typeof found.id !== 'string' || typeof found.slug !== 'string')
		stop('the recipe could not be read');
	return found;
}

/** Some routes take only the slug. */
const slugOf = async (recipe: Raw, tools: Tools) =>
	UUID.test(String(recipe)) ? (await recipeOf({ recipe }, tools)).slug : recipe;

/** The server saves whatever it is sent as a tag, and makes a new one of an id it does not know. So the real records go. */
async function organizers(
	from: 'categories.list' | 'tags.list' | 'tools.list',
	ids: Raw,
	{ read, stop }: Tools,
) {
	if (!strings(ids).length) return [];
	const { items } = record(await read(from, { perPage: -1 }, ALL));
	const all = list(items);
	return strings(ids).map((id) => {
		const found = all.find((one) => plain(one.id) === plain(id));
		return (
			found ??
			stop(`there is nothing with the id ${id} in ${from.split('.')[0]}`)
		);
	});
}

/** Reads records by id, a few at a time. */
async function each(
	from: Id,
	key: string,
	ids: Raw[],
	{ before, stop }: Tools,
	fields?: string,
) {
	const one = async (id: Raw) => {
		try {
			return await before(from, { [key]: id }, id, fields);
		} catch (error) {
			if (error instanceof ApiError && error.status === 404)
				return stop(
					`there is nothing with the id ${id} in ${from.split('.')[0]}`,
				);
			throw error;
		}
	};
	const found = new Map<string, Loose>();
	const open = [
		...new Map(
			ids
				.filter((id) => id !== undefined && id !== null)
				.map((id) => [plain(id), id]),
		).values(),
	];
	while (open.length)
		for (const record of await Promise.all(open.splice(0, 8).map(one)))
			found.set(plain(record.id), record);
	return {
		of: (id: Raw) => found.get(plain(id)) ?? null,
		all: () => [...found.values()],
	};
}

async function perform(id: Id, args: Loose, tools: Tools): Promise<Raw> {
	const { call, before, read, stop } = tools;
	const { recipe } = args;
	const whole = WHOLE[id];
	if (whole) {
		const [get, key, fields] = whole;
		const old = await before(get, { [key]: args[key] }, args[key], fields);
		const { aliases, wholeWeek, ...changes } = given(args);
		if (id === 'mealPlans.update')
			Object.assign(
				changes,
				week({
					date: changes.date ?? old.date,
					wholeWeek: wholeWeek ?? Boolean(old.endDate),
				}),
			);
		const reply = await call({
			...given(
				Object.fromEntries(fields.split(' ').map((name) => [name, old[name]])),
			),
			...changes,
			...(aliases !== undefined && { aliases: names(aliases) }),
		});
		if (id === 'cookbooks.setPublic') kept(id, { public: args.public }, reply);
		return filtered(id, args, reply);
	}
	switch (id) {
		case 'recipes.update': {
			const { nutrition, ...changes } = given(args);
			for (const name of ['prepTime', 'performTime', 'totalTime'])
				if (name in changes !== `${name}Seconds` in changes)
					changes[name in changes ? `${name}Seconds` : name] = null;
			if (nutrition === undefined) return call(changes);
			const old = await recipeOf(args, tools);
			// A recipe without any has null here.
			if (old.nutrition === undefined)
				stop('the current values could not be read');
			return call({
				...changes,
				nutrition: { ...record(old.nutrition), ...given(record(nutrition)) },
			});
		}
		case 'recipes.setSettings': {
			const { settings } = await recipeOf(args, tools);
			if (!complete(record(settings), SETTINGS))
				stop('the current settings could not be read');
			const changes = given({ ...args, recipe: undefined });
			const reply = await call({
				recipe,
				settings: { ...record(settings), ...changes },
			});
			kept(id, changes, record(reply).settings);
			return reply;
		}
		case 'recipes.setIngredients':
			return ingredients(args, tools);
		case 'recipes.setInstructions':
			return call({
				recipe,
				recipeInstructions: list(args.instructions).map(
					({ ingredientReferenceIds, noteReferenceIds, ...step }) => ({
						...step,
						ingredientReferences: references(ingredientReferenceIds),
						noteReferences: references(noteReferenceIds),
					}),
				),
			});
		case 'recipes.setOrganizers': {
			const { categoryIds, tagIds, toolIds } = args;
			return call({
				recipe,
				...(categoryIds !== undefined && {
					recipeCategory: await organizers(
						'categories.list',
						categoryIds,
						tools,
					),
				}),
				...(tagIds !== undefined && {
					tags: await organizers('tags.list', tagIds, tools),
				}),
				...(toolIds !== undefined && {
					tools: await organizers('tools.list', toolIds, tools),
				}),
			});
		}
		case 'recipes.addTags':
		case 'recipes.addCategories':
			return add(id, args, tools);
		case 'recipes.deleteMany': {
			const slugs = [];
			for (const one of strings(args.recipes))
				slugs.push((await recipeOf({ recipe: one }, tools)).slug);
			return call({ recipes: slugs });
		}
		case 'recipes.createFromUrls':
			return call({ imports: strings(args.urls).map((url) => ({ url })) });
		case 'recipes.createFromData': {
			const {
				includeTags,
				includeCategories,
				url,
				keywords,
				recipeInstructions,
				...data
			} = args;
			return call({
				includeTags,
				includeCategories,
				url,
				data: JSON.stringify({
					'@context': 'https://schema.org',
					'@type': 'Recipe',
					...data,
					...(url !== undefined && { url }),
					...(keywords !== undefined && {
						keywords: strings(keywords).join(', '),
					}),
					...(recipeInstructions !== undefined && {
						recipeInstructions: strings(recipeInstructions).map((text) => ({
							'@type': 'HowToStep',
							text,
						})),
					}),
				}),
			});
		}
		case 'recipes.previewUrl': {
			const found = await call(args);
			// The server says in one sentence that it found nothing.
			if (typeof found === 'string' || !Object.keys(record(found)).length)
				throw new Error(
					`Mealie ${id}: no recipe was found there, or the server could not open the page.`,
				);
			return found;
		}
		case 'recipes.uploadImage':
		case 'recipes.addAsset':
			return upload(id, args, call);
		case 'recipes.exportPdf':
		case 'comments.listForRecipe':
			return call({ ...args, recipe: await slugOf(recipe, tools) });
		case 'ratings.set':
		case 'favorites.add':
		case 'favorites.remove': {
			const { id: userId } = record(await read('users.getMe', {}));
			if (typeof userId !== 'string')
				stop('the user of this token could not be read');
			return call({ ...args, userId });
		}
		case 'timeline.create':
			return call({ eventType: 'comment', ...given(args) });
		case 'timeline.list': {
			const { recipeId, ...page } = args;
			return call(
				{
					...page,
					...(recipeId !== undefined && {
						queryFilter: `recipe_id = ${quoted(recipeId)}`,
					}),
				},
				{ query: [...routes[id].query, 'queryFilter'] },
			);
		}
		case 'foods.create':
		case 'units.create':
			return call({
				...args,
				...(args.aliases !== undefined && { aliases: names(args.aliases) }),
			});
		case 'cookbooks.create':
		case 'mealPlanRules.create':
			return filtered(id, args, await call(args));
		case 'comments.update':
			return call({ ...args, id: args.commentId });
		case 'mealPlans.list':
			return call({ include_week_entries: true, ...given(args) });
		case 'mealPlans.create':
		case 'mealPlans.createRandom':
			return call(week(args));
		case 'mealPlans.reorder':
			return call({ body: [week(args)] }, { whole: true });
		case 'shoppingLists.rename': {
			const { shoppingListId, name } = args;
			const old = await before(
				'shoppingLists.get',
				{ shoppingListId },
				shoppingListId,
				LIST,
			);
			if (
				!Array.isArray(old.listItems) ||
				!list(old.listItems).every((item) => complete(item, ITEM))
			)
				stop('the items of the list could not be read');
			return call({ shoppingListId, ...old, name });
		}
		case 'shoppingLists.addRecipes': {
			const { shoppingListId, recipes } = args;
			await each(
				'recipes.get',
				'recipe',
				list(recipes).map(({ recipeId }) => recipeId),
				tools,
			);
			return call({ shoppingListId, body: recipes }, { whole: true });
		}
		case 'shoppingItems.list': {
			const { shoppingListId, checked, ...page } = args;
			return call(
				{
					...page,
					queryFilter: `shopping_list_id = ${quoted(shoppingListId)}${checked === undefined ? '' : ` AND checked = ${checked}`}`,
				},
				{ query: [...routes[id].query, 'queryFilter'] },
			);
		}
		case 'shoppingItems.create': {
			const { shoppingListId, items } = args;
			await linked(list(items), tools);
			return call(
				{ body: list(items).map((item) => ({ ...item, shoppingListId })) },
				{ whole: true },
			);
		}
		case 'shoppingItems.update': {
			const { itemId, ...changes } = given(args);
			const old = await before('shoppingItems.get', { itemId }, itemId, ITEM);
			await linked([changes], tools);
			return call({ itemId, ...old, ...changes, ...unlinked(changes) });
		}
		case 'shoppingItems.setChecked': {
			const { ids, checked } = args;
			const old = await each(
				'shoppingItems.get',
				'itemId',
				strings(ids),
				tools,
				ITEM,
			);
			return call(
				{ body: old.all().map((item) => ({ ...item, checked })) },
				{ whole: true },
			);
		}
		case 'household.updatePreferences': {
			const old = record(await read('household.getPreferences', {}));
			if (!complete(old, PREFERENCES))
				stop('the current values could not be read');
			const reply = await call({ ...old, ...given(args) });
			kept(id, given(args), reply);
			return reply;
		}
	}
	return call(args);
}

/** Who can see something must not be reported as changed when the answer does not show it. */
function kept(id: Id, asked: Loose, now: Raw) {
	const wrong = Object.keys(asked).filter(
		(name) => record(now)[name] !== asked[name],
	);
	if (wrong.length)
		throw new Error(
			`Mealie ${id}: the answer does not show ${wrong.join(', ')} as asked, so it may not be changed. Read it again before relying on it.`,
		);
}

/** A filter the server cannot read is kept as one that finds everything, so that is said. */
function filtered(id: Id, args: Loose, reply: Raw) {
	const { queryFilter, id: made } = record(reply);
	const { parts } = record(queryFilter);
	if (
		args.queryFilterString !== undefined &&
		Array.isArray(parts) &&
		!parts.length
	)
		throw new Error(
			`Mealie ${id}: ${made} was saved, but the server could not read its filter, so it finds every recipe now. Correct it with ${id.split('.')[0]}.update.`,
		);
	return reply;
}

/** The server takes an id it does not know and leaves the place empty. */
async function linked(items: Loose[], tools: Tools) {
	await each(
		'foods.get',
		'foodId',
		items.map(({ foodId }) => foodId),
		tools,
	);
	await each(
		'units.get',
		'unitId',
		items.map(({ unitId }) => unitId),
		tools,
	);
	await each(
		'labels.get',
		'labelId',
		items.map(({ labelId }) => labelId),
		tools,
	);
}
/** The record that came along with the old id would stand against the new one. */
const unlinked = (changes: Loose) => ({
	...(changes.foodId !== undefined && { food: null }),
	...(changes.unitId !== undefined && { unit: null }),
	...(changes.labelId !== undefined && { label: null }),
});

async function ingredients(args: Loose, tools: Tools) {
	const lines = list(args.ingredients);
	const foods = await each(
		'foods.get',
		'foodId',
		lines.flatMap(({ foodId, substitutions }) => [
			foodId,
			...list(substitutions).map(({ substituteFoodId }) => substituteFoodId),
		]),
		tools,
	);
	const units = await each(
		'units.get',
		'unitId',
		lines.map(({ unitId }) => unitId),
		tools,
	);
	const recipes = await each(
		'recipes.get',
		'recipe',
		lines.map(({ recipeId }) => recipeId),
		tools,
	);
	// The server only finds a recipe that is an ingredient of itself when it is told the id, and could never read it again.
	const { id } = await recipeOf(args, tools);
	return tools.call({
		recipe: args.recipe,
		id,
		recipeIngredient: lines.map(({ foodId, unitId, recipeId, ...line }) => ({
			quantity: 0,
			...line,
			food: foods.of(foodId),
			unit: units.of(unitId),
			referencedRecipe: recipes.of(recipeId),
		})),
	});
}

/** The server only writes down what fails here, so each recipe is read again afterwards. */
async function add(
	id: 'recipes.addTags' | 'recipes.addCategories',
	args: Loose,
	tools: Tools,
) {
	const tags = id === 'recipes.addTags';
	const chosen = await organizers(
		tags ? 'tags.list' : 'categories.list',
		args.tagIds ?? args.categoryIds,
		tools,
	);
	const slugs: string[] = [];
	for (const one of strings(args.recipes))
		slugs.push(String((await recipeOf({ recipe: one }, tools)).slug));
	await tools.call({ recipes: slugs, [tags ? 'tags' : 'categories']: chosen });
	const changed: string[] = [];
	for (const slug of slugs) {
		const found = await recipeOf({ recipe: slug }, tools);
		const has = list(tags ? found.tags : found.recipeCategory);
		if (chosen.every((one) => has.some((other) => other.id === one.id)))
			changed.push(slug);
	}
	return {
		changed,
		notChanged: slugs.filter((slug) => !changed.includes(slug)),
	};
}

/** The server wants to be told the kind of a file, by the end of its name. */
async function upload(id: Id, args: Loose, call: Tools['call']) {
	const field = id === 'recipes.uploadImage' ? 'image' : 'file';
	// The input schema for this field is FileInputSchema.
	const file = await resolveFileInput(args[field] as FileInput, {
		maxBytes: 25 * MB,
		httpsOnly: true,
	});
	const extension = /\.([A-Za-z0-9]{1,5})$/
		.exec(file.file.name)?.[1]
		?.toLowerCase();
	if (!extension)
		throw new Error(
			`Mealie ${id}: the file needs a name with an ending, such as pancakes.jpg. Nothing was changed.`,
		);
	return call({
		...args,
		...(field === 'file' && { icon: args.icon ?? 'mdi-file' }),
		extension,
		[field]: {
			base64: Buffer.from(file.bytes).toString('base64'),
			filename: file.file.name,
			contentType: file.contentType,
		},
	});
}
