import { z } from 'zod';

// spoonacular's OpenAPI file gives no type for these parts, so they are passed on unchecked.
const open = z.unknown();
const RecipePageResults = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	calories: z.number().nullish(),
	carbs: z.string().nullish(),
	fat: z.string().nullish(),
	image: z.string().nullish(),
	imageType: z.string().nullish(),
	protein: z.string().nullish(),
});
export const RecipePage = z.looseObject({
	offset: z.number().nullish(),
	number: z.number().nullish(),
	results: RecipePageResults.array().nullish(),
	totalResults: z.number().nullish(),
});
const RecipeMatchMissedIngredients = z.looseObject({
	aisle: z.string().nullish(),
	amount: z.number().nullish(),
	id: z.number().nullish(),
	image: z.string().nullish(),
	meta: z.string().array().nullish(),
	name: z.string().nullish(),
	original: z.string().nullish(),
	originalName: z.string().nullish(),
	unit: z.string().nullish(),
	unitLong: z.string().nullish(),
	unitShort: z.string().nullish(),
	extendedName: z.string().nullish(),
});
const RecipeMatchUnusedIngredients = z.looseObject({
	aisle: z.string().nullish(),
	amount: z.number().nullish(),
	id: z.number().nullish(),
	image: z.string().nullish(),
	meta: open.array().nullish(),
	name: z.string().nullish(),
	original: z.string().nullish(),
	originalName: z.string().nullish(),
	unit: z.string().nullish(),
	unitLong: z.string().nullish(),
	unitShort: z.string().nullish(),
});
const RecipeMatchUsedIngredients = z.looseObject({
	aisle: z.string().nullish(),
	amount: z.number().nullish(),
	id: z.number().nullish(),
	image: z.string().nullish(),
	meta: z.string().array().nullish(),
	name: z.string().nullish(),
	original: z.string().nullish(),
	originalName: z.string().nullish(),
	unit: z.string().nullish(),
	unitLong: z.string().nullish(),
	unitShort: z.string().nullish(),
});
export const RecipeMatch = z.looseObject({
	id: z.number().nullish(),
	image: z.string().nullish(),
	imageType: z.string().nullish(),
	likes: z.number().nullish(),
	missedIngredientCount: z.number().nullish(),
	missedIngredients: RecipeMatchMissedIngredients.array().nullish(),
	title: z.string().nullish(),
	unusedIngredients: RecipeMatchUnusedIngredients.array().nullish(),
	usedIngredientCount: z.number().nullish(),
	usedIngredients: RecipeMatchUsedIngredients.array().nullish(),
});
export const NutrientMatch = z.looseObject({
	calories: z.number().nullish(),
	carbs: z.string().nullish(),
	fat: z.string().nullish(),
	id: z.number().nullish(),
	image: z.string().nullish(),
	imageType: z.string().nullish(),
	protein: z.string().nullish(),
	title: z.string().nullish(),
});
const RecipeExtendedIngredientsMeasuresMetric = z.looseObject({
	amount: z.number().nullish(),
	unitLong: z.string().nullish(),
	unitShort: z.string().nullish(),
});
const RecipeExtendedIngredientsMeasures = z.looseObject({
	metric: RecipeExtendedIngredientsMeasuresMetric.nullish(),
	us: RecipeExtendedIngredientsMeasuresMetric.nullish(),
});
const RecipeExtendedIngredients = z.looseObject({
	aisle: z.string().nullish(),
	amount: z.number().nullish(),
	consitency: z.string().nullish(),
	id: z.number().nullish(),
	image: z.string().nullish(),
	measures: RecipeExtendedIngredientsMeasures.nullish(),
	meta: z.string().array().nullish(),
	name: z.string().nullish(),
	original: z.string().nullish(),
	originalName: z.string().nullish(),
	unit: z.string().nullish(),
});
const RecipeWinePairingProductMatches = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	description: z.string().nullish(),
	price: z.string().nullish(),
	imageUrl: z.string().nullish(),
	averageRating: z.number().nullish(),
	ratingCount: z.number().nullish(),
	score: z.number().nullish(),
	link: z.string().nullish(),
});
const RecipeWinePairing = z.looseObject({
	pairedWines: z.string().array().nullish(),
	pairingText: z.string().nullish(),
	productMatches: RecipeWinePairingProductMatches.array().nullish(),
});
export const Recipe = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	image: z.string().nullish(),
	imageType: z.string().nullish(),
	servings: z.number().nullish(),
	readyInMinutes: z.number().nullish(),
	license: z.string().nullish(),
	sourceName: z.string().nullish(),
	sourceUrl: z.string().nullish(),
	spoonacularSourceUrl: z.string().nullish(),
	aggregateLikes: z.number().nullish(),
	healthScore: z.number().nullish(),
	spoonacularScore: z.number().nullish(),
	pricePerServing: z.number().nullish(),
	analyzedInstructions: open.array().nullish(),
	cheap: z.boolean().nullish(),
	creditsText: z.string().nullish(),
	cuisines: z.string().array().nullish(),
	dairyFree: z.boolean().nullish(),
	diets: z.string().array().nullish(),
	gaps: z.string().nullish(),
	glutenFree: z.boolean().nullish(),
	instructions: z.string().nullish(),
	ketogenic: z.boolean().nullish(),
	lowFodmap: z.boolean().nullish(),
	occasions: z.string().array().nullish(),
	sustainable: z.boolean().nullish(),
	vegan: z.boolean().nullish(),
	vegetarian: z.boolean().nullish(),
	veryHealthy: z.boolean().nullish(),
	veryPopular: z.boolean().nullish(),
	whole30: z.boolean().nullish(),
	weightWatcherSmartPoints: z.number().nullish(),
	dishTypes: z.string().array().nullish(),
	extendedIngredients: RecipeExtendedIngredients.array().nullish(),
	summary: z.string().nullish(),
	winePairing: RecipeWinePairing.nullish(),
});
export const SimilarRecipe = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	imageType: z.string().nullish(),
	readyInMinutes: z.number().nullish(),
	servings: z.number().nullish(),
	sourceUrl: z.string().nullish(),
});
export const RandomRecipes = z.looseObject({
	recipes: Recipe.array().nullish(),
});
export const NameHit = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	imageType: z.string().nullish(),
});
const IngredientListIngredientsAmountMetric = z.looseObject({
	unit: z.string().nullish(),
	value: z.number().nullish(),
});
const IngredientListIngredientsAmount = z.looseObject({
	metric: IngredientListIngredientsAmountMetric.nullish(),
	us: IngredientListIngredientsAmountMetric.nullish(),
});
const IngredientListIngredients = z.looseObject({
	amount: IngredientListIngredientsAmount.nullish(),
	image: z.string().nullish(),
	name: z.string().nullish(),
});
export const IngredientList = z.looseObject({
	ingredients: IngredientListIngredients.array().nullish(),
});
const EquipmentListEquipment = z.looseObject({
	image: z.string().nullish(),
	name: z.string().nullish(),
});
export const EquipmentList = z.looseObject({
	equipment: EquipmentListEquipment.array().nullish(),
});
const PriceBreakdownIngredients = z.looseObject({
	amount: IngredientListIngredientsAmount.nullish(),
	image: z.string().nullish(),
	name: z.string().nullish(),
	price: z.number().nullish(),
});
export const PriceBreakdown = z.looseObject({
	ingredients: PriceBreakdownIngredients.array().nullish(),
	totalCost: z.number().nullish(),
	totalCostPerServing: z.number().nullish(),
});
const NutritionBad = z.looseObject({
	name: z.string().nullish(),
	amount: z.string().nullish(),
	indented: z.boolean().nullish(),
	percentOfDailyNeeds: z.number().nullish(),
});
const NutritionGood = z.looseObject({
	amount: z.string().nullish(),
	indented: z.boolean().nullish(),
	percentOfDailyNeeds: z.number().nullish(),
	name: z.string().nullish(),
});
export const Nutrition = z.looseObject({
	calories: z.string().nullish(),
	carbs: z.string().nullish(),
	fat: z.string().nullish(),
	protein: z.string().nullish(),
	bad: NutritionBad.array().nullish(),
	good: NutritionGood.array().nullish(),
});
export const Taste = z.looseObject({
	sweetness: z.number().nullish(),
	saltiness: z.number().nullish(),
	sourness: z.number().nullish(),
	bitterness: z.number().nullish(),
	savoriness: z.number().nullish(),
	fattiness: z.number().nullish(),
	spiciness: z.number().nullish(),
});
const InstructionPartStepsIngredients = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	localizedName: z.string().nullish(),
	image: z.string().nullish(),
});
const InstructionPartSteps = z.looseObject({
	number: z.number().nullish(),
	step: z.string().nullish(),
	ingredients: InstructionPartStepsIngredients.array().nullish(),
	equipment: InstructionPartStepsIngredients.array().nullish(),
});
const InstructionPart = z.looseObject({
	name: z.string().nullish(),
	steps: InstructionPartSteps.array().nullish(),
});
export const RecipeSummary = z.looseObject({
	id: z.number().nullish(),
	summary: z.string().nullish(),
	title: z.string().nullish(),
});
export const RecipeCard = z.looseObject({ url: z.string().nullish() });
const AnalyzedInstructionsIngredients = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
});
export const AnalyzedInstructions = z.looseObject({
	parsedInstructions: InstructionPart.array().nullish(),
	ingredients: AnalyzedInstructionsIngredients.array().nullish(),
	equipment: AnalyzedInstructionsIngredients.array().nullish(),
});
export const Cuisine = z.looseObject({
	cuisine: z.string().nullish(),
	cuisines: z.string().array().nullish(),
	confidence: z.number().nullish(),
});
const ParsedIngredientEstimatedCost = z.looseObject({
	value: z.number().nullish(),
	unit: z.string().nullish(),
});
const ParsedIngredientNutritionNutrients = z.looseObject({
	name: z.string().nullish(),
	amount: z.number().nullish(),
	unit: z.string().nullish(),
	percentOfDailyNeeds: z.number().nullish(),
});
const ParsedIngredientNutritionProperties = z.looseObject({
	name: z.string().nullish(),
	amount: z.number().nullish(),
	unit: z.string().nullish(),
});
const ParsedIngredientNutritionCaloricBreakdown = z.looseObject({
	percentProtein: z.number().nullish(),
	percentFat: z.number().nullish(),
	percentCarbs: z.number().nullish(),
});
export const ParsedIngredientNutritionWeightPerServing = z.looseObject({
	amount: z.number().nullish(),
	unit: z.string().nullish(),
});
const ParsedIngredientNutrition = z.looseObject({
	nutrients: ParsedIngredientNutritionNutrients.array().nullish(),
	properties: ParsedIngredientNutritionProperties.array().nullish(),
	flavonoids: ParsedIngredientNutritionProperties.array().nullish(),
	caloricBreakdown: ParsedIngredientNutritionCaloricBreakdown.nullish(),
	weightPerServing: ParsedIngredientNutritionWeightPerServing.nullish(),
});
export const ParsedIngredient = z.looseObject({
	id: z.number().nullish(),
	original: z.string().nullish(),
	originalName: z.string().nullish(),
	name: z.string().nullish(),
	nameClean: z.string().nullish(),
	amount: z.number().nullish(),
	unit: z.string().nullish(),
	unitShort: z.string().nullish(),
	unitLong: z.string().nullish(),
	possibleUnits: z.string().array().nullish(),
	estimatedCost: ParsedIngredientEstimatedCost.nullish(),
	consistency: z.string().nullish(),
	aisle: z.string().nullish(),
	image: z.string().nullish(),
	meta: z.string().array().nullish(),
	nutrition: ParsedIngredientNutrition.nullish(),
});
const QueryPartsIngredients = z.looseObject({
	image: z.string().nullish(),
	include: z.boolean().nullish(),
	name: z.string().nullish(),
});
export const QueryParts = z.looseObject({
	dishes: EquipmentListEquipment.array().nullish(),
	ingredients: QueryPartsIngredients.array().nullish(),
	cuisines: z.string().array().nullish(),
	modifiers: z.string().array().nullish(),
});
const NutritionGuessCaloriesConfidenceRange95Percent = z.looseObject({
	max: z.number().nullish(),
	min: z.number().nullish(),
});
const NutritionGuessCalories = z.looseObject({
	confidenceRange95Percent:
		NutritionGuessCaloriesConfidenceRange95Percent.nullish(),
	standardDeviation: z.number().nullish(),
	unit: z.string().nullish(),
	value: z.number().nullish(),
});
export const NutritionGuess = z.looseObject({
	calories: NutritionGuessCalories.nullish(),
	carbs: NutritionGuessCalories.nullish(),
	fat: NutritionGuessCalories.nullish(),
	protein: NutritionGuessCalories.nullish(),
	recipesUsed: z.number().nullish(),
});
const IngredientPageResults = z.looseObject({
	id: z.number().nullish(),
	name: z.string().nullish(),
	image: z.string().nullish(),
});
export const IngredientPage = z.looseObject({
	results: IngredientPageResults.array().nullish(),
	offset: z.number().nullish(),
	number: z.number().nullish(),
	totalResults: z.number().nullish(),
});
export const IngredientName = z.looseObject({
	name: z.string().nullish(),
	image: z.string().nullish(),
	id: z.number().nullish(),
	aisle: z.string().nullish(),
	possibleUnits: z.string().array().nullish(),
});
const IngredientNutrition = z.looseObject({
	nutrients: ParsedIngredientNutritionNutrients.array().nullish(),
	properties: ParsedIngredientNutritionProperties.array().nullish(),
	caloricBreakdown: ParsedIngredientNutritionCaloricBreakdown.nullish(),
	weightPerServing: ParsedIngredientNutritionWeightPerServing.nullish(),
});
export const Ingredient = z.looseObject({
	id: z.number().nullish(),
	original: z.string().nullish(),
	originalName: z.string().nullish(),
	name: z.string().nullish(),
	nameClean: z.string().nullish(),
	amount: z.number().nullish(),
	unit: z.string().nullish(),
	unitShort: z.string().nullish(),
	unitLong: z.string().nullish(),
	possibleUnits: z.string().array().nullish(),
	estimatedCost: ParsedIngredientEstimatedCost.nullish(),
	consistency: z.string().nullish(),
	shoppingListUnits: z.string().array().nullish(),
	aisle: z.string().nullish(),
	image: z.string().nullish(),
	meta: open.array().nullish(),
	nutrition: IngredientNutrition.nullish(),
	categoryPath: z.string().array().nullish(),
});
export const Substitutes = z.looseObject({
	ingredient: z.string().nullish(),
	substitutes: z.string().array().nullish(),
	message: z.string().nullish(),
});
export const Conversion = z.looseObject({
	sourceAmount: z.number().nullish(),
	sourceUnit: z.string().nullish(),
	targetAmount: z.number().nullish(),
	targetUnit: z.string().nullish(),
	answer: z.string().nullish(),
});
const GlycemicLoadIngredients = z.looseObject({
	id: z.number().nullish(),
	original: z.string().nullish(),
	glycemicIndex: z.number().nullish(),
	glycemicLoad: z.number().nullish(),
});
export const GlycemicLoad = z.looseObject({
	totalGlycemicLoad: z.number().nullish(),
	ingredients: GlycemicLoadIngredients.array().nullish(),
});
export const ProductPage = z.looseObject({
	products: NameHit.array().nullish(),
	totalProducts: z.number().nullish(),
	type: z.string().nullish(),
	offset: z.number().nullish(),
	number: z.number().nullish(),
});
const ProductIngredients = z.looseObject({
	description: z.string().nullish(),
	name: z.string().nullish(),
	safety_level: z.string().nullish(),
});
const ProductNutrition = z.looseObject({
	nutrients: ParsedIngredientNutritionNutrients.array().nullish(),
	caloricBreakdown: ParsedIngredientNutritionCaloricBreakdown.nullish(),
});
const ProductServings = z.looseObject({
	number: z.number().nullish(),
	size: z.number().nullish(),
	unit: z.string().nullish(),
});
export const Product = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	breadcrumbs: z.string().array().nullish(),
	imageType: z.string().nullish(),
	badges: z.string().array().nullish(),
	importantBadges: z.string().array().nullish(),
	ingredientCount: z.number().nullish(),
	generatedText: open.nullish(),
	ingredientList: z.string().nullish(),
	ingredients: ProductIngredients.array().nullish(),
	likes: z.number().nullish(),
	aisle: z.string().nullish(),
	nutrition: ProductNutrition.nullish(),
	price: z.number().nullish(),
	servings: ProductServings.nullish(),
	spoonacularScore: z.number().nullish(),
});
const UpcProductIngredients = z.looseObject({
	description: open.nullish(),
	name: z.string().nullish(),
	safety_level: open.nullish(),
});
export const UpcProduct = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	badges: z.string().array().nullish(),
	importantBadges: z.string().array().nullish(),
	breadcrumbs: z.string().array().nullish(),
	generatedText: z.string().nullish(),
	imageType: z.string().nullish(),
	ingredientCount: z.number().nullish(),
	ingredientList: z.string().nullish(),
	ingredients: UpcProductIngredients.array().nullish(),
	likes: z.number().nullish(),
	nutrition: ProductNutrition.nullish(),
	price: z.number().nullish(),
	servings: ProductServings.nullish(),
	spoonacularScore: z.number().nullish(),
});
const ComparableProductsComparableProductsProtein = z.looseObject({
	difference: z.number().nullish(),
	id: z.number().nullish(),
	image: z.string().nullish(),
	title: z.string().nullish(),
});
const ComparableProductsComparableProducts = z.looseObject({
	calories: open.array().nullish(),
	likes: open.array().nullish(),
	price: open.array().nullish(),
	protein: ComparableProductsComparableProductsProtein.array().nullish(),
	spoonacularScore:
		ComparableProductsComparableProductsProtein.array().nullish(),
	sugar: open.array().nullish(),
});
export const ComparableProducts = z.looseObject({
	comparableProducts: ComparableProductsComparableProducts.nullish(),
});
const SuggestionsResults = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
});
export const Suggestions = z.looseObject({
	results: SuggestionsResults.array().nullish(),
});
export const ProductClass = z.looseObject({
	cleanTitle: z.string().nullish(),
	image: z.string().nullish(),
	category: z.string().nullish(),
	breadcrumbs: z.string().array().nullish(),
	usdaCode: z.number().nullish(),
});
const ProductsForIngredientProducts = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	upc: z.string().nullish(),
});
export const ProductsForIngredient = z.looseObject({
	original: z.string().nullish(),
	originalName: z.string().nullish(),
	ingredientImage: z.string().nullish(),
	meta: z.string().array().nullish(),
	products: ProductsForIngredientProducts.array().nullish(),
});
const MenuItemPageMenuItems = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	restaurantChain: z.string().nullish(),
	image: z.string().nullish(),
	imageType: z.string().nullish(),
	servings: ProductServings.nullish(),
});
export const MenuItemPage = z.looseObject({
	menuItems: MenuItemPageMenuItems.array().nullish(),
	totalMenuItems: z.number().nullish(),
	type: z.string().nullish(),
	offset: z.number().nullish(),
	number: z.number().nullish(),
});
export const MenuItem = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	restaurantChain: z.string().nullish(),
	nutrition: ProductNutrition.nullish(),
	badges: z.string().array().nullish(),
	breadcrumbs: z.string().array().nullish(),
	generatedText: z.string().nullish(),
	imageType: z.string().nullish(),
	likes: z.number().nullish(),
	servings: ProductServings.nullish(),
	price: z.number().nullish(),
	spoonacularScore: z.number().nullish(),
});
const MealPlanNutrients = z.looseObject({
	calories: z.number().nullish(),
	carbohydrates: z.number().nullish(),
	fat: z.number().nullish(),
	protein: z.number().nullish(),
});
export const MealPlan = z.looseObject({
	meals: SimilarRecipe.array().nullish(),
	nutrients: MealPlanNutrients.nullish(),
});
const WinePairingProductMatches = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	averageRating: z.number().nullish(),
	description: open.nullish(),
	imageUrl: z.string().nullish(),
	link: z.string().nullish(),
	price: z.string().nullish(),
	ratingCount: z.number().nullish(),
	score: z.number().nullish(),
});
export const WinePairing = z.looseObject({
	pairedWines: z.string().array().nullish(),
	pairingText: z.string().nullish(),
	productMatches: WinePairingProductMatches.array().nullish(),
});
export const DishPairing = z.looseObject({
	pairings: z.string().array().nullish(),
	text: z.string().nullish(),
});
export const WineText = z.looseObject({
	wineDescription: z.string().nullish(),
});
const WineBottlesRecommendedWines = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	averageRating: z.number().nullish(),
	description: z.string().nullish(),
	imageUrl: z.string().nullish(),
	link: z.string().nullish(),
	price: z.string().nullish(),
	ratingCount: z.number().nullish(),
	score: z.number().nullish(),
});
export const WineBottles = z.looseObject({
	recommendedWines: WineBottlesRecommendedWines.array().nullish(),
	totalFound: z.number().nullish(),
});
export const QuickAnswer = z.looseObject({
	answer: z.string().nullish(),
	image: z.string().nullish(),
});
const FoodsInTextAnnotations = z.looseObject({
	annotation: z.string().nullish(),
	image: z.string().nullish(),
	tag: z.string().nullish(),
});
export const FoodsInText = z.looseObject({
	annotations: FoodsInTextAnnotations.array().nullish(),
});
const ImageAnalysisNutritionCaloriesConfidenceRange95Percent = z.looseObject({
	min: z.number().nullish(),
	max: z.number().nullish(),
});
const ImageAnalysisNutritionCalories = z.looseObject({
	value: z.number().nullish(),
	unit: z.string().nullish(),
	confidenceRange95Percent:
		ImageAnalysisNutritionCaloriesConfidenceRange95Percent.nullish(),
	standardDeviation: z.number().nullish(),
});
const ImageAnalysisNutrition = z.looseObject({
	recipesUsed: z.number().nullish(),
	calories: ImageAnalysisNutritionCalories.nullish(),
	fat: ImageAnalysisNutritionCalories.nullish(),
	protein: ImageAnalysisNutritionCalories.nullish(),
	carbs: ImageAnalysisNutritionCalories.nullish(),
});
const ImageAnalysisCategory = z.looseObject({
	name: z.string().nullish(),
	probability: z.number().nullish(),
});
const ImageAnalysisRecipes = z.looseObject({
	id: z.number().nullish(),
	title: z.string().nullish(),
	imageType: z.string().nullish(),
	url: z.string().nullish(),
});
export const ImageAnalysis = z.looseObject({
	nutrition: ImageAnalysisNutrition.nullish(),
	category: ImageAnalysisCategory.nullish(),
	recipes: ImageAnalysisRecipes.array().nullish(),
});
const VideoPageVideos = z.looseObject({
	title: z.string().nullish(),
	length: z.number().nullish(),
	rating: z.number().nullish(),
	shortTitle: z.string().nullish(),
	thumbnail: z.string().nullish(),
	views: z.number().nullish(),
	youTubeId: z.string().nullish(),
});
export const VideoPage = z.looseObject({
	videos: VideoPageVideos.array().nullish(),
	totalResults: z.number().nullish(),
});
export const RandomText = z.looseObject({ text: z.string().nullish() });
// The docs show a list of parts here, and the older OpenAPI file an object.
export const Instructions = z.union([
	InstructionPart.array(),
	AnalyzedInstructions,
]);
