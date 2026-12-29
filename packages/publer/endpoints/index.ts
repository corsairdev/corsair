import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PublerContext } from '../index';
import { routes } from './routes';
import {
	publerEndpointInputSchemas as inputs,
	publerEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PublerContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Publer ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Publer ' + id + ' response.'
					: 'Publer accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	users: { me: operation('users.me') },
	workspaces: {
		list: operation('workspaces.list'),
		get: operation('workspaces.get'),
		listSignatures: operation('workspaces.listSignatures'),
		listMediaOptions: operation('workspaces.listMediaOptions'),
	},
	accounts: {
		list: operation('accounts.list'),
		get: operation('accounts.get'),
	},
	posts: {
		list: operation('posts.list'),
		get: operation('posts.get'),
		schedule: operation('posts.schedule'),
		scheduleRecurring: operation('posts.scheduleRecurring'),
		publish: operation('posts.publish'),
		saveDrafts: operation('posts.saveDrafts'),
		saveIdeas: operation('posts.saveIdeas'),
		update: operation('posts.update'),
		reschedule: operation('posts.reschedule'),
		changeState: operation('posts.changeState'),
		publishNow: operation('posts.publishNow'),
		remove: operation('posts.remove'),
		removePublished: operation('posts.removePublished'),
	},
	jobs: { get: operation('jobs.get') },
	links: { preview: operation('links.preview') },
	labels: {
		list: operation('labels.list'),
		listByType: operation('labels.listByType'),
		update: operation('labels.update'),
		remove: operation('labels.remove'),
	},
	media: {
		list: operation('media.list'),
		get: operation('media.get'),
		upload: operation('media.upload'),
		importFromUrl: operation('media.importFromUrl'),
		update: operation('media.update'),
		listFolders: operation('media.listFolders'),
		createFolder: operation('media.createFolder'),
		updateFolder: operation('media.updateFolder'),
		removeFolder: operation('media.removeFolder'),
		moveToFolder: operation('media.moveToFolder'),
	},
	sounds: { list: operation('sounds.list'), get: operation('sounds.get') },
	locations: {
		searchFacebook: operation('locations.searchFacebook'),
		searchInstagram: operation('locations.searchInstagram'),
		searchThreads: operation('locations.searchThreads'),
	},
	analytics: {
		listCharts: operation('analytics.listCharts'),
		getChartData: operation('analytics.getChartData'),
		listPostInsights: operation('analytics.listPostInsights'),
		listHashtags: operation('analytics.listHashtags'),
		listHashtagPosts: operation('analytics.listHashtagPosts'),
		getBestTimes: operation('analytics.getBestTimes'),
		listMembers: operation('analytics.listMembers'),
		export: operation('analytics.export'),
	},
	competitors: {
		list: operation('competitors.list'),
		getAnalytics: operation('competitors.getAnalytics'),
	},
};
