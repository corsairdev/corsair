import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { FieldPulseContext } from '../index';
import { routes } from './routes';
import {
	fieldpulseEndpointInputSchemas as inputs,
	fieldpulseEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<FieldPulseContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid FieldPulse ' +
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
					? 'Invalid or empty FieldPulse ' + id + ' response.'
					: 'FieldPulse ' +
							id +
							': FieldPulse accepted the change, but its reply was not the documented one. Check the outcome before retrying.',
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
	jobs: {
		list: operation('jobs.list'),
		create: operation('jobs.create'),
		delete: operation('jobs.delete'),
		get: operation('jobs.get'),
		update: operation('jobs.update'),
		listQuickBooksClasses: operation('jobs.listQuickBooksClasses'),
		listStatuses: operation('jobs.listStatuses'),
		listStatusWorkflows: operation('jobs.listStatusWorkflows'),
	},
	assetCategories: {
		create: operation('assetCategories.create'),
		list: operation('assetCategories.list'),
		delete: operation('assetCategories.delete'),
		get: operation('assetCategories.get'),
		update: operation('assetCategories.update'),
	},
	assets: {
		create: operation('assets.create'),
		list: operation('assets.list'),
		delete: operation('assets.delete'),
		get: operation('assets.get'),
		update: operation('assets.update'),
	},
	comments: {
		create: operation('comments.create'),
		list: operation('comments.list'),
		delete: operation('comments.delete'),
		get: operation('comments.get'),
		update: operation('comments.update'),
	},
	companyProfiles: {
		get: operation('companyProfiles.get'),
		list: operation('companyProfiles.list'),
	},
	contracts: {
		get: operation('contracts.get'),
		list: operation('contracts.list'),
	},
	customFields: {
		create: operation('customFields.create'),
		list: operation('customFields.list'),
		delete: operation('customFields.delete'),
		get: operation('customFields.get'),
		update: operation('customFields.update'),
	},
	customerContacts: {
		create: operation('customerContacts.create'),
		list: operation('customerContacts.list'),
		delete: operation('customerContacts.delete'),
		get: operation('customerContacts.get'),
		update: operation('customerContacts.update'),
	},
	customers: {
		create: operation('customers.create'),
		list: operation('customers.list'),
		delete: operation('customers.delete'),
		get: operation('customers.get'),
		update: operation('customers.update'),
	},
	estimates: {
		create: operation('estimates.create'),
		list: operation('estimates.list'),
		delete: operation('estimates.delete'),
		get: operation('estimates.get'),
		update: operation('estimates.update'),
		listQuickBooksClasses: operation('estimates.listQuickBooksClasses'),
		listStatusWorkflows: operation('estimates.listStatusWorkflows'),
		listStatuses: operation('estimates.listStatuses'),
		updateLinesAndStatus: operation('estimates.updateLinesAndStatus'),
		updateAndEmail: operation('estimates.updateAndEmail'),
	},
	invoices: {
		create: operation('invoices.create'),
		list: operation('invoices.list'),
		delete: operation('invoices.delete'),
		get: operation('invoices.get'),
		update: operation('invoices.update'),
		listQuickBooksClasses: operation('invoices.listQuickBooksClasses'),
		listStatusWorkflows: operation('invoices.listStatusWorkflows'),
		listStatuses: operation('invoices.listStatuses'),
		updateLinePrices: operation('invoices.updateLinePrices'),
		updateLinesAndStatus: operation('invoices.updateLinesAndStatus'),
		updateAndEmail: operation('invoices.updateAndEmail'),
	},
	items: {
		create: operation('items.create'),
		list: operation('items.list'),
		get: operation('items.get'),
		update: operation('items.update'),
	},
	leadSources: { list: operation('leadSources.list') },
	locations: {
		create: operation('locations.create'),
		list: operation('locations.list'),
		delete: operation('locations.delete'),
		get: operation('locations.get'),
		update: operation('locations.update'),
	},
	maintenanceAgreements: {
		connectInvoice: operation('maintenanceAgreements.connectInvoice'),
		connectJob: operation('maintenanceAgreements.connectJob'),
		create: operation('maintenanceAgreements.create'),
		list: operation('maintenanceAgreements.list'),
		delete: operation('maintenanceAgreements.delete'),
		get: operation('maintenanceAgreements.get'),
		update: operation('maintenanceAgreements.update'),
		deleteServiceRoutine: operation(
			'maintenanceAgreements.deleteServiceRoutine',
		),
		disconnectInvoice: operation('maintenanceAgreements.disconnectInvoice'),
		disconnectJob: operation('maintenanceAgreements.disconnectJob'),
		replaceMessages: operation('maintenanceAgreements.replaceMessages'),
	},
	materialLists: {
		connectItems: operation('materialLists.connectItems'),
		connect: operation('materialLists.connect'),
		create: operation('materialLists.create'),
		delete: operation('materialLists.delete'),
		get: operation('materialLists.get'),
		update: operation('materialLists.update'),
		disconnect: operation('materialLists.disconnect'),
		list: operation('materialLists.list'),
	},
	payments: {
		create: operation('payments.create'),
		list: operation('payments.list'),
		delete: operation('payments.delete'),
		get: operation('payments.get'),
		update: operation('payments.update'),
	},
	pipelineStatuses: { list: operation('pipelineStatuses.list') },
	projects: {
		create: operation('projects.create'),
		list: operation('projects.list'),
		delete: operation('projects.delete'),
		get: operation('projects.get'),
		update: operation('projects.update'),
	},
	purchaseOrders: {
		create: operation('purchaseOrders.create'),
		list: operation('purchaseOrders.list'),
		delete: operation('purchaseOrders.delete'),
		get: operation('purchaseOrders.get'),
		update: operation('purchaseOrders.update'),
	},
	subtasks: {
		create: operation('subtasks.create'),
		list: operation('subtasks.list'),
		delete: operation('subtasks.delete'),
		get: operation('subtasks.get'),
		update: operation('subtasks.update'),
	},
	tags: {
		create: operation('tags.create'),
		list: operation('tags.list'),
		delete: operation('tags.delete'),
		get: operation('tags.get'),
		update: operation('tags.update'),
	},
	teams: { list: operation('teams.list') },
	timesheets: {
		create: operation('timesheets.create'),
		list: operation('timesheets.list'),
		delete: operation('timesheets.delete'),
		get: operation('timesheets.get'),
		update: operation('timesheets.update'),
	},
	users: {
		get: operation('users.get'),
		update: operation('users.update'),
		list: operation('users.list'),
	},
	vendors: { get: operation('vendors.get'), list: operation('vendors.list') },
	account: { getApiVersion: operation('account.getApiVersion') },
} as const;
