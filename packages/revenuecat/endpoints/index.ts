import type { CorsairEndpoint } from 'corsair/core';
import type { z } from 'zod';
import { sendAuthorized } from '../client.js';
import type { RevenueCatContext } from '../index.js';
import { routes } from './routes.js';
import {
	revenuecatEndpointInputSchemas as inputs,
	revenuecatEndpointOutputSchemas as outputs,
} from './types.js';

type Id = keyof typeof routes;
type Input<K extends Id> = z.input<(typeof inputs)[K]>;
type Output<K extends Id> = z.output<(typeof outputs)[K]>;

function operation<K extends Id>(
	id: K,
): CorsairEndpoint<RevenueCatContext, Input<K>, Output<K>> {
	const { riskLevel } = routes[id];
	return async (ctx, args) => {
		const input = inputs[id].safeParse(args);
		if (!input.success)
			throw new Error(
				'Invalid RevenueCat ' +
					id +
					' input at ' +
					(input.error.issues[0]?.path.join('.') || 'request'),
			);
		// Every input schema yields an object. The transport enumerates route-specific keys after validation.
		const raw = await sendAuthorized(
			ctx,
			id,
			// The selected route determines the JSON shape. Validate it before accessing its fields.
			input.data as Record<string, unknown>,
		);
		const output = outputs[id].safeParse(raw);
		if (!output.success)
			throw new Error(
				'Invalid or empty RevenueCat ' +
					id +
					' response.' +
					(riskLevel === 'read' ? '' : ' Check the outcome before retrying.'),
			);
		// The schema selected by this ID validated the result, but indexing widened the union.
		return output.data as Output<K>;
	};
}

// Project the same ID into the public schema and metadata maps.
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
	account: {
		getBilling: operation('account.getBilling'),
		listInvoices: operation('account.listInvoices'),
	},
	apps: {
		list: operation('apps.list'),
		create: operation('apps.create'),
		delete: operation('apps.delete'),
		get: operation('apps.get'),
		update: operation('apps.update'),
		rename: operation('apps.rename'),
		configureStoreNotifications: operation('apps.configureStoreNotifications'),
		listPublicKeys: operation('apps.listPublicKeys'),
		getStoreKitConfig: operation('apps.getStoreKitConfig'),
	},
	audiences: {
		list: operation('audiences.list'),
		create: operation('audiences.create'),
		preview: operation('audiences.preview'),
		getFilterOptions: operation('audiences.getFilterOptions'),
		get: operation('audiences.get'),
		update: operation('audiences.update'),
		rename: operation('audiences.rename'),
	},
	audit: { listLogs: operation('audit.listLogs') },
	charts: {
		listAnnotations: operation('charts.listAnnotations'),
		createAnnotation: operation('charts.createAnnotation'),
		deleteAnnotation: operation('charts.deleteAnnotation'),
		updateAnnotation: operation('charts.updateAnnotation'),
		getBenchmarks: operation('charts.getBenchmarks'),
		getData: operation('charts.getData'),
		getOptions: operation('charts.getOptions'),
		getOverviewMetrics: operation('charts.getOverviewMetrics'),
		getRevenueMetric: operation('charts.getRevenueMetric'),
	},
	collaborators: { list: operation('collaborators.list') },
	customers: {
		listActiveEntitlements: operation('customers.listActiveEntitlements'),
		getCenterConfig: operation('customers.getCenterConfig'),
		listEvents: operation('customers.listEvents'),
		listPurchases: operation('customers.listPurchases'),
		listSubscriptions: operation('customers.listSubscriptions'),
		list: operation('customers.list'),
		create: operation('customers.create'),
		listBlocked: operation('customers.listBlocked'),
		unblock: operation('customers.unblock'),
		block: operation('customers.block'),
		delete: operation('customers.delete'),
		get: operation('customers.get'),
		assignOffering: operation('customers.assignOffering'),
		grantEntitlement: operation('customers.grantEntitlement'),
		restorePurchase: operation('customers.restorePurchase'),
		revokeEntitlement: operation('customers.revokeEntitlement'),
		transferData: operation('customers.transferData'),
		listAliases: operation('customers.listAliases'),
		listAttributes: operation('customers.listAttributes'),
		setAttributes: operation('customers.setAttributes'),
	},
	discounts: {
		list: operation('discounts.list'),
		create: operation('discounts.create'),
		delete: operation('discounts.delete'),
		get: operation('discounts.get'),
		update: operation('discounts.update'),
		rename: operation('discounts.rename'),
		disable: operation('discounts.disable'),
		enable: operation('discounts.enable'),
		listCodes: operation('discounts.listCodes'),
		createCodes: operation('discounts.createCodes'),
		deleteCode: operation('discounts.deleteCode'),
	},
	entitlements: {
		list: operation('entitlements.list'),
		create: operation('entitlements.create'),
		delete: operation('entitlements.delete'),
		get: operation('entitlements.get'),
		update: operation('entitlements.update'),
		archive: operation('entitlements.archive'),
		attachProducts: operation('entitlements.attachProducts'),
		detachProducts: operation('entitlements.detachProducts'),
		unarchive: operation('entitlements.unarchive'),
		listProducts: operation('entitlements.listProducts'),
	},
	iam: {
		getAttributePermissions: operation('iam.getAttributePermissions'),
		updateAttributePermissions: operation('iam.updateAttributePermissions'),
		listAuthenticationMethods: operation('iam.listAuthenticationMethods'),
		createAuthenticationMethod: operation('iam.createAuthenticationMethod'),
		deleteAuthenticationMethod: operation('iam.deleteAuthenticationMethod'),
		getAuthenticationMethod: operation('iam.getAuthenticationMethod'),
		updateAuthenticationMethod: operation('iam.updateAuthenticationMethod'),
		getSettings: operation('iam.getSettings'),
		updateSettings: operation('iam.updateSettings'),
	},
	webhooks: {
		list: operation('webhooks.list'),
		create: operation('webhooks.create'),
		delete: operation('webhooks.delete'),
		get: operation('webhooks.get'),
		update: operation('webhooks.update'),
	},
	invoices: {
		list: operation('invoices.list'),
		download: operation('invoices.download'),
	},
	offerings: {
		list: operation('offerings.list'),
		create: operation('offerings.create'),
		delete: operation('offerings.delete'),
		get: operation('offerings.get'),
		update: operation('offerings.update'),
		editDetails: operation('offerings.editDetails'),
		archive: operation('offerings.archive'),
		unarchive: operation('offerings.unarchive'),
	},
	packages: {
		list: operation('packages.list'),
		create: operation('packages.create'),
		delete: operation('packages.delete'),
		get: operation('packages.get'),
		update: operation('packages.update'),
		attachProducts: operation('packages.attachProducts'),
		detachProducts: operation('packages.detachProducts'),
		listProducts: operation('packages.listProducts'),
	},
	assets: {
		listFonts: operation('assets.listFonts'),
		createFont: operation('assets.createFont'),
		listMediaAssets: operation('assets.listMediaAssets'),
		createMediaAsset: operation('assets.createMediaAsset'),
	},
	paywalls: {
		attachOffering: operation('paywalls.attachOffering'),
		detachOffering: operation('paywalls.detachOffering'),
		duplicate: operation('paywalls.duplicate'),
		publish: operation('paywalls.publish'),
		unpublish: operation('paywalls.unpublish'),
		createVersion: operation('paywalls.createVersion'),
		getVersion: operation('paywalls.getVersion'),
		list: operation('paywalls.list'),
		create: operation('paywalls.create'),
		delete: operation('paywalls.delete'),
		get: operation('paywalls.get'),
		update: operation('paywalls.update'),
		rename: operation('paywalls.rename'),
	},
	products: {
		list: operation('products.list'),
		create: operation('products.create'),
		delete: operation('products.delete'),
		get: operation('products.get'),
		update: operation('products.update'),
		rename: operation('products.rename'),
		archive: operation('products.archive'),
		unarchive: operation('products.unarchive'),
		createInStore: operation('products.createInStore'),
	},
	projects: {
		list: operation('projects.list'),
		create: operation('projects.create'),
		getCustomerCenter: operation('projects.getCustomerCenter'),
		updateCustomerCenter: operation('projects.updateCustomerCenter'),
		listSecretApiKeys: operation('projects.listSecretApiKeys'),
		createSecretApiKey: operation('projects.createSecretApiKey'),
		revokeSecretApiKey: operation('projects.revokeSecretApiKey'),
		getSecretApiKey: operation('projects.getSecretApiKey'),
	},
	purchases: {
		search: operation('purchases.search'),
		get: operation('purchases.get'),
		refund: operation('purchases.refund'),
		reissueRedemptionLink: operation('purchases.reissueRedemptionLink'),
		listEntitlements: operation('purchases.listEntitlements'),
	},
	subscriptions: {
		listStoreTransactions: operation('subscriptions.listStoreTransactions'),
		refundStoreTransaction: operation('subscriptions.refundStoreTransaction'),
		search: operation('subscriptions.search'),
		get: operation('subscriptions.get'),
		cancel: operation('subscriptions.cancel'),
		extend: operation('subscriptions.extend'),
		refund: operation('subscriptions.refund'),
		reissueRedemptionLink: operation('subscriptions.reissueRedemptionLink'),
		listEntitlements: operation('subscriptions.listEntitlements'),
	},
	currencies: {
		listBalances: operation('currencies.listBalances'),
		createTransaction: operation('currencies.createTransaction'),
		updateBalance: operation('currencies.updateBalance'),
		list: operation('currencies.list'),
		create: operation('currencies.create'),
		delete: operation('currencies.delete'),
		get: operation('currencies.get'),
		update: operation('currencies.update'),
		editDetails: operation('currencies.editDetails'),
		archive: operation('currencies.archive'),
		unarchive: operation('currencies.unarchive'),
	},
};
