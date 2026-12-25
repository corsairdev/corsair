import type { CorsairEndpoint } from 'corsair/core';
import { ApiError } from 'corsair/http';
import type { z } from 'zod';
import { send } from '../client';
import type { SmoobuContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	smoobuEndpointInputSchemas as inputs,
	smoobuEndpointOutputSchemas as outputs,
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
	ctx: SmoobuContext & { _refreshAuth?: () => Promise<string> },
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
): CorsairEndpoint<SmoobuContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Smoobu ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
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
					? `Smoobu ${id} answered in a shape this operation does not know, at ${where}.`
					: `Smoobu accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	account: { get: operation('account.get') },
	availability: { check: operation('availability.check') },
	bookings: {
		list: operation('bookings.list'),
		create: operation('bookings.create'),
		get: operation('bookings.get'),
		update: operation('bookings.update'),
		setPrice: operation('bookings.setPrice'),
		cancel: operation('bookings.cancel'),
		listPlaceholders: operation('bookings.listPlaceholders'),
	},
	priceElements: {
		list: operation('priceElements.list'),
		create: operation('priceElements.create'),
		get: operation('priceElements.get'),
		update: operation('priceElements.update'),
		delete: operation('priceElements.delete'),
	},
	rates: { list: operation('rates.list'), update: operation('rates.update') },
	apartments: {
		list: operation('apartments.list'),
		get: operation('apartments.get'),
	},
	messages: {
		list: operation('messages.list'),
		listThreads: operation('messages.listThreads'),
		sendToGuest: operation('messages.sendToGuest'),
		sendToHost: operation('messages.sendToHost'),
	},
	addons: {
		list: operation('addons.list'),
		listForApartment: operation('addons.listForApartment'),
	},
	placeholders: {
		list: operation('placeholders.list'),
		create: operation('placeholders.create'),
		get: operation('placeholders.get'),
		update: operation('placeholders.update'),
		delete: operation('placeholders.delete'),
	},
	placeholderTranslations: {
		list: operation('placeholderTranslations.list'),
		create: operation('placeholderTranslations.create'),
		get: operation('placeholderTranslations.get'),
		update: operation('placeholderTranslations.update'),
		delete: operation('placeholderTranslations.delete'),
	},
	guests: { list: operation('guests.list'), get: operation('guests.get') },
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
};
