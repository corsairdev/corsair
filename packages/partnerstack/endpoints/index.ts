import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { PartnerStackContext } from '../index';
import { routes } from './routes';
import {
	partnerstackEndpointInputSchemas as inputs,
	partnerstackEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>([
	'meta',
	'metadata',
	'field_data',
	'fields',
]);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<PartnerStackContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid PartnerStack ' +
					id +
					' input at ' +
					(place(input.error.issues[0]?.path) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty PartnerStack ' + id + ' response.'
					: 'PartnerStack accepted ' +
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
	partnerships: {
		list: operation('partnerships.list'),
		get: operation('partnerships.get'),
		create: operation('partnerships.create'),
		invite: operation('partnerships.invite'),
		update: operation('partnerships.update'),
		changeProgram: operation('partnerships.changeProgram'),
		moveToGroup: operation('partnerships.moveToGroup'),
		changeTags: operation('partnerships.changeTags'),
		addMember: operation('partnerships.addMember'),
		archive: operation('partnerships.archive'),
	},
	partnerTeams: { get: operation('partnerTeams.get') },
	links: { list: operation('links.list') },
	groups: { list: operation('groups.list') },
	customers: {
		list: operation('customers.list'),
		get: operation('customers.get'),
		create: operation('customers.create'),
		update: operation('customers.update'),
		setDetails: operation('customers.setDetails'),
		relink: operation('customers.relink'),
		remove: operation('customers.remove'),
	},
	leads: {
		list: operation('leads.list'),
		get: operation('leads.get'),
		listFormTemplates: operation('leads.listFormTemplates'),
		create: operation('leads.create'),
		update: operation('leads.update'),
		changeStatus: operation('leads.changeStatus'),
		setDetails: operation('leads.setDetails'),
		reassign: operation('leads.reassign'),
		convert: operation('leads.convert'),
		archive: operation('leads.archive'),
	},
	deals: {
		list: operation('deals.list'),
		get: operation('deals.get'),
		listFormTemplates: operation('deals.listFormTemplates'),
		listFiles: operation('deals.listFiles'),
		getFile: operation('deals.getFile'),
		create: operation('deals.create'),
		update: operation('deals.update'),
		changeStage: operation('deals.changeStage'),
		setDetails: operation('deals.setDetails'),
		assign: operation('deals.assign'),
		convert: operation('deals.convert'),
		archive: operation('deals.archive'),
	},
	transactions: {
		list: operation('transactions.list'),
		create: operation('transactions.create'),
		remove: operation('transactions.remove'),
	},
	actions: {
		list: operation('actions.list'),
		create: operation('actions.create'),
		archive: operation('actions.archive'),
	},
	rewards: {
		list: operation('rewards.list'),
		create: operation('rewards.create'),
	},
	applications: {
		list: operation('applications.list'),
		create: operation('applications.create'),
		decide: operation('applications.decide'),
		decideMany: operation('applications.decideMany'),
	},
	formTemplates: { list: operation('formTemplates.list') },
	salesCycles: { listStages: operation('salesCycles.listStages') },
	productBooks: {
		list: operation('productBooks.list'),
		get: operation('productBooks.get'),
		create: operation('productBooks.create'),
		update: operation('productBooks.update'),
		remove: operation('productBooks.remove'),
	},
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
		create: operation('products.create'),
		update: operation('products.update'),
		remove: operation('products.remove'),
	},
	tiers: {
		list: operation('tiers.list'),
		get: operation('tiers.get'),
		create: operation('tiers.create'),
		rename: operation('tiers.rename'),
		replaceContent: operation('tiers.replaceContent'),
		listCollections: operation('tiers.listCollections'),
		getCollection: operation('tiers.getCollection'),
		createCollection: operation('tiers.createCollection'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		archive: operation('webhooks.archive'),
	},
	reports: {
		list: operation('reports.list'),
		get: operation('reports.get'),
		export: operation('reports.export'),
		getExport: operation('reports.getExport'),
		exportRecords: operation('reports.exportRecords'),
	},
};
