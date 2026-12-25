import { FileInputSchema, FileOutputSchema } from 'corsair/http';
import { z } from 'zod';

/** One part of a path: refuses what would leave the part, such as a slash or "..". */
const segment = z
	.union([z.string().min(1), z.number()])
	.refine(
		(value) => !/^\.{1,2}$|[\\/%?#\s\u0000-\u001f\u007f]/.test(String(value)),
		'Not a valid id',
	);
/** Ids are accepted as text or as a number, so one read from a reply works as it is. */
const id = z.union([z.string().min(1), z.number()]);
// Replies: a number or text is accepted where the API documents either, so a loose field never hides a result.
const text = z.union([z.string(), z.number()]);
const count = z.union([z.number(), z.string()]);
const flag = z.union([z.boolean(), z.number(), z.string()]);
// Values the API reference leaves open: custom fields and settings that differ per account.
const open = z.json();
// Named values that differ per account.
const map = z.record(z.string(), z.json());

const whole = z.number().int().min(1);
/** The slug at the end of the address of a recipe, or its id. */
const recipe = z
	.string()
	.regex(
		/^[A-Za-z0-9][A-Za-z0-9_-]*$/,
		'Give the slug or the id of the recipe',
	);
/** The server takes a filter it cannot read as no filter at all, so one without a comparison is refused here. */
const filter = z
	.string()
	.max(2000)
	.regex(
		/^[\w.()\s]*[\w.)]\s*(=|<>|<=|>=|<|>|\b(NOT\s+)?(IN|LIKE)\b|\bCONTAINS\s+ALL\b|\bIS\b)\s*\S/i,
		'Give a filter such as tags.name = "Quick"',
	);

export const mealieEndpointInputSchemas = {
	'server.getInfo': z.strictObject({}),
	'users.getMe': z.strictObject({}),
	'ratings.list': z.strictObject({}),
	'ratings.get': z.strictObject({
		recipeId: z.uuid().describe('Id of the recipe, from recipes.list'),
	}),
	'favorites.list': z.strictObject({}),
	'ratings.set': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
		rating: z
			.number()
			.min(0)
			.max(5)
			.describe('Stars from 0 to 5, halves too. 0 takes the rating away'),
	}),
	'favorites.add': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
	}),
	'favorites.remove': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
	}),
	'cookbooks.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['position', 'name'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
	}),
	'cookbooks.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		description: z.string().optional().describe('What it holds'),
		position: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Place in the list, 1 is the first'),
		queryFilterString: filter.describe(
			'Which recipes it holds, such as tags.name = "Quick" or recipeCategory.id IN ["…"]. AND, OR and brackets combine comparisons',
		),
	}),
	'cookbooks.get': z.strictObject({
		cookbookId: z.uuid().describe('Id of the cookbook, from cookbooks.list'),
	}),
	'cookbooks.update': z
		.strictObject({
			cookbookId: z.uuid().describe('Id of the cookbook, from cookbooks.list'),
			name: z.string().min(1).optional().describe('Name'),
			description: z.string().optional().describe('What it holds'),
			position: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Place in the list, 1 is the first'),
			queryFilterString: filter
				.optional()
				.describe(
					'Which recipes it holds, such as tags.name = "Quick" or recipeCategory.id IN ["…"]. AND, OR and brackets combine comparisons',
				),
		})
		.refine(
			({ cookbookId: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'cookbooks.setPublic': z.strictObject({
		cookbookId: z.uuid().describe('Id of the cookbook, from cookbooks.list'),
		public: z.boolean().describe('true shows it to everyone, false hides it'),
	}),
	'cookbooks.delete': z.strictObject({
		cookbookId: z.uuid().describe('Id of the cookbook, from cookbooks.list'),
	}),
	'cookbooks.exportPdf': z.strictObject({
		cookbookId: z.uuid().describe('Id of the cookbook, from cookbooks.list'),
		include_images: z
			.boolean()
			.optional()
			.describe('false leaves out the pictures. true is the default'),
	}),
	'household.get': z.strictObject({}),
	'recipes.getLastMade': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
	}),
	'household.listMembers': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
	}),
	'household.getPreferences': z.strictObject({}),
	'household.updatePreferences': z
		.strictObject({
			privateHousehold: z
				.boolean()
				.optional()
				.describe(
					'false lets people without an account read every recipe that is marked public, if the group is public too',
				),
			lockRecipeEditsFromOtherHouseholds: z
				.boolean()
				.optional()
				.describe('true lets only this household change its recipes'),
			firstDayOfWeek: z
				.number()
				.int()
				.min(0)
				.max(6)
				.optional()
				.describe('First day of the week: 0 is Sunday, 6 is Saturday'),
			recipePublic: z
				.boolean()
				.optional()
				.describe(
					'true makes NEW recipes public, imported ones too. The ones there are stay as they are',
				),
			recipeShowNutrition: z
				.boolean()
				.optional()
				.describe('true shows nutrition in new recipes'),
			recipeShowAssets: z
				.boolean()
				.optional()
				.describe('true shows attached files in new recipes'),
			recipeLandscapeView: z
				.boolean()
				.optional()
				.describe('true shows new recipes in landscape view'),
			recipeDisableComments: z
				.boolean()
				.optional()
				.describe('true switches comments off in new recipes'),
		})
		.refine(
			(v) => Object.values(v).some((value) => value !== undefined),
			'Give at least one value to change',
		),
	'household.getStatistics': z.strictObject({}),
	'shoppingLists.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['name', 'created_at', 'updated_at'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
	}),
	'shoppingLists.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
	}),
	'shoppingLists.get': z.strictObject({
		shoppingListId: z
			.uuid()
			.describe('Id of the list, from shoppingLists.list'),
	}),
	'shoppingLists.rename': z.strictObject({
		shoppingListId: z
			.uuid()
			.describe('Id of the list, from shoppingLists.list'),
		name: z.string().min(1).describe('New name'),
	}),
	'shoppingLists.delete': z.strictObject({
		shoppingListId: z
			.uuid()
			.describe('Id of the list, from shoppingLists.list'),
	}),
	'shoppingLists.addRecipes': z.strictObject({
		shoppingListId: z
			.uuid()
			.describe('Id of the list, from shoppingLists.list'),
		recipes: z
			.array(
				z.strictObject({
					recipeId: z.uuid().describe('Recipe, by its id from recipes.list'),
					recipeIncrementQuantity: z
						.number()
						.min(0.01)
						.optional()
						.describe('How many times the recipe is cooked, 1 if left out'),
				}),
			)
			.min(1)
			.max(50)
			.describe('Recipes to shop for'),
	}),
	'shoppingLists.removeRecipe': z.strictObject({
		shoppingListId: z
			.uuid()
			.describe('Id of the list, from shoppingLists.list'),
		recipeId: z.uuid().describe('Id of the recipe, from recipes.list'),
		recipeDecrementQuantity: z
			.number()
			.min(0.01)
			.optional()
			.describe('How many times to take it off, 1 if left out'),
	}),
	'shoppingItems.list': z.strictObject({
		shoppingListId: z.uuid().describe('List, from shoppingLists.list'),
		checked: z
			.boolean()
			.optional()
			.describe(
				'Only items that are checked off, or with false only open ones',
			),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['position', 'created_at', 'updated_at'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
	}),
	'shoppingItems.setChecked': z.strictObject({
		ids: z
			.array(z.uuid())
			.min(1)
			.max(50)
			.describe('Items, from shoppingLists.get'),
		checked: z
			.boolean()
			.describe('true checks them off, false opens them again'),
	}),
	'shoppingItems.delete': z.strictObject({
		ids: z
			.array(z.uuid())
			.min(1)
			.max(100)
			.describe('Items to delete, from shoppingLists.get'),
	}),
	'shoppingItems.create': z
		.strictObject({
			shoppingListId: z.uuid().describe('List, from shoppingLists.list'),
			items: z
				.array(
					z.strictObject({
						quantity: z
							.number()
							.min(0)
							.optional()
							.describe('Amount, 1 if left out'),
						unitId: z.uuid().optional().describe('Unit, from units.list'),
						foodId: z
							.uuid()
							.optional()
							.describe(
								'Food, from foods.list. It sorts the item under the label of the food',
							),
						note: z
							.string()
							.optional()
							.describe('What to buy, or a remark next to the food'),
						labelId: z
							.uuid()
							.optional()
							.describe('Label to sort it under, from labels.list'),
						checked: z
							.boolean()
							.optional()
							.describe('true is in the basket already'),
						position: z
							.number()
							.int()
							.min(0)
							.optional()
							.describe('Place in the list, 0 is the first'),
					}),
				)
				.min(1)
				.max(100)
				.describe('Items to add. Each needs a foodId or a note'),
		})
		.refine(
			(v) =>
				v.items.every(
					(item) => item.foodId !== undefined || Boolean(item.note),
				),
			'Each item needs a foodId or a note',
		),
	'shoppingItems.get': z.strictObject({
		itemId: z.uuid().describe('Id of the item, from shoppingLists.get'),
	}),
	'shoppingItems.update': z
		.strictObject({
			itemId: z.uuid().describe('Id of the item, from shoppingLists.get'),
			quantity: z.number().min(0).optional().describe('Amount'),
			unitId: z.uuid().optional().describe('Unit, from units.list'),
			foodId: z
				.uuid()
				.optional()
				.describe(
					'Food, from foods.list. It sorts the item under the label of the food',
				),
			note: z
				.string()
				.optional()
				.describe('What to buy, or a remark next to the food'),
			labelId: z
				.uuid()
				.optional()
				.describe('Label to sort it under, from labels.list'),
			checked: z.boolean().optional().describe('true is in the basket already'),
			position: z
				.number()
				.int()
				.min(0)
				.optional()
				.describe('Place in the list, 0 is the first'),
		})
		.refine(
			({ itemId: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'mealPlanRules.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
	}),
	'mealPlanRules.create': z.strictObject({
		day: z
			.enum([
				'monday',
				'tuesday',
				'wednesday',
				'thursday',
				'friday',
				'saturday',
				'sunday',
				'unset',
			])
			.describe('Day it counts for. unset is every day'),
		entryType: z
			.enum([
				'breakfast',
				'lunch',
				'dinner',
				'side',
				'snack',
				'drink',
				'dessert',
				'unset',
			])
			.describe('Meal it counts for. unset is every meal'),
		queryFilterString: filter.describe(
			'Which recipes may be chosen, such as tags.name = "Quick" or recipeCategory.id IN ["…"]',
		),
	}),
	'mealPlanRules.get': z.strictObject({
		ruleId: z.uuid().describe('Id of the rule, from mealPlanRules.list'),
	}),
	'mealPlanRules.update': z
		.strictObject({
			ruleId: z.uuid().describe('Id of the rule, from mealPlanRules.list'),
			day: z
				.enum([
					'monday',
					'tuesday',
					'wednesday',
					'thursday',
					'friday',
					'saturday',
					'sunday',
					'unset',
				])
				.optional()
				.describe('Day it counts for. unset is every day'),
			entryType: z
				.enum([
					'breakfast',
					'lunch',
					'dinner',
					'side',
					'snack',
					'drink',
					'dessert',
					'unset',
				])
				.optional()
				.describe('Meal it counts for. unset is every meal'),
			queryFilterString: filter
				.optional()
				.describe('Which recipes may be chosen'),
		})
		.refine(
			({ ruleId: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'mealPlanRules.delete': z.strictObject({
		ruleId: z.uuid().describe('Id of the rule, from mealPlanRules.list'),
	}),
	'mealPlans.list': z
		.strictObject({
			start_date: z.iso.date().optional().describe('First day'),
			end_date: z.iso.date().optional().describe('Last day'),
			include_week_entries: z
				.boolean()
				.optional()
				.describe(
					'false leaves out the entries planned for a whole week. true is the default',
				),
			page: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Page to read, starting at 1'),
			perPage: z
				.number()
				.int()
				.min(1)
				.max(200)
				.optional()
				.describe('Records per page, 50 if left out'),
			orderBy: z
				.enum(['date', 'created_at'])
				.optional()
				.describe(
					'Order of the entries. If left out, by day and then by place in the meal',
				),
			orderDirection: z
				.enum(['asc', 'desc'])
				.optional()
				.describe(
					'asc is oldest first, the default without orderBy. With orderBy the default is desc',
				),
		})
		.refine(
			(v) =>
				v.start_date === undefined ||
				v.end_date === undefined ||
				v.end_date >= v.start_date,
			'end_date is before start_date',
		),
	'mealPlans.create': z
		.strictObject({
			date: z.iso.date().describe('Day'),
			wholeWeek: z
				.boolean()
				.optional()
				.describe(
					'true plans it for the seven days from date on instead of for one day',
				),
			entryType: z
				.enum([
					'breakfast',
					'lunch',
					'dinner',
					'side',
					'snack',
					'drink',
					'dessert',
				])
				.describe('Meal'),
			recipeId: z
				.uuid()
				.optional()
				.describe('Recipe, by its id from recipes.list'),
			recipeScale: z
				.number()
				.min(0.01)
				.optional()
				.describe('How many times the recipe is cooked'),
			title: z
				.string()
				.optional()
				.describe('Title of an entry without a recipe'),
			text: z.string().optional().describe('Text of an entry without a recipe'),
		})
		.refine(
			(v) => v.recipeId !== undefined || Boolean(v.title),
			'Give recipeId or a title',
		),
	'mealPlans.listToday': z.strictObject({}),
	'mealPlans.createRandom': z.strictObject({
		date: z.iso.date().describe('Day'),
		wholeWeek: z
			.boolean()
			.optional()
			.describe(
				'true plans it for the seven days from date on instead of for one day',
			),
		entryType: z
			.enum([
				'breakfast',
				'lunch',
				'dinner',
				'side',
				'snack',
				'drink',
				'dessert',
			])
			.describe('Meal'),
	}),
	'mealPlans.reorder': z.strictObject({
		date: z.iso.date().describe('Day whose entries are put in order'),
		wholeWeek: z
			.boolean()
			.optional()
			.describe(
				'true orders the entries planned for the whole week from date on',
			),
		entryIds: z
			.array(whole)
			.min(1)
			.max(100)
			.describe('Ids of the entries in the new order, from mealPlans.list'),
	}),
	'mealPlans.get': z.strictObject({
		entryId: whole.describe('Id of the entry, from mealPlans.list'),
	}),
	'mealPlans.update': z
		.strictObject({
			entryId: whole.describe('Id of the entry, from mealPlans.list'),
			date: z.iso.date().optional().describe('Day'),
			wholeWeek: z
				.boolean()
				.optional()
				.describe(
					'true plans it for the seven days from date on instead of for one day',
				),
			entryType: z
				.enum([
					'breakfast',
					'lunch',
					'dinner',
					'side',
					'snack',
					'drink',
					'dessert',
				])
				.optional()
				.describe('Meal'),
			recipeId: z
				.uuid()
				.optional()
				.describe('Recipe, by its id from recipes.list'),
			recipeScale: z
				.number()
				.min(0.01)
				.optional()
				.describe('How many times the recipe is cooked'),
			title: z
				.string()
				.optional()
				.describe('Title of an entry without a recipe'),
			text: z.string().optional().describe('Text of an entry without a recipe'),
		})
		.refine(
			({ entryId: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'mealPlans.delete': z.strictObject({
		entryId: whole.describe('Id of the entry, from mealPlans.list'),
	}),
	'group.listHouseholds': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
	}),
	'group.get': z.strictObject({}),
	'group.listMembers': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
	}),
	'group.getStorage': z.strictObject({}),
	'reports.list': z.strictObject({
		report_type: z
			.enum(['bulk_import', 'migration', 'backup', 'restore'])
			.optional()
			.describe('Only reports of this kind'),
	}),
	'reports.get': z.strictObject({
		reportId: z.uuid().describe('Id of the report, from reports.list'),
	}),
	'reports.delete': z.strictObject({
		reportId: z.uuid().describe('Id of the report, from reports.list'),
	}),
	'labels.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['name', 'created_at', 'updated_at'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
		search: z.string().min(1).optional().describe('Words in the name'),
	}),
	'labels.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		color: z
			.string()
			.regex(/^#[0-9A-Fa-f]{6}$/, 'Give a colour such as #7B9E3F')
			.optional()
			.describe('Colour, as # and six digits'),
	}),
	'labels.listUnused': z.strictObject({}),
	'labels.merge': z
		.strictObject({
			fromId: z.uuid().describe('The label that is deleted, from labels.list'),
			toId: z.uuid().describe('The label that stays'),
		})
		.refine((v) => v.fromId !== v.toId, 'Give two different ones'),
	'labels.get': z.strictObject({
		labelId: z.uuid().describe('Id of the label, from labels.list'),
	}),
	'labels.update': z
		.strictObject({
			labelId: z.uuid().describe('Id of the label, from labels.list'),
			name: z.string().min(1).optional().describe('New name'),
			color: z
				.string()
				.regex(/^#[0-9A-Fa-f]{6}$/, 'Give a colour such as #7B9E3F')
				.optional()
				.describe('Colour, as # and six digits'),
		})
		.refine(
			({ labelId: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'labels.delete': z.strictObject({
		labelId: z.uuid().describe('Id of the label, from labels.list'),
	}),
	'recipes.exportPdf': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
		include_images: z
			.boolean()
			.optional()
			.describe('false leaves out the pictures. true is the default'),
	}),
	'recipes.previewUrl': z.strictObject({
		url: z.url({ protocol: /^https$/ }).describe('Page with one recipe'),
	}),
	'recipes.createFromData': z
		.strictObject({
			name: z.string().min(1).describe('Name'),
			description: z.string().min(1).optional().describe('Short description'),
			recipeIngredient: z
				.array(z.string())
				.min(1)
				.max(200)
				.optional()
				.describe('Ingredients, one line each'),
			recipeInstructions: z
				.array(z.string())
				.min(1)
				.max(200)
				.optional()
				.describe('Steps in order, one text each'),
			recipeYield: z.string().min(1).optional().describe('How much it makes'),
			prepTime: z.iso
				.duration()
				.optional()
				.describe('Time to prepare, as ISO 8601'),
			cookTime: z.iso
				.duration()
				.optional()
				.describe('Time to cook, as ISO 8601'),
			totalTime: z.iso
				.duration()
				.optional()
				.describe('Time from start to end, as ISO 8601'),
			recipeCategory: z
				.array(z.string())
				.min(1)
				.max(20)
				.optional()
				.describe(
					'Categories by name. They are only taken over with includeCategories',
				),
			keywords: z
				.array(z.string())
				.min(1)
				.max(30)
				.optional()
				.describe('Tags by name. They are only taken over with includeTags'),
			url: z
				.url({ protocol: /^https$/ })
				.optional()
				.describe('Page the recipe comes from'),
			includeTags: z
				.boolean()
				.optional()
				.describe(
					'true also takes over the keywords of the page as tags, and adds tags that do not exist yet',
				),
			includeCategories: z
				.boolean()
				.optional()
				.describe(
					'true also takes over the categories of the page, and adds ones that do not exist yet',
				),
		})
		.refine(
			(v) =>
				v.recipeIngredient !== undefined || v.recipeInstructions !== undefined,
			'Give the ingredients or the steps',
		),
	'recipes.createFromUrl': z.strictObject({
		url: z.url({ protocol: /^https$/ }).describe('Page with one recipe'),
		includeTags: z
			.boolean()
			.optional()
			.describe(
				'true also takes over the keywords of the page as tags, and adds tags that do not exist yet',
			),
		includeCategories: z
			.boolean()
			.optional()
			.describe(
				'true also takes over the categories of the page, and adds ones that do not exist yet',
			),
	}),
	'recipes.createFromUrls': z.strictObject({
		urls: z
			.array(z.url({ protocol: /^https$/ }))
			.min(1)
			.max(50)
			.describe('Pages, each with one recipe'),
	}),
	'recipes.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['name', 'created_at', 'updated_at', 'last_made', 'rating', 'slug'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
		search: z
			.string()
			.min(1)
			.optional()
			.describe(
				'Words in the name, description, ingredients or notes. "in quotes" looks for the exact words',
			),
		categories: z
			.array(z.uuid())
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Only recipes with one of these categories, by id from categories.list',
			),
		tags: z
			.array(z.uuid())
			.min(1)
			.max(50)
			.optional()
			.describe('Only recipes with one of these tags, by id from tags.list'),
		tools: z
			.array(z.uuid())
			.min(1)
			.max(50)
			.optional()
			.describe('Only recipes with one of these tools, by id from tools.list'),
		foods: z
			.array(z.uuid())
			.min(1)
			.max(50)
			.optional()
			.describe('Only recipes with one of these foods, by id from foods.list'),
		households: z
			.array(z.uuid())
			.min(1)
			.max(50)
			.optional()
			.describe(
				'Only recipes of these households, by id from group.listHouseholds',
			),
		cookbook: z
			.uuid()
			.optional()
			.describe('Only recipes of this cookbook, by id from cookbooks.list'),
		requireAllCategories: z
			.boolean()
			.optional()
			.describe('true needs all the categories given, not just one of them'),
		requireAllTags: z
			.boolean()
			.optional()
			.describe('true needs all the tags given, not just one of them'),
		requireAllTools: z
			.boolean()
			.optional()
			.describe('true needs all the tools given, not just one of them'),
		requireAllFoods: z
			.boolean()
			.optional()
			.describe('true needs all the foods given, not just one of them'),
		queryFilter: filter
			.optional()
			.describe(
				'More conditions, such as rating >= 4 or last_made < "2026-12-01". AND, OR and brackets combine them',
			),
	}),
	'recipes.create': z.strictObject({
		name: z.string().min(1).describe('Name of the recipe'),
	}),
	'recipes.suggest': z
		.strictObject({
			foods: z
				.array(z.uuid())
				.min(1)
				.max(200)
				.optional()
				.describe('Foods at hand, by id from foods.list'),
			tools: z
				.array(z.uuid())
				.min(1)
				.max(100)
				.optional()
				.describe('Kitchen tools at hand, by id from tools.list'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.optional()
				.describe('Most recipes to give, 10 if left out'),
			maxMissingFoods: z
				.number()
				.int()
				.min(0)
				.max(50)
				.optional()
				.describe('How many foods may be missing, 5 if left out'),
			maxMissingTools: z
				.number()
				.int()
				.min(0)
				.max(50)
				.optional()
				.describe('How many tools may be missing, 5 if left out'),
			includeFoodsOnHand: z
				.boolean()
				.optional()
				.describe(
					'false leaves out the foods the household always has. true is the default',
				),
			includeToolsOnHand: z
				.boolean()
				.optional()
				.describe(
					'false leaves out the tools the household has. true is the default',
				),
			includeSubstitutions: z
				.boolean()
				.optional()
				.describe('true also counts foods that can take the place of another'),
			queryFilter: filter
				.optional()
				.describe('More conditions, such as rating >= 4'),
		})
		.refine(
			(v) => Boolean(v.foods ?? v.tools),
			'Give the foods or the tools at hand',
		),
	'recipes.get': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
	}),
	'recipes.update': z
		.strictObject({
			recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
			name: z.string().min(1).optional().describe('New name'),
			description: z.string().optional().describe('Short description'),
			recipeServings: z
				.number()
				.min(0)
				.optional()
				.describe('How many people it feeds'),
			recipeYieldQuantity: z
				.number()
				.min(0)
				.optional()
				.describe('How much it makes, such as 12'),
			recipeYield: z
				.string()
				.optional()
				.describe('What it makes, such as muffins'),
			prepTime: z
				.string()
				.optional()
				.describe(
					'Time to prepare, as text to show. Give prepTimeSeconds too, or that one is cleared',
				),
			prepTimeSeconds: z
				.number()
				.int()
				.min(0)
				.max(31536000)
				.optional()
				.describe(
					'Time to prepare in seconds. Give prepTime too, or that one is cleared',
				),
			performTime: z
				.string()
				.optional()
				.describe(
					'Time to cook, as text to show. Give performTimeSeconds too, or that one is cleared',
				),
			performTimeSeconds: z
				.number()
				.int()
				.min(0)
				.max(31536000)
				.optional()
				.describe(
					'Time to cook in seconds. Give performTime too, or that one is cleared',
				),
			totalTime: z
				.string()
				.optional()
				.describe(
					'Time from start to end, as text to show. Give totalTimeSeconds too, or that one is cleared',
				),
			totalTimeSeconds: z
				.number()
				.int()
				.min(0)
				.max(31536000)
				.optional()
				.describe(
					'Time from start to end in seconds. Give totalTime too, or that one is cleared',
				),
			orgURL: z.string().optional().describe('Page or book it comes from'),
			nutrition: z
				.strictObject({
					calories: z.string().optional().describe('Energy per serving'),
					carbohydrateContent: z
						.string()
						.optional()
						.describe('Carbohydrates in grams'),
					cholesterolContent: z
						.string()
						.optional()
						.describe('Cholesterol in milligrams'),
					fatContent: z.string().optional().describe('Fat in grams'),
					fiberContent: z.string().optional().describe('Fibre in grams'),
					proteinContent: z.string().optional().describe('Protein in grams'),
					saturatedFatContent: z
						.string()
						.optional()
						.describe('Saturated fat in grams'),
					sodiumContent: z.string().optional().describe('Sodium in milligrams'),
					sugarContent: z.string().optional().describe('Sugar in grams'),
					transFatContent: z.string().optional().describe('Trans fat in grams'),
					unsaturatedFatContent: z
						.string()
						.optional()
						.describe('Unsaturated fat in grams'),
				})
				.optional(),
		})
		.refine(
			({ recipe: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'recipes.setIngredients': z
		.strictObject({
			recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
			ingredients: z
				.array(
					z.strictObject({
						quantity: z
							.number()
							.min(0)
							.optional()
							.describe('Amount, without the unit'),
						unitId: z.uuid().optional().describe('Unit, from units.list'),
						foodId: z.uuid().optional().describe('Food, from foods.list'),
						note: z
							.string()
							.optional()
							.describe('The rest of the line, such as how to prepare it'),
						title: z
							.string()
							.optional()
							.describe(
								'Heading above this ingredient, where a new part of the recipe starts',
							),
						originalText: z
							.string()
							.optional()
							.describe('The line as it was written'),
						recipeId: z
							.uuid()
							.optional()
							.describe(
								'Recipe that is an ingredient itself, such as a sauce. Give it in the place of foodId',
							),
						substitutions: z
							.array(
								z.strictObject({
									substituteFoodId: z.uuid(),
									note: z.string().optional(),
								}),
							)
							.min(0)
							.max(20)
							.optional()
							.describe('Foods that can take its place'),
						referenceId: z
							.uuid()
							.optional()
							.describe(
								'The referenceId it had, so that steps keep their link to it',
							),
					}),
				)
				.min(0)
				.max(200)
				.describe('All ingredients in order. An empty list removes them all'),
		})
		.refine(
			(v) =>
				v.ingredients.every(
					(one) => one.foodId === undefined || one.recipeId === undefined,
				),
			'Give foodId or recipeId, not both',
		)
		.refine(
			(v) =>
				v.ingredients.every(
					(one) =>
						one.foodId !== undefined ||
						one.recipeId !== undefined ||
						Boolean(one.note),
				),
			'Each ingredient needs a foodId, a recipeId or a note',
		),
	'recipes.setInstructions': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
		instructions: z
			.array(
				z.strictObject({
					text: z.string().min(1).describe('What to do. Markdown works'),
					title: z
						.string()
						.optional()
						.describe('Heading above this step, where a new part starts'),
					summary: z
						.string()
						.optional()
						.describe('Short name shown in the place of Step 1'),
					durationSeconds: z
						.number()
						.int()
						.min(0)
						.max(31536000)
						.optional()
						.describe('How long it takes, for a timer'),
					ingredientReferenceIds: z
						.array(z.uuid())
						.min(0)
						.max(100)
						.optional()
						.describe(
							'referenceId of each ingredient this step uses, from recipes.get',
						),
					noteReferenceIds: z
						.array(z.uuid())
						.min(0)
						.max(100)
						.optional()
						.describe(
							'referenceId of each note that belongs to this step, from recipes.get',
						),
					id: z.uuid().optional().describe('The id the step had, if it stays'),
				}),
			)
			.min(0)
			.max(200)
			.describe('All steps in order. An empty list removes them all'),
	}),
	'recipes.setNotes': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
		notes: z
			.array(
				z.strictObject({
					title: z.string().describe('Heading'),
					text: z.string().min(1).describe('Text. Markdown works'),
					referenceId: z
						.uuid()
						.optional()
						.describe(
							'The referenceId it had, so that steps keep their link to it',
						),
				}),
			)
			.min(0)
			.max(100)
			.describe('All notes in order. An empty list removes them all'),
	}),
	'recipes.setOrganizers': z
		.strictObject({
			recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
			categoryIds: z
				.array(z.uuid())
				.min(0)
				.max(100)
				.optional()
				.describe('All categories, from categories.list'),
			tagIds: z
				.array(z.uuid())
				.min(0)
				.max(100)
				.optional()
				.describe('All tags, from tags.list'),
			toolIds: z
				.array(z.uuid())
				.min(0)
				.max(100)
				.optional()
				.describe('All kitchen tools, from tools.list'),
		})
		.refine(
			({ recipe: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'recipes.setSettings': z
		.strictObject({
			recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
			public: z
				.boolean()
				.optional()
				.describe(
					'true lets people without an account read it, if group and household are public too',
				),
			showNutrition: z
				.boolean()
				.optional()
				.describe('true shows the nutrition'),
			showAssets: z
				.boolean()
				.optional()
				.describe('true shows the attached files'),
			landscapeView: z
				.boolean()
				.optional()
				.describe('true shows it in landscape view'),
			disableComments: z
				.boolean()
				.optional()
				.describe('true switches comments off'),
			locked: z
				.boolean()
				.optional()
				.describe('true lets only its owner change it'),
		})
		.refine(
			({ recipe: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'recipes.delete': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
	}),
	'recipes.duplicate': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
		name: z.string().min(1).describe('Name of the copy'),
	}),
	'recipes.setLastMade': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
		timestamp: z.iso.datetime({ offset: true }).describe('When it was cooked'),
	}),
	'recipes.setImageFromUrl': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
		url: z
			.url({ protocol: /^https$/ })
			.describe('Address of the picture itself'),
	}),
	'recipes.uploadImage': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
		image: FileInputSchema.describe('The picture, such as JPEG, PNG or WebP'),
	}),
	'recipes.deleteImage': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
	}),
	'recipes.addAsset': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
		name: z.string().min(1).describe('Name to show'),
		icon: z
			.string()
			.regex(/^mdi-[a-z0-9-]+$/, 'Give an icon such as mdi-file')
			.optional()
			.describe('Icon to show, mdi-file if left out'),
		file: FileInputSchema.describe(
			'The file: a picture, video, sound, PDF, Office, text, CSV or JSON file',
		),
	}),
	'recipes.addAssetFromUrl': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
		url: z.url({ protocol: /^https$/ }).describe('Address of the file itself'),
	}),
	'comments.listForRecipe': z.strictObject({
		recipe: recipe.describe('Slug or id of the recipe, from recipes.list'),
	}),
	'recipes.addTags': z.strictObject({
		recipes: z.array(recipe).min(1).max(25).describe('Recipes, by slug or id'),
		tagIds: z
			.array(z.uuid())
			.min(1)
			.max(20)
			.describe('Tags to add, from tags.list'),
	}),
	'recipes.addCategories': z.strictObject({
		recipes: z.array(recipe).min(1).max(25).describe('Recipes, by slug or id'),
		categoryIds: z
			.array(z.uuid())
			.min(1)
			.max(20)
			.describe('Categories to add, from categories.list'),
	}),
	'recipes.deleteMany': z.strictObject({
		recipes: z
			.array(recipe)
			.min(1)
			.max(25)
			.describe('Recipes to delete, by slug or id'),
	}),
	'timeline.list': z.strictObject({
		recipeId: z
			.uuid()
			.optional()
			.describe('Only events of this recipe, by its id'),
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['timestamp', 'created_at', 'updated_at'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
	}),
	'timeline.create': z.strictObject({
		recipeId: z.uuid().describe('Recipe, by its id from recipes.list'),
		subject: z.string().min(1).describe('Title'),
		eventType: z
			.enum(['comment', 'info'])
			.optional()
			.describe('Kind of event, comment if left out'),
		eventMessage: z.string().optional().describe('Text'),
		timestamp: z.iso
			.datetime({ offset: true })
			.optional()
			.describe('When it happened, now if left out'),
	}),
	'timeline.get': z.strictObject({
		eventId: z.uuid().describe('Id of the event, from timeline.list'),
	}),
	'timeline.update': z
		.strictObject({
			eventId: z.uuid().describe('Id of the event, from timeline.list'),
			subject: z.string().min(1).optional().describe('New title'),
			eventMessage: z.string().optional().describe('New text'),
		})
		.refine(
			({ eventId: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'timeline.delete': z.strictObject({
		eventId: z.uuid().describe('Id of the event, from timeline.list'),
	}),
	'categories.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['name', 'created_at', 'updated_at'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
		search: z.string().min(1).optional().describe('Words in the name'),
	}),
	'categories.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
	}),
	'categories.listUnused': z.strictObject({}),
	'categories.merge': z
		.strictObject({
			fromId: z
				.uuid()
				.describe('The category that is deleted, from categories.list'),
			toId: z.uuid().describe('The category that stays'),
		})
		.refine((v) => v.fromId !== v.toId, 'Give two different ones'),
	'categories.get': z.strictObject({
		categoryId: z.uuid().describe('Id of the category, from categories.list'),
	}),
	'categories.rename': z.strictObject({
		categoryId: z.uuid().describe('Id of the category, from categories.list'),
		name: z.string().min(1).describe('New name'),
	}),
	'categories.delete': z.strictObject({
		categoryId: z.uuid().describe('Id of the category, from categories.list'),
	}),
	'tags.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['name', 'created_at', 'updated_at'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
		search: z.string().min(1).optional().describe('Words in the name'),
	}),
	'tags.create': z.strictObject({ name: z.string().min(1).describe('Name') }),
	'tags.listUnused': z.strictObject({}),
	'tags.merge': z
		.strictObject({
			fromId: z.uuid().describe('The tag that is deleted, from tags.list'),
			toId: z.uuid().describe('The tag that stays'),
		})
		.refine((v) => v.fromId !== v.toId, 'Give two different ones'),
	'tags.get': z.strictObject({
		tagId: z.uuid().describe('Id of the tag, from tags.list'),
	}),
	'tags.rename': z.strictObject({
		tagId: z.uuid().describe('Id of the tag, from tags.list'),
		name: z.string().min(1).describe('New name'),
	}),
	'tags.delete': z.strictObject({
		tagId: z.uuid().describe('Id of the tag, from tags.list'),
	}),
	'tools.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['name', 'created_at', 'updated_at'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
		search: z.string().min(1).optional().describe('Words in the name'),
	}),
	'tools.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		householdsWithTool: z
			.array(recipe)
			.min(0)
			.max(50)
			.optional()
			.describe(
				'Slugs of the households that have it, from group.listHouseholds. The list replaces the old one',
			),
	}),
	'tools.listUnused': z.strictObject({}),
	'tools.merge': z
		.strictObject({
			fromId: z.uuid().describe('The tool that is deleted, from tools.list'),
			toId: z.uuid().describe('The tool that stays'),
		})
		.refine((v) => v.fromId !== v.toId, 'Give two different ones'),
	'tools.get': z.strictObject({
		toolId: z.uuid().describe('Id of the tool, from tools.list'),
	}),
	'tools.update': z
		.strictObject({
			toolId: z.uuid().describe('Id of the tool, from tools.list'),
			name: z.string().min(1).optional().describe('New name'),
			householdsWithTool: z
				.array(recipe)
				.min(0)
				.max(50)
				.optional()
				.describe(
					'Slugs of the households that have it, from group.listHouseholds. The list replaces the old one',
				),
		})
		.refine(
			({ toolId: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'tools.delete': z.strictObject({
		toolId: z.uuid().describe('Id of the tool, from tools.list'),
	}),
	'shareLinks.list': z.strictObject({
		recipe_id: z
			.uuid()
			.optional()
			.describe('Only links of this recipe, by its id'),
	}),
	'shareLinks.create': z.strictObject({
		recipeId: z.uuid().describe('Recipe, by its id from recipes.list'),
		expiresAt: z.iso
			.datetime({ offset: true })
			.describe('When the link stops working'),
	}),
	'shareLinks.get': z.strictObject({
		shareId: z.uuid().describe('Id of the link, from shareLinks.list'),
	}),
	'shareLinks.delete': z.strictObject({
		shareId: z.uuid().describe('Id of the link, from shareLinks.list'),
	}),
	'comments.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['created_at', 'updated_at'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
	}),
	'comments.create': z.strictObject({
		recipeId: z.uuid().describe('Recipe, by its id from recipes.list'),
		text: z.string().min(1).describe('Text of the comment'),
	}),
	'comments.get': z.strictObject({
		commentId: z
			.uuid()
			.describe('Id of the comment, from comments.listForRecipe'),
	}),
	'comments.update': z.strictObject({
		commentId: z
			.uuid()
			.describe('Id of the comment, from comments.listForRecipe'),
		text: z.string().min(1).describe('New text'),
	}),
	'comments.delete': z.strictObject({
		commentId: z
			.uuid()
			.describe('Id of the comment, from comments.listForRecipe'),
	}),
	'ingredients.parse': z.strictObject({
		ingredients: z
			.array(z.string())
			.min(1)
			.max(100)
			.describe('Lines, one ingredient each'),
		parser: z
			.enum(['nlp', 'brute'])
			.optional()
			.describe(
				'How they are read, nlp if left out. brute is simpler, for when nlp gets it wrong',
			),
	}),
	'foods.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['name', 'created_at', 'updated_at'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
		search: z.string().min(1).optional().describe('Words in the name'),
	}),
	'foods.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		pluralName: z.string().optional().describe('Name for more than one'),
		description: z.string().optional().describe('What it is'),
		labelId: z
			.uuid()
			.optional()
			.describe('Label it is sorted under, from labels.list'),
		aliases: z
			.array(z.string())
			.min(0)
			.max(50)
			.optional()
			.describe(
				'Other names, so that ingredients.parse finds it. The list replaces the old one',
			),
		substitutions: z
			.array(
				z.strictObject({
					substituteFoodId: z
						.uuid()
						.describe('Food to use instead, from foods.list'),
					note: z.string().optional().describe('How to use it'),
				}),
			)
			.min(0)
			.max(20)
			.optional()
			.describe('Foods that can take its place. The list replaces the old one'),
		householdsWithIngredientFood: z
			.array(recipe)
			.min(0)
			.max(50)
			.optional()
			.describe(
				'Slugs of the households that always have it, from group.listHouseholds. It is then left out of their shopping lists. The list replaces the old one',
			),
	}),
	'foods.listUnused': z.strictObject({}),
	'foods.merge': z
		.strictObject({
			fromFood: z.uuid().describe('The food that is deleted, from foods.list'),
			toFood: z.uuid().describe('The food that stays'),
		})
		.refine((v) => v.fromFood !== v.toFood, 'Give two different ones'),
	'foods.get': z.strictObject({
		foodId: z.uuid().describe('Id of the food, from foods.list'),
	}),
	'foods.update': z
		.strictObject({
			foodId: z.uuid().describe('Id of the food, from foods.list'),
			name: z.string().min(1).optional().describe('Name'),
			pluralName: z.string().optional().describe('Name for more than one'),
			description: z.string().optional().describe('What it is'),
			labelId: z
				.uuid()
				.optional()
				.describe('Label it is sorted under, from labels.list'),
			aliases: z
				.array(z.string())
				.min(0)
				.max(50)
				.optional()
				.describe(
					'Other names, so that ingredients.parse finds it. The list replaces the old one',
				),
			substitutions: z
				.array(
					z.strictObject({
						substituteFoodId: z
							.uuid()
							.describe('Food to use instead, from foods.list'),
						note: z.string().optional().describe('How to use it'),
					}),
				)
				.min(0)
				.max(20)
				.optional()
				.describe(
					'Foods that can take its place. The list replaces the old one',
				),
			householdsWithIngredientFood: z
				.array(recipe)
				.min(0)
				.max(50)
				.optional()
				.describe(
					'Slugs of the households that always have it, from group.listHouseholds. It is then left out of their shopping lists. The list replaces the old one',
				),
		})
		.refine(
			({ foodId: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'foods.delete': z.strictObject({
		foodId: z.uuid().describe('Id of the food, from foods.list'),
	}),
	'units.list': z.strictObject({
		page: z
			.number()
			.int()
			.min(1)
			.optional()
			.describe('Page to read, starting at 1'),
		perPage: z
			.number()
			.int()
			.min(1)
			.max(200)
			.optional()
			.describe('Records per page, 50 if left out'),
		orderBy: z
			.enum(['name', 'created_at', 'updated_at'])
			.optional()
			.describe('Order of the records'),
		orderDirection: z
			.enum(['asc', 'desc'])
			.optional()
			.describe('desc, the default, gives the last or newest first'),
		search: z.string().min(1).optional().describe('Words in the name'),
	}),
	'units.create': z.strictObject({
		name: z.string().min(1).describe('Name'),
		pluralName: z.string().optional().describe('Name for more than one'),
		description: z.string().optional().describe('What it is'),
		abbreviation: z.string().optional().describe('Short form'),
		pluralAbbreviation: z
			.string()
			.optional()
			.describe('Short form for more than one'),
		useAbbreviation: z
			.boolean()
			.optional()
			.describe('true shows the short form in recipes'),
		fraction: z
			.boolean()
			.optional()
			.describe('true shows amounts as fractions, such as 1/2'),
		aliases: z
			.array(z.string())
			.min(0)
			.max(50)
			.optional()
			.describe(
				'Other names, so that ingredients.parse finds it. The list replaces the old one',
			),
		standardQuantity: z
			.number()
			.min(0)
			.optional()
			.describe('How many of standardUnit it is'),
		standardUnit: z
			.string()
			.optional()
			.describe('Unit to convert to, such as milliliter or gram'),
	}),
	'units.merge': z
		.strictObject({
			fromUnit: z.uuid().describe('The unit that is deleted, from units.list'),
			toUnit: z.uuid().describe('The unit that stays'),
		})
		.refine((v) => v.fromUnit !== v.toUnit, 'Give two different ones'),
	'units.get': z.strictObject({
		unitId: z.uuid().describe('Id of the unit, from units.list'),
	}),
	'units.update': z
		.strictObject({
			unitId: z.uuid().describe('Id of the unit, from units.list'),
			name: z.string().min(1).optional().describe('Name'),
			pluralName: z.string().optional().describe('Name for more than one'),
			description: z.string().optional().describe('What it is'),
			abbreviation: z.string().optional().describe('Short form'),
			pluralAbbreviation: z
				.string()
				.optional()
				.describe('Short form for more than one'),
			useAbbreviation: z
				.boolean()
				.optional()
				.describe('true shows the short form in recipes'),
			fraction: z
				.boolean()
				.optional()
				.describe('true shows amounts as fractions, such as 1/2'),
			aliases: z
				.array(z.string())
				.min(0)
				.max(50)
				.optional()
				.describe(
					'Other names, so that ingredients.parse finds it. The list replaces the old one',
				),
			standardQuantity: z
				.number()
				.min(0)
				.optional()
				.describe('How many of standardUnit it is'),
			standardUnit: z
				.string()
				.optional()
				.describe('Unit to convert to, such as milliliter or gram'),
		})
		.refine(
			({ unitId: _0, ...rest }) =>
				Object.values(rest).some(
					(value) =>
						value !== undefined &&
						(typeof value !== 'object' ||
							Array.isArray(value) ||
							Object.keys(value).length > 0),
				),
			'Give at least one value to change',
		),
	'units.delete': z.strictObject({
		unitId: z.uuid().describe('Id of the unit, from units.list'),
	}),
	'recipes.getImage': z.strictObject({
		recipeId: z.uuid().describe('Id of the recipe, from recipes.list'),
		file: segment.describe(
			'Size of the picture: original.webp, min-original.webp is smaller, tiny-original.webp the smallest',
		),
	}),
	'recipes.getAsset': z.strictObject({
		recipeId: z.uuid().describe('Id of the recipe, from recipes.list'),
		file: segment.describe(
			'fileName of the file, from the assets in recipes.get',
		),
	}),
};

export const mealieEndpointOutputSchemas = {
	'server.getInfo': z.looseObject({
		version: text.nullish(),
		production: flag.nullish(),
		demoStatus: flag.nullish(),
		allowSignup: flag.nullish(),
		allowPasswordLogin: flag.nullish(),
		enableOidc: flag.nullish(),
	}),
	'users.getMe': z.looseObject({
		id: text,
		username: text.nullish(),
		fullName: text.nullish(),
		email: text.nullish(),
		authMethod: text.nullish(),
		admin: flag.nullish(),
		group: text.nullish(),
		groupSlug: text.nullish(),
		household: text.nullish(),
		householdId: text.nullish(),
		householdSlug: text.nullish(),
		canInvite: flag.nullish(),
		canManage: flag.nullish(),
		canManageHousehold: flag.nullish(),
		canOrganize: flag.nullish(),
	}),
	'ratings.list': z.looseObject({
		ratings: z.array(
			z.looseObject({
				recipeId: text.nullish(),
				rating: count.nullish(),
				isFavorite: flag.nullish(),
			}),
		),
	}),
	'ratings.get': z.looseObject({
		recipeId: text.nullish(),
		rating: count.nullish(),
		isFavorite: flag.nullish(),
	}),
	'favorites.list': z.looseObject({
		ratings: z.array(
			z.looseObject({
				recipeId: text.nullish(),
				rating: count.nullish(),
				isFavorite: flag.nullish(),
			}),
		),
	}),
	'ratings.set': z.null(),
	'favorites.add': z.null(),
	'favorites.remove': z.null(),
	'cookbooks.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				name: text.nullish(),
				description: text.nullish(),
				slug: text.nullish(),
				position: count.nullish(),
				public: flag.nullish(),
				queryFilterString: open.nullish(),
				householdId: text.nullish(),
				id: text.nullish(),
				household: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
			}),
		),
	}),
	'cookbooks.create': z.looseObject({
		name: text.nullish(),
		description: text.nullish(),
		slug: text.nullish(),
		position: count.nullish(),
		public: flag.nullish(),
		queryFilterString: open.nullish(),
		householdId: text.nullish(),
		id: text,
		household: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'cookbooks.get': z.looseObject({
		name: text.nullish(),
		description: text.nullish(),
		slug: text.nullish(),
		position: count.nullish(),
		public: flag.nullish(),
		queryFilterString: open.nullish(),
		householdId: text.nullish(),
		id: text,
		household: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'cookbooks.update': z.looseObject({
		name: text.nullish(),
		description: text.nullish(),
		slug: text.nullish(),
		position: count.nullish(),
		public: flag.nullish(),
		queryFilterString: open.nullish(),
		householdId: text.nullish(),
		id: text,
		household: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'cookbooks.setPublic': z.looseObject({
		name: text.nullish(),
		description: text.nullish(),
		slug: text.nullish(),
		position: count.nullish(),
		public: flag.nullish(),
		queryFilterString: open.nullish(),
		householdId: text.nullish(),
		id: text,
		household: z
			.looseObject({ id: text.nullish(), name: text.nullish() })
			.nullish(),
	}),
	'cookbooks.delete': z.null(),
	'cookbooks.exportPdf': FileOutputSchema,
	'household.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		group: text.nullish(),
		preferences: z
			.looseObject({
				privateHousehold: flag.nullish(),
				lockRecipeEditsFromOtherHouseholds: flag.nullish(),
				firstDayOfWeek: count.nullish(),
				recipePublic: flag.nullish(),
				recipeShowNutrition: flag.nullish(),
				recipeShowAssets: flag.nullish(),
				recipeLandscapeView: flag.nullish(),
				recipeDisableComments: flag.nullish(),
			})
			.nullish(),
		users: z
			.array(z.looseObject({ id: text.nullish(), fullName: text.nullish() }))
			.nullish(),
	}),
	'recipes.getLastMade': z.looseObject({
		lastMade: text.nullish(),
		recipeId: text.nullish(),
	}),
	'household.listMembers': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				username: text.nullish(),
				fullName: text.nullish(),
				email: text.nullish(),
				admin: flag.nullish(),
				canInvite: flag.nullish(),
				canManage: flag.nullish(),
				canManageHousehold: flag.nullish(),
				canOrganize: flag.nullish(),
			}),
		),
	}),
	'household.getPreferences': z.looseObject({
		privateHousehold: flag.nullish(),
		lockRecipeEditsFromOtherHouseholds: flag.nullish(),
		firstDayOfWeek: count.nullish(),
		recipePublic: flag.nullish(),
		recipeShowNutrition: flag.nullish(),
		recipeShowAssets: flag.nullish(),
		recipeLandscapeView: flag.nullish(),
		recipeDisableComments: flag.nullish(),
	}),
	'household.updatePreferences': z.looseObject({
		privateHousehold: flag,
		lockRecipeEditsFromOtherHouseholds: flag.nullish(),
		firstDayOfWeek: count.nullish(),
		recipePublic: flag.nullish(),
		recipeShowNutrition: flag.nullish(),
		recipeShowAssets: flag.nullish(),
		recipeLandscapeView: flag.nullish(),
		recipeDisableComments: flag.nullish(),
	}),
	'household.getStatistics': z.looseObject({
		totalRecipes: count.nullish(),
		totalUsers: count.nullish(),
		totalCategories: count.nullish(),
		totalTags: count.nullish(),
		totalTools: count.nullish(),
	}),
	'shoppingLists.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				name: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				userId: text.nullish(),
				id: text.nullish(),
				householdId: text.nullish(),
				recipeReferences: z
					.array(
						z.looseObject({
							id: text.nullish(),
							shoppingListId: text.nullish(),
							recipeId: text.nullish(),
							recipeQuantity: count.nullish(),
							recipe: z
								.looseObject({
									id: text.nullish(),
									userId: text.nullish(),
									householdId: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
									recipeServings: count.nullish(),
									recipeYieldQuantity: count.nullish(),
									prepTime: text.nullish(),
									prepTimeSeconds: count.nullish(),
									description: text.nullish(),
									recipeCategory: z.array(open).nullish(),
									tags: z.array(open).nullish(),
									tools: z.array(open).nullish(),
									rating: count.nullish(),
									dateAdded: text.nullish(),
									dateUpdated: text.nullish(),
									createdAt: text.nullish(),
									updatedAt: text.nullish(),
									recipeYield: text.nullish(),
									totalTimeSeconds: count.nullish(),
									performTimeSeconds: count.nullish(),
									orgURL: text.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
			}),
		),
	}),
	'shoppingLists.create': z.looseObject({
		name: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		userId: text.nullish(),
		id: text,
		listItems: z.array(open).nullish(),
		householdId: text.nullish(),
		recipeReferences: z.array(open).nullish(),
	}),
	'shoppingLists.get': z.looseObject({
		name: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		userId: text.nullish(),
		id: text,
		listItems: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					shoppingListId: text.nullish(),
					checked: flag.nullish(),
					position: count.nullish(),
					foodId: text.nullish(),
					labelId: text.nullish(),
					unitId: text.nullish(),
					id: text.nullish(),
					householdId: text.nullish(),
					label: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							color: text.nullish(),
						})
						.nullish(),
					recipeReferences: z
						.array(
							z.looseObject({
								recipeId: text.nullish(),
								recipeQuantity: count.nullish(),
								recipeScale: count.nullish(),
								recipeNote: text.nullish(),
								id: text.nullish(),
								shoppingListItemId: text.nullish(),
							}),
						)
						.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
				}),
			)
			.nullish(),
		householdId: text.nullish(),
		recipeReferences: z
			.array(
				z.looseObject({
					id: text.nullish(),
					shoppingListId: text.nullish(),
					recipeId: text.nullish(),
					recipeQuantity: count.nullish(),
					recipe: z
						.looseObject({
							id: text.nullish(),
							userId: text.nullish(),
							householdId: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
							recipeServings: count.nullish(),
							recipeYieldQuantity: count.nullish(),
							prepTime: text.nullish(),
							prepTimeSeconds: count.nullish(),
							description: text.nullish(),
							recipeCategory: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							tags: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							tools: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							rating: count.nullish(),
							dateAdded: text.nullish(),
							dateUpdated: text.nullish(),
							createdAt: text.nullish(),
							updatedAt: text.nullish(),
							recipeYield: text.nullish(),
							totalTimeSeconds: count.nullish(),
							performTimeSeconds: count.nullish(),
							orgURL: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'shoppingLists.rename': z.looseObject({
		name: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		userId: text.nullish(),
		id: text,
		listItems: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					shoppingListId: text.nullish(),
					checked: flag.nullish(),
					position: count.nullish(),
					foodId: text.nullish(),
					labelId: text.nullish(),
					unitId: text.nullish(),
					id: text.nullish(),
					householdId: text.nullish(),
					label: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							color: text.nullish(),
						})
						.nullish(),
					recipeReferences: z
						.array(
							z.looseObject({
								recipeId: text.nullish(),
								recipeQuantity: count.nullish(),
								recipeScale: count.nullish(),
								recipeNote: text.nullish(),
								id: text.nullish(),
								shoppingListItemId: text.nullish(),
							}),
						)
						.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
				}),
			)
			.nullish(),
		householdId: text.nullish(),
		recipeReferences: z
			.array(
				z.looseObject({
					id: text.nullish(),
					shoppingListId: text.nullish(),
					recipeId: text.nullish(),
					recipeQuantity: count.nullish(),
					recipe: z
						.looseObject({
							id: text.nullish(),
							userId: text.nullish(),
							householdId: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
							recipeServings: count.nullish(),
							recipeYieldQuantity: count.nullish(),
							prepTime: text.nullish(),
							prepTimeSeconds: count.nullish(),
							description: text.nullish(),
							recipeCategory: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							tags: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							tools: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							rating: count.nullish(),
							dateAdded: text.nullish(),
							dateUpdated: text.nullish(),
							createdAt: text.nullish(),
							updatedAt: text.nullish(),
							recipeYield: text.nullish(),
							totalTimeSeconds: count.nullish(),
							performTimeSeconds: count.nullish(),
							orgURL: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'shoppingLists.delete': z.null(),
	'shoppingLists.addRecipes': z.looseObject({
		name: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		userId: text.nullish(),
		id: text,
		listItems: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					shoppingListId: text.nullish(),
					checked: flag.nullish(),
					position: count.nullish(),
					foodId: text.nullish(),
					labelId: text.nullish(),
					unitId: text.nullish(),
					id: text.nullish(),
					householdId: text.nullish(),
					label: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							color: text.nullish(),
						})
						.nullish(),
					recipeReferences: z
						.array(
							z.looseObject({
								recipeId: text.nullish(),
								recipeQuantity: count.nullish(),
								recipeScale: count.nullish(),
								recipeNote: text.nullish(),
								id: text.nullish(),
								shoppingListItemId: text.nullish(),
							}),
						)
						.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
				}),
			)
			.nullish(),
		householdId: text.nullish(),
		recipeReferences: z
			.array(
				z.looseObject({
					id: text.nullish(),
					shoppingListId: text.nullish(),
					recipeId: text.nullish(),
					recipeQuantity: count.nullish(),
					recipe: z
						.looseObject({
							id: text.nullish(),
							userId: text.nullish(),
							householdId: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
							recipeServings: count.nullish(),
							recipeYieldQuantity: count.nullish(),
							prepTime: text.nullish(),
							prepTimeSeconds: count.nullish(),
							description: text.nullish(),
							recipeCategory: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							tags: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							tools: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							rating: count.nullish(),
							dateAdded: text.nullish(),
							dateUpdated: text.nullish(),
							createdAt: text.nullish(),
							updatedAt: text.nullish(),
							recipeYield: text.nullish(),
							totalTimeSeconds: count.nullish(),
							performTimeSeconds: count.nullish(),
							orgURL: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'shoppingLists.removeRecipe': z.looseObject({
		name: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		userId: text.nullish(),
		id: text,
		listItems: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					shoppingListId: text.nullish(),
					checked: flag.nullish(),
					position: count.nullish(),
					foodId: text.nullish(),
					labelId: text.nullish(),
					unitId: text.nullish(),
					id: text.nullish(),
					householdId: text.nullish(),
					label: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							color: text.nullish(),
						})
						.nullish(),
					recipeReferences: z
						.array(
							z.looseObject({
								recipeId: text.nullish(),
								recipeQuantity: count.nullish(),
								recipeScale: count.nullish(),
								recipeNote: text.nullish(),
								id: text.nullish(),
								shoppingListItemId: text.nullish(),
							}),
						)
						.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
				}),
			)
			.nullish(),
		householdId: text.nullish(),
		recipeReferences: z
			.array(
				z.looseObject({
					id: text.nullish(),
					shoppingListId: text.nullish(),
					recipeId: text.nullish(),
					recipeQuantity: count.nullish(),
					recipe: z
						.looseObject({
							id: text.nullish(),
							userId: text.nullish(),
							householdId: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
							recipeServings: count.nullish(),
							recipeYieldQuantity: count.nullish(),
							prepTime: text.nullish(),
							prepTimeSeconds: count.nullish(),
							description: text.nullish(),
							recipeCategory: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							tags: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							tools: z
								.array(
									z.looseObject({
										id: text.nullish(),
										name: text.nullish(),
										slug: text.nullish(),
									}),
								)
								.nullish(),
							rating: count.nullish(),
							dateAdded: text.nullish(),
							dateUpdated: text.nullish(),
							createdAt: text.nullish(),
							updatedAt: text.nullish(),
							recipeYield: text.nullish(),
							totalTimeSeconds: count.nullish(),
							performTimeSeconds: count.nullish(),
							orgURL: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
	}),
	'shoppingItems.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				quantity: count.nullish(),
				note: text.nullish(),
				display: text.nullish(),
				shoppingListId: text.nullish(),
				checked: flag.nullish(),
				position: count.nullish(),
				labelId: text.nullish(),
				id: text.nullish(),
				householdId: text.nullish(),
				label: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						color: text.nullish(),
					})
					.nullish(),
				recipeReferences: z
					.array(
						z.looseObject({
							recipeId: text.nullish(),
							recipeQuantity: count.nullish(),
							recipeScale: count.nullish(),
							recipeNote: text.nullish(),
							id: text.nullish(),
							shoppingListItemId: text.nullish(),
						}),
					)
					.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				food: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
				foodId: text.nullish(),
			}),
		),
	}),
	'shoppingItems.setChecked': z.looseObject({
		createdItems: z.array(open),
		updatedItems: z.array(
			z.looseObject({
				quantity: count.nullish(),
				food: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						labelId: text.nullish(),
					})
					.nullish(),
				display: text.nullish(),
				shoppingListId: text.nullish(),
				checked: flag.nullish(),
				position: count.nullish(),
				foodId: text.nullish(),
				id: text.nullish(),
				householdId: text.nullish(),
				recipeReferences: z
					.array(
						z.looseObject({
							recipeId: text.nullish(),
							recipeQuantity: count.nullish(),
							recipeScale: count.nullish(),
							id: text.nullish(),
							shoppingListItemId: text.nullish(),
							recipeNote: text.nullish(),
						}),
					)
					.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				unit: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						abbreviation: text.nullish(),
					})
					.nullish(),
				note: text.nullish(),
				labelId: text.nullish(),
				unitId: text.nullish(),
				label: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						color: text.nullish(),
					})
					.nullish(),
			}),
		),
		deletedItems: z.array(open),
	}),
	'shoppingItems.delete': z.null(),
	'shoppingItems.create': z.looseObject({
		createdItems: z.array(
			z.looseObject({
				quantity: count.nullish(),
				food: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
				note: text.nullish(),
				display: text.nullish(),
				shoppingListId: text.nullish(),
				checked: flag.nullish(),
				position: count.nullish(),
				foodId: text.nullish(),
				id: text.nullish(),
				householdId: text.nullish(),
				recipeReferences: z.array(open).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				labelId: text.nullish(),
				label: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						color: text.nullish(),
					})
					.nullish(),
			}),
		),
		updatedItems: z.array(
			z.looseObject({
				quantity: count.nullish(),
				unit: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						abbreviation: text.nullish(),
					})
					.nullish(),
				food: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						labelId: text.nullish(),
					})
					.nullish(),
				note: text.nullish(),
				display: text.nullish(),
				shoppingListId: text.nullish(),
				checked: flag.nullish(),
				position: count.nullish(),
				foodId: text.nullish(),
				labelId: text.nullish(),
				unitId: text.nullish(),
				id: text.nullish(),
				householdId: text.nullish(),
				label: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						color: text.nullish(),
					})
					.nullish(),
				recipeReferences: z
					.array(
						z.looseObject({
							recipeId: text.nullish(),
							recipeQuantity: count.nullish(),
							recipeScale: count.nullish(),
							recipeNote: text.nullish(),
							id: text.nullish(),
							shoppingListItemId: text.nullish(),
						}),
					)
					.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		deletedItems: z.array(open),
	}),
	'shoppingItems.get': z.looseObject({
		quantity: count.nullish(),
		food: z.looseObject({ id: text.nullish(), name: text.nullish() }).nullish(),
		note: text.nullish(),
		display: text.nullish(),
		shoppingListId: text.nullish(),
		checked: flag.nullish(),
		position: count.nullish(),
		foodId: text.nullish(),
		id: text,
		householdId: text.nullish(),
		recipeReferences: z.array(open).nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'shoppingItems.update': z.looseObject({
		createdItems: z.array(open),
		updatedItems: z.array(
			z.looseObject({
				quantity: count.nullish(),
				food: z
					.looseObject({ id: text.nullish(), name: text.nullish() })
					.nullish(),
				note: text.nullish(),
				display: text.nullish(),
				shoppingListId: text.nullish(),
				checked: flag.nullish(),
				position: count.nullish(),
				foodId: text.nullish(),
				id: text.nullish(),
				householdId: text.nullish(),
				recipeReferences: z.array(open).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
		deletedItems: z.array(open),
	}),
	'mealPlanRules.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				day: text.nullish(),
				entryType: text.nullish(),
				queryFilterString: open.nullish(),
				householdId: text.nullish(),
				id: text.nullish(),
			}),
		),
	}),
	'mealPlanRules.create': z.looseObject({
		day: text.nullish(),
		entryType: text.nullish(),
		queryFilterString: open.nullish(),
		householdId: text.nullish(),
		id: text,
	}),
	'mealPlanRules.get': z.looseObject({
		day: text.nullish(),
		entryType: text.nullish(),
		queryFilterString: open.nullish(),
		householdId: text.nullish(),
		id: text,
	}),
	'mealPlanRules.update': z.looseObject({
		day: text.nullish(),
		entryType: text.nullish(),
		queryFilterString: open.nullish(),
		householdId: text.nullish(),
		id: text,
	}),
	'mealPlanRules.delete': z.null(),
	'mealPlans.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				date: text.nullish(),
				entryType: text.nullish(),
				title: text.nullish(),
				text: text.nullish(),
				recipeScale: count.nullish(),
				id: count.nullish(),
				userId: text.nullish(),
				householdId: text.nullish(),
				position: count.nullish(),
				updatedAt: text.nullish(),
				recipeId: text.nullish(),
				recipe: z
					.looseObject({
						id: text.nullish(),
						userId: text.nullish(),
						householdId: text.nullish(),
						name: text.nullish(),
						slug: text.nullish(),
						recipeServings: count.nullish(),
						recipeYieldQuantity: count.nullish(),
						prepTime: text.nullish(),
						prepTimeSeconds: count.nullish(),
						description: text.nullish(),
						recipeCategory: z
							.array(
								z.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
								}),
							)
							.nullish(),
						tags: z
							.array(
								z.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
								}),
							)
							.nullish(),
						tools: z
							.array(
								z.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
								}),
							)
							.nullish(),
						rating: count.nullish(),
						dateAdded: text.nullish(),
						dateUpdated: text.nullish(),
						createdAt: text.nullish(),
						updatedAt: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'mealPlans.create': z.looseObject({
		date: text.nullish(),
		entryType: text.nullish(),
		title: text.nullish(),
		text: text.nullish(),
		recipeId: text.nullish(),
		recipeScale: count.nullish(),
		id: count,
		userId: text.nullish(),
		householdId: text.nullish(),
		position: count.nullish(),
		recipe: z
			.looseObject({
				id: text.nullish(),
				userId: text.nullish(),
				householdId: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				recipeServings: count.nullish(),
				recipeYieldQuantity: count.nullish(),
				prepTime: text.nullish(),
				prepTimeSeconds: count.nullish(),
				description: text.nullish(),
				recipeCategory: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tags: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tools: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				rating: count.nullish(),
				dateAdded: text.nullish(),
				dateUpdated: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		updatedAt: text.nullish(),
	}),
	'mealPlans.listToday': z.array(
		z.looseObject({
			date: text.nullish(),
			entryType: text.nullish(),
			title: text.nullish(),
			text: text.nullish(),
			recipeId: text.nullish(),
			recipeScale: count.nullish(),
			id: count.nullish(),
			userId: text.nullish(),
			householdId: text.nullish(),
			position: count.nullish(),
			recipe: z
				.looseObject({
					id: text.nullish(),
					userId: text.nullish(),
					householdId: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
					recipeServings: count.nullish(),
					recipeYieldQuantity: count.nullish(),
					prepTime: text.nullish(),
					prepTimeSeconds: count.nullish(),
					description: text.nullish(),
					recipeCategory: z
						.array(
							z.looseObject({
								id: text.nullish(),
								name: text.nullish(),
								slug: text.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								id: text.nullish(),
								name: text.nullish(),
								slug: text.nullish(),
							}),
						)
						.nullish(),
					tools: z
						.array(
							z.looseObject({
								id: text.nullish(),
								name: text.nullish(),
								slug: text.nullish(),
							}),
						)
						.nullish(),
					rating: count.nullish(),
					dateAdded: text.nullish(),
					dateUpdated: text.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
				})
				.nullish(),
			updatedAt: text.nullish(),
		}),
	),
	'mealPlans.createRandom': z.looseObject({
		date: text.nullish(),
		entryType: text.nullish(),
		title: text.nullish(),
		text: text.nullish(),
		recipeId: text.nullish(),
		recipeScale: count.nullish(),
		id: count,
		userId: text.nullish(),
		householdId: text.nullish(),
		position: count.nullish(),
		recipe: z
			.looseObject({
				id: text.nullish(),
				userId: text.nullish(),
				householdId: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				recipeServings: count.nullish(),
				recipeYieldQuantity: count.nullish(),
				prepTime: text.nullish(),
				prepTimeSeconds: count.nullish(),
				description: text.nullish(),
				recipeCategory: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tags: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tools: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				dateAdded: text.nullish(),
				dateUpdated: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				rating: count.nullish(),
			})
			.nullish(),
		updatedAt: text.nullish(),
	}),
	'mealPlans.reorder': z.null(),
	'mealPlans.get': z.looseObject({
		date: text.nullish(),
		entryType: text.nullish(),
		title: text.nullish(),
		text: text.nullish(),
		recipeId: text.nullish(),
		recipeScale: count.nullish(),
		id: count,
		userId: text.nullish(),
		householdId: text.nullish(),
		position: count.nullish(),
		recipe: z
			.looseObject({
				id: text.nullish(),
				userId: text.nullish(),
				householdId: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				recipeServings: count.nullish(),
				recipeYieldQuantity: count.nullish(),
				prepTime: text.nullish(),
				prepTimeSeconds: count.nullish(),
				description: text.nullish(),
				recipeCategory: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tags: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tools: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				rating: count.nullish(),
				dateAdded: text.nullish(),
				dateUpdated: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		updatedAt: text.nullish(),
	}),
	'mealPlans.update': z.looseObject({
		date: text.nullish(),
		entryType: text.nullish(),
		title: text.nullish(),
		text: text.nullish(),
		recipeId: text.nullish(),
		recipeScale: count.nullish(),
		id: count,
		userId: text.nullish(),
		householdId: text.nullish(),
		position: count.nullish(),
		recipe: z
			.looseObject({
				id: text.nullish(),
				userId: text.nullish(),
				householdId: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				recipeServings: count.nullish(),
				recipeYieldQuantity: count.nullish(),
				prepTime: text.nullish(),
				prepTimeSeconds: count.nullish(),
				description: text.nullish(),
				recipeCategory: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tags: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tools: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				rating: count.nullish(),
				dateAdded: text.nullish(),
				dateUpdated: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			})
			.nullish(),
		updatedAt: text.nullish(),
	}),
	'mealPlans.delete': z.null(),
	'group.listHouseholds': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				preferences: z
					.looseObject({
						privateHousehold: flag.nullish(),
						lockRecipeEditsFromOtherHouseholds: flag.nullish(),
						firstDayOfWeek: count.nullish(),
						recipePublic: flag.nullish(),
						recipeShowNutrition: flag.nullish(),
						recipeShowAssets: flag.nullish(),
						recipeLandscapeView: flag.nullish(),
						recipeDisableComments: flag.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'group.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		preferences: z.looseObject({ privateGroup: flag.nullish() }).nullish(),
	}),
	'group.listMembers': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				username: text.nullish(),
				fullName: text.nullish(),
				householdId: text.nullish(),
			}),
		),
	}),
	'group.getStorage': z.looseObject({
		usedStorageBytes: count.nullish(),
		usedStorageStr: text.nullish(),
		totalStorageBytes: count.nullish(),
		totalStorageStr: text.nullish(),
	}),
	'reports.list': z.array(
		z.looseObject({
			timestamp: text.nullish(),
			category: text.nullish(),
			name: text.nullish(),
			status: text.nullish(),
			id: text.nullish(),
		}),
	),
	'reports.get': z.looseObject({
		timestamp: text.nullish(),
		category: text.nullish(),
		name: text.nullish(),
		status: text.nullish(),
		id: text,
		entries: z
			.array(
				z.looseObject({
					reportId: text.nullish(),
					timestamp: text.nullish(),
					success: flag.nullish(),
					message: text.nullish(),
					id: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'reports.delete': z.null(),
	'labels.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				name: text.nullish(),
				color: text.nullish(),
				id: text.nullish(),
			}),
		),
	}),
	'labels.create': z.looseObject({
		name: text.nullish(),
		color: text.nullish(),
		id: text,
	}),
	'labels.listUnused': z.array(
		z.looseObject({
			name: text.nullish(),
			color: text.nullish(),
			id: text.nullish(),
		}),
	),
	'labels.merge': z.null(),
	'labels.get': z.looseObject({
		name: text.nullish(),
		color: text.nullish(),
		id: text,
	}),
	'labels.update': z.looseObject({
		name: text.nullish(),
		color: text.nullish(),
		id: text,
	}),
	'labels.delete': z.null(),
	'recipes.exportPdf': FileOutputSchema,
	'recipes.previewUrl': z.looseObject({
		'@context': text.nullish(),
		'@id': text.nullish(),
		'@type': text.nullish(),
		description: text.nullish(),
		image: z
			.array(
				z.looseObject({
					'@type': text.nullish(),
					url: text.nullish(),
					width: count.nullish(),
					height: count.nullish(),
				}),
			)
			.nullish(),
		mainEntityOfPage: z
			.looseObject({ '@type': text.nullish(), '@id': text.nullish() })
			.nullish(),
		name: text.nullish(),
		url: text.nullish(),
		author: z
			.array(
				z.looseObject({
					'@type': text.nullish(),
					name: text.nullish(),
					url: text.nullish(),
				}),
			)
			.nullish(),
		dateModified: text.nullish(),
		datePublished: text.nullish(),
		headline: text.nullish(),
		keywords: text.nullish(),
		publisher: z
			.looseObject({
				'@type': text.nullish(),
				name: text.nullish(),
				url: text.nullish(),
				logo: z
					.looseObject({
						'@type': text.nullish(),
						height: count.nullish(),
						url: text.nullish(),
						width: count.nullish(),
					})
					.nullish(),
			})
			.nullish(),
		cookTime: text.nullish(),
		nutrition: z
			.looseObject({
				'@type': text.nullish(),
				calories: text.nullish(),
				fatContent: text.nullish(),
				saturatedFatContent: text.nullish(),
				carbohydrateContent: text.nullish(),
				sugarContent: text.nullish(),
				proteinContent: text.nullish(),
				sodiumContent: text.nullish(),
			})
			.nullish(),
		prepTime: text.nullish(),
		recipeCategory: text.nullish(),
		recipeCuisine: text.nullish(),
		recipeIngredient: z.array(text).nullish(),
		recipeInstructions: z
			.array(z.looseObject({ '@type': text.nullish(), text: text.nullish() }))
			.nullish(),
		recipeYield: text.nullish(),
		suitableForDiet: text.nullish(),
		totalTime: text.nullish(),
	}),
	'recipes.createFromData': z.looseObject({ slug: text }),
	'recipes.createFromUrl': z.looseObject({ slug: text }),
	'recipes.createFromUrls': z.looseObject({ reportId: text }),
	'recipes.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				userId: text.nullish(),
				householdId: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				recipeServings: count.nullish(),
				recipeYieldQuantity: count.nullish(),
				prepTimeSeconds: count.nullish(),
				description: text.nullish(),
				recipeCategory: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tags: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tools: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				dateAdded: text.nullish(),
				dateUpdated: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				prepTime: text.nullish(),
			}),
		),
	}),
	'recipes.create': z.looseObject({ slug: text }),
	'recipes.suggest': z.looseObject({
		items: z.array(
			z.looseObject({
				recipe: z
					.looseObject({
						id: text.nullish(),
						userId: text.nullish(),
						householdId: text.nullish(),
						name: text.nullish(),
						slug: text.nullish(),
						recipeServings: count.nullish(),
						recipeYieldQuantity: count.nullish(),
						prepTime: text.nullish(),
						prepTimeSeconds: count.nullish(),
						description: text.nullish(),
						recipeCategory: z
							.array(
								z.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
								}),
							)
							.nullish(),
						tags: z
							.array(
								z.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
								}),
							)
							.nullish(),
						tools: z
							.array(
								z.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
								}),
							)
							.nullish(),
						dateAdded: text.nullish(),
						dateUpdated: text.nullish(),
						createdAt: text.nullish(),
						updatedAt: text.nullish(),
					})
					.nullish(),
				missingFoods: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							description: text.nullish(),
							aliases: z.array(map).nullish(),
							substitutions: open.nullish(),
							householdsWithIngredientFood: z.array(open).nullish(),
							recipeCount: count.nullish(),
							createdAt: text.nullish(),
							updatedAt: text.nullish(),
						}),
					)
					.nullish(),
				substitutedFoods: z.array(open).nullish(),
				missingTools: z.array(open).nullish(),
			}),
		),
	}),
	'recipes.get': z.looseObject({
		id: text,
		userId: text.nullish(),
		householdId: text.nullish(),
		name: text.nullish(),
		slug: text.nullish(),
		recipeServings: count.nullish(),
		recipeYieldQuantity: count.nullish(),
		prepTime: text.nullish(),
		prepTimeSeconds: count.nullish(),
		description: text.nullish(),
		recipeCategory: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		tags: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		tools: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		dateAdded: text.nullish(),
		dateUpdated: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		recipeIngredient: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					title: text.nullish(),
					substitutions: open.nullish(),
					referenceId: text.nullish(),
					referencedRecipe: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		recipeInstructions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					summary: text.nullish(),
					text: text.nullish(),
					ingredientReferences: z.array(open).nullish(),
					noteReferences: z.array(open).nullish(),
					durationSeconds: count.nullish(),
					title: text.nullish(),
				}),
			)
			.nullish(),
		nutrition: z
			.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
			.nullish(),
		settings: z
			.looseObject({
				public: flag.nullish(),
				showNutrition: flag.nullish(),
				showAssets: flag.nullish(),
				landscapeView: flag.nullish(),
				disableComments: flag.nullish(),
				locked: flag.nullish(),
			})
			.nullish(),
		assets: z
			.array(
				z.looseObject({
					name: text.nullish(),
					icon: text.nullish(),
					fileName: text.nullish(),
				}),
			)
			.nullish(),
		notes: z
			.array(
				z.looseObject({
					title: text.nullish(),
					text: text.nullish(),
					referenceId: text.nullish(),
				}),
			)
			.nullish(),
		comments: z.array(open).nullish(),
		image: text.nullish(),
	}),
	'recipes.update': z.looseObject({
		id: text,
		userId: text.nullish(),
		householdId: text.nullish(),
		name: text.nullish(),
		slug: text.nullish(),
		recipeServings: count.nullish(),
		recipeYieldQuantity: count.nullish(),
		prepTime: text.nullish(),
		description: text.nullish(),
		recipeCategory: z.array(open).nullish(),
		tags: z.array(open).nullish(),
		tools: z.array(open).nullish(),
		dateAdded: text.nullish(),
		dateUpdated: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		recipeIngredient: z.array(open).nullish(),
		recipeInstructions: z.array(open).nullish(),
		nutrition: z
			.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
			.nullish(),
		settings: z
			.looseObject({
				public: flag.nullish(),
				showNutrition: flag.nullish(),
				showAssets: flag.nullish(),
				landscapeView: flag.nullish(),
				disableComments: flag.nullish(),
				locked: flag.nullish(),
			})
			.nullish(),
		assets: z.array(open).nullish(),
		notes: z.array(open).nullish(),
		comments: z.array(open).nullish(),
	}),
	'recipes.setIngredients': z.looseObject({
		id: text,
		userId: text.nullish(),
		householdId: text.nullish(),
		name: text.nullish(),
		slug: text.nullish(),
		recipeServings: count.nullish(),
		recipeYieldQuantity: count.nullish(),
		prepTime: text.nullish(),
		prepTimeSeconds: count.nullish(),
		description: text.nullish(),
		recipeCategory: z.array(open).nullish(),
		tags: z.array(open).nullish(),
		tools: z.array(open).nullish(),
		dateAdded: text.nullish(),
		dateUpdated: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		recipeIngredient: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					title: text.nullish(),
					substitutions: open.nullish(),
					referenceId: text.nullish(),
					referencedRecipe: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		recipeInstructions: z.array(open).nullish(),
		nutrition: z
			.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
			.nullish(),
		settings: z
			.looseObject({
				public: flag.nullish(),
				showNutrition: flag.nullish(),
				showAssets: flag.nullish(),
				landscapeView: flag.nullish(),
				disableComments: flag.nullish(),
				locked: flag.nullish(),
			})
			.nullish(),
		assets: z.array(open).nullish(),
		notes: z.array(open).nullish(),
		comments: z.array(open).nullish(),
	}),
	'recipes.setInstructions': z.looseObject({
		id: text,
		userId: text.nullish(),
		householdId: text.nullish(),
		name: text.nullish(),
		slug: text.nullish(),
		recipeServings: count.nullish(),
		recipeYieldQuantity: count.nullish(),
		prepTime: text.nullish(),
		prepTimeSeconds: count.nullish(),
		description: text.nullish(),
		recipeCategory: z.array(open).nullish(),
		tags: z.array(open).nullish(),
		tools: z.array(open).nullish(),
		dateAdded: text.nullish(),
		dateUpdated: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		recipeIngredient: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					title: text.nullish(),
					substitutions: open.nullish(),
					referenceId: text.nullish(),
					referencedRecipe: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		recipeInstructions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					summary: text.nullish(),
					text: text.nullish(),
					ingredientReferences: z
						.array(z.looseObject({ referenceId: text.nullish() }))
						.nullish(),
					noteReferences: z.array(open).nullish(),
					durationSeconds: count.nullish(),
					title: text.nullish(),
				}),
			)
			.nullish(),
		nutrition: z
			.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
			.nullish(),
		settings: z
			.looseObject({
				public: flag.nullish(),
				showNutrition: flag.nullish(),
				showAssets: flag.nullish(),
				landscapeView: flag.nullish(),
				disableComments: flag.nullish(),
				locked: flag.nullish(),
			})
			.nullish(),
		assets: z.array(open).nullish(),
		notes: z.array(open).nullish(),
		comments: z.array(open).nullish(),
	}),
	'recipes.setNotes': z.looseObject({
		id: text,
		userId: text.nullish(),
		householdId: text.nullish(),
		name: text.nullish(),
		slug: text.nullish(),
		recipeServings: count.nullish(),
		recipeYieldQuantity: count.nullish(),
		prepTime: text.nullish(),
		prepTimeSeconds: count.nullish(),
		description: text.nullish(),
		recipeCategory: z.array(open).nullish(),
		tags: z.array(open).nullish(),
		tools: z.array(open).nullish(),
		dateAdded: text.nullish(),
		dateUpdated: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		recipeIngredient: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					title: text.nullish(),
					substitutions: open.nullish(),
					referenceId: text.nullish(),
					referencedRecipe: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		recipeInstructions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					summary: text.nullish(),
					text: text.nullish(),
					ingredientReferences: z
						.array(z.looseObject({ referenceId: text.nullish() }))
						.nullish(),
					noteReferences: z.array(open).nullish(),
					durationSeconds: count.nullish(),
					title: text.nullish(),
				}),
			)
			.nullish(),
		nutrition: z
			.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
			.nullish(),
		settings: z
			.looseObject({
				public: flag.nullish(),
				showNutrition: flag.nullish(),
				showAssets: flag.nullish(),
				landscapeView: flag.nullish(),
				disableComments: flag.nullish(),
				locked: flag.nullish(),
			})
			.nullish(),
		assets: z.array(open).nullish(),
		notes: z
			.array(
				z.looseObject({
					title: text.nullish(),
					text: text.nullish(),
					referenceId: text.nullish(),
				}),
			)
			.nullish(),
		comments: z.array(open).nullish(),
	}),
	'recipes.setOrganizers': z.looseObject({
		id: text,
		userId: text.nullish(),
		householdId: text.nullish(),
		name: text.nullish(),
		slug: text.nullish(),
		recipeServings: count.nullish(),
		recipeYieldQuantity: count.nullish(),
		prepTime: text.nullish(),
		prepTimeSeconds: count.nullish(),
		description: text.nullish(),
		recipeCategory: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		tags: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		tools: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		dateAdded: text.nullish(),
		dateUpdated: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		recipeIngredient: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					title: text.nullish(),
					substitutions: open.nullish(),
					referenceId: text.nullish(),
					referencedRecipe: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		recipeInstructions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					summary: text.nullish(),
					text: text.nullish(),
					ingredientReferences: z
						.array(z.looseObject({ referenceId: text.nullish() }))
						.nullish(),
					noteReferences: z.array(open).nullish(),
					durationSeconds: count.nullish(),
					title: text.nullish(),
				}),
			)
			.nullish(),
		nutrition: z
			.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
			.nullish(),
		settings: z
			.looseObject({
				public: flag.nullish(),
				showNutrition: flag.nullish(),
				showAssets: flag.nullish(),
				landscapeView: flag.nullish(),
				disableComments: flag.nullish(),
				locked: flag.nullish(),
			})
			.nullish(),
		assets: z.array(open).nullish(),
		notes: z
			.array(
				z.looseObject({
					title: text.nullish(),
					text: text.nullish(),
					referenceId: text.nullish(),
				}),
			)
			.nullish(),
		comments: z.array(open).nullish(),
	}),
	'recipes.setSettings': z.looseObject({
		id: text,
		userId: text.nullish(),
		householdId: text.nullish(),
		name: text.nullish(),
		slug: text.nullish(),
		recipeServings: count.nullish(),
		recipeYieldQuantity: count.nullish(),
		prepTime: text.nullish(),
		prepTimeSeconds: count.nullish(),
		description: text.nullish(),
		recipeCategory: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		tags: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		tools: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		dateAdded: text.nullish(),
		dateUpdated: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		recipeIngredient: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					title: text.nullish(),
					substitutions: open.nullish(),
					referenceId: text.nullish(),
					referencedRecipe: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		recipeInstructions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					summary: text.nullish(),
					text: text.nullish(),
					ingredientReferences: z.array(open).nullish(),
					noteReferences: z.array(open).nullish(),
					durationSeconds: count.nullish(),
					title: text.nullish(),
				}),
			)
			.nullish(),
		nutrition: z
			.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
			.nullish(),
		settings: z
			.looseObject({
				public: flag.nullish(),
				showNutrition: flag.nullish(),
				showAssets: flag.nullish(),
				landscapeView: flag.nullish(),
				disableComments: flag.nullish(),
				locked: flag.nullish(),
			})
			.nullish(),
		assets: z
			.array(
				z.looseObject({
					name: text.nullish(),
					icon: text.nullish(),
					fileName: text.nullish(),
				}),
			)
			.nullish(),
		notes: z
			.array(
				z.looseObject({
					title: text.nullish(),
					text: text.nullish(),
					referenceId: text.nullish(),
				}),
			)
			.nullish(),
		comments: z.array(open).nullish(),
		image: text.nullish(),
		rating: count.nullish(),
	}),
	'recipes.delete': z.null(),
	'recipes.duplicate': z.looseObject({
		id: text,
		userId: text.nullish(),
		householdId: text.nullish(),
		name: text.nullish(),
		slug: text.nullish(),
		recipeServings: count.nullish(),
		recipeYieldQuantity: count.nullish(),
		prepTime: text.nullish(),
		prepTimeSeconds: count.nullish(),
		description: text.nullish(),
		recipeCategory: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		tags: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		tools: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		dateAdded: text.nullish(),
		dateUpdated: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		recipeIngredient: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					title: text.nullish(),
					substitutions: open.nullish(),
					referenceId: text.nullish(),
					referencedRecipe: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		recipeInstructions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					summary: text.nullish(),
					text: text.nullish(),
					ingredientReferences: z
						.array(z.looseObject({ referenceId: text.nullish() }))
						.nullish(),
					noteReferences: z.array(open).nullish(),
					durationSeconds: count.nullish(),
					title: text.nullish(),
				}),
			)
			.nullish(),
		nutrition: z
			.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
			.nullish(),
		settings: z
			.looseObject({
				public: flag.nullish(),
				showNutrition: flag.nullish(),
				showAssets: flag.nullish(),
				landscapeView: flag.nullish(),
				disableComments: flag.nullish(),
				locked: flag.nullish(),
			})
			.nullish(),
		assets: z.array(open).nullish(),
		notes: z
			.array(
				z.looseObject({
					title: text.nullish(),
					text: text.nullish(),
					referenceId: text.nullish(),
				}),
			)
			.nullish(),
		comments: z.array(open).nullish(),
	}),
	'recipes.setLastMade': z.looseObject({
		id: text,
		userId: text.nullish(),
		householdId: text.nullish(),
		name: text.nullish(),
		slug: text.nullish(),
		recipeServings: count.nullish(),
		recipeYieldQuantity: count.nullish(),
		prepTime: text.nullish(),
		prepTimeSeconds: count.nullish(),
		description: text.nullish(),
		recipeCategory: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		tags: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		tools: z
			.array(
				z.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
				}),
			)
			.nullish(),
		dateAdded: text.nullish(),
		dateUpdated: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		recipeIngredient: z
			.array(
				z.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							labelId: text.nullish(),
						})
						.nullish(),
					note: text.nullish(),
					display: text.nullish(),
					title: text.nullish(),
					substitutions: open.nullish(),
					referenceId: text.nullish(),
					referencedRecipe: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						})
						.nullish(),
				}),
			)
			.nullish(),
		recipeInstructions: z
			.array(
				z.looseObject({
					id: text.nullish(),
					summary: text.nullish(),
					text: text.nullish(),
					ingredientReferences: z
						.array(z.looseObject({ referenceId: text.nullish() }))
						.nullish(),
					noteReferences: z.array(open).nullish(),
					durationSeconds: count.nullish(),
					title: text.nullish(),
				}),
			)
			.nullish(),
		nutrition: z
			.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
			.nullish(),
		settings: z
			.looseObject({
				public: flag.nullish(),
				showNutrition: flag.nullish(),
				showAssets: flag.nullish(),
				landscapeView: flag.nullish(),
				disableComments: flag.nullish(),
				locked: flag.nullish(),
			})
			.nullish(),
		assets: z.array(open).nullish(),
		notes: z
			.array(
				z.looseObject({
					title: text.nullish(),
					text: text.nullish(),
					referenceId: text.nullish(),
				}),
			)
			.nullish(),
		comments: z.array(open).nullish(),
	}),
	'recipes.setImageFromUrl': z.looseObject({ image: text }),
	'recipes.uploadImage': z.looseObject({ image: text }),
	'recipes.deleteImage': z.null(),
	'recipes.addAsset': z.looseObject({
		name: text.nullish(),
		icon: text.nullish(),
		fileName: text,
	}),
	'recipes.addAssetFromUrl': z.looseObject({
		name: text.nullish(),
		icon: text.nullish(),
		fileName: text,
	}),
	'comments.listForRecipe': z.array(
		z.looseObject({
			id: text.nullish(),
			recipeId: text.nullish(),
			text: text.nullish(),
			createdAt: text.nullish(),
			updatedAt: text.nullish(),
			userId: text.nullish(),
			user: z
				.looseObject({
					id: text.nullish(),
					username: text.nullish(),
					fullName: text.nullish(),
				})
				.nullish(),
		}),
	),
	'recipes.addTags': z.looseObject({
		changed: z.array(text),
		notChanged: z.array(open),
	}),
	'recipes.addCategories': z.looseObject({
		changed: z.array(text),
		notChanged: z.array(open),
	}),
	'recipes.deleteMany': z.null(),
	'timeline.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				recipeId: text.nullish(),
				userId: text.nullish(),
				subject: text.nullish(),
				eventType: text.nullish(),
				image: text.nullish(),
				timestamp: text.nullish(),
				id: text.nullish(),
				householdId: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				eventMessage: text.nullish(),
			}),
		),
	}),
	'timeline.create': z.looseObject({
		recipeId: text.nullish(),
		userId: text.nullish(),
		subject: text.nullish(),
		eventType: text.nullish(),
		eventMessage: text.nullish(),
		image: text.nullish(),
		timestamp: text.nullish(),
		id: text,
		householdId: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'timeline.get': z.looseObject({
		recipeId: text.nullish(),
		userId: text.nullish(),
		subject: text.nullish(),
		eventType: text.nullish(),
		eventMessage: text.nullish(),
		image: text.nullish(),
		timestamp: text.nullish(),
		id: text,
		householdId: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'timeline.update': z.looseObject({
		recipeId: text.nullish(),
		userId: text.nullish(),
		subject: text.nullish(),
		eventType: text.nullish(),
		eventMessage: text.nullish(),
		image: text.nullish(),
		timestamp: text.nullish(),
		id: text,
		householdId: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'timeline.delete': z.null(),
	'categories.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				recipeCount: count.nullish(),
			}),
		),
	}),
	'categories.create': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		recipeCount: count.nullish(),
	}),
	'categories.listUnused': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			slug: text.nullish(),
			recipeCount: count.nullish(),
		}),
	),
	'categories.merge': z.null(),
	'categories.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		recipeCount: count.nullish(),
	}),
	'categories.rename': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		recipeCount: count.nullish(),
	}),
	'categories.delete': z.null(),
	'tags.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				recipeCount: count.nullish(),
			}),
		),
	}),
	'tags.create': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		recipeCount: count.nullish(),
	}),
	'tags.listUnused': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			slug: text.nullish(),
			recipeCount: count.nullish(),
		}),
	),
	'tags.merge': z.null(),
	'tags.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		recipeCount: count.nullish(),
		recipes: z
			.array(
				z.looseObject({
					id: text.nullish(),
					userId: text.nullish(),
					householdId: text.nullish(),
					name: text.nullish(),
					slug: text.nullish(),
					recipeServings: count.nullish(),
					recipeYieldQuantity: count.nullish(),
					prepTime: text.nullish(),
					prepTimeSeconds: count.nullish(),
					description: text.nullish(),
					recipeCategory: z
						.array(
							z.looseObject({
								id: text.nullish(),
								name: text.nullish(),
								slug: text.nullish(),
							}),
						)
						.nullish(),
					tags: z
						.array(
							z.looseObject({
								id: text.nullish(),
								name: text.nullish(),
								slug: text.nullish(),
							}),
						)
						.nullish(),
					tools: z
						.array(
							z.looseObject({
								id: text.nullish(),
								name: text.nullish(),
								slug: text.nullish(),
							}),
						)
						.nullish(),
					rating: count.nullish(),
					dateAdded: text.nullish(),
					dateUpdated: text.nullish(),
					createdAt: text.nullish(),
					updatedAt: text.nullish(),
					image: text.nullish(),
					recipeYield: text.nullish(),
					totalTimeSeconds: count.nullish(),
					performTimeSeconds: count.nullish(),
					orgURL: text.nullish(),
				}),
			)
			.nullish(),
	}),
	'tags.rename': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		recipeCount: count.nullish(),
		recipes: z.array(open).nullish(),
	}),
	'tags.delete': z.null(),
	'tools.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				recipeCount: count.nullish(),
				householdsWithTool: z.array(text).nullish(),
			}),
		),
	}),
	'tools.create': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		recipeCount: count.nullish(),
		householdsWithTool: z.array(text).nullish(),
	}),
	'tools.listUnused': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			slug: text.nullish(),
			recipeCount: count.nullish(),
			householdsWithTool: z.array(text).nullish(),
		}),
	),
	'tools.merge': z.null(),
	'tools.get': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		recipeCount: count.nullish(),
		householdsWithTool: z.array(text).nullish(),
	}),
	'tools.update': z.looseObject({
		id: text,
		name: text.nullish(),
		slug: text.nullish(),
		recipeCount: count.nullish(),
		householdsWithTool: z.array(text).nullish(),
	}),
	'tools.delete': z.null(),
	'shareLinks.list': z.array(
		z.looseObject({
			recipeId: text.nullish(),
			expiresAt: text.nullish(),
			id: text.nullish(),
			createdAt: text.nullish(),
		}),
	),
	'shareLinks.create': z.looseObject({
		recipeId: text.nullish(),
		expiresAt: text.nullish(),
		id: text,
		createdAt: text.nullish(),
		recipe: z
			.looseObject({
				id: text.nullish(),
				userId: text.nullish(),
				householdId: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				recipeServings: count.nullish(),
				recipeYieldQuantity: count.nullish(),
				prepTime: text.nullish(),
				prepTimeSeconds: count.nullish(),
				description: text.nullish(),
				recipeCategory: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tags: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tools: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				rating: count.nullish(),
				dateAdded: text.nullish(),
				dateUpdated: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				recipeIngredient: z
					.array(
						z.looseObject({
							quantity: count.nullish(),
							unit: z
								.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									abbreviation: text.nullish(),
								})
								.nullish(),
							food: z
								.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									labelId: text.nullish(),
								})
								.nullish(),
							note: text.nullish(),
							display: text.nullish(),
							title: text.nullish(),
							substitutions: open.nullish(),
							referenceId: text.nullish(),
							referencedRecipe: z
								.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				recipeInstructions: z
					.array(
						z.looseObject({
							id: text.nullish(),
							summary: text.nullish(),
							text: text.nullish(),
							ingredientReferences: z.array(open).nullish(),
							noteReferences: z.array(open).nullish(),
							durationSeconds: count.nullish(),
							title: text.nullish(),
						}),
					)
					.nullish(),
				nutrition: z
					.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
					.nullish(),
				settings: z
					.looseObject({
						public: flag.nullish(),
						showNutrition: flag.nullish(),
						showAssets: flag.nullish(),
						landscapeView: flag.nullish(),
						disableComments: flag.nullish(),
						locked: flag.nullish(),
					})
					.nullish(),
				assets: z
					.array(
						z.looseObject({
							name: text.nullish(),
							icon: text.nullish(),
							fileName: text.nullish(),
						}),
					)
					.nullish(),
				notes: z
					.array(
						z.looseObject({
							title: text.nullish(),
							text: text.nullish(),
							referenceId: text.nullish(),
						}),
					)
					.nullish(),
				comments: z.array(open).nullish(),
				image: text.nullish(),
			})
			.nullish(),
	}),
	'shareLinks.get': z.looseObject({
		recipeId: text.nullish(),
		expiresAt: text.nullish(),
		id: text,
		createdAt: text.nullish(),
		recipe: z
			.looseObject({
				id: text.nullish(),
				userId: text.nullish(),
				householdId: text.nullish(),
				name: text.nullish(),
				slug: text.nullish(),
				recipeServings: count.nullish(),
				recipeYieldQuantity: count.nullish(),
				prepTime: text.nullish(),
				prepTimeSeconds: count.nullish(),
				description: text.nullish(),
				recipeCategory: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tags: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				tools: z
					.array(
						z.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							slug: text.nullish(),
						}),
					)
					.nullish(),
				rating: count.nullish(),
				dateAdded: text.nullish(),
				dateUpdated: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				recipeIngredient: z
					.array(
						z.looseObject({
							quantity: count.nullish(),
							unit: z
								.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									abbreviation: text.nullish(),
								})
								.nullish(),
							food: z
								.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									labelId: text.nullish(),
								})
								.nullish(),
							note: text.nullish(),
							display: text.nullish(),
							title: text.nullish(),
							substitutions: open.nullish(),
							referenceId: text.nullish(),
							referencedRecipe: z
								.looseObject({
									id: text.nullish(),
									name: text.nullish(),
									slug: text.nullish(),
								})
								.nullish(),
						}),
					)
					.nullish(),
				recipeInstructions: z
					.array(
						z.looseObject({
							id: text.nullish(),
							summary: text.nullish(),
							text: text.nullish(),
							ingredientReferences: z.array(open).nullish(),
							noteReferences: z.array(open).nullish(),
							durationSeconds: count.nullish(),
							title: text.nullish(),
						}),
					)
					.nullish(),
				nutrition: z
					.looseObject({ calories: text.nullish(), fatContent: text.nullish() })
					.nullish(),
				settings: z
					.looseObject({
						public: flag.nullish(),
						showNutrition: flag.nullish(),
						showAssets: flag.nullish(),
						landscapeView: flag.nullish(),
						disableComments: flag.nullish(),
						locked: flag.nullish(),
					})
					.nullish(),
				assets: z
					.array(
						z.looseObject({
							name: text.nullish(),
							icon: text.nullish(),
							fileName: text.nullish(),
						}),
					)
					.nullish(),
				notes: z
					.array(
						z.looseObject({
							title: text.nullish(),
							text: text.nullish(),
							referenceId: text.nullish(),
						}),
					)
					.nullish(),
				comments: z.array(open).nullish(),
			})
			.nullish(),
	}),
	'shareLinks.delete': z.null(),
	'comments.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				recipeId: text.nullish(),
				text: text.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				userId: text.nullish(),
				user: z
					.looseObject({
						id: text.nullish(),
						username: text.nullish(),
						fullName: text.nullish(),
					})
					.nullish(),
			}),
		),
	}),
	'comments.create': z.looseObject({
		id: text,
		recipeId: text.nullish(),
		text: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		userId: text.nullish(),
		user: z
			.looseObject({
				id: text.nullish(),
				username: text.nullish(),
				fullName: text.nullish(),
			})
			.nullish(),
	}),
	'comments.get': z.looseObject({
		id: text,
		recipeId: text.nullish(),
		text: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		userId: text.nullish(),
		user: z
			.looseObject({
				id: text.nullish(),
				username: text.nullish(),
				fullName: text.nullish(),
			})
			.nullish(),
	}),
	'comments.update': z.looseObject({
		id: text,
		recipeId: text.nullish(),
		text: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
		userId: text.nullish(),
		user: z
			.looseObject({
				id: text.nullish(),
				username: text.nullish(),
				fullName: text.nullish(),
			})
			.nullish(),
	}),
	'comments.delete': z.null(),
	'ingredients.parse': z.array(
		z.looseObject({
			input: text.nullish(),
			confidence: z
				.looseObject({
					average: count.nullish(),
					comment: count.nullish(),
					unit: count.nullish(),
					quantity: count.nullish(),
					food: count.nullish(),
				})
				.nullish(),
			ingredient: z
				.looseObject({
					quantity: count.nullish(),
					unit: z
						.looseObject({
							id: text.nullish(),
							name: text.nullish(),
							abbreviation: text.nullish(),
						})
						.nullish(),
					food: z.looseObject({ name: text.nullish() }).nullish(),
					note: text.nullish(),
					display: text.nullish(),
					originalText: text.nullish(),
					substitutions: open.nullish(),
					referenceId: text.nullish(),
				})
				.nullish(),
		}),
	),
	'foods.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				pluralName: text.nullish(),
				description: text.nullish(),
				labelId: text.nullish(),
				aliases: z.array(z.looseObject({ name: text.nullish() })).nullish(),
				substitutions: open.nullish(),
				householdsWithIngredientFood: z.array(open).nullish(),
				label: z
					.looseObject({
						id: text.nullish(),
						name: text.nullish(),
						color: text.nullish(),
					})
					.nullish(),
				recipeCount: count.nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
			}),
		),
	}),
	'foods.create': z.looseObject({
		id: text,
		name: text.nullish(),
		pluralName: text.nullish(),
		description: text.nullish(),
		labelId: text.nullish(),
		aliases: z.array(z.looseObject({ name: text.nullish() })).nullish(),
		substitutions: open.nullish(),
		householdsWithIngredientFood: z.array(open).nullish(),
		label: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				color: text.nullish(),
			})
			.nullish(),
		recipeCount: count.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'foods.listUnused': z.array(
		z.looseObject({
			id: text.nullish(),
			name: text.nullish(),
			description: text.nullish(),
			aliases: z.array(z.looseObject({ name: text.nullish() })).nullish(),
			substitutions: open.nullish(),
			householdsWithIngredientFood: z.array(open).nullish(),
			recipeCount: count.nullish(),
			createdAt: text.nullish(),
			updatedAt: text.nullish(),
			pluralName: text.nullish(),
			labelId: text.nullish(),
			label: z
				.looseObject({
					id: text.nullish(),
					name: text.nullish(),
					color: text.nullish(),
				})
				.nullish(),
		}),
	),
	'foods.merge': z.null(),
	'foods.get': z.looseObject({
		id: text,
		name: text.nullish(),
		pluralName: text.nullish(),
		description: text.nullish(),
		labelId: text.nullish(),
		aliases: z.array(z.looseObject({ name: text.nullish() })).nullish(),
		substitutions: open.nullish(),
		householdsWithIngredientFood: z.array(open).nullish(),
		label: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				color: text.nullish(),
			})
			.nullish(),
		recipeCount: count.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'foods.update': z.looseObject({
		id: text,
		name: text.nullish(),
		pluralName: text.nullish(),
		description: text.nullish(),
		labelId: text.nullish(),
		aliases: z.array(z.looseObject({ name: text.nullish() })).nullish(),
		substitutions: open.nullish(),
		householdsWithIngredientFood: z.array(open).nullish(),
		label: z
			.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				color: text.nullish(),
			})
			.nullish(),
		recipeCount: count.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'foods.delete': z.null(),
	'units.list': z.looseObject({
		page: count.nullish(),
		per_page: count.nullish(),
		total: count.nullish(),
		total_pages: count.nullish(),
		items: z.array(
			z.looseObject({
				id: text.nullish(),
				name: text.nullish(),
				description: text.nullish(),
				fraction: flag.nullish(),
				abbreviation: text.nullish(),
				pluralAbbreviation: text.nullish(),
				useAbbreviation: flag.nullish(),
				aliases: z.array(z.looseObject({ name: text.nullish() })).nullish(),
				createdAt: text.nullish(),
				updatedAt: text.nullish(),
				standardQuantity: count.nullish(),
				standardUnit: text.nullish(),
			}),
		),
	}),
	'units.create': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		fraction: flag.nullish(),
		abbreviation: text.nullish(),
		pluralAbbreviation: text.nullish(),
		useAbbreviation: flag.nullish(),
		aliases: z.array(z.looseObject({ name: text.nullish() })).nullish(),
		standardQuantity: count.nullish(),
		standardUnit: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'units.merge': z.null(),
	'units.get': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		fraction: flag.nullish(),
		abbreviation: text.nullish(),
		pluralAbbreviation: text.nullish(),
		useAbbreviation: flag.nullish(),
		aliases: z.array(z.looseObject({ name: text.nullish() })).nullish(),
		standardQuantity: count.nullish(),
		standardUnit: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'units.update': z.looseObject({
		id: text,
		name: text.nullish(),
		description: text.nullish(),
		fraction: flag.nullish(),
		abbreviation: text.nullish(),
		pluralAbbreviation: text.nullish(),
		useAbbreviation: flag.nullish(),
		aliases: z.array(z.looseObject({ name: text.nullish() })).nullish(),
		standardQuantity: count.nullish(),
		standardUnit: text.nullish(),
		createdAt: text.nullish(),
		updatedAt: text.nullish(),
	}),
	'units.delete': z.null(),
	'recipes.getImage': FileOutputSchema,
	'recipes.getAsset': FileOutputSchema,
};
