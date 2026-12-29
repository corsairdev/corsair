import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { SolapiContext } from '../index';
import { fileMeta, fileSchemas, uploadFile } from './files';
import { routes } from './routes';
import {
	solapiEndpointInputSchemas as inputs,
	solapiEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<SolapiContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid SOLAPI ' +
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
					? 'Invalid or empty SOLAPI ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'SOLAPI accepted ' + id + ', but its reply was unexpected at ') +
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
	balance: {
		get: operation('balance.get'),
		listHistory: operation('balance.listHistory'),
		listTopUps: operation('balance.listTopUps'),
	},
	prices: {
		get: operation('prices.get'),
		listByCountry: operation('prices.listByCountry'),
	},
	messages: {
		send: operation('messages.send'),
		list: operation('messages.list'),
	},
	statistics: {
		get: operation('statistics.get'),
		listDaily: operation('statistics.listDaily'),
	},
	groups: {
		list: operation('groups.list'),
		get: operation('groups.get'),
		create: operation('groups.create'),
		listMessages: operation('groups.listMessages'),
		addMessages: operation('groups.addMessages'),
		removeMessages: operation('groups.removeMessages'),
		send: operation('groups.send'),
		schedule: operation('groups.schedule'),
		cancelSchedule: operation('groups.cancelSchedule'),
		delete: operation('groups.delete'),
	},
	senderNumbers: {
		list: operation('senderNumbers.list'),
		listActive: operation('senderNumbers.listActive'),
		check: operation('senderNumbers.check'),
		register: operation('senderNumbers.register'),
		setStatus: operation('senderNumbers.setStatus'),
		delete: operation('senderNumbers.delete'),
	},
	senderAliases: {
		list: operation('senderAliases.list'),
		set: operation('senderAliases.set'),
		delete: operation('senderAliases.delete'),
	},
	channels: {
		list: operation('channels.list'),
		get: operation('channels.get'),
		listCategories: operation('channels.listCategories'),
		requestToken: operation('channels.requestToken'),
		add: operation('channels.add'),
		remove: operation('channels.remove'),
	},
	templates: {
		list: operation('templates.list'),
		get: operation('templates.get'),
		listSendable: operation('templates.listSendable'),
		listCategories: operation('templates.listCategories'),
		create: operation('templates.create'),
		update: operation('templates.update'),
		rename: operation('templates.rename'),
		requestReview: operation('templates.requestReview'),
		cancelReview: operation('templates.cancelReview'),
		reactivate: operation('templates.reactivate'),
		delete: operation('templates.delete'),
	},
	brandTemplates: {
		list: operation('brandTemplates.list'),
		listSendable: operation('brandTemplates.listSendable'),
		create: operation('brandTemplates.create'),
		update: operation('brandTemplates.update'),
		copy: operation('brandTemplates.copy'),
		delete: operation('brandTemplates.delete'),
	},
	files: {
		list: operation('files.list'),
		get: operation('files.get'),
		delete: operation('files.delete'),
		upload: uploadFile,
	},
};
