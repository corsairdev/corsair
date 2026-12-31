import type { Route } from '../transport';

// https://docs.mealie.io/
export const routes = {
	'server.getInfo': {
		method: 'GET',
		path: '/app/about',
		riskLevel: 'read',
		description: 'Reads the version of the server and how people can sign in.',
	},
	'users.getMe': {
		method: 'GET',
		path: '/users/self',
		riskLevel: 'read',
		description:
			'Reads the user the token belongs to, with group, household and rights.',
	},
	'ratings.list': {
		method: 'GET',
		path: '/users/self/ratings',
		riskLevel: 'read',
		description: 'Lists the stars and favourites the user of the token gave.',
	},
	'ratings.get': {
		method: 'GET',
		path: '/users/self/ratings/{recipeId}',
		riskLevel: 'read',
		description: 'Reads the stars the user of the token gave a recipe.',
	},
	'favorites.list': {
		method: 'GET',
		path: '/users/self/favorites',
		riskLevel: 'read',
		description: 'Lists the favourite recipes of the user of the token.',
	},
	'ratings.set': {
		method: 'POST',
		path: '/users/{userId}/ratings/{recipe}',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description: 'Gives a recipe stars in the name of the user of the token.',
	},
	'favorites.add': {
		method: 'POST',
		path: '/users/{userId}/favorites/{recipe}',
		empty: true,
		riskLevel: 'write',
		description: 'Adds a recipe to the favourites of the user of the token.',
	},
	'favorites.remove': {
		method: 'DELETE',
		path: '/users/{userId}/favorites/{recipe}',
		empty: true,
		riskLevel: 'write',
		description:
			'Takes a recipe off the favourites of the user of the token. The recipe stays.',
	},
	'cookbooks.list': {
		method: 'GET',
		path: '/households/cookbooks',
		query: ['page', 'perPage', 'orderBy', 'orderDirection'],
		riskLevel: 'read',
		description:
			'Lists the cookbooks, 50 at a time if perPage is left out. A cookbook is a saved filter; for its recipes, use recipes.list with cookbook.',
	},
	'cookbooks.create': {
		method: 'POST',
		path: '/households/cookbooks',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a cookbook that holds all recipes its filter finds. Only the people of the group see it until cookbooks.setPublic.',
	},
	'cookbooks.get': {
		method: 'GET',
		path: '/households/cookbooks/{cookbookId}',
		riskLevel: 'read',
		description: 'Reads one cookbook.',
	},
	'cookbooks.update': {
		method: 'PUT',
		path: '/households/cookbooks/{cookbookId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the name, description, place or filter of a cookbook. The plugin reads it first, so values left out stay.',
	},
	'cookbooks.setPublic': {
		method: 'PUT',
		path: '/households/cookbooks/{cookbookId}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Shows a cookbook to everyone without signing in, if the group and the household are public too, or hides it again.',
	},
	'cookbooks.delete': {
		method: 'DELETE',
		path: '/households/cookbooks/{cookbookId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a cookbook. Its recipes stay.',
	},
	'cookbooks.exportPdf': {
		method: 'GET',
		path: '/households/cookbooks/{cookbookId}/pdf',
		query: ['include_images'],
		reply: 'file',
		accept: 'application/pdf',
		riskLevel: 'read',
		description: 'Downloads all recipes of a cookbook as one PDF.',
	},
	'household.get': {
		method: 'GET',
		path: '/households/self',
		riskLevel: 'read',
		description: 'Reads the household of the user of the token.',
	},
	'recipes.getLastMade': {
		method: 'GET',
		path: '/households/self/recipes/{recipe}',
		riskLevel: 'read',
		description: 'Says when the household last cooked a recipe.',
	},
	'household.listMembers': {
		method: 'GET',
		path: '/households/members',
		query: ['page', 'perPage'],
		riskLevel: 'read',
		description:
			'Lists the people of the household with their email addresses and rights, 50 at a time if perPage is left out.',
	},
	'household.getPreferences': {
		method: 'GET',
		path: '/households/preferences',
		riskLevel: 'read',
		description: 'Reads the preferences of the household.',
	},
	'household.updatePreferences': {
		method: 'PUT',
		path: '/households/preferences',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes the preferences of the household for all its members. With privateHousehold false, and a public group, EVERY recipe that is marked public can be read by anyone at once, old ones too: look with recipes.list first. The plugin reads them first, so values left out stay. With privateHousehold true, share links go on working, and so do the addresses of pictures and files.',
	},
	'household.getStatistics': {
		method: 'GET',
		path: '/households/statistics',
		riskLevel: 'read',
		description:
			'Counts the recipes, users, categories, tags and tools of the household.',
	},
	'shoppingLists.list': {
		method: 'GET',
		path: '/households/shopping/lists',
		query: ['page', 'perPage', 'orderBy', 'orderDirection'],
		riskLevel: 'read',
		description:
			'Lists the shopping lists without their items, 50 at a time if perPage is left out.',
	},
	'shoppingLists.create': {
		method: 'POST',
		path: '/households/shopping/lists',
		body: 'json',
		riskLevel: 'write',
		description: 'Creates an empty shopping list.',
	},
	'shoppingLists.get': {
		method: 'GET',
		path: '/households/shopping/lists/{shoppingListId}',
		riskLevel: 'read',
		description:
			'Reads a shopping list with all its items and the recipes it was made from.',
	},
	'shoppingLists.rename': {
		method: 'PUT',
		path: '/households/shopping/lists/{shoppingListId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Gives a shopping list a new name. The plugin sends its items along, because the server empties a list that comes without any. An item that someone else adds or changes at that very moment stays, but one that is added to an EMPTY list right then is deleted.',
	},
	'shoppingLists.delete': {
		method: 'DELETE',
		path: '/households/shopping/lists/{shoppingListId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a shopping list with all its items.',
	},
	'shoppingLists.addRecipes': {
		method: 'POST',
		path: '/households/shopping/lists/{shoppingListId}/recipe',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds the ingredients of recipes to a shopping list. Amounts of the same food are added up, and foods the household always has are left out.',
	},
	'shoppingLists.removeRecipe': {
		method: 'POST',
		path: '/households/shopping/lists/{shoppingListId}/recipe/{recipeId}/delete',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Takes the ingredients of a recipe off a shopping list again. An item whose amount falls to 0 is deleted; items that are checked off stay.',
	},
	'shoppingItems.list': {
		method: 'GET',
		path: '/households/shopping/items',
		query: [
			'shoppingListId',
			'checked',
			'page',
			'perPage',
			'orderBy',
			'orderDirection',
		],
		riskLevel: 'read',
		description:
			'Lists the items of a shopping list, 50 at a time if perPage is left out.',
	},
	'shoppingItems.setChecked': {
		method: 'PUT',
		path: '/households/shopping/items',
		body: 'json',
		riskLevel: 'write',
		description:
			'Checks items off, or opens them again. An item that is opened and then equals another open one is merged into it: the amounts are added up, and the item comes back under deletedItems.',
	},
	'shoppingItems.delete': {
		method: 'DELETE',
		path: '/households/shopping/items',
		query: ['ids'],
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes items from their shopping lists.',
	},
	'shoppingItems.create': {
		method: 'POST',
		path: '/households/shopping/items/create-bulk',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds items to a shopping list. One that equals an open item is added to it, and comes back under updatedItems.',
	},
	'shoppingItems.get': {
		method: 'GET',
		path: '/households/shopping/items/{itemId}',
		riskLevel: 'read',
		description: 'Reads one shopping item.',
	},
	'shoppingItems.update': {
		method: 'PUT',
		path: '/households/shopping/items/{itemId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a shopping item. The plugin reads it first, so values left out stay. An item that then equals another open one is merged into it.',
	},
	'mealPlanRules.list': {
		method: 'GET',
		path: '/households/mealplans/rules',
		query: ['page', 'perPage'],
		riskLevel: 'read',
		description:
			'Lists the rules for random meals, 50 at a time if perPage is left out.',
	},
	'mealPlanRules.create': {
		method: 'POST',
		path: '/households/mealplans/rules',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds a rule that says which recipes mealPlans.createRandom may choose for a day or a meal.',
	},
	'mealPlanRules.get': {
		method: 'GET',
		path: '/households/mealplans/rules/{ruleId}',
		riskLevel: 'read',
		description: 'Reads one rule for random meals.',
	},
	'mealPlanRules.update': {
		method: 'PUT',
		path: '/households/mealplans/rules/{ruleId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a rule for random meals. The plugin reads it first, so values left out stay.',
	},
	'mealPlanRules.delete': {
		method: 'DELETE',
		path: '/households/mealplans/rules/{ruleId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a rule for random meals. The meal plan stays as it is.',
	},
	'mealPlans.list': {
		method: 'GET',
		path: '/households/mealplans',
		query: [
			'start_date',
			'end_date',
			'include_week_entries',
			'page',
			'perPage',
			'orderBy',
			'orderDirection',
		],
		riskLevel: 'read',
		description:
			'Lists the meal plan of the household, 50 entries at a time if perPage is left out. Without dates it gives the whole plan. Without orderBy the oldest day comes first.',
	},
	'mealPlans.create': {
		method: 'POST',
		path: '/households/mealplans',
		body: 'json',
		riskLevel: 'write',
		description:
			'Puts a recipe or a note on the meal plan, for one day or for the week from that day on.',
	},
	'mealPlans.listToday': {
		method: 'GET',
		path: '/households/mealplans/today',
		riskLevel: 'read',
		description:
			'Lists what the household eats today, by the clock of the server. Entries for the whole week are left out: use mealPlans.list for them.',
	},
	'mealPlans.createRandom': {
		method: 'POST',
		path: '/households/mealplans/random',
		body: 'json',
		riskLevel: 'write',
		description:
			'Puts a random recipe on the meal plan, chosen by the rules of the household for that day and meal.',
	},
	'mealPlans.reorder': {
		method: 'PUT',
		path: '/households/mealplans/reorder',
		body: 'json',
		empty: true,
		riskLevel: 'write',
		description:
			'Sets the order of the entries of a day or a week. Give every entry of each meal that is named, or the server refuses. Entries for the whole week have an order of their own.',
	},
	'mealPlans.get': {
		method: 'GET',
		path: '/households/mealplans/{entryId}',
		riskLevel: 'read',
		description: 'Reads one entry of the meal plan.',
	},
	'mealPlans.update': {
		method: 'PUT',
		path: '/households/mealplans/{entryId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes an entry of the meal plan. The plugin reads it first, so values left out stay.',
	},
	'mealPlans.delete': {
		method: 'DELETE',
		path: '/households/mealplans/{entryId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Takes an entry off the meal plan. The recipe stays.',
	},
	'group.listHouseholds': {
		method: 'GET',
		path: '/groups/households',
		query: ['page', 'perPage'],
		riskLevel: 'read',
		description:
			'Lists the households of the group, 50 at a time if perPage is left out.',
	},
	'group.get': {
		method: 'GET',
		path: '/groups/self',
		riskLevel: 'read',
		description:
			'Reads the group of the user of the token. Its households share recipes, foods, tags and labels.',
	},
	'group.listMembers': {
		method: 'GET',
		path: '/groups/members',
		query: ['page', 'perPage'],
		riskLevel: 'read',
		description:
			'Lists the people of the group, 50 at a time if perPage is left out.',
	},
	'group.getStorage': {
		method: 'GET',
		path: '/groups/storage',
		riskLevel: 'read',
		description: 'Says how much space the group uses.',
	},
	'reports.list': {
		method: 'GET',
		path: '/groups/reports',
		query: ['report_type'],
		riskLevel: 'read',
		description: 'Lists the reports of imports.',
	},
	'reports.get': {
		method: 'GET',
		path: '/groups/reports/{reportId}',
		riskLevel: 'read',
		description:
			'Reads how an import went, with what was read and what failed.',
	},
	'reports.delete': {
		method: 'DELETE',
		path: '/groups/reports/{reportId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a report. The recipes it speaks of stay.',
	},
	'labels.list': {
		method: 'GET',
		path: '/groups/labels',
		query: ['page', 'perPage', 'orderBy', 'orderDirection', 'search'],
		riskLevel: 'read',
		description:
			'Lists the labels that sort foods and shopping items, such as Bakery, 50 at a time if perPage is left out.',
	},
	'labels.create': {
		method: 'POST',
		path: '/groups/labels',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a label.',
	},
	'labels.listUnused': {
		method: 'GET',
		path: '/groups/labels/empty',
		riskLevel: 'read',
		description: 'Lists the labels no food and no shopping item uses.',
	},
	'labels.merge': {
		method: 'POST',
		path: '/groups/labels/merge',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Puts one label in the place of another everywhere, and deletes the other one.',
	},
	'labels.get': {
		method: 'GET',
		path: '/groups/labels/{labelId}',
		riskLevel: 'read',
		description: 'Reads one label.',
	},
	'labels.update': {
		method: 'PUT',
		path: '/groups/labels/{labelId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the name or colour of a label. The plugin reads it first, so values left out stay.',
	},
	'labels.delete': {
		method: 'DELETE',
		path: '/groups/labels/{labelId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a label. Foods and shopping items that have it stay without one.',
	},
	'recipes.exportPdf': {
		method: 'GET',
		path: '/recipes/{recipe}/exports/pdf',
		query: ['include_images'],
		reply: 'file',
		accept: 'application/pdf',
		riskLevel: 'read',
		description: 'Downloads a recipe as PDF.',
	},
	'recipes.previewUrl': {
		method: 'POST',
		path: '/recipes/test-scrape-url',
		body: 'json',
		riskLevel: 'read',
		description:
			'Shows what Mealie would read from a web page, without saving a recipe. The Mealie server itself opens the address.',
	},
	'recipes.createFromData': {
		method: 'POST',
		path: '/recipes/create/html-or-json',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a whole recipe in one go from schema.org Recipe data. Mealie reads the ingredients as lines of text. If recipePublic is on in household.getPreferences it is public from the start: with a public household and group, anyone can read it without signing in. recipes.setSettings with public false hides it.',
	},
	'recipes.createFromUrl': {
		method: 'POST',
		path: '/recipes/create/url',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a recipe from a web page. The Mealie server itself opens the address, so only give one the person trusts. If recipePublic is on in household.getPreferences it is public from the start: with a public household and group, anyone can read it without signing in. recipes.setSettings with public false hides it.',
	},
	'recipes.createFromUrls': {
		method: 'POST',
		path: '/recipes/create/url/bulk',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates recipes from several web pages. The Mealie server opens them one after the other in the background: read the outcome with reports.get. If recipePublic is on in household.getPreferences they are public from the start: with a public household and group, anyone can read them without signing in. recipes.setSettings with public false hides one.',
	},
	'recipes.list': {
		method: 'GET',
		path: '/recipes',
		query: [
			'page',
			'perPage',
			'orderBy',
			'orderDirection',
			'search',
			'categories',
			'tags',
			'tools',
			'foods',
			'households',
			'cookbook',
			'requireAllCategories',
			'requireAllTags',
			'requireAllTools',
			'requireAllFoods',
			'queryFilter',
		],
		riskLevel: 'read',
		description:
			'Lists the recipes with their times, tags and ratings, 50 at a time if perPage is left out. For the ingredients and steps, use recipes.get.',
	},
	'recipes.create': {
		method: 'POST',
		path: '/recipes',
		body: 'json',
		riskLevel: 'write',
		description:
			'Creates a recipe with only a name. Fill it with recipes.update, recipes.setIngredients and recipes.setInstructions, or give a whole recipe to recipes.createFromData. If recipePublic is on in household.getPreferences it is public from the start: with a public household and group, anyone can read it without signing in. recipes.setSettings with public false hides it.',
	},
	'recipes.suggest': {
		method: 'GET',
		path: '/recipes/suggestions',
		query: [
			'foods',
			'tools',
			'limit',
			'maxMissingFoods',
			'maxMissingTools',
			'includeFoodsOnHand',
			'includeToolsOnHand',
			'includeSubstitutions',
			'queryFilter',
		],
		riskLevel: 'read',
		description:
			'Finds recipes that can be cooked with the foods and tools given, and says what is missing. The ones that miss least come first.',
	},
	'recipes.get': {
		method: 'GET',
		path: '/recipes/{recipe}',
		riskLevel: 'read',
		description:
			'Reads a recipe with its ingredients, steps, notes, nutrition, settings and comments.',
	},
	'recipes.update': {
		method: 'PATCH',
		path: '/recipes/{recipe}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the name, description, times, servings, source or nutrition of a recipe. Values left out stay. A new name also changes the slug, so old links to the recipe stop working.',
	},
	'recipes.setIngredients': {
		method: 'PATCH',
		path: '/recipes/{recipe}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replaces ALL ingredients of a recipe. Ingredients left out are gone, so read recipes.get first and give the ones that stay too. Steps lose their link to an ingredient unless its referenceId is given again.',
	},
	'recipes.setInstructions': {
		method: 'PATCH',
		path: '/recipes/{recipe}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Replaces ALL steps of a recipe. Steps left out are gone, so read recipes.get first and give the ones that stay too.',
	},
	'recipes.setNotes': {
		method: 'PATCH',
		path: '/recipes/{recipe}',
		body: 'json',
		riskLevel: 'destructive',
		description: 'Replaces ALL notes of a recipe. Notes left out are gone.',
	},
	'recipes.setOrganizers': {
		method: 'PATCH',
		path: '/recipes/{recipe}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Sets the categories, tags and tools of a recipe. A list that is given replaces the old one; one left out stays. To add to them only, use recipes.addTags or recipes.addCategories.',
	},
	'recipes.setSettings': {
		method: 'PATCH',
		path: '/recipes/{recipe}',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Changes who may see a recipe and what is shown with it. With public, anyone can read it without signing in if the group and the household are public too. Settings left out stay. With public false, share links go on working, and so do the addresses of its pictures and files for whoever has them: see shareLinks.list.',
	},
	'recipes.delete': {
		method: 'DELETE',
		path: '/recipes/{recipe}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a recipe with its pictures, files, comments, timeline, ratings, share links and the meal plan entries that use it.',
	},
	'recipes.duplicate': {
		method: 'POST',
		path: '/recipes/{recipe}/duplicate',
		body: 'json',
		riskLevel: 'write',
		description:
			'Copies a recipe under a new name. The copy of a public recipe is public too: with a public household and group, anyone can read it without signing in. recipes.setSettings with public false hides it.',
	},
	'recipes.setLastMade': {
		method: 'PATCH',
		path: '/recipes/{recipe}/last-made',
		body: 'json',
		riskLevel: 'write',
		description:
			'Records when the household last cooked a recipe. It replaces the time recorded before.',
	},
	'recipes.setImageFromUrl': {
		method: 'POST',
		path: '/recipes/{recipe}/image',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Gives a recipe a picture that the Mealie server fetches from an address. The old picture is lost.',
	},
	'recipes.uploadImage': {
		method: 'PUT',
		path: '/recipes/{recipe}/image',
		body: 'multipart',
		files: ['image'],
		riskLevel: 'destructive',
		description:
			'Gives a recipe a picture from a file. The old picture is lost.',
	},
	'recipes.deleteImage': {
		method: 'DELETE',
		path: '/recipes/{recipe}/image',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes the picture of a recipe.',
	},
	'recipes.addAsset': {
		method: 'POST',
		path: '/recipes/{recipe}/assets',
		body: 'multipart',
		files: ['file'],
		riskLevel: 'write',
		description:
			'Attaches a file to a recipe, such as a scan of the original. Anyone who can reach the server and knows its address can open it.',
	},
	'recipes.addAssetFromUrl': {
		method: 'POST',
		path: '/recipes/{recipe}/assets/url',
		body: 'json',
		riskLevel: 'write',
		description:
			'Attaches a file, at most 5 MB, that the Mealie server fetches from an address. Anyone who can reach the server and knows its address can open it.',
	},
	'comments.listForRecipe': {
		method: 'GET',
		path: '/recipes/{recipe}/comments',
		riskLevel: 'read',
		description: 'Lists the comments on a recipe.',
	},
	'recipes.addTags': {
		method: 'POST',
		path: '/recipes/bulk-actions/tag',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds tags to several recipes. The tags they have stay.',
	},
	'recipes.addCategories': {
		method: 'POST',
		path: '/recipes/bulk-actions/categorize',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds categories to several recipes. The categories they have stay.',
	},
	'recipes.deleteMany': {
		method: 'POST',
		path: '/recipes/bulk-actions/delete',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes several recipes, each with all that belongs to it, meal plan entries too.',
	},
	'timeline.list': {
		method: 'GET',
		path: '/recipes/timeline/events',
		query: ['recipeId', 'page', 'perPage', 'orderBy', 'orderDirection'],
		riskLevel: 'read',
		description:
			'Lists what happened with recipes, such as when one was cooked, 50 at a time if perPage is left out.',
	},
	'timeline.create': {
		method: 'POST',
		path: '/recipes/timeline/events',
		body: 'json',
		riskLevel: 'write',
		description:
			'Adds an event to the timeline of a recipe, such as a note on how it turned out. To record the date of cooking too, use recipes.setLastMade.',
	},
	'timeline.get': {
		method: 'GET',
		path: '/recipes/timeline/events/{eventId}',
		riskLevel: 'read',
		description: 'Reads one timeline event.',
	},
	'timeline.update': {
		method: 'PUT',
		path: '/recipes/timeline/events/{eventId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the title or text of a timeline event. The plugin reads it first, so values left out stay.',
	},
	'timeline.delete': {
		method: 'DELETE',
		path: '/recipes/timeline/events/{eventId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a timeline event.',
	},
	'categories.list': {
		method: 'GET',
		path: '/organizers/categories',
		query: ['page', 'perPage', 'orderBy', 'orderDirection', 'search'],
		riskLevel: 'read',
		description:
			'Lists the recipe categories, 50 at a time if perPage is left out. For the recipes in one, use recipes.list.',
	},
	'categories.create': {
		method: 'POST',
		path: '/organizers/categories',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a category.',
	},
	'categories.listUnused': {
		method: 'GET',
		path: '/organizers/categories/empty',
		riskLevel: 'read',
		description: 'Lists the categories without a recipe.',
	},
	'categories.merge': {
		method: 'POST',
		path: '/organizers/categories/merge',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Moves all recipes of one category into another, and deletes the first. Filters of cookbooks and meal plan rules that name the deleted one are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'categories.get': {
		method: 'GET',
		path: '/organizers/categories/{categoryId}',
		riskLevel: 'read',
		description: 'Reads one category.',
	},
	'categories.rename': {
		method: 'PUT',
		path: '/organizers/categories/{categoryId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Gives a category a new name for all its recipes. Its slug changes too. Filters of cookbooks and meal plan rules that name the old name are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'categories.delete': {
		method: 'DELETE',
		path: '/organizers/categories/{categoryId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a category and takes it off its recipes. The recipes stay. Filters of cookbooks and meal plan rules that name it are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'tags.list': {
		method: 'GET',
		path: '/organizers/tags',
		query: ['page', 'perPage', 'orderBy', 'orderDirection', 'search'],
		riskLevel: 'read',
		description:
			'Lists the tags, 50 at a time if perPage is left out. For the recipes with one, use recipes.list.',
	},
	'tags.create': {
		method: 'POST',
		path: '/organizers/tags',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a tag.',
	},
	'tags.listUnused': {
		method: 'GET',
		path: '/organizers/tags/empty',
		riskLevel: 'read',
		description: 'Lists the tags without a recipe.',
	},
	'tags.merge': {
		method: 'POST',
		path: '/organizers/tags/merge',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Puts one tag in the place of another on all recipes, and deletes the other one. Filters of cookbooks and meal plan rules that name the deleted one are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'tags.get': {
		method: 'GET',
		path: '/organizers/tags/{tagId}',
		riskLevel: 'read',
		description: 'Reads one tag.',
	},
	'tags.rename': {
		method: 'PUT',
		path: '/organizers/tags/{tagId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Gives a tag a new name for all its recipes. Its slug changes too. Filters of cookbooks and meal plan rules that name the old name are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'tags.delete': {
		method: 'DELETE',
		path: '/organizers/tags/{tagId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a tag and takes it off its recipes. The recipes stay. Filters of cookbooks and meal plan rules that name it are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'tools.list': {
		method: 'GET',
		path: '/organizers/tools',
		query: ['page', 'perPage', 'orderBy', 'orderDirection', 'search'],
		riskLevel: 'read',
		description:
			'Lists the kitchen tools, 50 at a time if perPage is left out.',
	},
	'tools.create': {
		method: 'POST',
		path: '/organizers/tools',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a kitchen tool.',
	},
	'tools.listUnused': {
		method: 'GET',
		path: '/organizers/tools/empty',
		riskLevel: 'read',
		description: 'Lists the tools without a recipe.',
	},
	'tools.merge': {
		method: 'POST',
		path: '/organizers/tools/merge',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Puts one kitchen tool in the place of another on all recipes, and deletes the other one. Filters of cookbooks and meal plan rules that name the deleted one are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'tools.get': {
		method: 'GET',
		path: '/organizers/tools/{toolId}',
		riskLevel: 'read',
		description: 'Reads one kitchen tool.',
	},
	'tools.update': {
		method: 'PUT',
		path: '/organizers/tools/{toolId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes the name of a kitchen tool, or which households have it. The plugin reads it first, so values left out stay. Filters of cookbooks and meal plan rules that name the old name are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'tools.delete': {
		method: 'DELETE',
		path: '/organizers/tools/{toolId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a kitchen tool and takes it off its recipes. The recipes stay. Filters of cookbooks and meal plan rules that name it are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'shareLinks.list': {
		method: 'GET',
		path: '/shared/recipes',
		query: ['recipe_id'],
		riskLevel: 'read',
		description:
			'Lists the links that show a recipe to people without an account. Whoever has the id of one can read the recipe until it expires.',
	},
	'shareLinks.create': {
		method: 'POST',
		path: '/shared/recipes',
		body: 'json',
		riskLevel: 'destructive',
		description:
			'Creates a link that shows a recipe to anyone who has it, without signing in, until it expires.',
	},
	'shareLinks.get': {
		method: 'GET',
		path: '/shared/recipes/{shareId}',
		riskLevel: 'read',
		description: 'Reads one share link with its recipe.',
	},
	'shareLinks.delete': {
		method: 'DELETE',
		path: '/shared/recipes/{shareId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a share link. It stops working at once; the recipe stays.',
	},
	'comments.list': {
		method: 'GET',
		path: '/comments',
		query: ['page', 'perPage', 'orderBy', 'orderDirection'],
		riskLevel: 'read',
		description:
			'Lists the comments on all recipes, 50 at a time if perPage is left out.',
	},
	'comments.create': {
		method: 'POST',
		path: '/comments',
		body: 'json',
		riskLevel: 'write',
		description:
			'Writes a comment on a recipe in the name of the user of the token. All who can see the recipe can read it.',
	},
	'comments.get': {
		method: 'GET',
		path: '/comments/{commentId}',
		riskLevel: 'read',
		description: 'Reads one comment.',
	},
	'comments.update': {
		method: 'PUT',
		path: '/comments/{commentId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Replaces the text of a comment. Only its writer or an administrator may.',
	},
	'comments.delete': {
		method: 'DELETE',
		path: '/comments/{commentId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description: 'Deletes a comment.',
	},
	'ingredients.parse': {
		method: 'POST',
		path: '/parser/ingredients',
		body: 'json',
		riskLevel: 'read',
		description:
			'Splits lines such as "2 cups flour, sifted" into amount, unit, food and note, and finds the food and unit Mealie knows. Nothing is saved.',
	},
	'foods.list': {
		method: 'GET',
		path: '/foods',
		query: ['page', 'perPage', 'orderBy', 'orderDirection', 'search'],
		riskLevel: 'read',
		description:
			'Lists the foods that ingredients and shopping items can use, 50 at a time if perPage is left out.',
	},
	'foods.create': {
		method: 'POST',
		path: '/foods',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a food.',
	},
	'foods.listUnused': {
		method: 'GET',
		path: '/foods/empty',
		riskLevel: 'read',
		description: 'Lists the foods no recipe and no shopping item uses.',
	},
	'foods.merge': {
		method: 'PUT',
		path: '/foods/merge',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Puts one food in the place of another everywhere, and deletes the other one. The name, aliases, description and label of the deleted one are lost: add what is worth keeping with foods.update. Filters of cookbooks and meal plan rules that name the deleted one are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'foods.get': {
		method: 'GET',
		path: '/foods/{foodId}',
		riskLevel: 'read',
		description: 'Reads one food.',
	},
	'foods.update': {
		method: 'PUT',
		path: '/foods/{foodId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a food for all recipes that use it. The plugin reads it first, so values left out stay. Filters of cookbooks and meal plan rules that name the old name are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'foods.delete': {
		method: 'DELETE',
		path: '/foods/{foodId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a food. Recipes and shopping items that use it keep their amount and lose the name of the food, and it goes from the substitutions of other foods and recipes, so use foods.merge for one that is in use. Filters of cookbooks and meal plan rules that name it are not changed: they then find nothing by it, or with NOT every recipe. See cookbooks.list and mealPlanRules.list first.',
	},
	'units.list': {
		method: 'GET',
		path: '/units',
		query: ['page', 'perPage', 'orderBy', 'orderDirection', 'search'],
		riskLevel: 'read',
		description: 'Lists the units, 50 at a time if perPage is left out.',
	},
	'units.create': {
		method: 'POST',
		path: '/units',
		body: 'json',
		riskLevel: 'write',
		description: 'Adds a unit.',
	},
	'units.merge': {
		method: 'PUT',
		path: '/units/merge',
		body: 'json',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Puts one unit in the place of another everywhere, and deletes the other one.',
	},
	'units.get': {
		method: 'GET',
		path: '/units/{unitId}',
		riskLevel: 'read',
		description: 'Reads one unit.',
	},
	'units.update': {
		method: 'PUT',
		path: '/units/{unitId}',
		body: 'json',
		riskLevel: 'write',
		description:
			'Changes a unit for all recipes that use it. The plugin reads it first, so values left out stay.',
	},
	'units.delete': {
		method: 'DELETE',
		path: '/units/{unitId}',
		empty: true,
		riskLevel: 'destructive',
		irreversible: true,
		description:
			'Deletes a unit. Recipes and shopping items that use it keep their amount and lose the unit, so use units.merge for one that is in use.',
	},
	'recipes.getImage': {
		method: 'GET',
		path: '/media/recipes/{recipeId}/images/{file}',
		reply: 'file',
		accept: 'image/webp',
		riskLevel: 'read',
		description: 'Downloads the picture of a recipe as WebP.',
	},
	'recipes.getAsset': {
		method: 'GET',
		path: '/media/recipes/{recipeId}/assets/{file}',
		reply: 'file',
		accept: '*/*',
		riskLevel: 'read',
		description: 'Downloads a file that is attached to a recipe.',
	},
} as const satisfies Record<string, Route>;
