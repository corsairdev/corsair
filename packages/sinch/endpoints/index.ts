import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SinchContext } from '../index';
import { routes } from './routes';
import {
	sinchEndpointInputSchemas as inputs,
	sinchEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SinchContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) throw new Error('Invalid Sinch ' + id + ' input');
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty Sinch ' +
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
	apps: {
		listApps: operation('apps.listApps'),
		getApp: operation('apps.getApp'),
	},
	messages: {
		sendMessage: operation('messages.sendMessage'),
		updateMessageMetadata: operation('messages.updateMessageMetadata'),
		getMessage: operation('messages.getMessage'),
		listMessages: operation('messages.listMessages'),
		listMessagesByChannelIdentity: operation(
			'messages.listMessagesByChannelIdentity',
		),
	},
	webhooks: {
		listWebhooks: operation('webhooks.listWebhooks'),
		createWebhook: operation('webhooks.createWebhook'),
		getWebhook: operation('webhooks.getWebhook'),
		updateWebhook: operation('webhooks.updateWebhook'),
	},
	consents: {
		getConsents: operation('consents.getConsents'),
		getConsentsAuditRecords: operation('consents.getConsentsAuditRecords'),
	},
	capability: { queryCapability: operation('capability.queryCapability') },
	contacts: {
		listContacts: operation('contacts.listContacts'),
		createContact: operation('contacts.createContact'),
		getContact: operation('contacts.getContact'),
		updateContact: operation('contacts.updateContact'),
		mergeContact: operation('contacts.mergeContact'),
		getChannelProfile: operation('contacts.getChannelProfile'),
		listIdentityConflicts: operation('contacts.listIdentityConflicts'),
	},
	conversations: {
		listConversations: operation('conversations.listConversations'),
		createConversation: operation('conversations.createConversation'),
		getConversation: operation('conversations.getConversation'),
		updateConversation: operation('conversations.updateConversation'),
		listRecentConversations: operation('conversations.listRecentConversations'),
	},
	events: {
		injectEvent: operation('events.injectEvent'),
		sendEvent: operation('events.sendEvent'),
	},
	transcoding: { transcodeMessage: operation('transcoding.transcodeMessage') },
	projectSettings: {
		getSettings: operation('projectSettings.getSettings'),
		createSettings: operation('projectSettings.createSettings'),
		updateSettings: operation('projectSettings.updateSettings'),
	},
};
