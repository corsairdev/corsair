import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { OwnerRezContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	ownerrezEndpointInputSchemas as inputs,
	ownerrezEndpointOutputSchemas as outputs,
} from './types';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

/** Names from a request or reply as they go into an error. A name can be data, such as an email address, so only what looks like a field is repeated. */
const field = (name: PropertyKey) =>
	/^(\d{1,4}|[a-z_][\w-]{0,63})$/i.test(String(name))
		? String(name)
		: '(name left out)';
const place = (issue: z.core.$ZodIssue | undefined, top: string) =>
	issue?.path.map(field).join('.') || top;
const reason = (issue: z.core.$ZodIssue | undefined) =>
	issue?.code === 'unrecognized_keys'
		? `there is no field ${issue.keys.map(field).join(', ')}`
		: (issue?.message ?? 'not accepted');

// Corsair renews a refused sign-in for reads. A refused change did nothing, so it is sent once more here.
async function authorized(
	ctx: OwnerRezContext & { _refreshAuth?: () => Promise<string> },
	id: Id,
	args: Parameters<typeof send>[2],
) {
	try {
		return await send(ctx.key, id, args);
	} catch (error) {
		if (
			!(error instanceof ApiError && error.status === 401) ||
			!ctx._refreshAuth ||
			routes[id].riskLevel === 'read'
		)
			throw error;
		return send(await ctx._refreshAuth(), id, args);
	}
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<OwnerRezContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid OwnerRez ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. An argument given as undefined counts as left out.
		const given = Object.fromEntries(
			Object.entries(input.data as Record<string, unknown>).filter(
				([, value]) => value !== undefined,
			),
		);
		const raw = await authorized(ctx, id, given);
		const output = outputs[id].safeParse(raw);
		const { empty, riskLevel }: Route = routes[id];
		// Nothing has to come back from this change. A blank answer, true, or an object that reports no error means that it is done.
		if (
			!output.success &&
			empty &&
			riskLevel !== 'read' &&
			(raw === true || typeof raw === 'object')
		)
			return null as Output<K>;
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `OwnerRez ${id} answered in a shape this operation does not know, at ${where}.`
					: `OwnerRez accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
			);
		}
		// The schema for this id checked the value; indexing by id widened its type.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as Id[];
export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel, irreversible }: Route = routes[id];
		return [
			id,
			{ description, riskLevel, ...(irreversible && { irreversible }) },
		];
	}),
) as { [K in Id]: Pick<(typeof routes)[K], 'description' | 'riskLevel'> };
export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as { [K in Id]: { input: (typeof inputs)[K]; output: (typeof outputs)[K] } };

export const endpoints = {
	agreements: { list: operation('agreements.list') },
	attachments: {
		list: operation('attachments.list'),
		create: operation('attachments.create'),
		get: operation('attachments.get'),
		update: operation('attachments.update'),
		delete: operation('attachments.delete'),
	},
	bookings: {
		list: operation('bookings.list'),
		create: operation('bookings.create'),
		cancel: operation('bookings.cancel'),
		get: operation('bookings.get'),
		update: operation('bookings.update'),
		changeStay: operation('bookings.changeStay'),
		delete: operation('bookings.delete'),
	},
	calendar: {
		list: operation('calendar.list'),
		get: operation('calendar.get'),
	},
	contacts: {
		get: operation('contacts.get'),
		update: operation('contacts.update'),
		setAddresses: operation('contacts.setAddresses'),
		setConsent: operation('contacts.setConsent'),
		delete: operation('contacts.delete'),
		deleteEmail: operation('contacts.deleteEmail'),
		deletePhone: operation('contacts.deletePhone'),
		deleteAddress: operation('contacts.deleteAddress'),
		list: operation('contacts.list'),
		create: operation('contacts.create'),
	},
	deposits: {
		list: operation('deposits.list'),
		get: operation('deposits.get'),
	},
	discounts: {
		list: operation('discounts.list'),
		create: operation('discounts.create'),
		get: operation('discounts.get'),
		update: operation('discounts.update'),
		delete: operation('discounts.delete'),
	},
	expenseCategories: {
		list: operation('expenseCategories.list'),
		create: operation('expenseCategories.create'),
		get: operation('expenseCategories.get'),
		update: operation('expenseCategories.update'),
		delete: operation('expenseCategories.delete'),
	},
	expenses: {
		list: operation('expenses.list'),
		create: operation('expenses.create'),
		get: operation('expenses.get'),
		update: operation('expenses.update'),
		delete: operation('expenses.delete'),
	},
	fees: { list: operation('fees.list'), get: operation('fees.get') },
	fieldDefinitions: {
		list: operation('fieldDefinitions.list'),
		create: operation('fieldDefinitions.create'),
		get: operation('fieldDefinitions.get'),
		update: operation('fieldDefinitions.update'),
		delete: operation('fieldDefinitions.delete'),
	},
	fields: {
		list: operation('fields.list'),
		create: operation('fields.create'),
		deleteByDefinition: operation('fields.deleteByDefinition'),
		get: operation('fields.get'),
		update: operation('fields.update'),
		delete: operation('fields.delete'),
	},
	files: {
		upload: operation('files.upload'),
		get: operation('files.get'),
		discard: operation('files.discard'),
		download: operation('files.download'),
	},
	inquiries: {
		list: operation('inquiries.list'),
		get: operation('inquiries.get'),
	},
	listingSites: {
		list: operation('listingSites.list'),
		get: operation('listingSites.get'),
	},
	listings: {
		list: operation('listings.list'),
		get: operation('listings.get'),
	},
	messages: {
		get: operation('messages.get'),
		list: operation('messages.list'),
		send: operation('messages.send'),
	},
	notes: {
		list: operation('notes.list'),
		create: operation('notes.create'),
		get: operation('notes.get'),
		update: operation('notes.update'),
		delete: operation('notes.delete'),
	},
	owners: { list: operation('owners.list'), get: operation('owners.get') },
	payments: {
		list: operation('payments.list'),
		get: operation('payments.get'),
	},
	properties: {
		list: operation('properties.list'),
		get: operation('properties.get'),
		search: operation('properties.search'),
	},
	quotes: {
		list: operation('quotes.list'),
		create: operation('quotes.create'),
		preview: operation('quotes.preview'),
		get: operation('quotes.get'),
		update: operation('quotes.update'),
		setHold: operation('quotes.setHold'),
		delete: operation('quotes.delete'),
	},
	refunds: { list: operation('refunds.list'), get: operation('refunds.get') },
	reviews: { list: operation('reviews.list'), get: operation('reviews.get') },
	spotRates: {
		list: operation('spotRates.list'),
		update: operation('spotRates.update'),
	},
	surcharges: {
		get: operation('surcharges.get'),
		update: operation('surcharges.update'),
		delete: operation('surcharges.delete'),
		list: operation('surcharges.list'),
		create: operation('surcharges.create'),
	},
	tagDefinitions: {
		list: operation('tagDefinitions.list'),
		create: operation('tagDefinitions.create'),
		get: operation('tagDefinitions.get'),
		update: operation('tagDefinitions.update'),
		delete: operation('tagDefinitions.delete'),
	},
	tags: {
		list: operation('tags.list'),
		create: operation('tags.create'),
		removeByName: operation('tags.removeByName'),
		get: operation('tags.get'),
		remove: operation('tags.remove'),
	},
	tasks: {
		list: operation('tasks.list'),
		create: operation('tasks.create'),
		get: operation('tasks.get'),
		update: operation('tasks.update'),
		delete: operation('tasks.delete'),
	},
	threads: { list: operation('threads.list'), get: operation('threads.get') },
	users: { list: operation('users.list'), get: operation('users.get') },
	account: { get: operation('account.get') },
	webhookSubscriptions: {
		list: operation('webhookSubscriptions.list'),
		create: operation('webhookSubscriptions.create'),
		get: operation('webhookSubscriptions.get'),
		delete: operation('webhookSubscriptions.delete'),
		listCategories: operation('webhookSubscriptions.listCategories'),
	},
};
