# @corsair-dev/spoonacular

Find recipes by ingredients, diet or nutrients, plan meals, and look up ingredients, groceries, menu items and wine.

## Install

```bash
pnpm add @corsair-dev/spoonacular
```

## Endpoints

| Operation | Operation ID | Risk | Description |
|-----------|--------------|------|-------------|
| `food.analyzeImage` | `spoonacular.api.food.analyzeImage` | `read` | Tell what dish a picture shows, estimate its nutrition and list similar recipes. |
| `food.answerQuestion` | `spoonacular.api.food.answerQuestion` | `read` | Answer a question about nutrition, such as "How much vitamin C is in 2 apples?". |
| `food.findInText` | `spoonacular.api.food.findInText` | `read` | Find the dishes and ingredients that a text mentions. |
| `food.getRandomJoke` | `spoonacular.api.food.getRandomJoke` | `read` | Read a random joke about food. |
| `food.getRandomTrivia` | `spoonacular.api.food.getRandomTrivia` | `read` | Read a random fact about food. |
| `food.searchVideos` | `spoonacular.api.food.searchVideos` | `read` | Search recipe videos on YouTube. |
| `ingredients.computeAmount` | `spoonacular.api.ingredients.computeAmount` | `read` | Work out how much of an ingredient has a given amount of a nutrient. |
| `ingredients.computeGlycemicLoad` | `spoonacular.api.ingredients.computeGlycemicLoad` | `read` | Work out the glycemic index and load of ingredients. |
| `ingredients.convertAmount` | `spoonacular.api.ingredients.convertAmount` | `read` | Convert an amount of an ingredient, such as 2.5 cups of flour to grams. |
| `ingredients.get` | `spoonacular.api.ingredients.get` | `read` | Read one ingredient: price, aisle, possible units and nutrition for an amount. |
| `ingredients.listSubstitutes` | `spoonacular.api.ingredients.listSubstitutes` | `read` | List what can stand in for an ingredient, by name. |
| `ingredients.search` | `spoonacular.api.ingredients.search` | `read` | Search ingredients, such as apples or cheddar. |
| `ingredients.suggestNames` | `spoonacular.api.ingredients.suggestNames` | `read` | Complete the first letters of the name of an ingredient. |
| `mealPlans.generate` | `spoonacular.api.mealPlans.generate` | `read` | Make a meal plan of three meals a day, for a day or a week. It is not saved. |
| `menuItems.get` | `spoonacular.api.menuItems.get` | `read` | Read one dish of a restaurant chain, with its nutrition. |
| `menuItems.search` | `spoonacular.api.menuItems.search` | `read` | Search dishes of US restaurant chains. |
| `menuItems.suggestNames` | `spoonacular.api.menuItems.suggestNames` | `read` | Complete the first letters of the name of a dish. |
| `products.classify` | `spoonacular.api.products.classify` | `read` | Match a product title to a category. |
| `products.findForIngredients` | `spoonacular.api.products.findForIngredients` | `read` | Find groceries to buy for the ingredients of a recipe. |
| `products.get` | `spoonacular.api.products.get` | `read` | Read one grocery product: ingredients, nutrition, price and badges such as gluten free. |
| `products.getByUpc` | `spoonacular.api.products.getByUpc` | `read` | Read a grocery product by the number under its bar code. |
| `products.listComparable` | `spoonacular.api.products.listComparable` | `read` | List products that are like one but healthier, cheaper or better in another way. |
| `products.search` | `spoonacular.api.products.search` | `read` | Search packaged groceries sold in the United States. |
| `products.suggestNames` | `spoonacular.api.products.suggestNames` | `read` | Complete the first letters of the name of a grocery product. |
| `recipes.analyze` | `spoonacular.api.recipes.analyze` | `read` | Work out the cuisine, diets, price and more of your own recipe. |
| `recipes.analyzeInstructions` | `spoonacular.api.recipes.analyzeInstructions` | `read` | Break instructions into steps, with the ingredients and tools of each step. |
| `recipes.classifyCuisine` | `spoonacular.api.recipes.classifyCuisine` | `read` | Tell which cuisine a recipe belongs to. |
| `recipes.extract` | `spoonacular.api.recipes.extract` | `read` | Read a recipe from a web page: title, ingredients, instructions and picture. |
| `recipes.findByIngredients` | `spoonacular.api.recipes.findByIngredients` | `read` | Find recipes that use what is in the fridge. |
| `recipes.findByNutrients` | `spoonacular.api.recipes.findByNutrients` | `read` | Find recipes within limits for nutrients. |
| `recipes.get` | `spoonacular.api.recipes.get` | `read` | Read one recipe: ingredients, instructions, time, servings, diets, price and source. |
| `recipes.getCard` | `spoonacular.api.recipes.getCard` | `read` | Make a picture card of a recipe and get its address. |
| `recipes.getEquipment` | `spoonacular.api.recipes.getEquipment` | `read` | List the tools that a recipe needs. |
| `recipes.getIngredients` | `spoonacular.api.recipes.getIngredients` | `read` | List the ingredients of a recipe with metric and US amounts. |
| `recipes.getInstructions` | `spoonacular.api.recipes.getInstructions` | `read` | Read the instructions of a recipe step by step, with the ingredients and tools of each step. |
| `recipes.getMany` | `spoonacular.api.recipes.getMany` | `read` | Read several recipes at once. |
| `recipes.getNutrition` | `spoonacular.api.recipes.getNutrition` | `read` | Read the nutrition of a recipe: calories, fat, carbohydrates, protein and more. |
| `recipes.getPriceBreakdown` | `spoonacular.api.recipes.getPriceBreakdown` | `read` | Read what each ingredient of a recipe costs, in US cents. |
| `recipes.getSummary` | `spoonacular.api.recipes.getSummary` | `read` | Read a short text about a recipe, as HTML. |
| `recipes.getTaste` | `spoonacular.api.recipes.getTaste` | `read` | Read the taste of a recipe: sweet, salty, sour, bitter, savoury, fatty and spicy. |
| `recipes.guessNutrition` | `spoonacular.api.recipes.guessNutrition` | `read` | Estimate the nutrition of a dish from its name. |
| `recipes.listRandom` | `spoonacular.api.recipes.listRandom` | `read` | List random recipes, with all details. |
| `recipes.listSimilar` | `spoonacular.api.recipes.listSimilar` | `read` | List recipes similar to one. |
| `recipes.parseIngredients` | `spoonacular.api.recipes.parseIngredients` | `read` | Turn lines such as "2 cups of flour" into ingredient, amount, unit, price and nutrition. |
| `recipes.search` | `spoonacular.api.recipes.search` | `read` | Search recipes by words, ingredients, cuisine, diet, allergies, time and nutrients. |
| `recipes.suggestNames` | `spoonacular.api.recipes.suggestNames` | `read` | Complete the first letters of the name of a recipe. |
| `recipes.understandQuery` | `spoonacular.api.recipes.understandQuery` | `read` | Take a recipe search such as "salmon with fennel" apart into dishes, ingredients, cuisines and diets. |
| `wine.describe` | `spoonacular.api.wine.describe` | `read` | Read a short description of a kind of wine. |
| `wine.listBottles` | `spoonacular.api.wine.listBottles` | `read` | List bottles of a kind of wine, with price and rating. |
| `wine.pairDish` | `spoonacular.api.wine.pairDish` | `read` | Find wines that go with a dish, ingredient or cuisine. |
| `wine.pairWine` | `spoonacular.api.wine.pairWine` | `read` | Find dishes that go with a wine. |

## Auth

Auth: API key. Corsair prompts your tenant for credentials on first use.

## Webhooks

No webhooks.

## Reference

Full docs, types, and examples: https://docs.corsair.dev/plugins/spoonacular

## License

Apache-2.0
