import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { WiseagentContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	wiseagentEndpointInputSchemas as inputs,
	wiseagentEndpointOutputSchemas as outputs,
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

// What is wrong, in our own words. Values and the messages about them stay out.
const reason = (issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter((name) =>
		/^[A-Za-z][A-Za-z_]{1,40}$/.test(name),
	);
	return names.length
		? ' It does not take ' + names.slice(0, 5).join(', ') + '.'
		: '';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<WiseagentContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Wise Agent ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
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
					? 'Invalid or empty Wise Agent ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Wise Agent answered ' +
						id +
						', but its reply was unexpected at ') +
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
	account: { get: operation('account.get') },
	pipelines: { list: operation('pipelines.list') },
	sources: { list: operation('sources.list') },
	team: {
		list: operation('team.list'),
		listOutside: operation('team.listOutside'),
	},
	contacts: {
		list: operation('contacts.list'),
		count: operation('contacts.count'),
		get: operation('contacts.get'),
		create: operation('contacts.create'),
		update: operation('contacts.update'),
		assign: operation('contacts.assign'),
		markDoNotCall: operation('contacts.markDoNotCall'),
	},
	contactAddresses: {
		list: operation('contactAddresses.list'),
		create: operation('contactAddresses.create'),
	},
	contactCustomFields: { create: operation('contactCustomFields.create') },
	contactNotes: {
		list: operation('contactNotes.list'),
		create: operation('contactNotes.create'),
		update: operation('contactNotes.update'),
		setCategories: operation('contactNotes.setCategories'),
		delete: operation('contactNotes.delete'),
	},
	categories: {
		list: operation('categories.list'),
		count: operation('categories.count'),
		create: operation('categories.create'),
		addContacts: operation('categories.addContacts'),
		removeContacts: operation('categories.removeContacts'),
	},
	vendors: { list: operation('vendors.list') },
	calls: {
		list: operation('calls.list'),
		create: operation('calls.create'),
		update: operation('calls.update'),
		delete: operation('calls.delete'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
	},
	calendar: {
		list: operation('calendar.list'),
		createEvent: operation('calendar.createEvent'),
	},
	properties: {
		list: operation('properties.list'),
		get: operation('properties.get'),
		create: operation('properties.create'),
		update: operation('properties.update'),
		delete: operation('properties.delete'),
		addPhotos: operation('properties.addPhotos'),
		connectContact: operation('properties.connectContact'),
	},
	searchProfiles: {
		list: operation('searchProfiles.list'),
		get: operation('searchProfiles.get'),
		create: operation('searchProfiles.create'),
		update: operation('searchProfiles.update'),
	},
	programs: {
		list: operation('programs.list'),
		addContacts: operation('programs.addContacts'),
	},
	contents: {
		list: operation('contents.list'),
		get: operation('contents.get'),
		listCategories: operation('contents.listCategories'),
		create: operation('contents.create'),
		replace: operation('contents.replace'),
	},
	transactions: {
		list: operation('transactions.list'),
		listNotes: operation('transactions.listNotes'),
	},
	files: { attach: operation('files.attach') },
	webhookSubscriptions: {
		list: operation('webhookSubscriptions.list'),
		create: operation('webhookSubscriptions.create'),
		replace: operation('webhookSubscriptions.replace'),
		delete: operation('webhookSubscriptions.delete'),
	},
};
