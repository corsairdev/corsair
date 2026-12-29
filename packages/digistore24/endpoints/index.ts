import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import type { Args } from '../client';
import { send } from '../client';
import type { Digistore24Context } from '../index';
import type { Route } from './routes';
import { routes } from './routes';
import {
	digistore24EndpointInputSchemas as inputs,
	digistore24EndpointOutputSchemas as outputs,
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
): CorsairEndpoint<Digistore24Context, Input<K>, Output<K>> {
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success) {
			const where =
				nameOf(inputs[id], input.error.issues[0]?.path) || 'request';
			throw new Error(`Invalid Digistore24 ${id} input at ${where}`);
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
					? `Digistore24 ${id} sent a reply this plugin does not recognise at ${field}.`
					: `Digistore24 ${id}: the service made the change, but its reply was unexpected at ${field}. Check the outcome before retrying.`,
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
	purchases: {
		addBalance: operation('purchases.addBalance'),
		logAccess: operation('purchases.logAccess'),
		bill: operation('purchases.bill'),
		changeAddons: operation('purchases.changeAddons'),
		upgrade: operation('purchases.upgrade'),
		get: operation('purchases.get'),
		getAffiliateInvite: operation('purchases.getAffiliateInvite'),
		getTracking: operation('purchases.getTracking'),
		listDownloads: operation('purchases.listDownloads'),
		listByEmail: operation('purchases.listByEmail'),
		list: operation('purchases.list'),
		chargeRebilling: operation('purchases.chargeRebilling'),
		refundPart: operation('purchases.refundPart'),
		refund: operation('purchases.refund'),
		resendConfirmation: operation('purchases.resendConfirmation'),
		startRebilling: operation('purchases.startRebilling'),
		stopRebilling: operation('purchases.stopRebilling'),
		update: operation('purchases.update'),
	},
	products: {
		copy: operation('products.copy'),
		create: operation('products.create'),
		delete: operation('products.delete'),
		get: operation('products.get'),
		listAddons: operation('products.listAddons'),
		listSplitTests: operation('products.listSplitTests'),
		list: operation('products.list'),
		listTypes: operation('products.listTypes'),
		update: operation('products.update'),
		setLegalDetails: operation('products.setLegalDetails'),
		listDeliverableTypes: operation('products.listDeliverableTypes'),
	},
	addons: {
		create: operation('addons.create'),
		update: operation('addons.update'),
	},
	buyUrls: {
		create: operation('buyUrls.create'),
		delete: operation('buyUrls.delete'),
		list: operation('buyUrls.list'),
	},
	images: {
		create: operation('images.create'),
		delete: operation('images.delete'),
		get: operation('images.get'),
		list: operation('images.list'),
	},
	jointVentures: {
		create: operation('jointVentures.create'),
		update: operation('jointVentures.update'),
	},
	etickets: {
		create: operation('etickets.create'),
		get: operation('etickets.get'),
		getSettings: operation('etickets.getSettings'),
		listLocations: operation('etickets.listLocations'),
		listTemplates: operation('etickets.listTemplates'),
		list: operation('etickets.list'),
		redeem: operation('etickets.redeem'),
	},
	account: {
		requestFeature: operation('account.requestFeature'),
		getSettings: operation('account.getSettings'),
		me: operation('account.me'),
		listAccess: operation('account.listAccess'),
		ping: operation('account.ping'),
		getOnboardingStatus: operation('account.getOnboardingStatus'),
	},
	paymentPlans: {
		create: operation('paymentPlans.create'),
		delete: operation('paymentPlans.delete'),
		list: operation('paymentPlans.list'),
		update: operation('paymentPlans.update'),
	},
	productGroups: {
		create: operation('productGroups.create'),
		delete: operation('productGroups.delete'),
		get: operation('productGroups.get'),
		list: operation('productGroups.list'),
		update: operation('productGroups.update'),
	},
	shipping: {
		create: operation('shipping.create'),
		delete: operation('shipping.delete'),
		get: operation('shipping.get'),
		list: operation('shipping.list'),
		update: operation('shipping.update'),
	},
	conversionTools: {
		createSocialProof: operation('conversionTools.createSocialProof'),
		list: operation('conversionTools.list'),
		updateSocialProof: operation('conversionTools.updateSocialProof'),
	},
	upgrades: {
		create: operation('upgrades.create'),
		delete: operation('upgrades.delete'),
		getSmart: operation('upgrades.getSmart'),
		get: operation('upgrades.get'),
		listSmart: operation('upgrades.listSmart'),
		list: operation('upgrades.list'),
	},
	upsells: {
		createButton: operation('upsells.createButton'),
		deleteAll: operation('upsells.deleteAll'),
		get: operation('upsells.get'),
		replace: operation('upsells.replace'),
		updateButton: operation('upsells.updateButton'),
	},
	vouchers: {
		create: operation('vouchers.create'),
		delete: operation('vouchers.delete'),
		get: operation('vouchers.get'),
		list: operation('vouchers.list'),
		update: operation('vouchers.update'),
		validate: operation('vouchers.validate'),
	},
	marketplace: {
		create: operation('marketplace.create'),
		delete: operation('marketplace.delete'),
		get: operation('marketplace.get'),
		list: operation('marketplace.list'),
		requestApproval: operation('marketplace.requestApproval'),
		getStats: operation('marketplace.getStats'),
	},
	orderForms: {
		delete: operation('orderForms.delete'),
		get: operation('orderForms.get'),
		getOptions: operation('orderForms.getOptions'),
		listCustomRecords: operation('orderForms.listCustomRecords'),
		list: operation('orderForms.list'),
		update: operation('orderForms.update'),
	},
	affiliates: {
		getCommission: operation('affiliates.getCommission'),
		getReferrer: operation('affiliates.getReferrer'),
		listCommissions: operation('affiliates.listCommissions'),
		getForEmail: operation('affiliates.getForEmail'),
		getTrackingScript: operation('affiliates.getTrackingScript'),
		setForEmail: operation('affiliates.setForEmail'),
		setReferrer: operation('affiliates.setReferrer'),
		getTopList: operation('affiliates.getTopList'),
		setCommission: operation('affiliates.setCommission'),
		validate: operation('affiliates.validate'),
	},
	buyers: {
		get: operation('buyers.get'),
		list: operation('buyers.list'),
		update: operation('buyers.update'),
	},
	deliveries: {
		get: operation('deliveries.get'),
		setInProgress: operation('deliveries.setInProgress'),
		list: operation('deliveries.list'),
		update: operation('deliveries.update'),
	},
	serviceProofs: {
		get: operation('serviceProofs.get'),
		list: operation('serviceProofs.list'),
		answer: operation('serviceProofs.answer'),
	},
	webhooks: {
		delete: operation('webhooks.delete'),
		get: operation('webhooks.get'),
		create: operation('webhooks.create'),
	},
	reference: {
		listCountries: operation('reference.listCountries'),
		listCurrencies: operation('reference.listCurrencies'),
	},
	invoices: {
		list: operation('invoices.list'),
		resend: operation('invoices.resend'),
	},
	payouts: {
		list: operation('payouts.list'),
		getExpected: operation('payouts.getExpected'),
	},
	rebilling: { listStatusChanges: operation('rebilling.listStatusChanges') },
	transactions: {
		list: operation('transactions.list'),
		refund: operation('transactions.refund'),
		reportFraud: operation('transactions.reportFraud'),
	},
	stats: {
		getClicksAndEarnings: operation('stats.getClicksAndEarnings'),
		getDailyAmounts: operation('stats.getDailyAmounts'),
		getSales: operation('stats.getSales'),
		getSummary: operation('stats.getSummary'),
	},
	licenses: { validate: operation('licenses.validate') },
};
