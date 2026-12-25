import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { CheckfrontContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	checkfrontEndpointInputSchemas as inputs,
	checkfrontEndpointOutputSchemas as outputs,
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
	ctx: CheckfrontContext & { _refreshAuth?: () => Promise<string> },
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
): CorsairEndpoint<CheckfrontContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Checkfront ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Checkfront ${id} answered in a shape this operation does not know, at ${where}.`
					: `Checkfront accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	company: {
		get: operation('company.get'),
		listStaff: operation('company.listStaff'),
	},
	bookings: {
		list: operation('bookings.list'),
		get: operation('bookings.get'),
		getInvoice: operation('bookings.getInvoice'),
		checkIn: operation('bookings.checkIn'),
		checkOut: operation('bookings.checkOut'),
		setStatus: operation('bookings.setStatus'),
		markPaid: operation('bookings.markPaid'),
		setBookmark: operation('bookings.setBookmark'),
		addNote: operation('bookings.addNote'),
		listNotes: operation('bookings.listNotes'),
		getForm: operation('bookings.getForm'),
		create: operation('bookings.create'),
	},
	sessions: {
		get: operation('sessions.get'),
		update: operation('sessions.update'),
		clear: operation('sessions.clear'),
		end: operation('sessions.end'),
	},
	items: {
		listCategories: operation('items.listCategories'),
		list: operation('items.list'),
		get: operation('items.get'),
		listCalendar: operation('items.listCalendar'),
		getCalendar: operation('items.getCalendar'),
	},
	customers: {
		list: operation('customers.list'),
		get: operation('customers.get'),
	},
	events: { list: operation('events.list'), get: operation('events.get') },
};
