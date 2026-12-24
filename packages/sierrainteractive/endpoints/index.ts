import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SierraInteractiveContext } from '../index';
import { routes } from './routes';
import {
	sierrainteractiveEndpointInputSchemas as inputs,
	sierrainteractiveEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SierraInteractiveContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid SierraInteractive ' +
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
					? 'Invalid or empty Sierra Interactive ' + id + ' response.'
					: 'Sierra Interactive ' +
							id +
							': Sierra Interactive accepted the change, but its reply was not the documented one. Check the outcome before retrying.',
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
	users: { list: operation('users.list'), get: operation('users.get') },
	leads: {
		find: operation('leads.find'),
		get: operation('leads.get'),
		create: operation('leads.create'),
		update: operation('leads.update'),
		sendPasswordReset: operation('leads.sendPasswordReset'),
		addNote: operation('leads.addNote'),
		listNotes: operation('leads.listNotes'),
		logSiteVisit: operation('leads.logSiteVisit'),
		logPropertyView: operation('leads.logPropertyView'),
		requestInfo: operation('leads.requestInfo'),
		requestShowing: operation('leads.requestShowing'),
		listSources: operation('leads.listSources'),
		listTags: operation('leads.listTags'),
		createAndWelcome: operation('leads.createAndWelcome'),
		addNoteAndNotify: operation('leads.addNoteAndNotify'),
		requestInfoAndReply: operation('leads.requestInfoAndReply'),
		requestShowingAndReply: operation('leads.requestShowingAndReply'),
	},
	leadPonds: {
		list: operation('leadPonds.list'),
		get: operation('leadPonds.get'),
	},
	tasks: {
		listForLead: operation('tasks.listForLead'),
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
		get: operation('tasks.get'),
		find: operation('tasks.find'),
	},
	savedListings: {
		list: operation('savedListings.list'),
		add: operation('savedListings.add'),
		remove: operation('savedListings.remove'),
	},
	listings: { listPriceChanges: operation('listings.listPriceChanges') },
	savedSearches: {
		list: operation('savedSearches.list'),
		get: operation('savedSearches.get'),
		delete: operation('savedSearches.delete'),
	},
	agents: { find: operation('agents.find') },
	offices: { find: operation('offices.find') },
	actionPlans: { get: operation('actionPlans.get') },
	phoneCalls: { get: operation('phoneCalls.get') },
	webhookSubscriptions: {
		list: operation('webhookSubscriptions.list'),
		create: operation('webhookSubscriptions.create'),
		delete: operation('webhookSubscriptions.delete'),
	},
} as const;
