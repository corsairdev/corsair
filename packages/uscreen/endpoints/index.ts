import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { UscreenContext } from '../index';
import { routes } from './routes';
import {
	uscreenEndpointInputSchemas as inputs,
	uscreenEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<UscreenContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Uscreen ' +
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
					? 'Invalid or empty Uscreen ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Uscreen accepted ' + id + ', but its reply was unexpected at ') +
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
	analytics: {
		listViews: operation('analytics.listViews'),
		getWatchTime: operation('analytics.getWatchTime'),
		summarize: operation('analytics.summarize'),
	},
	customers: {
		list: operation('customers.list'),
		get: operation('customers.get'),
		create: operation('customers.create'),
		update: operation('customers.update'),
		updateAccount: operation('customers.updateAccount'),
		createSignInLink: operation('customers.createSignInLink'),
	},
	emailTopics: { list: operation('emailTopics.list') },
	accesses: {
		list: operation('accesses.list'),
		get: operation('accesses.get'),
		grant: operation('accesses.grant'),
		revoke: operation('accesses.revoke'),
	},
	subscriptions: {
		get: operation('subscriptions.get'),
		create: operation('subscriptions.create'),
		cancel: operation('subscriptions.cancel'),
	},
	groups: {
		list: operation('groups.list'),
		create: operation('groups.create'),
		delete: operation('groups.delete'),
	},
	groupMembers: {
		list: operation('groupMembers.list'),
		add: operation('groupMembers.add'),
		remove: operation('groupMembers.remove'),
	},
	invoices: {
		list: operation('invoices.list'),
		get: operation('invoices.get'),
	},
	offers: { list: operation('offers.list'), get: operation('offers.get') },
	contents: {
		list: operation('contents.list'),
		get: operation('contents.get'),
		publish: operation('contents.publish'),
		unpublish: operation('contents.unpublish'),
		schedule: operation('contents.schedule'),
	},
	playlistItems: {
		list: operation('playlistItems.list'),
		get: operation('playlistItems.get'),
	},
	videos: { list: operation('videos.list'), get: operation('videos.get') },
};
