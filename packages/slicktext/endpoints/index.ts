import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SlicktextContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	slicktextEndpointInputSchemas as inputs,
	slicktextEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SlicktextContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid SlickText ${id} input at ${issue?.path.join('.') || 'request'}: ${issue?.message ?? 'not accepted'}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change, and the transport has already
		// refused an error, so any other answer means that it is done.
		if (!output.success && empty && riskLevel !== 'read')
			return null as Output<K>;
		if (!output.success) {
			const place = output.error.issues[0]?.path.join('.') || 'the top level';
			throw new Error(
				riskLevel === 'read'
					? `SlickText ${id} answered in a shape this operation does not know, at ${place}.`
					: `SlickText accepted ${id}, but its reply has a shape this operation does not know, at ${place}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	brand: { get: operation('brand.get'), getUsage: operation('brand.getUsage') },
	campaigns: {
		list: operation('campaigns.list'),
		createDraft: operation('campaigns.createDraft'),
		createAndSchedule: operation('campaigns.createAndSchedule'),
		createAndSend: operation('campaigns.createAndSend'),
		get: operation('campaigns.get'),
		update: operation('campaigns.update'),
		schedule: operation('campaigns.schedule'),
		send: operation('campaigns.send'),
		moveToDraft: operation('campaigns.moveToDraft'),
		delete: operation('campaigns.delete'),
	},
	contacts: {
		list: operation('contacts.list'),
		create: operation('contacts.create'),
		createWithOptInText: operation('contacts.createWithOptInText'),
		createSubscribed: operation('contacts.createSubscribed'),
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		setMobileNumber: operation('contacts.setMobileNumber'),
		setOptInStatus: operation('contacts.setOptInStatus'),
		delete: operation('contacts.delete'),
	},
	customFields: {
		list: operation('customFields.list'),
		create: operation('customFields.create'),
		get: operation('customFields.get'),
		update: operation('customFields.update'),
		delete: operation('customFields.delete'),
	},
	keywords: {
		list: operation('keywords.list'),
		get: operation('keywords.get'),
		delete: operation('keywords.delete'),
	},
	lists: {
		list: operation('lists.list'),
		create: operation('lists.create'),
		get: operation('lists.get'),
		update: operation('lists.update'),
		delete: operation('lists.delete'),
		countContacts: operation('lists.countContacts'),
		listContacts: operation('lists.listContacts'),
		addContacts: operation('lists.addContacts'),
		removeContacts: operation('lists.removeContacts'),
	},
	segments: {
		list: operation('segments.list'),
		get: operation('segments.get'),
		update: operation('segments.update'),
		delete: operation('segments.delete'),
		countContacts: operation('segments.countContacts'),
		listContacts: operation('segments.listContacts'),
	},
	messages: { list: operation('messages.list') },
	links: {
		list: operation('links.list'),
		create: operation('links.create'),
		get: operation('links.get'),
		update: operation('links.update'),
		delete: operation('links.delete'),
	},
	popups: {
		list: operation('popups.list'),
		get: operation('popups.get'),
		update: operation('popups.update'),
		setActive: operation('popups.setActive'),
		delete: operation('popups.delete'),
	},
	workflows: {
		list: operation('workflows.list'),
		get: operation('workflows.get'),
		update: operation('workflows.update'),
		setEntryRule: operation('workflows.setEntryRule'),
		setActive: operation('workflows.setActive'),
		delete: operation('workflows.delete'),
	},
	conversations: {
		list: operation('conversations.list'),
		get: operation('conversations.get'),
		update: operation('conversations.update'),
	},
	inboxTags: {
		list: operation('inboxTags.list'),
		get: operation('inboxTags.get'),
		update: operation('inboxTags.update'),
		delete: operation('inboxTags.delete'),
	},
	analytics: {
		countContacts: operation('analytics.countContacts'),
		getContactGrowth: operation('analytics.getContactGrowth'),
		getContactChanges: operation('analytics.getContactChanges'),
		getOptInChanges: operation('analytics.getOptInChanges'),
		getCampaigns: operation('analytics.getCampaigns'),
		getCampaign: operation('analytics.getCampaign'),
		getMessages: operation('analytics.getMessages'),
		getCredits: operation('analytics.getCredits'),
		getInboxUsers: operation('analytics.getInboxUsers'),
		getInboxTags: operation('analytics.getInboxTags'),
		getWorkflow: operation('analytics.getWorkflow'),
	},
};
