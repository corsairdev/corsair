import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { HardcoverContext } from '../index';
import { addBook, listMeta, listSchemas } from './lists';
import type { Route } from './routes';
import { routes } from './routes';
import {
	hardcoverEndpointInputSchemas as inputs,
	hardcoverEndpointOutputSchemas as outputs,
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

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<HardcoverContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Hardcover ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.',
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
					? 'Invalid or empty Hardcover ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Hardcover accepted ' + id + ', but its reply was unexpected at ') +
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
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...listMeta };
export const endpointSchemas = { ...routeSchemas, ...listSchemas };

export const endpoints = {
	account: { get: operation('account.get') },
	catalog: { search: operation('catalog.search') },
	books: {
		get: operation('books.get'),
		getMany: operation('books.getMany'),
		listTrending: operation('books.listTrending'),
		listEditions: operation('books.listEditions'),
	},
	editions: {
		get: operation('editions.get'),
		findByIsbn: operation('editions.findByIsbn'),
	},
	authors: {
		get: operation('authors.get'),
		listBooks: operation('authors.listBooks'),
	},
	series: {
		get: operation('series.get'),
		listBooks: operation('series.listBooks'),
	},
	characters: { get: operation('characters.get') },
	publishers: { get: operation('publishers.get') },
	library: {
		list: operation('library.list'),
		getBook: operation('library.getBook'),
		addBook: operation('library.addBook'),
		update: operation('library.update'),
		publishReview: operation('library.publishReview'),
		setPrivacy: operation('library.setPrivacy'),
		removeBook: operation('library.removeBook'),
	},
	reads: {
		add: operation('reads.add'),
		update: operation('reads.update'),
		delete: operation('reads.delete'),
	},
	journal: {
		listForBook: operation('journal.listForBook'),
		add: operation('journal.add'),
		update: operation('journal.update'),
		setPrivacy: operation('journal.setPrivacy'),
		delete: operation('journal.delete'),
	},
	lists: {
		list: operation('lists.list'),
		get: operation('lists.get'),
		create: operation('lists.create'),
		update: operation('lists.update'),
		setPrivacy: operation('lists.setPrivacy'),
		delete: operation('lists.delete'),
		addBookToShared: operation('lists.addBookToShared'),
		removeBook: operation('lists.removeBook'),
		addBook: addBook,
	},
	goals: {
		list: operation('goals.list'),
		create: operation('goals.create'),
		update: operation('goals.update'),
		delete: operation('goals.delete'),
	},
	notifications: { list: operation('notifications.list') },
};
