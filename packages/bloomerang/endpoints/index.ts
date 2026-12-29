import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { BloomerangContext } from '../index';
import { routes } from './routes';
import {
	bloomerangEndpointInputSchemas as inputs,
	bloomerangEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<BloomerangContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Bloomerang ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Bloomerang ' +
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
	users: {
		getDatabase: operation('users.getDatabase'),
		current: operation('users.current'),
		list: operation('users.list'),
		search: operation('users.search'),
	},
	funds: {
		list: operation('funds.list'),
		create: operation('funds.create'),
		get: operation('funds.get'),
		update: operation('funds.update'),
	},
	emailInterests: {
		list: operation('emailInterests.list'),
		get: operation('emailInterests.get'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		create: operation('campaigns.create'),
		get: operation('campaigns.get'),
		update: operation('campaigns.update'),
		refreshSummaries: operation('campaigns.refreshSummaries'),
	},
	appeals: {
		list: operation('appeals.list'),
		create: operation('appeals.create'),
		get: operation('appeals.get'),
		update: operation('appeals.update'),
	},
	tributes: {
		list: operation('tributes.list'),
		create: operation('tributes.create'),
		get: operation('tributes.get'),
		update: operation('tributes.update'),
		search: operation('tributes.search'),
	},
	processors: {
		list: operation('processors.list'),
		get: operation('processors.get'),
	},
	relationships: {
		create: operation('relationships.create'),
		get: operation('relationships.get'),
		update: operation('relationships.update'),
		remove: operation('relationships.remove'),
	},
	relationshipRoles: {
		list: operation('relationshipRoles.list'),
		get: operation('relationshipRoles.get'),
	},
	constituents: {
		list: operation('constituents.list'),
		create: operation('constituents.create'),
		findDuplicates: operation('constituents.findDuplicates'),
		checkDuplicates: operation('constituents.checkDuplicates'),
		merge: operation('constituents.merge'),
		search: operation('constituents.search'),
		get: operation('constituents.get'),
		update: operation('constituents.update'),
		remove: operation('constituents.remove'),
		listRelationships: operation('constituents.listRelationships'),
		listTimeline: operation('constituents.listTimeline'),
		updateCommunicationSettings: operation(
			'constituents.updateCommunicationSettings',
		),
	},
	households: {
		list: operation('households.list'),
		create: operation('households.create'),
		get: operation('households.get'),
		remove: operation('households.remove'),
		update: operation('households.update'),
		updateCommunicationSettings: operation(
			'households.updateCommunicationSettings',
		),
	},
	addresses: {
		list: operation('addresses.list'),
		create: operation('addresses.create'),
		get: operation('addresses.get'),
		update: operation('addresses.update'),
		remove: operation('addresses.remove'),
	},
	emailAddresses: {
		create: operation('emailAddresses.create'),
		get: operation('emailAddresses.get'),
		update: operation('emailAddresses.update'),
		remove: operation('emailAddresses.remove'),
		list: operation('emailAddresses.list'),
	},
	phones: {
		list: operation('phones.list'),
		create: operation('phones.create'),
		get: operation('phones.get'),
		update: operation('phones.update'),
		remove: operation('phones.remove'),
	},
	interactions: {
		list: operation('interactions.list'),
		create: operation('interactions.create'),
		get: operation('interactions.get'),
		update: operation('interactions.update'),
		remove: operation('interactions.remove'),
	},
	pledges: {
		listInstallments: operation('pledges.listInstallments'),
		previewInstallments: operation('pledges.previewInstallments'),
		listPayments: operation('pledges.listPayments'),
		listPaymentFailures: operation('pledges.listPaymentFailures'),
		writeOff: operation('pledges.writeOff'),
	},
	transactions: {
		list: operation('transactions.list'),
		create: operation('transactions.create'),
		get: operation('transactions.get'),
		update: operation('transactions.update'),
		remove: operation('transactions.remove'),
		listDesignations: operation('transactions.listDesignations'),
		getDesignation: operation('transactions.getDesignation'),
	},
	softCredits: {
		list: operation('softCredits.list'),
		create: operation('softCredits.create'),
		get: operation('softCredits.get'),
		update: operation('softCredits.update'),
		remove: operation('softCredits.remove'),
	},
	refunds: {
		list: operation('refunds.list'),
		create: operation('refunds.create'),
		get: operation('refunds.get'),
		update: operation('refunds.update'),
		remove: operation('refunds.remove'),
	},
	notes: {
		list: operation('notes.list'),
		create: operation('notes.create'),
		get: operation('notes.get'),
		update: operation('notes.update'),
		remove: operation('notes.remove'),
	},
	walletItems: {
		list: operation('walletItems.list'),
		create: operation('walletItems.create'),
		get: operation('walletItems.get'),
		remove: operation('walletItems.remove'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		remove: operation('tasks.remove'),
		complete: operation('tasks.complete'),
		createAndNotify: operation('tasks.createAndNotify'),
	},
	customFields: {
		listCategories: operation('customFields.listCategories'),
		list: operation('customFields.list'),
		listValues: operation('customFields.listValues'),
		getValues: operation('customFields.getValues'),
	},
	groups: { list: operation('groups.list') },
};
