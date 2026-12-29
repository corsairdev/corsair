import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { LittlegreenlightContext } from '../index';
import type { Route } from '../transport';
import { LittlegreenlightAPIError, notSent } from '../transport';
import { routes } from './routes';
import {
	littlegreenlightEndpointInputSchemas as inputs,
	littlegreenlightEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

/** A message on its own can be "Not saved", so it is no yes. A status beside it can make it one. */
// The reply has passed no schema yet.
const onlyWords = (raw: unknown) => {
	const names = Object.keys(Object(raw));
	// No record is only an id and a message: "Nothing was changed" can come with the id that was asked about.
	if (
		names.some(
			(name) =>
				/^(message|msg)$/i.test(name) && typeof Object(raw)[name] === 'string',
		) &&
		names.every((name) => /^(_?id|message|msg)$/i.test(name))
	)
		return true;
	return (
		names.some(
			(name) =>
				/^(message|msg|details?|description|reason)$/i.test(name) &&
				typeof Object(raw)[name] !== 'object',
		) &&
		names.every((name) =>
			/^(message|msg|details?|description|reason|title|type|code|status|timestamp|(request|trace|correlation)_?id)$/i.test(
				name,
			),
		) &&
		!/^(ok|success)$/i.test(String(Object(raw).status))
	);
};

/** Why a change that was accepted cannot be called done. */
// The reply has passed no schema yet.
function doubt(route: Route, raw: unknown) {
	if (route.riskLevel === 'read') return undefined;
	if (onlyWords(raw))
		return 'its reply is only a message, which does not say that it worked';
	const { id } = Object(raw);
	if (typeof id === 'string' && !id.trim()) return 'its reply has a blank id';
	return undefined;
}

const LOOK = ' Check the outcome before retrying.';

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<LittlegreenlightContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw notSent(
				id,
				`Invalid Little Green Light ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const unclear = doubt(routes[id], raw);
		if (unclear)
			throw new LittlegreenlightAPIError(
				`Little Green Light accepted ${id}, but ${unclear}.`,
				LOOK,
			);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw riskLevel === 'read'
				? new LittlegreenlightAPIError(
						`Little Green Light ${id} answered in a shape this operation does not know, at ${where}.`,
					)
				: new LittlegreenlightAPIError(
						`Little Green Light accepted ${id}, but its reply has a shape this operation does not know, at ${where}.`,
						LOOK,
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
	appealRequests: {
		listForAppeal: operation('appealRequests.listForAppeal'),
		create: operation('appealRequests.create'),
		get: operation('appealRequests.get'),
		update: operation('appealRequests.update'),
		delete: operation('appealRequests.delete'),
		listForConstituent: operation('appealRequests.listForConstituent'),
	},
	appeals: {
		list: operation('appeals.list'),
		create: operation('appeals.create'),
		get: operation('appeals.get'),
		update: operation('appeals.update'),
		delete: operation('appeals.delete'),
	},
	attributes: { list: operation('attributes.list') },
	campaigns: {
		list: operation('campaigns.list'),
		create: operation('campaigns.create'),
		get: operation('campaigns.get'),
		update: operation('campaigns.update'),
		delete: operation('campaigns.delete'),
	},
	categories: {
		list: operation('categories.list'),
		create: operation('categories.create'),
		get: operation('categories.get'),
		update: operation('categories.update'),
		delete: operation('categories.delete'),
	},
	constituents: {
		listCategories: operation('constituents.listCategories'),
		search: operation('constituents.search'),
		list: operation('constituents.list'),
		create: operation('constituents.create'),
		get: operation('constituents.get'),
		update: operation('constituents.update'),
		replaceDetails: operation('constituents.replaceDetails'),
		delete: operation('constituents.delete'),
		addKeyword: operation('constituents.addKeyword'),
		removeKeyword: operation('constituents.removeKeyword'),
	},
	classAffiliationTypes: { list: operation('classAffiliationTypes.list') },
	classAffiliations: {
		list: operation('classAffiliations.list'),
		create: operation('classAffiliations.create'),
		get: operation('classAffiliations.get'),
		update: operation('classAffiliations.update'),
		delete: operation('classAffiliations.delete'),
	},
	relationships: {
		list: operation('relationships.list'),
		create: operation('relationships.create'),
		get: operation('relationships.get'),
		update: operation('relationships.update'),
		delete: operation('relationships.delete'),
	},
	contactReports: {
		listForConstituent: operation('contactReports.listForConstituent'),
		create: operation('contactReports.create'),
		search: operation('contactReports.search'),
		list: operation('contactReports.list'),
		get: operation('contactReports.get'),
		update: operation('contactReports.update'),
		delete: operation('contactReports.delete'),
	},
	emailAddresses: {
		list: operation('emailAddresses.list'),
		create: operation('emailAddresses.create'),
		get: operation('emailAddresses.get'),
		update: operation('emailAddresses.update'),
		delete: operation('emailAddresses.delete'),
	},
	events: {
		list: operation('events.list'),
		create: operation('events.create'),
		get: operation('events.get'),
		update: operation('events.update'),
		delete: operation('events.delete'),
	},
	funds: {
		list: operation('funds.list'),
		create: operation('funds.create'),
		get: operation('funds.get'),
		update: operation('funds.update'),
		delete: operation('funds.delete'),
	},
	giftCategories: { list: operation('giftCategories.list') },
	giftTypes: { list: operation('giftTypes.list') },
	gifts: {
		list: operation('gifts.list'),
		create: operation('gifts.create'),
		search: operation('gifts.search'),
		get: operation('gifts.get'),
		update: operation('gifts.update'),
		delete: operation('gifts.delete'),
	},
	groupMemberships: {
		get: operation('groupMemberships.get'),
		update: operation('groupMemberships.update'),
		delete: operation('groupMemberships.delete'),
		list: operation('groupMemberships.list'),
		create: operation('groupMemberships.create'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		get: operation('groups.get'),
		update: operation('groups.update'),
		delete: operation('groups.delete'),
	},
	invitations: {
		listForConstituent: operation('invitations.listForConstituent'),
		listForEvent: operation('invitations.listForEvent'),
		create: operation('invitations.create'),
		get: operation('invitations.get'),
		update: operation('invitations.update'),
		delete: operation('invitations.delete'),
	},
	keywords: {
		list: operation('keywords.list'),
		create: operation('keywords.create'),
		get: operation('keywords.get'),
		update: operation('keywords.update'),
		deactivate: operation('keywords.deactivate'),
		delete: operation('keywords.delete'),
	},
	lists: { search: operation('lists.search'), list: operation('lists.list') },
	mailingTemplates: { list: operation('mailingTemplates.list') },
	membershipLevels: {
		list: operation('membershipLevels.list'),
		create: operation('membershipLevels.create'),
		get: operation('membershipLevels.get'),
		update: operation('membershipLevels.update'),
		delete: operation('membershipLevels.delete'),
	},
	memberships: {
		list: operation('memberships.list'),
		create: operation('memberships.create'),
		get: operation('memberships.get'),
		update: operation('memberships.update'),
		delete: operation('memberships.delete'),
	},
	notes: {
		listForConstituent: operation('notes.listForConstituent'),
		create: operation('notes.create'),
		list: operation('notes.list'),
		get: operation('notes.get'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
	},
	paymentTypes: { list: operation('paymentTypes.list') },
	phoneNumbers: {
		list: operation('phoneNumbers.list'),
		create: operation('phoneNumbers.create'),
		get: operation('phoneNumbers.get'),
		update: operation('phoneNumbers.update'),
		delete: operation('phoneNumbers.delete'),
	},
	relationshipTypes: { list: operation('relationshipTypes.list') },
	streetAddresses: {
		list: operation('streetAddresses.list'),
		create: operation('streetAddresses.create'),
		get: operation('streetAddresses.get'),
		update: operation('streetAddresses.update'),
		delete: operation('streetAddresses.delete'),
	},
	teamMembers: { list: operation('teamMembers.list') },
	types: { list: operation('types.list'), get: operation('types.get') },
	volunteerTimes: {
		listForConstituent: operation('volunteerTimes.listForConstituent'),
		create: operation('volunteerTimes.create'),
		search: operation('volunteerTimes.search'),
		list: operation('volunteerTimes.list'),
		get: operation('volunteerTimes.get'),
		update: operation('volunteerTimes.update'),
		delete: operation('volunteerTimes.delete'),
	},
	webAddresses: {
		list: operation('webAddresses.list'),
		create: operation('webAddresses.create'),
		get: operation('webAddresses.get'),
		update: operation('webAddresses.update'),
		delete: operation('webAddresses.delete'),
	},
};
