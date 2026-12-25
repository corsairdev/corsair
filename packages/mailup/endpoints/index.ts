import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { MailupContext } from '../index';
import { addAttachment, fileMeta, fileSchemas } from './files';
import type { Route } from './routes';
import { routes } from './routes';
import {
	mailupEndpointInputSchemas as inputs,
	mailupEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || names.includes(JSON.stringify(part) + ':')
					? String(part)
					: '*',
			)
			.join('.') || 'request'
	);
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<MailupContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid MailUp ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.',
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// Every input schema is an object. The client reads the fields its route names.
			input.data as Record<string, unknown>,
		);
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty MailUp ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'MailUp accepted ' + id + ', but its reply was unexpected at ') +
					place(outputs[id], output.error?.issues[0]) +
					'.' +
					(routes[id].riskLevel === 'read'
						? ''
						: ' Check the outcome before retrying.'),
			);
		// The schema chosen by this ID checked the value. Indexing by it widened the type.
		return output.data as Output<K>;
	};
}

// Object.keys and Object.fromEntries widen every key to string. Both maps are built
// from the routes themselves, so no operation can be missing or extra.
const ids = Object.keys(routes) as Id[];
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

export const endpoints = {
	account: {
		get: operation('account.get'),
		getDetails: operation('account.getDetails'),
	},
	lists: {
		list: operation('lists.list'),
		get: operation('lists.get'),
		create: operation('lists.create'),
		delete: operation('lists.delete'),
		listCountries: operation('lists.listCountries'),
		listTimezones: operation('lists.listTimezones'),
		listTemplates: operation('lists.listTemplates'),
		getTemplate: operation('lists.getTemplate'),
		countRecipients: operation('lists.countRecipients'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		update: operation('groups.update'),
		empty: operation('groups.empty'),
		delete: operation('groups.delete'),
		listRecipients: operation('groups.listRecipients'),
		countRecipients: operation('groups.countRecipients'),
	},
	recipients: {
		find: operation('recipients.find'),
		get: operation('recipients.get'),
		listSubscribed: operation('recipients.listSubscribed'),
		listUnsubscribed: operation('recipients.listUnsubscribed'),
		listPending: operation('recipients.listPending'),
		listSubscriptions: operation('recipients.listSubscriptions'),
		listGroups: operation('recipients.listGroups'),
		add: operation('recipients.add'),
		addWithConfirmation: operation('recipients.addWithConfirmation'),
		addToGroup: operation('recipients.addToGroup'),
		importToList: operation('recipients.importToList'),
		importToGroup: operation('recipients.importToGroup'),
		importAsUnsubscribed: operation('recipients.importAsUnsubscribed'),
		update: operation('recipients.update'),
		subscribe: operation('recipients.subscribe'),
		unsubscribe: operation('recipients.unsubscribe'),
		unsubscribeFromLists: operation('recipients.unsubscribeFromLists'),
		joinGroup: operation('recipients.joinGroup'),
		leaveGroup: operation('recipients.leaveGroup'),
		deleteFromList: operation('recipients.deleteFromList'),
		deleteEverywhere: operation('recipients.deleteEverywhere'),
	},
	recipientFields: { list: operation('recipientFields.list') },
	imports: {
		list: operation('imports.list'),
		get: operation('imports.get'),
		getStatus: operation('imports.getStatus'),
	},
	messages: {
		list: operation('messages.list'),
		listAll: operation('messages.listAll'),
		listPublished: operation('messages.listPublished'),
		listArchived: operation('messages.listArchived'),
		get: operation('messages.get'),
		create: operation('messages.create'),
		createFromTemplate: operation('messages.createFromTemplate'),
		copy: operation('messages.copy'),
		update: operation('messages.update'),
		setOnlineVisibility: operation('messages.setOnlineVisibility'),
		delete: operation('messages.delete'),
		sendToList: operation('messages.sendToList'),
		sendToGroup: operation('messages.sendToGroup'),
		sendToRecipient: operation('messages.sendToRecipient'),
		listSendHistory: operation('messages.listSendHistory'),
	},
	messageAttachments: {
		list: operation('messageAttachments.list'),
		delete: operation('messageAttachments.delete'),
		add: addAttachment,
	},
	messageTags: {
		list: operation('messageTags.list'),
		create: operation('messageTags.create'),
		rename: operation('messageTags.rename'),
		delete: operation('messageTags.delete'),
	},
	sendings: {
		listRunning: operation('sendings.listRunning'),
		listScheduled: operation('sendings.listScheduled'),
		listOnHold: operation('sendings.listOnHold'),
		getEarliestTime: operation('sendings.getEarliestTime'),
		schedule: operation('sendings.schedule'),
		start: operation('sendings.start'),
		stop: operation('sendings.stop'),
		delete: operation('sendings.delete'),
	},
	smsSendings: {
		listRunning: operation('smsSendings.listRunning'),
		listScheduled: operation('smsSendings.listScheduled'),
		listOnHold: operation('smsSendings.listOnHold'),
		getEarliestTime: operation('smsSendings.getEarliestTime'),
		schedule: operation('smsSendings.schedule'),
		start: operation('smsSendings.start'),
	},
	trustedSenders: {
		list: operation('trustedSenders.list'),
		request: operation('trustedSenders.request'),
	},
	smsMessages: {
		list: operation('smsMessages.list'),
		get: operation('smsMessages.get'),
		create: operation('smsMessages.create'),
		update: operation('smsMessages.update'),
		delete: operation('smsMessages.delete'),
		sendToList: operation('smsMessages.sendToList'),
		sendToGroup: operation('smsMessages.sendToGroup'),
		sendToRecipient: operation('smsMessages.sendToRecipient'),
		getReport: operation('smsMessages.getReport'),
		listReportDetails: operation('smsMessages.listReportDetails'),
	},
	smsRecipients: {
		listSubscribed: operation('smsRecipients.listSubscribed'),
		listUnsubscribed: operation('smsRecipients.listUnsubscribed'),
		add: operation('smsRecipients.add'),
		subscribe: operation('smsRecipients.subscribe'),
		unsubscribe: operation('smsRecipients.unsubscribe'),
	},
	messageStats: {
		countRecipients: operation('messageStats.countRecipients'),
		countViews: operation('messageStats.countViews'),
		countClicks: operation('messageStats.countClicks'),
		countBounces: operation('messageStats.countBounces'),
		countUnsubscriptions: operation('messageStats.countUnsubscriptions'),
		listRecipients: operation('messageStats.listRecipients'),
		listViews: operation('messageStats.listViews'),
		listClicks: operation('messageStats.listClicks'),
		listLinks: operation('messageStats.listLinks'),
		listLinkClicks: operation('messageStats.listLinkClicks'),
		listBounces: operation('messageStats.listBounces'),
		listUnsubscriptions: operation('messageStats.listUnsubscriptions'),
	},
	recipientStats: {
		listDeliveries: operation('recipientStats.listDeliveries'),
		listViews: operation('recipientStats.listViews'),
		listClicks: operation('recipientStats.listClicks'),
		listBounces: operation('recipientStats.listBounces'),
		listUnsubscriptions: operation('recipientStats.listUnsubscriptions'),
	},
};
