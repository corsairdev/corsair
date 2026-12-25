import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import type { Fields } from '../client';
import { sendAuthorized } from '../client';
import type { InternetarchiveContext } from '../index';
import {
	create,
	download,
	fileMeta,
	fileSchemas,
	remove,
	upload,
} from './files';
import { routes } from './routes';
import { bodies, inputsToSend, outputsToReturn } from './shapes';
import {
	internetarchiveEndpointInputSchemas as inputs,
	internetarchiveEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<InternetarchiveContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Internet Archive ' +
					id +
					' input at ' +
					place(inputs[id], input.error.issues[0]) +
					'.' +
					reason(input.error.issues[0]),
			);
		// Every input schema is an object. The client reads the fields its route names.
		const given = input.data as Fields;
		const reply = await sendAuthorized(
			ctx,
			id,
			inputsToSend[id]?.(given) ?? given,
			bodies[id]?.(given),
		);
		const raw = outputsToReturn[id] ? outputsToReturn[id](reply, given) : reply;
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Internet Archive ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Internet Archive accepted ' +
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
const routeMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
const routeSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpointMeta = { ...routeMeta, ...fileMeta };
export const endpointSchemas = { ...routeSchemas, ...fileSchemas };

export const endpoints = {
	items: {
		search: operation('items.search'),
		count: operation('items.count'),
		scan: operation('items.scan'),
		get: operation('items.get'),
		getMetadata: operation('items.getMetadata'),
		checkIdentifier: operation('items.checkIdentifier'),
		updateMetadata: operation('items.updateMetadata'),
		derive: operation('items.derive'),
		hide: operation('items.hide'),
		unhide: operation('items.unhide'),
		rename: operation('items.rename'),
		delete: operation('items.delete'),
		create: create,
	},
	files: {
		list: operation('files.list'),
		updateMetadata: operation('files.updateMetadata'),
		download: download,
		upload: upload,
		delete: remove,
	},
	reviews: {
		list: operation('reviews.list'),
		getMine: operation('reviews.getMine'),
		save: operation('reviews.save'),
		delete: operation('reviews.delete'),
	},
	lists: {
		listForItem: operation('lists.listForItem'),
		listItems: operation('lists.listItems'),
		addItem: operation('lists.addItem'),
		removeItem: operation('lists.removeItem'),
	},
	views: {
		getTotals: operation('views.getTotals'),
		getDaily: operation('views.getDaily'),
		getItemRegions: operation('views.getItemRegions'),
		getCollectionRegions: operation('views.getCollectionRegions'),
		getContributorRegions: operation('views.getContributorRegions'),
	},
	wayback: {
		findClosest: operation('wayback.findClosest'),
		listCaptures: operation('wayback.listCaptures'),
	},
	pages: {
		save: operation('pages.save'),
		getSave: operation('pages.getSave'),
		listSaves: operation('pages.listSaves'),
		listOutlinkSaves: operation('pages.listOutlinkSaves'),
		getLimits: operation('pages.getLimits'),
		getServiceStatus: operation('pages.getServiceStatus'),
	},
	account: {
		get: operation('account.get'),
		checkUploads: operation('account.checkUploads'),
	},
	tasks: {
		list: operation('tasks.list'),
		getLog: operation('tasks.getLog'),
		rerun: operation('tasks.rerun'),
		getLimits: operation('tasks.getLimits'),
	},
};
