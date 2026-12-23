import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { ButtondownContext } from '../index';
import { routes } from './routes';
import {
	buttondownEndpointInputSchemas as inputs,
	buttondownEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<ButtondownContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Buttondown ' + id + ' input');
		// Hub stores its receiver IDs outside this plugin. Only the application can
		// identify manual receivers here. Hub removal uses the subscription contract.
		if (id === 'webhooks.remove' && 'hub' in ctx && ctx.hub) {
			const manual = ctx.options.manualWebhookIds;
			if (
				!Array.isArray(manual) ||
				!('id' in input.data) ||
				!manual.includes(input.data.id)
			)
				throw new Error(
					'Manage registered Buttondown receivers through Hub. Only explicitly listed manual receivers can be removed directly.',
				);
		}
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Buttondown ' +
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
	accounts: { me: operation('accounts.me') },
	advertisingUnits: {
		list: operation('advertisingUnits.list'),
		create: operation('advertisingUnits.create'),
		update: operation('advertisingUnits.update'),
		remove: operation('advertisingUnits.remove'),
	},
	advertisingSlots: {
		update: operation('advertisingSlots.update'),
	},
	attachments: {
		list: operation('attachments.list'),
		get: operation('attachments.get'),
		remove: operation('attachments.remove'),
	},
	automations: {
		list: operation('automations.list'),
		get: operation('automations.get'),
		analytics: operation('automations.analytics'),
	},
	books: {
		create: operation('books.create'),
		list: operation('books.list'),
		get: operation('books.get'),
		update: operation('books.update'),
		remove: operation('books.remove'),
	},
	bulkActions: { get: operation('bulkActions.get') },
	comments: {
		create: operation('comments.create'),
		list: operation('comments.list'),
		get: operation('comments.get'),
		update: operation('comments.update'),
		remove: operation('comments.remove'),
	},
	coupons: { list: operation('coupons.list') },
	emails: {
		create: operation('emails.create'),
		list: operation('emails.list'),
		update: operation('emails.update'),
		get: operation('emails.get'),
		remove: operation('emails.remove'),
		history: operation('emails.history'),
		historyBody: operation('emails.historyBody'),
		analytics: operation('emails.analytics'),
		renders: operation('emails.renders'),
		publish: operation('emails.publish'),
	},
	events: { list: operation('events.list'), get: operation('events.get') },
	exports: { list: operation('exports.list'), get: operation('exports.get') },
	externalFeeds: {
		list: operation('externalFeeds.list'),
		get: operation('externalFeeds.get'),
	},
	feeds: { items: operation('feeds.items') },
	forms: {
		create: operation('forms.create'),
		list: operation('forms.list'),
		get: operation('forms.get'),
		update: operation('forms.update'),
		remove: operation('forms.remove'),
	},
	images: {
		list: operation('images.list'),
		update: operation('images.update'),
		remove: operation('images.remove'),
	},
	imports: { list: operation('imports.list'), get: operation('imports.get') },
	newsletters: {
		list: operation('newsletters.list'),
		get: operation('newsletters.get'),
		sendingDomain: operation('newsletters.sendingDomain'),
		hostingDomain: operation('newsletters.hostingDomain'),
	},
	notes: {
		create: operation('notes.create'),
		list: operation('notes.list'),
		remove: operation('notes.remove'),
	},
	service: { ping: operation('service.ping') },
	prices: { list: operation('prices.list') },
	archives: { list: operation('archives.list') },
	segments: {
		create: operation('segments.create'),
		list: operation('segments.list'),
		get: operation('segments.get'),
		update: operation('segments.update'),
		remove: operation('segments.remove'),
	},
	snippets: {
		create: operation('snippets.create'),
		list: operation('snippets.list'),
		get: operation('snippets.get'),
		update: operation('snippets.update'),
		remove: operation('snippets.remove'),
	},
	subscribers: {
		create: operation('subscribers.create'),
		list: operation('subscribers.list'),
		get: operation('subscribers.get'),
		remove: operation('subscribers.remove'),
		update: operation('subscribers.update'),
		sendEmail: operation('subscribers.sendEmail'),
		referrals: operation('subscribers.referrals'),
		automations: operation('subscribers.automations'),
		updateAutomation: operation('subscribers.updateAutomation'),
	},
	surveyResponses: {
		list: operation('surveyResponses.list'),
		create: operation('surveyResponses.create'),
		update: operation('surveyResponses.update'),
	},
	surveys: {
		create: operation('surveys.create'),
		list: operation('surveys.list'),
		get: operation('surveys.get'),
		update: operation('surveys.update'),
		remove: operation('surveys.remove'),
	},
	tags: {
		create: operation('tags.create'),
		list: operation('tags.list'),
		get: operation('tags.get'),
		update: operation('tags.update'),
		remove: operation('tags.remove'),
		analytics: operation('tags.analytics'),
	},
	users: { list: operation('users.list'), get: operation('users.get') },
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		remove: operation('webhooks.remove'),
		attempts: operation('webhooks.attempts'),
		test: operation('webhooks.test'),
	},
};
