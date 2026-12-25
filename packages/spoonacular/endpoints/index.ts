import { z } from 'zod';
import { operation } from './operation';
import {
	ComparableProducts,
	Conversion,
	Cuisine,
	DishPairing,
	EquipmentList,
	FoodsInText,
	GlycemicLoad,
	ImageAnalysis,
	Ingredient,
	IngredientList,
	IngredientName,
	IngredientPage,
	InstructionSet,
	MealPlan,
	MenuItem,
	MenuItemPage,
	NameHit,
	NutrientMatch,
	Nutrition,
	NutritionGuess,
	ParsedIngredient,
	ParsedIngredientNutritionWeightPerServing,
	PriceBreakdown,
	Product,
	ProductClass,
	ProductPage,
	ProductsForIngredient,
	QueryParts,
	QuickAnswer,
	RandomRecipes,
	RandomText,
	Recipe,
	RecipeCard,
	RecipeMatch,
	RecipePage,
	RecipeSummary,
	SimilarRecipe,
	Substitutes,
	Suggestions,
	Taste,
	UpcProduct,
	VideoPage,
	WineBottles,
	WinePairing,
	WineText,
} from './schemas';

const id = z.number().int().positive();
const words = z.string().trim().min(1).max(5000);
/** One item a value. The API joins them with commas. */
const list = z
	.string()
	.trim()
	.min(1)
	.regex(/^[^,]+$/, 'give one item for each value, without commas')
	.array()
	.min(1)
	.max(100)
	.transform((items) => items.join());
const lines = z
	.string()
	.trim()
	.min(1)
	.max(500)
	.regex(/^[^\n]+$/, 'give one ingredient for each value')
	.array()
	.min(1)
	.max(100);
const bound = z.number().min(0).optional();
const nutrients = z.partialRecord(
	z.enum([
		'Carbs',
		'Protein',
		'Calories',
		'Fat',
		'Alcohol',
		'Caffeine',
		'Copper',
		'Calcium',
		'Choline',
		'Cholesterol',
		'Fluoride',
		'SaturatedFat',
		'VitaminA',
		'VitaminC',
		'VitaminD',
		'VitaminE',
		'VitaminK',
		'VitaminB1',
		'VitaminB2',
		'VitaminB5',
		'VitaminB3',
		'VitaminB6',
		'VitaminB12',
		'Fiber',
		'Folate',
		'FolicAcid',
		'Iodine',
		'Iron',
		'Magnesium',
		'Manganese',
		'Phosphorus',
		'Potassium',
		'Selenium',
		'Sodium',
		'Sugar',
		'Zinc',
	]),
	z.strictObject({ min: bound, max: bound }),
);
/** { Fat: { max: 25 } } becomes maxFat=25. */
const limits = (
	given: z.output<typeof nutrients> = {},
): Record<string, number | undefined> =>
	Object.fromEntries(
		Object.entries(given).flatMap(([name, { min, max }]) => [
			[`min${name}`, min],
			[`max${name}`, max],
		]),
	);

const operations = {
	'recipes.search': operation(
		'Search recipes by words, ingredients, cuisine, diet, allergies, time and nutrients.',
		z.strictObject({
			text: words.optional().describe('What to look for, such as pasta.'),
			cuisines: list
				.optional()
				.describe('One of these cuisines, such as italian or thai.'),
			without_cuisines: list.optional().describe('None of these cuisines.'),
			diet: z
				.enum([
					'gluten free',
					'ketogenic',
					'vegetarian',
					'lacto-vegetarian',
					'ovo-vegetarian',
					'vegan',
					'pescetarian',
					'paleo',
					'primal',
					'low fodmap',
					'whole30',
				])
				.optional()
				.describe('Diet that the recipes have to suit.'),
			intolerances: list
				.optional()
				.describe(
					'Allergies to avoid: dairy, egg, gluten, grain, peanut, seafood, sesame, shellfish, soy, sulfite, tree nut or wheat.',
				),
			with_ingredients: list.optional().describe('Ingredients to use.'),
			without_ingredients: list
				.optional()
				.describe('Ingredients to leave out.'),
			equipment: list
				.optional()
				.describe('One of these tools, such as blender.'),
			meal_type: words
				.optional()
				.describe(
					'Kind of dish, such as main course, dessert, breakfast or soup.',
				),
			max_minutes: z
				.number()
				.int()
				.min(1)
				.optional()
				.describe('Ready in this many minutes at most.'),
			nutrients: nutrients
				.optional()
				.describe(
					'Limits for nutrients per serving, such as {"Protein": {"min": 20}, "Calories": {"max": 500}}. Calories are in kcal, the rest in grams, milligrams or micrograms as on a label.',
				),
			with_instructions: z
				.boolean()
				.optional()
				.describe('Only recipes with instructions.'),
			add_information: z
				.boolean()
				.optional()
				.describe(
					'Add time, servings, diets, source and more to each recipe. Costs more points.',
				),
			add_nutrition: z
				.boolean()
				.optional()
				.describe('Add nutrition to each recipe. Costs more points.'),
			add_ingredients: z
				.boolean()
				.optional()
				.describe('Add which ingredients are used and which are missing.'),
			open_license: z
				.boolean()
				.optional()
				.describe(
					'Only recipes with a license that allows showing them with attribution.',
				),
			sort: z
				.enum([
					'popularity',
					'healthiness',
					'price',
					'time',
					'random',
					'max-used-ingredients',
					'min-missing-ingredients',
					'calories',
					'protein',
					'total-fat',
					'carbs',
					'sugar',
				])
				.optional()
				.describe('What to sort by. Left out, the best matches come first.'),
			direction: z
				.enum(['asc', 'desc'])
				.optional()
				.describe('Order of the sort.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(900)
				.optional()
				.describe('Results to skip, for the next page, up to 900.'),
		}),
		RecipePage,
		(a) => ({
			path: '/recipes/complexSearch',
			query: {
				query: a.text,
				cuisine: a.cuisines,
				excludeCuisine: a.without_cuisines,
				diet: a.diet,
				intolerances: a.intolerances,
				includeIngredients: a.with_ingredients,
				excludeIngredients: a.without_ingredients,
				equipment: a.equipment,
				type: a.meal_type,
				maxReadyTime: a.max_minutes,
				instructionsRequired: a.with_instructions,
				addRecipeInformation: a.add_information,
				addRecipeNutrition: a.add_nutrition,
				fillIngredients: a.add_ingredients,
				limitLicense: a.open_license,
				sort: a.sort,
				sortDirection: a.direction,
				number: a.limit,
				offset: a.offset,
				...limits(a.nutrients),
			},
		}),
	),
	'recipes.findByIngredients': operation(
		'Find recipes that use what is in the fridge.',
		z.strictObject({
			ingredients: list.describe('Ingredients at hand.'),
			prefer: z
				.enum(['use more', 'miss less'])
				.transform((goal) => (goal === 'use more' ? 1 : 2))
				.optional()
				.describe(
					'Use as many of them as possible, or need as few others as possible.',
				),
			ignore_pantry: z
				.boolean()
				.optional()
				.describe(
					'Leave out things that most kitchens have, such as water, salt and flour.',
				),
			open_license: z
				.boolean()
				.optional()
				.describe(
					'Only recipes with a license that allows showing them with attribution.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
		}),
		RecipeMatch.array(),
		(a) => ({
			path: '/recipes/findByIngredients',
			query: {
				ingredients: a.ingredients,
				ranking: a.prefer,
				ignorePantry: a.ignore_pantry,
				limitLicense: a.open_license,
				number: a.limit,
			},
		}),
	),
	'recipes.findByNutrients': operation(
		'Find recipes within limits for nutrients.',
		z.strictObject({
			nutrients: nutrients.describe(
				'Limits per serving, such as {"Protein": {"min": 20}, "Calories": {"max": 500}}.',
			),
			open_license: z
				.boolean()
				.optional()
				.describe(
					'Only recipes with a license that allows showing them with attribution.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(900)
				.optional()
				.describe('Results to skip, for the next page, up to 900.'),
		}),
		NutrientMatch.array(),
		(a) => ({
			path: '/recipes/findByNutrients',
			query: {
				limitLicense: a.open_license,
				number: a.limit,
				offset: a.offset,
				...limits(a.nutrients),
			},
		}),
	),
	'recipes.get': operation(
		'Read one recipe: ingredients, instructions, time, servings, diets, price and source.',
		z.strictObject({
			recipe_id: id.describe('ID of the recipe, from recipes.search.'),
			include_nutrition: z
				.boolean()
				.optional()
				.describe('Add the nutrition per serving.'),
		}),
		Recipe,
		(a) => ({
			path: `/recipes/${a.recipe_id}/information`,
			query: { includeNutrition: a.include_nutrition },
		}),
	),
	'recipes.getMany': operation(
		'Read several recipes at once.',
		z.strictObject({
			recipe_ids: id
				.array()
				.min(1)
				.max(100)
				.transform((ids) => ids.join())
				.describe('IDs of the recipes.'),
			include_nutrition: z
				.boolean()
				.optional()
				.describe('Add the nutrition per serving.'),
		}),
		Recipe.array(),
		(a) => ({
			path: '/recipes/informationBulk',
			query: { ids: a.recipe_ids, includeNutrition: a.include_nutrition },
		}),
	),
	'recipes.listSimilar': operation(
		'List recipes similar to one.',
		z.strictObject({
			recipe_id: id.describe('ID of the recipe, from recipes.search.'),
			open_license: z
				.boolean()
				.optional()
				.describe(
					'Only recipes with a license that allows showing them with attribution.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
		}),
		SimilarRecipe.array(),
		(a) => ({
			path: `/recipes/${a.recipe_id}/similar`,
			query: { limitLicense: a.open_license, number: a.limit },
		}),
	),
	'recipes.listRandom': operation(
		'List random recipes, with all details.',
		z.strictObject({
			tags: list
				.optional()
				.describe(
					'Diets, meal types, cuisines or intolerances that all of them have to match.',
				),
			open_license: z
				.boolean()
				.optional()
				.describe(
					'Only recipes with a license that allows showing them with attribution.',
				),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
		}),
		RandomRecipes,
		(a) => ({
			path: '/recipes/random',
			query: { tags: a.tags, limitLicense: a.open_license, number: a.limit },
		}),
	),
	'recipes.suggestNames': operation(
		'Complete the first letters of the name of a recipe.',
		z.strictObject({
			text: words.describe('First letters.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
		}),
		NameHit.array(),
		(a) => ({
			path: '/recipes/autocomplete',
			query: { query: a.text, number: a.limit },
		}),
	),
	'recipes.getIngredients': operation(
		'List the ingredients of a recipe with metric and US amounts.',
		z.strictObject({
			recipe_id: id.describe('ID of the recipe, from recipes.search.'),
		}),
		IngredientList,
		(a) => ({ path: `/recipes/${a.recipe_id}/ingredientWidget.json` }),
	),
	'recipes.getEquipment': operation(
		'List the tools that a recipe needs.',
		z.strictObject({
			recipe_id: id.describe('ID of the recipe, from recipes.search.'),
		}),
		EquipmentList,
		(a) => ({ path: `/recipes/${a.recipe_id}/equipmentWidget.json` }),
	),
	'recipes.getPriceBreakdown': operation(
		'Read what each ingredient of a recipe costs, in US cents.',
		z.strictObject({
			recipe_id: id.describe('ID of the recipe, from recipes.search.'),
		}),
		PriceBreakdown,
		(a) => ({ path: `/recipes/${a.recipe_id}/priceBreakdownWidget.json` }),
	),
	'recipes.getNutrition': operation(
		'Read the nutrition of a recipe: calories, fat, carbohydrates, protein and more.',
		z.strictObject({
			recipe_id: id.describe('ID of the recipe, from recipes.search.'),
		}),
		Nutrition,
		(a) => ({ path: `/recipes/${a.recipe_id}/nutritionWidget.json` }),
	),
	'recipes.getTaste': operation(
		'Read the taste of a recipe: sweet, salty, sour, bitter, savoury, fatty and spicy.',
		z.strictObject({
			recipe_id: id.describe('ID of the recipe, from recipes.search.'),
		}),
		Taste,
		(a) => ({ path: `/recipes/${a.recipe_id}/tasteWidget.json` }),
	),
	'recipes.getInstructions': operation(
		'Read the instructions of a recipe step by step, with the ingredients and tools of each step.',
		z.strictObject({
			recipe_id: id.describe('ID of the recipe, from recipes.search.'),
			split_steps: z
				.boolean()
				.optional()
				.describe('Break long steps into smaller ones.'),
		}),
		InstructionSet,
		(a) => ({
			path: `/recipes/${a.recipe_id}/analyzedInstructions`,
			query: { stepBreakdown: a.split_steps },
		}),
	),
	'recipes.getSummary': operation(
		'Read a short text about a recipe, as HTML.',
		z.strictObject({
			recipe_id: id.describe('ID of the recipe, from recipes.search.'),
		}),
		RecipeSummary,
		(a) => ({ path: `/recipes/${a.recipe_id}/summary` }),
	),
	'recipes.getCard': operation(
		'Make a picture card of a recipe and get its address.',
		z.strictObject({
			recipe_id: id.describe('ID of the recipe, from recipes.search.'),
		}),
		RecipeCard,
		(a) => ({ path: `/recipes/${a.recipe_id}/card` }),
	),
	'recipes.extract': operation(
		'Read a recipe from a web page: title, ingredients, instructions and picture.',
		z.strictObject({
			page_url: z
				.url({ protocol: /^https?$/ })
				.describe('Address of the page with the recipe.'),
			analyze: z
				.boolean()
				.optional()
				.describe('Also work out the cuisine, diets, price and more.'),
			include_nutrition: z
				.boolean()
				.optional()
				.describe('Add the nutrition per serving.'),
		}),
		Recipe,
		(a) => ({
			path: '/recipes/extract',
			query: {
				url: a.page_url,
				analyze: a.analyze,
				includeNutrition: a.include_nutrition,
			},
		}),
	),
	'recipes.analyze': operation(
		'Work out the cuisine, diets, price and more of your own recipe.',
		z.strictObject({
			title: words.describe('Name of the recipe.'),
			servings: z.number().int().min(1).describe('For how many people.'),
			ingredients: lines.describe(
				'Ingredients with amounts, such as 200 g flour.',
			),
			instructions: words.describe('How to make it.'),
			include_nutrition: z
				.boolean()
				.optional()
				.describe('Add the nutrition per serving.'),
			language: z
				.enum(['en', 'de'])
				.optional()
				.describe('Language of the text. The default is English.'),
		}),
		Recipe,
		({ include_nutrition: includeNutrition, language, ...body }) => ({
			path: '/recipes/analyze',
			query: { includeNutrition, language },
			body,
		}),
	),
	'recipes.analyzeInstructions': operation(
		'Break instructions into steps, with the ingredients and tools of each step.',
		z.strictObject({
			instructions: words.describe('Instructions as plain text.'),
		}),
		InstructionSet,
		(form) => ({ path: '/recipes/analyzeInstructions', form }),
	),
	'recipes.classifyCuisine': operation(
		'Tell which cuisine a recipe belongs to.',
		z.strictObject({
			title: words.describe('Name of the recipe.'),
			ingredients: lines.describe(
				'Ingredients with amounts, such as 200 g flour.',
			),
		}),
		Cuisine,
		({ title, ingredients }) => ({
			path: '/recipes/cuisine',
			form: { title, ingredientList: ingredients.join('\n') },
		}),
	),
	'recipes.parseIngredients': operation(
		'Turn lines such as "2 cups of flour" into ingredient, amount, unit, price and nutrition.',
		z.strictObject({
			ingredients: lines.describe(
				'Ingredients with amounts, such as 200 g flour.',
			),
			servings: z
				.number()
				.int()
				.min(1)
				.default(1)
				.describe('For how many people. The default is 1.'),
			include_nutrition: z.boolean().optional().describe('Add the nutrition.'),
			language: z
				.enum(['en', 'de'])
				.optional()
				.describe('Language of the text. The default is English.'),
		}),
		ParsedIngredient.array(),
		({ ingredients, servings, include_nutrition, language }) => ({
			path: '/recipes/parseIngredients',
			query: { language },
			form: {
				ingredientList: ingredients.join('\n'),
				servings: String(servings),
				includeNutrition:
					include_nutrition === undefined
						? undefined
						: String(include_nutrition),
			},
		}),
	),
	'recipes.understandQuery': operation(
		'Take a recipe search such as "salmon with fennel" apart into dishes, ingredients, cuisines and diets.',
		z.strictObject({ text: words.describe('The search.') }),
		QueryParts,
		(a) => ({ path: '/recipes/queries/analyze', query: { q: a.text } }),
	),
	'recipes.guessNutrition': operation(
		'Estimate the nutrition of a dish from its name.',
		z.strictObject({ title: words.describe('Name of the dish.') }),
		NutritionGuess,
		(a) => ({ path: '/recipes/guessNutrition', query: { title: a.title } }),
	),
	'ingredients.search': operation(
		'Search ingredients, such as apples or cheddar.',
		z.strictObject({
			text: words.describe('What to look for.'),
			intolerances: list
				.optional()
				.describe('Allergies to avoid, such as egg.'),
			add_details: z
				.boolean()
				.optional()
				.describe('Add the aisle and possible units.'),
			add_children: z
				.boolean()
				.optional()
				.describe('Also show more exact kinds of what was found.'),
			language: z
				.enum(['en', 'de'])
				.optional()
				.describe('Language of the text. The default is English.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(900)
				.optional()
				.describe('Results to skip, for the next page, up to 900.'),
		}),
		IngredientPage,
		(a) => ({
			path: '/food/ingredients/search',
			query: {
				query: a.text,
				intolerances: a.intolerances,
				metaInformation: a.add_details,
				addChildren: a.add_children,
				language: a.language,
				number: a.limit,
				offset: a.offset,
			},
		}),
	),
	'ingredients.suggestNames': operation(
		'Complete the first letters of the name of an ingredient.',
		z.strictObject({
			text: words.describe('First letters.'),
			add_details: z
				.boolean()
				.optional()
				.describe('Add the ID, aisle and possible units.'),
			language: z
				.enum(['en', 'de'])
				.optional()
				.describe('Language of the text. The default is English.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
		}),
		IngredientName.array(),
		(a) => ({
			path: '/food/ingredients/autocomplete',
			query: {
				query: a.text,
				metaInformation: a.add_details,
				language: a.language,
				number: a.limit,
			},
		}),
	),
	'ingredients.get': operation(
		'Read one ingredient: price, aisle, possible units and nutrition for an amount.',
		z.strictObject({
			ingredient_id: id.describe(
				'ID of the ingredient, from ingredients.search.',
			),
			amount: z
				.number()
				.positive()
				.optional()
				.describe('Amount to work out price and nutrition for.'),
			unit: words.optional().describe('Unit of the amount, such as grams.'),
		}),
		Ingredient,
		(a) => ({
			path: `/food/ingredients/${a.ingredient_id}/information`,
			query: { amount: a.amount, unit: a.unit },
		}),
	),
	'ingredients.computeAmount': operation(
		'Work out how much of an ingredient has a given amount of a nutrient.',
		z.strictObject({
			ingredient_id: id.describe(
				'ID of the ingredient, from ingredients.search.',
			),
			nutrient: words.describe('Nutrient, such as protein.'),
			target: z
				.number()
				.positive()
				.describe('Amount of the nutrient to reach.'),
			unit: words.optional().describe('Unit of the answer, such as oz.'),
		}),
		ParsedIngredientNutritionWeightPerServing,
		(a) => ({
			path: `/food/ingredients/${a.ingredient_id}/amount`,
			query: { nutrient: a.nutrient, target: a.target, unit: a.unit },
		}),
	),
	'ingredients.listSubstitutes': operation(
		'List what can stand in for an ingredient, by name.',
		z.strictObject({
			name: words.describe('Name of the ingredient, such as butter.'),
		}),
		Substitutes,
		(a) => ({
			path: '/food/ingredients/substitutes',
			query: { ingredientName: a.name },
		}),
	),
	'ingredients.convertAmount': operation(
		'Convert an amount of an ingredient, such as 2.5 cups of flour to grams.',
		z.strictObject({
			name: words.describe('Name of the ingredient.'),
			amount: z.number().positive().describe('Amount to convert.'),
			from: words.describe('Its unit, such as cups.'),
			to: words.describe('Unit to convert to, such as grams.'),
		}),
		Conversion,
		(a) => ({
			path: '/recipes/convert',
			query: {
				ingredientName: a.name,
				sourceAmount: a.amount,
				sourceUnit: a.from,
				targetUnit: a.to,
			},
		}),
	),
	'ingredients.computeGlycemicLoad': operation(
		'Work out the glycemic index and load of ingredients.',
		z.strictObject({
			ingredients: lines.describe(
				'Ingredients with amounts, such as 200 g flour.',
			),
			language: z
				.enum(['en', 'de'])
				.optional()
				.describe('Language of the text. The default is English.'),
		}),
		GlycemicLoad,
		({ language, ingredients }) => ({
			path: '/food/ingredients/glycemicLoad',
			query: { language },
			body: { ingredients },
		}),
	),
	'products.search': operation(
		'Search packaged groceries sold in the United States.',
		z.strictObject({
			text: words.describe('What to look for.'),
			nutrients: nutrients
				.optional()
				.describe(
					'Limits for nutrients per serving, such as {"Protein": {"min": 20}, "Calories": {"max": 500}}. Calories are in kcal, the rest in grams, milligrams or micrograms as on a label.',
				),
			add_details: z
				.boolean()
				.optional()
				.describe('Add more about each product.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(900)
				.optional()
				.describe('Results to skip, for the next page, up to 900.'),
		}),
		ProductPage,
		(a) => ({
			path: '/food/products/search',
			query: {
				query: a.text,
				addProductInformation: a.add_details,
				number: a.limit,
				offset: a.offset,
				...limits(a.nutrients),
			},
		}),
	),
	'products.get': operation(
		'Read one grocery product: ingredients, nutrition, price and badges such as gluten free.',
		z.strictObject({
			product_id: id.describe('ID of the product, from products.search.'),
		}),
		Product,
		(a) => ({ path: `/food/products/${a.product_id}` }),
	),
	'products.getByUpc': operation(
		'Read a grocery product by the number under its bar code.',
		z.strictObject({
			upc: z
				.string()
				.trim()
				.regex(/^\d{8,14}$/, 'use the 8 to 14 digits under the bar code')
				.describe('Number under the bar code.'),
		}),
		UpcProduct,
		(a) => ({ path: `/food/products/upc/${a.upc}` }),
	),
	'products.listComparable': operation(
		'List products that are like one but healthier, cheaper or better in another way.',
		z.strictObject({
			upc: z
				.string()
				.trim()
				.regex(/^\d{8,14}$/, 'use the 8 to 14 digits under the bar code')
				.describe('Number under the bar code.'),
		}),
		ComparableProducts,
		(a) => ({ path: `/food/products/upc/${a.upc}/comparable` }),
	),
	'products.suggestNames': operation(
		'Complete the first letters of the name of a grocery product.',
		z.strictObject({
			text: words.describe('First letters.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
		}),
		Suggestions,
		(a) => ({
			path: '/food/products/suggest',
			query: { query: a.text, number: a.limit },
		}),
	),
	'products.classify': operation(
		'Match a product title to a category.',
		z.strictObject({
			title: words.describe('Title of the product.'),
			upc: z.string().trim().default('').describe('Number under its bar code.'),
			plu_code: z
				.string()
				.trim()
				.default('')
				.describe('PLU code of loose produce.'),
		}),
		ProductClass,
		(body) => ({ path: '/food/products/classify', body }),
	),
	'products.findForIngredients': operation(
		'Find groceries to buy for the ingredients of a recipe.',
		z.strictObject({
			ingredients: lines.describe(
				'Ingredients with amounts, such as 200 g flour.',
			),
			servings: z.number().int().min(1).describe('For how many people.'),
		}),
		ProductsForIngredient.array(),
		(body) => ({ path: '/food/ingredients/map', body }),
	),
	'menuItems.search': operation(
		'Search dishes of US restaurant chains.',
		z.strictObject({
			text: words.describe('What to look for.'),
			nutrients: nutrients
				.optional()
				.describe(
					'Limits for nutrients per serving, such as {"Protein": {"min": 20}, "Calories": {"max": 500}}. Calories are in kcal, the rest in grams, milligrams or micrograms as on a label.',
				),
			add_details: z.boolean().optional().describe('Add more about each dish.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(900)
				.optional()
				.describe('Results to skip, for the next page, up to 900.'),
		}),
		MenuItemPage,
		(a) => ({
			path: '/food/menuItems/search',
			query: {
				query: a.text,
				addMenuItemInformation: a.add_details,
				number: a.limit,
				offset: a.offset,
				...limits(a.nutrients),
			},
		}),
	),
	'menuItems.get': operation(
		'Read one dish of a restaurant chain, with its nutrition.',
		z.strictObject({
			menu_item_id: id.describe('ID of the menu item, from menuItems.search.'),
		}),
		MenuItem,
		(a) => ({ path: `/food/menuItems/${a.menu_item_id}` }),
	),
	'menuItems.suggestNames': operation(
		'Complete the first letters of the name of a dish.',
		z.strictObject({
			text: words.describe('First letters.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
		}),
		Suggestions,
		(a) => ({
			path: '/food/menuItems/suggest',
			query: { query: a.text, number: a.limit },
		}),
	),
	'mealPlans.generate': operation(
		'Make a meal plan of three meals a day, for a day or a week. It is not saved.',
		z.strictObject({
			time_frame: z
				.enum(['day', 'week'])
				.default('day')
				.describe('One day or a week. The default is a day.'),
			calories: z.number().int().min(1).optional().describe('Calories a day.'),
			diet: z
				.enum([
					'gluten free',
					'ketogenic',
					'vegetarian',
					'lacto-vegetarian',
					'ovo-vegetarian',
					'vegan',
					'pescetarian',
					'paleo',
					'primal',
					'low fodmap',
					'whole30',
				])
				.optional()
				.describe('Diet to keep to.'),
			without: list
				.optional()
				.describe('Allergies or ingredients to leave out.'),
		}),
		MealPlan,
		(a) => ({
			path: '/mealplanner/generate',
			query: {
				timeFrame: a.time_frame,
				targetCalories: a.calories,
				diet: a.diet,
				exclude: a.without,
			},
		}),
	),
	'wine.pairDish': operation(
		'Find wines that go with a dish, ingredient or cuisine.',
		z.strictObject({
			food: words.describe('Dish, ingredient or cuisine, such as steak.'),
			max_price: z
				.number()
				.positive()
				.optional()
				.describe('Highest price of the example bottle in US dollars.'),
		}),
		WinePairing,
		(a) => ({
			path: '/food/wine/pairing',
			query: { food: a.food, maxPrice: a.max_price },
		}),
	),
	'wine.pairWine': operation(
		'Find dishes that go with a wine.',
		z.strictObject({ wine: words.describe('Kind of wine, such as malbec.') }),
		DishPairing,
		(a) => ({ path: '/food/wine/dishes', query: { wine: a.wine } }),
	),
	'wine.describe': operation(
		'Read a short description of a kind of wine.',
		z.strictObject({ wine: words.describe('Kind of wine, such as merlot.') }),
		WineText,
		(a) => ({ path: '/food/wine/description', query: { wine: a.wine } }),
	),
	'wine.listBottles': operation(
		'List bottles of a kind of wine, with price and rating.',
		z.strictObject({
			wine: words.describe('Kind of wine, such as merlot.'),
			max_price: z
				.number()
				.positive()
				.optional()
				.describe('Highest price in US dollars.'),
			min_rating: z
				.number()
				.min(0)
				.max(1)
				.optional()
				.describe('Lowest rating, from 0 to 1.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
		}),
		WineBottles,
		(a) => ({
			path: '/food/wine/recommendation',
			query: {
				wine: a.wine,
				maxPrice: a.max_price,
				minRating: a.min_rating,
				number: a.limit,
			},
		}),
	),
	'food.answerQuestion': operation(
		'Answer a question about nutrition, such as "How much vitamin C is in 2 apples?".',
		z.strictObject({ question: words.describe('The question.') }),
		QuickAnswer,
		(a) => ({ path: '/recipes/quickAnswer', query: { q: a.question } }),
	),
	'food.findInText': operation(
		'Find the dishes and ingredients that a text mentions.',
		z.strictObject({ text: words.describe('The text.') }),
		FoodsInText,
		(form) => ({ path: '/food/detect', form }),
	),
	'food.analyzeImage': operation(
		'Tell what dish a picture shows, estimate its nutrition and list similar recipes.',
		z.strictObject({
			image_url: z
				.url({ protocol: /^https?$/ })
				.describe('Public address of the picture.'),
		}),
		ImageAnalysis,
		(a) => ({ path: '/food/images/analyze', query: { imageUrl: a.image_url } }),
	),
	'food.searchVideos': operation(
		'Search recipe videos on YouTube.',
		z.strictObject({
			text: words.describe('What to look for.'),
			meal_type: words
				.optional()
				.describe('Kind of dish, such as main course.'),
			cuisines: list.optional().describe('One of these cuisines.'),
			diet: z
				.enum([
					'gluten free',
					'ketogenic',
					'vegetarian',
					'lacto-vegetarian',
					'ovo-vegetarian',
					'vegan',
					'pescetarian',
					'paleo',
					'primal',
					'low fodmap',
					'whole30',
				])
				.optional()
				.describe('Diet.'),
			limit: z
				.number()
				.int()
				.min(1)
				.max(100)
				.default(10)
				.describe('Results, up to 100. The default is 10.'),
			offset: z
				.number()
				.int()
				.min(0)
				.max(900)
				.optional()
				.describe('Results to skip, for the next page, up to 900.'),
		}),
		VideoPage,
		(a) => ({
			path: '/food/videos/search',
			query: {
				query: a.text,
				type: a.meal_type,
				cuisine: a.cuisines,
				diet: a.diet,
				number: a.limit,
				offset: a.offset,
			},
		}),
	),
	'food.getRandomTrivia': operation(
		'Read a random fact about food.',
		z.strictObject({}),
		RandomText,
		() => ({ path: '/food/trivia/random' }),
	),
	'food.getRandomJoke': operation(
		'Read a random joke about food.',
		z.strictObject({}),
		RandomText,
		() => ({ path: '/food/jokes/random' }),
	),
};

export const spoonacularEndpoints = {
	recipes: {
		search: operations['recipes.search'].endpoint,
		findByIngredients: operations['recipes.findByIngredients'].endpoint,
		findByNutrients: operations['recipes.findByNutrients'].endpoint,
		get: operations['recipes.get'].endpoint,
		getMany: operations['recipes.getMany'].endpoint,
		listSimilar: operations['recipes.listSimilar'].endpoint,
		listRandom: operations['recipes.listRandom'].endpoint,
		suggestNames: operations['recipes.suggestNames'].endpoint,
		getIngredients: operations['recipes.getIngredients'].endpoint,
		getEquipment: operations['recipes.getEquipment'].endpoint,
		getPriceBreakdown: operations['recipes.getPriceBreakdown'].endpoint,
		getNutrition: operations['recipes.getNutrition'].endpoint,
		getTaste: operations['recipes.getTaste'].endpoint,
		getInstructions: operations['recipes.getInstructions'].endpoint,
		getSummary: operations['recipes.getSummary'].endpoint,
		getCard: operations['recipes.getCard'].endpoint,
		extract: operations['recipes.extract'].endpoint,
		analyze: operations['recipes.analyze'].endpoint,
		analyzeInstructions: operations['recipes.analyzeInstructions'].endpoint,
		classifyCuisine: operations['recipes.classifyCuisine'].endpoint,
		parseIngredients: operations['recipes.parseIngredients'].endpoint,
		understandQuery: operations['recipes.understandQuery'].endpoint,
		guessNutrition: operations['recipes.guessNutrition'].endpoint,
	},
	ingredients: {
		search: operations['ingredients.search'].endpoint,
		suggestNames: operations['ingredients.suggestNames'].endpoint,
		get: operations['ingredients.get'].endpoint,
		computeAmount: operations['ingredients.computeAmount'].endpoint,
		listSubstitutes: operations['ingredients.listSubstitutes'].endpoint,
		convertAmount: operations['ingredients.convertAmount'].endpoint,
		computeGlycemicLoad: operations['ingredients.computeGlycemicLoad'].endpoint,
	},
	products: {
		search: operations['products.search'].endpoint,
		get: operations['products.get'].endpoint,
		getByUpc: operations['products.getByUpc'].endpoint,
		listComparable: operations['products.listComparable'].endpoint,
		suggestNames: operations['products.suggestNames'].endpoint,
		classify: operations['products.classify'].endpoint,
		findForIngredients: operations['products.findForIngredients'].endpoint,
	},
	menuItems: {
		search: operations['menuItems.search'].endpoint,
		get: operations['menuItems.get'].endpoint,
		suggestNames: operations['menuItems.suggestNames'].endpoint,
	},
	mealPlans: {
		generate: operations['mealPlans.generate'].endpoint,
	},
	wine: {
		pairDish: operations['wine.pairDish'].endpoint,
		pairWine: operations['wine.pairWine'].endpoint,
		describe: operations['wine.describe'].endpoint,
		listBottles: operations['wine.listBottles'].endpoint,
	},
	food: {
		answerQuestion: operations['food.answerQuestion'].endpoint,
		findInText: operations['food.findInText'].endpoint,
		analyzeImage: operations['food.analyzeImage'].endpoint,
		searchVideos: operations['food.searchVideos'].endpoint,
		getRandomTrivia: operations['food.getRandomTrivia'].endpoint,
		getRandomJoke: operations['food.getRandomJoke'].endpoint,
	},
};

type Operations = typeof operations;
type OperationId = keyof Operations;
export type SpoonacularEndpointInputs = {
	[Id in OperationId]: z.input<Operations[Id]['input']>;
};
export type SpoonacularEndpointOutputs = {
	[Id in OperationId]: z.output<Operations[Id]['output']>;
};

// Object.fromEntries loses which ID belongs to which schema. Each entry below keeps its own ID, so the types still hold.
export const spoonacularEndpointSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input, output }]) => [
		id,
		{ input, output },
	]),
) as { [Id in OperationId]: Pick<Operations[Id], 'input' | 'output'> };
export const spoonacularEndpointMeta = Object.fromEntries(
	Object.entries(operations).map(([id, { description }]) => [
		id,
		{ riskLevel: 'read', description },
	]),
) as { [Id in OperationId]: { riskLevel: 'read'; description: string } };
export const spoonacularEndpointInputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { input }]) => [id, input]),
) as { [Id in OperationId]: Operations[Id]['input'] };
export const spoonacularEndpointOutputSchemas = Object.fromEntries(
	Object.entries(operations).map(([id, { output }]) => [id, output]),
) as { [Id in OperationId]: Operations[Id]['output'] };
