import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { VirtuousContext } from '../index';
import { routes } from './routes';
import {
	virtuousEndpointInputSchemas as inputs,
	virtuousEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>([
	'customFields',
	'personalizations',
	'sections',
	'fields',
]);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<VirtuousContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Virtuous ' +
					id +
					' input at ' +
					(place(input.error.issues[0]?.path) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Virtuous ' + id + ' response.'
					: 'Virtuous accepted ' +
							id +
							', but its reply was not the documented one. Check the outcome before retrying.',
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
	organizations: {
		list: operation('organizations.list'),
		getCurrent: operation('organizations.getCurrent'),
	},
	permissions: { listMine: operation('permissions.listMine') },
	contacts: {
		get: operation('contacts.get'),
		replace: operation('contacts.replace'),
		update: operation('contacts.update'),
		getByReference: operation('contacts.getByReference'),
		getByReferenceId: operation('contacts.getByReferenceId'),
		listByTag: operation('contacts.listByTag'),
		find: operation('contacts.find'),
		search: operation('contacts.search'),
		listNearby: operation('contacts.listNearby'),
		listFollowedActivity: operation('contacts.listFollowedActivity'),
		listFollowed: operation('contacts.listFollowed'),
		create: operation('contacts.create'),
		updateMany: operation('contacts.updateMany'),
		archive: operation('contacts.archive'),
		unarchive: operation('contacts.unarchive'),
		toggleFollow: operation('contacts.toggleFollow'),
		listCustomCollections: operation('contacts.listCustomCollections'),
		addCollection: operation('contacts.addCollection'),
		replaceCollection: operation('contacts.replaceCollection'),
		removeCollection: operation('contacts.removeCollection'),
		createTransaction: operation('contacts.createTransaction'),
		createImport: operation('contacts.createImport'),
		listPrefixes: operation('contacts.listPrefixes'),
		listTypes: operation('contacts.listTypes'),
		listCustomFields: operation('contacts.listCustomFields'),
		getQueryOptions: operation('contacts.getQueryOptions'),
		query: operation('contacts.query'),
		queryFull: operation('contacts.queryFull'),
		listReceipts: operation('contacts.listReceipts'),
		getReceipt: operation('contacts.getReceipt'),
	},
	individuals: {
		listByContact: operation('individuals.listByContact'),
		get: operation('individuals.get'),
		replace: operation('individuals.replace'),
		remove: operation('individuals.remove'),
		find: operation('individuals.find'),
		create: operation('individuals.create'),
		listCustomCollections: operation('individuals.listCustomCollections'),
		addCollection: operation('individuals.addCollection'),
		replaceCollection: operation('individuals.replaceCollection'),
		removeCollection: operation('individuals.removeCollection'),
		listCustomFields: operation('individuals.listCustomFields'),
		getQueryOptions: operation('individuals.getQueryOptions'),
		query: operation('individuals.query'),
		listEmailLists: operation('individuals.listEmailLists'),
	},
	savedQueries: {
		list: operation('savedQueries.list'),
		run: operation('savedQueries.run'),
	},
	addresses: {
		listByContact: operation('addresses.listByContact'),
		get: operation('addresses.get'),
		replace: operation('addresses.replace'),
		remove: operation('addresses.remove'),
		create: operation('addresses.create'),
		archive: operation('addresses.archive'),
		unarchive: operation('addresses.unarchive'),
	},
	contactMethods: {
		listTypes: operation('contactMethods.listTypes'),
		listRelatedTypes: operation('contactMethods.listRelatedTypes'),
		get: operation('contactMethods.get'),
		replace: operation('contactMethods.replace'),
		remove: operation('contactMethods.remove'),
		create: operation('contactMethods.create'),
		archive: operation('contactMethods.archive'),
		unarchive: operation('contactMethods.unarchive'),
	},
	contactNotes: {
		listByContact: operation('contactNotes.listByContact'),
		listImportantByContact: operation('contactNotes.listImportantByContact'),
		get: operation('contactNotes.get'),
		replace: operation('contactNotes.replace'),
		remove: operation('contactNotes.remove'),
		create: operation('contactNotes.create'),
		createFromEmail: operation('contactNotes.createFromEmail'),
		getQueryOptions: operation('contactNotes.getQueryOptions'),
		query: operation('contactNotes.query'),
		listTypes: operation('contactNotes.listTypes'),
		listCustomFields: operation('contactNotes.listCustomFields'),
	},
	references: {
		create: operation('references.create'),
		get: operation('references.get'),
		replace: operation('references.replace'),
		remove: operation('references.remove'),
		getQueryOptions: operation('references.getQueryOptions'),
		query: operation('references.query'),
	},
	tags: { list: operation('tags.list'), search: operation('tags.search') },
	contactTags: {
		listByContact: operation('contactTags.listByContact'),
		create: operation('contactTags.create'),
		remove: operation('contactTags.remove'),
	},
	organizationGroups: {
		list: operation('organizationGroups.list'),
		listByContact: operation('organizationGroups.listByContact'),
		listContacts: operation('organizationGroups.listContacts'),
		get: operation('organizationGroups.get'),
		addContact: operation('organizationGroups.addContact'),
		removeContact: operation('organizationGroups.removeContact'),
	},
	relationships: {
		listByContact: operation('relationships.listByContact'),
		create: operation('relationships.create'),
		replace: operation('relationships.replace'),
		remove: operation('relationships.remove'),
		listTypes: operation('relationships.listTypes'),
	},
	tributes: {
		search: operation('tributes.search'),
		getQueryOptions: operation('tributes.getQueryOptions'),
		query: operation('tributes.query'),
		create: operation('tributes.create'),
		get: operation('tributes.get'),
		replace: operation('tributes.replace'),
	},
	gifts: {
		listByContact: operation('gifts.listByContact'),
		listByReference: operation('gifts.listByReference'),
		listPassthroughByContact: operation('gifts.listPassthroughByContact'),
		get: operation('gifts.get'),
		replace: operation('gifts.replace'),
		remove: operation('gifts.remove'),
		update: operation('gifts.update'),
		getByTransaction: operation('gifts.getByTransaction'),
		updateMany: operation('gifts.updateMany'),
		createReversal: operation('gifts.createReversal'),
		createTransaction: operation('gifts.createTransaction'),
		createTransactions: operation('gifts.createTransactions'),
		listCustomFields: operation('gifts.listCustomFields'),
		listNonCashTypes: operation('gifts.listNonCashTypes'),
		getQueryOptions: operation('gifts.getQueryOptions'),
		query: operation('gifts.query'),
		queryFull: operation('gifts.queryFull'),
	},
	giftDesignations: {
		getQueryOptions: operation('giftDesignations.getQueryOptions'),
		query: operation('giftDesignations.query'),
	},
	giftAsks: {
		listByContact: operation('giftAsks.listByContact'),
		listGifts: operation('giftAsks.listGifts'),
		get: operation('giftAsks.get'),
		replace: operation('giftAsks.replace'),
		create: operation('giftAsks.create'),
		listCustomFields: operation('giftAsks.listCustomFields'),
		getQueryOptions: operation('giftAsks.getQueryOptions'),
		query: operation('giftAsks.query'),
	},
	plannedGifts: {
		listByContact: operation('plannedGifts.listByContact'),
		get: operation('plannedGifts.get'),
		replace: operation('plannedGifts.replace'),
		listGifts: operation('plannedGifts.listGifts'),
		create: operation('plannedGifts.create'),
		listCustomFields: operation('plannedGifts.listCustomFields'),
		getQueryOptions: operation('plannedGifts.getQueryOptions'),
		query: operation('plannedGifts.query'),
	},
	pledges: {
		listByContact: operation('pledges.listByContact'),
		get: operation('pledges.get'),
		replace: operation('pledges.replace'),
		create: operation('pledges.create'),
		writeOff: operation('pledges.writeOff'),
		listCustomFields: operation('pledges.listCustomFields'),
		getQueryOptions: operation('pledges.getQueryOptions'),
		query: operation('pledges.query'),
	},
	premiums: {
		get: operation('premiums.get'),
		replace: operation('premiums.replace'),
		getByCode: operation('premiums.getByCode'),
		search: operation('premiums.search'),
		create: operation('premiums.create'),
		addStock: operation('premiums.addStock'),
		removeStock: operation('premiums.removeStock'),
		listCustomFields: operation('premiums.listCustomFields'),
		query: operation('premiums.query'),
		getQueryOptions: operation('premiums.getQueryOptions'),
	},
	recurringGifts: {
		listByContact: operation('recurringGifts.listByContact'),
		get: operation('recurringGifts.get'),
		replace: operation('recurringGifts.replace'),
		create: operation('recurringGifts.create'),
		cancel: operation('recurringGifts.cancel'),
		listCustomFields: operation('recurringGifts.listCustomFields'),
		getQueryOptions: operation('recurringGifts.getQueryOptions'),
		query: operation('recurringGifts.query'),
		listPayments: operation('recurringGifts.listPayments'),
	},
	campaigns: {
		get: operation('campaigns.get'),
		replace: operation('campaigns.replace'),
		create: operation('campaigns.create'),
		listSteps: operation('campaigns.listSteps'),
		getQueryOptions: operation('campaigns.getQueryOptions'),
		query: operation('campaigns.query'),
	},
	communications: {
		listByCampaign: operation('communications.listByCampaign'),
		get: operation('communications.get'),
		listChannelTypes: operation('communications.listChannelTypes'),
		listTypes: operation('communications.listTypes'),
		create: operation('communications.create'),
		query: operation('communications.query'),
		getQueryOptions: operation('communications.getQueryOptions'),
	},
	segments: {
		listByContact: operation('segments.listByContact'),
		get: operation('segments.get'),
		replace: operation('segments.replace'),
		getByCode: operation('segments.getByCode'),
		search: operation('segments.search'),
		create: operation('segments.create'),
	},
	projects: {
		get: operation('projects.get'),
		replace: operation('projects.replace'),
		getByCode: operation('projects.getByCode'),
		search: operation('projects.search'),
		create: operation('projects.create'),
		updateMany: operation('projects.updateMany'),
		holdStatus: operation('projects.holdStatus'),
		setBalance: operation('projects.setBalance'),
		listCustomFields: operation('projects.listCustomFields'),
		listTypes: operation('projects.listTypes'),
		getQueryOptions: operation('projects.getQueryOptions'),
		query: operation('projects.query'),
	},
	projectExpenses: {
		list: operation('projectExpenses.list'),
		create: operation('projectExpenses.create'),
		get: operation('projectExpenses.get'),
		replace: operation('projectExpenses.replace'),
		createMany: operation('projectExpenses.createMany'),
	},
	projectNotes: {
		listByProject: operation('projectNotes.listByProject'),
		get: operation('projectNotes.get'),
		replace: operation('projectNotes.replace'),
		remove: operation('projectNotes.remove'),
		create: operation('projectNotes.create'),
		listTypes: operation('projectNotes.listTypes'),
	},
	projectRoles: {
		listByContact: operation('projectRoles.listByContact'),
		listByProject: operation('projectRoles.listByProject'),
		get: operation('projectRoles.get'),
		replace: operation('projectRoles.replace'),
		remove: operation('projectRoles.remove'),
		create: operation('projectRoles.create'),
		listTypes: operation('projectRoles.listTypes'),
	},
	events: {
		list: operation('events.list'),
		create: operation('events.create'),
		get: operation('events.get'),
		replace: operation('events.replace'),
		remove: operation('events.remove'),
		find: operation('events.find'),
		listTypes: operation('events.listTypes'),
		listCustomFields: operation('events.listCustomFields'),
		getQueryOptions: operation('events.getQueryOptions'),
		query: operation('events.query'),
	},
	eventAttendees: {
		list: operation('eventAttendees.list'),
		create: operation('eventAttendees.create'),
		get: operation('eventAttendees.get'),
		replace: operation('eventAttendees.replace'),
		remove: operation('eventAttendees.remove'),
		listCustomFields: operation('eventAttendees.listCustomFields'),
		getQueryOptions: operation('eventAttendees.getQueryOptions'),
		query: operation('eventAttendees.query'),
	},
	eventOrganizers: {
		list: operation('eventOrganizers.list'),
		create: operation('eventOrganizers.create'),
		get: operation('eventOrganizers.get'),
		remove: operation('eventOrganizers.remove'),
	},
	grants: {
		listByContact: operation('grants.listByContact'),
		get: operation('grants.get'),
		replace: operation('grants.replace'),
		remove: operation('grants.remove'),
		getByReferenceId: operation('grants.getByReferenceId'),
		listGifts: operation('grants.listGifts'),
		create: operation('grants.create'),
		listCustomFields: operation('grants.listCustomFields'),
		getQueryOptions: operation('grants.getQueryOptions'),
		query: operation('grants.query'),
	},
	volunteerOpportunities: {
		list: operation('volunteerOpportunities.list'),
		create: operation('volunteerOpportunities.create'),
		get: operation('volunteerOpportunities.get'),
		replace: operation('volunteerOpportunities.replace'),
		remove: operation('volunteerOpportunities.remove'),
		listCustomFields: operation('volunteerOpportunities.listCustomFields'),
		getQueryOptions: operation('volunteerOpportunities.getQueryOptions'),
		query: operation('volunteerOpportunities.query'),
	},
	volunteers: {
		list: operation('volunteers.list'),
		create: operation('volunteers.create'),
		get: operation('volunteers.get'),
		remove: operation('volunteers.remove'),
		search: operation('volunteers.search'),
		getQueryOptions: operation('volunteers.getQueryOptions'),
		query: operation('volunteers.query'),
	},
	volunteerAttendance: {
		list: operation('volunteerAttendance.list'),
		create: operation('volunteerAttendance.create'),
		get: operation('volunteerAttendance.get'),
		replace: operation('volunteerAttendance.replace'),
		remove: operation('volunteerAttendance.remove'),
	},
	volunteerOrganizers: {
		list: operation('volunteerOrganizers.list'),
		create: operation('volunteerOrganizers.create'),
		get: operation('volunteerOrganizers.get'),
		remove: operation('volunteerOrganizers.remove'),
	},
	emails: {
		search: operation('emails.search'),
		send: operation('emails.send'),
	},
	emailLists: {
		search: operation('emailLists.search'),
		addIndividuals: operation('emailLists.addIndividuals'),
	},
	search: { all: operation('search.all') },
	tasks: {
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		replace: operation('tasks.replace'),
		setStatus: operation('tasks.setStatus'),
		listTypes: operation('tasks.listTypes'),
		query: operation('tasks.query'),
		getQueryOptions: operation('tasks.getQueryOptions'),
	},
	webhooks: {
		get: operation('webhooks.get'),
		replace: operation('webhooks.replace'),
		remove: operation('webhooks.remove'),
		create: operation('webhooks.create'),
		setActive: operation('webhooks.setActive'),
	},
};
