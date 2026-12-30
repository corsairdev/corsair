import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { OnePageCRMContext } from '../index';
import { routes } from './routes';
import {
	onepagecrmEndpointInputSchemas as inputs,
	onepagecrmEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Corsair renews a refused sign-in for reads. A 401 means nothing ran, so a change is sent once more here.
async function authorized(
	ctx: OnePageCRMContext & { _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Parameters<typeof send>[2],
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError) ||
			error.status !== 401 ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OnePageCRMContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid OnePageCRM ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await authorized(
			ctx,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty OnePageCRM ' + id + ' response.'
					: 'OnePageCRM ' +
							id +
							': OnePageCRM accepted the change, but its reply was not the documented one. Check the outcome before retrying.',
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
	account: {
		getSettings: operation('account.getSettings'),
		listCountries: operation('account.listCountries'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		update: operation('users.update'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		delete: operation('contacts.delete'),
		deleteMany: operation('contacts.deleteMany'),
		listAll: operation('contacts.listAll'),
		listAllAfter: operation('contacts.listAllAfter'),
		addTag: operation('contacts.addTag'),
		removeTag: operation('contacts.removeTag'),
		setStatus: operation('contacts.setStatus'),
		setOwner: operation('contacts.setOwner'),
		star: operation('contacts.star'),
		unstar: operation('contacts.unstar'),
		closeSalesCycle: operation('contacts.closeSalesCycle'),
		forceCloseSalesCycle: operation('contacts.forceCloseSalesCycle'),
		reopenSalesCycle: operation('contacts.reopenSalesCycle'),
		moveOutOfCompany: operation('contacts.moveOutOfCompany'),
		deletePhoto: operation('contacts.deletePhoto'),
		saveToGoogleContacts: operation('contacts.saveToGoogleContacts'),
		listPinnedFiles: operation('contacts.listPinnedFiles'),
		restore: operation('contacts.restore'),
		setPhoto: operation('contacts.setPhoto'),
	},
	actionStream: {
		list: operation('actionStream.list'),
		listForTeam: operation('actionStream.listForTeam'),
	},
	relationships: {
		list: operation('relationships.list'),
		get: operation('relationships.get'),
		create: operation('relationships.create'),
		replace: operation('relationships.replace'),
		delete: operation('relationships.delete'),
		restore: operation('relationships.restore'),
	},
	relationshipTypes: {
		list: operation('relationshipTypes.list'),
		get: operation('relationshipTypes.get'),
		create: operation('relationshipTypes.create'),
		rename: operation('relationshipTypes.rename'),
		delete: operation('relationshipTypes.delete'),
	},
	companies: {
		list: operation('companies.list'),
		get: operation('companies.get'),
		update: operation('companies.update'),
		listLinkedContacts: operation('companies.listLinkedContacts'),
		linkContact: operation('companies.linkContact'),
		unlinkContact: operation('companies.unlinkContact'),
		syncStatus: operation('companies.syncStatus'),
		stopStatusSync: operation('companies.stopStatusSync'),
		listPinnedFiles: operation('companies.listPinnedFiles'),
		deleteLogo: operation('companies.deleteLogo'),
		setLogo: operation('companies.setLogo'),
	},
	deals: {
		list: operation('deals.list'),
		get: operation('deals.get'),
		create: operation('deals.create'),
		update: operation('deals.update'),
		delete: operation('deals.delete'),
	},
	pipelines: {
		list: operation('pipelines.list'),
		get: operation('pipelines.get'),
	},
	actions: {
		list: operation('actions.list'),
		get: operation('actions.get'),
		create: operation('actions.create'),
		update: operation('actions.update'),
		delete: operation('actions.delete'),
		complete: operation('actions.complete'),
		reopen: operation('actions.reopen'),
		unassign: operation('actions.unassign'),
		unlinkFromCalendar: operation('actions.unlinkFromCalendar'),
		makeNextAction: operation('actions.makeNextAction'),
		swapWithNextAction: operation('actions.swapWithNextAction'),
		restore: operation('actions.restore'),
	},
	notes: {
		list: operation('notes.list'),
		get: operation('notes.get'),
		create: operation('notes.create'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
		createAndNotify: operation('notes.createAndNotify'),
	},
	calls: {
		list: operation('calls.list'),
		get: operation('calls.get'),
		create: operation('calls.create'),
		update: operation('calls.update'),
		delete: operation('calls.delete'),
		listResults: operation('calls.listResults'),
		createAndNotify: operation('calls.createAndNotify'),
	},
	meetings: {
		list: operation('meetings.list'),
		get: operation('meetings.get'),
		create: operation('meetings.create'),
		update: operation('meetings.update'),
		delete: operation('meetings.delete'),
		createAndNotify: operation('meetings.createAndNotify'),
	},
	attachments: {
		addLink: operation('attachments.addLink'),
		rename: operation('attachments.rename'),
		pin: operation('attachments.pin'),
		unpin: operation('attachments.unpin'),
		delete: operation('attachments.delete'),
		upload: operation('attachments.upload'),
	},
	filters: { list: operation('filters.list'), run: operation('filters.run') },
	notifications: {
		list: operation('notifications.list'),
		get: operation('notifications.get'),
		markRead: operation('notifications.markRead'),
		markAllRead: operation('notifications.markAllRead'),
	},
	statuses: {
		list: operation('statuses.list'),
		get: operation('statuses.get'),
		create: operation('statuses.create'),
		update: operation('statuses.update'),
		delete: operation('statuses.delete'),
	},
	leadSources: {
		list: operation('leadSources.list'),
		get: operation('leadSources.get'),
		create: operation('leadSources.create'),
		update: operation('leadSources.update'),
		delete: operation('leadSources.delete'),
	},
	contactFields: {
		list: operation('contactFields.list'),
		get: operation('contactFields.get'),
		create: operation('contactFields.create'),
		update: operation('contactFields.update'),
		delete: operation('contactFields.delete'),
		replaceChoices: operation('contactFields.replaceChoices'),
	},
	companyFields: {
		list: operation('companyFields.list'),
		get: operation('companyFields.get'),
		create: operation('companyFields.create'),
		update: operation('companyFields.update'),
		delete: operation('companyFields.delete'),
		replaceChoices: operation('companyFields.replaceChoices'),
	},
	dealFields: {
		list: operation('dealFields.list'),
		get: operation('dealFields.get'),
		create: operation('dealFields.create'),
		update: operation('dealFields.update'),
		delete: operation('dealFields.delete'),
		replaceChoices: operation('dealFields.replaceChoices'),
	},
	predefinedActions: {
		list: operation('predefinedActions.list'),
		get: operation('predefinedActions.get'),
		create: operation('predefinedActions.create'),
		update: operation('predefinedActions.update'),
		delete: operation('predefinedActions.delete'),
	},
	predefinedActionGroups: {
		list: operation('predefinedActionGroups.list'),
		get: operation('predefinedActionGroups.get'),
		create: operation('predefinedActionGroups.create'),
		update: operation('predefinedActionGroups.update'),
		delete: operation('predefinedActionGroups.delete'),
	},
	predefinedItems: {
		list: operation('predefinedItems.list'),
		get: operation('predefinedItems.get'),
		create: operation('predefinedItems.create'),
		update: operation('predefinedItems.update'),
		delete: operation('predefinedItems.delete'),
	},
	predefinedItemGroups: {
		list: operation('predefinedItemGroups.list'),
		get: operation('predefinedItemGroups.get'),
		create: operation('predefinedItemGroups.create'),
		delete: operation('predefinedItemGroups.delete'),
	},
	webhookSubscriptions: {
		list: operation('webhookSubscriptions.list'),
		get: operation('webhookSubscriptions.get'),
		delete: operation('webhookSubscriptions.delete'),
	},
} as const;
