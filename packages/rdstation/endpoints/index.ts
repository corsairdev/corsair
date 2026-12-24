import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { RdstationContext } from '../index';
import { routes } from './routes';
import {
	rdstationEndpointInputSchemas as inputs,
	rdstationEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<RdstationContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid RD Station ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await sendAuthorized(
			ctx,
			id,
			// The selected route determines the JSON shape. Validate it before accessing its fields.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty RD Station ' + id + ' response.'
					: 'RD Station accepted ' +
							id +
							', but its reply was unexpected. Check the outcome before retrying.',
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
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
	subscriptions: {
		create: operation('subscriptions.create'),
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		replace: operation('subscriptions.replace'),
		delete: operation('subscriptions.delete'),
	},
	contacts: {
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		replaceTags: operation('contacts.replaceTags'),
		delete: operation('contacts.delete'),
		addTags: operation('contacts.addTags'),
		listEvents: operation('contacts.listEvents'),
	},
	funnels: {
		get: operation('funnels.get'),
		update: operation('funnels.update'),
	},
	segments: {
		listContacts: operation('segments.listContacts'),
		list: operation('segments.list'),
	},
	workflows: {
		addLeads: operation('workflows.addLeads'),
		list: operation('workflows.list'),
		get: operation('workflows.get'),
	},
	analytics: {
		emails: operation('analytics.emails'),
		workflowEmails: operation('analytics.workflowEmails'),
		funnel: operation('analytics.funnel'),
		conversions: operation('analytics.conversions'),
	},
	events: {
		convert: operation('events.convert'),
		markOpportunity: operation('events.markOpportunity'),
		recordSale: operation('events.recordSale'),
		loseOpportunity: operation('events.loseOpportunity'),
		startCheckout: operation('events.startCheckout'),
		abandonCart: operation('events.abandonCart'),
		placeOrder: operation('events.placeOrder'),
		markOrderPaid: operation('events.markOrderPaid'),
		cancelOrder: operation('events.cancelOrder'),
		recordRefund: operation('events.recordRefund'),
		fulfillOrder: operation('events.fulfillOrder'),
		deliverShipment: operation('events.deliverShipment'),
		startChat: operation('events.startChat'),
		finishChat: operation('events.finishChat'),
		finishCall: operation('events.finishCall'),
		startPlayback: operation('events.startPlayback'),
		stopPlayback: operation('events.stopPlayback'),
		submitBatch: operation('events.submitBatch'),
	},
	conversions: { submitWithKey: operation('conversions.submitWithKey') },
	catalogs: {
		list: operation('catalogs.list'),
		get: operation('catalogs.get'),
		create: operation('catalogs.create'),
		update: operation('catalogs.update'),
		delete: operation('catalogs.delete'),
	},
	fields: {
		list: operation('fields.list'),
		create: operation('fields.create'),
		update: operation('fields.update'),
		delete: operation('fields.delete'),
	},
	emails: { list: operation('emails.list'), get: operation('emails.get') },
	landingPages: { list: operation('landingPages.list') },
	popups: { list: operation('popups.list') },
	forms: { list: operation('forms.list') },
	campaigns: {
		list: operation('campaigns.list'),
		get: operation('campaigns.get'),
		listItems: operation('campaigns.listItems'),
	},
};
