import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { WorkizContext } from '../index';
import { routes } from './routes';
import {
	workizEndpointInputSchemas as inputs,
	workizEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<WorkizContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Workiz ' +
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
					? 'Invalid or empty Workiz ' + id + ' response.'
					: 'Workiz ' +
							id +
							': Workiz accepted the change, but its reply was not the documented one. Check the outcome before retrying.',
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
	jobTypes: {
		list: operation('jobTypes.list'),
		create: operation('jobTypes.create'),
		get: operation('jobTypes.get'),
		update: operation('jobTypes.update'),
		disable: operation('jobTypes.disable'),
	},
	adGroups: {
		list: operation('adGroups.list'),
		create: operation('adGroups.create'),
		get: operation('adGroups.get'),
		update: operation('adGroups.update'),
		disable: operation('adGroups.disable'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
		addTag: operation('tasks.addTag'),
		removeTag: operation('tasks.removeTag'),
	},
	events: {
		list: operation('events.list'),
		create: operation('events.create'),
		get: operation('events.get'),
		update: operation('events.update'),
		delete: operation('events.delete'),
	},
	timeOff: {
		list: operation('timeOff.list'),
		create: operation('timeOff.create'),
		listUpcoming: operation('timeOff.listUpcoming'),
		get: operation('timeOff.get'),
		update: operation('timeOff.update'),
		delete: operation('timeOff.delete'),
	},
	clients: {
		list: operation('clients.list'),
		create: operation('clients.create'),
		get: operation('clients.get'),
		update: operation('clients.update'),
		delete: operation('clients.delete'),
		addTag: operation('clients.addTag'),
		removeTag: operation('clients.removeTag'),
	},
	clientNotes: {
		list: operation('clientNotes.list'),
		create: operation('clientNotes.create'),
		get: operation('clientNotes.get'),
		update: operation('clientNotes.update'),
		delete: operation('clientNotes.delete'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		update: operation('tags.update'),
		delete: operation('tags.delete'),
	},
	commissions: {
		list: operation('commissions.list'),
		listTotals: operation('commissions.listTotals'),
	},
	jobs: {
		list: operation('jobs.list'),
		create: operation('jobs.create'),
		get: operation('jobs.get'),
		update: operation('jobs.update'),
		addPayment: operation('jobs.addPayment'),
		attachFromLinks: operation('jobs.attachFromLinks'),
		addTag: operation('jobs.addTag'),
		removeTag: operation('jobs.removeTag'),
		addItems: operation('jobs.addItems'),
		updateItem: operation('jobs.updateItem'),
		removeItem: operation('jobs.removeItem'),
		listTeam: operation('jobs.listTeam'),
		assignTechnician: operation('jobs.assignTechnician'),
		setPrimaryTechnician: operation('jobs.setPrimaryTechnician'),
		removeTechnician: operation('jobs.removeTechnician'),
		attachFile: operation('jobs.attachFile'),
	},
	leads: {
		list: operation('leads.list'),
		create: operation('leads.create'),
		get: operation('leads.get'),
		update: operation('leads.update'),
		convertToJob: operation('leads.convertToJob'),
		reactivate: operation('leads.reactivate'),
		markLost: operation('leads.markLost'),
		attachFromLinks: operation('leads.attachFromLinks'),
		addTag: operation('leads.addTag'),
		removeTag: operation('leads.removeTag'),
		listTeam: operation('leads.listTeam'),
		assignTechnician: operation('leads.assignTechnician'),
		setPrimaryTechnician: operation('leads.setPrimaryTechnician'),
		removeTechnician: operation('leads.removeTechnician'),
		attachFile: operation('leads.attachFile'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		addJobTypes: operation('users.addJobTypes'),
		removeJobTypes: operation('users.removeJobTypes'),
	},
	items: {
		list: operation('items.list'),
		create: operation('items.create'),
		get: operation('items.get'),
		update: operation('items.update'),
		delete: operation('items.delete'),
		updateAndClearStock: operation('items.updateAndClearStock'),
	},
	franchises: {
		list: operation('franchises.list'),
		get: operation('franchises.get'),
	},
	leadStatuses: {
		list: operation('leadStatuses.list'),
		create: operation('leadStatuses.create'),
		delete: operation('leadStatuses.delete'),
	},
	itemCategories: {
		list: operation('itemCategories.list'),
		get: operation('itemCategories.get'),
	},
	invoices: {
		list: operation('invoices.list'),
		create: operation('invoices.create'),
		get: operation('invoices.get'),
		addPayment: operation('invoices.addPayment'),
		attachFromLinks: operation('invoices.attachFromLinks'),
		addItems: operation('invoices.addItems'),
		updateItem: operation('invoices.updateItem'),
		removeItem: operation('invoices.removeItem'),
		attachFile: operation('invoices.attachFile'),
	},
	timeSheets: {
		list: operation('timeSheets.list'),
		create: operation('timeSheets.create'),
		get: operation('timeSheets.get'),
		update: operation('timeSheets.update'),
		delete: operation('timeSheets.delete'),
	},
	itemCustomFields: {
		list: operation('itemCustomFields.list'),
		create: operation('itemCustomFields.create'),
		get: operation('itemCustomFields.get'),
		update: operation('itemCustomFields.update'),
		delete: operation('itemCustomFields.delete'),
	},
	inventories: {
		list: operation('inventories.list'),
		create: operation('inventories.create'),
		get: operation('inventories.get'),
		update: operation('inventories.update'),
		delete: operation('inventories.delete'),
		listStock: operation('inventories.listStock'),
		addStock: operation('inventories.addStock'),
		moveStock: operation('inventories.moveStock'),
		removeStock: operation('inventories.removeStock'),
	},
	itemBrands: {
		list: operation('itemBrands.list'),
		create: operation('itemBrands.create'),
		get: operation('itemBrands.get'),
		update: operation('itemBrands.update'),
		delete: operation('itemBrands.delete'),
	},
	search: { all: operation('search.all') },
	jobSubStatuses: {
		list: operation('jobSubStatuses.list'),
		create: operation('jobSubStatuses.create'),
		get: operation('jobSubStatuses.get'),
		update: operation('jobSubStatuses.update'),
		delete: operation('jobSubStatuses.delete'),
	},
	jobNotes: {
		list: operation('jobNotes.list'),
		create: operation('jobNotes.create'),
		get: operation('jobNotes.get'),
		update: operation('jobNotes.update'),
		delete: operation('jobNotes.delete'),
	},
	leadNotes: {
		list: operation('leadNotes.list'),
		create: operation('leadNotes.create'),
		get: operation('leadNotes.get'),
		update: operation('leadNotes.update'),
		delete: operation('leadNotes.delete'),
	},
	customFields: {
		list: operation('customFields.list'),
		create: operation('customFields.create'),
		get: operation('customFields.get'),
		update: operation('customFields.update'),
		delete: operation('customFields.delete'),
	},
	customFieldGroups: {
		list: operation('customFieldGroups.list'),
		create: operation('customFieldGroups.create'),
		get: operation('customFieldGroups.get'),
		update: operation('customFieldGroups.update'),
		delete: operation('customFieldGroups.delete'),
	},
	taxes: {
		list: operation('taxes.list'),
		create: operation('taxes.create'),
		get: operation('taxes.get'),
		disable: operation('taxes.disable'),
	},
	availability: {
		listSlots: operation('availability.listSlots'),
		listConflicts: operation('availability.listConflicts'),
	},
	calls: { list: operation('calls.list'), get: operation('calls.get') },
	conversations: { list: operation('conversations.list') },
	messages: {
		list: operation('messages.list'),
		send: operation('messages.send'),
		get: operation('messages.get'),
	},
	estimates: {
		list: operation('estimates.list'),
		create: operation('estimates.create'),
		get: operation('estimates.get'),
		update: operation('estimates.update'),
		delete: operation('estimates.delete'),
		addPayment: operation('estimates.addPayment'),
		attachFromLinks: operation('estimates.attachFromLinks'),
		addItems: operation('estimates.addItems'),
		updateItem: operation('estimates.updateItem'),
		removeItem: operation('estimates.removeItem'),
		setStatus: operation('estimates.setStatus'),
		attachFile: operation('estimates.attachFile'),
	},
	payments: {
		list: operation('payments.list'),
		get: operation('payments.get'),
	},
} as const;
