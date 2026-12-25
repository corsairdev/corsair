import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { SmartsuiteContext } from '../index';
import { routes } from './routes';
import {
	smartsuiteEndpointInputSchemas as inputs,
	smartsuiteEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<SmartsuiteContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid SmartSuite ' +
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
					? 'Invalid or empty SmartSuite ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'SmartSuite accepted ' +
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
	solutions: {
		list: operation('solutions.list'),
		get: operation('solutions.get'),
		create: operation('solutions.create'),
		isNameFree: operation('solutions.isNameFree'),
		duplicate: operation('solutions.duplicate'),
		copyToWorkspace: operation('solutions.copyToWorkspace'),
	},
	tables: {
		list: operation('tables.list'),
		get: operation('tables.get'),
		create: operation('tables.create'),
	},
	fields: {
		create: operation('fields.create'),
		createMany: operation('fields.createMany'),
		update: operation('fields.update'),
		delete: operation('fields.delete'),
	},
	records: {
		list: operation('records.list'),
		get: operation('records.get'),
		listDeleted: operation('records.listDeleted'),
		create: operation('records.create'),
		createMany: operation('records.createMany'),
		update: operation('records.update'),
		updateMany: operation('records.updateMany'),
		replace: operation('records.replace'),
		replaceMany: operation('records.replaceMany'),
		delete: operation('records.delete'),
		deleteMany: operation('records.deleteMany'),
		restore: operation('records.restore'),
	},
	files: {
		attach: operation('files.attach'),
		createPublicUrl: operation('files.createPublicUrl'),
	},
	comments: {
		list: operation('comments.list'),
		create: operation('comments.create'),
		assign: operation('comments.assign'),
	},
	views: {
		create: operation('views.create'),
		createShared: operation('views.createShared'),
		listRecords: operation('views.listRecords'),
	},
	members: {
		list: operation('members.list'),
		updateProfile: operation('members.updateProfile'),
		update: operation('members.update'),
	},
	teams: { list: operation('teams.list'), create: operation('teams.create') },
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		listEvents: operation('webhooks.listEvents'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
};
