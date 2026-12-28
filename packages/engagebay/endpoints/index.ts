import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { notSent, sendAuthorized, unclear } from '../client';
import type { EngagebayContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	engagebayEndpointInputSchemas as inputs,
	engagebayEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

// Only names from the schema are shown. A key that someone chose, such as a phone
// number in a list of custom fields, becomes *.
const isOurs = (schema: z.ZodType) => {
	const names = JSON.stringify(
		z.toJSONSchema(schema, { io: 'input', unrepresentable: 'any' }),
	);
	return (name: PropertyKey) => names.includes(JSON.stringify(name) + ':');
};
const place = (schema: z.ZodType, issue?: { path: PropertyKey[] }) => {
	const ours = isOurs(schema);
	return (
		issue?.path
			.map((part) =>
				typeof part === 'number' || ours(part) ? String(part) : '*',
			)
			.join('.') || 'request'
	);
};

// What is wrong, in our own words. Values and the messages about them stay out, and so
// does a name the schema doesn't have: it can be a customer's.
const reason = (schema: z.ZodType, issue?: z.core.$ZodIssue) => {
	if (issue?.code === 'custom' && issue.message !== 'Invalid input')
		return ' ' + issue.message + '.';
	if (issue?.code !== 'unrecognized_keys') return '';
	const names = issue.keys.filter(isOurs(schema)).slice(0, 5);
	return names.length
		? ' It does not take ' + names.join(', ') + ' here.'
		: ' It has a field that this does not know.';
};

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<EngagebayContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw notSent(
				id,
				'Invalid EngageBay ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(inputs[id], input.error.issues[0]),
			);
		const raw = await sendAuthorized(
			ctx,
			id,
			// A field that is undefined was not given, so it can't take the place of a saved
			// value. Every input schema is an object of JSON values.
			JSON.parse(JSON.stringify(input.data)) as Record<string, unknown>,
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
			throw unclear(
				id,
				routes[id],
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty EngageBay ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'EngageBay accepted ' + id + ', but its reply was unexpected at ') +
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
	contacts: {
		list: operation('contacts.list'),
		get: operation('contacts.get'),
		getByEmail: operation('contacts.getByEmail'),
		search: operation('contacts.search'),
		create: operation('contacts.create'),
		createBatch: operation('contacts.createBatch'),
		update: operation('contacts.update'),
		delete: operation('contacts.delete'),
		setOwner: operation('contacts.setOwner'),
		addScore: operation('contacts.addScore'),
		listTags: operation('contacts.listTags'),
		listTagsByEmail: operation('contacts.listTagsByEmail'),
		addTags: operation('contacts.addTags'),
		addTagsByEmail: operation('contacts.addTagsByEmail'),
		removeTags: operation('contacts.removeTags'),
		removeTagsByEmail: operation('contacts.removeTagsByEmail'),
		listNotes: operation('contacts.listNotes'),
		listCalls: operation('contacts.listCalls'),
	},
	companies: {
		list: operation('companies.list'),
		get: operation('companies.get'),
		search: operation('companies.search'),
		create: operation('companies.create'),
		update: operation('companies.update'),
		delete: operation('companies.delete'),
		addContact: operation('companies.addContact'),
		addContactByEmail: operation('companies.addContactByEmail'),
	},
	deals: {
		list: operation('deals.list'),
		get: operation('deals.get'),
		search: operation('deals.search'),
		create: operation('deals.create'),
		createForContact: operation('deals.createForContact'),
		updateFields: operation('deals.updateFields'),
		update: operation('deals.update'),
		moveToMilestone: operation('deals.moveToMilestone'),
		delete: operation('deals.delete'),
	},
	tracks: {
		list: operation('tracks.list'),
		get: operation('tracks.get'),
		create: operation('tracks.create'),
		update: operation('tracks.update'),
	},
	events: {
		list: operation('events.list'),
		listForContact: operation('events.listForContact'),
		create: operation('events.create'),
		update: operation('events.update'),
	},
	tasks: {
		list: operation('tasks.list'),
		get: operation('tasks.get'),
		create: operation('tasks.create'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
	},
	notes: { create: operation('notes.create') },
	forms: {
		list: operation('forms.list'),
		addContact: operation('forms.addContact'),
	},
	sequences: { addContact: operation('sequences.addContact') },
	lists: {
		list: operation('lists.list'),
		addContact: operation('lists.addContact'),
	},
	users: {
		list: operation('users.list'),
		getProfile: operation('users.getProfile'),
	},
	customFields: {
		list: operation('customFields.list'),
		create: operation('customFields.create'),
		update: operation('customFields.update'),
	},
	tickets: {
		list: operation('tickets.list'),
		get: operation('tickets.get'),
		create: operation('tickets.create'),
		delete: operation('tickets.delete'),
	},
	tags: { list: operation('tags.list'), create: operation('tags.create') },
	products: {
		list: operation('products.list'),
		get: operation('products.get'),
		getByName: operation('products.getByName'),
		create: operation('products.create'),
		update: operation('products.update'),
		replace: operation('products.replace'),
		delete: operation('products.delete'),
		addToContact: operation('products.addToContact'),
		removeFromContact: operation('products.removeFromContact'),
	},
	broadcasts: { send: operation('broadcasts.send') },
};
