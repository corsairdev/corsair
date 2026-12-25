import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { MealieContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	mealieEndpointInputSchemas as inputs,
	mealieEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names a field. A key that someone made up can be personal, so only a plain name is repeated. */
const named = (keys: readonly PropertyKey[]) =>
	keys
		.map((key) => (/^[A-Za-z0-9_]{1,40}$/.test(String(key)) ? key : '[name]'))
		.join('.');

/** Nothing, or an object or a list with nothing in it. */
const done = (raw: unknown) =>
	typeof raw === 'object' && Object.keys(raw ?? {}).length === 0;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MealieContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			const why =
				issue?.code === 'unrecognized_keys'
					? `there is no field ${issue.keys.map((key) => named([key])).join(', ')}`
					: (issue?.message ?? 'not accepted');
			throw new Error(
				`Invalid Mealie ${id} input at ${named(issue?.path ?? []) || 'request'}: ${why}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Anything but nothing or the
		// reply that is known to mean "done" could be a refusal.
		if (!output.success && empty && riskLevel !== 'read' && done(raw))
			return null as Output<K>;
		if (!output.success) {
			const place =
				named(output.error.issues[0]?.path ?? []) || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `Mealie ${id} answered in a shape this operation does not know, at ${place}.`
					: `Mealie accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	server: { getInfo: operation('server.getInfo') },
	users: { getMe: operation('users.getMe') },
	ratings: {
		list: operation('ratings.list'),
		get: operation('ratings.get'),
		set: operation('ratings.set'),
	},
	favorites: {
		list: operation('favorites.list'),
		add: operation('favorites.add'),
		remove: operation('favorites.remove'),
	},
	cookbooks: {
		list: operation('cookbooks.list'),
		create: operation('cookbooks.create'),
		get: operation('cookbooks.get'),
		update: operation('cookbooks.update'),
		setPublic: operation('cookbooks.setPublic'),
		delete: operation('cookbooks.delete'),
		exportPdf: operation('cookbooks.exportPdf'),
	},
	household: {
		get: operation('household.get'),
		listMembers: operation('household.listMembers'),
		getPreferences: operation('household.getPreferences'),
		updatePreferences: operation('household.updatePreferences'),
		getStatistics: operation('household.getStatistics'),
	},
	recipes: {
		getLastMade: operation('recipes.getLastMade'),
		exportPdf: operation('recipes.exportPdf'),
		previewUrl: operation('recipes.previewUrl'),
		createFromData: operation('recipes.createFromData'),
		createFromUrl: operation('recipes.createFromUrl'),
		createFromUrls: operation('recipes.createFromUrls'),
		list: operation('recipes.list'),
		create: operation('recipes.create'),
		suggest: operation('recipes.suggest'),
		get: operation('recipes.get'),
		update: operation('recipes.update'),
		setIngredients: operation('recipes.setIngredients'),
		setInstructions: operation('recipes.setInstructions'),
		setNotes: operation('recipes.setNotes'),
		setOrganizers: operation('recipes.setOrganizers'),
		setSettings: operation('recipes.setSettings'),
		delete: operation('recipes.delete'),
		duplicate: operation('recipes.duplicate'),
		setLastMade: operation('recipes.setLastMade'),
		setImageFromUrl: operation('recipes.setImageFromUrl'),
		uploadImage: operation('recipes.uploadImage'),
		deleteImage: operation('recipes.deleteImage'),
		addAsset: operation('recipes.addAsset'),
		addAssetFromUrl: operation('recipes.addAssetFromUrl'),
		addTags: operation('recipes.addTags'),
		addCategories: operation('recipes.addCategories'),
		deleteMany: operation('recipes.deleteMany'),
		getImage: operation('recipes.getImage'),
		getAsset: operation('recipes.getAsset'),
	},
	shoppingLists: {
		list: operation('shoppingLists.list'),
		create: operation('shoppingLists.create'),
		get: operation('shoppingLists.get'),
		rename: operation('shoppingLists.rename'),
		delete: operation('shoppingLists.delete'),
		addRecipes: operation('shoppingLists.addRecipes'),
		removeRecipe: operation('shoppingLists.removeRecipe'),
	},
	shoppingItems: {
		list: operation('shoppingItems.list'),
		setChecked: operation('shoppingItems.setChecked'),
		delete: operation('shoppingItems.delete'),
		create: operation('shoppingItems.create'),
		get: operation('shoppingItems.get'),
		update: operation('shoppingItems.update'),
	},
	mealPlanRules: {
		list: operation('mealPlanRules.list'),
		create: operation('mealPlanRules.create'),
		get: operation('mealPlanRules.get'),
		update: operation('mealPlanRules.update'),
		delete: operation('mealPlanRules.delete'),
	},
	mealPlans: {
		list: operation('mealPlans.list'),
		create: operation('mealPlans.create'),
		listToday: operation('mealPlans.listToday'),
		createRandom: operation('mealPlans.createRandom'),
		reorder: operation('mealPlans.reorder'),
		get: operation('mealPlans.get'),
		update: operation('mealPlans.update'),
		delete: operation('mealPlans.delete'),
	},
	group: {
		listHouseholds: operation('group.listHouseholds'),
		get: operation('group.get'),
		listMembers: operation('group.listMembers'),
		getStorage: operation('group.getStorage'),
	},
	reports: {
		list: operation('reports.list'),
		get: operation('reports.get'),
		delete: operation('reports.delete'),
	},
	labels: {
		list: operation('labels.list'),
		create: operation('labels.create'),
		listUnused: operation('labels.listUnused'),
		merge: operation('labels.merge'),
		get: operation('labels.get'),
		update: operation('labels.update'),
		delete: operation('labels.delete'),
	},
	comments: {
		listForRecipe: operation('comments.listForRecipe'),
		list: operation('comments.list'),
		create: operation('comments.create'),
		get: operation('comments.get'),
		update: operation('comments.update'),
		delete: operation('comments.delete'),
	},
	timeline: {
		list: operation('timeline.list'),
		create: operation('timeline.create'),
		get: operation('timeline.get'),
		update: operation('timeline.update'),
		delete: operation('timeline.delete'),
	},
	categories: {
		list: operation('categories.list'),
		create: operation('categories.create'),
		listUnused: operation('categories.listUnused'),
		merge: operation('categories.merge'),
		get: operation('categories.get'),
		rename: operation('categories.rename'),
		delete: operation('categories.delete'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		listUnused: operation('tags.listUnused'),
		merge: operation('tags.merge'),
		get: operation('tags.get'),
		rename: operation('tags.rename'),
		delete: operation('tags.delete'),
	},
	tools: {
		list: operation('tools.list'),
		create: operation('tools.create'),
		listUnused: operation('tools.listUnused'),
		merge: operation('tools.merge'),
		get: operation('tools.get'),
		update: operation('tools.update'),
		delete: operation('tools.delete'),
	},
	shareLinks: {
		list: operation('shareLinks.list'),
		create: operation('shareLinks.create'),
		get: operation('shareLinks.get'),
		delete: operation('shareLinks.delete'),
	},
	ingredients: { parse: operation('ingredients.parse') },
	foods: {
		list: operation('foods.list'),
		create: operation('foods.create'),
		listUnused: operation('foods.listUnused'),
		merge: operation('foods.merge'),
		get: operation('foods.get'),
		update: operation('foods.update'),
		delete: operation('foods.delete'),
	},
	units: {
		list: operation('units.list'),
		create: operation('units.create'),
		merge: operation('units.merge'),
		get: operation('units.get'),
		update: operation('units.update'),
		delete: operation('units.delete'),
	},
};
