import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { send } from '../client';
import type { SamCartContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	samcartEndpointInputSchemas as inputs,
	samcartEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<SamCartContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const where =
				nameOf(inputs[id], input.error.issues[0]?.path) || 'request';
			throw new Error(`Invalid SamCart ${id} input at ${where}`);
		}
		// Every input schema is an object, which TypeScript can't see through the indexed union.
		const reply = await send(
			ctx.key,
			id,
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(reply);
		if (!output.success) {
			// The change is made, and this call has nothing to tell.
			const route: Route = routes[id];
			if (route.empty) return null as Output<K>;
			const field =
				nameOf(outputs[id], output.error.issues[0]?.path) || 'the top level';
			throw new Error(
				route.riskLevel === 'read'
					? `SamCart ${id} sent a reply this plugin does not recognise at ${field}.`
					: `SamCart ${id}: the service made the change, but its reply was unexpected at ${field}. Check the outcome before retrying.`,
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
	bookings: { list: operation('bookings.list') },
	charges: { list: operation('charges.list'), get: operation('charges.get') },
	consents: { update: operation('consents.update') },
	coupons: {
		list: operation('coupons.list'),
		create: operation('coupons.create'),
		createDisabled: operation('coupons.createDisabled'),
		get: operation('coupons.get'),
		update: operation('coupons.update'),
	},
	customers: {
		list: operation('customers.list'),
		get: operation('customers.get'),
	},
	failedCharges: { list: operation('failedCharges.list') },
	funnels: {
		list: operation('funnels.list'),
		create: operation('funnels.create'),
		get: operation('funnels.get'),
		update: operation('funnels.update'),
	},
	orders: {
		list: operation('orders.list'),
		get: operation('orders.get'),
		updateCustomFields: operation('orders.updateCustomFields'),
		addProduct: operation('orders.addProduct'),
		batchAddProducts: operation('orders.batchAddProducts'),
		getBatch: operation('orders.getBatch'),
	},
	prices: {
		list: operation('prices.list'),
		create: operation('prices.create'),
		get: operation('prices.get'),
		update: operation('prices.update'),
		archive: operation('prices.archive'),
		createSale: operation('prices.createSale'),
		updateSale: operation('prices.updateSale'),
		archiveSale: operation('prices.archiveSale'),
	},
	products: {
		list: operation('products.list'),
		create: operation('products.create'),
		get: operation('products.get'),
		update: operation('products.update'),
		editDetails: operation('products.editDetails'),
		setOptions: operation('products.setOptions'),
	},
	prospects: {
		list: operation('prospects.list'),
		get: operation('prospects.get'),
	},
	refunds: {
		list: operation('refunds.list'),
		create: operation('refunds.create'),
	},
	reports: {
		dailySales: operation('reports.dailySales'),
		productSales: operation('reports.productSales'),
		subscriptions: operation('reports.subscriptions'),
		funnels: operation('reports.funnels'),
		upsells: operation('reports.upsells'),
		orderBumps: operation('reports.orderBumps'),
		lifetimeValue: operation('reports.lifetimeValue'),
		churnCohorts: operation('reports.churnCohorts'),
		recurringRevenue: operation('reports.recurringRevenue'),
		paymentRecovery: operation('reports.paymentRecovery'),
		paymentRecoveryByProduct: operation('reports.paymentRecoveryByProduct'),
		paymentRecoveryByStep: operation('reports.paymentRecoveryByStep'),
		paymentRecoveryTime: operation('reports.paymentRecoveryTime'),
		paymentPlans: operation('reports.paymentPlans'),
		upgrades: operation('reports.upgrades'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		updateRebillDate: operation('subscriptions.updateRebillDate'),
		listHistory: operation('subscriptions.listHistory'),
		cancel: operation('subscriptions.cancel'),
		scheduleCancel: operation('subscriptions.scheduleCancel'),
		removeScheduledCancel: operation('subscriptions.removeScheduledCancel'),
		restart: operation('subscriptions.restart'),
		applyCoupon: operation('subscriptions.applyCoupon'),
	},
	upsells: {
		list: operation('upsells.list'),
		create: operation('upsells.create'),
		get: operation('upsells.get'),
		setPlacement: operation('upsells.setPlacement'),
	},
	variants: {
		list: operation('variants.list'),
		create: operation('variants.create'),
		createDraft: operation('variants.createDraft'),
		updateMany: operation('variants.updateMany'),
		get: operation('variants.get'),
		update: operation('variants.update'),
		editDetails: operation('variants.editDetails'),
	},
};
