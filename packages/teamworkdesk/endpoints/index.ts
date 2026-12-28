import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { TeamworkDeskContext } from '../index';
import type { Route } from '../transport';
import { notSent, TeamworkDeskAPIError } from '../transport';
import { routes } from './routes';
import {
	teamworkdeskEndpointInputSchemas as inputs,
	teamworkdeskEndpointOutputSchemas as outputs,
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

/** `true`, an empty object or list, or an object that says no more than that it worked. */
// The reply has passed no schema yet.
const yes = (raw: unknown) =>
	raw === true ||
	(typeof raw === 'object' &&
		Object.entries(raw ?? {}).every(
			([name, value]) =>
				(['success', 'ok'].includes(name) && value === true) ||
				(name === 'status' && /^(ok|success)$/i.test(String(value))),
		));

/** A message on its own can be "Not saved", so it is no yes. A status beside it can make it one. */
// The reply has passed no schema yet.
const onlyWords = (raw: unknown) => {
	const names = Object.keys(Object(raw));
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
): CorsairEndpoint<TeamworkDeskContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw notSent(
				id,
				`Invalid Teamwork Desk ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const unclear = doubt(routes[id], raw);
		if (unclear)
			throw new TeamworkDeskAPIError(
				`Teamwork Desk accepted ${id}, but ${unclear}.`,
				LOOK,
			);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. Beside no answer, only a plain yes means that it is done.
		if (!output.success && empty && riskLevel !== 'read' && yes(raw))
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw riskLevel === 'read'
				? new TeamworkDeskAPIError(
						`Teamwork Desk ${id} answered in a shape this operation does not know, at ${where}.`,
					)
				: new TeamworkDeskAPIError(
						`Teamwork Desk accepted ${id}, but its reply has a shape this operation does not know, at ${where}.`,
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
	businessHours: {
		list: operation('businessHours.list'),
		get: operation('businessHours.get'),
	},
	cannedResponses: {
		list: operation('cannedResponses.list'),
		create: operation('cannedResponses.create'),
		get: operation('cannedResponses.get'),
		update: operation('cannedResponses.update'),
		delete: operation('cannedResponses.delete'),
	},
	companies: {
		list: operation('companies.list'),
		create: operation('companies.create'),
		get: operation('companies.get'),
		update: operation('companies.update'),
		setTicketAccess: operation('companies.setTicketAccess'),
		delete: operation('companies.delete'),
	},
	customers: {
		list: operation('customers.list'),
		create: operation('customers.create'),
		createAndWelcome: operation('customers.createAndWelcome'),
		get: operation('customers.get'),
		update: operation('customers.update'),
		setEmail: operation('customers.setEmail'),
		setCompany: operation('customers.setCompany'),
		delete: operation('customers.delete'),
		resendWelcome: operation('customers.resendWelcome'),
		restore: operation('customers.restore'),
		search: operation('customers.search'),
	},
	customFields: {
		listOptions: operation('customFields.listOptions'),
		list: operation('customFields.list'),
		get: operation('customFields.get'),
	},
	ratings: {
		listOptions: operation('ratings.listOptions'),
		list: operation('ratings.list'),
		get: operation('ratings.get'),
	},
	helpDocs: {
		listCategories: operation('helpDocs.listCategories'),
		createCategory: operation('helpDocs.createCategory'),
		getCategory: operation('helpDocs.getCategory'),
		updateCategory: operation('helpDocs.updateCategory'),
		deleteCategory: operation('helpDocs.deleteCategory'),
		listSites: operation('helpDocs.listSites'),
		getSite: operation('helpDocs.getSite'),
		createArticle: operation('helpDocs.createArticle'),
		getArticle: operation('helpDocs.getArticle'),
		updateArticle: operation('helpDocs.updateArticle'),
		setArticleStatus: operation('helpDocs.setArticleStatus'),
		deleteArticle: operation('helpDocs.deleteArticle'),
		listArticles: operation('helpDocs.listArticles'),
		searchArticles: operation('helpDocs.searchArticles'),
	},
	inboxes: {
		list: operation('inboxes.list'),
		get: operation('inboxes.get'),
		getSyncStatus: operation('inboxes.getSyncStatus'),
		getCounts: operation('inboxes.getCounts'),
	},
	users: {
		getMe: operation('users.getMe'),
		list: operation('users.list'),
		get: operation('users.get'),
		countReplies: operation('users.countReplies'),
	},
	notifications: {
		list: operation('notifications.list'),
		markAllRead: operation('notifications.markAllRead'),
		countUnread: operation('notifications.countUnread'),
	},
	scheduledReplies: {
		list: operation('scheduledReplies.list'),
		get: operation('scheduledReplies.get'),
		cancel: operation('scheduledReplies.cancel'),
	},
	tickets: {
		search: operation('tickets.search'),
		listShared: operation('tickets.listShared'),
		share: operation('tickets.share'),
		list: operation('tickets.list'),
		create: operation('tickets.create'),
		createAndEmail: operation('tickets.createAndEmail'),
		markRead: operation('tickets.markRead'),
		markUnread: operation('tickets.markUnread'),
		get: operation('tickets.get'),
		update: operation('tickets.update'),
		assign: operation('tickets.assign'),
		setStatus: operation('tickets.setStatus'),
		moveToInbox: operation('tickets.moveToInbox'),
		setCustomer: operation('tickets.setCustomer'),
		delete: operation('tickets.delete'),
		downloadAllFiles: operation('tickets.downloadAllFiles'),
		restore: operation('tickets.restore'),
		getSignature: operation('tickets.getSignature'),
		undoSend: operation('tickets.undoSend'),
		listCopies: operation('tickets.listCopies'),
		downloadFile: operation('tickets.downloadFile'),
		listActivities: operation('tickets.listActivities'),
	},
	slas: {
		list: operation('slas.list'),
		get: operation('slas.get'),
		getBreachOfTicket: operation('slas.getBreachOfTicket'),
		checkTicket: operation('slas.checkTicket'),
	},
	views: {
		list: operation('views.list'),
		get: operation('views.get'),
		listTickets: operation('views.listTickets'),
		getCounts: operation('views.getCounts'),
	},
	spamRules: {
		list: operation('spamRules.list'),
		create: operation('spamRules.create'),
		delete: operation('spamRules.delete'),
	},
	insights: {
		listSuggestedReplies: operation('insights.listSuggestedReplies'),
		getSuggestedReply: operation('insights.getSuggestedReply'),
		listSummaries: operation('insights.listSummaries'),
		getSummary: operation('insights.getSummary'),
		listTrends: operation('insights.listTrends'),
		getTrend: operation('insights.getTrend'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		get: operation('tags.get'),
		update: operation('tags.update'),
		delete: operation('tags.delete'),
		merge: operation('tags.merge'),
	},
	priorities: {
		list: operation('priorities.list'),
		create: operation('priorities.create'),
		get: operation('priorities.get'),
		update: operation('priorities.update'),
	},
	reminders: {
		list: operation('reminders.list'),
		create: operation('reminders.create'),
		get: operation('reminders.get'),
		update: operation('reminders.update'),
		delete: operation('reminders.delete'),
	},
	messages: {
		list: operation('messages.list'),
		reply: operation('messages.reply'),
		addNote: operation('messages.addNote'),
		saveDraft: operation('messages.saveDraft'),
		update: operation('messages.update'),
		updateAndResend: operation('messages.updateAndResend'),
		delete: operation('messages.delete'),
		deleteDraft: operation('messages.deleteDraft'),
	},
	sources: { list: operation('sources.list') },
	statuses: {
		list: operation('statuses.list'),
		create: operation('statuses.create'),
		get: operation('statuses.get'),
		update: operation('statuses.update'),
	},
	templates: {
		list: operation('templates.list'),
		get: operation('templates.get'),
	},
	types: {
		list: operation('types.list'),
		create: operation('types.create'),
		get: operation('types.get'),
		update: operation('types.update'),
	},
	timelogs: {
		list: operation('timelogs.list'),
		create: operation('timelogs.create'),
		get: operation('timelogs.get'),
		update: operation('timelogs.update'),
		delete: operation('timelogs.delete'),
	},
	triggers: {
		list: operation('triggers.list'),
		get: operation('triggers.get'),
	},
};
