import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { QuoContext } from '../index';
import { routes } from './routes';
import {
	quoEndpointInputSchemas as inputs,
	quoEndpointOutputSchemas as outputs,
} from './types';

type Op = keyof typeof routes;
type Input<K extends Op> = z.input<(typeof inputs)[K]>;
type Output<K extends Op> = z.output<(typeof outputs)[K]>;
function operation<K extends Op>(
	id: K,
): CorsairEndpoint<QuoContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const checked = inputs[id].safeParse(args);
		if (!checked.success) throw new Error('Invalid Quo input for ' + id);
		const raw = await send(ctx.key, routes[id], checked.data);
		const result = outputs[id].safeParse(raw);
		if (!result.success)
			throw new Error(
				'Invalid Quo response for ' +
					id +
					(routes[id].riskLevel === 'read'
						? '.'
						: '. Check the outcome before retrying.'),
			);
		// Indexing by the same operation selects its matching result type.
		return result.data as Output<K>;
	};
}
export const endpoints = {
	calls: {
		listCalls: operation('calls.listCalls'),
		getCall: operation('calls.getCall'),
		getCallRecordings: operation('calls.getCallRecordings'),
		getCallTags: operation('calls.getCallTags'),
		getCallTranscripts: operation('calls.getCallTranscripts'),
	},
	contacts: {
		listContacts: operation('contacts.listContacts'),
		createContact: operation('contacts.createContact'),
		searchContacts: operation('contacts.searchContacts'),
		getContact: operation('contacts.getContact'),
		deleteContact: operation('contacts.deleteContact'),
		updateContact: operation('contacts.updateContact'),
		listContactNotes: operation('contacts.listContactNotes'),
		createContactNote: operation('contacts.createContactNote'),
		getContactNote: operation('contacts.getContactNote'),
		deleteContactNote: operation('contacts.deleteContactNote'),
		updateContactNote: operation('contacts.updateContactNote'),
		listContactProperties: operation('contacts.listContactProperties'),
		createContactProperty: operation('contacts.createContactProperty'),
		getContactProperty: operation('contacts.getContactProperty'),
		updateContactProperty: operation('contacts.updateContactProperty'),
		deleteContactProperty: operation('contacts.deleteContactProperty'),
		listContactShares: operation('contacts.listContactShares'),
		updateContactShares: operation('contacts.updateContactShares'),
	},
	conversations: {
		listConversations: operation('conversations.listConversations'),
		markConversationAsRead: operation('conversations.markConversationAsRead'),
		markConversationAsDone: operation('conversations.markConversationAsDone'),
		markConversationAsOpen: operation('conversations.markConversationAsOpen'),
	},
	deals: {
		list: operation('deals.list'),
		create: operation('deals.create'),
		get: operation('deals.get'),
		update: operation('deals.update'),
		delete: operation('deals.delete'),
	},
	messages: {
		listMessages: operation('messages.listMessages'),
		sendMessage: operation('messages.sendMessage'),
		getMessage: operation('messages.getMessage'),
		retryMessage: operation('messages.retryMessage'),
	},
	organization: { getOrganization: operation('organization.getOrganization') },
	phoneNumbers: {
		listPhoneNumbers: operation('phoneNumbers.listPhoneNumbers'),
		getPhoneNumber: operation('phoneNumbers.getPhoneNumber'),
		updatePhoneNumber: operation('phoneNumbers.updatePhoneNumber'),
		getAvailablePhoneNumbersBase: operation(
			'phoneNumbers.getAvailablePhoneNumbersBase',
		),
		getPhoneNumberSettings: operation('phoneNumbers.getPhoneNumberSettings'),
		updatePhoneNumberSettings: operation(
			'phoneNumbers.updatePhoneNumberSettings',
		),
		listPhoneNumberUsers: operation('phoneNumbers.listPhoneNumberUsers'),
	},
	salesPipelines: {
		list: operation('salesPipelines.list'),
		get: operation('salesPipelines.get'),
		listStatuses: operation('salesPipelines.listStatuses'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
		updateStatus: operation('tasks.updateStatus'),
		linkConversation: operation('tasks.linkConversation'),
		unlinkConversation: operation('tasks.unlinkConversation'),
		assignUser: operation('tasks.assignUser'),
		unassignUser: operation('tasks.unassignUser'),
		updateDueDate: operation('tasks.updateDueDate'),
		deleteDueDate: operation('tasks.deleteDueDate'),
	},
	users: {
		listUsers: operation('users.listUsers'),
		getUser: operation('users.getUser'),
		listUserPhoneNumbers: operation('users.listUserPhoneNumbers'),
	},
	webhooks: {
		listWebhooks: operation('webhooks.listWebhooks'),
		getWebhook: operation('webhooks.getWebhook'),
		updateWebhook: operation('webhooks.updateWebhook'),
		deleteWebhook: operation('webhooks.deleteWebhook'),
		listWebhookDeliveries: operation('webhooks.listWebhookDeliveries'),
		getWebhookDelivery: operation('webhooks.getWebhookDelivery'),
		retryWebhookDelivery: operation('webhooks.retryWebhookDelivery'),
		sendTestWebhookEvent: operation('webhooks.sendTestWebhookEvent'),
	},
};

// The operation keys are the same in all three static maps. Preserve each
// schema's concrete type when projecting those maps through Object.entries.
const names = Object.keys(routes) as Op[];
export const endpointMeta = Object.fromEntries(
	names.map((id) => [
		id,
		{ description: routes[id].description, riskLevel: routes[id].riskLevel },
	]),
) as { [K in Op]: Pick<(typeof routes)[K], 'riskLevel' | 'description'> };
export const endpointSchemas = Object.fromEntries(
	names.map((id) => [
		id,
		{
			input: inputs[id],
			output: outputs[id],
			description: routes[id].description,
		},
	]),
) as {
	[K in Op]: {
		input: (typeof inputs)[K];
		output: (typeof outputs)[K];
		description: string;
	};
};
