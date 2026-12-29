import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { InstapaperContext } from '../index';
import { fileMeta, fileSchemas, uploadFile } from './files';
import { routes } from './routes';
import {
	instapaperEndpointInputSchemas as inputs,
	instapaperEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<InstapaperContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Instapaper ' +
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
					? 'Invalid or empty Instapaper ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Instapaper accepted ' +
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
	account: { get: operation('account.get') },
	bookmarks: {
		list: operation('bookmarks.list'),
		listChanges: operation('bookmarks.listChanges'),
		save: operation('bookmarks.save'),
		savePrivate: operation('bookmarks.savePrivate'),
		update: operation('bookmarks.update'),
		move: operation('bookmarks.move'),
		publish: operation('bookmarks.publish'),
		like: operation('bookmarks.like'),
		unlike: operation('bookmarks.unlike'),
		updateTags: operation('bookmarks.updateTags'),
		delete: operation('bookmarks.delete'),
		getContent: operation('bookmarks.getContent'),
		parseHtml: operation('bookmarks.parseHtml'),
		uploadFile: uploadFile,
	},
	folders: {
		list: operation('folders.list'),
		create: operation('folders.create'),
		reorder: operation('folders.reorder'),
		delete: operation('folders.delete'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		rename: operation('tags.rename'),
	},
	highlights: {
		list: operation('highlights.list'),
		create: operation('highlights.create'),
		delete: operation('highlights.delete'),
	},
};
