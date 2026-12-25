import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args } from '../client';
import { send } from '../client';
import type { OntraportContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	ontraportEndpointInputSchemas as inputs,
	ontraportEndpointOutputSchemas as outputs,
} from './types';

export type OperationId = keyof typeof routes;
type Input<K extends OperationId> = z.input<(typeof inputs)[K]>;
type Output<K extends OperationId> = z.output<(typeof outputs)[K]>;

/** The parts of a schema that lead to a field. */
type Node = {
	shape?: Record<string, Node>;
	element?: Node;
	unwrap?: () => Node;
};

/** Names a field as far as the schema declares it. The keys of a free-form record can be personal. */
function nameOf(schema: object, path: PropertyKey[] = []) {
	const names: PropertyKey[] = [];
	let node: Node | undefined = schema;
	for (const part of path) {
		while (node?.unwrap && !node.element) node = node.unwrap();
		node =
			typeof part === 'number' ? node?.element : node?.shape?.[String(part)];
		if (!node) break;
		names.push(part);
	}
	return names.join('.');
}

function operation<K extends OperationId>(
	id: K,
): CorsairEndpoint<OntraportContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const where =
				nameOf(inputs[id], input.error.issues[0]?.path) || 'request';
			throw new Error(`Invalid Ontraport ${id} input at ${where}`);
		}
		// Every input schema is an object, which TypeScript can't see through the indexed union.
		const reply = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(reply);
		if (!output.success) {
			// The change is made, and this call has nothing to tell.
			const route: Route = routes[id];
			if (route.empty) return null as Output<K>;
			const field =
				nameOf(outputs[id], output.error.issues[0]?.path) || 'the top level';
			throw new Error(
				route.riskLevel === 'read'
					? `Ontraport ${id} sent a reply this plugin does not recognise at ${field}.`
					: `Ontraport ${id}: the service made the change, but its reply was unexpected at ${field}. Check the outcome before retrying.`,
			);
		}
		// This ID picked the schema that just validated the value.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as OperationId[];

export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as {
	[K in OperationId]: Pick<(typeof routes)[K], 'description' | 'riskLevel'>;
};

export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as {
	[K in OperationId]: {
		input: (typeof inputs)[K];
		output: (typeof outputs)[K];
	};
};

export const endpoints = {
	objects: {
		list: operation('objects.list'),
		get: operation('objects.get'),
		listByTag: operation('objects.listByTag'),
		findByEmail: operation('objects.findByEmail'),
		getByUniqueId: operation('objects.getByUniqueId'),
		getFields: operation('objects.getFields'),
		count: operation('objects.count'),
		listSections: operation('objects.listSections'),
		create: operation('objects.create'),
		update: operation('objects.update'),
		saveOrUpdate: operation('objects.saveOrUpdate'),
		delete: operation('objects.delete'),
		deleteMany: operation('objects.deleteMany'),
		addFields: operation('objects.addFields'),
		updateFields: operation('objects.updateFields'),
		deleteField: operation('objects.deleteField'),
		addTags: operation('objects.addTags'),
		addTagsInBulk: operation('objects.addTagsInBulk'),
		addTagsByName: operation('objects.addTagsByName'),
		subscribe: operation('objects.subscribe'),
		addToSequences: operation('objects.addToSequences'),
		removeTags: operation('objects.removeTags'),
		removeTagsInBulk: operation('objects.removeTagsInBulk'),
		removeTagsByName: operation('objects.removeTagsByName'),
		unsubscribe: operation('objects.unsubscribe'),
		removeFromSequences: operation('objects.removeFromSequences'),
		pause: operation('objects.pause'),
		unpause: operation('objects.unpause'),
	},
	customObjects: {
		create: operation('customObjects.create'),
		update: operation('customObjects.update'),
		saveOrUpdate: operation('customObjects.saveOrUpdate'),
	},
	calendarEvents: {
		list: operation('calendarEvents.list'),
		get: operation('calendarEvents.get'),
		create: operation('calendarEvents.create'),
		update: operation('calendarEvents.update'),
		setGuestStatus: operation('calendarEvents.setGuestStatus'),
		removeGuest: operation('calendarEvents.removeGuest'),
		delete: operation('calendarEvents.delete'),
		listGuests: operation('calendarEvents.listGuests'),
		listPotentialGuests: operation('calendarEvents.listPotentialGuests'),
	},
	calendarTemplates: {
		list: operation('calendarTemplates.list'),
		get: operation('calendarTemplates.get'),
		create: operation('calendarTemplates.create'),
		update: operation('calendarTemplates.update'),
		delete: operation('calendarTemplates.delete'),
	},
	calendarEventTypes: {
		list: operation('calendarEventTypes.list'),
		get: operation('calendarEventTypes.get'),
		create: operation('calendarEventTypes.create'),
		delete: operation('calendarEventTypes.delete'),
	},
	automations: {
		list: operation('automations.list'),
		get: operation('automations.get'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		saveOrUpdate: operation('contacts.saveOrUpdate'),
		setConsent: operation('contacts.setConsent'),
		delete: operation('contacts.delete'),
		deleteMany: operation('contacts.deleteMany'),
	},
	commissions: {
		list: operation('commissions.list'),
		get: operation('commissions.get'),
	},
	creditCards: {
		list: operation('creditCards.list'),
		get: operation('creditCards.get'),
		setDefault: operation('creditCards.setDefault'),
	},
	forms: {
		list: operation('forms.list'),
		get: operation('forms.get'),
		getHtml: operation('forms.getHtml'),
		listBlocks: operation('forms.listBlocks'),
		listBlocksByName: operation('forms.listBlocksByName'),
		save: operation('forms.save'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		delete: operation('groups.delete'),
	},
	inboxes: {
		list: operation('inboxes.list'),
		get: operation('inboxes.get'),
		create: operation('inboxes.create'),
		update: operation('inboxes.update'),
		delete: operation('inboxes.delete'),
		deleteMany: operation('inboxes.deleteMany'),
	},
	channels: {
		list: operation('channels.list'),
		get: operation('channels.get'),
		create: operation('channels.create'),
		update: operation('channels.update'),
		delete: operation('channels.delete'),
		deleteMany: operation('channels.deleteMany'),
	},
	conversations: {
		list: operation('conversations.list'),
		get: operation('conversations.get'),
		create: operation('conversations.create'),
		listMessages: operation('conversations.listMessages'),
		getCounts: operation('conversations.getCounts'),
		open: operation('conversations.open'),
		close: operation('conversations.close'),
		markRead: operation('conversations.markRead'),
		markUnread: operation('conversations.markUnread'),
		markSpam: operation('conversations.markSpam'),
		unmarkSpam: operation('conversations.unmarkSpam'),
		delete: operation('conversations.delete'),
		deleteMany: operation('conversations.deleteMany'),
		saveDraft: operation('conversations.saveDraft'),
		send: operation('conversations.send'),
	},
	spamConversations: {
		list: operation('spamConversations.list'),
		get: operation('spamConversations.get'),
		restore: operation('spamConversations.restore'),
	},
	landingPages: {
		list: operation('landingPages.list'),
		get: operation('landingPages.get'),
		getHostedUrl: operation('landingPages.getHostedUrl'),
	},
	messages: {
		list: operation('messages.list'),
		get: operation('messages.get'),
		create: operation('messages.create'),
		update: operation('messages.update'),
		send: operation('messages.send'),
	},
	offers: {
		list: operation('offers.list'),
		get: operation('offers.get'),
		create: operation('offers.create'),
		update: operation('offers.update'),
	},
	openOrders: {
		list: operation('openOrders.list'),
		get: operation('openOrders.get'),
		getDetails: operation('openOrders.getDetails'),
		update: operation('openOrders.update'),
	},
	orders: {
		list: operation('orders.list'),
		get: operation('orders.get'),
		delete: operation('orders.delete'),
		deleteMany: operation('orders.deleteMany'),
	},
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
		create: operation('products.create'),
		update: operation('products.update'),
		delete: operation('products.delete'),
		deleteMany: operation('products.deleteMany'),
	},
	purchaseLogs: {
		list: operation('purchaseLogs.list'),
		get: operation('purchaseLogs.get'),
	},
	purchases: {
		list: operation('purchases.list'),
		get: operation('purchases.get'),
	},
	rules: {
		list: operation('rules.list'),
		get: operation('rules.get'),
		create: operation('rules.create'),
		update: operation('rules.update'),
		delete: operation('rules.delete'),
		deleteMany: operation('rules.deleteMany'),
	},
	sites: { list: operation('sites.list'), get: operation('sites.get') },
	siteMembers: {
		list: operation('siteMembers.list'),
		get: operation('siteMembers.get'),
	},
	transactions: {
		list: operation('transactions.list'),
		get: operation('transactions.get'),
		charge: operation('transactions.charge'),
		log: operation('transactions.log'),
		createInvoice: operation('transactions.createInvoice'),
		payInvoice: operation('transactions.payInvoice'),
		refund: operation('transactions.refund'),
		rerun: operation('transactions.rerun'),
		rerunCommissions: operation('transactions.rerunCommissions'),
		resendInvoice: operation('transactions.resendInvoice'),
		void: operation('transactions.void'),
		writeOff: operation('transactions.writeOff'),
		sendToCollections: operation('transactions.sendToCollections'),
		markDeclined: operation('transactions.markDeclined'),
		markPaid: operation('transactions.markPaid'),
		listInvoicePayments: operation('transactions.listInvoicePayments'),
	},
	tags: {
		list: operation('tags.list'),
		get: operation('tags.get'),
		create: operation('tags.create'),
		rename: operation('tags.rename'),
		delete: operation('tags.delete'),
		deleteMany: operation('tags.deleteMany'),
	},
	tagSubscribers: {
		list: operation('tagSubscribers.list'),
		get: operation('tagSubscribers.get'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		assign: operation('tasks.assign'),
		cancel: operation('tasks.cancel'),
		complete: operation('tasks.complete'),
		reschedule: operation('tasks.reschedule'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		subscribe: operation('webhooks.subscribe'),
		unsubscribe: operation('webhooks.unsubscribe'),
	},
	webhookLogs: {
		list: operation('webhookLogs.list'),
		get: operation('webhookLogs.get'),
	},
};
