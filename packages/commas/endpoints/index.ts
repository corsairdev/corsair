import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { CommasContext } from '../index';
import type { Route } from '../transport';
import { routes } from './routes';
import {
	commasEndpointInputSchemas as inputs,
	commasEndpointOutputSchemas as outputs,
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

/** A message on its own can be "Not saved", so it is no yes. A status beside it can make it one. */
// The reply has passed no schema yet.
const onlyWords = (raw: unknown) => {
	const names = Object.keys(Object(raw));
	return (
		names.some((name) =>
			/^(message|msg|details?|description|reason)$/i.test(name),
		) &&
		names.every((name) =>
			/^(message|msg|details?|description|reason|title|type|code|status|timestamp|(request|trace|correlation)_?id)$/i.test(
				name,
			),
		) &&
		!/^(ok|success)$/i.test(String(Object(raw).status))
	);
};

/** Why a change that was accepted cannot be called done. */
// The reply has passed no schema yet.
function doubt(route: Route, raw: unknown) {
	if (route.riskLevel === 'read') return undefined;
	if (onlyWords(raw))
		return 'its reply is only a message, which does not say that it worked';
	return undefined;
}

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<CommasContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args ?? {});
		if (!input.success) {
			const issue = input.error.issues[0];
			throw new Error(
				`Invalid Commas ${id} input at ${place(issue, 'request')}: ${reason(issue)}`,
			);
		}
		// Every input schema is an object. The transport reads only the keys the route names.
		const values = input.data as Record<string, unknown>;
		const raw = await send(ctx.key, id, values);
		const unclear = doubt(routes[id], raw);
		if (unclear)
			throw new Error(
				`Commas accepted ${id}, but ${unclear}. Check the outcome before retrying.`,
			);
		const output = outputs[id].safeParse(raw);
		const { riskLevel }: Route = routes[id];
		if (!output.success) {
			const where = place(output.error.issues[0], 'the top level');
			throw new Error(
				riskLevel === 'read'
					? `Commas ${id} answered in a shape this operation does not know, at ${where}.`
					: `Commas accepted ${id}, but its reply has a shape this operation does not know, at ${where}. Check the outcome before retrying.`,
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
	checkoutSessions: {
		create: operation('checkoutSessions.create'),
		get: operation('checkoutSessions.get'),
		delete: operation('checkoutSessions.delete'),
		listTransactions: operation('checkoutSessions.listTransactions'),
		createEmbedded: operation('checkoutSessions.createEmbedded'),
		updateEmbedded: operation('checkoutSessions.updateEmbedded'),
	},
	customers: {
		list: operation('customers.list'),
		listPaymentMethods: operation('customers.listPaymentMethods'),
		charge: operation('customers.charge'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		listForSession: operation('subscriptions.listForSession'),
		listForProduct: operation('subscriptions.listForProduct'),
		cancel: operation('subscriptions.cancel'),
		extend: operation('subscriptions.extend'),
		listUpgrades: operation('subscriptions.listUpgrades'),
		previewUpgrade: operation('subscriptions.previewUpgrade'),
		upgrade: operation('subscriptions.upgrade'),
	},
	subscriptionLinks: {
		create: operation('subscriptionLinks.create'),
		preview: operation('subscriptionLinks.preview'),
	},
	discountCodes: {
		list: operation('discountCodes.list'),
		create: operation('discountCodes.create'),
		get: operation('discountCodes.get'),
		update: operation('discountCodes.update'),
		delete: operation('discountCodes.delete'),
	},
	products: {
		list: operation('products.list'),
		create: operation('products.create'),
		listTransactions: operation('products.listTransactions'),
	},
	invoices: {
		list: operation('invoices.list'),
		create: operation('invoices.create'),
		getNextNumber: operation('invoices.getNextNumber'),
		get: operation('invoices.get'),
		resend: operation('invoices.resend'),
		void: operation('invoices.void'),
		markPaid: operation('invoices.markPaid'),
	},
	transactions: {
		get: operation('transactions.get'),
		list: operation('transactions.list'),
		refund: operation('transactions.refund'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
		test: operation('webhooks.test'),
	},
};
