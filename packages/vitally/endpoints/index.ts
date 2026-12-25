import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { VitallyContext } from '../index';
import { routes } from './routes';
import {
	vitallyEndpointInputSchemas as inputs,
	vitallyEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// An unexpected field is named when it looks like a field name. An email address or a sentence never is.
function where(issue?: z.core.$ZodIssue) {
	const extra =
		issue?.code === 'unrecognized_keys' ? issue.keys.slice(0, 1) : [];
	return place([...(issue?.path ?? []), ...extra])
		.filter(
			(part) =>
				typeof part === 'number' || /^[A-Za-z_][\w-]{0,63}$/.test(String(part)),
		)
		.join('.');
}
// An undefined field was left out. Sent on, it could clear a saved value, or turn a filter into every record.
function defined<T>(value: T): T {
	if (Array.isArray(value)) return value.map(defined) as T;
	// Files and other objects with a class stay as they are.
	if (
		!value ||
		typeof value !== 'object' ||
		![Object.prototype, null].includes(Object.getPrototypeOf(value))
	)
		return value;
	return Object.fromEntries(
		Object.entries(value)
			.filter(([, part]) => part !== undefined)
			.map(([name, part]) => [name, defined(part)]),
	) as T;
}
// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>(['traits']);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return end < 0 ? path : path.slice(0, end + 1);
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<VitallyContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(defined(args));
		if (!input.success)
			throw new Error(
				'Invalid Vitally ' +
					id +
					' input at ' +
					(where(input.error.issues[0]) || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await send(ctx.key, id, input.data as Record<string, unknown>);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				riskLevel === 'read'
					? 'Invalid or empty Vitally ' + id + ' response.'
					: 'Vitally accepted ' +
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
	accounts: {
		list: operation('accounts.list'),
		listByOrganization: operation('accounts.listByOrganization'),
		get: operation('accounts.get'),
		getHealthScores: operation('accounts.getHealthScores'),
		create: operation('accounts.create'),
		update: operation('accounts.update'),
		remove: operation('accounts.remove'),
	},
	organizations: {
		list: operation('organizations.list'),
		get: operation('organizations.get'),
		create: operation('organizations.create'),
		update: operation('organizations.update'),
		remove: operation('organizations.remove'),
	},
	users: {
		list: operation('users.list'),
		listByAccount: operation('users.listByAccount'),
		listByOrganization: operation('users.listByOrganization'),
		get: operation('users.get'),
		search: operation('users.search'),
		searchByAccount: operation('users.searchByAccount'),
		create: operation('users.create'),
		update: operation('users.update'),
		setEmailStatus: operation('users.setEmailStatus'),
		remove: operation('users.remove'),
	},
	admins: {
		list: operation('admins.list'),
		search: operation('admins.search'),
		get: operation('admins.get'),
	},
	meetings: {
		list: operation('meetings.list'),
		listByAccount: operation('meetings.listByAccount'),
		listByOrganization: operation('meetings.listByOrganization'),
		get: operation('meetings.get'),
		find: operation('meetings.find'),
		save: operation('meetings.save'),
		update: operation('meetings.update'),
		remove: operation('meetings.remove'),
		addParticipant: operation('meetings.addParticipant'),
		removeParticipant: operation('meetings.removeParticipant'),
	},
	transcripts: {
		list: operation('transcripts.list'),
		get: operation('transcripts.get'),
		getByMeeting: operation('transcripts.getByMeeting'),
		setByMeeting: operation('transcripts.setByMeeting'),
		upload: operation('transcripts.upload'),
	},
	conversations: {
		list: operation('conversations.list'),
		listByAccount: operation('conversations.listByAccount'),
		listByOrganization: operation('conversations.listByOrganization'),
		get: operation('conversations.get'),
		create: operation('conversations.create'),
		update: operation('conversations.update'),
		remove: operation('conversations.remove'),
	},
	messages: {
		get: operation('messages.get'),
		create: operation('messages.create'),
		remove: operation('messages.remove'),
	},
	notes: {
		list: operation('notes.list'),
		listByAccount: operation('notes.listByAccount'),
		listByOrganization: operation('notes.listByOrganization'),
		listCategories: operation('notes.listCategories'),
		get: operation('notes.get'),
		create: operation('notes.create'),
		save: operation('notes.save'),
		update: operation('notes.update'),
		remove: operation('notes.remove'),
	},
	tasks: {
		list: operation('tasks.list'),
		listByAccount: operation('tasks.listByAccount'),
		listByOrganization: operation('tasks.listByOrganization'),
		listCategories: operation('tasks.listCategories'),
		get: operation('tasks.get'),
		create: operation('tasks.create'),
		save: operation('tasks.save'),
		update: operation('tasks.update'),
		setCustomerText: operation('tasks.setCustomerText'),
		remove: operation('tasks.remove'),
	},
	projects: {
		list: operation('projects.list'),
		listByAccount: operation('projects.listByAccount'),
		listByOrganization: operation('projects.listByOrganization'),
		get: operation('projects.get'),
		create: operation('projects.create'),
		update: operation('projects.update'),
		moveFromAccount: operation('projects.moveFromAccount'),
		moveFromOrganization: operation('projects.moveFromOrganization'),
		remove: operation('projects.remove'),
		linkTask: operation('projects.linkTask'),
		unlinkTask: operation('projects.unlinkTask'),
		listTemplates: operation('projects.listTemplates'),
		listCategories: operation('projects.listCategories'),
	},
	npsResponses: {
		list: operation('npsResponses.list'),
		listByAccount: operation('npsResponses.listByAccount'),
		listByOrganization: operation('npsResponses.listByOrganization'),
		get: operation('npsResponses.get'),
		create: operation('npsResponses.create'),
		save: operation('npsResponses.save'),
		update: operation('npsResponses.update'),
		remove: operation('npsResponses.remove'),
	},
	customFields: { list: operation('customFields.list') },
	customObjects: {
		list: operation('customObjects.list'),
		get: operation('customObjects.get'),
		create: operation('customObjects.create'),
		update: operation('customObjects.update'),
	},
	customObjectRecords: {
		list: operation('customObjectRecords.list'),
		listByAccount: operation('customObjectRecords.listByAccount'),
		listByOrganization: operation('customObjectRecords.listByOrganization'),
		search: operation('customObjectRecords.search'),
		create: operation('customObjectRecords.create'),
		update: operation('customObjectRecords.update'),
		archive: operation('customObjectRecords.archive'),
		unarchive: operation('customObjectRecords.unarchive'),
		linkAccount: operation('customObjectRecords.linkAccount'),
		unlinkAccount: operation('customObjectRecords.unlinkAccount'),
		linkOrganization: operation('customObjectRecords.linkOrganization'),
		unlinkOrganization: operation('customObjectRecords.unlinkOrganization'),
	},
	surveys: {
		listResponses: operation('surveys.listResponses'),
		getResponse: operation('surveys.getResponse'),
		getQuestion: operation('surveys.getQuestion'),
	},
};
