import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { GlideContext } from '../index';
import { fileMeta, fileSchemas, uploadFile } from './files';
import { routes } from './routes';
import {
	glideEndpointInputSchemas as inputs,
	glideEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<GlideContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Glide ' +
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
					? 'Invalid or empty Glide ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Glide accepted ' + id + ', but its reply was unexpected at ') +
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
export const endpointMeta = {
	...fileMeta,
	...(Object.fromEntries(
		ids.map((id) => {
			const { description, riskLevel } = routes[id];
			return [id, { description, riskLevel }];
		}),
	) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> }),
};
export const endpointSchemas = {
	...fileSchemas,
	...(Object.fromEntries(
		ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
	) as {
		[K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] };
	}),
};

export const endpoints = {
	tables: {
		list: operation('tables.list'),
		getVersion: operation('tables.getVersion'),
		create: operation('tables.create'),
		createFromStash: operation('tables.createFromStash'),
		importFromUrl: operation('tables.importFromUrl'),
		overwrite: operation('tables.overwrite'),
	},
	rows: {
		list: operation('rows.list'),
		get: operation('rows.get'),
		add: operation('rows.add'),
		addFromStash: operation('rows.addFromStash'),
		update: operation('rows.update'),
		delete: operation('rows.delete'),
	},
	jobs: { get: operation('jobs.get') },
	stashes: {
		put: operation('stashes.put'),
		delete: operation('stashes.delete'),
	},
	files: { upload: uploadFile },
};
