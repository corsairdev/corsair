import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args } from '../client';
import { send } from '../client';
import type { HotmartContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	hotmartEndpointInputSchemas as inputs,
	hotmartEndpointOutputSchemas as outputs,
} from './types';

export type OperationId = keyof typeof routes;
type Input<K extends OperationId> = z.input<(typeof inputs)[K]>;
type Output<K extends OperationId> = z.output<(typeof outputs)[K]>;

/** The parts of a schema that lead to a field. */
type Node = {
	shape?: Record<string, Node>;
	element?: Node;
	unwrap?: () => Node;
};

/** Names a field as far as the schema declares it. The keys of a free-form record can be personal. */
function nameOf(schema: object, path: PropertyKey[] = []) {
	const names: PropertyKey[] = [];
	let node: Node | undefined = schema;
	for (const part of path) {
		while (node?.unwrap && !node.element) node = node.unwrap();
		node =
			typeof part === 'number' ? node?.element : node?.shape?.[String(part)];
		if (!node) break;
		names.push(part);
	}
	return names.join('.');
}

function operation<K extends OperationId>(
	id: K,
): CorsairEndpoint<HotmartContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const where =
				nameOf(inputs[id], input.error.issues[0]?.path) || 'request';
			throw new Error(`Invalid Hotmart ${id} input at ${where}`);
		}
		// Every input schema is an object, which TypeScript can't see through the indexed union.
		const reply = await send(ctx.key, id, input.data as Args);
		const output = outputs[id].safeParse(reply);
		if (!output.success) {
			// The change is made, and this call has nothing to tell.
			const route: Route = routes[id];
			if (route.empty) return null as Output<K>;
			const field =
				nameOf(outputs[id], output.error.issues[0]?.path) || 'the top level';
			throw new Error(
				route.riskLevel === 'read'
					? `Hotmart ${id} sent a reply this plugin does not recognise at ${field}.`
					: `Hotmart ${id}: the service made the change, but its reply was unexpected at ${field}. Check the outcome before retrying.`,
			);
		}
		// This ID picked the schema that just validated the value.
		return output.data as Output<K>;
	};
}

const ids = Object.keys(routes) as OperationId[];

export const endpointMeta = Object.fromEntries(
	ids.map((id) => {
		const { description, riskLevel } = routes[id];
		return [id, { description, riskLevel }];
	}),
) as {
	[K in OperationId]: Pick<(typeof routes)[K], 'description' | 'riskLevel'>;
};

export const endpointSchemas = Object.fromEntries(
	ids.map((id) => [id, { input: inputs[id], output: outputs[id] }]),
) as {
	[K in OperationId]: {
		input: (typeof inputs)[K];
		output: (typeof outputs)[K];
	};
};

export const endpoints = {
	account: { me: operation('account.me') },
	sales: {
		list: operation('sales.list'),
		listCommissions: operation('sales.listCommissions'),
		listParticipants: operation('sales.listParticipants'),
		listPriceDetails: operation('sales.listPriceDetails'),
		summarize: operation('sales.summarize'),
		refund: operation('sales.refund'),
		createBankSlip: operation('sales.createBankSlip'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		summarize: operation('subscriptions.summarize'),
		listTransactions: operation('subscriptions.listTransactions'),
		listPurchases: operation('subscriptions.listPurchases'),
		cancel: operation('subscriptions.cancel'),
		cancelMany: operation('subscriptions.cancelMany'),
		reactivate: operation('subscriptions.reactivate'),
		reactivateMany: operation('subscriptions.reactivateMany'),
		changeBillingDay: operation('subscriptions.changeBillingDay'),
		listPlanOptions: operation('subscriptions.listPlanOptions'),
		switchPlan: operation('subscriptions.switchPlan'),
	},
	installments: { negotiate: operation('installments.negotiate') },
	products: {
		list: operation('products.list'),
		listOffers: operation('products.listOffers'),
		listPlans: operation('products.listPlans'),
		setBuyerEmails: operation('products.setBuyerEmails'),
	},
	coupons: {
		list: operation('coupons.list'),
		create: operation('coupons.create'),
		delete: operation('coupons.delete'),
	},
	students: {
		list: operation('students.list'),
		getProgress: operation('students.getProgress'),
	},
	modules: {
		list: operation('modules.list'),
		listPages: operation('modules.listPages'),
	},
	paymentLinks: {
		list: operation('paymentLinks.list'),
		create: operation('paymentLinks.create'),
		addOffer: operation('paymentLinks.addOffer'),
		addPlan: operation('paymentLinks.addPlan'),
		chargeOffer: operation('paymentLinks.chargeOffer'),
		chargeAmount: operation('paymentLinks.chargeAmount'),
	},
	tickets: {
		getEvent: operation('tickets.getEvent'),
		listParticipants: operation('tickets.listParticipants'),
	},
};
