import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { OptimizelyContext } from '../index';
import { routes } from './routes';
import {
	optimizelyEndpointInputSchemas as inputs,
	optimizelyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OptimizelyContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Optimizely ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await sendAuthorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Optimizely ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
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
	attributes: {
		create: operation('attributes.create'),
		list: operation('attributes.list'),
		get: operation('attributes.get'),
		update: operation('attributes.update'),
		archive: operation('attributes.archive'),
		updateDescription: operation('attributes.updateDescription'),
	},
	attribution: { getVisitor: operation('attribution.getVisitor') },
	audiences: {
		list: operation('audiences.list'),
		create: operation('audiences.create'),
		get: operation('audiences.get'),
		update: operation('audiences.update'),
		updateDescription: operation('audiences.updateDescription'),
	},
	billing: {
		usage: operation('billing.usage'),
		summary: operation('billing.summary'),
		plan: operation('billing.plan'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		create: operation('campaigns.create'),
		archive: operation('campaigns.archive'),
		update: operation('campaigns.update'),
		get: operation('campaigns.get'),
		results: operation('campaigns.results'),
		shareResults: operation('campaigns.shareResults'),
		exportResults: operation('campaigns.exportResults'),
		updateDescription: operation('campaigns.updateDescription'),
	},
	changes: { list: operation('changes.list') },
	events: { list: operation('events.list'), get: operation('events.get') },
	experiments: {
		list: operation('experiments.list'),
		create: operation('experiments.create'),
		update: operation('experiments.update'),
		archive: operation('experiments.archive'),
		get: operation('experiments.get'),
		results: operation('experiments.results'),
		shareResults: operation('experiments.shareResults'),
		timeSeries: operation('experiments.timeSeries'),
		exportResults: operation('experiments.exportResults'),
		updateDescription: operation('experiments.updateDescription'),
	},
	sections: {
		create: operation('sections.create'),
		list: operation('sections.list'),
		get: operation('sections.get'),
		update: operation('sections.update'),
		archive: operation('sections.archive'),
	},
	extensions: {
		list: operation('extensions.list'),
		create: operation('extensions.create'),
		update: operation('extensions.update'),
		archive: operation('extensions.archive'),
		get: operation('extensions.get'),
		updateDescription: operation('extensions.updateDescription'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		get: operation('groups.get'),
		archive: operation('groups.archive'),
		update: operation('groups.update'),
	},
	privacy: {
		listBySource: operation('privacy.listBySource'),
		update: operation('privacy.update'),
		postUpdate: operation('privacy.postUpdate'),
		create: operation('privacy.create'),
		list: operation('privacy.list'),
		get: operation('privacy.get'),
	},
	listAttributes: {
		create: operation('listAttributes.create'),
		list: operation('listAttributes.list'),
		update: operation('listAttributes.update'),
		get: operation('listAttributes.get'),
		archive: operation('listAttributes.archive'),
		updateDescription: operation('listAttributes.updateDescription'),
	},
	pages: {
		list: operation('pages.list'),
		create: operation('pages.create'),
		archive: operation('pages.archive'),
		get: operation('pages.get'),
		update: operation('pages.update'),
	},
	pageEvents: {
		create: operation('pageEvents.create'),
		update: operation('pageEvents.update'),
		archive: operation('pageEvents.archive'),
	},
	projects: {
		create: operation('projects.create'),
		list: operation('projects.list'),
		update: operation('projects.update'),
		get: operation('projects.get'),
		updateDescription: operation('projects.updateDescription'),
	},
	customEvents: {
		create: operation('customEvents.create'),
		archive: operation('customEvents.archive'),
		update: operation('customEvents.update'),
	},
	revisions: { compare: operation('revisions.compare') },
	search: { query: operation('search.query') },
	environments: {
		list: operation('environments.list'),
		create: operation('environments.create'),
		archive: operation('environments.archive'),
		get: operation('environments.get'),
		update: operation('environments.update'),
		datafile: operation('environments.datafile'),
		updateDescription: operation('environments.updateDescription'),
	},
	features: {
		list: operation('features.list'),
		create: operation('features.create'),
		archive: operation('features.archive'),
		get: operation('features.get'),
		update: operation('features.update'),
		updateDescription: operation('features.updateDescription'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		remove: operation('webhooks.remove'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
	},
};
