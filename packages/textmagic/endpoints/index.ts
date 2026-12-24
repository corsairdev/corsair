import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args, Route } from '../client';
import { send } from '../client';
import type { TextmagicContext } from '../index';
import { routes } from './routes';
import {
	textmagicEndpointInputSchemas as inputs,
	textmagicEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<TextmagicContext, Input<K>, Output<K>> {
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
				'Invalid Textmagic ' + id + ' input at ' + (where(field) || 'request'),
			);
		}
		// Every input schema is an object, so its parsed value is a record of fields.
		const raw = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				(riskLevel === 'read'
					? 'Textmagic ' + id + ' answered in an unexpected form at '
					: 'Textmagic accepted ' +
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
	account: {
		ping: operation('account.ping'),
		get: operation('account.get'),
		update: operation('account.update'),
		setAvatar: operation('account.setAvatar'),
		removeAvatar: operation('account.removeAvatar'),
		listTimezones: operation('account.listTimezones'),
		listCountries: operation('account.listCountries'),
		listInvoices: operation('account.listInvoices'),
	},
	alerts: {
		listBalanceOptions: operation('alerts.listBalanceOptions'),
		getBalance: operation('alerts.getBalance'),
		updateBalance: operation('alerts.updateBalance'),
		getInbound: operation('alerts.getInbound'),
		updateInbound: operation('alerts.updateInbound'),
		updateDesktop: operation('alerts.updateDesktop'),
	},
	callbacks: {
		get: operation('callbacks.get'),
		update: operation('callbacks.update'),
	},
	lookups: {
		phone: operation('lookups.phone'),
		email: operation('lookups.email'),
	},
	messages: {
		send: operation('messages.send'),
		getPrice: operation('messages.getPrice'),
		preview: operation('messages.preview'),
		list: operation('messages.list'),
		search: operation('messages.search'),
		listHistory: operation('messages.listHistory'),
		get: operation('messages.get'),
		remove: operation('messages.remove'),
		removeMany: operation('messages.removeMany'),
		removeAll: operation('messages.removeAll'),
		uploadAttachment: operation('messages.uploadAttachment'),
		uploadMms: operation('messages.uploadMms'),
	},
	bulks: {
		list: operation('bulks.list'),
		get: operation('bulks.get'),
	},
	sessions: {
		list: operation('sessions.list'),
		get: operation('sessions.get'),
		getStats: operation('sessions.getStats'),
		listMessages: operation('sessions.listMessages'),
		remove: operation('sessions.remove'),
		removeMany: operation('sessions.removeMany'),
	},
	schedules: {
		list: operation('schedules.list'),
		search: operation('schedules.search'),
		get: operation('schedules.get'),
		remove: operation('schedules.remove'),
		removeMany: operation('schedules.removeMany'),
	},
	replies: {
		list: operation('replies.list'),
		search: operation('replies.search'),
		get: operation('replies.get'),
		remove: operation('replies.remove'),
		removeMany: operation('replies.removeMany'),
	},
	chats: {
		list: operation('chats.list'),
		search: operation('chats.search'),
		searchByIds: operation('chats.searchByIds'),
		searchByRecipient: operation('chats.searchByRecipient'),
		get: operation('chats.get'),
		getByPhone: operation('chats.getByPhone'),
		listMessages: operation('chats.listMessages'),
		countUnread: operation('chats.countUnread'),
		setStatus: operation('chats.setStatus'),
		setPinned: operation('chats.setPinned'),
		setMuted: operation('chats.setMuted'),
		muteMany: operation('chats.muteMany'),
		unmuteMany: operation('chats.unmuteMany'),
		markUnread: operation('chats.markUnread'),
		markRead: operation('chats.markRead'),
		closeMany: operation('chats.closeMany'),
		closeRead: operation('chats.closeRead'),
		reopenMany: operation('chats.reopenMany'),
		removeMany: operation('chats.removeMany'),
		removeMessages: operation('chats.removeMessages'),
	},
	contacts: {
		list: operation('contacts.list'),
		search: operation('contacts.search'),
		suggest: operation('contacts.suggest'),
		listFavorites: operation('contacts.listFavorites'),
		get: operation('contacts.get'),
		getByPhone: operation('contacts.getByPhone'),
		listLists: operation('contacts.listLists'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		remove: operation('contacts.remove'),
		removeMany: operation('contacts.removeMany'),
		removeAll: operation('contacts.removeAll'),
		setAvatar: operation('contacts.setAvatar'),
		removeAvatar: operation('contacts.removeAvatar'),
		import: operation('contacts.import'),
		getImport: operation('contacts.getImport'),
	},
	blocks: {
		list: operation('blocks.list'),
		get: operation('blocks.get'),
		create: operation('blocks.create'),
		remove: operation('blocks.remove'),
		removeMany: operation('blocks.removeMany'),
	},
	unsubscribers: {
		list: operation('unsubscribers.list'),
		get: operation('unsubscribers.get'),
		create: operation('unsubscribers.create'),
	},
	notes: {
		list: operation('notes.list'),
		get: operation('notes.get'),
		create: operation('notes.create'),
		update: operation('notes.update'),
		remove: operation('notes.remove'),
		removeMany: operation('notes.removeMany'),
	},
	customFields: {
		list: operation('customFields.list'),
		get: operation('customFields.get'),
		create: operation('customFields.create'),
		update: operation('customFields.update'),
		setValue: operation('customFields.setValue'),
		remove: operation('customFields.remove'),
	},
	lists: {
		list: operation('lists.list'),
		search: operation('lists.search'),
		get: operation('lists.get'),
		create: operation('lists.create'),
		update: operation('lists.update'),
		remove: operation('lists.remove'),
		removeMany: operation('lists.removeMany'),
		listContacts: operation('lists.listContacts'),
		listContactIds: operation('lists.listContactIds'),
		addContacts: operation('lists.addContacts'),
		replaceContacts: operation('lists.replaceContacts'),
		removeContacts: operation('lists.removeContacts'),
		removeManyContacts: operation('lists.removeManyContacts'),
		setAvatar: operation('lists.setAvatar'),
		removeAvatar: operation('lists.removeAvatar'),
	},
	distributionLists: {
		list: operation('distributionLists.list'),
		get: operation('distributionLists.get'),
		create: operation('distributionLists.create'),
		update: operation('distributionLists.update'),
		remove: operation('distributionLists.remove'),
	},
	tags: {
		create: operation('tags.create'),
	},
	templates: {
		list: operation('templates.list'),
		search: operation('templates.search'),
		get: operation('templates.get'),
		create: operation('templates.create'),
		update: operation('templates.update'),
		remove: operation('templates.remove'),
		removeMany: operation('templates.removeMany'),
	},
	senders: {
		list: operation('senders.list'),
		getSettings: operation('senders.getSettings'),
		update: operation('senders.update'),
	},
	senderIds: {
		list: operation('senderIds.list'),
		get: operation('senderIds.get'),
		create: operation('senderIds.create'),
		remove: operation('senderIds.remove'),
	},
	numbers: {
		list: operation('numbers.list'),
		get: operation('numbers.get'),
		listAvailable: operation('numbers.listAvailable'),
		buy: operation('numbers.buy'),
		remove: operation('numbers.remove'),
	},
	subaccounts: {
		list: operation('subaccounts.list'),
		get: operation('subaccounts.get'),
		invite: operation('subaccounts.invite'),
		close: operation('subaccounts.close'),
	},
	emailCampaigns: {
		send: operation('emailCampaigns.send'),
		schedule: operation('emailCampaigns.schedule'),
		listSenders: operation('emailCampaigns.listSenders'),
	},
	stats: {
		getMessaging: operation('stats.getMessaging'),
		listSpending: operation('stats.listSpending'),
		getTotals: operation('stats.getTotals'),
	},
};
