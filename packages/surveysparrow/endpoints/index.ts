import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SurveySparrowContext } from '../index';
import { routes } from './routes';
import {
	surveysparrowEndpointInputSchemas as inputs,
	surveysparrowEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Below these fields the keys are the customer's own words, so an error stops at the field.
const ownKeys = new Set<PropertyKey>([
	'variables',
	'custom_fields',
	'payload',
	'headers',
	'properties',
]);
function place(path: PropertyKey[] = []) {
	const end = path.findIndex((part) => ownKeys.has(part));
	return (end < 0 ? path : path.slice(0, end + 1)).join('.');
}
function operation<K extends Id>(
	id: K,
): CorsairEndpoint<SurveySparrowContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid SurveySparrow ' +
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
					? 'Invalid or empty SurveySparrow ' + id + ' response.'
					: 'SurveySparrow accepted ' +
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
	surveys: {
		list: operation('surveys.list'),
		get: operation('surveys.get'),
		create: operation('surveys.create'),
		update: operation('surveys.update'),
		updateSettings: operation('surveys.updateSettings'),
		clone: operation('surveys.clone'),
	},
	questions: {
		list: operation('questions.list'),
		create: operation('questions.create'),
		update: operation('questions.update'),
		remove: operation('questions.remove'),
	},
	sections: {
		create: operation('sections.create'),
		update: operation('sections.update'),
		remove: operation('sections.remove'),
	},
	variables: {
		list: operation('variables.list'),
		create: operation('variables.create'),
		createMany: operation('variables.createMany'),
		remove: operation('variables.remove'),
	},
	expressions: { list: operation('expressions.list') },
	languages: {
		list: operation('languages.list'),
		create: operation('languages.create'),
	},
	translations: {
		create: operation('translations.create'),
		export: operation('translations.export'),
		remove: operation('translations.remove'),
		update: operation('translations.update'),
	},
	folders: {
		list: operation('folders.list'),
		get: operation('folders.get'),
		create: operation('folders.create'),
		rename: operation('folders.rename'),
		share: operation('folders.share'),
		remove: operation('folders.remove'),
	},
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		createMany: operation('contacts.createMany'),
		getBatch: operation('contacts.getBatch'),
		update: operation('contacts.update'),
		setSubscription: operation('contacts.setSubscription'),
		remove: operation('contacts.remove'),
		listRecentlySurveyed: operation('contacts.listRecentlySurveyed'),
	},
	contactLists: {
		list: operation('contactLists.list'),
		get: operation('contactLists.get'),
		create: operation('contactLists.create'),
		update: operation('contactLists.update'),
		remove: operation('contactLists.remove'),
	},
	contactProperties: {
		list: operation('contactProperties.list'),
		create: operation('contactProperties.create'),
		update: operation('contactProperties.update'),
		remove: operation('contactProperties.remove'),
	},
	channels: {
		list: operation('channels.list'),
		get: operation('channels.get'),
		create: operation('channels.create'),
		update: operation('channels.update'),
		clone: operation('channels.clone'),
		remove: operation('channels.remove'),
		getSummary: operation('channels.getSummary'),
		createUniqueLinks: operation('channels.createUniqueLinks'),
	},
	reminders: {
		list: operation('reminders.list'),
		get: operation('reminders.get'),
		create: operation('reminders.create'),
		remove: operation('reminders.remove'),
	},
	emailThemes: { list: operation('emailThemes.list') },
	targets: { list: operation('targets.list') },
	responses: {
		list: operation('responses.list'),
		get: operation('responses.get'),
		listProperties: operation('responses.listProperties'),
		create: operation('responses.create'),
		submit: operation('responses.submit'),
		importMany: operation('responses.importMany'),
		getBatch: operation('responses.getBatch'),
		start: operation('responses.start'),
		addAnswers: operation('responses.addAnswers'),
		complete: operation('responses.complete'),
		update: operation('responses.update'),
		remove: operation('responses.remove'),
	},
	metrics: {
		get: operation('metrics.get'),
		listResponses: operation('metrics.listResponses'),
	},
	reports: {
		getQuestion: operation('reports.getQuestion'),
		getPublicLink: operation('reports.getPublicLink'),
	},
	tickets: {
		list: operation('tickets.list'),
		get: operation('tickets.get'),
		create: operation('tickets.create'),
		createMany: operation('tickets.createMany'),
		getBatch: operation('tickets.getBatch'),
		update: operation('tickets.update'),
		changeRequester: operation('tickets.changeRequester'),
		remove: operation('tickets.remove'),
		listComments: operation('tickets.listComments'),
		addNote: operation('tickets.addNote'),
		reply: operation('tickets.reply'),
	},
	ticketFields: {
		list: operation('ticketFields.list'),
		get: operation('ticketFields.get'),
	},
	ticketTemplates: { list: operation('ticketTemplates.list') },
	reviews: {
		listPlatforms: operation('reviews.listPlatforms'),
		getPlatform: operation('reviews.getPlatform'),
		listLocations: operation('reviews.listLocations'),
		getLocation: operation('reviews.getLocation'),
		list: operation('reviews.list'),
		get: operation('reviews.get'),
	},
	employee360: {
		listSubjects: operation('employee360.listSubjects'),
		listEvaluators: operation('employee360.listEvaluators'),
		listApprovers: operation('employee360.listApprovers'),
		listRelations: operation('employee360.listRelations'),
		getReport: operation('employee360.getReport'),
		invite: operation('employee360.invite'),
		updateEvaluators: operation('employee360.updateEvaluators'),
	},
	users: {
		list: operation('users.list'),
		get: operation('users.get'),
		create: operation('users.create'),
		rename: operation('users.rename'),
		changeRole: operation('users.changeRole'),
		remove: operation('users.remove'),
	},
	roles: { list: operation('roles.list') },
	teams: { list: operation('teams.list'), create: operation('teams.create') },
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		remove: operation('webhooks.remove'),
	},
	auditLogs: {
		list: operation('auditLogs.list'),
		get: operation('auditLogs.get'),
		listSubscriptions: operation('auditLogs.listSubscriptions'),
		subscribe: operation('auditLogs.subscribe'),
		unsubscribe: operation('auditLogs.unsubscribe'),
	},
};
