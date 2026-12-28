import type { CorsairEndpoint } from 'corsair/core';
import { z } from 'zod';
import { sendAuthorized } from '../client';
import type { FoxyioContext } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	foxyioEndpointInputSchemas as inputs,
	foxyioEndpointOutputSchemas as outputs,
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
): CorsairEndpoint<FoxyioContext, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid Foxy ' +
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
		const route: Route = routes[id];
		const output = outputs[id].safeParse(raw);
		// Fields can be missing from a record, but a read that returns none has failed.
		const empty =
			routes[id].riskLevel === 'read' &&
			!route.mayBeEmpty &&
			raw !== null &&
			typeof raw === 'object' &&
			!Array.isArray(raw) &&
			!Object.keys(raw).length;
		if (!output.success || empty)
			throw new Error(
				(routes[id].riskLevel === 'read'
					? 'Invalid or empty Foxy ' + id + ' response at '
					: // The change is made by now. Only the reply is not what the reference shows.
						'Foxy accepted ' + id + ', but its reply was unexpected at ') +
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
	account: { get: operation('account.get') },
	stores: {
		get: operation('stores.get'),
		listUsers: operation('stores.listUsers'),
	},
	customers: {
		list: operation('customers.list'),
		get: operation('customers.get'),
		create: operation('customers.create'),
		update: operation('customers.update'),
		changeEmail: operation('customers.changeEmail'),
		delete: operation('customers.delete'),
		getPaymentMethod: operation('customers.getPaymentMethod'),
	},
	customerAddresses: {
		list: operation('customerAddresses.list'),
		get: operation('customerAddresses.get'),
		create: operation('customerAddresses.create'),
		update: operation('customerAddresses.update'),
		delete: operation('customerAddresses.delete'),
	},
	storeAttributes: {
		list: operation('storeAttributes.list'),
		create: operation('storeAttributes.create'),
		createPublic: operation('storeAttributes.createPublic'),
		update: operation('storeAttributes.update'),
		delete: operation('storeAttributes.delete'),
	},
	customerAttributes: {
		list: operation('customerAttributes.list'),
		create: operation('customerAttributes.create'),
		createPublic: operation('customerAttributes.createPublic'),
		update: operation('customerAttributes.update'),
		delete: operation('customerAttributes.delete'),
	},
	transactionAttributes: {
		list: operation('transactionAttributes.list'),
		create: operation('transactionAttributes.create'),
		createPublic: operation('transactionAttributes.createPublic'),
		update: operation('transactionAttributes.update'),
		delete: operation('transactionAttributes.delete'),
	},
	subscriptionAttributes: {
		list: operation('subscriptionAttributes.list'),
		create: operation('subscriptionAttributes.create'),
		createPublic: operation('subscriptionAttributes.createPublic'),
		update: operation('subscriptionAttributes.update'),
		delete: operation('subscriptionAttributes.delete'),
	},
	transactions: {
		list: operation('transactions.list'),
		get: operation('transactions.get'),
		update: operation('transactions.update'),
		capture: operation('transactions.capture'),
		void: operation('transactions.void'),
		refund: operation('transactions.refund'),
		sendEmails: operation('transactions.sendEmails'),
		listItems: operation('transactions.listItems'),
		listPayments: operation('transactions.listPayments'),
		listShipments: operation('transactions.listShipments'),
		listTaxes: operation('transactions.listTaxes'),
		listDiscounts: operation('transactions.listDiscounts'),
		listCustomFields: operation('transactions.listCustomFields'),
		listLogs: operation('transactions.listLogs'),
		listBillingAddresses: operation('transactions.listBillingAddresses'),
	},
	transactionFolders: {
		list: operation('transactionFolders.list'),
		create: operation('transactionFolders.create'),
		moveTransaction: operation('transactionFolders.moveTransaction'),
		delete: operation('transactionFolders.delete'),
	},
	subscriptions: {
		list: operation('subscriptions.list'),
		get: operation('subscriptions.get'),
		update: operation('subscriptions.update'),
		cancel: operation('subscriptions.cancel'),
		keep: operation('subscriptions.keep'),
		chargePastDue: operation('subscriptions.chargePastDue'),
		listLogs: operation('subscriptions.listLogs'),
		listUpcoming: operation('subscriptions.listUpcoming'),
		getSettings: operation('subscriptions.getSettings'),
		listRevenueSnapshots: operation('subscriptions.listRevenueSnapshots'),
	},
	carts: {
		list: operation('carts.list'),
		get: operation('carts.get'),
		create: operation('carts.create'),
		update: operation('carts.update'),
		charge: operation('carts.charge'),
		createLink: operation('carts.createLink'),
		delete: operation('carts.delete'),
	},
	cartItems: {
		list: operation('cartItems.list'),
		add: operation('cartItems.add'),
		update: operation('cartItems.update'),
		delete: operation('cartItems.delete'),
		listOptions: operation('cartItems.listOptions'),
		addOption: operation('cartItems.addOption'),
	},
	cartCoupons: {
		list: operation('cartCoupons.list'),
		apply: operation('cartCoupons.apply'),
		remove: operation('cartCoupons.remove'),
	},
	coupons: {
		list: operation('coupons.list'),
		get: operation('coupons.get'),
		create: operation('coupons.create'),
		update: operation('coupons.update'),
		delete: operation('coupons.delete'),
	},
	couponCodes: {
		list: operation('couponCodes.list'),
		create: operation('couponCodes.create'),
		delete: operation('couponCodes.delete'),
		listUses: operation('couponCodes.listUses'),
	},
	giftCards: {
		list: operation('giftCards.list'),
		get: operation('giftCards.get'),
		create: operation('giftCards.create'),
		delete: operation('giftCards.delete'),
	},
	giftCardCodes: {
		list: operation('giftCardCodes.list'),
		get: operation('giftCardCodes.get'),
		create: operation('giftCardCodes.create'),
		update: operation('giftCardCodes.update'),
		sendEmail: operation('giftCardCodes.sendEmail'),
		delete: operation('giftCardCodes.delete'),
	},
	itemCategories: {
		list: operation('itemCategories.list'),
		get: operation('itemCategories.get'),
	},
	taxes: {
		list: operation('taxes.list'),
		get: operation('taxes.get'),
		update: operation('taxes.update'),
	},
	downloadables: { list: operation('downloadables.list') },
	errorEntries: {
		list: operation('errorEntries.list'),
		update: operation('errorEntries.update'),
	},
	reports: {
		list: operation('reports.list'),
		get: operation('reports.get'),
		create: operation('reports.create'),
	},
	paymentMethods: { listExpiring: operation('paymentMethods.listExpiring') },
	webhooks: {
		list: operation('webhooks.list'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
		update: operation('webhooks.update'),
		delete: operation('webhooks.delete'),
	},
};
