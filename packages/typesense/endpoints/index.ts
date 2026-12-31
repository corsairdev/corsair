import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { TypesenseContext } from '../index';
import { routes } from './routes';
import {
	typesenseEndpointInputSchemas as inputs,
	typesenseEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>([
	'data',
	'document',
	'metadata',
	'model_config',
]);
// Here the whole body is the customer's.
const ownBodies = new Set<string>([
	'documents.create',
	'documents.update',
	'documents.import',
	'documents.updateMany',
]);
function place(id: string, path: PropertyKey[] = []) {
	const end = path.findIndex((part, i) =>
		i === 0 && part === 'body' ? ownBodies.has(id) : ownKeys.has(part),
	);
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
// Only the plugin's own rules have a text of their own. It says what to give instead.
function reason(issue?: { code: string; message: string }) {
	return issue?.code === 'custom' && issue.message !== 'Invalid input'
		? '. ' + issue.message
		: '';
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<TypesenseContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Typesense ' +
					id +
					' input at ' +
					(place(id, input.error.issues[0]?.path) || 'request') +
					reason(input.error.issues[0]),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Typesense ' + id + ' response.'
					: 'Typesense accepted ' +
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
	collections: {
		list: operation('collections.list'),
		get: operation('collections.get'),
		create: operation('collections.create'),
		update: operation('collections.update'),
		remove: operation('collections.remove'),
		listSchemaChanges: operation('collections.listSchemaChanges'),
	},
	documents: {
		search: operation('documents.search'),
		searchMany: operation('documents.searchMany'),
		get: operation('documents.get'),
		export: operation('documents.export'),
		create: operation('documents.create'),
		update: operation('documents.update'),
		import: operation('documents.import'),
		updateMany: operation('documents.updateMany'),
		remove: operation('documents.remove'),
		removeMany: operation('documents.removeMany'),
	},
	aliases: {
		list: operation('aliases.list'),
		get: operation('aliases.get'),
		save: operation('aliases.save'),
		remove: operation('aliases.remove'),
	},
	synonyms: {
		list: operation('synonyms.list'),
		get: operation('synonyms.get'),
		save: operation('synonyms.save'),
		remove: operation('synonyms.remove'),
		listItems: operation('synonyms.listItems'),
		getItem: operation('synonyms.getItem'),
		saveItem: operation('synonyms.saveItem'),
		removeItem: operation('synonyms.removeItem'),
	},
	curations: {
		list: operation('curations.list'),
		get: operation('curations.get'),
		save: operation('curations.save'),
		remove: operation('curations.remove'),
		listItems: operation('curations.listItems'),
		getItem: operation('curations.getItem'),
		saveItem: operation('curations.saveItem'),
		removeItem: operation('curations.removeItem'),
	},
	stopwords: {
		list: operation('stopwords.list'),
		get: operation('stopwords.get'),
		save: operation('stopwords.save'),
		remove: operation('stopwords.remove'),
	},
	presets: {
		list: operation('presets.list'),
		get: operation('presets.get'),
		save: operation('presets.save'),
		remove: operation('presets.remove'),
	},
	stemming: {
		list: operation('stemming.list'),
		get: operation('stemming.get'),
		import: operation('stemming.import'),
	},
	keys: {
		list: operation('keys.list'),
		get: operation('keys.get'),
		create: operation('keys.create'),
		remove: operation('keys.remove'),
	},
	analytics: {
		listRules: operation('analytics.listRules'),
		getRule: operation('analytics.getRule'),
		createRules: operation('analytics.createRules'),
		saveRule: operation('analytics.saveRule'),
		removeRule: operation('analytics.removeRule'),
		createEvent: operation('analytics.createEvent'),
		listEvents: operation('analytics.listEvents'),
		getStatus: operation('analytics.getStatus'),
		flush: operation('analytics.flush'),
	},
	conversationModels: {
		list: operation('conversationModels.list'),
		get: operation('conversationModels.get'),
		create: operation('conversationModels.create'),
		update: operation('conversationModels.update'),
		remove: operation('conversationModels.remove'),
	},
	searchModels: {
		list: operation('searchModels.list'),
		get: operation('searchModels.get'),
		create: operation('searchModels.create'),
		update: operation('searchModels.update'),
		remove: operation('searchModels.remove'),
	},
	server: {
		getHealth: operation('server.getHealth'),
		getMetrics: operation('server.getMetrics'),
		getStats: operation('server.getStats'),
		getInfo: operation('server.getInfo'),
		clearCache: operation('server.clearCache'),
		compact: operation('server.compact'),
		createSnapshot: operation('server.createSnapshot'),
		startElection: operation('server.startElection'),
		setSlowLog: operation('server.setSlowLog'),
	},
};
