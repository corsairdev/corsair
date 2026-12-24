import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args } from '../client';
import { send } from '../client';
import type { PlugAndPayContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	plugandpayEndpointInputSchemas as inputs,
	plugandpayEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<PlugAndPayContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const where =
				nameOf(inputs[id], input.error.issues[0]?.path) || 'request';
			throw new Error(`Invalid Plug&Pay ${id} input at ${where}`);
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
					? `Plug&Pay ${id} sent a reply this plugin does not recognise at ${field}.`
					: `Plug&Pay ${id}: the service made the change, but its reply was unexpected at ${field}. Check the outcome before retrying.`,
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
	products: {
		list: operation('products.list'),
		create: operation('products.create'),
		get: operation('products.get'),
		update: operation('products.update'),
		editDetails: operation('products.editDetails'),
		delete: operation('products.delete'),
		copy: operation('products.copy'),
	},
	productPrices: {
		list: operation('productPrices.list'),
		create: operation('productPrices.create'),
		get: operation('productPrices.get'),
		update: operation('productPrices.update'),
		delete: operation('productPrices.delete'),
	},
	orders: {
		list: operation('orders.list'),
		create: operation('orders.create'),
		get: operation('orders.get'),
		update: operation('orders.update'),
		setTags: operation('orders.setTags'),
		delete: operation('orders.delete'),
		getPayment: operation('orders.getPayment'),
		setPaymentStatus: operation('orders.setPaymentStatus'),
		refund: operation('orders.refund'),
		listComments: operation('orders.listComments'),
		addComment: operation('orders.addComment'),
	},
	rules: {
		create: operation('rules.create'),
		list: operation('rules.list'),
		get: operation('rules.get'),
		update: operation('rules.update'),
		delete: operation('rules.delete'),
	},
	promotions: {
		list: operation('promotions.list'),
		create: operation('promotions.create'),
		get: operation('promotions.get'),
		update: operation('promotions.update'),
		delete: operation('promotions.delete'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		create: operation('subscriptions.create'),
		get: operation('subscriptions.get'),
		update: operation('subscriptions.update'),
		delete: operation('subscriptions.delete'),
		cancel: operation('subscriptions.cancel'),
		resume: operation('subscriptions.resume'),
		moveBillingDate: operation('subscriptions.moveBillingDate'),
		listComments: operation('subscriptions.listComments'),
		addComment: operation('subscriptions.addComment'),
	},
	taxRates: { list: operation('taxRates.list') },
	countries: { list: operation('countries.list') },
	checkouts: {
		list: operation('checkouts.list'),
		create: operation('checkouts.create'),
		get: operation('checkouts.get'),
		update: operation('checkouts.update'),
		delete: operation('checkouts.delete'),
		copy: operation('checkouts.copy'),
		restore: operation('checkouts.restore'),
	},
	checkoutPrices: {
		list: operation('checkoutPrices.list'),
		create: operation('checkoutPrices.create'),
		get: operation('checkoutPrices.get'),
		update: operation('checkoutPrices.update'),
		delete: operation('checkoutPrices.delete'),
		listStates: operation('checkoutPrices.listStates'),
		getStrategy: operation('checkoutPrices.getStrategy'),
		deleteStrategy: operation('checkoutPrices.deleteStrategy'),
	},
	checkoutContent: {
		getCountdown: operation('checkoutContent.getCountdown'),
		setCountdown: operation('checkoutContent.setCountdown'),
		getValueStack: operation('checkoutContent.getValueStack'),
		setValueStack: operation('checkoutContent.setValueStack'),
		listMedia: operation('checkoutContent.listMedia'),
		linkMedia: operation('checkoutContent.linkMedia'),
		unlinkMedia: operation('checkoutContent.unlinkMedia'),
		setPaymentButtonText: operation('checkoutContent.setPaymentButtonText'),
		applyTheme: operation('checkoutContent.applyTheme'),
		getHeader: operation('checkoutContent.getHeader'),
		setHeader: operation('checkoutContent.setHeader'),
		getSellingPoints: operation('checkoutContent.getSellingPoints'),
		setSellingPoints: operation('checkoutContent.setSellingPoints'),
		getVideos: operation('checkoutContent.getVideos'),
		setVideo: operation('checkoutContent.setVideo'),
		getButton: operation('checkoutContent.getButton'),
		setButton: operation('checkoutContent.setButton'),
		listTestimonials: operation('checkoutContent.listTestimonials'),
		saveTestimonial: operation('checkoutContent.saveTestimonial'),
		listMediaRelationTypes: operation('checkoutContent.listMediaRelationTypes'),
	},
	orderBumps: {
		list: operation('orderBumps.list'),
		update: operation('orderBumps.update'),
		create: operation('orderBumps.create'),
	},
};
