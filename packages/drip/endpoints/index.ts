import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client';
import type { DripContext } from '../index';
import { routes } from './routes';
import {
	dripEndpointInputSchemas as inputs,
	dripEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<DripContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Drip ' +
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
				'Invalid or empty Drip ' +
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
	batches: {
		upsertSubscribers: operation('batches.upsertSubscribers'),
		unsubscribe: operation('batches.unsubscribe'),
		recordEvents: operation('batches.recordEvents'),
		recordCarts: operation('batches.recordCarts'),
		recordLegacyOrders: operation('batches.recordLegacyOrders'),
		recordOrders: operation('batches.recordOrders'),
		recordProducts: operation('batches.recordProducts'),
	},
	accounts: {
		list: operation('accounts.list'),
		get: operation('accounts.get'),
	},
	broadcasts: {
		list: operation('broadcasts.list'),
		create: operation('broadcasts.create'),
		get: operation('broadcasts.get'),
		update: operation('broadcasts.update'),
		delete: operation('broadcasts.delete'),
		sendTest: operation('broadcasts.sendTest'),
		setAudience: operation('broadcasts.setAudience'),
		getAudience: operation('broadcasts.getAudience'),
		schedule: operation('broadcasts.schedule'),
		unschedule: operation('broadcasts.unschedule'),
	},
	campaigns: {
		list: operation('campaigns.list'),
		get: operation('campaigns.get'),
		activate: operation('campaigns.activate'),
		pause: operation('campaigns.pause'),
		listSubscribers: operation('campaigns.listSubscribers'),
		subscribe: operation('campaigns.subscribe'),
		listSubscriptions: operation('campaigns.listSubscriptions'),
	},
	customFields: { list: operation('customFields.list') },
	conversions: {
		list: operation('conversions.list'),
		get: operation('conversions.get'),
	},
	events: {
		record: operation('events.record'),
		listActions: operation('events.listActions'),
	},
	forms: { list: operation('forms.list'), get: operation('forms.get') },
	images: {
		list: operation('images.list'),
		get: operation('images.get'),
		importUrl: operation('images.importUrl'),
		upload: operation('images.upload'),
		rename: operation('images.rename'),
		delete: operation('images.delete'),
	},
	metrics: {
		email: operation('metrics.email'),
		links: operation('metrics.links'),
		listClickers: operation('metrics.listClickers'),
	},
	legacyOrders: {
		record: operation('legacyOrders.record'),
		recordRefund: operation('legacyOrders.recordRefund'),
	},
	segments: {
		list: operation('segments.list'),
		get: operation('segments.get'),
	},
	subscribers: {
		upsert: operation('subscribers.upsert'),
		list: operation('subscribers.list'),
		get: operation('subscribers.get'),
		removeFromCampaign: operation('subscribers.removeFromCampaign'),
		unsubscribeAll: operation('subscribers.unsubscribeAll'),
		delete: operation('subscribers.delete'),
	},
	tags: {
		list: operation('tags.list'),
		apply: operation('tags.apply'),
		remove: operation('tags.remove'),
	},
	users: { current: operation('users.current') },
	workflows: {
		list: operation('workflows.list'),
		get: operation('workflows.get'),
		getDetails: operation('workflows.getDetails'),
		getEmail: operation('workflows.getEmail'),
		activate: operation('workflows.activate'),
		pause: operation('workflows.pause'),
		start: operation('workflows.start'),
		removeSubscriber: operation('workflows.removeSubscriber'),
		listTriggers: operation('workflows.listTriggers'),
		createTrigger: operation('workflows.createTrigger'),
		updateTrigger: operation('workflows.updateTrigger'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
	},
	shopper: {
		recordCart: operation('shopper.recordCart'),
		recordOrder: operation('shopper.recordOrder'),
		recordProduct: operation('shopper.recordProduct'),
	},
};
