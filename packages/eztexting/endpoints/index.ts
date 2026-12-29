import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args, Route } from '../client';
import { send } from '../client';
import type { EztextingContext } from '../index';
import { routes } from './routes';
import {
	eztextingEndpointInputSchemas as inputs,
	eztextingEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// A key that is data, such as a phone number or an email address, stays out of the message.
const where = (path: readonly PropertyKey[] = []) =>
	path
		.map((part) =>
			typeof part === 'number' || /^[a-z_][\w.-]{0,63}$/i.test(String(part))
				? String(part)
				: '(key)',
		)
		.join('.');

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<EztextingContext, Input<K>, Output<K>> {
	const { riskLevel }: Route = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const issue = input.error.issues[0];
			const field =
				issue?.code === 'unrecognized_keys'
					? [...issue.path, ...issue.keys.slice(0, 1)]
					: issue?.path;
			throw new Error(
				'Invalid EZ Texting ' + id + ' input at ' + (where(field) || 'request'),
			);
		}
		// Every input schema is an object, so its parsed value is a record of fields.
		const raw = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				(riskLevel === 'read'
					? 'EZ Texting ' + id + ' answered in an unexpected form at '
					: 'EZ Texting accepted ' +
						id +
						', but its reply had an unexpected form at ') +
					(where(output.error.issues[0]?.path) || 'the top level') +
					'.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema picked by this id checked the value. Indexing widened its type.
		return output.data as Output<K>;
	};
}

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
	messages: {
		send: operation('messages.send'),
		list: operation('messages.list'),
		get: operation('messages.get'),
		remove: operation('messages.remove'),
		listScheduled: operation('messages.listScheduled'),
	},
	messageReports: {
		get: operation('messageReports.get'),
		listDelivery: operation('messageReports.listDelivery'),
		listEngagement: operation('messageReports.listEngagement'),
		listClicks: operation('messageReports.listClicks'),
	},
	conversations: {
		list: operation('conversations.list'),
		listMessages: operation('conversations.listMessages'),
		archive: operation('conversations.archive'),
		restore: operation('conversations.restore'),
		markRead: operation('conversations.markRead'),
		markUnread: operation('conversations.markUnread'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		save: operation('contacts.save'),
		saveMany: operation('contacts.saveMany'),
		remove: operation('contacts.remove'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		remove: operation('groups.remove'),
		addContacts: operation('groups.addContacts'),
		removeContacts: operation('groups.removeContacts'),
	},
	contactFields: {
		list: operation('contactFields.list'),
		create: operation('contactFields.create'),
		update: operation('contactFields.update'),
		remove: operation('contactFields.remove'),
	},
	blocks: {
		create: operation('blocks.create'),
	},
	templates: {
		list: operation('templates.list'),
		get: operation('templates.get'),
		create: operation('templates.create'),
		update: operation('templates.update'),
		remove: operation('templates.remove'),
	},
	media: {
		list: operation('media.list'),
		get: operation('media.get'),
		create: operation('media.create'),
		remove: operation('media.remove'),
	},
	keywords: {
		list: operation('keywords.list'),
		get: operation('keywords.get'),
		check: operation('keywords.check'),
		update: operation('keywords.update'),
		acquire: operation('keywords.acquire'),
		buy: operation('keywords.buy'),
		release: operation('keywords.release'),
	},
	credits: {
		get: operation('credits.get'),
		buy: operation('credits.buy'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
		remove: operation('webhooks.remove'),
	},
};
