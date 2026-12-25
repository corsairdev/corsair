import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args, Route } from '../client';
import { send } from '../client';
import type { TawktoContext } from '../index';
import { routes } from './routes';
import {
	tawktoEndpointInputSchemas as inputs,
	tawktoEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<TawktoContext, Input<K>, Output<K>> {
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
				'Invalid tawk.to ' + id + ' input at ' + (where(field) || 'request'),
			);
		}
		// Every input schema is an object, so its parsed value is a record of fields.
		const raw = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				(riskLevel === 'read'
					? 'tawk.to ' + id + ' answered in an unexpected form at '
					: 'tawk.to accepted ' +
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
	properties: {
		createSite: operation('properties.createSite'),
		get: operation('properties.get'),
		list: operation('properties.list'),
	},
	widgets: {
		create: operation('widgets.create'),
		addCard: operation('widgets.addCard'),
		removeCard: operation('widgets.removeCard'),
		updateCard: operation('widgets.updateCard'),
		get: operation('widgets.get'),
		getGlobalSettings: operation('widgets.getGlobalSettings'),
		updateGlobalSettings: operation('widgets.updateGlobalSettings'),
		remove: operation('widgets.remove'),
		update: operation('widgets.update'),
	},
	agents: {
		get: operation('agents.get'),
		me: operation('agents.me'),
	},
	members: {
		list: operation('members.list'),
		listInvites: operation('members.listInvites'),
		invite: operation('members.invite'),
		updateInvite: operation('members.updateInvite'),
		revokeInvite: operation('members.revokeInvite'),
		enable: operation('members.enable'),
		disable: operation('members.disable'),
		updateRole: operation('members.updateRole'),
		remove: operation('members.remove'),
		updateAccess: operation('members.updateAccess'),
	},
	people: {
		create: operation('people.create'),
		get: operation('people.get'),
		list: operation('people.list'),
		search: operation('people.search'),
		update: operation('people.update'),
		changeExternalUser: operation('people.changeExternalUser'),
		setExternalUser: operation('people.setExternalUser'),
		addEmail: operation('people.addEmail'),
		updateEmail: operation('people.updateEmail'),
		setPrimaryEmail: operation('people.setPrimaryEmail'),
		removeEmail: operation('people.removeEmail'),
		addPhone: operation('people.addPhone'),
		updatePhone: operation('people.updatePhone'),
		setPrimaryPhone: operation('people.setPrimaryPhone'),
		removePhone: operation('people.removePhone'),
		addTag: operation('people.addTag'),
		removeTag: operation('people.removeTag'),
		linkOrganization: operation('people.linkOrganization'),
		unlinkOrganization: operation('people.unlinkOrganization'),
	},
	attributes: {
		list: operation('attributes.list'),
		listInternal: operation('attributes.listInternal'),
		create: operation('attributes.create'),
		update: operation('attributes.update'),
		remove: operation('attributes.remove'),
		addOption: operation('attributes.addOption'),
		updateOption: operation('attributes.updateOption'),
		removeOption: operation('attributes.removeOption'),
	},
	organizations: {
		create: operation('organizations.create'),
		get: operation('organizations.get'),
		list: operation('organizations.list'),
		update: operation('organizations.update'),
		addEmail: operation('organizations.addEmail'),
		updateEmail: operation('organizations.updateEmail'),
		setPrimaryEmail: operation('organizations.setPrimaryEmail'),
		removeEmail: operation('organizations.removeEmail'),
		addPhone: operation('organizations.addPhone'),
		updatePhone: operation('organizations.updatePhone'),
		setPrimaryPhone: operation('organizations.setPrimaryPhone'),
		removePhone: operation('organizations.removePhone'),
		addTag: operation('organizations.addTag'),
		removeTag: operation('organizations.removeTag'),
	},
	contacts: {
		uploadImage: operation('contacts.uploadImage'),
	},
	notes: {
		createForPerson: operation('notes.createForPerson'),
		createForOrganization: operation('notes.createForOrganization'),
		get: operation('notes.get'),
		listForPerson: operation('notes.listForPerson'),
		listForOrganization: operation('notes.listForOrganization'),
		update: operation('notes.update'),
		remove: operation('notes.remove'),
	},
	timeline: {
		list: operation('timeline.list'),
	},
	chats: {
		get: operation('chats.get'),
		list: operation('chats.list'),
	},
	tickets: {
		get: operation('tickets.get'),
		list: operation('tickets.list'),
	},
	tabs: {
		create: operation('tabs.create'),
		listAvailable: operation('tabs.listAvailable'),
		get: operation('tabs.get'),
		list: operation('tabs.list'),
		remove: operation('tabs.remove'),
		update: operation('tabs.update'),
	},
	articles: {
		create: operation('articles.create'),
		removeTranslation: operation('articles.removeTranslation'),
		remove: operation('articles.remove'),
		get: operation('articles.get'),
		list: operation('articles.list'),
		search: operation('articles.search'),
		update: operation('articles.update'),
	},
	categories: {
		listArticles: operation('categories.listArticles'),
		moveArticle: operation('categories.moveArticle'),
		create: operation('categories.create'),
		removeTranslation: operation('categories.removeTranslation'),
		remove: operation('categories.remove'),
		get: operation('categories.get'),
		list: operation('categories.list'),
		update: operation('categories.update'),
	},
	knowledgeBase: {
		create: operation('knowledgeBase.create'),
		listFonts: operation('knowledgeBase.listFonts'),
		listLanguages: operation('knowledgeBase.listLanguages'),
		addDomainCandidate: operation('knowledgeBase.addDomainCandidate'),
		checkDomain: operation('knowledgeBase.checkDomain'),
		checkSubdomain: operation('knowledgeBase.checkSubdomain'),
		getSettings: operation('knowledgeBase.getSettings'),
		removeDomainCandidate: operation('knowledgeBase.removeDomainCandidate'),
		removeDomain: operation('knowledgeBase.removeDomain'),
		updateSubdomain: operation('knowledgeBase.updateSubdomain'),
		updateSettings: operation('knowledgeBase.updateSettings'),
	},
	sites: {
		create: operation('sites.create'),
		remove: operation('sites.remove'),
		get: operation('sites.get'),
		addLink: operation('sites.addLink'),
		removeLink: operation('sites.removeLink'),
		updateLink: operation('sites.updateLink'),
		list: operation('sites.list'),
		update: operation('sites.update'),
	},
	webhooks: {
		create: operation('webhooks.create'),
		remove: operation('webhooks.remove'),
		get: operation('webhooks.get'),
		list: operation('webhooks.list'),
		update: operation('webhooks.update'),
	},
	metrics: {
		chats: operation('metrics.chats'),
		newTickets: operation('metrics.newTickets'),
		reopenedTickets: operation('metrics.reopenedTickets'),
		resolvedTickets: operation('metrics.resolvedTickets'),
		ticketResponses: operation('metrics.ticketResponses'),
	},
};
